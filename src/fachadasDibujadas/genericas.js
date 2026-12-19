/**
 * (Version 223) Fachada «de Arrecife» para los bloques genéricos que dan a la calle y no tienen fotos.
 * No es ninguna casa de verdad: cada pared lisa que se ve desde la calle lleva una fachada inventada pero creíble,
 * con los colores y las piezas de Arrecife (paredes blancas, crema, beis, tostado y algún mostaza; zócalo de piedra
 * negra; contraventanas de madera verde, marrón o azul; cables; algún bajo de tienda en las calles grandes). Sin
 * nombres de negocios. Sale siempre igual en el mismo sitio (el azar parte de las coordenadas de la pared).
 * Qué paredes: las mismas que cuenta pruebas/fachadasFaltan.js (desde la calle, cada 4 m, la primera casa a cada lado).
 * Se calcula por trozos de mapa al acercarse (index.js), no al cargar.
 */

const CELDA = 60;        // m: cada trozo de mapa que se prepara y se pinta de una vez (pequeño: sin tirones en el móvil)
const PASO = 4;          // m entre miradas a lo largo de la calle
const FONDO = 13;        // m desde el borde de la calzada hasta donde se busca la fachada
const RCELDA = 24;       // la rejilla de edificios de index.js

const PAREDES = [['#f3f1ea', 30], ['#f7f5ef', 10], ['#ece8de', 8], ['#efe3c4', 16], ['#e6d3b8', 14], ['#dcb98c', 9], ['#d9a640', 4], ['#e9dcc0', 6]];
const CARP = [['#1f7a45', 26], ['#4a2c1f', 26], ['#2e211b', 9], ['#2a55a8', 13], ['#3f7f76', 6], ['#f4f4f2', 10], ['#8b8f93', 10]];
const TOLDOS = ['#6b3a33', '#2a5a3a', '#34457a', '#8a6a2a', '#7a2a2a'];

function azar(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const semillaDe = (x, z) => (Math.imul(Math.round(x * 10), 73856093) ^ Math.imul(Math.round(z * 10), 19349663)) >>> 0;
function elegir(R, lista) {
  let t = R() * lista.reduce((s, [, p]) => s + p, 0);
  for (const [v, p] of lista) if ((t -= p) <= 0) return v;
  return lista[0][0];
}
const uno = (R, xs) => xs[Math.floor(R() * xs.length)];

/** la descripción de una casa inventada (mismo formato que las de las fotos: skill lava-game-fachadas) */
export function casaInventada(R, W, alto, tienda) {
  const pared = R() < 0.02 ? 'bloque' : elegir(R, PAREDES);
  const carp = elegir(R, CARP);
  const c = { pared, carp };
  // planta baja
  if (W < 2.6) c.bajo = R() < 0.6 ? 'V' : 'VR';
  else if (tienda) {
    const n = Math.max(1, Math.floor((W - 1.1) / 3.2));
    const tipo = uno(R, ['M', 'Es', 'Es', 'E']);
    const t = Array(n).fill(tipo);
    if (W > 4.5 && R() < 0.6) t.splice(Math.floor(R() * (n + 1)), 0, 'P');
    c.bajo = t.join(' ');
    if (tipo !== 'M' && R() < 0.4) c.toldo = uno(R, TOLDOS);
    if (tipo === 'M' && R() < 0.3) c.marcoPersiana = carp;
  } else {
    const ventana = elegir(R, [['V', 55], ['VR', 24], ['VC', 11], ['VA', 10]]);
    const puerta = W > 5.5 && R() < 0.07 ? 'PD' : R() < 0.18 ? 'PA' : 'P';
    const garaje = W >= 7 && R() < 0.2;
    const sitio = W - (puerta === 'PD' ? 2.6 : 1.1) - (garaje ? 2.9 : 0);
    const nv = Math.max(0, Math.min(4, Math.round(sitio / 2.5)));
    const t = Array(nv).fill(ventana);
    t.splice(Math.floor(R() * (nv + 1)), 0, puerta);
    if (garaje) R() < 0.5 ? t.unshift('G') : t.push('G');
    c.bajo = t.join(' ');
  }
  // plantas de arriba
  if (alto > 4.5) {
    const n = Math.max(1, Math.min(7, Math.round(W / 2.7)));
    const tipo = elegir(R, [['V', 40], ['VB', 22], ['VA', 22], ['VR', 6], ['B', 10]]);
    const t = Array(n).fill(tipo);
    if (tipo === 'V' && n >= 3 && R() < 0.3) t[Math.floor(n / 2)] = 'B';
    c.alto = t.join(' ');
    if (R() < 0.15) c.ultima = Array(Math.max(1, n - 1)).fill(tipo === 'VB' ? 'V' : tipo).join(' ');
    if (tipo === 'VB' || tipo === 'B') c.barandilla = R() < 0.5 ? '#2a2a2a' : carp;
  }
  // zócalo, cornisa, esquinas, cables
  const z = R();
  if (z < 0.44) c.zoc = { t: 'piedra', c: '#34302d', h: +(0.6 + R() * 0.5).toFixed(2) };
  else if (z < 0.56) c.zoc = { t: 'liso', c: '#8e9093', h: +(0.5 + R() * 0.4).toFixed(2) };
  else if (z < 0.63) c.zoc = { t: 'granito', c: uno(R, ['#7e8b86', '#9c6b6b']), h: +(0.6 + R() * 0.4).toFixed(2) };
  else if (z < 0.67) c.zoc = { t: 'piedra', c: '#b0916a', junta: '#e3d3b6', h: +(0.7 + R() * 0.4).toFixed(2) };
  if (R() < 0.22) c.corn = { c: R() < 0.5 ? carp : '#e9e6de', rombos: R() < 0.25 };
  else if (R() < 0.1) c.franja = { c: R() < 0.5 ? carp : '#8e9093', y: 2.85, h: 0.18 };
  if (R() < 0.15) c.esq = { c: R() < 0.5 ? '#8f9696' : '#e9e6de', t: R() < 0.3 ? 'sillares' : 'pilastra', lados: [0, 1] };
  if (R() < 0.55) c.cables = true;
  if (!tienda && R() < 0.3) c.contador = { x: +(0.05 + R() * 0.8).toFixed(2) };
  return c;
}

/** corta un rayo (origen, dirección) con un contorno cerrado: distancia y lado del contorno, o null */
function rayo(ox, oz, dx, dz, p, max) {
  let best = null;
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1];
    const ex = bx - ax, ez = bz - az, den = dx * ez - dz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((ax - ox) * ez - (az - oz) * ex) / den, s = ((ax - ox) * dz - (az - oz) * dx) / den;
    if (t > 0.3 && t < max && s >= 0 && s <= 1 && (!best || t < best.t)) best = { t, i, s };
  }
  return best;
}

function dentro(p, x, z) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, zi] = p[i], [xj, zj] = p[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
}

const esGenerico = b => !(b.skip || b.ownFront || b.ownRoof || b.ownFacade || b.edificioReal || b.aceraClave
  || b.altavistaCalle || b.zone || b.openGround || b.pdc || b.este) && b.k !== 'industrial' && b.k !== 'church';

/**
 * Trozos de mapa con bloques genéricos. Cada uno: { nombre, cx, cz, r, casas: null, preparar() } — preparar() busca
 * las paredes que se ven desde la calle y les inventa la casa (mismo formato que casasDeCalle de index.js).
 */
export function trozosGenericos(map, R) {
  const key = (x, z) => Math.floor(x / CELDA) + ',' + Math.floor(z / CELDA);
  // puntos de las calles cada PASO m, repartidos por trozos
  const puntos = new Map();
  for (const r of map.roads || []) {
    if (!Array.isArray(r.p) || r.p.length < 2 || r.dirt || r.pdc || r.este) continue;
    const grande = (r.w || 6.5) >= 9 || /^(avenida|avda|carretera|rambla)/i.test(r.name || '');
    let s = 0, sig = PASO / 2;
    for (let i = 1; i < r.p.length; i++) {
      const [ax, az] = r.p[i - 1], [bx, bz] = r.p[i], L = Math.hypot(bx - ax, bz - az);
      if (L < 0.01) continue;
      const u = [(bx - ax) / L, (bz - az) / L];
      while (sig <= s + L) {
        const f = (sig - s) / L, x = ax + (bx - ax) * f, z = az + (bz - az) * f;
        const k = key(x, z);
        if (!puntos.has(k)) puntos.set(k, []);
        puntos.get(k).push({ x, z, u, max: (r.w || 6.5) / 2 + FONDO, grande });
        sig += PASO;
      }
      s += L;
    }
  }
  // bloques genéricos por trozo (por su primer vértice)
  const bloques = new Map();
  for (const b of map.buildings || []) {
    if (!Array.isArray(b.p) || b.p.length < 4 || !(b.h >= 2.4) || !esGenerico(b)) continue;
    const k = key(b.p[0][0], b.p[0][1]);
    if (!bloques.has(k)) bloques.set(k, new Set());
    bloques.get(k).add(b);
  }
  const cercanos = (x, z, dx, dz, max) => {
    const s = new Set();
    for (let t = 0; t <= max + RCELDA / 2; t += RCELDA / 2) {
      const i = Math.floor((x + dx * t) / RCELDA), j = Math.floor((z + dz * t) / RCELDA);
      for (const e of R.get(i + ',' + j) || []) s.add(e);
    }
    return s;
  };
  const preparar = (k) => {
    const mios = bloques.get(k);
    const [ci, cj] = k.split(',').map(Number);
    const vistos = new Map();   // bloque -> lado -> [s a lo largo del lado, ...]
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) {
      for (const q of puntos.get((ci + di) + ',' + (cj + dj)) || []) {
        for (const sg of [1, -1]) {
          const nx = -q.u[1] * sg, nz = q.u[0] * sg;
          let mejor = null, metido = false;
          for (const e of cercanos(q.x, q.z, nx, nz, q.max)) {
            if (q.x < e.x0 || q.x > e.x1 || q.z < e.z0 || q.z > e.z1 ? false : dentro(e.q.p, q.x, q.z)) { metido = true; break; }
            const h = rayo(q.x, q.z, nx, nz, e.q.p, q.max);
            if (h && (!mejor || h.t < mejor.t)) mejor = { ...h, b: e.q };
          }
          if (metido || !mejor || !mios.has(mejor.b)) continue;
          if (!vistos.has(mejor.b)) vistos.set(mejor.b, new Map());
          const lados = vistos.get(mejor.b);
          if (!lados.has(mejor.i)) lados.set(mejor.i, { s: [], grande: false, dir: [nx, nz] });
          const l = lados.get(mejor.i);
          l.s.push(mejor.s);
          l.grande ||= q.grande;
        }
      }
    }
    const casas = [];
    for (const [b, lados] of vistos) {
      for (const [i, l] of lados) {
        const [ax, az] = b.p[i], [bx, bz] = b.p[i + 1];
        const L = Math.hypot(bx - ax, bz - az);
        if (L < 2 || (l.s.length < 2 && L > 8)) continue;
        // el trozo de pared que se ve (más un poco a cada lado); si llega cerca de la esquina, hasta la esquina
        let s0 = Math.min(...l.s) * L - 2.5, s1 = Math.max(...l.s) * L + 2.5;
        if (s0 < 3) s0 = 0;
        if (s1 > L - 3) s1 = L;
        s0 = Math.max(0, s0); s1 = Math.min(L, s1);
        if (s1 - s0 < 2) continue;
        const u = [(bx - ax) / L, (bz - az) / L];
        // hacia la calle: contra el rayo que llegó
        let fuera = [-u[1], u[0]];
        if (fuera[0] * l.dir[0] + fuera[1] * l.dir[1] > 0) fuera = [-fuera[0], -fuera[1]];
        let a = [ax + u[0] * s0, az + u[1] * s0], z = [ax + u[0] * s1, az + u[1] * s1];
        // de izquierda a derecha mirando la fachada desde la calle (que no salga en espejo)
        if ((z[0] - a[0]) * fuera[1] - (z[1] - a[1]) * fuera[0] < 0) [a, z] = [z, a];
        const W = Math.hypot(z[0] - a[0], z[1] - a[1]);
        const Rr = azar(semillaDe(a[0] + z[0], a[1] + z[1]));
        // una pared larga son varias casas
        const n = W <= 12 ? 1 : Math.max(2, Math.round(W / (6.5 + Rr() * 4)));
        const pesos = Array.from({ length: n }, () => 0.7 + Rr() * 0.6);
        const suma = pesos.reduce((s, w) => s + w, 0);
        let s = 0;
        for (const w of pesos) {
          const f0 = s / suma, f1 = (s + w) / suma;
          s += w;
          const p0 = [a[0] + (z[0] - a[0]) * f0, a[1] + (z[1] - a[1]) * f0], p1 = [a[0] + (z[0] - a[0]) * f1, a[1] + (z[1] - a[1]) * f1];
          const ancho = W * (f1 - f0);
          const Rc = azar(semillaDe(p0[0] * 3 + p1[0], p0[1] * 3 + p1[1]));
          const tienda = (l.grande ? 0.45 : b.s ? 0.5 : 0.07) > Rc();
          casas.push({ p0, p1, fuera, ancho, alto: b.h, desc: casaInventada(Rc, ancho, b.h, tienda), semilla: semillaDe(p0[0], p0[1]) || 1 });
        }
      }
    }
    return casas;
  };
  return [...bloques.keys()].map(k => {
    const [i, j] = k.split(',').map(Number);
    return { nombre: `generica ${k}`, generica: true, cx: (i + 0.5) * CELDA, cz: (j + 0.5) * CELDA, r: CELDA * 0.71,
      casas: null, preparar: () => preparar(k) };
  });
}
