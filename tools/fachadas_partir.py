"""Parte los dos archivos grandes que deja fachadas_montar.py en trozos por zona, para no tener que leerlos enteros.

Uso: python tools/fachadas_partir.py <carpeta del juego> <version> [tramos por trozo]

Lee   src/barrios/compartido/fachadasCasaV<ver>.js          (aceras)
      src/fachadasDibujadas/calles/v<ver>_fotos_nuevas.js   (dibujos)
Deja  src/barrios/compartido/fachadasV<ver>/<zona>_NN.js + index.js + INDICE.md
      src/fachadasDibujadas/calles/v<ver>_<zona>_NN.js
Los dos grandes no se borran aqui: se quitan a mano cuando el juego carga igual con los trozos.
"""
import os
import re
import sys

G, VER = sys.argv[1], sys.argv[2]
POR_TROZO = int(sys.argv[3]) if len(sys.argv) > 3 else 50
MARGEN = 10

F_ACERAS = os.path.join(G, 'src', 'barrios', 'compartido', f'fachadasCasaV{VER}.js')
F_DIBUJOS = os.path.join(G, 'src', 'fachadasDibujadas', 'calles', f'v{VER}_fotos_nuevas.js')
D_ACERAS = os.path.join(G, 'src', 'barrios', 'compartido', f'fachadasV{VER}')
D_DIBUJOS = os.path.join(G, 'src', 'fachadasDibujadas', 'calles')

RE_ACERA = re.compile(r'^  // (?P<resto>.*)$')
RE_DIBUJO = re.compile(r'^    // (?P<id>\w+): (?P<resto>.*)$')
RE_ZONA = re.compile(r'\((?P<zona>[a-z_0-9]+), intento \d+\)\s*$')


def bloques(ruta, patron, fin):
    """Devuelve [(cabecera sin sangria, lineas del bloque)] entre el primer comentario y la linea de cierre."""
    lineas = open(ruta, encoding='utf-8').read().split('\n')
    out, actual = [], None
    for ln in lineas:
        m = patron.match(ln)
        if m:
            actual = (m, [ln])
            out.append(actual)
        elif actual is not None:
            if ln.startswith(fin):
                break
            actual[1].append(ln)
    return out


aceras = bloques(F_ACERAS, RE_ACERA, '];')
dibujos = bloques(F_DIBUJOS, RE_DIBUJO, '  ],')
if len(aceras) != len(dibujos):
    sys.exit(f'no cuadran: {len(aceras)} aceras y {len(dibujos)} dibujos')

tramos = []
for (ma, la), (md, ld) in zip(aceras, dibujos):
    if ma.group('resto') != md.group('resto'):
        sys.exit(f'orden distinto en {md.group("id")}')
    resto = md.group('resto')
    mz = RE_ZONA.search(resto)
    tramos.append({
        'id': md.group('id'),
        'zona': mz.group('zona') if mz else 'resto',
        'calle': resto.split(', acera')[0].strip(),
        'acera': la,
        'dibujo': ld,
    })

# trozos: seguidos, por zona, cortando al cambiar de calle cuando se puede
trozos = []
for t in tramos:
    ult = trozos[-1] if trozos else None
    lleno = ult and (
        len(ult['tramos']) >= POR_TROZO + MARGEN
        or (len(ult['tramos']) >= POR_TROZO - MARGEN and ult['tramos'][-1]['calle'] != t['calle'])
    )
    if ult is None or ult['zona'] != t['zona'] or lleno:
        n = 1 + sum(1 for x in trozos if x['zona'] == t['zona'])
        trozos.append({'zona': t['zona'], 'nombre': f"{t['zona']}_{n:02d}", 'tramos': []})
    trozos[-1]['tramos'].append(t)

os.makedirs(D_ACERAS, exist_ok=True)


def calles_de(tz):
    vistas = []
    for t in tz['tramos']:
        if t['calle'] not in vistas:
            vistas.append(t['calle'])
    return vistas


for tz in trozos:
    ids = f"{tz['tramos'][0]['id']} a {tz['tramos'][-1]['id']}"
    calles = ', '.join(calles_de(tz))
    with open(os.path.join(D_ACERAS, tz['nombre'] + '.js'), 'w', encoding='utf-8', newline='\n') as f:
        f.write(f"// (Version {VER}) {tz['nombre']}: tramos {ids}. Calles: {calles}.\n")
        f.write("// Casas de a hacia b: [ancho, alto, color, extra]; alto 0 = solar. Indice en INDICE.md.\n")
        f.write('export default [\n')
        for t in tz['tramos']:
            f.write('\n'.join(t['acera']).rstrip('\n') + '\n')
        f.write('];\n')
    with open(os.path.join(D_DIBUJOS, f"v{VER}_{tz['nombre']}.js"), 'w', encoding='utf-8', newline='\n') as f:
        f.write(f"// (Version {VER}) Fachadas dibujadas de {tz['nombre']}: tramos {ids}. Calles: {calles}.\n")
        f.write(f"// Sus aceras: src/barrios/compartido/fachadasV{VER}/{tz['nombre']}.js. null = solar o sin ver.\n")
        f.write('export default {\n')
        f.write(f"  nombre: 'v{VER} {tz['nombre']}',\n")
        f.write('  aceras: [\n')
        for t in tz['tramos']:
            f.write('\n'.join(t['dibujo']).rstrip('\n') + '\n')
        f.write('  ],\n};\n')

with open(os.path.join(D_ACERAS, 'index.js'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(f"// (Version {VER}) Junta los trozos de esta carpeta en el mismo orden que el archivo grande. Ver INDICE.md.\n")
    for i, tz in enumerate(trozos):
        f.write(f"import T{i:02d} from './{tz['nombre']}.js';\n")
    f.write('\nexport default [\n')
    for i in range(len(trozos)):
        f.write(f'  ...T{i:02d},\n')
    f.write('];\n')

por_calle = {}
for tz in trozos:
    for c in calles_de(tz):
        por_calle.setdefault((tz['zona'], c), []).append(tz['nombre'])

with open(os.path.join(D_ACERAS, 'INDICE.md'), 'w', encoding='utf-8', newline='\n') as f:
    f.write(f"# Version {VER}: donde esta cada calle\n\n")
    f.write("Cada trozo tiene dos archivos con el mismo nombre:\n")
    f.write(f"- aceras (ancho, alto y color de cada casa): `src/barrios/compartido/fachadasV{VER}/<trozo>.js`\n")
    f.write(f"- dibujo (puertas, ventanas, zocalo): `src/fachadasDibujadas/calles/v{VER}_<trozo>.js`\n\n")
    f.write("Para tocar una calle: buscala abajo y abre solo su trozo.\n\n")
    f.write("## Trozos\n\n| Trozo | Tramos | Ids | Calles |\n|---|---|---|---|\n")
    for tz in trozos:
        f.write(f"| {tz['nombre']} | {len(tz['tramos'])} | {tz['tramos'][0]['id']} a {tz['tramos'][-1]['id']} | {', '.join(calles_de(tz))} |\n")
    f.write("\n## Calles\n\n| Zona | Calle | Trozo |\n|---|---|---|\n")
    for (zona, calle), noms in sorted(por_calle.items()):
        f.write(f"| {zona} | {calle} | {', '.join(noms)} |\n")

print(f'{len(tramos)} tramos en {len(trozos)} trozos')
for z in dict.fromkeys(t['zona'] for t in trozos):
    print(' ', z, sum(1 for t in trozos if t['zona'] == z), 'trozos')
