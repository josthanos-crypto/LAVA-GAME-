import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { paveMesh, lightSlabs } from './suelos.js';
import { masonryTexture } from './fortBridge.js';
import { PASEO } from './paseoCostaDatos.js';

/**
 * El paseo marítimo de la costa de Arrecife, del Cabildo y la playa del Reducto hasta Playa Honda: una acera ancha de
 * losas claras pegada al mar, con su muro de piedra volcánica y remate claro por el lado del agua, farolas, bancos y
 * palmeras. Los dos bordes de cada tramo (`mar` y `tierra`) están trazados sobre la foto aérea del IGN
 * (tools/paseo_recorte.py, tools/paseo_trazados/*.final.json → tools/paseo_montar.py → paseoCostaDatos.js).
 *
 * - `tunePaseoCosta(map)`: antes de montar el mundo, planta las palmeras (`map.extraPalms`).
 * - `buildPaseoCosta(scene, colliders)`: el suelo de losas, el muro (con su colisión), las farolas y los bancos.
 */

const Y_SUELO = 0.25;       // sobre las aceras de las calles (0,24)
const MURO_H = 0.9;         // alto del muro del paseo (como el de coast.js)
const MURO_T = 0.42;
const PASO_SUELO = 2.5;     // largo de cada losa grande de malla (el terreno la dobla por sus vértices)
const PASO_FAROLA = 26;
const PASO_BANCO = 58;
const PASO_PALMA = 22;
const HUECO_MURO = 3.2;     // paso a la playa cada tantos metros de muro
const CADA_HUECO = 150;
const TIPOS_SUELO = new Set(['paseo', 'acera-costera', 'explanada']);

const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** longitud de la línea */
function largo(line) {
  let L = 0;
  for (let i = 1; i < line.length; i++) L += dist(line[i - 1], line[i]);
  return L;
}

/** punto de la línea a la distancia d desde el principio (con su dirección) */
function enDistancia(line, d) {
  let acc = 0;
  for (let i = 1; i < line.length; i++) {
    const s = dist(line[i - 1], line[i]);
    if (acc + s >= d || i === line.length - 1) {
      const t = s > 0 ? Math.min(1, Math.max(0, (d - acc) / s)) : 0;
      const ux = s > 0 ? (line[i][0] - line[i - 1][0]) / s : 1, uz = s > 0 ? (line[i][1] - line[i - 1][1]) / s : 0;
      return { x: line[i - 1][0] + (line[i][0] - line[i - 1][0]) * t, z: line[i - 1][1] + (line[i][1] - line[i - 1][1]) * t, ux, uz };
    }
    acc += s;
  }
  return null;
}

/** n+1 puntos repartidos por igual a lo largo de la línea */
function repartir(line, n) {
  const L = largo(line), out = [];
  for (let k = 0; k <= n; k++) out.push(enDistancia(line, L * k / n));
  return out;
}

/** los dos bordes de un tramo, emparejados punto a punto: [{ m, t }] con la normal hacia tierra */
function pares(tr) {
  const L = Math.max(largo(tr.mar), largo(tr.tierra));
  const n = Math.max(2, Math.ceil(L / PASO_SUELO));
  const A = repartir(tr.mar, n), B = repartir(tr.tierra, n);
  return A.map((m, i) => {
    const t = B[i];
    const w = Math.hypot(t.x - m.x, t.z - m.z) || 1;
    return { m, t, nx: (t.x - m.x) / w, nz: (t.z - m.z) / w, w };
  });
}

const valido = (tr) => tr && Array.isArray(tr.mar) && Array.isArray(tr.tierra) && tr.mar.length > 1 && tr.tierra.length > 1;

export function tunePaseoCosta(map) {
  const palmas = [];
  PASEO.tramos.forEach((tr, ti) => {
    if (!valido(tr) || !TIPOS_SUELO.has(tr.tipo) || (tr.ancho || 0) < 4.8) return;
    const ps = pares(tr);
    let acc = 0;
    for (let i = 0; i < ps.length; i++) {
      if (i) acc += Math.hypot(ps[i].m.x - ps[i - 1].m.x, ps[i].m.z - ps[i - 1].m.z);
      if (i === 0 || acc < PASO_PALMA) continue;
      acc = 0;
      const p = ps[i], k = palmas.length;
      // a 1,1 m del borde de tierra, dentro del pavimento
      const x = p.t.x - p.nx * 1.1, z = p.t.z - p.nz * 1.1;
      palmas.push([x, z, 6.4 + ((k * 7 + ti) % 5) * 0.45, (k * 1.9) % (Math.PI * 2)]);
    }
  });
  map.extraPalms = [...(map.extraPalms || []), ...palmas];
  map.paseoCosta = { palmeras: palmas.length };
}

function viga(L, h, t, x, y, z, ux, uz) {
  const g = new THREE.BoxGeometry(L, h, t);
  g.rotateY(-Math.atan2(uz, ux));
  g.translate(x, y, z);
  return g;
}

/** uv por metros del mundo para que las piedras no se estiren con el largo de cada trozo (igual que coast.js) */
function uvMundo(geos) {
  for (const g of geos) {
    const p = g.getAttribute('position'), n = g.getAttribute('normal'), uv = g.getAttribute('uv');
    for (let i = 0; i < p.count; i++) {
      const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
      const u = ay > ax && ay > az ? p.getX(i) : ax > az ? p.getZ(i) : p.getX(i);
      uv.setXY(i, u / 1.8, (ay > ax && ay > az ? p.getZ(i) : p.getY(i)) / 1.8);
    }
  }
}

function farola(out, x, z, ry) {
  const pie = new THREE.CylinderGeometry(0.1, 0.13, 0.5, 8); pie.translate(0, 0.25, 0);
  const asta = new THREE.CylinderGeometry(0.055, 0.075, 4.2, 8); asta.translate(0, 2.6, 0);
  const brazo = new THREE.BoxGeometry(0.9, 0.06, 0.06); brazo.translate(0.4, 4.7, 0);
  const caja = new THREE.BoxGeometry(0.5, 0.12, 0.26); caja.translate(0.8, 4.66, 0);
  const cuerpo = [pie, asta, brazo];
  for (const g of [...cuerpo, caja]) { g.rotateY(ry); g.translate(x, Y_SUELO, z); }
  out.poste.push(...cuerpo);
  out.luz.push(caja);
}

function banco(out, x, z, ry) {
  const asiento = new THREE.BoxGeometry(1.7, 0.07, 0.5); asiento.translate(0, 0.46, 0);
  const respaldo = new THREE.BoxGeometry(1.7, 0.4, 0.06); respaldo.translate(0, 0.78, -0.22); respaldo.rotateX(-0.12);
  const patas = [-0.7, 0.7].map(px => { const g = new THREE.BoxGeometry(0.1, 0.46, 0.5); g.translate(px, 0.23, 0); return g; });
  for (const g of [asiento, respaldo, ...patas]) { g.rotateY(ry); g.translate(x, Y_SUELO, z); }
  out.banco.push(asiento, respaldo);
  out.pata.push(...patas);
}

export function buildPaseoCosta(scene, colliders) {
  const group = new THREE.Group();
  group.name = 'paseoCosta';
  const tris = [];
  const out = { muro: [], remate: [], poste: [], luz: [], banco: [], pata: [] };
  let metrosMuro = 0, metrosSuelo = 0, huecos = 0;

  for (const tr of PASEO.tramos) {
    if (!valido(tr)) continue;
    const ps = pares(tr);
    // 1) el suelo de losas: una tira de cuadriláteros entre los dos bordes
    if (TIPOS_SUELO.has(tr.tipo)) {
      for (let i = 0; i < ps.length - 1; i++) {
        const A = [ps[i].m.x, ps[i].m.z], B = [ps[i + 1].m.x, ps[i + 1].m.z];
        const C = [ps[i + 1].t.x, ps[i + 1].t.z], D = [ps[i].t.x, ps[i].t.z];
        tris.push([A, B, C], [A, C, D]);
        metrosSuelo += dist(A, B);
      }
    }
    // 2) el muro de piedra por el borde del mar, dentro del pavimento, con un paso a la playa cada CADA_HUECO m
    if (tr.muro) {
      let acc = 0, sinHueco = 60;
      for (let i = 0; i < ps.length - 1; i++) {
        const a = ps[i], b = ps[i + 1];
        const L = Math.hypot(b.m.x - a.m.x, b.m.z - a.m.z);
        if (L < 0.2) continue;
        acc += L;
        sinHueco += L;
        if (sinHueco > CADA_HUECO) { sinHueco = -HUECO_MURO; huecos++; }
        if (sinHueco < 0) continue;
        const ux = (b.m.x - a.m.x) / L, uz = (b.m.z - a.m.z) / L;
        const o = MURO_T / 2 + 0.05;
        const cx = (a.m.x + b.m.x) / 2 + a.nx * o, cz = (a.m.z + b.m.z) / 2 + a.nz * o;
        out.muro.push(viga(L + 0.25, MURO_H + Y_SUELO, MURO_T, cx, (MURO_H + Y_SUELO) / 2, cz, ux, uz));
        out.remate.push(viga(L + 0.3, 0.09, MURO_T + 0.14, cx, Y_SUELO + MURO_H + 0.045, cz, ux, uz));
        colliders?.addSegment(a.m.x, a.m.z, b.m.x, b.m.z, 'coast');
        metrosMuro += L;
      }
    }
    // 3) farolas por el lado de tierra y bancos de cara al mar (solo donde hay pavimento ancho)
    if (TIPOS_SUELO.has(tr.tipo) && (tr.ancho || 0) >= 4.2) {
      let fa = PASO_FAROLA * 0.5, ba = PASO_BANCO * 0.5;
      for (let i = 1; i < ps.length; i++) {
        const s = Math.hypot(ps[i].m.x - ps[i - 1].m.x, ps[i].m.z - ps[i - 1].m.z);
        fa += s; ba += s;
        const p = ps[i];
        if (fa >= PASO_FAROLA) {
          fa = 0;
          // el brazo (+x) mira hacia el mar: ry gira +x hasta -normal (la normal apunta a tierra)
          farola(out, p.t.x - p.nx * 0.5, p.t.z - p.nz * 0.5, -Math.atan2(-p.nz, -p.nx));
        }
        if (ba >= PASO_BANCO) {
          ba = 0;
          banco(out, p.m.x + p.nx * (MURO_T + 0.9), p.m.z + p.nz * (MURO_T + 0.9), -Math.atan2(p.nz, p.nx) - Math.PI / 2);
        }
      }
    }
  }

  const suelo = paveMesh(tris, Y_SUELO, lightSlabs(), 0xffffff);
  if (suelo) { suelo.name = 'paseoCostaSuelo'; group.add(suelo); }

  const add = (geos, mat, sombra = true, extra = {}) => {
    if (!geos.length) return;
    const m = new THREE.Mesh(mergeGeometries(geos.map(g => (g.index ? g.toNonIndexed() : g)), false), mat);
    m.castShadow = sombra;
    m.receiveShadow = true;
    Object.assign(m, extra);
    group.add(m);
  };
  uvMundo(out.muro);
  const piedra = masonryTexture({ mortar: '#a9a399', stone: [52, 50, 47], spread: 26, seed: 29, rowH: 26 });
  add(out.muro, new THREE.MeshStandardMaterial({ map: piedra, roughness: 0.93, userData: { terrain: 'skirt' } }));
  add(out.remate, new THREE.MeshStandardMaterial({ color: 0xc9c4b8, roughness: 0.85 }));
  add(out.poste, new THREE.MeshStandardMaterial({ color: 0x3b3f42, roughness: 0.6, metalness: 0.4 }));
  add(out.luz, new THREE.MeshStandardMaterial({ color: 0xf4efe0, emissive: 0xffe6a8, emissiveIntensity: 0.25, roughness: 0.5 }), false);
  add(out.banco, new THREE.MeshStandardMaterial({ color: 0x7a5a3c, roughness: 0.85 }));
  add(out.pata, new THREE.MeshStandardMaterial({ color: 0x2f3234, roughness: 0.6, metalness: 0.4 }));
  scene.add(group);
  return { group, metrosSuelo: Math.round(metrosSuelo), metrosMuro: Math.round(metrosMuro), huecos };
}
