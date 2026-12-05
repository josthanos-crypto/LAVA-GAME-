"""Plantas reales de los edificios de la subida a Tahiche y del pueblo, del Catastro (servicio INSPIRE de edificios,
BuildingPart: numberOfFloorsAboveGround). Fuente: Direccion General del Catastro (uso libre citando la fuente).
Es tools/catastro_plantas.py (el de Arrecife) para los edificios de public/map/tahiche.json.

Baja la zona en trozos de 0,005 grados (solo los que tienen edificios), cuatro a la vez, y guarda cada trozo en
../data/tahiche_catastro/ (si se corta, al volver a lanzarlo sigue donde iba). Al final deja todas las partes en
../data/tahiche_plantas.json ([[x, z, plantas, m2], ...]), fuera del repositorio: tools/tahiche_meter.mjs las lee y
pone a cada edificio su altura (las plantas del cuerpo principal, como src/plantas.js) dentro de tahiche.json.
Uso (desde la carpeta del juego): python tools/tahiche_plantas.py   y luego   node tools/tahiche_meter.mjs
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
LAT_MIN, LAT_MAX, LON_MIN, LON_MAX = 28.985, 29.030, -13.565, -13.525
STEP = 0.005
CACHE = '../data/tahiche_catastro'
URL = ('http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx?service=WFS&version=2.0.0&request=GetFeature'
       '&typeNames=BU:BuildingPart&SRSNAME=EPSG::4326&BBOX={a},{b},{c},{d},EPSG::4326')
PART = re.compile(r'<bu-ext2d:BuildingPart gml:id="([^"]+)".*?</bu-ext2d:BuildingPart>', re.S)
FLOORS = re.compile(r'numberOfFloorsAboveGround>(\d+)<')
POS = re.compile(r'<gml:posList[^>]*>([^<]+)</gml:posList>')


def to_xz(lat: float, lon: float) -> tuple[float, float]:
    x = (lon - LON0) * math.pi / 180 * R * math.cos(LAT0 * math.pi / 180)
    z = -(lat - LAT0) * math.pi / 180 * R
    return x, z


def to_latlon(x: float, z: float) -> tuple[float, float]:
    lat = LAT0 - z / R * 180 / math.pi
    lon = LON0 + x / (R * math.cos(LAT0 * math.pi / 180)) * 180 / math.pi
    return lat, lon


def tiles_with_buildings() -> list[tuple[float, float]]:
    """los trozos donde tahiche.json tiene edificios"""
    m = json.load(open('public/map/tahiche.json', encoding='utf8'))
    keys = set()
    for b in m['buildings']:
        for x, z in b.get('p') or []:
            lat, lon = to_latlon(x, z)
            if LAT_MIN <= lat < LAT_MAX and LON_MIN <= lon < LON_MAX:
                keys.add((math.floor((lat - LAT_MIN) / STEP), math.floor((lon - LON_MIN) / STEP)))
    return sorted((LAT_MIN + i * STEP, LON_MIN + j * STEP) for i, j in keys)


def parse(xml: str) -> dict:
    out = {}
    for m in PART.finditer(xml):
        pid, block = m.group(1), m.group(0)
        f, p = FLOORS.search(block), POS.search(block)
        if not f or not p:
            continue
        nums = [float(v) for v in p.group(1).split()]
        pts = [to_xz(nums[i], nums[i + 1]) for i in range(0, len(nums) - 1, 2)]
        if len(pts) < 3:
            continue
        a = cx = cz = 0.0
        for i in range(len(pts) - 1):
            (x0, z0), (x1, z1) = pts[i], pts[i + 1]
            c = x0 * z1 - x1 * z0
            a += c
            cx += (x0 + x1) * c
            cz += (z0 + z1) * c
        a /= 2
        if abs(a) < 1:
            continue
        out[pid] = [round(cx / (6 * a), 1), round(cz / (6 * a), 1), int(f.group(1)), round(abs(a))]
    return out


def tile(t: tuple[float, float]) -> tuple[tuple[float, float], dict | None]:
    lat, lon = t
    path = f'{CACHE}/{lat:.3f}_{lon:.3f}.json'
    if os.path.exists(path):
        return t, json.load(open(path, encoding='utf8'))
    url = URL.format(a=round(lat, 4), b=round(lon, 4), c=round(lat + STEP, 4), d=round(lon + STEP, 4))
    for i in range(4):
        try:
            req = urllib.request.Request(url, headers={'User-Agent': 'map-tool/1.0'})
            with urllib.request.urlopen(req, timeout=180) as r:
                parts = parse(r.read().decode('latin-1'))
            json.dump(parts, open(path, 'w', encoding='utf8'))
            return t, parts
        except Exception as e:  # noqa: BLE001
            print('  reintento', t, i + 1, e, flush=True)
            time.sleep(4 + i * 6)
    return t, None


def main() -> int:
    os.makedirs(CACHE, exist_ok=True)
    todo = tiles_with_buildings()
    print('trozos con edificios:', len(todo), flush=True)
    seen, fails, done = {}, [], 0
    with ThreadPoolExecutor(max_workers=4) as ex:
        for t, parts in ex.map(tile, todo):
            done += 1
            if parts is None:
                fails.append(t)
            else:
                seen.update(parts)
            print(f'trozo {done}/{len(todo)} {t}: {0 if parts is None else len(parts)} partes, total {len(seen)}', flush=True)
    data = list(seen.values())
    json.dump({'fuente': 'Direccion General del Catastro, INSPIRE BuildingPart', 'fecha': time.strftime('%Y-%m-%d'),
               'trozosFallidos': fails, 'partes': data}, open('../data/tahiche_plantas.json', 'w', encoding='utf8'))
    print('HECHO', len(data), 'partes,', len(fails), 'trozos fallidos', flush=True)
    return 1 if fails else 0


if __name__ == '__main__':
    sys.exit(main())
