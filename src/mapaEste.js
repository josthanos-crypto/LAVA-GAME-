/**
 * (Version 212) LAS CALETAS y COSTA TEGUISE: el este de Arrecife, pasada la rotonda de Los Mármoles.
 *
 * Como Puerto del Carmen (mapaOeste.js): sus calles, edificios, rótulos, playas y rotondas van en su propio archivo,
 * `public/map/costa-teguise.json` (lo hace tools/costa_teguise_meter.mjs con los datos de OpenStreetMap que baja
 * tools/costa_teguise_bajar.py); `arrecife.json` no se toca. Aquí se junta al cargar, después del oeste y antes de
 * que nadie mire el mapa; las piezas nuevas van al final de cada lista y llevan `este: 1`.
 *
 * Además alarga la orilla: el mar de arrecife.json se cortaba en Las Caletas y cerraba en diagonal; aquí entra la
 * línea de costa de verdad hasta pasado Los Ancones.
 *
 * Si el archivo no llega, el juego sigue como antes, sin esa parte.
 */
import { ROUNDABOUTS } from './places.js';

const LISTAS = ['roads', 'buildings', 'signs', 'fuel', 'areas', 'trees', 'beaches', 'benches', 'playgroundPts'];
const SENTIDOS = ['one', 'two', 'cross', 'luz', 'stop', 'ceda', 'paradas'];
// hasta dónde se lleva el mar por el este (bien lejos de la costa)
const X_MAR = 13000;

/** mete la orilla nueva en el polígono del mar: entre el último punto de costa de siempre y la esquina del sureste */
function alargarCosta(map, costa, islotes) {
  const mar = map.sea;
  if (!mar?.outer || !Array.isArray(costa) || costa.length < 2) return false;
  const o = mar.outer;
  // el último punto de la costa de siempre es el más cercano al principio de la costa nueva; lo que sigue hasta la
  // esquina del sureste (la de más x y más z) es el cierre en diagonal, que se quita
  let a = -1, da = 80;
  o.forEach((q, i) => { const d = Math.hypot(q[0] - costa[0][0], q[1] - costa[0][1]); if (d < da) { da = d; a = i; } });
  if (a < 0) return false;
  let b = -1;
  for (let i = a + 1; i < Math.min(o.length, a + 6); i++) if (o[i][1] > 5000 && o[i][0] > 3400) { b = i; break; }
  if (b < 0) return false;
  const fin = costa.at(-1), zSur = o[b][1];
  mar.outer = [...o.slice(0, a + 1), ...costa.slice(1), [X_MAR, fin[1]], [X_MAR, zSur], ...o.slice(b + 1)];
  if (Array.isArray(islotes) && islotes.length) mar.holes = [...(mar.holes || []), ...islotes];
  return true;
}

/** mete el este en el mapa recién bajado (después de unirOeste y antes de applyExtras) */
export function unirEste(map, este) {
  if (!este || !Array.isArray(este.roads) || !este.meta?.bounds) return false;
  for (const k of LISTAS) {
    if (!Array.isArray(este[k]) || !este[k].length) continue;
    map[k] = [...(map[k] || []), ...este[k]];
  }
  for (const ra of este.roundabouts || []) {
    if (!ROUNDABOUTS.some(o => Math.hypot(o[0] - ra[0], o[1] - ra[1]) < 5)) ROUNDABOUTS.push(ra);
  }
  const b = map.meta.bounds, o = este.meta.bounds, antes = { ...b };
  b.minX = Math.min(b.minX, o.minX); b.maxX = Math.max(b.maxX, o.maxX);
  b.minZ = Math.min(b.minZ, o.minZ); b.maxZ = Math.max(b.maxZ, o.maxZ);
  map.meta.roads = map.roads.length;
  map.meta.buildings = map.buildings.length;
  map.meta.signs = map.signs.length;
  const costa = alargarCosta(map, este.costa, este.islotes);
  map.este = { antes, bounds: { ...o }, costa, sentidos: este.sentidos || null, puentes: este.puentes || [],
    piscinas: este.piscinas || [], aparcamientos: este.aparcamientos || [], taxis: este.taxis || [],
    muelles: este.muelles || [], golf: este.golf || [], agua: este.agua || [], pecios: este.pecios || [] };
  return true;
}

/** y sus sentidos de circulación, cuando ya está leído sentidos.json */
export function unirSentidosEste(map) {
  const s = map.este?.sentidos;
  if (!s) return;
  if (!map.sentidos) map.sentidos = {};
  for (const k of SENTIDOS) {
    if (Array.isArray(s[k]) && s[k].length) map.sentidos[k] = [...(map.sentidos[k] || []), ...s[k]];
  }
}
