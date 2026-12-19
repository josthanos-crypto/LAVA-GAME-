# La subida a Tahíche y Tahíche

**Límites:** x −1000…1900 · z −7300…−3000 (x hacia el este, z hacia el sur), más las dos gasolineras de la carretera
(x 600 y 700 · z −2800 y −2870), que caen un poco más abajo, donde las calles ya estaban.

El norte de Arrecife por la LZ-1: desde donde se acababan las calles del norte de Arrecife (pasadas las gasolineras)
hasta pasado el pueblo de Tahíche, y por el este hasta tocar Costa Teguise (x = 1900). Nazaret y Teguise pueblo **no**
están (otra tanda).

Empezado en la Version 215 (04/12/2026), a petición de José Manuel («la subida de Arrecife para Tahíche, todo lo que
hay, las gasolineras… y el pueblo de Tahíche también»). Todo sale de datos oficiales o de OpenStreetMap, con el mismo
método que Puerto del Carmen y Costa Teguise; a mano solo van el muro del centro penitenciario, los carteles de los
sitios y el Juguete del Viento.

## De dónde sale cada cosa

| Qué | Archivo del juego | Cómo se rehace |
|---|---|---|
| Calles, edificios, rótulos, gasolineras, rotondas, canchas, aparcamientos, sentidos, pasos, señales y paradas | `public/map/tahiche.json` (las piezas llevan `tahiche`) | `python tools/tahiche_bajar.py` (baja OpenStreetMap a `../data/tahiche_osm/`, una consulta por archivo) y `node tools/tahiche_meter.mjs` |
| Relieve (MDT05 del IGN, CC BY 4.0) | `public/map/terreno-tahiche.json` | `python tools/tahiche_relieve.py` |
| Color del suelo (PNOA del IGN, CC BY 4.0, 4 m por punto) | `public/tahiche/suelo.jpg` y `suelo-m.jpg` | `python tools/tahiche_foto.py` |
| Alturas de los edificios (plantas del Catastro, INSPIRE) | dentro de `tahiche.json` (`h`, `pl`, `cat`) | `python tools/tahiche_plantas.py` (baja a `../data/tahiche_catastro/`) y otra vez `node tools/tahiche_meter.mjs` |
| Cercado Nuevo: calles que faltaban (OpenStreetMap) y casas con su contorno y plantas (Catastro, INSPIRE) | dentro de `tahiche.json` (las piezas llevan también `cercado`) | `python tools/cercado_catastro.py` (baja a `../data/cercado_catastro/`) y otra vez `node tools/tahiche_meter.mjs` (llama a `tools/cercado_nuevo.mjs`) |

Ni `arrecife.json` ni `costa-teguise.json` ni sus relieves se tocan: el juego junta lo nuevo al cargar
(`src/mapaTahiche.js` y `relieveTahiche` de `src/terrain.js`). Va **encima del este**: si falta el archivo del este, esta
parte tampoco se pone. Si falta el suyo, el juego sigue sin ella.

Ojo con el nombre de la marca: `norte` ya lo llevan las calles del norte de Arrecife (`public/extras/arrecife-mapa.js`);
por eso aquí es `tahiche`.

## Cómo está montado

- `index.js` (este barrio): desniveles, calles (lo mismo que Puerto del Carmen y el este: `../compartido/callesOsm.js`),
  suelo, casas blancas, aparcamientos, el muro del penitenciario, los carteles y el Juguete del Viento.
- `../../mapaTahiche.js`: junta el archivo al mapa (después del este).
- `../../desniveles/tahiche.js`: el relieve va **exagerado como en Arrecife y en el este**. En las zonas con casas las
  cuestas se dejan al 15 % como mucho; las cajas están medidas para no coger la Montaña de Tahíche (su falda se
  derramaba sobre el pueblo). El pueblo queda alto: la rotonda de arriba sale a unos 300 m en el juego (133 m de verdad).
- `../../desniveles/ladera.js`: la **explanada** de las calles que van a media ladera (lista `A_MEDIA_LADERA` de `index.js`:
  hoy la Avenida El Golf, por la falda de la Montaña de Tahíche). A lo ancho el suelo queda a la altura del eje de la
  calle y vuelve al de siempre en 26 m. Sin esto la calzada sale tumbada de lado y el suelo le tapa un borde.
- `../../tahicheSuelo.js`: su suelo en losas de 400 m, con el color de la foto aérea.
- `../../tahicheSitios.js`: el muro de los dos recintos penitenciarios (por el contorno de OpenStreetMap, con hueco donde
  cruza una calle), un cartel encalado con su nombre de OpenStreetMap junto a la calle para los sitios que no tienen
  pared propia (polideportivo, consultorio, Cafetería Aloe, Tahiche Garden Centre) y para la Fundación César Manrique, y
  el **Juguete del Viento (Fobos)** en el centro de la rotonda de la Fundación (x 523 · z −4356, de OpenStreetMap). La
  forma del juguete (mástil y tres aros con cazoletas que giran) está hecha sin foto delante: es aproximada.
- Las **gasolineras**: las dos Moeve del km 2 (una a cada lado de la carretera). Usan el modelo de gasolinera del juego
  (`buildFuelStations` de `world.js`: marquesina, surtidores y tótem con los colores de la marca), colocadas en el centro
  de su marquesina de OpenStreetMap y giradas como ella; las tiendas son los edificios de su solar.
- `../../tahicheFarolas.js`: las **farolas** de la LZ-1 (desde el cruce con la circunvalación), de sus rotondas y de las
  carreteras del pueblo (LZ-10 y LZ-34): 418. El reparto general de `world.js` (900 para todo el mapa) no llegaba. Usan la
  forma y los materiales de las generales (se encienden con ellas) y se añaden a sus focos (`lampPos`). Una cada 28 m; en
  las calzadas de un sentido, siempre por fuera. OpenStreetMap no dice si la carretera de verdad está iluminada.
- `../../tahicheServicio.js`: las **entradas y vías de servicio** (`servicio` de `tahiche.json`: 43, 3,4 km): la entrada del
  centro penitenciario, las de la Fundación, accesos a aparcamientos y dos trozos con nombre de calle. Franjas de
  asfalto (o de tierra) sin tráfico, aceras ni choque, cortadas en el borde de la calzada de las calles. El conversor
  solo mete las seguras (dentro de un sitio con nombre, con dato del firme, con nombre o de hasta 150 m saliendo de una
  calle); las largas del campo sin dato del firme se quedan fuera.
- Las calles se **parten en los cruces** (el tráfico del juego solo enlaza las calles por sus puntas): así los coches
  entran y salen de las rotondas y doblan en las esquinas. Las calzadas de la LZ-1 solo se parten en las rotondas.
- Las guaguas que pasan son las interurbanas blancas (`traffic.js`); el tráfico es el de siempre.
- Empalmes: por el sur, las dos calzadas de la LZ-1 y sus vías de servicio acaban justo en la punta de las de siempre
  (z = −3003); por el este, las cuatro calles que cruzan x = 1900 acaban en la punta de las del este.

## Cercado Nuevo (05/12/2026)

Lo que José Manuel llama **Cercado Nuevo**: «subiendo desde Arrecife a Tahíche, las casas que están a la izquierda de la
gasolinera». Es la urbanización de casas al oeste de la LZ-1 a la altura de las dos gasolineras Moeve del km 2, en el
término de **Teguise** (código postal 35507, Tahíche, según las direcciones del Catastro), aunque esté pegada a Arrecife.
Sus calles llevan nombres de escritores y pintores: Garcilaso de la Vega, Emiliano Zapata, Horacio Quiroga, Pedro de
Cornelius, Cardenal Cisneros, Ángel de Estrada, Miguel Caminos y, ya arriba, Dante, Caravaggio, Velázquez… Va de la
calle Dante (z ≈ −3440) a la punta de abajo de Garcilaso de la Vega (z ≈ −2660), entre el malpaís del oeste (x ≈ 130)
y la LZ-1; la caja del juego es `CERCADO_NUEVO` de `tools/cercado_nuevo.mjs`.

- **El nombre**: no sale en ninguna fuente para este barrio. Ni OpenStreetMap ni el Catastro le ponen nombre; las paradas
  de guagua de la LZ-1 de al lado se llaman «El Jamonal (Tahiche)» y «Tahiche Bajo». El callejero oficial (CartoCiudad,
  IGN) sí tiene una vía «CERCADO NUEVO» de Tahíche, pero es un trozo de 100 m que cae encima de la Calle Mario Andrade,
  en Tahíche (x −18…79, z ≈ −4475), 1,7 km más arriba: seguramente el nombre antiguo de esa calle. En el juego se pone
  el nombre que dice José.
- **Qué faltaba**: la mitad de abajo cae al sur del corte de z = −3003, donde manda el mapa del norte de Arrecife
  (`public/extras/arrecife-norte-datos.js`), que solo traía las dos calles largas, dos transversales y las casas de la
  punta de abajo. El conversor de Tahíche no cogía nada por debajo del corte.
- **Qué se ha metido** (`tools/cercado_nuevo.mjs`, lo llama `tools/tahiche_meter.mjs`; va en `tahiche.json` con
  `tahiche: 1` y `cercado: 1`, así el barrio lo trata como suyo: aceras, casas blancas, suelo fino, tráfico):
  - 4 trozos de calle de OpenStreetMap (295 m): Pedro de Cornelius entre Emiliano Zapata y Garcilaso de la Vega y su cabo
    del oeste, Horacio Quiroga (de un sentido, como en OpenStreetMap) y Cardenal Cisneros. Lo que pisa una calle que ya
    está no entra; cada trozo acaba en el punto de la esquina.
  - 64 casas del **Catastro** (servicios INSPIRE: contorno del edificio y plantas de sus partes; `tools/cercado_catastro.py`
    las baja a `../data/cercado_catastro.json`): 52 de una planta y 12 de dos. Altura como en el resto de Tahíche (la
    planta del cuerpo principal × 3 m + 0,4). Solo las que no estaban: 134 del Catastro ya estaban (de OpenStreetMap o
    del norte de Arrecife) y no se repiten.
  - El nombre de zona «Cercado Nuevo» (el aviso que sale al entrar: `CAJAS` de `src/arrecifeExtras.js`; antes ahí salía
    «Maneje») y el sitio para empezar `?start=cercadonuevo` (en Garcilaso de la Vega, en medio del barrio).
- **Suelo**: ya tenía la ortofoto PNOA: por arriba de z = −2790 la de Tahíche (`tahicheSuelo.js`) y por abajo la de la
  franja del norte (`norteFoto.js`). Las losas de Tahíche se ponen finas solas donde hay casas o calles nuevas.
- **Pendiente**: las calles nuevas tocan las de siempre a mitad de tramo (el mapa del norte no las parte en las
  esquinas y no se toca): se ven unidas, pero el tráfico no dobla de unas a otras. Las casas son bloques blancos sin
  fachada dibujada.

## Probar

`?start=tahiche` («Tahíche» en la pantalla de inicio): el coche sale en la calle de la plaza, junto al Teleclub.
`?start=fundacion` («Fundación César Manrique»): junto a la rotonda del Juguete del Viento.
`?start=gasolineras` («Gasolineras de Tahíche»): en la vía de servicio de las Moeve.
`?start=cercadonuevo` («Cercado Nuevo»): en la calle Garcilaso de la Vega, en medio de la urbanización.
Fotos y comprobaciones: `pruebas/tahiche.js`.

## Pendiente (apuntado para José Manuel)

- «Todo cercado nuevo»: HECHO el 05/12/2026 (ver «Cercado Nuevo» arriba), con la duda del nombre oficial.
- Fachadas dibujadas: faltan las capturas de Look Around (hoy las casas son bloques blancos genéricos).
- La Fundación César Manrique: solo están sus edificios como bloques blancos y el cartel. La casa de verdad (las burbujas
  volcánicas, el mural, el jardín) hay que hacerla a mano con fotos.
- El Juguete del Viento: repasarlo con una foto. «Ojo de Tahíche» y «La Matrona» (dos obras de arte de la plaza, en
  OpenStreetMap): sin hacer, no se sabe cómo son.
- El centro penitenciario: el muro va por el contorno de OpenStreetMap; ni torres, ni puerta, ni vallas.
- OpenStreetMap llama «Monumento del Campesino» a una pieza de 61 m² en la rotonda de la Fundación: parece un error del
  mapa (el Monumento al Campesino está en Mozaga) y no se ha rotulado.
- Cruces a distinto nivel: OpenStreetMap no marca ninguno en esta zona (la LZ-1 cruza todo con rotondas). El túnel de la
  LZ-1 bajo la circunvalación ya estaba (trinchera.js).
- Paseos y carril bici: bajados y guardados en `paseos` de `tahiche.json`; sin pintar. El carril bici de la LZ-1 (2,6 km)
  cae casi entero dentro de la calzada del juego, que va de 13 m de ancho como en el este y en la circunvalación (la de
  verdad tiene unos 8): para pintarlo hay que estrechar antes las calzadas. Los paseos de verdad son pocos (180 m); el
  resto son senderos de tierra del malpaís (5 km).
- Vías de servicio: metidas 43 (ver arriba). Faltan las 21 largas del campo sin dato del firme y los caminos de tierra
  (highway = track, 129 en la zona), bajados en `../data/tahiche_osm/paseos.json`. Las entradas no tienen puerta, garita
  ni barrera.
- En el móvil y la fluidez: sin probar.
