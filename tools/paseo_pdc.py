"""Paseo maritimo de Playa Honda a Puerto del Carmen (aeropuerto, Matagorda, Los Pocillos y Avenida de las Playas),
sacado de OpenStreetMap (../data/pdc_osm/paseos.json): se busca el camino peatonal mas corto de una punta a la otra
(que es el paseo), se suaviza y se le da ancho hacia los dos lados sin pisar calzadas ni edificios.
Deja tools/paseo_trazados/P.final.json (lo junta tools/paseo_montar.py).
Uso: python tools/paseo_pdc.py"""
import collections, heapq, json, math, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATOS = os.path.join(RAIZ, '..', 'data', 'pdc_osm')
LAT0, LON0, R = 28.9625, -13.55, 6378137
KX = math.pi / 180 * R * math.cos(math.radians(LAT0))
KZ = math.pi / 180 * R
DESDE = (-4701.0, 1561.0)      # donde acaba el paseo de Playa Honda (tramo E)
HASTA = (-11374.0, 4604.0)     # final de la Avenida de las Playas, junto al pueblo viejo
ANCHO = 6.0
MEDIO_MIN = 1.3                # medio ancho minimo por cada lado
PASO = 5.0
TRAMO = 320.0                  # largo de cada tramo
ZONAS = [(-5900, 'Guacimeta, junto al aeropuerto'), (-7000, 'Matagorda'), (-7900, 'Los Pocillos'), (-1e9, 'Avenida de las Playas')]


def xz(g):
    return ((g['lon'] - LON0) * KX, -(g['lat'] - LAT0) * KZ)


def cargar(f):
    d = json.load(open(os.path.join(DATOS, f), encoding='utf8'))
    return d['elements'] if isinstance(d, dict) else d


def ruta_paseo():
    """camino mas corto por la red peatonal entre DESDE y HASTA, tirando hacia el lado del mar"""
    pos, adj = {}, collections.defaultdict(list)
    costa = []
    for w in cargar('costa.json'):
        l = [xz(g) for g in w['geometry']]
        for (ax, az), (bx, bz) in zip(l, l[1:]):
            n = max(1, int(math.hypot(bx - ax, bz - az) / 10))
            costa += [(ax + (bx - ax) * k / n, az + (bz - az) * k / n) for k in range(n)]
    costa = [c for c in costa if -12500 < c[0] < -4000]
    al_mar = {}

    def mar(n):
        if n not in al_mar:
            x, z = pos[n]
            al_mar[n] = math.sqrt(min((c[0] - x) ** 2 + (c[1] - z) ** 2 for c in costa))
        return al_mar[n]

    for w in cargar('paseos.json'):
        if w.get('tags', {}).get('highway') not in ('footway', 'cycleway', 'path', 'pedestrian'):
            continue
        for n, g in zip(w['nodes'], w['geometry']):
            pos[n] = xz(g)
        for a, b in zip(w['nodes'], w['nodes'][1:]):
            d = math.dist(pos[a], pos[b])
            adj[a].append((b, d)); adj[b].append((a, d))
    cel = collections.defaultdict(list)       # puentes entre puntas casi juntas que no comparten nodo
    for n, (x, z) in pos.items():
        cel[(int(x // 6), int(z // 6))].append(n)
    for n, (x, z) in pos.items():
        for dx in (-1, 0, 1):
            for dz in (-1, 0, 1):
                for m in cel.get((int(x // 6) + dx, int(z // 6) + dz), ()):
                    if m > n and math.dist(pos[n], pos[m]) < 6:
                        d = math.dist(pos[n], pos[m]) * 3 + 2
                        adj[n].append((m, d)); adj[m].append((n, d))
    a = min(pos, key=lambda n: math.dist(pos[n], DESDE))
    b = min(pos, key=lambda n: math.dist(pos[n], HASTA))
    D, prev, h = {a: 0}, {}, [(0, a)]
    while h:
        d, n = heapq.heappop(h)
        if n == b:
            break
        if d > D.get(n, 1e18):
            continue
        for m, w in adj[n]:
            w *= 1 + min(mar(m), 400) / 120      # entre dos caminos parejos, el que va mas cerca del mar
            if d + w < D.get(m, 1e18):
                D[m] = d + w; prev[m] = n; heapq.heappush(h, (d + w, m))
    r = [b]
    while r[-1] != a:
        r.append(prev[r[-1]])
    return [pos[n] for n in r[::-1]]


def remuestrear(line, paso):
    out, resto = [line[0]], paso
    for i in range(1, len(line)):
        (ax, az), (bx, bz) = line[i - 1], line[i]
        s = math.hypot(bx - ax, bz - az)
        d = resto
        while d <= s:
            out.append((ax + (bx - ax) * d / s, az + (bz - az) * d / s)); d += paso
        resto = d - s
    out.append(line[-1])
    return out


def suavizar(line, k):
    out = []
    for i in range(len(line)):
        a, b = max(0, i - k), min(len(line), i + k + 1)
        if i < k or i >= len(line) - k:
            out.append(line[i]); continue
        out.append((sum(p[0] for p in line[a:b]) / (b - a), sum(p[1] for p in line[a:b]) / (b - a)))
    return out


def dist_seg(p, a, b):
    vx, vz = b[0] - a[0], b[1] - a[1]
    L = vx * vx + vz * vz
    t = 0 if L == 0 else max(0, min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vz) / L))
    return math.hypot(p[0] - a[0] - vx * t, p[1] - a[1] - vz * t)


def dentro(P, x, z):
    d = False
    j = len(P) - 1
    for i in range(len(P)):
        (ax, az), (bx, bz) = P[i], P[j]
        if (az > z) != (bz > z) and x < (bx - ax) * (z - az) / (bz - az) + ax:
            d = not d
        j = i
    return d


def main():
    eje = suavizar(remuestrear(ruta_paseo(), PASO), 2)
    costa = [xz(g) for w in cargar('costa.json') for g in w['geometry']]
    # calzadas y edificios del juego (los dos mapas: el paseo arranca en el de Arrecife)
    segs, edis = collections.defaultdict(list), collections.defaultdict(list)
    for f in ('puerto-del-carmen.json', 'arrecife.json'):
        m = json.load(open(os.path.join(RAIZ, 'public', 'map', f), encoding='utf8'))
        for r in m['roads']:
            p = r['p']
            if max(q[0] for q in p) < -12000 or min(q[0] for q in p) > -4500:
                continue
            for a, b in zip(p, p[1:]):
                for cx in range(int(min(a[0], b[0]) // 40) - 1, int(max(a[0], b[0]) // 40) + 2):
                    for cz in range(int(min(a[1], b[1]) // 40) - 1, int(max(a[1], b[1]) // 40) + 2):
                        segs[(cx, cz)].append((a, b, r.get('w', 6.5) / 2))
        for e in m['buildings']:
            p = e['p']
            xs, zs = [q[0] for q in p], [q[1] for q in p]
            if max(xs) < -12000 or min(xs) > -4500:
                continue
            for cx in range(int(min(xs) // 40), int(max(xs) // 40) + 1):
                for cz in range(int(min(zs) // 40), int(max(zs) // 40) + 1):
                    edis[(cx, cz)].append(p)

    def libre(x, z, margen=0.4):
        c = (int(x // 40), int(z // 40))
        for a, b, hw in segs.get(c, ()):
            if dist_seg((x, z), a, b) < hw + margen:
                return False
        return not any(dentro(p, x, z) for p in edis.get(c, ()))

    def edificio(x, z):
        return any(dentro(p, x, z) for p in edis.get((int(x // 40), int(z // 40)), ()))

    filas = []
    for i, (x, z) in enumerate(eje):
        a, b = eje[max(0, i - 1)], eje[min(len(eje) - 1, i + 1)]
        L = math.hypot(b[0] - a[0], b[1] - a[1]) or 1
        nx, nz = -(b[1] - a[1]) / L, (b[0] - a[0]) / L
        cx, cz = min(costa, key=lambda c: (c[0] - x) ** 2 + (c[1] - z) ** 2)
        if (cx - x) * nx + (cz - z) * nz < 0:
            nx, nz = -nx, -nz                # la normal mira al mar
        filas.append([x, z, nx, nz])
    # el lado del mar no puede cambiar de un punto al siguiente: manda la mayoria de los vecinos
    for i in range(len(filas)):
        v = filas[max(0, i - 6):i + 7]
        sx, sz = sum(f[2] for f in v), sum(f[3] for f in v)
        if filas[i][2] * sx + filas[i][3] * sz < 0:
            filas[i][2], filas[i][3] = -filas[i][2], -filas[i][3]

    def calzada(x, z):
        return any(dist_seg((x, z), p, q) < hw for p, q, hw in segs.get((int(x // 40), int(z // 40)), ()))

    # si entre el camino y el mar queda una calzada (el camino va por la acera de tierra), el paseo salta al otro lado
    salto = []
    for x, z, nx, nz in filas:
        ult = max((d for d in (k * 0.5 for k in range(0, 51)) if calzada(x + nx * d, z + nz * d)), default=None)
        salto.append(0 if ult is None else ult + 0.6 + ANCHO / 2)
    for i, f4 in enumerate(filas):
        v = salto[max(0, i - 3):i + 4]
        s = max(v) if sum(1 for q in v if q > 0) * 2 > len(v) else 0
        f4[0] += f4[2] * s; f4[1] += f4[3] * s
    lis = suavizar([(f4[0], f4[1]) for f4 in filas], 2)
    for f4, (x, z) in zip(filas, lis):
        f4[0], f4[1] = x, z

    def medio(x, z, nx, nz, quiero):
        h = quiero
        while h > MEDIO_MIN and not libre(x + nx * h, z + nz * h):
            h -= 0.25
        return h

    pts = []
    for x, z, nx, nz in filas:
        ht = medio(x, z, -nx, -nz, ANCHO / 2)                 # hacia tierra
        hm = medio(x, z, nx, nz, ANCHO - ht)                  # lo que falte, hacia el mar
        tapado = any(edificio(x + nx * d, z + nz * d) for d in (hm + 2, hm + 5, hm + 9))
        pts.append({'x': x, 'z': z, 'nx': nx, 'nz': nz, 'hm': hm, 'ht': ht, 'muro': not tapado})
    for k in ('hm', 'ht'):                                    # anchos sin saltos
        v = [p[k] for p in pts]
        for i, p in enumerate(pts):
            w = v[max(0, i - 2):i + 3]
            p[k] = min(v[i], sum(w) / len(w))
    mu = [p['muro'] for p in pts]                             # muro: sin trozos sueltos de menos de 40 m
    for i, p in enumerate(pts):
        w = mu[max(0, i - 4):i + 5]
        p['muro'] = sum(w) * 2 > len(w)

    tramos, ini = [], 0
    por_tramo = int(TRAMO / PASO)
    while ini < len(pts) - 1:
        fin = min(len(pts) - 1, ini + por_tramo)
        for j in range(ini + 8, fin):                         # corta donde cambia el muro
            if pts[j]['muro'] != pts[ini]['muro']:
                fin = j; break
        if len(pts) - 1 - fin < 8:
            fin = len(pts) - 1
        t = pts[ini:fin + 1]
        zona = next(n for lim, n in ZONAS if t[len(t) // 2]['x'] > lim)
        tramos.append({
            'nombre': f'{zona} ({len(tramos) + 1})', 'tipo': 'paseo',
            'borde_mar': [[round(p['x'] + p['nx'] * p['hm'], 1), round(p['z'] + p['nz'] * p['hm'], 1)] for p in t],
            'borde_tierra': [[round(p['x'] - p['nx'] * p['ht'], 1), round(p['z'] - p['nz'] * p['ht'], 1)] for p in t],
            'ancho_medio': round(sum(p['hm'] + p['ht'] for p in t) / len(t), 1), 'muro': t[0]['muro'],
            'notas': 'OpenStreetMap; ancho supuesto',
        })
        ini = fin
    sal = os.path.join(RAIZ, 'tools', 'paseo_trazados', 'P.final.json')
    json.dump({'seccion': 'P', 'tramos': tramos}, open(sal, 'w', encoding='utf8'), ensure_ascii=False)
    an = [p['hm'] + p['ht'] for p in pts]
    print(len(tramos), 'tramos,', round((len(pts) - 1) * PASO), 'm; ancho', round(min(an), 1), '-', round(max(an), 1),
          'medio', round(sum(an) / len(an), 1), '; estrecho (<4 m):', sum(a < 4 for a in an) * PASO, 'm; sin muro:',
          sum(not p['muro'] for p in pts) * PASO, 'm')


if __name__ == '__main__':
    main()
