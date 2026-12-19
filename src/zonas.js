/**
 * LA ISLA POR ZONAS (carga por zonas, 18-12-2026). Sustituye a la prueba con `?zona=` del 17-12-2026.
 *
 * El juego lee siempre los datos de toda la isla (calles, edificios, relieve: es poco y rápido), pero solo levanta al
 * abrir lo de la zona donde empieza el jugador. Las demás zonas se levantan solas al acercarse, sin volver a cargar el
 * juego: se sigue con la misión, la policía y el vehículo.
 *   - `base`    lo que es de toda la isla (siempre); Arrecife va en cuatro zonas (ARRECIFE, Version 245)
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
/**
 * (Version 245) Arrecife, partido en cuatro zonas por barrios: al abrir se elige una (pantalla «¿Dónde sales?») y solo
 * se levanta esa; las otras tres, al acercarse. Cada zona son las cajas de sus barrios (src/barrios/<barrio>/index.js);
 * lo de Arrecife que cae fuera de todas va a la zona con la caja más cercana (y donde se pisan, a la primera).
 * `salida`: dónde se pone el coche, dentro de la zona y a más de CERCA_ARRECIFE de las otras (y de CERCA de las de fuera).
 */
export const ARRECIFE = {
  centro: { nombre: 'Centro y el Charco', barrios: ['arrecife-centro', 'san-francisco-javier'],
    cajas: [{ x0: -950, x1: 894, z0: -178, z1: 900 }, { x0: -1799, x1: -1036, z0: -582, z1: 432 }], salida: 'hotel' },
  valterra: { nombre: 'Valterra', barrios: ['valterra'],
    cajas: [{ x0: 100, x1: 1700, z0: -1050, z1: 38 }], salida: { at: [1150, -650], look: [1210, -650] } },
  titerroy: { nombre: 'Titerroy y Altavista', barrios: ['titerroy', 'altavista'],
    cajas: [{ x0: -1232, x1: -25, z0: -1382, z1: -364 }, { x0: -238, x1: 498, z0: -2080, z1: -495 }],
    salida: { at: [-640, -905], look: [-560, -905] } },
  argana: { nombre: 'Argana y Maneje', barrios: ['argana-alta', 'maneje'],
    cajas: [{ x0: -2617, x1: -1003, z0: -2434, z1: -840 }, { x0: -2200, x1: 472, z0: -3400, z1: -1035 }],
    salida: { at: [-1700, -1600], look: [-1640, -1600] } },
};
/** todas las zonas que se levantan aparte (las de fuera y las de Arrecife) */
export const TODAS = { ...ZONAS, ...ARRECIFE };

/** a esta distancia (m) de la caja de una zona que falta, se levanta (las de Arrecife, más pequeñas: CERCA_ARRECIFE) */
export const CERCA = 700;
export const CERCA_ARRECIFE = 350;
export const cercaDe = (k) => (ARRECIFE[k] ? CERCA_ARRECIFE : CERCA);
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

const aCaja = (c, x, z) => Math.hypot(Math.max(c.x0 - x, 0, x - c.x1), Math.max(c.z0 - z, 0, z - c.z1));
const ARRECIFE_K = Object.keys(ARRECIFE);

/** la zona de Arrecife de un punto: la de la caja más cercana (dentro = 0; a igualdad, la primera) */
function zonaArrecife(x, z) {
  let mejor = ARRECIFE_K[0], md = Infinity;
  for (const k of ARRECIFE_K) for (const c of ARRECIFE[k].cajas) {
    const d = aCaja(c, x, z);
    if (d < md) { md = d; mejor = k; }
  }
  return mejor;
}

/** la zona de un punto (lo que no es de fuera, a su zona de Arrecife; sin sitio, la base) */
export function zonaDe(x, z) {
  for (const [k, { caja }] of Object.entries(ZONAS)) if (dentro(caja, x, z)) return k;
  if (!Number.isFinite(x) || !Number.isFinite(z)) return 'base';
  return zonaArrecife(x, z);
}

/**
 * distancia (m) de un punto a una zona. Las de Arrecife se pisan las cajas, así que se mira qué zona les toca a los
 * puntos de alrededor (cada 25 m, en 32 rumbos, hasta CERCA_ARRECIFE); más allá, Infinity
 */
export function distanciaA(k, x, z) {
  if (!ARRECIFE[k]) return aCaja(ZONAS[k].caja, x, z);
  if (zonaDe(x, z) === k) return 0;
  for (let r = 25; r <= CERCA_ARRECIFE; r += 25) {
    for (let a = 0; a < 32; a++) if (zonaDe(x + r * Math.cos(a * Math.PI / 16), z + r * Math.sin(a * Math.PI / 16)) === k) return r;
  }
  return Infinity;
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

/**
 * las zonas que se levantan al abrir: la base (lo que es de toda la isla) y la zona de salida (la elegida en
 * «¿Dónde sales?» o la del sitio de `?start=`; si no, el centro). Con `?zonas=0`, todas.
 */
export function zonasAlAbrir(params, zona) {
  if (params.get('zonas') === '0') return new Set(['base', ...Object.keys(TODAS)]);
  return new Set(['base', TODAS[zona] ? zona : 'centro']);
}

/** la zona de fuera de un sitio de salida por su nombre (`?start=pdc`), si es de fuera */
export const zonaDeFuera = (id) => SALIDAS[id] || null;

/** la zona de un sitio de salida (startPlaces.js); el centro de Arrecife no lleva sitio (`at`) */
export function zonaDeSitio(sitio) {
  if (!sitio) return 'centro';
  if (SALIDAS[sitio.id]) return SALIDAS[sitio.id];
  return sitio.at ? zonaDe(sitio.at[0], sitio.at[1]) : 'centro';
}
