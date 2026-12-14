import * as THREE from 'three';
import { pintarCasa, altoDibujo } from './pintor.js';
import { trozosGenericos } from './genericas.js';
import { montajePendiente, ESPERA_JUEGO } from '../montajes.js';
// todas las calles de la carpeta calles/ (cada archivo: { nombre, aceras: [{ a, b, anchos, casas }] })
const MODULOS = import.meta.glob('./calles/*.js', { eager: true });

/**
 * Fachadas dibujadas: cada casa de una calle hecha a partir de sus fotos lleva por delante su fachada pintada como
 * una ilustración (pintor.js). Va en un plano pegado a la pared que da a la calle, del suelo al pretil, y tapa las
 * ventanas genéricas que pone world.js. Cada calle se pinta en su propio lienzo cuando el jugador se acerca y se
 * suelta al alejarse: en el móvil, menos píxeles por metro.
 * Se monta sobre window.__game cuando el juego ha cargado (lo importa arrecifeExtras.js).
 */

// cada acera es su propia «calle» a efectos de cargar y soltar: así solo se pinta lo que está cerca
const CALLES = Object.values(MODULOS).flatMap(m => (m.default?.aceras || [])
  .filter(ac => ac.casas?.some(Boolean))
  .map(ac => ({ nombre: `${m.default.nombre} ${ac.id || ''}`.trim(), aceras: [ac] })));
const CERCA = 190;      // m: se pinta la calle
const LEJOS = 280;      // m: se suelta
const LIENZO = 2048;
const POR_VUELTA = 2;
const PEGADO = 0.05;    // m por delante de la pared
const PEGADO_CORNISA = 0.15; // las de dos plantas: por delante de la cornisa de world.js

const tactil = () => typeof document !== 'undefined' && document.body?.classList.contains('touch');

// (Version 214) rejilla de los edificios del mapa, para mirar deprisa qué hay delante de cada casa
const CELDA = 24;
function rejilla(map) {
  const r = new Map();
  for (const q of map.buildings || []) {
    if (!Array.isArray(q.p) || q.p.length < 3) continue;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const [x, z] of q.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    const e = { q, x0, x1, z0, z1 };
    for (let i = Math.floor(x0 / CELDA); i <= Math.floor(x1 / CELDA); i++) {
      for (let j = Math.floor(z0 / CELDA); j <= Math.floor(z1 / CELDA); j++) {
        const k = i + ',' + j;
        if (!r.has(k)) r.set(k, []);
        r.get(k).push(e);
      }
    }
  }
  return r;
}

function dentro(p, x, z) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, zi] = p[i], [xj, zj] = p[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
}

// m por delante de la fachada. 2,1: lo que queda de un bloque que el kit recortó hasta 2 m por delante de las casas
const DELANTE = [0.3, 0.8, 1.4, 2.1];

/** (Version 214) ¿hay otro edificio pegado delante? Entonces la casa da al interior de la manzana */
function tapada(R, casa, p0, p1, fuera) {
  const hay = (x, z) => (R.get(Math.floor(x / CELDA) + ',' + Math.floor(z / CELDA)) || [])
    .find(e => e.q !== casa && x >= e.x0 && x <= e.x1 && z >= e.z0 && z <= e.z1 && dentro(e.q.p, x, z))?.q;
  for (const t of DELANTE) {
    const qs = [0.25, 0.5, 0.75].map(r => hay(p0[0] + (p1[0] - p0[0]) * r + fuera[0] * t, p0[1] + (p1[1] - p0[1]) * r + fuera[1] * t)).filter(Boolean);
    if (qs.length >= 2) return { t, q: qs[0] };
  }
  return null;
}

const tipo = q => q.aceraClave ? 'v214' : q.altavistaCalle ? 'acera' : q.edificioReal ? 'real'
  : (q.skip || q.ownFront || q.ownRoof || q.ownFacade) ? 'mano' : 'generico';

/**
 * (Version 234) índice de las casas reales del mapa, para dar con la de cada fachada sin recorrer los 42.000 edificios
 * cada vez: eran 18.700 búsquedas, unos 16 segundos con el juego parado nada más pulsar «Conducir». Por dónde empieza
 * su fachada (casillas de 25 cm) y por su acera y su número. Guarda el puesto de cada casa en el mapa: si hay dos que
 * valen, se queda la primera, como antes.
 */
const FINO = 0.25;
function indiceCasas(map) {
  const porSitio = new Map(), porAcera = new Map();
  (map.buildings || []).forEach((q, n) => {
    if (!q.edificioReal || !Array.isArray(q.p) || q.p.length < 4) return;
    const k = Math.floor(q.p[0][0] / FINO) + ',' + Math.floor(q.p[0][1] / FINO);
    if (!porSitio.has(k)) porSitio.set(k, []);
    porSitio.get(k).push(n);
    if (!porAcera.has(q.aceraClave)) porAcera.set(q.aceraClave, new Map());
    const suya = porAcera.get(q.aceraClave);
    if (!suya.has(q.aceraCasa)) suya.set(q.aceraCasa, n);
  });
  return { porSitio, porAcera };
}

/** la primera casa real del mapa que está en su sitio (`enSuSitio`) o es la número `i` de la acera `clave` */
function casaDe(map, I, p0, enSuSitio, clave, i) {
  let n = I.porAcera.get(clave)?.get(i) ?? Infinity;
  const ci = Math.floor(p0[0] / FINO), cj = Math.floor(p0[1] / FINO);
  for (let a = ci - 1; a <= ci + 1; a++) {
    for (let b = cj - 1; b <= cj + 1; b++) {
      for (const m of I.porSitio.get(a + ',' + b) || []) if (m < n && enSuSitio(map.buildings[m])) n = m;
    }
  }
  return n === Infinity ? undefined : map.buildings[n];
}

/** busca las casas de cada acera en el mapa (las levantó el kit de aceras: su primer lado es la fachada) */
function casasDeCalle(map, calle, R, tapadas, I) {
  const out = [];
  let semilla = 1;
  for (const ac of calle.aceras) {
    // (Version 189) si la acera se retranqueó al ensanchar la calle (map.acerasMovidas), las casas están ahí
    const mov = (map.acerasMovidas || []).find(m => Math.hypot(m.a[0] - ac.a[0], m.a[1] - ac.a[1]) < 0.06 && Math.hypot(m.b[0] - ac.b[0], m.b[1] - ac.b[1]) < 0.06);
    const [a, b] = mov ? [[ac.a[0] + mov.d[0], ac.a[1] + mov.d[1]], [ac.b[0] + mov.d[0], ac.b[1] + mov.d[1]]] : [ac.a, ac.b];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    const k = L / ac.anchos.reduce((s, w) => s + w, 0);
    // (Version 214) las casas que el kit recortó (esquinas, piezas hechas a mano) llevan su acera y su número
    const clave = a.join() + '|' + b.join();
    let s = 0;
    ac.anchos.forEach((w, i) => {
      const s0 = s, s1 = s + w * k;
      s = s1;
      const desc = ac.casas[i];
      if (!desc) return;
      const p0 = [a[0] + u[0] * s0, a[1] + u[1] * s0], p1 = [a[0] + u[0] * s1, a[1] + u[1] * s1];
      const enSuSitio = q => Math.hypot(q.p[0][0] - p0[0], q.p[0][1] - p0[1]) < 0.06 && Math.hypot(q.p[1][0] - p1[0], q.p[1][1] - p1[1]) < 0.06;
      const casa = casaDe(map, I, p0, enSuSitio, clave, i);
      if (!casa || !(casa.h > 0)) return;
      const n = [casa.p[2][0] - casa.p[1][0], casa.p[2][1] - casa.p[1][1]];
      const nl = Math.hypot(n[0], n[1]) || 1;
      const fuera = [-n[0] / nl, -n[1] / nl];
      // (Version 214) una casa con otro edificio pegado delante no se ve desde la calle: no se dibuja. Solo se mira en
      // las aceras de la V214 (`ajustar`, sus casas llevan aceraClave) y en las de antes que una de esas tapa ahora
      const tapa = tapada(R, casa, casa.p[0], casa.p[1], fuera);
      if (tapa && (casa.aceraClave || tapa.q.aceraClave)) { tapadas.push({ casa: `${ac.id || calle.nombre}#${i}`, a: casa.p[0], t: tapa.t, por: tipo(tapa.q) }); return; }
      const ancho = enSuSitio(casa) ? w * k : Math.hypot(casa.p[1][0] - casa.p[0][0], casa.p[1][1] - casa.p[0][1]);
      out.push({ p0: casa.p[0], p1: casa.p[1], fuera, ancho, alto: casa.h, desc, semilla: semilla++ * 7919 });
    });
  }
  return out;
}

/** pinta las casas en uno o varios lienzos y levanta los planos */
function montarCalle(g, casas, S) {
  const grupo = new THREE.Group();
  grupo.name = 'fachadasDibujadas';
  // primero se reparte el sitio de cada casa en lienzos de 2048 de ancho y el alto justo; luego se pinta
  const sitios = [];
  let x = 0, y = 0, fila = 0, hoja = 0;
  const altos = [0];
  for (const c of casas) {
    const H = altoDibujo(c.alto);
    const w = Math.min(LIENZO, Math.ceil(c.ancho * S) + 4), h = Math.ceil(H * S) + 4;
    if (x + w > LIENZO) { x = 0; y += fila; fila = 0; }
    if (y + h > LIENZO) { hoja++; x = 0; y = 0; fila = 0; altos.push(0); }
    sitios.push({ c, H, x, y, hoja });
    x += w;
    fila = Math.max(fila, h);
    altos[hoja] = Math.max(altos[hoja], y + h);
  }
  const geoms = altos.map(alto => {
    const lienzo = document.createElement('canvas');
    lienzo.width = LIENZO;
    lienzo.height = Math.max(8, alto);
    const ctx = lienzo.getContext('2d');
    ctx.fillStyle = '#cfcac0';
    ctx.fillRect(0, 0, lienzo.width, lienzo.height);
    return { lienzo, ctx, pos: [], uv: [], idx: [], nor: [] };
  });
  for (const { c, H, x: px, y: py, hoja: k } of sitios) {
    const q = geoms[k];
    const LH = q.lienzo.height;
    // una casa más ancha que el lienzo se pinta más estrecha (se estira al ponerla)
    const Sx = Math.min(S, (LIENZO - 4) / c.ancho);
    q.ctx.save();
    q.ctx.translate(px + 2, py + 2);
    q.ctx.scale(Sx / S, 1);
    pintarCasa(q.ctx, 0, 0, S, c.ancho, c.alto, c.desc, c.semilla);
    q.ctx.restore();
    const u0 = (px + 2) / LIENZO, u1 = (px + 2 + c.ancho * Sx) / LIENZO;
    const v1 = 1 - (py + 2) / LH, v0 = 1 - (py + 2 + H * S) / LH;
    const d = c.alto > 4.5 ? PEGADO_CORNISA : PEGADO;
    const [fx, fz] = c.fuera;
    const ax = c.p0[0] + fx * d, az = c.p0[1] + fz * d, bx = c.p1[0] + fx * d, bz = c.p1[1] + fz * d;
    const base = q.pos.length / 3;
    q.pos.push(ax, 0, az, bx, 0, bz, bx, H, bz, ax, H, az);
    q.uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
    for (let i = 0; i < 4; i++) q.nor.push(fx, 0, fz);
    // que mire a la calle: el orden de los vértices según hacia dónde queda fuera
    const cruz = (bx - ax) * fz - (bz - az) * fx;
    if (cruz > 0) q.idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    else q.idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
  }
  const aniso = Math.min(8, g.renderer?.capabilities?.getMaxAnisotropy?.() || 1);
  for (const q of geoms) {
    if (!q.pos.length) continue;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(q.pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(q.nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(q.uv, 2));
    geo.setIndex(q.idx);
    const tex = new THREE.CanvasTexture(q.lienzo);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = aniso;
    const mat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0 });
    const m = new THREE.Mesh(geo, mat);
    m.receiveShadow = true;
    grupo.add(m);
  }
  g.scene.add(grupo);
  return grupo;
}

function soltar(g, grupo) {
  g.scene.remove(grupo);
  grupo.traverse(o => {
    if (!o.isMesh) return;
    o.geometry.dispose();
    o.material.map?.dispose();
    o.material.dispose();
  });
}

function montar(g) {
  // píxeles por metro y distancias: en el móvil, menos nitidez, más cerca y de una en una (memoria y tirones)
  const movil = tactil();
  const S = movil ? 26 : 44;
  const cerca = movil ? 130 : CERCA, lejos = movil ? 200 : LEJOS, porVuelta = movil ? 1 : POR_VUELTA;
  // (Version 223) las inventadas de los bloques genéricos (genericas.js): menos nitidez y algo más cerca
  const SG = movil ? 18 : 30, cercaG = movil ? 100 : 160, lejosG = movil ? 150 : 230;
  const R = rejilla(g.map), tapadas = [], I = indiceCasas(g.map);
  const calles = CALLES.map(calle => {
    const casas = casasDeCalle(g.map, calle, R, tapadas, I);
    const cx = casas.reduce((s, c) => s + (c.p0[0] + c.p1[0]) / 2, 0) / (casas.length || 1);
    const cz = casas.reduce((s, c) => s + (c.p0[1] + c.p1[1]) / 2, 0) / (casas.length || 1);
    const r = casas.reduce((m, c) => Math.max(m, Math.hypot(c.p0[0] - cx, c.p0[1] - cz)), 0);
    return { nombre: calle.nombre, casas, cx, cz, r, grupo: null };
  }).filter(c => c.casas.length);
  let genericas = [];
  try { genericas = trozosGenericos(g.map, R); } catch (e) { console.warn('Fachadas genéricas:', e); }
  const tiempos = [];   // (Version 223) [tipo, casas, ms buscando, ms pintando] de las últimas aceras montadas
  window.__fachadasDibujadas = { calles: calles.map(c => ({ nombre: c.nombre, casas: c.casas.length })), tapadas, tiempos,
    genericas: () => ({ trozos: genericas.length, preparados: genericas.filter(c => c.casas).length,
      pintados: genericas.filter(c => c.grupo).length, casas: genericas.reduce((s, c) => s + (c.casas?.length || 0), 0) }) };
  calles.push(...genericas);
  const mirar = () => {
    const p = g.camera?.position;
    if (!p) return;
    // como mucho POR_VUELTA aceras nuevas cada vez (las más cercanas primero): sin tirones al llegar a un barrio
    const pendientes = [];
    for (const c of calles) {
      const d = Math.hypot(p.x - c.cx, p.z - c.cz) - c.r;
      if (!c.grupo && d < (c.generica ? cercaG : cerca) && (!c.casas || c.casas.length)) pendientes.push([d, c]);
      else if (c.grupo && d > (c.generica ? lejosG : lejos)) {
        soltar(g, c.grupo);
        c.grupo = null;
      }
    }
    pendientes.sort((x, y) => x[0] - y[0]).slice(0, porVuelta).forEach(([, c]) => {
      try {
        const t0 = performance.now();
        if (!c.casas) c.casas = c.preparar();
        const t1 = performance.now();
        if (c.casas.length) c.grupo = montarCalle(g, c.casas, c.generica ? SG : S);
        tiempos.push([c.generica ? 'g' : 'f', c.casas.length, Math.round(t1 - t0), Math.round(performance.now() - t1)]);
        if (tiempos.length > 40) tiempos.shift();
        if (c.generica && c.grupo) c.grupo.name = 'fachadasGenericas';
      } catch (e) { console.warn('Fachadas dibujadas:', c.nombre, e); c.casas = []; }
    });
  };
  mirar();
  setInterval(mirar, 400);
}

// (Version 234) main.js espera a esto antes del primer fotograma (montajes.js)
const montado = montajePendiente();
const espera = setInterval(() => {
  const g = window.__game;
  if (!g?.scene || !g.map || !g.camera) return;
  clearInterval(espera);
  try { montar(g); } catch (e) { console.warn('Fachadas dibujadas:', e); } finally { montado(); }
}, ESPERA_JUEGO);
