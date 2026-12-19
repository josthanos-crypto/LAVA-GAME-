"""Junta los trazados del paseo (tools/paseo_trazados/*.final.json, o *.json si falta el final) en src/paseoCostaDatos.js.
Uso: python tools/paseo_montar.py
Cada tramo queda como {nombre, tipo, ancho, muro, mar:[[x,z]..], tierra:[[x,z]..]}, de este a oeste."""
import glob, json, math, os

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(RAIZ, 'tools', 'paseo_trazados')


def largo(p):
    return sum(math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]) for i in range(1, len(p)))


def punto_en(p, d):
    acc = 0.0
    for i in range(1, len(p)):
        s = math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
        if acc + s >= d or i == len(p) - 1:
            t = 0 if s == 0 else min(1, max(0, (d - acc) / s))
            return (p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t)
        acc += s
    return p[-1]


def ancho_real(mar, tierra):
    n = 24
    Lm, Lt = largo(mar), largo(tierra)
    ds = []
    for k in range(n + 1):
        a, b = punto_en(mar, Lm * k / n), punto_en(tierra, Lt * k / n)
        ds.append(math.hypot(a[0] - b[0], a[1] - b[1]))
    return sum(ds) / len(ds), max(ds)


# tramos trazados que NO son paseo (carretera con asfalto, camino de grava, explanada rara): se dejan fuera
EXCLUIR = ('B Carretera', 'B Calle El Cable', 'A Punta del Reducto')


def main():
    tramos, avisos = [], []
    for sec in 'ABCDEFGHP':
        f = os.path.join(DIR, sec + '.final.json')
        if not os.path.exists(f):
            f = os.path.join(DIR, sec + '.json')
        if not os.path.exists(f):
            continue
        d = json.load(open(f, encoding='utf8'))
        for t in d.get('tramos', []):
            mar, tierra = t.get('borde_mar') or [], t.get('borde_tierra') or []
            if len(mar) < 2 or len(tierra) < 2:
                avisos.append(f'{sec}: tramo sin dos bordes: {t.get("nombre")}')
                continue
            if f'{sec} {t.get("nombre", "")}'.startswith(EXCLUIR):
                continue
            media, maxi = ancho_real(mar, tierra)
            if maxi > 16:
                avisos.append(f'{sec}: {t.get("nombre")}: ancho maximo {maxi:.1f} m (revisar)')
            tramos.append({
                'nombre': f'{sec} {t.get("nombre", "")}'.strip(), 'tipo': t.get('tipo', 'paseo'),
                'ancho': round(media, 1), 'muro': bool(t.get('muro', False)),
                'mar': [[round(x, 1), round(z, 1)] for x, z in mar],
                'tierra': [[round(x, 1), round(z, 1)] for x, z in tierra],
            })
    js = '// generado por tools/paseo_montar.py: no editar a mano\nexport const PASEO = ' + json.dumps({'tramos': tramos}, ensure_ascii=False, separators=(',', ':')) + ';\n'
    open(os.path.join(RAIZ, 'src', 'paseoCostaDatos.js'), 'w', encoding='utf8').write(js)
    print(len(tramos), 'tramos,', round(sum(largo(t['mar']) for t in tramos)), 'm de borde de mar')
    for a in avisos:
        print('AVISO', a)


main()
