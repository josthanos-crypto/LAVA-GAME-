# Fotos nuevas de la cola de capturas → juego

**Hecho hasta: 01/12/2026 14:40:17** (Version 206, solo altavista; antes: 205, 198, 197, 194 con Titerroy, 191). Todo lo capturado antes en altavista, argana_baja, el_charco, lomo,
playa_honda y valterra ya está en el juego y sus PNG se borraron (ver
`C:\Users\joseb\freebuff-lava-mapas\fotos_borradas.json`). Titerroy: hecho en la 194 (todo lo de la cola del 29/11).

## Siguiente tanda
1. Pasos nuevos (solo los posteriores a la fecha de arriba):
   `python tools/fachadas_pasos_nuevos.py "C:\Users\joseb\Downloads\recursos lava game 2026-11-25 web casa fachadas" "2026-12-01 14:40:17" <datos>\pasos.json titerroy altavista ...`
2. Servidor con guardado: `node tools/servir_cruce.mjs <carpeta del juego> <datos>` (lee y escribe en `<datos>`).
3. En el juego (pulsar «Conducir»), en la consola:
   `const M = await import('/pruebas/cruceFotos.js'); await M.cruzar(); await M.tramos();`
   `cruzar` lanza un rayo por cada foto de lado y apunta a qué edificio da (`cruce.json`); `tramos` junta los pasos
   seguidos que dan al mismo bloque genérico, recorta al bloque y quita lo que pisa una calzada (`tramos.json`).
4. Hojas con las fotos de cada tramo (paso, t de 0 a 1 de a hacia b, sentido) y mirarlas casa a casa.
5. Escribir la sección nueva al final de ACERAS de `src/barrios/compartido/fachadasCasa.js` y su archivo en
   `src/fachadasDibujadas/calles/` (skill lava-game-fachadas). Comprobar que ninguna casa pisa una calzada.
6. Comprobar que los tramos nuevos no pisan aceras de casas ya puestas (ACERAS de fachadasCasa.js).
7. Montar: `python tools/fachadas_montar.py <datos> <carpeta del juego> <version>` (lee `tramos_id.json` y `res/*.json`).
8. Cambiar aquí la fecha de «Hecho hasta».
