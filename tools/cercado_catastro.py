"""Cercado Nuevo (Version 215): las casas, parcelas y direcciones del Catastro de la urbanizacion que hay al oeste de la
LZ-1, a la altura de las gasolineras del km 2 (subiendo de Arrecife a Tahiche, a la izquierda). OpenStreetMap solo trae
unas pocas casas y dos calles: el Catastro (servicios INSPIRE, Direccion General del Catastro, uso libre citando la
fuente) es la fuente mas al dia.

Baja en trozos de 0,0025 grados, cuatro a la vez:
  BU:Building        contorno de cada edificio, uso, viviendas y anio
  BU:BuildingPart    sus partes, con las plantas sobre rasante
  CP:CadastralParcel las parcelas
  AD:Address         los portales con su calle (para poner nombre a las calles que no lo traen)
Cada trozo se guarda en ../data/cercado_catastro/ (si se corta, al volver a lanzarlo sigue) y todo junto, en metros del
juego, en ../data/cercado_catastro.json. Lo lee tools/cercado_meter.mjs.
Uso (desde la carpeta del juego):  python tools/cercado_catastro.py
"""
import json
import math
import os
import re
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor

LAT0, LON0, R = 28.9625, -13.55, 6378137
LAT_MIN, LAT_MAX, LON_MIN, LON_MAX = 28.9840, 28.9940, -13.5500, -13.5420
STEP = 0.0025
CACHE = '../data/cercado_catastro'
BASE = 'http://ovc.catastro.meh.es/INSPIRE/'
TIPOS = {
    'edificios': 'wfsBU.aspx?service=WFS&version=2.0.0&request=GetFeature&typeNames=BU:Building',
    'partes': 'wfsBU.aspx?service=WFS&version=2.0.0&request=GetFeature&typeNames=BU:BuildingPart',
    'parcelas': 'wfsCP.aspx?service=WFS&version=2.0.0&request=GetFeature&typeNames=CP:CadastralParcel',
    'portales': 'wfsAD.aspx?service=WFS&version=2.0.0&request=GetFeature&typeNames=AD:Address',
}
POS = re.compile(r'<gml:posList[^>]*>([^<]+)</gml:posList>')
EXTERIOR = re.compile(r'<gml:exterior>.*?<gml:posList[^>]*>([^<]+)</gml:posList>.*?</gml:exterior>', re.S)


def to_xz(lat: float, lon: float) -> list[float]:
    x = (lon - LON0) * math.pi / 180 * R * math.cos(LAT0 * math.pi / 180)
    z = -(lat - LAT0) * math.pi / 180 * R
    return [round(x, 2), round(z, 2)]


def anillo(txt: str) -> list[list[float]]:
    v = [float(n) for n in txt.split()]
    return [to_xz(v[i], v[i + 1]) for i in range(0, len(v) - 1, 2)]


def campo(bloque: str, etiqueta: str) -> str:
    m = re.search(r'<[\w-]+:%s>([^<]*)<' % etiqueta, bloque)
    return m.group(1).strip() if m else ''


def lee_edificios(xml: str) -> dict:
    out = {}
    for m in re.finditer(r'<bu-ext2d:Building gml:id="ES\.SDGC\.BU\.([^"]+)".*?</bu-ext2d:Building>', xml, re.S):
        ref, b = m.group(1), m.group(0)
        anillos = [anillo(t) for t in EXTERIOR.findall(b)]
        if not anillos:
            continue
        out[ref] = {'ref': ref, 'uso': campo(b, 'currentUse'), 'viv': campo(b, 'numberOfDwellings'),
                    'anio': campo(b, 'beginning')[:4], 'estado': campo(b, 'conditionOfConstruction'),
                    'p': anillos}
    return out


def lee_partes(xml: str) -> dict:
    out = {}
    for m in re.finditer(r'<bu-ext2d:BuildingPart gml:id="ES\.SDGC\.BU\.([^"]+)".*?</bu-ext2d:BuildingPart>', xml, re.S):
        pid, b = m.group(1), m.group(0)
        pl = campo(b, 'numberOfFloorsAboveGround')
        bajo = campo(b, 'numberOfFloorsBelowGround')
        anillos = [anillo(t) for t in EXTERIOR.findall(b)] or [anillo(t) for t in POS.findall(b)[:1]]
        if not anillos:
            continue
        out[pid] = {'id': pid, 'ref': pid.split('_')[0], 'pl': int(pl) if pl.isdigit() else None,
                    'bajo': int(bajo) if bajo.isdigit() else 0, 'p': anillos}
    return out


def lee_parcelas(xml: str) -> dict:
    out = {}
    for m in re.finditer(r'<cp:CadastralParcel gml:id="ES\.SDGC\.CP\.([^"]+)".*?</cp:CadastralParcel>', xml, re.S):
        ref, b = m.group(1), m.group(0)
        anillos = [anillo(t) for t in EXTERIOR.findall(b)] or [anillo(t) for t in POS.findall(b)[:1]]
        if not anillos:
            continue
        out[ref] = {'ref': ref, 'm2': campo(b, 'areaValue'), 'label': campo(b, 'label'), 'p': anillos}
    return out


def lee_portales(xml: str) -> dict:
    calles = {}
    for m in re.finditer(r'<ad:ThoroughfareName gml:id="([^"]+)".*?</ad:ThoroughfareName>', xml, re.S):
        t = re.search(r'<gn:text>([^<]*)<', m.group(0))
        if t:
            calles[m.group(1)] = t.group(1).strip()
    zonas = {}
    for m in re.finditer(r'<ad:(AddressAreaName|AdminUnitName|PostalDescriptor) gml:id="([^"]+)".*?</ad:\1>', xml, re.S):
        t = re.search(r'<gn:text>([^<]*)<', m.group(0)) or re.search(r'<ad:postCode>([^<]*)<', m.group(0))
        if t:
            zonas[m.group(2)] = t.group(1).strip()
    out = {}
    for m in re.finditer(r'<ad:Address gml:id="ES\.SDGC\.AD\.([^"]+)".*?</ad:Address>', xml, re.S):
        aid, b = m.group(1), m.group(0)
        pos = re.search(r'<gml:pos>([^<]+)</gml:pos>', b)
        if not pos:
            continue
        lat, lon = (float(v) for v in pos.group(1).split())
        comps = re.findall(r'<ad:component xlink:href="#([^"]+)"', b)
        calle = next((calles[c] for c in comps if c in calles), '')
        otras = [zonas[c] for c in comps if c in zonas]
        out[aid] = {'id': aid, 'xz': to_xz(lat, lon), 'calle': calle, 'num': campo(b, 'designator'),
                    'ref': aid.split('.')[-1], 'zonas': otras}
    return out


LECTOR = {'edificios': lee_edificios, 'partes': lee_partes, 'parcelas': lee_parcelas, 'portales': lee_portales}


def trozo(tarea: tuple[str, float, float]) -> tuple[str, dict | None]:
    tipo, lat, lon = tarea
    path = f'{CACHE}/{tipo}_{lat:.4f}_{lon:.4f}.json'
    if os.path.exists(path):
        return tipo, json.load(open(path, encoding='utf8'))
    url = BASE + TIPOS[tipo] + '&SRSNAME=EPSG::4326&BBOX={},{},{},{},EPSG::4326'.format(
        round(lat, 5), round(lon, 5), round(lat + STEP, 5), round(lon + STEP, 5))
    for i in range(4):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'map-tool/1.0'})
            with urllib.request.urlopen(req, timeout=180) as r:
                datos = LECTOR[tipo](r.read().decode('latin-1'))
            json.dump(datos, open(path, 'w', encoding='utf8'))
            return tipo, datos
        except Exception as e:  # noqa: BLE001
            print('  reintento', tarea, i + 1, e, flush=True)
            time.sleep(4 + i * 6)
    return tipo, None


def main() -> int:
    os.makedirs(CACHE, exist_ok=True)
    tareas = []
    lat = LAT_MIN
    while lat < LAT_MAX - 1e-9:
        lon = LON_MIN
        while lon < LON_MAX - 1e-9:
            tareas += [(t, lat, lon) for t in TIPOS]
            lon += STEP
        lat += STEP
    junto = {t: {} for t in TIPOS}
    fallos = []
    with ThreadPoolExecutor(max_workers=4) as ex:
        for (tipo, datos), tarea in zip(ex.map(trozo, tareas), tareas):
            if datos is None:
                fallos.append(tarea)
            else:
                junto[tipo].update(datos)
    print({t: len(v) for t, v in junto.items()}, 'fallos', len(fallos), flush=True)
    json.dump({'fuente': 'Direccion General del Catastro, servicios INSPIRE (BU, CP, AD)', 'fecha': time.strftime('%Y-%m-%d'),
               'caja': [LAT_MIN, LON_MIN, LAT_MAX, LON_MAX], 'fallos': fallos,
               **{t: list(v.values()) for t, v in junto.items()}},
              open('../data/cercado_catastro.json', 'w', encoding='utf8'))
    return 1 if fallos else 0


if __name__ == '__main__':
    sys.exit(main())
