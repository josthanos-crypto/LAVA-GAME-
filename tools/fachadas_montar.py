"""Junta lo descrito casa a casa (res/*.json) con los tramos (tramos_id.json) y escribe los dos archivos del juego.

Uso: python tools/fachadas_montar.py <carpeta de trabajo> <carpeta del juego> <version>
Sale src/barrios/compartido/fachadasCasaV<version>.js (las casas: ancho, alto, color) y
src/fachadasDibujadas/calles/v<version>_fotos_nuevas.js (su fachada dibujada). Ver tools/fachadas_nuevas.md.
"""
import glob, json, os, re, sys

W, G, VER = sys.argv[1:4]
TRAMOS = {t['id']: t for t in json.load(open(os.path.join(W, 'tramos_id.json'), encoding='utf-8'))['tramos']}
RES = {}
for f in sorted(glob.glob(os.path.join(W, 'res', '*.json'))):
    for r in json.load(open(f, encoding='utf-8')):
        RES[r['id']] = r

HUECOS = {'P', 'PA', 'PD', 'V', 'VR', 'VC', 'VA', 'B', 'G', 'M', 'Mr', 'E', 'Es', 'VB', 'T', '_'}
ALTOS = (4.0, 6.6, 9.4, 12.0, 14.8, 17.6, 20.4)   # (Version 208) el centro tiene bloques de cinco a siete plantas
SOLARES = {'tapia', 'murete', 'abierto', 'coches', 'sin_ver'}   # (Version 226) sin_ver: no se toca
COLOR = re.compile(r'^#[0-9a-fA-F]{6}$')
avisos = []


def huecos(s, donde):
    out = []
    for tok in str(s).split():
        k, _, w = tok.partition(':')
        if k not in HUECOS:
            avisos.append(f'{donde}: hueco raro {tok!r} quitado')
            continue
        if w:
            try:
                w = max(0.4, min(12, float(w)))
            except ValueError:
                w = ''
        out.append(f'{k}:{w:g}' if w else k)
    return ' '.join(out)


def js(v):
    if isinstance(v, dict):
        return '{ ' + ', '.join(f'{k}: {js(x)}' if re.match(r'^[A-Za-z_]\w*$', k) else f'{json.dumps(k)}: {js(x)}'
                                for k, x in v.items()) + ' }'
    if isinstance(v, list):
        return '[' + ', '.join(js(x) for x in v) + ']'
    if isinstance(v, bool):
        return 'true' if v else 'false'
    if isinstance(v, float):
        return f'{v:g}'
    if isinstance(v, str):
        return "'" + v.replace('\\', '\\\\').replace("'", "\\'") + "'"
    if v is None:
        return 'null'
    return str(v)


def limpiar_dib(d, pared, donde):
    if not isinstance(d, dict):
        return None
    d = dict(d)
    if 'pared' not in d or not (d['pared'] == 'bloque' or COLOR.match(str(d['pared']))):
        d['pared'] = pared
    for k in ('bajo', 'alto', 'ultima'):
        if k in d:
            d[k] = huecos(d[k], f'{donde} {k}')
            if not d[k] and k != 'bajo':
                del d[k]
    if not d.get('bajo'):
        avisos.append(f'{donde}: sin bajo, se pone P')
        d['bajo'] = 'P'
    for k, v in list(d.items()):
        if v is None or v is False:
            del d[k]
    return d


def lado_txt(t):
    return 'acera izquierda' if t['lado'] == 'izq' else 'acera derecha'


def solapa(e, o):
    """metros que se pisan dos tramos del mismo bloque a lo largo de la fachada"""
    if e['k'] != o['k']:
        return 0
    ux, uz = (e['b'][0] - e['a'][0]) / e['L'], (e['b'][1] - e['a'][1]) / e['L']
    # (Version 226) dos caras distintas del mismo bloque (delante y costado) no se pisan: tienen que ir paralelas y juntas
    vx, vz = (o['b'][0] - o['a'][0]) / o['L'], (o['b'][1] - o['a'][1]) / o['L']
    if abs(ux * vx + uz * vz) < 0.9 or abs((o['a'][0] - e['a'][0]) * -uz + (o['a'][1] - e['a'][1]) * ux) > 3:
        return 0
    pa = (o['a'][0] - e['a'][0]) * ux + (o['a'][1] - e['a'][1]) * uz
    pb = (o['b'][0] - e['a'][0]) * ux + (o['b'][1] - e['a'][1]) * uz
    return min(e['L'], max(pa, pb)) - max(0, min(pa, pb))


puestos = []
casa_lines, dib_lines = [], []
n_tramos = n_casas = n_solar = n_omit = 0
rotulos = []
for tid in sorted(TRAMOS):
    t, r = TRAMOS[tid], RES.get(tid)
    if not r:
        avisos.append(f'{tid}: sin describir')
        continue
    if r.get('omitir') or not r.get('casas'):
        n_omit += 1
        continue
    pisa = next((p['id'] for p in puestos if solapa(p, t) > 0.5), None)
    if pisa:
        avisos.append(f'{tid}: pisa a {pisa} en el mismo bloque, fuera')
        n_omit += 1
        continue
    puestos.append(t)
    pasos = [f['paso'] for f in t['fotos']]
    rango = f'pasos {pasos[0]}-{pasos[-1]}' if len(pasos) > 1 else f'paso {pasos[0]}'
    nota = f"{t['calle']}, {lado_txt(t)}, {rango} ({t['barrio']}, intento {t['intento']})"
    cs = r['casas']
    suma = sum(max(0.5, float(c.get('ancho') or 6)) for c in cs)
    k = t['L'] / suma
    casas, anchos, altos, dibs = [], [], [], []
    for i, c in enumerate(cs):
        w = round(max(0.5, float(c.get('ancho') or 6)) * k, 1)
        h = float(c.get('alto') or 0)
        h = 0 if h < 2 else min(ALTOS, key=lambda a: abs(a - h))
        pared = c.get('pared') if COLOR.match(str(c.get('pared'))) else '#f1eee7'
        extra = {}
        if h == 0:
            extra['solar'] = c.get('solar') if c.get('solar') in SOLARES else 'abierto'
            n_solar += 1
            dib = None
        else:
            if c.get('tienda'):
                extra['tienda'] = True
            dib = limpiar_dib(c.get('dib'), pared, f'{tid} casa {i}')
            n_casas += 1
        casas.append([w, h, pared] + ([extra] if extra else []))
        anchos.append(w)
        altos.append(h)
        dibs.append(dib)
    for ro in r.get('rotulos') or []:
        rotulos.append({'id': tid, 'calle': t['calle'], **ro})
    n_tramos += 1
    # ajustar: el kit mira qué hay en el sitio de cada casa (esquinas, piezas a mano, interior de manzana): kitCalles.js
    dentro = f', dentro: {js(t["dentro"])}' if t.get('dentro') else ''   # (Version 222) hacia donde entra la casa
    casa_lines.append(f'  // {nota}\n  {{ a: {js(t["a"])}, b: {js(t["b"])}, fondo: {t["fondo"]}{dentro}, ajustar: true, casas: [\n    '
                      + ', '.join(js(c) for c in casas) + '] },')
    cuerpo = '\n'.join(f'      {js(d) if d else "null"},' for d in dibs)
    dib_lines.append(f'    // {tid}: {nota}\n    {{ id: \'{tid}\', a: {js(t["a"])}, b: {js(t["b"])}, anchos: {js(anchos)}, '
                     f'altos: {js(altos)}, casas: [\n{cuerpo}\n    ] }},')

CAB = (f'/**\n * (Version {VER}) Casas de la cola de capturas de fachadas (ver VERSION_WEB.txt, Version {VER}).\n'
       ' * Cada tramo: los pasos seguidos que dan al mismo bloque generico (pruebas/cruceFotos.js). Casas de a hacia b:\n'
       ' * [ancho, alto, color, extra]; alto 0 = solar. Se juntan al final de ACERAS en fachadasCasa.js.\n */\n')
with open(os.path.join(G, 'src', 'barrios', 'compartido', f'fachadasCasaV{VER}.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(CAB + 'export default [\n' + '\n'.join(casa_lines) + '\n];\n')
CAB2 = (f'/**\n * Fachadas dibujadas de la Version {VER}: los tramos de src/barrios/compartido/fachadasCasaV{VER}.js, de las\n'
        ' * capturas de Look Around de la cola. Descritas casa a casa mirando cada foto (solo se miran). null = solar.\n */\n\n')
with open(os.path.join(G, 'src', 'fachadasDibujadas', 'calles', f'v{VER}_fotos_nuevas.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(CAB2 + f"export default {{\n  nombre: 'fotos nuevas v{VER}',\n  aceras: [\n" + '\n'.join(dib_lines) + '\n  ],\n};\n')
json.dump(rotulos, open(os.path.join(W, 'rotulos_leidos.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'tramos {n_tramos}, casas {n_casas}, solares {n_solar}, omitidos {n_omit}, rotulos {len(rotulos)}')
for a in avisos:
    print('AVISO', a)
