/**
 * Huella del mapa ya retocado por los barrios (sin levantar la ciudad): sirve para comprobar que un cambio de
 * velocidad en el arranque no mueve ni una casa. Se abre `pruebas/huella.html` con el servidor de desarrollo, o
 * desde la consola: `const H = await import('/pruebas/huellaMapa.js'); await H.huella()`.
 * Devuelve lo que tardó `prepararBarrios` y un número por cada parte del mapa (edificios, rótulos, solares, calles…):
 * si dos versiones del juego dan los mismos números, el mapa que sale es idéntico.
 */

function fnv(texto) {
  let h = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(16).padStart(8, '0');
}

function cargarGuion(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = src;
    s.onload = resolve;
    s.onerror = () => reject(new Error('No se pudo cargar ' + src));
    document.head.appendChild(s);
  });
}

export async function huella() {
  // los añadidos del PC de Arrecife cambian el mapa al cargarlo (vite.config.js los mete en la página del juego)
  if (!window.ARRECIFE_NORTE) {
    await cargarGuion('/extras/arrecife-norte-datos.js');
    await cargarGuion('/extras/arrecife-mapa.js');
  }
  const [{ loadMap }, { loadTerrain, terrainUniforms }, { claimSigns }, { LOCAL_DEFS }, { buildWalkIndex }, { prepararBarrios }] = await Promise.all([
    import('/src/world.js'), import('/src/terrain.js'), import('/src/locales.js'), import('/src/localesData.js'),
    import('/src/aceras.js'), import('/src/barrios/index.js'),
  ]);
  const map = await loadMap(() => {});
  await loadTerrain(map);
  // el mismo relieve exagerado que pone main.js: con el relieve real las cuestas se suavizan en muchas menos vueltas
  // y la prueba no medía ni comprobaba lo que pasa en el juego (Version 235)
  terrainUniforms.terrainExag.value = Number(new URLSearchParams(location.search).get('relieve')) || 2.35;
  claimSigns(map, LOCAL_DEFS);
  buildWalkIndex(map.roads);
  const t0 = performance.now();
  prepararBarrios(map);
  const ms = Math.round(performance.now() - t0);
  const partes = {};
  for (const clave of Object.keys(map).sort()) {
    let texto;
    // sin los `ms` (lo que tardó cada arreglo del relieve): cambian de una vez a otra y no son mapa
    try { texto = JSON.stringify(map[clave], (k, v) => (k === 'ms' ? undefined : v)); } catch (e) { texto = 'no se puede escribir: ' + e.message; }
    if (texto === undefined) texto = 'undefined';
    partes[clave] = fnv(texto) + ' (' + texto.length + ')';
  }
  // `total` resume todas las partes en un solo número: es el que se compara entre dos versiones
  return { ms, total: fnv(JSON.stringify(partes)), edificios: map.buildings.length, rotulos: map.signs?.length, solares: map.solares?.length, partes };
}

if (document.getElementById('huella-salida')) {
  huella().then(
    (r) => { window.__huella = r; document.getElementById('huella-salida').textContent = JSON.stringify(r, null, 2); },
    (e) => { window.__huella = { error: String(e) }; document.getElementById('huella-salida').textContent = 'Error: ' + e.message; },
  );
}
