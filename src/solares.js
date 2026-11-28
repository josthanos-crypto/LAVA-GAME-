import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * (Version 187) Los solares vacíos, con detalle. Hasta ahora un solar (una casa de alto 0 en una acera del kit de
 * calles, `kitCalles.js`) era solo el hueco: se quitaba el bloque y quedaba el suelo pelado. El kit apunta ahora
 * cada solar en `map.solares` y aquí se les da forma, a todos los de la ciudad a la vez:
 *  - `tuneSolares(map)` (lo último de preparar el mapa): mide cuánto fondo libre tiene cada uno (hasta el primer
 *    edificio o calle), descarta los que ya son otra cosa (un aparcamiento con plazas, un hueco diminuto) y les
 *    reparte el tipo: `tapia` (cerrado con muro de bloque o blanco y portón de chapa), `murete` (muro bajo con
 *    paso), `abierto` (tierra, matos y escombro) o `coches` (explanada donde se aparca: las plazas van a
 *    `map.lotSpots` y los coches los pone parked.js).
 *  - `buildSolares(scene, colliders, map)`: el suelo de tierra (o de picón), el muro, el portón, los matos secos y
 *    los escombros. Los muros chocan. Los que caen en un aparcamiento hecho a mano (`map.firmesAparcamiento`, que
 *    apunta `buildAparcamientos`) se saltan: por eso se construye al final de todo.
 * A ojo: el tipo de cada solar NO sale de su foto (se reparte siempre igual según su sitio), ni el alto del muro,
 * ni dónde cae el portón. Para fijar uno a mano: `{ solar: 'tapia' | 'murete' | 'abierto' | 'coches' }` en el extra
 * de la casa de alto 0 (ej. `[9.5, 0, B, { fondo: 16, solar: 'coches' }]`).
 */

const Y = 0.16;             // por encima del suelo de la foto (0,10) y de las calzadas (0,14), por debajo de la acera (0,24)
const CELDA = 40;
const BLOQUE = '#a29e96', CAL = '#e9e6de';
const PORTONES = ['#5f6f5c', '#7c7f82', '#8a5b3d', '#3f4a57'];

const azar = (x, z, k) => {
  const v = Math.sin(x * 12.9898 + z * 78.233 + k * 37.719) * 43758.5453;
  return v - Math.floor(v);
};

function dentro(p, x, z) {
  let d = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [x1, z1] = p[i], [x2, z2] = p[j];
    if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) d = !d;
  }
  return d;
}

function distTramo(x, z, ax, az, bx, bz) {
  const L2 = (bx - ax) ** 2 + (bz - az) ** 2;
  const t = L2 ? Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / L2)) : 0;
  return Math.hypot(ax + t * (bx - ax) - x, az + t * (bz - az) - z);
}

/** rejillas de edificios y de calzadas, para preguntar rápido qué hay en un punto */
function rejillas(map) {
  const casas = new Map(), calles = new Map();
  const meter = (m, x0, x1, z0, z1, v) => {
    for (let gx = Math.floor(x0 / CELDA); gx <= Math.floor(x1 / CELDA); gx++) {
      for (let gz = Math.floor(z0 / CELDA); gz <= Math.floor(z1 / CELDA); gz++) {
        const k = gx + ',' + gz;
        if (!m.has(k)) m.set(k, []);
        m.get(k).push(v);
      }
    }
  };
  for (const b of map.buildings || []) {
    if (!Array.isArray(b.p) || b.skip) continue;
    const xs = b.p.map(q => q[0]), zs = b.p.map(q => q[1]);
    meter(casas, Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), b.p);
  }
  for (const r of map.roads || []) {
    if (!Array.isArray(r.p)) continue;
    const medio = (r.w || 6) / 2 + 2.3;
    for (let i = 1; i < r.p.length; i++) {
      const [ax, az] = r.p[i - 1], [bx, bz] = r.p[i];
      meter(calles, Math.min(ax, bx) - medio, Math.max(ax, bx) + medio, Math.min(az, bz) - medio, Math.max(az, bz) + medio, [ax, az, bx, bz, medio]);
    }
  }
  const k = (x, z) => Math.floor(x / CELDA) + ',' + Math.floor(z / CELDA);
  return {
    casa: (x, z) => (casas.get(k(x, z)) || []).some(p => dentro(p, x, z)),
    calle: (x, z) => (calles.get(k(x, z)) || []).some(([ax, az, bx, bz, medio]) => distTramo(x, z, ax, az, bx, bz) < medio),
  };
}

/** decide qué es cada solar (antes de montar el mapa: las plazas de los coches tienen que estar en map.lotSpots) */
export function tuneSolares(map) {
  const R = rejillas(map);
  const hechos = [];
  const cuenta = { tapia: 0, murete: 0, abierto: 0, coches: 0, descartados: 0, repetidos: 0 };
  if (!Array.isArray(map.lotSpots)) map.lotSpots = [];
  for (const s of map.solares || []) {
    let [ax, az] = s.a, [bx, bz] = s.b;
    const W = Math.hypot(bx - ax, bz - az);
    if (!(W >= 3.5)) { cuenta.descartados++; continue; }
    const u = [(bx - ax) / W, (bz - az) / W], n = s.n;
    let P = (d, t) => [ax + u[0] * d + n[0] * t, az + u[1] * d + n[1] * t];
    // (Version 189) la calle de delante se ha ensanchado y el frente del solar cae en su acera: se empieza más adentro
    let entra = 0;
    while (entra < 3 && [0.12, 0.5, 0.88].some(f => { const [x, z] = P(W * f, entra + 0.6); return R.calle(x, z); })) entra += 0.3;
    if (entra > 0 && entra < 3) {
      ax += n[0] * entra; az += n[1] * entra; bx += n[0] * entra; bz += n[1] * entra;
      s.fondo -= entra;
      s.a = [ax, az]; s.b = [bx, bz];
    }
    // fondo libre: hasta el primer edificio o la primera calle
    let fondo = 0;
    for (let t = 0.6; t <= s.fondo + 0.01; t += 0.6) {
      if ([0.12, 0.5, 0.88].some(f => { const [x, z] = P(W * f, t); return R.casa(x, z) || R.calle(x, z); })) break;
      fondo = t;
    }
    // ya es un aparcamiento con plazas: no se toca
    const yaPlazas = map.lotSpots.some(([x, z]) => {
      const d = (x - ax) * u[0] + (z - az) * u[1], t = (x - ax) * n[0] + (z - az) * n[1];
      return d > -1 && d < W + 1 && t > -1 && t < s.fondo + 1;
    });
    if (fondo < 2.4 || yaPlazas) { cuenta.descartados++; continue; }
    // dos calles pueden haber apuntado el mismo solar (cada una desde su acera): se queda el primero. Si no, los dos
    // suelos se cruzan y sale uno a rombos sobre el otro
    const pisa = hechos.some(o => [0.2, 0.5, 0.8].some(fd => [0.2, 0.5, 0.8].some(ft => {
      const [x, z] = P(W * fd, fondo * ft);
      const d = (x - o.a[0]) * o.u[0] + (z - o.a[1]) * o.u[1], t = (x - o.a[0]) * o.n[0] + (z - o.a[1]) * o.n[1];
      return d > 0 && d < o.W && t > 0 && t < o.fondo;
    })));
    if (pisa) { cuenta.repetidos++; continue; }
    const [cx, cz] = P(W / 2, fondo / 2);
    const r = azar(cx, cz, 1);
    let tipo = s.tipo;
    if (!tipo) tipo = (W >= 8.5 && fondo >= 7 && r < 0.2) ? 'coches' : r < 0.62 ? 'tapia' : r < 0.8 ? 'murete' : 'abierto';
    if (tipo === 'coches' && (W < 5 || fondo < 6.2)) tipo = 'abierto';
    const solar = { a: s.a, b: s.b, u, n, W, fondo, tipo, cx, cz };
    if (tipo === 'coches') {
      const plazas = Math.min(4, Math.floor((W - 1.6) / 2.8));
      const d0 = (W - plazas * 2.8) / 2 + 1.4;
      const rumbo = Math.atan2(n[0], n[1]);
      solar.coches = [];
      for (let i = 0; i < plazas; i++) {
        if (azar(cx, cz, 20 + i) < 0.22) continue;       // alguna libre
        const [x, z] = P(d0 + i * 2.8, 3.4);
        const spot = [+x.toFixed(2), +z.toFixed(2), +(rumbo + (azar(cx, cz, 30 + i) < 0.3 ? Math.PI : 0)).toFixed(3)];
        solar.coches.push(spot);
        map.lotSpots.push(spot);
      }
    }
    cuenta[tipo]++;
    hechos.push(solar);
  }
  map.solaresHechos = hechos;
  map.solaresCuenta = cuenta;
}

function lienzo(lado, pintar) {
  const c = document.createElement('canvas');
  c.width = c.height = lado;
  pintar(c.getContext('2d'), lado);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** tierra con piedrecillas (clara: jable y tierra; oscura: picón) */
function texturaSuelo(base, motas) {
  return lienzo(128, (g, L) => {
    g.fillStyle = base;
    g.fillRect(0, 0, L, L);
    let s = 11;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 900; i++) {
      g.fillStyle = motas[Math.floor(rnd() * motas.length)];
      const t = 1 + rnd() * 2.4;
      g.fillRect(rnd() * L, rnd() * L, t, t);
    }
  });
}

/** bloque de hormigón visto: hiladas de 20 cm, bloques de 40 cm a matajunta (la tesela mide 0,8 m) */
function texturaBloque() {
  return lienzo(64, (g, L) => {
    g.fillStyle = BLOQUE;
    g.fillRect(0, 0, L, L);
    let s = 5;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 260; i++) {
      g.fillStyle = rnd() < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.08)';
      g.fillRect(rnd() * L, rnd() * L, 2 + rnd() * 3, 1 + rnd() * 2);
    }
    g.fillStyle = '#7f7b74';
    for (let f = 0; f < 4; f++) {
      g.fillRect(0, f * 16, L, 1.4);
      for (let c = 0; c < 2; c++) g.fillRect((c * 32 + (f % 2) * 16) % L, f * 16, 1.4, 16);
    }
  });
}

/** una caja a lo largo de la línea a→u: del metro d0 al d1, metida t hacia dentro, de la altura y0 a la y1 */
function caja(s, d0, d1, t, y0, y1, grueso, porMetro = 0) {
  const largo = d1 - d0;
  const g = new THREE.BoxGeometry(largo, y1 - y0, grueso);
  if (porMetro) {
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * largo * porMetro, uv.getY(i) * (y1 - y0) * porMetro);
  }
  g.rotateY(-Math.atan2(s.u[1], s.u[0]));
  const c = (d0 + d1) / 2;
  g.translate(s.a[0] + s.u[0] * c + s.n[0] * t, (y0 + y1) / 2, s.a[1] + s.u[1] * c + s.n[1] * t);
  return g;
}

/** el suelo del solar, en celdas de 1,25 m como mucho: en las calles en cuesta, con celdas grandes el suelo de
 *  debajo asomaba a trozos */
function suelo(s) {
  const nd = Math.max(1, Math.ceil(s.W / 1.25)), nt = Math.max(1, Math.ceil(s.fondo / 1.25));
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nt; j++) {
    for (let i = 0; i <= nd; i++) {
      const d = s.W * i / nd, t = s.fondo * j / nt;
      const x = s.a[0] + s.u[0] * d + s.n[0] * t, z = s.a[1] + s.u[1] * d + s.n[1] * t;
      pos.push(x, Y, z);
      uv.push(x / 5, z / 5);
    }
  }
  // que la cara mire hacia arriba, venga el marco como venga
  const arriba = s.u[1] * s.n[0] - s.u[0] * s.n[1] > 0;
  for (let j = 0; j < nt; j++) {
    for (let i = 0; i < nd; i++) {
      const p = j * (nd + 1) + i, q = p + 1, r = p + nd + 1, t = r + 1;
      if (arriba) idx.push(p, q, r, q, t, r);
      else idx.push(p, r, q, q, r, t);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  g.setIndex(idx);
  return g;
}

export function buildSolares(scene, colliders, map) {
  const lista = map.solaresHechos || [];
  const grupo = new THREE.Group();
  grupo.name = 'solares';
  const partes = { tierra: [], picon: [], bloque: [], cal: [], matoA: [], matoB: [], escombro: [], porton: PORTONES.map(() => []) };
  const mato = new THREE.IcosahedronGeometry(1, 0);
  const choca = (s, d0, d1) => colliders?.addSegment?.(s.a[0] + s.u[0] * d0, s.a[1] + s.u[1] * d0, s.a[0] + s.u[0] * d1, s.a[1] + s.u[1] * d1);
  // los aparcamientos hechos a mano (aparcamientosTenderete.js y los que usan su buildAparcamientos): no se pisan
  const enFirme = (x, z) => (map.firmesAparcamiento || []).some(f => {
    const dx = x - f.centro[0], dz = z - f.centro[1];
    return Math.abs(dx * f.eje[0] + dz * f.eje[1]) < f.largo + 2 && Math.abs(dz * f.eje[0] - dx * f.eje[1]) < f.ancho + 2;
  });
  // y las calzadas como han quedado al final (alguna calle se ensancha o se mueve después de preparar el mapa: la
  // Calle Tenderete pasa de 8 a 18 m): el solar que ha quedado dentro de una calzada o de su acera, fuera
  const R = rejillas(map);
  const enCalle = s => [0.12, 0.5, 0.88].some(fd => [0.6, s.fondo / 2].some(ft => R.calle(s.a[0] + s.u[0] * s.W * fd + s.n[0] * ft, s.a[1] + s.u[1] * s.W * fd + s.n[1] * ft)));
  let pisados = 0, enCalzada = 0;
  for (const s of lista) {
    if (enCalle(s)) {
      enCalzada++;
      continue;
    }
    if ([[0.5, 0.5], [0.2, 0.2], [0.8, 0.2], [0.2, 0.8], [0.8, 0.8]].some(([fd, ft]) => enFirme(s.a[0] + s.u[0] * s.W * fd + s.n[0] * s.fondo * ft, s.a[1] + s.u[1] * s.W * fd + s.n[1] * s.fondo * ft))) {
      pisados++;
      continue;
    }
    const A = k => azar(s.cx, s.cz, k);
    (A(2) < 0.18 ? partes.picon : partes.tierra).push(suelo(s));
    if (s.tipo === 'tapia') {
      const blanco = A(3) < 0.4, alto = 2 + A(4) * 0.5;
      const muro = blanco ? partes.cal : partes.bloque;
      // el portón de chapa, si cabe
      const conPorton = s.W >= 6, ancho = 2.6, pd = conPorton ? s.W * (0.3 + 0.4 * A(5)) : 0;
      const tramos = conPorton ? [[0, pd - ancho / 2], [pd + ancho / 2, s.W]] : [[0, s.W]];
      for (const [d0, d1] of tramos) if (d1 - d0 > 0.2) muro.push(caja(s, d0, d1, 0.12, 0, alto, 0.2, blanco ? 0 : 1.25));
      if (conPorton) partes.porton[Math.floor(A(6) * PORTONES.length)].push(caja(s, pd - ancho / 2, pd + ancho / 2, 0.12, 0.06, alto - 0.12, 0.06));
      choca(s, 0, s.W);
    } else if (s.tipo === 'murete') {
      const blanco = A(3) < 0.5, alto = 0.6 + A(4) * 0.3;
      const muro = blanco ? partes.cal : partes.bloque;
      const paso = 2.4, pd = s.W * (0.25 + 0.5 * A(5));
      for (const [d0, d1] of s.W >= 5.5 ? [[0, pd - paso / 2], [pd + paso / 2, s.W]] : [[0, s.W]]) {
        if (d1 - d0 < 0.3) continue;
        muro.push(caja(s, d0, d1, 0.12, 0, alto, 0.2, blanco ? 0 : 1.25));
        choca(s, d0, d1);
      }
    }
    // matos secos y escombro, fuera de donde aparcan los coches
    const t0 = s.tipo === 'coches' ? Math.min(6.4, s.fondo - 0.6) : 0.7;
    const matos = Math.max(3, Math.min(14, Math.round(s.W * (s.fondo - t0) / 13)));
    for (let i = 0; i < matos; i++) {
      const d = 0.5 + A(40 + i) * (s.W - 1), t = t0 + A(60 + i) * Math.max(0.1, s.fondo - t0 - 0.5);
      const r = 0.3 + A(80 + i) * 0.45;
      const g = mato.clone();
      g.scale(r, r * (0.55 + A(100 + i) * 0.4), r);
      g.rotateY(A(120 + i) * 6.28);
      g.translate(s.a[0] + s.u[0] * d + s.n[0] * t, Y + r * 0.35, s.a[1] + s.u[1] * d + s.n[1] * t);
      (A(140 + i) < 0.55 ? partes.matoA : partes.matoB).push(g);
    }
    const cascotes = 2 + Math.floor(A(7) * 4);
    for (let i = 0; i < cascotes; i++) {
      const d = 0.6 + A(160 + i) * (s.W - 1.2), t = Math.max(t0, s.fondo * 0.45) + A(180 + i) * Math.max(0.1, s.fondo * 0.5 - 0.6);
      const g = new THREE.BoxGeometry(0.3 + A(200 + i) * 0.5, 0.15 + A(220 + i) * 0.25, 0.25 + A(240 + i) * 0.4);
      g.rotateY(A(260 + i) * 3.14);
      g.translate(s.a[0] + s.u[0] * d + s.n[0] * t, Y + 0.1, s.a[1] + s.u[1] * d + s.n[1] * t);
      partes.escombro.push(g);
    }
  }
  const poner = (geos, material, sombra = true) => {
    if (!geos.length) return;
    const limpias = geos.map(g => (g.index ? g.toNonIndexed() : g));
    const malla = new THREE.Mesh(mergeGeometries(limpias), material);
    malla.castShadow = sombra;
    malla.receiveShadow = true;
    grupo.add(malla);
    for (const g of geos) g.dispose();
  };
  const tierra = texturaSuelo('#b29c7c', ['#c4b091', '#9c8767', '#8a7a62', '#cbbba0']);
  const picon = texturaSuelo('#4d4845', ['#3b3735', '#5d5753', '#2f2c2b', '#6a625c']);
  poner(partes.tierra, new THREE.MeshStandardMaterial({ map: tierra, roughness: 1 }), false);
  poner(partes.picon, new THREE.MeshStandardMaterial({ map: picon, roughness: 1 }), false);
  poner(partes.bloque, new THREE.MeshStandardMaterial({ map: texturaBloque(), roughness: 0.95 }));
  poner(partes.cal, new THREE.MeshStandardMaterial({ color: CAL, roughness: 0.92 }));
  poner(partes.matoA, new THREE.MeshStandardMaterial({ color: '#8c8a52', roughness: 1, flatShading: true }));
  poner(partes.matoB, new THREE.MeshStandardMaterial({ color: '#6c7741', roughness: 1, flatShading: true }));
  poner(partes.escombro, new THREE.MeshStandardMaterial({ color: '#aaa69d', roughness: 1 }));
  partes.porton.forEach((geos, i) => poner(geos, new THREE.MeshStandardMaterial({ color: PORTONES[i], roughness: 0.6, metalness: 0.3 })));
  mato.dispose();
  grupo.userData.cuenta = { solares: lista.length - pisados - enCalzada, enAparcamiento: pisados, enCalzada, aparcamientosVistos: (map.firmesAparcamiento || []).length, ...(map.solaresCuenta || {}) };
  scene.add(grupo);
  return grupo;
}
