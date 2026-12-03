# Las Caletas y Costa Teguise

**Límites:** x 1900…8300 · z −7300…−200 (x hacia el este, z hacia el sur).
El este de Arrecife, pasada la rotonda de Los Mármoles: Las Caletas, la Avenida Las Palmeras (LZ-18) y Costa Teguise
entera, hasta Los Ancones. Tahíche, Nazaret y Teguise pueblo **no** están (otra tanda).

Empezado en la Version 212 (03/12/2026), a petición de José Manuel. Todo sale de datos oficiales o de
OpenStreetMap, con el mismo método que Puerto del Carmen; no hay nada hecho a mano todavía, salvo el barco hundido.

## De dónde sale cada cosa

| Qué | Archivo del juego | Cómo se rehace |
|---|---|---|
| Calles, edificios, rótulos, rotondas, playas, piscinas, aparcamientos, la costa, los muelles, sentidos y paradas | `public/map/costa-teguise.json` (las piezas llevan `este`) | `python tools/costa_teguise_bajar.py` (baja OpenStreetMap a `../data/este_osm/`, una consulta por archivo) y `node tools/costa_teguise_meter.mjs` |
| Relieve (MDT05 del IGN, CC BY 4.0) | `public/map/terreno-este.json` | `python tools/costa_teguise_relieve.py` |
| Color del suelo (PNOA del IGN, CC BY 4.0, 4 m por punto) | `public/este/suelo.jpg` y `suelo-m.jpg` | `python tools/costa_teguise_foto.py` |

`arrecife.json` y `terreno.json` no se tocan: el juego junta lo nuevo al cargar (`src/mapaEste.js` y `relieveEste`
de `src/terrain.js`). Si falta un archivo, el juego sigue sin esa parte.

## Cómo está montado

- `index.js` (este barrio): desniveles, calles (lo mismo que Puerto del Carmen: `../compartido/callesOsm.js`), suelo,
  casas blancas, piscinas, aparcamientos, muelles y el barco hundido.
- `../../mapaEste.js`: junta el archivo al mapa y **alarga la orilla**: el mar de `arrecife.json` se cortaba en Las
  Caletas y cerraba en diagonal; ahora sigue la costa de verdad 13,8 km, hasta pasado Los Ancones.
- `../../desniveles/costa-teguise.js`: el relieve va **exagerado como en Arrecife** (no como en Puerto del Carmen, que
  va real); en las zonas con casas las cuestas se dejan al 15 % como mucho. Las montañas del oeste no se tocan.
- `../../costaTeguiseSuelo.js`: su suelo en losas de 400 m, con el color de la foto aérea.
- `../../muellesEste.js`: los 8 diques y espigones de las playas de Costa Teguise (planta de OpenStreetMap).
- `../../telamon.js`: el **Telamón**, el barco hundido de Las Caletas, en su sitio (x 2656 · z −1442). La forma está
  hecha con los datos de su ficha (eslora, manga, que se partió en dos), sin foto delante: es aproximada.
- Las guaguas que pasan son las interurbanas blancas (`traffic.js`); los taxis, los de siempre.

## Probar

`?start=caletas` («Las Caletas» en la pantalla de inicio): el coche sale junto a la bahía, mirando al Telamón.
`?start=costateguise` («Costa Teguise»): en la Avenida Islas Canarias.

## Pendiente (apuntado para José Manuel)

- Fachadas dibujadas: faltan las capturas de Look Around (hoy las casas son bloques blancos genéricos).
- El muelle de Las Caletas no viene en OpenStreetMap: hay que hacerlo a mano con fotos.
- El Telamón: repasarlo con fotos (qué queda en pie hoy, hacia dónde mira) y que se pueda pisar o bucear.
- Los muelles y espigones solo se ven: no se pisan.
- Cruces a distinto nivel: OpenStreetMap marca 7 puentes (LZ-18, Avenida Islas Canarias, Los Corales...); hoy van a
  ras de suelo. Hay que mirarlos uno a uno (skill `lava-puentes`).
- El campo de golf (su contorno viene en `golf`), el parque acuático y las dos paradas de taxi: sin hacer.
- Alturas de los edificios: las de OpenStreetMap o una estimación por tipo (se pueden sacar del Catastro).
- «Excavaciones Tiagua» y los demás negocios de la carretera: no vienen con nombre en OpenStreetMap.
- Los paseos peatonales y el carril bici (766 tramos bajados en `../data/este_osm/paseos.json`): sin meter.
- De noche, en el móvil y la fluidez: sin probar (el mapa crece otros 6 km).
