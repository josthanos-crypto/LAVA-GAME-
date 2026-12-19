import * as THREE from 'three';
import { flatPoly } from './world.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * (Version 209) El aeropuerto de Lanzarote (César Manrique, ACE) en su sitio de verdad: la pista 03/21 (2.400 m, de
 * Playa Honda a Matagorda), las calles de rodaje y las plataformas, con la planta de OpenStreetMap
 * (public/map/puerto-del-carmen.json, `aeropuerto`). Sustituye al de aeropuerto.js, que era un dibujo aproximado
 * («tal como se ve desde la ciudad») y caía encima de las carreteras de verdad. Las terminales son edificios del mapa.
 * Es solo suelo pintado: se puede pisar y conducir por él, y sigue el relieve como las calles.
 */

/** una tira de `w` metros a lo largo de una línea, a la altura y */
function tira(p, w, y) {
  const pos = [], h = w / 2;
  const lado = [];
  for (let i = 0; i < p.length; i++) {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)];
    let dx = b[0] - a[0], dz = b[1] - a[1];
    const l = Math.hypot(dx, dz) || 1;
    dx /= l; dz /= l;
    lado.push([[p[i][0] - dz * h, p[i][1] + dx * h], [p[i][0] + dz * h, p[i][1] - dx * h]]);
  }
  for (let i = 0; i < p.length - 1; i++) {
    const [l0, r0] = lado[i], [l1, r1] = lado[i + 1];
    pos.push(l0[0], y, l0[1], l1[0], y, l1[1], r0[0], y, r0[1], r0[0], y, r0[1], l1[0], y, l1[1], r1[0], y, r1[1]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

/** trozos de `largo` m cada `paso` m a lo largo de una línea (las rayas discontinuas) */
function trozos(p, largo, paso, desde = 0) {
  const out = [];
  let s = -desde;
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], L = Math.hypot(bx - ax, bz - az);
    if (L < 0.01) continue;
    const ux = (bx - ax) / L, uz = (bz - az) / L;
    let d = (paso - (s % paso + paso) % paso) % paso;
    for (; d < L; d += paso) {
      const e = Math.min(L, d + largo);
      out.push([[ax + ux * d, az + uz * d], [ax + ux * e, az + uz * e]]);
    }
    s += L;
  }
  return out;
}

const malla = (geoms, color, nombre, extra = {}) => {
  const gs = geoms.filter(Boolean);
  if (!gs.length) return null;
  const m = new THREE.Mesh(mergeGeometries(gs, false), new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0, ...extra }));
  m.name = nombre;
  m.receiveShadow = true;
  return m;
};

export function buildAeropuertoReal(scene, map) {
  const a = map.oeste?.aeropuerto;
  if (!a) return null;
  const group = new THREE.Group();
  group.name = 'aeropuerto';
  const sinColor = (g) => { g?.deleteAttribute('color'); g?.deleteAttribute('uv'); return g; };
  // las plataformas (hormigón claro), debajo de todo
  const plat = malla(a.plataformas.map(p => sinColor(flatPoly(p, 0.05, 0x9a9892))), 0x9a9892, 'aeropuertoPlataformas');
  // las calles de rodaje y la pista (asfalto)
  const delante = (n) => ({ polygonOffset: true, polygonOffsetFactor: -n, polygonOffsetUnits: -n });
  const rod = malla(a.rodaduras.map(r => tira(r.p, r.w, 0.07)), 0x55554f, 'aeropuertoRodaduras', delante(1));
  const pista = malla(a.pistas.map(r => tira(r.p, r.w, 0.09)), 0x3e3e3c, 'aeropuertoPista', delante(2));
  // la pintura: blanca en la pista (bordes y eje a trazos de 30 m), amarilla en el eje de las calles de rodaje
  const blanca = [], amarilla = [];
  for (const r of a.pistas) {
    for (const lado of [-1, 1]) {
      const borde = r.p.map((q, i) => {
        const p0 = r.p[Math.max(0, i - 1)], p1 = r.p[Math.min(r.p.length - 1, i + 1)];
        const l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1;
        return [q[0] - (p1[1] - p0[1]) / l * lado * (r.w / 2 - 1.5), q[1] + (p1[0] - p0[0]) / l * lado * (r.w / 2 - 1.5)];
      });
      blanca.push(tira(borde, 0.9, 0.11));
    }
    for (const t of trozos(r.p, 30, 50)) blanca.push(tira(t, 0.9, 0.11));
  }
  for (const r of a.rodaduras) amarilla.push(tira(r.p, 0.3, 0.1));
  const rayas = malla(blanca, 0xe9e7df, 'aeropuertoRayas', delante(3));
  const eje = malla(amarilla, 0xd9b530, 'aeropuertoEjes', delante(3));
  for (const m of [plat, rod, pista, rayas, eje]) if (m) group.add(m);
  scene.add(group);
  return { group };
}
