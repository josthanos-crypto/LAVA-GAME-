/**
 * (Version 209) PUERTO DEL CARMEN y la franja que lo une con Playa Honda (aeropuerto, Matagorda, Los Pocillos).
 *
 * Sus calles, edificios, rótulos, playas y rotondas van en su propio archivo, `public/map/puerto-del-carmen.json`
 * (lo hace tools/puerto_del_carmen_meter.mjs con los datos de OpenStreetMap que baja tools/puerto_del_carmen_bajar.py):
 * `arrecife.json` no se toca. Aquí se juntan los dos al cargar, antes de que nadie mire el mapa; las piezas nuevas
 * van al final de cada lista (lo de siempre conserva su sitio) y llevan `pdc: 1`.
 *
 * Si el archivo no llega, el juego sigue como antes, sin el pueblo.
 */
import { ROUNDABOUTS } from './places.js';

/** las listas que se alargan tal cual */
const LISTAS = ['roads', 'buildings', 'signs', 'fuel', 'areas', 'trees', 'beaches', 'benches', 'playgroundPts'];

/** lo de sentidos.json que trae el oeste (sentidos de las calles, pasos de peatones, semáforos, paradas…) */
const SENTIDOS = ['one', 'two', 'cross', 'luz', 'stop', 'ceda', 'paradas'];

/**
 * los límites del mapa como si no estuviera el oeste (para lo que no debe cambiar al crecer el mapa: el dibujo
 * del suelo de siempre). El oeste solo alarga el mapa hacia el oeste y hacia el sur.
 */
export function limitesSinOeste(map) {
  const b = map.meta.bounds, a = map.oeste?.antes, e = map.este?.antes;
  if (!a && !e) return b;
  // (Version 212) ni el este (mapaEste.js), que lo alarga hacia el este y hacia el norte: por el norte, lo de siempre
  // llegaba a z = -3700 (extraData.js)
  return {
    minX: a ? Math.max(b.minX, a.minX) : b.minX, maxZ: a ? Math.min(b.maxZ, a.maxZ) : b.maxZ,
    maxX: e ? Math.min(b.maxX, e.maxX) : b.maxX, minZ: e ? Math.max(b.minZ, Math.min(e.minZ, -3700)) : b.minZ,
  };
}

/** mete el oeste en el mapa recién bajado (antes de applyExtras) */
export function unirOeste(map, oeste) {
  if (!oeste || !Array.isArray(oeste.roads) || !oeste.meta?.bounds) return false;
  for (const k of LISTAS) {
    if (!Array.isArray(oeste[k]) || !oeste[k].length) continue;
    map[k] = [...(map[k] || []), ...oeste[k]];
  }
  // las rotondas del oeste, con las de siempre: así llevan su anillo redondo, su sentido y su ceda el paso
  for (const ra of oeste.roundabouts || []) {
    if (!ROUNDABOUTS.some(o => Math.hypot(o[0] - ra[0], o[1] - ra[1]) < 5)) ROUNDABOUTS.push(ra);
  }
  const b = map.meta.bounds, o = oeste.meta.bounds, antes = { ...b };
  b.minX = Math.min(b.minX, o.minX); b.maxX = Math.max(b.maxX, o.maxX);
  b.minZ = Math.min(b.minZ, o.minZ); b.maxZ = Math.max(b.maxZ, o.maxZ);
  map.meta.roads = map.roads.length;
  map.meta.buildings = map.buildings.length;
  map.meta.signs = map.signs.length;
  map.oeste = { antes, bounds: { ...o }, aeropuerto: oeste.aeropuerto || null, sentidos: oeste.sentidos || null, puentes: oeste.puentes || [],
    piscinas: oeste.piscinas || [], aparcamientos: oeste.aparcamientos || [], taxis: oeste.taxis || [] };
  return true;
}

/** y sus sentidos de circulación, cuando ya está leído sentidos.json */
export function unirSentidosOeste(map) {
  const s = map.oeste?.sentidos;
  if (!s) return;
  if (!map.sentidos) map.sentidos = {};
  for (const k of SENTIDOS) {
    if (Array.isArray(s[k]) && s[k].length) map.sentidos[k] = [...(map.sentidos[k] || []), ...s[k]];
  }
}
