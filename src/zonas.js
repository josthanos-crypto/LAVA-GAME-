/**
 * LA ISLA POR ZONAS (carga por zonas, 18-12-2026). Sustituye a la prueba con `?zona=` del 17-12-2026.
 *
 * El juego lee siempre los datos de toda la isla (calles, edificios, relieve: es poco y rápido), pero solo levanta al
 * abrir lo de la zona donde empieza el jugador. Las demás zonas se levantan solas al acercarse, sin volver a cargar el
 * juego: se sigue con la misión, la policía y el vehículo.
 *   - `base`    Arrecife y El Cable (siempre)
 *   - `playaHonda` Playa Honda (Version 241; su suelo va con la base: lo copian los suelos de las otras zonas)
 *   - `oeste`   Puerto del Carmen y el aeropuerto
 *   - `este`    Las Caletas y Costa Teguise
 *   - `tahiche` La subida a Tahíche y Tahíche
 * Las cajas son las de los barrios (src/barrios/<barrio>/index.js, BARRIOS.md). Cada cosa del mapa va entera a la
 * zona donde cae su centro, como en los archivos por barrio: no se corta nada.
 * `?zonas=0` levanta la isla entera al abrir, como antes (para comparar).
 */
export const ZONAS = {
  oeste: { nombre: 'Puerto del Carmen', caja: { x0: -12960, x1: -5320, z0: 350, z1: 4900 } },
  este: { nombre: 'Las Caletas y Costa Teguise', caja: { x0: 1900, x1: 8300, z0: -7300, z1: -200 } },
  tahiche: { nombre: 'Tahíche', caja: { x0: -1000, x1: 1900, z0: -7300, z1: -3000 } },
  playaHonda: { nombre: 'Playa Honda', caja: { x0: -5320, x1: -2880, z0: -20, z1: 1500 } },
};
/** a esta distancia (m) de la caja de una zona que falta, se levanta */
export const CERCA = 1500;
/** (Version 241, solo en el móvil) a esta distancia (m) de una zona levantada jugando, durante LEJOS_S segundos, se suelta */
export const LEJOS = 3500;
export const LEJOS_S = 30;

/** los sitios de salida de fuera de la base (startPlaces.js) */
const SALIDAS = {
  honda: 'playaHonda',
  pdc: 'oeste', aeropuerto: 'oeste',
  caletas: 'este', costateguise: 'este',
  tahiche: 'tahiche', fundacion: 'tahiche', gasolineras: 'tahiche',
};

const dentro = (c, x, z) => x >= c.x0 && x <= c.x1 && z >= c.z0 && z <= c.z1;

/** la zona de un punto */
export function zonaDe(x, z) {
  for (const [k, { caja }] of Object.entries(ZONAS)) if (dentro(caja, x, z)) return k;
  return 'base';
}

/** distancia (m) de un punto a la caja de una zona */
export function distanciaA(k, x, z) {
  const c = ZONAS[k].caja;
  return Math.hypot(Math.max(c.x0 - x, 0, x - c.x1), Math.max(c.z0 - z, 0, z - c.z1));
}

const esPunto = (v) => Array.isArray(v) && typeof v[0] === 'number' && typeof v[1] === 'number';
/** el centro de una cosa del mapa: [x, z], {x, z}, {p: puntos} o puntos sueltos; `null` si no tiene sitio */
function centro(o) {
  if (esPunto(o)) return o;
  if (!o || typeof o !== 'object') return null;
  if (typeof o.x === 'number' && typeof o.z === 'number') return [o.x, o.z];
  const pts = Array.isArray(o) ? o : o.p;
  if (!Array.isArray(pts) || !pts.length) return null;
  if (esPunto(pts)) return pts;
  if (!esPunto(pts[0])) return null;
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const q of pts) {
    if (q[0] < x0) x0 = q[0];
    if (q[0] > x1) x1 = q[0];
    if (q[1] < z0) z0 = q[1];
    if (q[1] > z1) z1 = q[1];
  }
  return [(x0 + x1) / 2, (z0 + z1) / 2];
}

/** la zona de una cosa del mapa (lo que no tiene sitio va a la base) */
export function zonaDeCosa(o) {
  const c = centro(o);
  return c ? zonaDe(c[0], c[1]) : 'base';
}

/**
 * El mapa visto solo con lo de unas zonas: las listas (calles, edificios, carteles, árboles...) filtradas; lo demás,
 * igual. Las cosas son las mismas (no copias): lo que un constructor les apunte se ve en el mapa entero.
 * @param {object} map el mapa entero
 * @param {Set<string>} zonas
 */
export function vistaDe(map, zonas) {
  const v = {};
  for (const [k, val] of Object.entries(map)) {
    v[k] = Array.isArray(val) && val.length && typeof val[0] === 'object' ? val.filter(o => zonas.has(zonaDeCosa(o))) : val;
  }
  return v;
}

/** las zonas que se levantan al abrir: la base y la del sitio de salida (o todas, con `?zonas=0`) */
export function zonasAlAbrir(params, sitioGuardado) {
  if (params.get('zonas') === '0') return new Set(['base', ...Object.keys(ZONAS)]);
  const s = new Set(['base']);
  const z = SALIDAS[params.get('start') || sitioGuardado || ''];
  if (z) s.add(z);
  return s;
}

/** la zona de un sitio de salida (startPlaces.js) */
export function zonaDeSitio(sitio) {
  if (!sitio) return 'base';
  if (SALIDAS[sitio.id]) return SALIDAS[sitio.id];
  return sitio.at ? zonaDe(sitio.at[0], sitio.at[1]) : 'base';
}
