"""Fachadas dibujadas encima de casas hechas a mano (los kits de aceras de src/barrios/), como en la Version 207.

Uso: python tools/fachadas_montar_mano.py <carpeta de trabajo> <carpeta del juego> <version>
Lee <trabajo>/mano_id.json (cada acera del kit con las fotos que le dan: id, a, b, anchos, altos, archivo) y
<trabajo>/res/*.json (por id, `casas`: una descripcion `dib` o null por casa, en el orden de la acera).
Escribe src/fachadasDibujadas/calles/v<version>_casas_a_mano.js. No toca los kits: mismas a, b y anchos.
Ver tools/fachadas_nuevas.md.
"""
import glob, json, os, re, sys

W, G, VER = sys.argv[1:4]
MANO = json.load(open(os.path.join(W, 'mano_id.json'), encoding='utf-8'))
RES = {}
for f in sorted(glob.glob(os.path.join(W, 'res', '*.json'))):
    for r in json.load(open(f, encoding='utf-8')):
        RES[r['id']] = r

HUECOS = {'P', 'PA', 'PD', 'V', 'VR', 'VC', 'VA', 'B', 'G', 'M', 'Mr', 'E', 'Es', 'VB', 'T', '_'}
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


def limpiar(d, donde):
    if not isinstance(d, dict):
        return None
    d = dict(d.get('dib') if isinstance(d.get('dib'), dict) else d)
    for k in ('ancho', 'tienda', 'solar', 'n'):
        d.pop(k, None)
    if 'alto' in d and not isinstance(d['alto'], str):
        del d['alto']
    if 'pared' in d and not (d['pared'] == 'bloque' or COLOR.match(str(d['pared']))):
        del d['pared']
    for k in ('bajo', 'alto', 'ultima'):
        if k in d:
            d[k] = huecos(d[k], f'{donde} {k}')
            if not d[k]:
                del d[k]
    if not d.get('bajo'):
        return None
    for k, v in list(d.items()):
        if v is None or v is False:
            del d[k]
    return d


lineas = []
n_aceras = n_casas = n_null = n_omit = 0
rotulos = []
for g in MANO:
    tid, r = g['id'], RES.get(g['id'])
    if not r:
        avisos.append(f'{tid}: sin describir')
        continue
    if r.get('omitir') or not r.get('casas'):
        n_omit += 1
        continue
    cs = list(r['casas'])
    n = len(g['anchos'])
    if len(cs) != n:
        avisos.append(f'{tid}: vienen {len(cs)} casas y la acera tiene {n}: fuera')
        n_omit += 1
        continue
    dibs = [limpiar(c, f'{tid} casa {i + 1}') for i, c in enumerate(cs)]
    # un solar de la acera (alto 0) no lleva dibujo
    dibs = [None if not g['altos'][i] else d for i, d in enumerate(dibs)]
    if not any(dibs):
        n_omit += 1
        continue
    for ro in r.get('rotulos') or []:
        rotulos.append({'id': tid, 'calle': g['fotos'][0]['calle'], **ro})
    pasos = sorted(set(f['paso'] for f in g['fotos']))
    n_aceras += 1
    n_casas += sum(1 for d in dibs if d)
    n_null += sum(1 for d in dibs if not d)
    cuerpo = '\n'.join(f'      {js(d) if d else "null"},' for d in dibs)
    lineas.append(f"    // {tid}: {g['fotos'][0]['calle']}: acera hecha a mano de src/barrios/{g['archivo']} (pasos {', '.join(map(str, pasos))})\n"
                  f"    {{ id: '{tid}', a: {js(g['a'])}, b: {js(g['b'])}, anchos: {js(g['anchos'])}, altos: {js(g['altos'])}, casas: [\n{cuerpo}\n    ] }},")

CAB = (f'/**\n * Fachadas dibujadas de la Version {VER} sobre casas hechas a mano (los kits de aceras de src/barrios/), que tenían\n'
       ' * color y altura pero las ventanas genéricas. Mismas a, b y anchos que su acera del kit; cada casa descrita mirando\n'
       ' * las fotos de Look Around de la cola (solo se miran). null = casa que no sale clara en las fotos: se queda como estaba.\n */\n\n')
with open(os.path.join(G, 'src', 'fachadasDibujadas', 'calles', f'v{VER}_casas_a_mano.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(CAB + f"export default {{\n  nombre: 'casas a mano v{VER}',\n  aceras: [\n" + '\n'.join(lineas) + '\n  ],\n};\n')
json.dump(rotulos, open(os.path.join(W, 'rotulos_leidos_mano.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(f'aceras a mano {n_aceras}, casas dibujadas {n_casas}, sin dibujo {n_null}, omitidas {n_omit}, rotulos {len(rotulos)}')
for a in avisos:
    print('AVISO', a)
