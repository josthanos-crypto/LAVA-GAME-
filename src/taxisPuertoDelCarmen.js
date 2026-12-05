import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex } from './interiorKit.js';

/**
 * (Version 211) Las paradas de taxi de Puerto del Carmen, en el sitio que tienen en OpenStreetMap (amenity=taxi; las
 * baja tools/puerto_del_carmen_bajar.py y van en `taxis` de public/map/puerto-del-carmen.json). Pedido por José Manuel
 * el 03/12/2026: «las guaguas de Puerto del Carmen... taxis también».
 *
 * Cada parada va en la calle con coches más cercana, pegada al bordillo de su lado: `PLAZAS` plazas en fila pintadas
 * de amarillo, con un taxi de Tías en cada una (los pone parked.js: `map.taxiSpots`), y el poste con la placa azul
 * de TAXI en la acera. Los nombres y el número de plazas no vienen en el mapa: son tres plazas en todas.
 */

const PLAZAS = 3, PASO = 5.6, ANCHO = 2.1, LARGO = 5.0;
const AMARILLO = 0xe0b020;

/**
 * antes de levantar la ciudad: dónde va cada parada y sus plazas (para parked.js).
 * (Version 216) Sirve también para otros pueblos (taxisCostaTeguise.js): `puntos` son las paradas, `calle` dice qué
 * calles valen, `tipo` es el modelo de taxi de sus plazas (sin él, el de Tías) y `clave` dónde se guardan en el mapa.
 */
export function tuneTaxisPuertoDelCarmen(map, { puntos = map.oeste?.taxis || [], calle = (r) => r.pdc, tipo = null, clave = 'paradasTaxi' } = {}) {
  const paradas = [], spots = [];
  for (const [x, z] of puntos) {
    let best = null, bd = 30;
    for (const r of map.roads) {
      if (!calle(r) || r.ped || r.rb || r.autovia || r.p.length < 2) continue;
      for (let i = 0; i + 1 < r.p.length; i++) {
        const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz);
        if (L < 0.5) continue;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (L * L)));
        const qx = ax + dx * t, qz = az + dz * t, d = Math.hypot(x - qx, z - qz);
        if (d < bd) { bd = d; best = { r, qx, qz, ux: dx / L, uz: dz / L }; }
      }
    }
    if (!best) continue;   // fuera de las calles de esta tanda (la de Tías pueblo)
    const { r, qx, qz, ux, uz } = best;
    // el lado de la calle donde está la parada: la derecha de quien va de a a b es (−uz, ux)
    const side = (x - qx) * -uz + (z - qz) * ux >= 0 ? 1 : -1;
    const off = r.w / 2 - 1.05;
    // miran en el sentido de su lado; en calle de un solo sentido, en el de la marcha
    const sentido = r.ow ? Math.sign(r.ow) : r.ow1 ? 1 : side;
    const heading = Math.atan2(ux * sentido, uz * sentido);
    const cx = qx - uz * off * side, cz = qz + ux * off * side;
    for (let k = 0; k < PLAZAS; k++) {
      const s = (k - (PLAZAS - 1) / 2) * PASO;
      spots.push([+(cx + ux * s).toFixed(2), +(cz + uz * s).toFixed(2), heading, ...(tipo ? [tipo] : [])]);
    }
    paradas.push({ x: cx, z: cz, ux, uz, side, heading, w: r.w, calle: r.name || '' });
  }
  map.taxiSpots = [...(map.taxiSpots || []), ...spots];
  map[clave] = paradas;
  return paradas.length;
}

function placa(g, w, h) {
  g.fillStyle = '#1f4f9a'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#ffffff'; g.lineWidth = w * 0.04; g.strokeRect(w * 0.05, h * 0.05, w * 0.9, h * 0.9);
  g.fillStyle = '#ffffff';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `800 ${Math.round(h * 0.4)}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;
  g.fillText('TAXI', w / 2, h * 0.54);
}

/** las plazas pintadas y el poste de cada parada */
export function buildTaxisPuertoDelCarmen(scene, map, { clave = 'paradasTaxi', nombre = 'paradas de taxi de Puerto del Carmen' } = {}) {
  const paradas = map[clave] || [];
  if (!paradas.length) return null;
  const rayas = [], postes = [], placas = [];
  for (const p of paradas) {
    const rot = Math.atan2(p.ux, p.uz);
    const caja = (list, w, h, d, s, o, y) => {
      const g = new THREE.BoxGeometry(w, h, d);
      g.rotateY(rot);
      g.translate(p.x + p.ux * s - p.uz * o * p.side, y, p.z + p.uz * s + p.ux * o * p.side);
      list.push(g);
    };
    // la raya de fuera (hacia el centro de la calle) y las de separación entre plazas
    const total = PLAZAS * PASO;
    caja(rayas, 0.1, 0.012, total, 0, -ANCHO / 2, 0.15);
    for (let k = 0; k <= PLAZAS; k++) caja(rayas, ANCHO, 0.012, 0.1, (k - PLAZAS / 2) * PASO, 0, 0.15);
    // el poste en la acera, al principio de la fila, y su placa (se lee desde los dos sentidos)
    const s0 = -total / 2 + 0.4, o0 = 1.05 + 0.7;
    caja(postes, 0.07, 2.7, 0.07, s0, o0, 1.6);
    for (const cara of [1, -1]) {
      const g = new THREE.PlaneGeometry(0.6, 0.6);
      g.rotateY(rot + (cara > 0 ? 0 : Math.PI));
      g.translate(p.x + p.ux * (s0 + cara * 0.045) - p.uz * o0 * p.side, 2.62, p.z + p.uz * (s0 + cara * 0.045) + p.ux * o0 * p.side);
      placas.push(g);
    }
  }
  const grupo = new THREE.Group();
  grupo.name = nombre;
  const m1 = new THREE.Mesh(mergeGeometries(rayas, false), new THREE.MeshStandardMaterial({ color: AMARILLO, roughness: 0.85 }));
  m1.receiveShadow = true;
  const m2 = new THREE.Mesh(mergeGeometries(postes, false), new THREE.MeshStandardMaterial({ color: 0x8a8e92, roughness: 0.5, metalness: 0.5 }));
  m2.castShadow = true;
  const m3 = new THREE.Mesh(mergeGeometries(placas, false), new THREE.MeshStandardMaterial({ map: canvasTex(128, 128, placa), roughness: 0.5 }));
  grupo.add(m1, m2, m3);
  scene.add(grupo);
  return { paradas: paradas.length, plazas: paradas.length * PLAZAS };
}
