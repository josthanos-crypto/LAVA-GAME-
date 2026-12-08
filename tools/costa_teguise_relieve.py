# -*- coding: utf-8 -*-
"""Relieve de verdad de Las Caletas y Costa Teguise: genera public/map/terreno-este.json.

Baja del servicio WCS del IGN el MDT05 (LiDAR del PNOA, CC BY 4.0, (c) Instituto Geografico Nacional) del
bloque que queda al ESTE y al NORTE de la malla de relieve del juego (terreno.json mas las filas del norte),
con su misma malla de 10 m. terrain.js (relieveEste) lo cose al relieve de siempre. Es el mismo programa que
tools/puerto_del_carmen_relieve.py, mirando hacia el otro lado.

Se baja a trozos (el servicio corta las peticiones grandes) y cada trozo se guarda en ../tools/cache.
Uso, desde la carpeta del juego:   python tools/costa_teguise_relieve.py
"""
import base64, json, math, os, struct, time, urllib.request
from datetime import date

AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(AQUI, 'public', 'map', 'terreno.json')
SALIDA = os.path.join(AQUI, 'public', 'map', 'terreno-este.json')
CACHE = os.path.join(os.path.dirname(AQUI), 'tools', 'cache')
WCS = 'https://servicios.idee.es/wcs-inspire/mdt'

COLUMNAS = 500        # 5 km hacia el este desde el borde de terreno.json (hasta x = 8674: pasado Los Ancones)
SOLAPE = 200          # y 2 km hacia el oeste, pisando terreno.json: para el norte de Costa Teguise (desde x = 1674)
X_VIEJO = 3274.0      # al oeste de aqui y al sur de Z_VIEJO manda el relieve de siempre: esas celdas se dejan a 0
Z_VIEJO = -3480.0     # (terrain.js funde lo nuevo en los ultimos 50 m de la malla vieja: x > 3374 y z < -3581)
FILAS_NORTE = 460     # 4,6 km hacia el norte desde terreno.json (hasta z = -7631: el norte de Costa Teguise)
Z_SUR = 0.0           # hasta donde llega hacia el sur (m del juego): mas abajo, al este de Arrecife, es mar
SUAVIZADO = 2         # pasadas 3x3, como alturas_calles.py
TROZO = 2500.0        # lado de cada peticion al IGN, en metros

LAT0, LON0 = 28.9625, -13.55
KX, KZ = 111320 * math.cos(math.radians(LAT0)), 111320


def utm28(lat, lon):
    a, f, k0, lon0 = 6378137.0, 1 / 298.257222101, 0.9996, math.radians(-15)
    e2 = f * (2 - f)
    ep2 = e2 / (1 - e2)
    la, lo = math.radians(lat), math.radians(lon)
    n = a / math.sqrt(1 - e2 * math.sin(la) ** 2)
    t, c, aa = math.tan(la) ** 2, ep2 * math.cos(la) ** 2, math.cos(la) * (lo - lon0)
    m = a * ((1 - e2 / 4 - 3 * e2 ** 2 / 64 - 5 * e2 ** 3 / 256) * la
             - (3 * e2 / 8 + 3 * e2 ** 2 / 32 + 45 * e2 ** 3 / 1024) * math.sin(2 * la)
             + (15 * e2 ** 2 / 256 + 45 * e2 ** 3 / 1024) * math.sin(4 * la) - (35 * e2 ** 3 / 3072) * math.sin(6 * la))
    x = k0 * n * (aa + (1 - t + c) * aa ** 3 / 6 + (5 - 18 * t + t * t + 72 * c - 58 * ep2) * aa ** 5 / 120) + 500000
    y = k0 * (m + n * math.tan(la) * (aa * aa / 2 + (5 - t + 9 * c + 4 * c * c) * aa ** 4 / 24
                                      + (61 - 58 * t + t * t + 600 * c - 330 * ep2) * aa ** 6 / 720))
    return x, y


def a_utm(x, z):
    return utm28(LAT0 - z / KZ, LON0 + x / KX)


def borde(v, arriba):
    """al borde de las celdas de 5 m del IGN (acaban en ,5): asi el servicio no remuestrea"""
    return (math.ceil if arriba else math.floor)((v - 2.5) / 5) * 5 + 2.5


class Trozo:
    def __init__(self, texto):
        lineas = texto.split('\n')
        cab, k = {}, 0
        while k < len(lineas):
            p = lineas[k].split()
            if len(p) != 2 or not p[0][0].isalpha():
                break
            cab[p[0].lower()] = float(p[1])
            k += 1
        self.nc, self.nr = int(cab['ncols']), int(cab['nrows'])
        self.cell = cab.get('cellsize', cab.get('dx'))
        if 'dx' in cab and abs(cab['dx'] - cab.get('dy', cab['dx'])) > 1e-3:
            raise SystemExit('trozo remuestreado (dx distinto de dy)')
        self.x0 = cab.get('xllcorner', cab.get('xllcenter', 0) - self.cell / 2)
        self.y0 = cab.get('yllcorner', cab.get('yllcenter', 0) - self.cell / 2)
        self.nodata = cab.get('nodata_value', -9999)
        self.v = [float(t) for t in ' '.join(lineas[k:]).split()]
        if len(self.v) != self.nc * self.nr:
            raise SystemExit('trozo incompleto: %d de %d' % (len(self.v), self.nc * self.nr))

    def at(self, x, y):
        c = (x - self.x0) / self.cell - 0.5
        r = (self.y0 + self.nr * self.cell - y) / self.cell - 0.5
        c0, r0 = int(math.floor(c)), int(math.floor(r))
        if c0 < 0 or r0 < 0 or c0 + 1 >= self.nc or r0 + 1 >= self.nr:
            return None
        fx, fy = c - c0, r - r0
        q = [self.v[(r0 + i) * self.nc + c0 + j] for i in (0, 1) for j in (0, 1)]
        q = [0.0 if (v == self.nodata or v < -50) else v for v in q]   # sin dato = mar
        return (q[0] * (1 - fx) + q[1] * fx) * (1 - fy) + (q[2] * (1 - fx) + q[3] * fx) * fy


def bajar_trozo(x0, x1, y0, y1, nombre):
    ruta = os.path.join(CACHE, nombre)
    if not os.path.exists(ruta):
        url = ('%s?SERVICE=WCS&VERSION=2.0.1&REQUEST=GetCoverage&COVERAGEID=Elevacion4083_5'
               '&SUBSET=x(%.1f,%.1f)&SUBSET=y(%.1f,%.1f)&FORMAT=application/asc' % (WCS, x0, x1, y0, y1))
        for intento in range(5):
            try:
                with urllib.request.urlopen(url, timeout=300) as r:
                    datos = r.read()
                k = datos.find(b'ncols')
                if k < 0:
                    raise ValueError('sin malla: ' + datos[:200].decode('utf8', 'replace'))
                fin = datos.find(b'--wcs', k)
                datos = datos[k:fin if fin > 0 else len(datos)]
                with open(ruta, 'wb') as fh:
                    fh.write(datos)
                break
            except Exception as e:
                print('  reintento', nombre, intento, str(e)[:120], flush=True)
                time.sleep(8)
        else:
            raise SystemExit('no se pudo bajar ' + nombre)
    with open(ruta, encoding='ascii') as fh:
        return Trozo(fh.read())


def main():
    base = json.load(open(BASE, encoding='utf8'))
    cell = base['cell']
    x0 = base['x0'] + (base['nx'] - SOLAPE) * cell
    z0 = base['z0'] - FILAS_NORTE * cell
    nx = COLUMNAS + SOLAPE
    nz = int(math.ceil((Z_SUR - z0) / cell))
    x1, z1 = x0 + nx * cell, z0 + nz * cell
    esq = [a_utm(x, z) for x in (x0, x1) for z in (z0, z1)]
    ux0, ux1 = borde(min(e[0] for e in esq) - 30, False), borde(max(e[0] for e in esq) + 30, True)
    uy0, uy1 = borde(min(e[1] for e in esq) - 30, False), borde(max(e[1] for e in esq) + 30, True)
    print('bloque del juego: x %.2f..%.2f, z %.2f..%.2f (%d x %d celdas)' % (x0, x1, z0, z1, nx, nz), flush=True)
    os.makedirs(CACHE, exist_ok=True)
    trozos = []
    nx_t = int(math.ceil((ux1 - ux0) / TROZO))
    ny_t = int(math.ceil((uy1 - uy0) / TROZO))
    for a in range(nx_t):
        for b in range(ny_t):
            # cada trozo pisa 10 m al siguiente, para poder interpolar en la costura
            tx0, ty0 = ux0 + a * TROZO, uy0 + b * TROZO
            tx1, ty1 = min(ux1, tx0 + TROZO + 10), min(uy1, ty0 + TROZO + 10)
            t = bajar_trozo(tx0, tx1, ty0, ty1, 'mdt05_este_%d_%d.asc' % (a, b))
            t.caja = (tx0, tx1, ty0, ty1)
            trozos.append(t)
            print('  trozo %d,%d: %d x %d de %s m' % (a, b, t.nc, t.nr, t.cell), flush=True)

    def altura(ux, uy):
        for t in trozos:
            if t.caja[0] <= ux <= t.caja[1] and t.caja[2] <= uy <= t.caja[3]:
                h = t.at(ux, uy)
                if h is not None:
                    return h
        return 0.0

    H = [0.0] * (nx * nz)
    for j in range(nz):
        z = z0 + (j + 0.5) * cell
        for i in range(nx):
            x = x0 + (i + 0.5) * cell
            ux, uy = a_utm(x, z)
            H[j * nx + i] = max(0.0, altura(ux, uy))
        if j % 100 == 0:
            print('  fila', j, 'de', nz, flush=True)
    for _ in range(SUAVIZADO):
        out = [0.0] * len(H)
        for j in range(nz):
            for i in range(nx):
                s = n = 0
                for dj in (-1, 0, 1):
                    jj = j + dj
                    if jj < 0 or jj >= nz:
                        continue
                    for di in (-1, 0, 1):
                        ii = i + di
                        if 0 <= ii < nx:
                            s += H[jj * nx + ii]
                            n += 1
                out[j * nx + i] = s / n
        H = out
    for j in range(nz):
        if z0 + (j + 0.5) * cell <= Z_VIEJO:
            continue
        for i in range(nx):
            if x0 + (i + 0.5) * cell < X_VIEJO:
                H[j * nx + i] = 0.0
    crudo = struct.pack('<%dH' % len(H), *[min(65535, int(round(h * 100))) for h in H])
    meta = {
        'x0': x0, 'z0': z0, 'cell': cell, 'nx': nx, 'nz': nz, 'xViejo': X_VIEJO, 'zViejo': Z_VIEJO, 'unidad': 'cm', 'orden': 'filas de z creciente (norte a sur)',
        'fuente': 'IGN/CNIG MDT05 (LiDAR PNOA), WCS INSPIRE Elevacion4083_5, remuestreado a 10 m y suavizado',
        'licencia': 'CC BY 4.0 (c) Instituto Geografico Nacional', 'consulta': date.today().isoformat(),
        'datos': 'base64 de Uint16 little-endian; alturas reales sobre el mar',
        'b64': base64.b64encode(crudo).decode('ascii'),
    }
    json.dump(meta, open(SALIDA, 'w', encoding='utf8'), ensure_ascii=False)
    print('hecho: %d x %d celdas, max %.1f m -> %s' % (nx, nz, max(H), SALIDA), flush=True)


if __name__ == '__main__':
    main()
