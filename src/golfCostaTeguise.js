import * as THREE from 'three';
import { canvasTex } from './interiorKit.js';
import { CALLES, GREENS, SALIDAS } from './golfCostaTeguiseDatos.js';

/**
 * (Version 216) El campo de golf de Costa Teguise («Golf Costa Teguise» en OpenStreetMap, way 1103404084; su contorno
 * va en `map.este.golf`), en la ladera de encima de la urbanización.
 *
 * En la foto aérea (PNOA del IGN) no es un prado entero: son calles de césped que serpentean entre lava y picón
 * negros. Por eso el suelo de dentro del contorno se deja como está (con el color de la foto) y encima van solo las
 * 23 calles, los 3 greens y las 37 salidas que trae OpenStreetMap (golfCostaTeguiseDatos.js, de
 * tools/costa_teguise_golf.py), con una bandera en cada green. OpenStreetMap no trae búnkeres ni los otros 15 greens:
 * no se inventan. Tampoco se plantan árboles (así no cae ninguno encima de una carretera).
 *
 * Esas piezas ya venían en el mapa como pistas de deporte y salían como planchas lisas: tuneGolfCostaTeguise las aparta.
 *
 * El césped va pegado al relieve en trozos de 6 m; para que el suelo de debajo no se quede por encima ni muy por
 * debajo, las losas de suelo que pisa van finas (tuneGolfCostaTeguise las apunta en map.sueloCostaTeguise.finas).
 */

const LOSA = 400;     // la de costaTeguiseSuelo.js
const PASO = 6;       // lado de la rejilla del césped, m
const Y = -0.2;       // el suelo del este va a -0,35: el césped queda un poco por encima

/**
 * antes de levantar la ciudad (después de tuneSueloCostaTeguise): las losas de suelo de debajo, finas. Además, esas
 * mismas 63 piezas vienen en el mapa como pistas de deporte (leisure = pitch, sport = golf) y parks.js las pintaba como
 * una pista lisa verde azulada, por encima del suelo: pasan a ser de tipo 'golf' (siguen saliendo en el minimapa y
 * nadie más las dibuja).
 */
export function tuneGolfCostaTeguise(map) {
  const finas = map.sueloCostaTeguise?.finas;
  if (!finas || !map.este) return 0;
  for (const a of map.areas || []) if (a.este && a.k === 'pitch' && /golf/i.test(a.sport || '')) a.k = 'golf';
  let n = 0;
  for (const p of [...CALLES, ...GREENS, ...SALIDAS]) {
    const xs = p.map(q => q[0]), zs = p.map(q => q[1]);
    for (let i = Math.floor(Math.min(...xs) / LOSA); i <= Math.floor(Math.max(...xs) / LOSA); i++) {
      for (let j = Math.floor(Math.min(...zs) / LOSA); j <= Math.floor(Math.max(...zs) / LOSA); j++) {
        const k = i + ',' + j;
        if (!finas.has(k)) { finas.add(k); n++; }
      }
    }
  }
  return n;
}

/** recorta un polígono con un semiplano (Sutherland-Hodgman): se queda con lo que cumple dentro(q) */
function recorta(p, dentro, corte) {
  const s = [];
  for (let i = 0; i < p.length; i++) {
    const a = p[i], b = p[(i + 1) % p.length], da = dentro(a), db = dentro(b);
    if (da) s.push(a);
    if (da !== db) s.push(corte(a, b));
  }
  return s;
}

/** un polígono en trozos de PASO metros, todos con sus vértices en la rejilla o en el borde (sin rendijas) */
function trocea(p, pos) {
  const xs = p.map(q => q[0]), zs = p.map(q => q[1]);
  const i0 = Math.floor(Math.min(...xs) / PASO), i1 = Math.floor(Math.max(...xs) / PASO);
  const j0 = Math.floor(Math.min(...zs) / PASO), j1 = Math.floor(Math.max(...zs) / PASO);
  const enX = (x) => (a, b) => { const t = (x - a[0]) / (b[0] - a[0]); return [x, a[1] + (b[1] - a[1]) * t]; };
  const enZ = (z) => (a, b) => { const t = (z - a[1]) / (b[1] - a[1]); return [a[0] + (b[0] - a[0]) * t, z]; };
  for (let i = i0; i <= i1; i++) {
    const xa = i * PASO, xb = xa + PASO;
    let col = recorta(p, q => q[0] >= xa, enX(xa));
    if (col.length < 3) continue;
    col = recorta(col, q => q[0] <= xb, enX(xb));
    if (col.length < 3) continue;
    for (let j = j0; j <= j1; j++) {
      const za = j * PASO, zb = za + PASO;
      let c = recorta(col, q => q[1] >= za, enZ(za));
      if (c.length < 3) continue;
      c = recorta(c, q => q[1] <= zb, enZ(zb));
      if (c.length < 3) continue;
      const v = c.map(q => new THREE.Vector2(q[0], q[1]));
      for (const [a, b, d] of THREE.ShapeUtils.triangulateShape(v, [])) {
        // siempre mirando hacia arriba
        const cruz = (c[b][0] - c[a][0]) * (c[d][1] - c[a][1]) - (c[b][1] - c[a][1]) * (c[d][0] - c[a][0]);
        if (Math.abs(cruz) < 1e-5) continue;
        const [t1, t2] = cruz > 0 ? [d, b] : [b, d];
        pos.push(c[a][0], Y, c[a][1], c[t1][0], Y, c[t1][1], c[t2][0], Y, c[t2][1]);
      }
    }
  }
}

function malla(polis, material, dy = 0) {
  const pos = [];
  for (const p of polis) trocea(p, pos);
  if (!pos.length) return null;
  const g = new THREE.BufferGeometry(), a = new Float32Array(pos), n = a.length / 3;
  const uv = new Float32Array(n * 2), nor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    a[i * 3 + 1] += dy;
    uv[i * 2] = a[i * 3] / 16; uv[i * 2 + 1] = a[i * 3 + 2] / 16;
    nor[i * 3 + 1] = 1;
  }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  const m = new THREE.Mesh(g, material);
  m.receiveShadow = true;
  return m;
}

/** césped segado a franjas */
function cesped(base, claro) {
  return (g, w, h) => {
    g.fillStyle = base;
    g.fillRect(0, 0, w, h);
    g.fillStyle = claro;
    for (let i = 0; i < 4; i++) g.fillRect(i * w / 4, 0, w / 8, h);
    let s = 91;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 1500; i++) {
      g.fillStyle = r() < 0.5 ? 'rgba(20,50,16,.12)' : 'rgba(190,220,120,.08)';
      g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3);
    }
  };
}

export function buildGolfCostaTeguise(scene, map) {
  if (!map.este) return null;
  const grupo = new THREE.Group();
  grupo.name = 'golfCostaTeguise';
  const mat = (base, claro) => {
    const t = canvasTex(128, 128, cesped(base, claro));
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    // sin brillo (Lambert): a ras de suelo, el material de siempre refleja el cielo y el césped se veía gris azulado
    return new THREE.MeshLambertMaterial({ map: t, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  };
  const partes = [
    malla(CALLES, mat('#4a6f34', '#52783a')),
    malla(SALIDAS, mat('#557c3a', '#5c8540'), 0.03),
    malla(GREENS, mat('#6d9a48', '#76a44f'), 0.05),
  ];
  let triangulos = 0;
  for (const m of partes) if (m) { grupo.add(m); triangulos += m.geometry.getAttribute('position').count / 3; }

  // la bandera de cada green, en su centro: el palo, el trapo rojo y el hoyo
  const palos = [], trapos = [], hoyos = [];
  for (const p of GREENS) {
    const x = p.reduce((s, q) => s + q[0], 0) / p.length, z = p.reduce((s, q) => s + q[1], 0) / p.length;
    const palo = new THREE.CylinderGeometry(0.02, 0.02, 2.2, 6);
    palo.translate(x, 1.1, z);
    palos.push(palo);
    const trapo = new THREE.BufferGeometry();
    trapo.setAttribute('position', new THREE.Float32BufferAttribute([x, 2.2, z, x, 1.78, z, x + 0.6, 1.99, z], 3));
    trapo.computeVertexNormals();
    trapos.push(trapo);
    const hoyo = new THREE.CircleGeometry(0.11, 10);
    hoyo.rotateX(-Math.PI / 2);
    hoyo.translate(x, Y + 0.09, z);
    hoyos.push(hoyo);
  }
  const junta = (lista, material) => {
    const pos = [];
    for (const g of lista) { const q = g.index ? g.toNonIndexed() : g; for (const v of q.getAttribute('position').array) pos.push(v); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, material);
    m.castShadow = true;
    grupo.add(m);
  };
  if (palos.length) {
    junta(palos, new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.6 }));
    junta(trapos, new THREE.MeshStandardMaterial({ color: 0xd2202a, roughness: 0.8, side: THREE.DoubleSide }));
    junta(hoyos, new THREE.MeshStandardMaterial({ color: 0x0c0c0c, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  }
  scene.add(grupo);
  return { calles: CALLES.length, greens: GREENS.length, salidas: SALIDAS.length, triangulos };
}
