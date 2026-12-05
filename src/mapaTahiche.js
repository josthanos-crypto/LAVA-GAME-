/**
 * (Version 215) LA SUBIDA A TAHÍCHE y el pueblo: la LZ-1 desde donde se acababan las calles del norte de Arrecife
 * (pasadas las dos gasolineras de la carretera) hasta pasado Tahíche, y por el este hasta tocar Costa Teguise.
 *
 * Como Puerto del Carmen (mapaOeste.js) y Costa Teguise (mapaEste.js): sus calles, edificios, rótulos, gasolineras y
 * rotondas van en su propio archivo, `public/map/tahiche.json` (lo hace tools/tahiche_meter.mjs con los datos de
 * OpenStreetMap que baja tools/tahiche_bajar.py); ni `arrecife.json` ni `costa-teguise.json` se tocan. Aquí se junta
 * al cargar, después del este y antes de que nadie mire el mapa; las piezas nuevas van al final de cada lista y
 * llevan `tahiche: 1` (`norte` ya es de las calles del norte de Arrecife, public/extras/arrecife-mapa.js).
 *
 * Va encima del este: su relieve cae dentro de la malla que el este alargó hacia el norte (terrain.js) y sus límites
 * no pasan de los que el este ya había puesto. Si falta su archivo, o el del este, el juego sigue sin esa parte.
 */
import { ROUNDABOUTS } from './places.js';

const LISTAS = ['roads', 'buildings', 'signs', 'fuel', 'areas', 'trees', 'benches', 'playgroundPts'];
const SENTIDOS = ['one', 'two', 'cross', 'luz', 'stop', 'ceda', 'paradas'];

/** mete Tahíche en el mapa recién bajado (después de unirEste y antes de applyExtras) */
export function unirTahiche(map, t) {
  if (!t || !Array.isArray(t.roads) || !t.meta?.bounds || !map.este) return false;
  for (const k of LISTAS) {
    if (!Array.isArray(t[k]) || !t[k].length) continue;
    map[k] = [...(map[k] || []), ...t[k]];
  }
  for (const ra of t.roundabouts || []) {
    if (!ROUNDABOUTS.some(o => Math.hypot(o[0] - ra[0], o[1] - ra[1]) < 5)) ROUNDABOUTS.push(ra);
  }
  const b = map.meta.bounds, o = t.meta.bounds, antes = { ...b };
  b.minX = Math.min(b.minX, o.minX); b.maxX = Math.max(b.maxX, o.maxX);
  b.minZ = Math.min(b.minZ, o.minZ); b.maxZ = Math.max(b.maxZ, o.maxZ);
  map.meta.roads = map.roads.length;
  map.meta.buildings = map.buildings.length;
  map.meta.signs = map.signs.length;
  map.tahiche = { antes, bounds: { ...o }, sentidos: t.sentidos || null, puentes: t.puentes || [],
    piscinas: t.piscinas || [], aparcamientos: t.aparcamientos || [], taxis: t.taxis || [],
    sitios: t.sitios || [], arte: t.arte || [], paseos: t.paseos || [], servicio: t.servicio || [] };
  return true;
}

/** y sus sentidos de circulación, cuando ya está leído sentidos.json */
export function unirSentidosTahiche(map) {
  const s = map.tahiche?.sentidos;
  if (!s) return;
  if (!map.sentidos) map.sentidos = {};
  for (const k of SENTIDOS) {
    if (Array.isArray(s[k]) && s[k].length) map.sentidos[k] = [...(map.sentidos[k] || []), ...s[k]];
  }
}
