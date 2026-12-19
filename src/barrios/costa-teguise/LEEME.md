# Las Caletas y Costa Teguise

**Límites:** x 1900…8300 · z −7300…−200 (x hacia el este, z hacia el sur).
El este de Arrecife, pasada la rotonda de Los Mármoles: Las Caletas, la Avenida Las Palmeras (LZ-18) y Costa Teguise
entera, hasta Los Ancones. Tahíche, Nazaret y Teguise pueblo **no** están (otra tanda).

Empezado en la Version 212 (03/12/2026), a petición de José Manuel. Todo sale de datos oficiales o de
OpenStreetMap, con el mismo método que Puerto del Carmen. Hecho a mano (Version 216, 04/12/2026): el barco hundido
y la explanada con su rampa de la bahía, calcados de la foto aérea del IGN y repasados con fotos.

## De dónde sale cada cosa

| Qué | Archivo del juego | Cómo se rehace |
|---|---|---|
| Calles, edificios, rótulos, rotondas, playas, piscinas, aparcamientos, la costa, los muelles, sentidos y paradas | `public/map/costa-teguise.json` (las piezas llevan `este`) | `python tools/costa_teguise_bajar.py` (baja OpenStreetMap a `../data/este_osm/`, una consulta por archivo) y `node tools/costa_teguise_meter.mjs` |
| Relieve (MDT05 del IGN, CC BY 4.0) | `public/map/terreno-este.json` | `python tools/costa_teguise_relieve.py` |
| Color del suelo (PNOA del IGN, CC BY 4.0, 4 m por punto) | `public/este/suelo.jpg` y `suelo-m.jpg` | `python tools/costa_teguise_foto.py` |
| Calles, greens y salidas del campo de golf (OpenStreetMap, golf = fairway, green, tee) | `src/golfCostaTeguiseDatos.js` | `python tools/costa_teguise_golf.py` |

`arrecife.json` y `terreno.json` no se tocan: el juego junta lo nuevo al cargar (`src/mapaEste.js` y `relieveEste`
de `src/terrain.js`). Si falta un archivo, el juego sigue sin esa parte.

## Cómo está montado

- `index.js` (este barrio): desniveles, calles (lo mismo que Puerto del Carmen: `../compartido/callesOsm.js`), suelo,
  casas blancas, piscinas, aparcamientos, muelles, el barco hundido y, desde la Version 216, la explanada de la bahía,
  el rótulo de Grupo Tiagua, el campo de golf, las paradas de taxi y los pretiles de los puentes.
- `../../mapaEste.js`: junta el archivo al mapa y **alarga la orilla**: el mar de `arrecife.json` se cortaba en Las
  Caletas y cerraba en diagonal; ahora sigue la costa de verdad 13,8 km, hasta pasado Los Ancones.
- `../../desniveles/costa-teguise.js`: el relieve va **exagerado como en Arrecife** (no como en Puerto del Carmen, que
  va real); en las zonas con casas las cuestas se dejan al 15 % como mucho. Las montañas del oeste no se tocan.
- `../../costaTeguiseSuelo.js`: su suelo en losas de 400 m, con el color de la foto aérea.
- `../../muellesEste.js`: los 8 diques y espigones de las playas de Costa Teguise (planta de OpenStreetMap).
- `../../telamon.js`: el **Telamón**, el barco hundido de Las Caletas (Version 216, repasado con fotos). Centro en
  x 2663 · z −1476; la popa mira a tierra (x 2675 · z −1512) y el corte queda mar adentro (x 2652 · z −1438). Sitio,
  rumbo y planta, de la foto aérea PNOA; lo que queda en pie (puente blanco de tres pisos, chimenea azul, palo, caseta
  de popa, bodegas abiertas), de las fotos de Wikimedia Commons del 8 de febrero de 2026 y de una captura de La Voz
  de Lanzarote de enero de 2026. El punto de OpenStreetMap (x 2656 · z −1442) cae en el corte: no se usa. Choca (se
  rodea a nado); no se sube a bordo.
- `../../muelleCaletas.js`: **el muelle de Las Caletas**. No hay ningún muelle con ese nombre en OpenStreetMap ni en
  las búsquedas, y el pueblo de Las Caletas no tiene ninguno (costa de roca en la foto aérea). Lo que hay en la bahía
  del Telamón es la explanada ganada al mar de la derecha de la carretera, pasada la rotonda: su murete de hormigón,
  la escollera de piedra negra, la losa de la punta y la **rampa de varada** (OpenStreetMap: `leisure = slipway`),
  todo calcado de la foto aérea PNOA. La rampa sigue el suelo: se pisa hasta el agua; su parte hundida es una mancha
  oscura sobre el mar. El murete choca.
- `../../rotulosCaletas.js`: el rótulo de **Grupo Tiagua** (la «Excavaciones Tiagua» de José Manuel) en la esquina de
  la rotonda de entrada (x 2385 · z −1668). Nombre y parcela, de OpenStreetMap (way 1381270034).
- `../../golfCostaTeguise.js` y `golfCostaTeguiseDatos.js`: el **campo de golf**. En la foto aérea son calles de
  césped entre lava negra: el suelo se deja y encima van las 23 calles, los 3 greens (con bandera) y las 37 salidas
  de OpenStreetMap. En el mapa esas piezas venían como pistas de deporte (`pitch`, `sport = golf`) y `parks.js` las
  pintaba como planchas lisas: `tuneGolfCostaTeguise` las pasa al tipo `golf` (siguen en el minimapa). Las losas de
  suelo de debajo van finas para que el césped no flote.
- `../../taxisCostaTeguise.js`: las **dos paradas de taxi** (las dos en la Avenida Islas Canarias), hechas con
  `taxisPuertoDelCarmen.js`. Aparcan los taxis de siempre del juego (modelo `taxi`), no los de Tías.
- `../../puentesEste.js`: los **pretiles** de seis de los siete puentes de OpenStreetMap (ver «Pendiente»).
- Las guaguas que pasan son las interurbanas blancas (`traffic.js`); los taxis del tráfico, los de siempre.

## Probar

`?start=caletas` («Las Caletas» en la pantalla de inicio): el coche sale junto a la bahía, mirando al Telamón.
Sitios de la Version 216, para la cámara fija de `pruebas/puentes.js` (`P.foto(x, z, alto, miraX, miraZ, miraAlto)`):
el Telamón desde la playa `P.foto(2575, -1640, 2.5, 2650, -1480, 6, 42)`; la rampa desde el mar
`P.foto(2462, -1418, 7, 2510, -1452, 0)`; el rótulo `P.foto(2330, -1662, 3.2, 2298, -1684, 3)`; el golf desde arriba
`P.foto(2700, -4150, 160, 2620, -4450, 0, 60, 2700, -4300)`; las paradas, en `map.paradasTaxiEste`; un puente
`P.foto(5937, -4274, 7, 5915, -4288, 0)`.
`?start=costateguise` («Costa Teguise»): en la Avenida Islas Canarias.

## Pendiente (apuntado para José Manuel)

- Fachadas dibujadas: faltan las capturas de Look Around (hoy las casas son bloques blancos genéricos).
- Dudas para José Manuel: si «el muelle que hay allí» es la explanada con su rampa (es lo único que hay en la bahía)
  o se refería a otra cosa; si el rótulo debe decir «Excavaciones Tiagua» en vez de «Grupo Tiagua» (el letrero de
  verdad no se ha leído en ninguna foto); cómo van rotulados los taxis de Teguise.
- El Telamón: no se sube a bordo ni se bucea. El resto de la proa que asoma está en sitio aproximado y la escora no
  se aprecia en las fotos (va derecho).
- Los 8 diques y espigones de las playas (`muellesEste.js`) solo se ven: no se pisan (están en el mar del juego; para
  pisarlos hay que tocar `main.js`, que decide dónde hay agua, o meterlos como islotes en `map.sea.holes`).
- El puente de la **Avenida Las Palmeras (LZ-18) sobre la Avenida El Jablillo** (x 5175 · z −4101): las dos carreteras
  siguen cruzándose a ras. Para hacerlo: una entrada nueva en `TRINCHERAS` de `trinchera.js` (tipo `terraplen`, con la
  LZ-18 arriba y El Jablillo por el túnel), mirar antes en una foto cuál de las dos sube o baja de verdad, mirar si el
  grafo de calles las une ahí (si el tráfico gira de una a otra, quitar ese cruce a nivel) y pasar el recorrido de prueba de la
  skill `lava-puentes` de día y de noche. No se ha hecho por no arriesgar los puentes de la circunvalación.
- Los otros seis puentes llevan pretil pero la calle sigue a ras de suelo: lo que pasa por debajo (barranco, camino
  de tierra, carril bici) no está en el juego. Para que sean puentes de verdad hay que meter antes los paseos y el
  carril bici y hacerles un tablero con el coche por encima (losetas de `player.roofs`, como el paso viejo de
  Tenderete). El pretil es un murete liso: su forma no sale de ninguna foto.
- El campo de golf: sin búnkeres, sin los otros 15 greens (no vienen en OpenStreetMap) y sin palmeras. La casa club
  es un bloque blanco genérico.
- El parque acuático: sin hacer.
- Alturas de los edificios: las de OpenStreetMap o una estimación por tipo (se pueden sacar del Catastro).
- Los demás negocios de la carretera de Los Mármoles: los que traen nombre en OpenStreetMap ya tienen rótulo
  (Cargosur no: en OpenStreetMap viene como `man_made = works`, que el conversor no lee).
- Los paseos peatonales y el carril bici (766 tramos bajados en `../data/este_osm/paseos.json`): sin meter.
- En el móvil y la fluidez: sin probar (el mapa crece otros 6 km). De noche solo se han mirado las piezas de la
  Version 216.
