# Fachadas que faltan → fotos solo de lo que falta

Empezado el 04/12/2026 (José Manuel: «analiza el juego y mira qué fachadas faltan en Arrecife, y monta el script para
empezar a sacar la foto»). No se recorren calles enteras otra vez: el juego dice dónde sigue habiendo un bloque genérico
y la cola abre solo esos puntos, mirando solo al lado que falta.

## 1. Qué falta (lo dice el juego)

Con el juego abierto y en «Conducir», en la consola:

```js
const F = await import('/pruebas/fachadasFaltan.js'); const r = await F.faltan();
await F.guardar(r, 'http://localhost:5311/');   // un servidor cualquiera que guarde el POST en faltan.json
```

`faltan()` recorre todas las calles del mapa ya montado (sin Puerto del Carmen ni el este), cada 4 m, y lanza un rayo a
cada lado: si la primera casa es de las hechas con fotos (`edificioReal`), a mano (`skip`, `ownFront`, `ownRoof`, una
pared de `src/marcosHechos.json`) o una zona, cuenta como hecha; si es un bloque genérico, falta. Devuelve los metros,
el resumen por calle, los tramos que faltan (puntos del eje de la calle con su rumbo y su lado) y los puntos de fachada
para el plano.

Resultado del 04/12/2026: 224 km de fachada dan a una calle; 108 km hechos, 116 km faltan.

## 2. Resumen, plano y cola

`python "…\gta canarias\_trabajo_fachadas\v214\v214_resumen.py"` lee `faltan.json` y deja en esa carpeta:

- `RESUMEN.md` y `resumen.json`: metros que faltan por barrio y por calle (el barrio sale del catálogo de calles de
  `freebuff-lava-mapas\calles_arrecife.json`).
- `plano_faltan.png`: verde = hecha, rojo = falta.
- `cola_faltan.json`: 8.254 puntos (uno cada ~10 m del eje de la calle), con `x`, `z`, `lat`, `lon`, `rumbo` de la
  calle y `lados` (`der`, `izq` o los dos). Orden: centro, El Charco, Valterra, Titerroy, Altavista, El Lomo, Argana
  Alta, Argana Baja y, al final, Playa Honda; dentro de cada barrio, primero las calles a las que más les falta.

## 3. Las fotos

`C:\Users\joseb\freebuff-lava-mapas\capturar_faltan.py` (usa las piezas de `lava_fachadas.py` y la ventana de Chrome del
puerto 9222). Por cada punto abre Look Around en esa coordenada, gira a rumbo ± 90° y guarda una foto por lado que falta.

```bash
cd ~/freebuff-lava-mapas
python capturar_faltan.py estado            # cuánto lleva
bash capturar_faltan.sh                     # la cola entera, con vigilante (log: captura_faltan.log)
touch PARAR_FALTAN.txt                      # pararla (acaba el punto y sale); borrar el archivo para seguir
```

- Carpeta: `Downloads\recursos lava game 2026-12-04 faltan\<barrio>\<calle>\faltan_<id>_<lado>.jpg` (JPG, no PNG: solo
  se miran y ocupan cinco veces menos).
- `faltan.csv`: `archivo;id;barrio;calle;road;lado;x;z;lat_pedida;lon_pedida;lat_apple;lon_apple;dist_m;rumbo_calle;rumbo_foto;calle_real;fecha_hora`.
  `x`, `z` es el punto del eje de la calle del juego; `lat_apple`, `lon_apple` es dónde está de verdad la cámara (sale
  del `_mvs` de la barra de direcciones) y `dist_m` lo que se separa del punto pedido.
- `estado_faltan.json`: un apunte por punto (`ok`, `sin_panoramica`, `lejos`, `no_amplia`, `fallo_chrome`). Se puede
  cortar y relanzar: salta lo hecho.
- Unos 13 s por punto: la cola entera son unas 30 horas.

Dos cosas que cambiaron en la web de Apple y que este script ya tiene en cuenta (`lava_fachadas.py` no):
la pestaña tiene que estar delante (`Page.bringToFront`) o el mapa no carga y no sale la vista de calle, y el visor
pequeño solo se amplía con un clic de ratón de verdad (el `click()` de JavaScript ya no hace nada).

## 4. Lo que queda por hacer con las fotos

Sin hacer todavía: pasar esas fotos al juego. Con `x`, `z`, el lado y la posición real de la cámara se pueden montar
las hojas por tramo (como `tools/fachadas_preparar.py`) y describir las casas (skill `lava-game-fachadas`); la sección
nueva iría en `src/barrios/compartido/fachadasCasaV214.js`. Ojo con los puntos con `dist_m` grande: la cámara está en
otra calle.
