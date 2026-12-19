/**
 * Kit para hacer Altavista calle a calle con las vistas de la calle: cada acera es una lista corta de casas
 * (ancho, alto, color, si el bajo es tienda y el letrero) y el kit las levanta en su sitio, recortando el bloque
 * genérico del mapa que había debajo. Las fachadas las pinta world.js como las del resto de la ciudad (ventanas,
 * bajos de tienda, cornisa), con el color y la altura de cada casa.
 *
 * Una acera: { a, b, fondo, casas } — a y b son las dos esquinas de la fachada en metros del mapa (la línea de las
 * fachadas, del lado de la calle), fondo es lo que entran las casas hacia dentro de la manzana, y las casas van de a
 * hacia b: [ancho, alto, color, extra]. Los anchos se escalan para llenar de a a b justo. extra (opcional):
 * { tienda: true } (bajo de tienda) o { letrero: 'NOMBRE', k: 'food' | 'shop' | 'gen' ... } (bajo de tienda y su
 * rótulo con el nombre real del sitio).
 */

const MIN_TROZO = 3;
const MIN_ANCHO = 1.2;

const tocable = b => b && Array.isArray(b.p) && !(b.skip || b.ownFront || b.ownRoof || b.edificioReal);

function hexRgb(c) {
  if (Array.isArray(c)) return c;
  const n = parseInt(String(c).replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function area(p) {
  let s = 0;
  for (let i = 0; i < p.length; i++) {
    const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length];
    s += x0 * z1 - x1 * z0;
  }
  return s / 2;
}

function dentro(p, x, z) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, zi] = p[i], [xj, zj] = p[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
}

// (Version 187) Para no repasar punto a punto los 11.000 edificios del mapa en cada acera (era un tercio de lo que
// tardaba el juego en arrancar): el círculo que envuelve a cada polígono, guardado mientras dura una tanda de
// aceras (dentro de una tanda solo el kit toca los polígonos, y siempre con listas nuevas). Con él solo se
// descarta lo que la cuenta exacta descartaría igual: el mapa que sale es el mismo.
let CIRCULOS = null;

function circulo(p) {
  let c = CIRCULOS ? CIRCULOS.get(p) : null;
  if (c) return c;
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const q of p) {
    if (q[0] < x0) x0 = q[0];
    if (q[0] > x1) x1 = q[0];
    if (q[1] < z0) z0 = q[1];
    if (q[1] > z1) z1 = q[1];
  }
  const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  c = [cx, cz, Math.hypot(x1 - cx, z1 - cz) + 1e-6];
  if (CIRCULOS) CIRCULOS.set(p, c);
  return c;
}

/** ¿el punto cae dentro del polígono? (primero el círculo, que es barato) */
function dentroDe(p, x, z) {
  const c = circulo(p), dx = x - c[0], dz = z - c[1];
  return dx * dx + dz * dz <= c[2] * c[2] && dentro(p, x, z);
}

// (Version 234) Una tanda de aceras ya no repasa los 42.000 edificios del mapa en cada acera (eran 16 de los 33
// segundos que tardaba el juego en arrancar): los edificios se apuntan en una rejilla de casillas de CELDA metros y
// cada acera solo mira los de sus casillas. Sale el mismo mapa, casa por casa y en el mismo orden (lo comprueba
// pruebas/huellaMapa.js): las cuentas con cada edificio son las de antes, solo cambia a cuáles se les hace.
//  - Cada edificio se apunta en las casillas que toca el cuadrado de su círculo agrandado 1,5 veces: así ninguna
//    pregunta («¿qué hay en este punto?», «¿qué toca este rectángulo?») se deja fuera uno que la cuenta exacta aceptaría.
//  - El orden de la lista se guarda aparte: cada edificio recortado deja sus trozos en su sitio (`hijos`), las casas
//    nuevas van al final (`puestas`), y al acabar la tanda se escribe `map.buildings` de una vez (`cerrarTanda`).
const CELDA = 32;
let TANDA = null;
const VACIO = [];
const casilla = (i, j) => (i + 4096) * 8192 + (j + 4096);

function apuntar(t, b) {
  const c = circulo(b.p), r = c[2] * 1.5 + 0.01;
  if (!Number.isFinite(c[0]) || !Number.isFinite(c[1]) || !Number.isFinite(r)) return;
  const i0 = Math.floor((c[0] - r) / CELDA), i1 = Math.floor((c[0] + r) / CELDA);
  const j0 = Math.floor((c[1] - r) / CELDA), j1 = Math.floor((c[1] + r) / CELDA);
  for (let i = i0; i <= i1; i++) {
    for (let j = j0; j <= j1; j++) {
      const k = casilla(i, j), lista = t.celdas.get(k);
      if (lista) lista.push(b); else t.celdas.set(k, [b]);
    }
  }
}

function abrirTanda(map) {
  const t = { map, raiz: map.buildings, celdas: new Map(), hijos: new Map(), orden: new Map(), puestas: [], fuera: new Set(), recortado: false };
  for (let i = 0; i < t.raiz.length; i++) {
    const b = t.raiz[i];
    t.orden.set(b, [i]);
    if (b && Array.isArray(b.p)) apuntar(t, b);
  }
  return t;
}

/** escribe la lista de edificios como la habría dejado la tanda edificio a edificio */
function cerrarTanda(t) {
  if (!t.recortado && !t.puestas.length) return;
  const lista = [];
  const volcar = (b) => {
    const trozos = t.hijos.get(b);
    if (trozos) for (const q of trozos) volcar(q);
    else lista.push(b);
  };
  for (const b of t.raiz) volcar(b);
  for (const b of t.puestas) volcar(b);
  t.map.buildings = lista;
}

/** ¿algún edificio con planta que pase por (x, z) cumple f? */
function algunoEn(x, z, f) {
  const t = TANDA;
  for (const b of t.celdas.get(casilla(Math.floor(x / CELDA), Math.floor(z / CELDA))) || VACIO) {
    if (!t.fuera.has(b) && f(b)) return true;
  }
  return false;
}

/** los edificios con planta que pueden tocar el rectángulo (en el marco de la acera) de s0 a s1 y de t0 a t1 */
function enRectangulo(M, s0, s1, t0, t1) {
  const t = TANDA;
  const sa = Math.min(s0, s1), sb = Math.max(s0, s1), ta = Math.min(t0, t1), tb = Math.max(t0, t1);
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const q of [M.P(sa, ta), M.P(sb, ta), M.P(sb, tb), M.P(sa, tb)]) {
    if (q[0] < x0) x0 = q[0];
    if (q[0] > x1) x1 = q[0];
    if (q[1] < z0) z0 = q[1];
    if (q[1] > z1) z1 = q[1];
  }
  const vistos = new Set();
  const i0 = Math.floor((x0 - 0.5) / CELDA), i1 = Math.floor((x1 + 0.5) / CELDA);
  const j0 = Math.floor((z0 - 0.5) / CELDA), j1 = Math.floor((z1 + 0.5) / CELDA);
  for (let i = i0; i <= i1; i++) {
    for (let j = j0; j <= j1; j++) {
      for (const b of t.celdas.get(casilla(i, j)) || VACIO) if (!t.fuera.has(b)) vistos.add(b);
    }
  }
  return [...vistos];
}

/** para ordenar edificios como están en la lista del mapa */
function porOrden(p, q) {
  const A = TANDA.orden.get(p), B = TANDA.orden.get(q);
  for (let i = 0; i < A.length && i < B.length; i++) if (A[i] !== B[i]) return A[i] - B[i];
  return A.length - B.length;
}

/** se queda con la parte del polígono donde f(punto) >= 0 (f lineal) */
function cortar(poly, f) {
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const P = poly[i], Q = poly[(i + 1) % poly.length];
    const fp = f(P), fq = f(Q);
    if (fp >= 0) out.push(P);
    if ((fp >= 0) !== (fq >= 0)) {
      const t = fp / (fp - fq);
      out.push([P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t]);
    }
  }
  return out;
}

/** el polígono menos el rectángulo convexo dado por sus cuatro semiplanos (f >= 0 es dentro del rectángulo) */
function perimetro(p) {
  let s = 0;
  for (let i = 0; i < p.length; i++) s += Math.hypot(p[(i + 1) % p.length][0] - p[i][0], p[(i + 1) % p.length][1] - p[i][1]);
  return s;
}

/** un trozo que valga: ni diminuto ni una tira finísima (ancho medio = 2·área/perímetro) */
const valeTrozo = t => t.length >= 3 && Math.abs(area(t)) >= MIN_TROZO && (2 * Math.abs(area(t))) / perimetro(t) >= MIN_ANCHO;

function restar(poly, lados) {
  const trozos = [];
  let resto = poly;
  for (const f of lados) {
    const fuera = cortar(resto, q => -f(q));
    if (valeTrozo(fuera)) trozos.push(fuera);
    resto = cortar(resto, f);
    if (resto.length < 3) break;
  }
  return trozos;
}

const r2 = q => [+q[0].toFixed(2), +q[1].toFixed(2)];
const cerrar = p => [...p.map(r2), r2(p[0])];

/** el marco de una acera: u a lo largo de a→b, n hacia dentro de la manzana
 * (Version 222) `dentro` [x, z]: hacia dónde entra la casa, sacado del rumbo de la foto (si no, lo dicen las casas del mapa) */
function marcoAcera(map, a, b, dentro) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
  let n = [-u[1], u[0]];
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const lleno = s => { const x = m[0] + n[0] * s, z = m[1] + n[1] * s; return algunoEn(x, z, q => dentroDe(q.p, x, z)); };
  if (dentro) { if (n[0] * dentro[0] + n[1] * dentro[1] < 0) n = [-n[0], -n[1]]; }
  else if (!lleno(3) && lleno(-3)) n = [-n[0], -n[1]];
  const P = (s, t) => [a[0] + u[0] * s + n[0] * t, a[1] + u[1] * s + n[1] * t];
  return { L, u, n, P };
}

// (Version 214) de qué bloque del mapa sale cada trozo recortado (para saber si lo de delante es el mismo bloque)
const ORIGEN = new WeakMap();
const origen = q => ORIGEN.get(q) || q;

/** quita del bloque genérico el trozo que ocupan las casas nuevas (deja el resto del bloque como estaba) */
function recortarGenericos(map, a, M, fondo, s0 = 0, s1 = M.L) {
  const { u, n } = M;
  const loc = q => [(q[0] - a[0]) * u[0] + (q[1] - a[1]) * u[1], (q[0] - a[0]) * n[0] + (q[1] - a[1]) * n[1]];
  const lados = [q => loc(q)[0] - s0 + 0.05, q => s1 + 0.05 - loc(q)[0], q => loc(q)[1] + 2, q => fondo - loc(q)[1]];
  const L = s1;
  const T = TANDA;
  T.recortado = true;
  // solo los de las casillas del rectángulo de las casas (los demás se quedan como están, en su sitio de la lista)
  for (const b of enRectangulo(M, s0, L, -2, fondo)) {
    if (!tocable(b)) continue;
    // lejos de la acera: ni se mira (su círculo no llega al rectángulo de las casas)
    const c = circulo(b.p), cu = (c[0] - a[0]) * u[0] + (c[1] - a[1]) * u[1], cn = (c[0] - a[0]) * n[0] + (c[1] - a[1]) * n[1];
    if (cu - c[2] >= L || cu + c[2] <= s0 || cn - c[2] >= fondo || cn + c[2] <= -2) continue;
    const ls = b.p.map(loc);
    const toca = Math.min(...ls.map(q => q[0])) < L && Math.max(...ls.map(q => q[0])) > s0
      && Math.min(...ls.map(q => q[1])) < fondo && Math.max(...ls.map(q => q[1])) > -2;
    if (!toca) continue;
    const abierto = b.p.slice(0, b.p.length - (b.p.length > 1 && b.p[0][0] === b.p.at(-1)[0] && b.p[0][1] === b.p.at(-1)[1] ? 1 : 0));
    const clave = T.orden.get(b), trozos = [];
    for (const t of restar(abierto, lados)) {
      const trozo = { ...b, p: cerrar(t), recortadoAltavista: true };
      ORIGEN.set(trozo, ORIGEN.get(b) || b);
      T.orden.set(trozo, [...clave, trozos.length]);
      trozos.push(trozo);
      apuntar(T, trozo);
    }
    // el bloque deja su sitio de la lista a sus trozos (o a nada, si no quedó ninguno que valga)
    T.hijos.set(b, trozos);
    T.fuera.add(b);
  }
}

/** levanta una acera de casas */
export function acera(map, def) {
  if (!TANDA) return aceras(map, [def]);
  if (def?.ajustar) return aceraAjustada(map, def);
  const { a, b, fondo = 9, casas } = def;
  if (!Array.isArray(map?.buildings) || !casas?.length) return;
  const M = marcoAcera(map, a, b);
  const total = casas.reduce((s, c) => s + c[0], 0);
  const k = M.L / total;
  // primero se recorta lo genérico de cada casa (un solar puede entrar más que las casas: extra.fondo)
  recortarGenericos(map, a, M, fondo);
  let s = 0;
  for (const [ancho, , , extra = {}] of casas) {
    if (extra.fondo > fondo) recortarGenericos(map, a, M, extra.fondo, s, s + ancho * k);
    s += ancho * k;
  }
  s = 0;
  for (const [ancho, alto, color, extra = {}] of casas) {
    const s0 = s, s1 = s + ancho * k;
    s = s1;
    if (alto <= 0) {
      apuntarSolar(map, a, b, M, s0, s1, extra, fondo);
      continue;
    }
    const f = extra.fondo || fondo;
    // en las esquinas, si la casa ya la puso la otra calle (o una pieza hecha a mano), no se repite
    const [cx, cz] = M.P((s0 + s1) / 2, f / 2);
    if (algunoEn(cx, cz, q => q.edificioReal && dentroDe(q.p, cx, cz))) continue;
    ponerCasa(map, M, s0, s1, f, alto, color, extra);
  }
}

// (Version 187) el solar se apunta para darle detalle luego (src/solares.js): tapia, tierra, matos o coches.
// Dos solares seguidos de la misma acera cuentan como uno
function apuntarSolar(map, a, b, M, s0, s1, extra, fondo) {
  const f = extra.fondo || fondo, clave = a.join() + '|' + b.join();
  const ult = (map.solares ||= []).at(-1);
  if (ult && ult.clave === clave && Math.abs(ult.s1 - s0) < 0.01 && ult.fondo === f && !extra.solar && !ult.tipo) {
    ult.b = M.P(s1, 0);
    ult.s1 = s1;
  } else map.solares.push({ a: M.P(s0, 0), b: M.P(s1, 0), n: M.n, fondo: f, tipo: extra.solar || null, clave, s1 });
}

function ponerCasa(map, M, s0, s1, f, alto, color, extra, marca) {
  const p = cerrar([M.P(s0, 0), M.P(s1, 0), M.P(s1, f), M.P(s0, f)]);
  const tienda = !!(extra.tienda || extra.letrero);
  const casa = { p, h: alto, k: 'gen', s: tienda ? 1 : 0, f: hexRgb(color), c: [204, 200, 192], edificioReal: true, altavistaCalle: true, ...marca };
  // al final de la lista del mapa (se escribe al cerrar la tanda)
  TANDA.orden.set(casa, [TANDA.raiz.length + TANDA.puestas.length]);
  TANDA.puestas.push(casa);
  apuntar(TANDA, casa);
  if (extra.letrero) {
    const [x, z] = M.P((s0 + s1) / 2, 0);
    (map.signs ||= []).push({ x: +x.toFixed(2), z: +z.toFixed(2), nx: -M.n[0], nz: -M.n[1], name: extra.letrero, k: extra.k || 'gen' });
  }
}

// (Version 214) lo que no se toca al levantar casas: lo ya levantado (edificioReal) y lo hecho a mano (skip, ownFront,
// ownRoof y ownFacade: el Ayuntamiento, la comisaría... que llevan su fachada encima del bloque del mapa)
const fijo = q => Array.isArray(q.p) && (q.edificioReal || q.skip || q.ownFront || q.ownRoof || q.ownFacade);
const PASO = 0.25;           // m entre muestras a lo largo de la fachada
const MIN_CASA = 3;          // m: una casa recortada más estrecha no se pone
const MIN_FONDO = 2;         // m: ni más plana
const DELANTE = [0.3, 0.8, 1.4];  // m por delante de la fachada: si ahí hay otro edificio, la casa da al interior

/**
 * (Version 214) Las aceras de las fotos de «lo que falta» (`ajustar: true`). Como acera(), pero cada casa mira antes
 * qué hay en su sitio:
 * - si delante de la fachada (a menos de 1,5 m) hay otra casa ya levantada, una pieza hecha a mano u otro bloque, la
 *   casa no da a la calle (interior de manzana): no se pone y el bloque se queda como estaba;
 * - si su centro cae en algo que no se toca (una casa de otra acera, de la esquina o de otra versión, o una pieza
 *   hecha a mano), se queda con el trozo libre más largo de la fachada y con el fondo libre detrás (si cabe una casa
 *   de MIN_CASA × MIN_FONDO); si no cabe, no se pone y el bloque se queda como estaba (sin el hueco que dejaba);
 * - solo se recorta lo genérico donde de verdad se pone una casa o un solar.
 * Cada casa lleva `aceraClave` y `aceraCasa` (su número) para que las fachadas dibujadas la encuentren aunque se haya recortado.
 */
function aceraAjustada(map, { a, b, fondo = 9, casas, dentro }) {
  if (!Array.isArray(map?.buildings) || !casas?.length) return;
  const M = marcoAcera(map, a, b, dentro);
  const total = casas.reduce((s, c) => s + c[0], 0);
  const k = M.L / total;
  const clave = a.join() + '|' + b.join();
  const cerca = enRectangulo(M, -1, M.L + 1, -3, fondo + 1).filter(q => cercaDeAcera(q, a, M, fondo));
  const fijos = cerca.filter(fijo);
  // en el orden de la lista del mapa: `cual` se queda con el primero que pase por el punto
  const genericos = cerca.filter(tocable).sort(porOrden);
  const hay = (lista, s, t) => { const [x, z] = M.P(s, t); return lista.some(q => dentroDe(q.p, x, z)); };
  const cual = (lista, s, t) => { const [x, z] = M.P(s, t); return lista.find(q => dentroDe(q.p, x, z)); };
  const planes = [];
  let s = 0;
  casas.forEach(([ancho, alto, color, extra = {}], i) => {
    const s0 = s, s1 = s + ancho * k;
    s = s1;
    const f = extra.fondo || fondo;
    // (Version 226) trozo que ninguna foto enseña: no se toca (el bloque se queda como estaba)
    if (alto <= 0 && extra.solar === 'sin_ver') return;
    if (alto <= 0) { planes.push({ i, s0, s1, f, solar: true, extra }); return; }
    // ¿da al interior? Otra casa, una pieza hecha a mano u otro bloque genérico pegado delante (el bloque de detrás
    // puede asomar por delante si su fachada no es recta: ese no cuenta, lo recorta la acera)
    const detras = new Set([0.25, 0.5, 0.75].map(r => cual(genericos, s0 + (s1 - s0) * r, 0.5)).filter(Boolean).map(origen));
    const delante = (sr, t) => hay(fijos, sr, -t) || (q => q && !detras.has(origen(q)))(cual(genericos, sr, -t));
    const tapada = DELANTE.some(t => [0.25, 0.5, 0.75].filter(r => delante(s0 + (s1 - s0) * r, t)).length >= 2);
    if (tapada) return;
    if (!hay(fijos, (s0 + s1) / 2, f / 2)) { planes.push({ i, s0, s1, f, alto, color, extra }); return; }
    // recortada: el trozo libre más largo junto a la fachada y lo que entra libre detrás
    let mejor = null, ini = null;
    const n = Math.max(2, Math.ceil((s1 - s0) / PASO));
    for (let j = 0; j <= n; j++) {
      const sj = s0 + (s1 - s0) * j / n;
      const libre = !hay(fijos, sj, 0.3) && !hay(fijos, sj, 1.0);
      if (libre && ini === null) ini = sj;
      if ((!libre || j === n) && ini !== null) {
        const fin = libre ? sj : s0 + (s1 - s0) * (j - 1) / n;
        if (!mejor || fin - ini > mejor[1] - mejor[0]) mejor = [ini, fin];
        ini = null;
      }
    }
    if (!mejor || mejor[1] - mejor[0] < MIN_CASA) return;
    const [r0, r1] = [mejor[0] + 0.05, mejor[1] - 0.05];
    let fl = f;
    for (let t = 0.5; t <= f; t += PASO) {
      if ([0, 0.25, 0.5, 0.75, 1].some(r => hay(fijos, r0 + (r1 - r0) * r, t))) { fl = t - PASO; break; }
    }
    if (fl < MIN_FONDO || r1 - r0 < MIN_CASA) return;
    planes.push({ i, s0: r0, s1: r1, f: +fl.toFixed(2), alto, color, extra, recortada: true });
  });
  // lo genérico, solo donde va algo: las casas enteras seguidas de una vez, las recortadas cada una con lo suyo
  let tira = null;
  const cortarTira = () => { if (tira) recortarGenericos(map, a, M, fondo, tira[0], tira[1]); tira = null; };
  for (const p of planes) {
    if (p.recortada) { cortarTira(); recortarGenericos(map, a, M, p.f, p.s0, p.s1); continue; }
    if (tira && Math.abs(tira[1] - p.s0) < 0.01) tira[1] = p.s1;
    else { cortarTira(); tira = [p.s0, p.s1]; }
    if (p.f > fondo) recortarGenericos(map, a, M, p.f, p.s0, p.s1);
  }
  cortarTira();
  for (const p of planes) {
    if (p.solar) apuntarSolar(map, a, b, M, p.s0, p.s1, p.extra, fondo);
    else ponerCasa(map, M, p.s0, p.s1, p.f, p.alto, p.color, p.extra, { aceraClave: clave, aceraCasa: p.i });
  }
}

/** ¿el polígono queda cerca del rectángulo de la acera (de 2 m por delante a `fondo` por detrás)? */
function cercaDeAcera(q, a, M, fondo) {
  const c = circulo(q.p), { u, n, L } = M;
  const cu = (c[0] - a[0]) * u[0] + (c[1] - a[1]) * u[1], cn = (c[0] - a[0]) * n[0] + (c[1] - a[1]) * n[1];
  return !(cu - c[2] >= L + 1 || cu + c[2] <= -1 || cn - c[2] >= fondo + 1 || cn + c[2] <= -3);
}

/** varias aceras seguidas */
export function aceras(map, lista) {
  if (!Array.isArray(map?.buildings)) return;
  CIRCULOS = new WeakMap();
  TANDA = abrirTanda(map);
  try {
    for (const def of lista) acera(map, def);
  } finally {
    const t = TANDA;
    TANDA = null;
    CIRCULOS = null;
    cerrarTanda(t);
  }
}
