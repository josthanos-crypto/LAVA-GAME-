# -*- coding: utf-8 -*-
"""Las calles (fairways), los greens y las salidas (tees) del campo de golf de Costa Teguise, de OpenStreetMap
(golf = fairway | green | tee | bunker | water_hazard dentro de la caja del campo «Golf Costa Teguise», way 1103404084).
Uso, desde la carpeta del juego:   python tools/costa_teguise_golf.py
Deja la consulta en ../data/este_osm/golf.json (fuera del repositorio) y escribe src/golfCostaTeguiseDatos.js."""
import json, math, pathlib, time, urllib.parse, urllib.request

AQUI = pathlib.Path(__file__).resolve().parent.parent
CACHE = AQUI.parent / 'data' / 'este_osm' / 'golf.json'
SALIDA = AQUI / 'src' / 'golfCostaTeguiseDatos.js'
LAT0, LON0, R = 28.9625, -13.55, 6378137.0
KX = math.radians(1) * R * math.cos(math.radians(LAT0))
KZ = math.radians(1) * R
CAJA = (1400, 3400, -5200, -3700)   # x0, x1, z0, z1 en metros del juego
SERVERS = ['https://overpass-api.de/api/interpreter', 'https://lz4.overpass-api.de/api/interpreter',
           'https://overpass.kumi.systems/api/interpreter']


def bajar():
    if CACHE.exists():
        return json.loads(CACHE.read_text(encoding='utf8'))
    x0, x1, z0, z1 = CAJA
    bb = '(%.5f,%.5f,%.5f,%.5f)' % (LAT0 - z1 / KZ, LON0 + x0 / KX, LAT0 - z0 / KZ, LON0 + x1 / KX)
    q = '[out:json][timeout:90];way["golf"]%s;out geom tags;' % bb
    for i in range(9):
        try:
            req = urllib.request.Request(SERVERS[i % 3] + '?' + urllib.parse.urlencode({'data': q}),
                                         headers={'User-Agent': 'mapa-juego-prototipo/1.0'})
            el = json.loads(urllib.request.urlopen(req, timeout=120).read()).get('elements', [])
            CACHE.parent.mkdir(parents=True, exist_ok=True)
            CACHE.write_text(json.dumps(el), encoding='utf8')
            return el
        except Exception as e:
            print('reintento', i, str(e)[:80], flush=True)
            time.sleep(6)
    raise SystemExit('no se pudo bajar')


def main():
    grupos = {'fairway': [], 'green': [], 'tee': [], 'bunker': [], 'water_hazard': []}
    for e in bajar():
        k = e.get('tags', {}).get('golf')
        g = e.get('geometry') or []
        if k not in grupos or len(g) < 4 or g[0] != g[-1]:
            continue
        p = [[round((q['lon'] - LON0) * KX, 1), round((LAT0 - q['lat']) * KZ, 1)] for q in g[:-1]]
        grupos[k].append(p)
    for k in grupos:
        grupos[k].sort(key=lambda p: (p[0][0], p[0][1]))
    lineas = ['/**', ' * Las calles (fairways), los greens y las salidas del campo de golf de Costa Teguise, en metros del juego.',
              ' * Datos de OpenStreetMap (golf = fairway, green, tee...). No se toca a mano: lo escribe',
              ' * tools/costa_teguise_golf.py (consulta del %s).' % time.strftime('%d/%m/%Y'), ' */']
    nombres = {'fairway': 'CALLES', 'green': 'GREENS', 'tee': 'SALIDAS', 'bunker': 'BUNKERS', 'water_hazard': 'AGUA'}
    for k, nombre in nombres.items():
        lineas.append('export const %s = [' % nombre)
        for p in grupos[k]:
            lineas.append('  ' + json.dumps(p, separators=(',', ':')) + ',')
        lineas.append('];')
    SALIDA.write_text('\n'.join(lineas) + '\n', encoding='utf8')
    print({k: len(v) for k, v in grupos.items()}, SALIDA.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
