/**
 * LA ISLA POR CUADROS (Version 247; antes, por zonas: Versiones 240-245).
 *
 * El juego lee los datos de toda la isla (calles, edificios, relieve), pero solo levanta lo de alrededor del jugador,
 * como los juegos grandes: el mapa va en cuadros de LADO (250 m) y se levantan los que caen a menos de un radio del
 * coche (levantarZonas.js), poco a poco y por detrás, sin parar el juego. Unidades que se levantan:
 *   - `base`          lo que es de toda la isla: mar, foto aérea, suelo, farolas y el barrio `compartido` (al abrir)
 *   - `c:<i>:<j>`     un cuadro: sus edificios, carteles, parques, palmeras... (cada cosa va entera al cuadro donde cae
 *                     su centro) y sus calles (las que lo tocan, recortadas al cuadro: world.js, recortarAlCuadro)
 *   - `b:<barrio>`    lo hecho a mano de un barrio (src/barrios/<barrio>), entero, al acercarse a su caja
 * `?zonas=0` levanta la isla entera al abrir, como antes (para comparar).
 */

/** lado de los cuadros (m) */
export const LADO = 250;
/** las calles de un cuadro: las que lo tocan con este margen (m), para que los cruces del borde salgan iguales */
const MARGEN_CALLES = 40;

/**
 * (Version 245) Arrecife en cuatro zonas, para la pantalla «¿Dónde sales?». `salida`: dónde se pone el coche.
 * `barrios`: los suyos (src/barrios/<barrio>/index.js).
 */
export const ARRECIFE = {
  centro: { nombre: 'Centro y el Charco', barrios: ['arrecife-centro', 'san-francisco-javier'], salida: { at: [-440, 560], look: [-440, 600] } },
  valterra: { nombre: 'Valterra', barrios: ['valterra'], salida: { at: [1150, -650], look: [1210, -650] } },
  titerroy: { nombre: 'Titerroy y Altavista', barrios: ['titerroy', 'altavista'], salida: { at: [-640, -905], look: [-560, -905] } },
  argana: { nombre: 'Argana y Maneje', barrios: ['argana-alta', 'maneje'], salida: { at: [-1700, -1600], look: [-1640, -1600] } },
};

export const cuadro = (i, j) => `c:${i}:${j}`;
export const esCuadro = (k) => typeof k === 'string' && k.startsWith('c:');
export const cuadroDe = (x, z) => cuadro(Math.floor(x / LADO), Math.floor(z / LADO));
/** la caja de un cuadro {x0, x1, z0, z1} */
export function cajaDeCuadro(k) {
  const [, i, j] = k.split(':').map(Number);
  return { x0: i * LADO, x1: (i + 1) * LADO, z0: j * LADO, z1: (j + 1) * LADO };
}
/** distancia (m) de un punto a una caja (dentro = 0) */
export const aCaja = (c, x, z) => Math.hypot(Math.max(c.x0 - x, 0, x - c.x1), Math.max(c.z0 - z, 0, z - c.z1));

/** los cuadros a menos de `r` metros del punto, del más cercano al más lejano: [{ k, d }] */
export function cuadrosCerca(x, z, r) {
  const out = [];
  const i0 = Math.floor((x - r) / LADO), i1 = Math.floor((x + r) / LADO);
  const j0 = Math.floor((z - r) / LADO), j1 = Math.floor((z + r) / LADO);
  for (let i = i0; i <= i1; i++) {
    for (let j = j0; j <= j1; j++) {
      const k = cuadro(i, j), d = aCaja(cajaDeCuadro(k), x, z);
      if (d <= r) out.push({ k, d });
    }
  }
  return out.sort((a, b) => a.d - b.d);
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

/** el cuadro de una cosa del mapa (lo que no tiene sitio va a la base) */
export function zonaDeCosa(o) {
  const c = centro(o);
  return c && Number.isFinite(c[0]) && Number.isFinite(c[1]) ? cuadroDe(c[0], c[1]) : 'base';
}

/** la caja de los puntos de una calle (se guarda: las calles no se mueven) */
const cajasCalle = new WeakMap();
function cajaCalle(r) {
  let c = cajasCalle.get(r);
  if (c) return c;
  c = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
  for (const [x, z] of r.p || []) {
    if (x < c.x0) c.x0 = x;
    if (x > c.x1) c.x1 = x;
    if (z < c.z0) c.z0 = z;
    if (z > c.z1) c.z1 = z;
  }
  cajasCalle.set(r, c);
  return c;
}
const tocan = (a, b, m) => a.x0 <= b.x1 + m && a.x1 >= b.x0 - m && a.z0 <= b.z1 + m && a.z1 >= b.z0 - m;

/**
 * Índice de cada lista del mapa por cuadros: se hace una vez por lista y se rehace si la lista cambia de largo (los
 * barrios añaden carteles con los locales). Las calles van a todos los cuadros que tocan (con MARGEN_CALLES).
 */
const indices = new WeakMap();
function indiceDe(lista, calles) {
  const hecho = indices.get(lista);
  if (hecho && hecho.n === lista.length) return hecho.por;
  const por = new Map();
  const meter = (k, o) => { let l = por.get(k); if (!l) por.set(k, l = []); l.push(o); };
  for (const o of lista) {
    if (calles && Array.isArray(o?.p) && o.p.length) {
      const c = cajaCalle(o);
      const i0 = Math.floor((c.x0 - MARGEN_CALLES) / LADO), i1 = Math.floor((c.x1 + MARGEN_CALLES) / LADO);
      const j0 = Math.floor((c.z0 - MARGEN_CALLES) / LADO), j1 = Math.floor((c.z1 + MARGEN_CALLES) / LADO);
      for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) meter(cuadro(i, j), o);
    } else meter(zonaDeCosa(o), o);
  }
  indices.set(lista, { n: lista.length, por });
  return por;
}

/**
 * El mapa visto solo con lo de unas unidades (`base` y cuadros): las listas (calles, edificios, carteles, árboles...)
 * filtradas, en el orden del mapa; lo demás, igual. Las cosas son las mismas (no copias): lo que un constructor les
 * apunte se ve en el mapa entero. Las calles son las que tocan los cuadros (world.js las recorta luego al cuadro).
 * @param {object} map el mapa entero
 * @param {Set<string>} unidades
 */
export function vistaDe(map, unidades) {
  const v = {};
  for (const [k, val] of Object.entries(map)) {
    if (!(Array.isArray(val) && val.length && typeof val[0] === 'object')) { v[k] = val; continue; }
    const por = indiceDe(val, k === 'roads');
    const listas = [...unidades].map(u => por.get(u)).filter(Boolean);
    if (listas.length <= 1) { v[k] = listas[0] || []; continue; }
    const quiero = new Set(listas.flat());
    v[k] = val.filter(o => quiero.has(o));
  }
  return v;
}

/** el punto de salida de una zona de «¿Dónde sales?» */
export const salidaDe = (zona) => ARRECIFE[zona]?.salida || null;
