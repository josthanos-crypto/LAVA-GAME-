# Puerto del Carmen (Tías)

**Límites:** x −12960…−5320 · z 350…4900 (x hacia el este, z hacia el sur).
Puerto del Carmen con Los Pocillos y Matagorda (todo lo que queda al sur de la LZ-40), la LZ-40 entera y la franja
del aeropuerto con la LZ-2 hasta el enlace de la LZ-40. Tías, Mácher y Puerto Calero **no** están (otra tanda).

Hecho en la Version 209 (02/12/2026). Todo sale de datos oficiales o de OpenStreetMap; no hay nada hecho a mano
todavía (ni fachadas dibujadas: faltan las capturas de Look Around).

## De dónde sale cada cosa

| Qué | Archivo del juego | Cómo se rehace |
|---|---|---|
| Calles, edificios, rótulos, rotondas, playas, piscinas, aparcamientos, aeropuerto, sentidos y paradas | `public/map/puerto-del-carmen.json` (las piezas llevan `pdc`) | `python tools/puerto_del_carmen_bajar.py` (baja OpenStreetMap a `../data/pdc_osm/`, una consulta por archivo) y `node tools/puerto_del_carmen_meter.mjs` |
| Relieve (MDT05 del IGN, CC BY 4.0) | `public/map/terreno-oeste.json` | `python tools/puerto_del_carmen_relieve.py` |
| Color del suelo (PNOA del IGN, CC BY 4.0, 4 m por punto) | `public/pdc/suelo.jpg` y `suelo-m.jpg` | `python tools/puerto_del_carmen_foto.py` |

`arrecife.json` y `terreno.json` no se tocan: el juego junta lo nuevo al cargar (`src/mapaOeste.js` y
`relieveOeste` de `src/terrain.js`). Si falta un archivo, el juego sigue sin el pueblo.

## Cómo está montado

- `index.js` (este barrio): autovía (LZ-2 y sus ramales: `r.autovia`), carreteras sin casas al lado sin acera
  (`r.sinAcera`, nuevo en world.js), casas blancas, terminales del aeropuerto a su altura.
- `../../desniveles/puerto-del-carmen.js`: **relieve real, sin exagerar** al oeste de x = −7400 (en Arrecife las
  cuestas se exageran 2,35 veces; aquí la ladera es de verdad) y paso suave entre −5400 y −7400; cuestas de las
  zonas con calles al 15 % como mucho; suelo liso alrededor de cada cruce a distinto nivel.
- `../../puertoDelCarmenSuelo.js`: su suelo en losas de 400 m (finas donde hay calles), con el color de la foto aérea.
- `../../puertoDelCarmenDetalle.js`: 1.270 piscinas y 63 aparcamientos (su planta pintada).
- `../../aeropuertoReal.js`: la pista 03/21, las calles de rodaje y las plataformas (sustituye a `aeropuerto.js`).
- Cruces a distinto nivel (`../../trinchera.js`, los seis últimos de `TRINCHERAS`): Aeropuerto (LZ-2), LZ-2 (ramal a
  la LZ-40), LZ-40 (Matagorda) y LZ-40 (LZ-505): la carretera pequeña pasa hundida. LZ-40 (Los Pocillos) y LZ-40
  (César Manrique): la LZ-40 sube en terraplén y la calle pasa por el túnel. Probar con `pruebas/puentes.js`
  (`P.vista(k, 0, modo, 1)` con k de 13 a 18 y modo abajo o arriba).

## Probar

`?start=pdc` («Puerto del Carmen» en la pantalla de inicio): el coche sale en la Avenida de las Playas.

## Pendiente (apuntado para José Manuel)

- Fachadas dibujadas: faltan las capturas de Look Around del pueblo (hoy las casas son bloques blancos genéricos).
- Alturas de los edificios: son las de OpenStreetMap o una estimación por tipo. Se pueden sacar las plantas de
  verdad del Catastro (como se hizo en Arrecife con `tools/catastro_plantas.py`).
- El rótulo de arriba del nombre de la calle sigue diciendo «ARRECIFE · LANZAROTE» (está en main.js / index.html).
- (Hecho en la Version 211) Guaguas interurbanas blancas (`../../guaguasInterurbanas.js`), taxis de Tías y sus seis paradas (`../../taxisPuertoDelCarmen.js`), y rayas y aceras según los datos de cada calle. Falta el número de línea en el letrero de la guagua.
- La terminal del aeropuerto tiene en la realidad dos alturas de carretera (salidas arriba, llegadas abajo): aquí
  van las dos a ras de suelo, una al lado de otra.
- El puente de la LZ-40 sobre el barranco (x −8255, z 2952) va como carretera normal (no cruza ninguna calle).
- Paseos peatonales y carril bici (876 tramos bajados en `../data/pdc_osm/paseos.json`): sin meter.
- Fluidez en el móvil: sin medir (el juego tiene un 21 % más de triángulos que antes).
