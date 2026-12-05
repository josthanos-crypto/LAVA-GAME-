"""Pasos de las capturas de fachadas posteriores a una fecha (Version 191).

Uso: python tools/fachadas_pasos_nuevos.py "<carpeta de capturas>" "2026-11-29 13:20" salida.json altavista lomo ...
Guarda cada paso (barrio, calle, intento, x, z del juego y sus fotos frente/izq/der con el rumbo). Ver tools/fachadas_nuevas.md.
"""
import csv, json, os, sys

R, CORTE, OUT, *BARRIOS = sys.argv[1:]
out = []
for b in BARRIOS:
    with open(os.path.join(R, b, b + '.csv'), encoding='utf-8-sig') as f:
        filas = [r for r in csv.DictReader(f, delimiter=';') if r['fecha_hora'] > CORTE]
    filas.sort(key=lambda r: r['fecha_hora'] + r['archivo'])
    cur = None; intento = {}; ult = {}
    for r in filas:
        c, n = r['calle_pedida'], int(r['paso'])
        if r['lado'] == 'frente' or cur is None or cur['paso'] != n or cur['calle'] != c:
            if c in ult and n <= ult[c] and r['lado'] == 'frente':
                intento[c] = intento.get(c, 0) + 1
            ult[c] = n
            cur = {'barrio': b, 'calle': c, 'real': r['calle_real'], 'paso': n, 'intento': intento.get(c, 0),
                   'x': round((float(r['lon']) + 13.55) * 97398, 1), 'z': round((28.9625 - float(r['lat'])) * 111320, 1),
                   'fotos': {}, 'rot': r['rotulos']}
            out.append(cur)
        cur['fotos'][r['lado']] = {'f': f"{b}/{r['archivo']}", 'rumbo': float(r['rumbo'])}
json.dump(out, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False)
print(len(out), 'pasos', sum(len(p['fotos']) for p in out), 'fotos')
