# -*- coding: utf-8 -*-
"""Foto aerea oficial (PNOA, (c) Instituto Geografico Nacional de Espana, CC BY 4.0) para el suelo de la subida a
Tahiche y del pueblo (al norte de Arrecife y al oeste de Costa Teguise). El juego solo usa de ella el color de cada
zona (la mira desenfocada a 25 m y le pone encima grano de tierra: sueloSinFoto.js), asi que basta una sola imagen a
4 m por punto: public/tahiche/suelo.jpg (y suelo-m.jpg, a 8 m, para el movil).

Uso, desde la carpeta del juego:   python tools/tahiche_foto.py
"""
import io, json, math, os, time, urllib.parse, urllib.request
from PIL import Image

AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(AQUI, 'public', 'tahiche')
WMS = 'https://www.ign.es/wms-inspire/pnoa-ma'
CAJA = {'x0': -1500.0, 'x1': 1700.0, 'z0': -7700.0, 'z1': -2790.0}   # metros del juego: del borde de la franja del norte (z = -2790) hacia arriba y hasta la foto del este (x = 1700)
MPP = 4.0
LAT0, LON0, R = 28.9625, -13.55, 6378137.0
KX = math.radians(1) * R * math.cos(math.radians(LAT0))
KZ = math.radians(1) * R


def main():
    os.makedirs(SALIDA, exist_ok=True)
    w, h = int(round((CAJA['x1'] - CAJA['x0']) / MPP)), int(round((CAJA['z1'] - CAJA['z0']) / MPP))
    lon0, lon1 = LON0 + CAJA['x0'] / KX, LON0 + CAJA['x1'] / KX
    lat1, lat0 = LAT0 - CAJA['z0'] / KZ, LAT0 - CAJA['z1'] / KZ
    q = {
        'SERVICE': 'WMS', 'VERSION': '1.3.0', 'REQUEST': 'GetMap', 'LAYERS': 'OI.OrthoimageCoverage', 'STYLES': '',
        'CRS': 'EPSG:4326', 'BBOX': '%.7f,%.7f,%.7f,%.7f' % (lat0, lon0, lat1, lon1),
        'WIDTH': str(w), 'HEIGHT': str(h), 'FORMAT': 'image/jpeg',
    }
    url = WMS + '?' + urllib.parse.urlencode(q)
    for intento in range(5):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'mapa-juego-prototipo/1.0'}), timeout=180) as r:
                img = Image.open(io.BytesIO(r.read())).convert('RGB')
            break
        except Exception as e:
            print('reintento', intento, str(e)[:100], flush=True)
            time.sleep(6)
    else:
        raise SystemExit('no se pudo bajar la foto')
    img.save(os.path.join(SALIDA, 'suelo.jpg'), quality=80, optimize=True)
    img.resize((w // 2, h // 2), Image.LANCZOS).save(os.path.join(SALIDA, 'suelo-m.jpg'), quality=76, optimize=True)
    json.dump({**CAJA, 'mpp': MPP, 'fuente': 'PNOA (c) Instituto Geografico Nacional de Espana, CC BY 4.0, servicio WMS',
               'consulta': time.strftime('%Y-%m-%d')}, open(os.path.join(SALIDA, 'suelo.json'), 'w', encoding='utf8'))
    print('hecho', img.size, [os.path.getsize(os.path.join(SALIDA, f)) for f in ('suelo.jpg', 'suelo-m.jpg')])


if __name__ == '__main__':
    main()
