# -*- coding: utf-8 -*-
"""Relieve de verdad de la subida a Tahiche y del pueblo: genera public/map/terreno-tahiche.json.

Baja del servicio WCS del IGN el MDT05 (LiDAR del PNOA, CC BY 4.0, (c) Instituto Geografico Nacional) del bloque
que queda al NORTE de la malla de relieve de siempre (terreno.json mas la franja de terreno-norte.json) y al OESTE
del bloque del este (terreno-este.json), con su misma malla de 10 m. terrain.js (relieveTahiche) lo pone encima:
la malla del juego ya llegaba hasta ahi desde la Version 212, pero sin dato (repetia hacia el norte la ultima fila).
Es el programa de tools/costa_teguise_relieve.py con otra caja.

Para que no haya escalon con los bloques vecinos (que salen del mismo MDT05), el suavizado se hace con un margen
de celdas de mas por cada lado, que luego se quita: asi el borde no se suaviza distinto que el interior.

Se baja a trozos (el servicio corta las peticiones grandes) y cada trozo se guarda en ../tools/cache.
Uso, desde la carpeta del juego:   python tools/tahiche_relieve.py
"""
import base64, json, math, os, struct, time, urllib.request
from datetime import date

AQUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = os.path.join(AQUI, 'public', 'map', 'terreno.json')
ESTE = os.path.join(AQUI, 'public', 'map', 'terreno-este.json')
NORTE = os.path.join(AQUI, 'public', 'map', 'terreno-norte.json')
SALIDA = os.path.join(AQUI, 'public', 'map', 'terreno-tahiche.json')
CACHE = os.path.join(os.path.dirname(AQUI), 'tools', 'cache')
WCS = 'https://servicios.idee.es/wcs-inspire/mdt'

COLUMNAS = 480        # 4,8 km: de x = -2826 a x = 1974 (300 m dentro del bloque del este, donde el suyo ya manda del todo)
FILAS_NORTE = 460     # 4,6 km hacia el norte desde terreno.json (hasta z = -7631, como el bloque del este)
FILAS = 405           # hasta z = -3581: 50 m dentro de la malla de siempre, donde terrain.js funde lo nuevo
RAMPA_OESTE = 300.0   # por el oeste entra poco a poco (alli sigue la fila repetida de siempre)
MARGEN = 6            # celdas de mas por cada lado para suavizar (se quitan al final)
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


def descifrar(ruta):
    m = json.load(open(ruta, encoding='utf8'))
    crudo = base64.b64decode(m['b64'])
    return m, struct.unpack('<%dH' % (len(crudo) // 2), crudo)


def main():
    base = json.load(open(BASE, encoding='utf8'))
    este = json.load(open(ESTE, encoding='utf8'))
    cell = base['cell']
    x1 = este['x0'] + 300.0
    x0 = x1 - COLUMNAS * cell
    z0 = base['z0'] - FILAS_NORTE * cell
    nx, nz = COLUMNAS, FILAS
    if abs(z0 - este['z0']) > 0.01 or abs((x0 - base['x0']) / cell - round((x0 - base['x0']) / cell)) > 1e-6:
        raise SystemExit('la malla no cuadra con la de los vecinos')
    # la malla de trabajo, con su margen
    mx0, mz0, mnx, mnz = x0 - MARGEN * cell, z0 - MARGEN * cell, nx + 2 * MARGEN, nz + 2 * MARGEN
    mx1, mz1 = mx0 + mnx * cell, mz0 + mnz * cell
    esq = [a_utm(x, z) for x in (mx0, mx1) for z in (mz0, mz1)]
    ux0, ux1 = borde(min(e[0] for e in esq) - 30, False), borde(max(e[0] for e in esq) + 30, True)
    uy0, uy1 = borde(min(e[1] for e in esq) - 30, False), borde(max(e[1] for e in esq) + 30, True)
    print('bloque del juego: x %.2f..%.2f, z %.2f..%.2f (%d x %d celdas)' % (x0, x0 + nx * cell, z0, z0 + nz * cell, nx, nz), flush=True)
    os.makedirs(CACHE, exist_ok=True)
    trozos = []
    nx_t = int(math.ceil((ux1 - ux0) / TROZO))
    ny_t = int(math.ceil((uy1 - uy0) / TROZO))
    for a in range(nx_t):
        for b in range(ny_t):
            # cada trozo pisa 10 m al siguiente, para poder interpolar en la costura
            tx0, ty0 = ux0 + a * TROZO, uy0 + b * TROZO
            tx1, ty1 = min(ux1, tx0 + TROZO + 10), min(uy1, ty0 + TROZO + 10)
            t = bajar_trozo(tx0, tx1, ty0, ty1, 'mdt05_tahiche_%d_%d.asc' % (a, b))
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

    H = [0.0] * (mnx * mnz)
    for j in range(mnz):
        z = mz0 + (j + 0.5) * cell
        for i in range(mnx):
            x = mx0 + (i + 0.5) * cell
            ux, uy = a_utm(x, z)
            H[j * mnx + i] = max(0.0, altura(ux, uy))
        if j % 100 == 0:
            print('  fila', j, 'de', mnz, flush=True)
    for _ in range(SUAVIZADO):
        out = [0.0] * len(H)
        for j in range(mnz):
            for i in range(mnx):
                s = n = 0
                for dj in (-1, 0, 1):
                    jj = j + dj
                    if jj < 0 or jj >= mnz:
                        continue
                    for di in (-1, 0, 1):
                        ii = i + di
                        if 0 <= ii < mnx:
                            s += H[jj * mnx + ii]
                            n += 1
                out[j * mnx + i] = s / n
        H = out
    # fuera el margen
    H = [H[(j + MARGEN) * mnx + i + MARGEN] for j in range(nz) for i in range(nx)]

    # comprobacion de las costuras con los vecinos (mismo MDT05): lo que se llevan en la franja que comparten
    em, ev = descifrar(ESTE)
    peor = suma = n = 0
    for j in range(0, nz - 6):
        je = int(round((z0 - em['z0']) / cell)) + j
        for i in range(nx - 25, nx):
            ie = int(round((x0 - em['x0']) / cell)) + i
            d = abs(H[j * nx + i] - ev[je * em['nx'] + ie] / 100.0)
            peor = max(peor, d); suma += d; n += 1
    print('costura con el este (ultimos 250 m): media %.3f m, peor %.3f m' % (suma / n, peor), flush=True)
    nm, nv = descifrar(NORTE)
    peor = suma = n = 0
    for j in range(nz - 5, nz):
        jn = int(round((z0 + j * cell - nm['z0']) / cell))
        for i in range(nx):
            i_n = int(round((x0 - nm['x0']) / cell)) + i
            if i_n >= nm['nx']:
                continue
            d = abs(H[j * nx + i] - nv[jn * nm['nx'] + i_n] / 100.0)
            peor = max(peor, d); suma += d; n += 1
    print('costura con la franja del norte (50 m): media %.3f m, peor %.3f m' % (suma / max(1, n), peor), flush=True)

    crudo = struct.pack('<%dH' % len(H), *[min(65535, int(round(h * 100))) for h in H])
    meta = {
        'x0': x0, 'z0': z0, 'cell': cell, 'nx': nx, 'nz': nz, 'rampaOeste': RAMPA_OESTE, 'unidad': 'cm', 'orden': 'filas de z creciente (norte a sur)',
        'fuente': 'IGN/CNIG MDT05 (LiDAR PNOA), WCS INSPIRE Elevacion4083_5, remuestreado a 10 m y suavizado',
        'licencia': 'CC BY 4.0 (c) Instituto Geografico Nacional', 'consulta': date.today().isoformat(),
        'datos': 'base64 de Uint16 little-endian; alturas reales sobre el mar',
        'b64': base64.b64encode(crudo).decode('ascii'),
    }
    json.dump(meta, open(SALIDA, 'w', encoding='utf8'), ensure_ascii=False)
    print('hecho: %d x %d celdas, min %.1f m, max %.1f m -> %s' % (nx, nz, min(H), max(H), SALIDA), flush=True)


if __name__ == '__main__':
    main()
