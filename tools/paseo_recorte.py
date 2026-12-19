"""Recorta la foto aerea del juego (PNOA) con cuadricula en metros del juego y, si se pide, dibuja encima lineas trazadas.

Uso:
  python tools/paseo_recorte.py --x0 -1500 --x1 -1000 --z0 600 --z1 900 --salida recorte.jpg [--paso 25] [--zoom 1.5]
        [--lineas trazado.json]

Coordenadas: x hacia el este, z hacia el sur (metros del juego, como en los mapas .json).
Fotos: public/ortho/q01.jpg (x de -2922 a 0, z de 0 a 1948; 0,71 m por punto) y public/honda/honda.jpg
(x de -5400 a -2880, z de -200 a 1600; 0,8 m por punto). Si el recorte cae en las dos, se usa la de ortho donde llega.
--lineas: JSON {"nombre": [[x,z],[x,z],...], ...}; se dibujan en colores con un circulo en cada vertice.
"""
import argparse, json, os, sys
from PIL import Image, ImageDraw

Image.MAX_IMAGE_PIXELS = None
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
S_ORTHO = 2921.9256 / 4096
ORTHO_X0 = -2921.9256
HONDA = dict(x0=-5400.0, z0=-200.0, s=0.8)
COLORES = [(255, 40, 40), (40, 255, 40), (255, 160, 0), (255, 60, 255), (60, 220, 255), (255, 255, 0)]


def fotos():
    q01 = Image.open(os.path.join(RAIZ, 'public/ortho/q01.jpg'))
    q11 = Image.open(os.path.join(RAIZ, 'public/ortho/q11.jpg'))
    hon = Image.open(os.path.join(RAIZ, 'public/honda/honda.jpg'))
    return q01, q11, hon


def componer(x0, x1, z0, z1, esc):
    """devuelve una imagen RGB de (x1-x0)*esc por (z1-z0)*esc puntos"""
    q01, q11, hon = fotos()
    W, H = int((x1 - x0) * esc), int((z1 - z0) * esc)
    out = Image.new('RGB', (W, H), (0, 0, 0))

    def pegar(img, fx0, fz0, s, zona):
        ax0, ax1, az0, az1 = zona
        px0, px1 = max(x0, ax0), min(x1, ax1)
        pz0, pz1 = max(z0, az0), min(z1, az1)
        if px1 <= px0 or pz1 <= pz0:
            return
        u0, u1 = (px0 - fx0) / s, (px1 - fx0) / s
        v0, v1 = (pz0 - fz0) / s, (pz1 - fz0) / s
        c = img.crop((int(u0), int(v0), int(u1), int(v1))).convert('RGB')
        c = c.resize((max(1, int((px1 - px0) * esc)), max(1, int((pz1 - pz0) * esc))), Image.LANCZOS)
        out.paste(c, (int((px0 - x0) * esc), int((pz0 - z0) * esc)))

    pegar(hon, HONDA['x0'], HONDA['z0'], HONDA['s'], (-5400, -2880, -200, 1600))
    pegar(q01, ORTHO_X0, 0.0, S_ORTHO, (-2921.9, 0, 0, 1948))
    pegar(q11, 0.0, 0.0, S_ORTHO, (0, 2921.9, 0, 1948))
    return out


def main():
    a = argparse.ArgumentParser()
    a.add_argument('--x0', type=float, required=True)
    a.add_argument('--x1', type=float, required=True)
    a.add_argument('--z0', type=float, required=True)
    a.add_argument('--z1', type=float, required=True)
    a.add_argument('--salida', required=True)
    a.add_argument('--paso', type=float, default=25.0)
    a.add_argument('--zoom', type=float, default=1.5)
    a.add_argument('--lineas')
    a.add_argument('--ancho-linea', type=int, default=1)
    g = a.parse_args()
    if (g.x1 - g.x0) * g.zoom > 2400 or (g.z1 - g.z0) * g.zoom > 2400:
        sys.exit('recorte demasiado grande: baja --zoom o reduce la zona (maximo 2400 puntos por lado)')
    img = componer(g.x0, g.x1, g.z0, g.z1, g.zoom)
    d = ImageDraw.Draw(img)
    E = g.zoom
    x = int(g.x0 // g.paso + 1) * g.paso
    while x < g.x1:
        gruesa = int(x) % int(g.paso * 4) == 0
        px = (x - g.x0) * E
        d.line([(px, 0), (px, img.size[1])], fill=(255, 255, 0) if gruesa else (150, 150, 0), width=1)
        d.text((px + 2, 2), str(int(x)), fill=(255, 255, 0))
        x += g.paso
    z = int(g.z0 // g.paso + 1) * g.paso
    while z < g.z1:
        gruesa = int(z) % int(g.paso * 4) == 0
        py = (z - g.z0) * E
        d.line([(0, py), (img.size[0], py)], fill=(0, 255, 255) if gruesa else (0, 130, 130), width=1)
        d.text((2, py + 2), str(int(z)), fill=(0, 255, 255))
        z += g.paso
    if g.lineas:
        datos = json.load(open(g.lineas, encoding='utf8'))
        for i, (nombre, pts) in enumerate(datos.items()):
            col = COLORES[i % len(COLORES)]
            xy = [((p[0] - g.x0) * E, (p[1] - g.z0) * E) for p in pts]
            if len(xy) > 1:
                d.line(xy, fill=col, width=g.ancho_linea)
            for (px, py) in xy:
                d.ellipse([px - 2, py - 2, px + 2, py + 2], outline=col)
            if xy:
                d.text((xy[0][0] + 4, xy[0][1] + 4), nombre, fill=col)
    img.save(g.salida, quality=90)
    print(g.salida, img.size)


main()
