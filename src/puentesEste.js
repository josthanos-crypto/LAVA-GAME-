import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * (Version 216) Los puentes pequeños de Las Caletas y Costa Teguise: sus pretiles.
 *
 * OpenStreetMap marca 7 puentes en el este (`map.este.puentes`). Mirado uno a uno con los datos bajados
 * (../data/este_osm/calles.json y paseos.json):
 *  - Seis salvan un barranco, un camino de tierra o el carril bici (Avenida Islas Canarias, Avenida Los Corales, Calle
 *    Ruta del Norte, Calle de la Laguna, Calle Travesía del Hurón y uno sin nombre al norte). Lo que pasa por debajo
 *    no está en el juego (los paseos y el carril bici no se han metido), así que la calle sigue a ras del suelo, que
 *    ahí ya hace una vaguada de 1 a 2 m, y lo que se pone es el PRETIL de hormigón a cada lado, a lo largo del puente,
 *    con sus pilastras en las puntas. Chocan: no se cae uno al barranco. La forma del pretil no sale de ninguna foto:
 *    es un murete liso de 95 cm.
 *  - El séptimo es la Avenida Las Palmeras (LZ-18) por encima de la Avenida El Jablillo: dos carreteras a distinto
 *    nivel. Aquí siguen cruzándose a ras y NO lleva pretil (taparía la calle de abajo). Para hacerlo de verdad hace
 *    falta un cruce como los de la circunvalación (trinchera.js): ver el LEEME del barrio.
 */

const ALTO = 0.95, GRUESO = 0.3;
const ACERA = 2.2;   // la acera que pinta world.js a cada lado

function enPoligono(p, x, z) {
  let dentro = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, zi] = p[i], [xj, zj] = p[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) dentro = !dentro;
  }
  return dentro;
}

function distSeg(x, z, a, b) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / L));
  return Math.hypot(a[0] + dx * t - x, a[1] + dz * t - z);
}

/** la calle del mapa que lleva el puente y, si la hay, otra calle con coches que lo cruza por el medio */
function calles(map, b) {
  const a = b.p[0], c = b.p.at(-1), m = [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2];
  const L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, u = [(c[0] - a[0]) / L, (c[1] - a[1]) / L];
  let suya = null, cruza = null;
  for (const r of map.roads) {
    if (!r.este || r.ped || r.p.length < 2) continue;
    for (let i = 0; i + 1 < r.p.length; i++) {
      const p = r.p[i], q = r.p[i + 1];
      if (distSeg(m[0], m[1], p, q) > 6) continue;
      const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, cos = Math.abs(((q[0] - p[0]) * u[0] + (q[1] - p[1]) * u[1]) / l);
      if (cos > 0.87) suya = suya || r; else if (cos < 0.8) cruza = cruza || r;
    }
  }
  return { suya, cruza, m };
}

export function buildPuentesEste(scene, map, colliders) {
  const lista = map.este?.puentes || [];
  if (!lista.length) return null;
  const muros = [], hechos = [], sinHacer = [];
  // (Version 247) las casas, por cuadros de 100 m de su primer punto: cada puente miraba las 42.000
  const REJA = 100, reja = new Map();
  for (const c of map.buildings) {
    if (!(c.p?.length > 2) || c.skip) continue;
    const k = Math.floor(c.p[0][0] / REJA) + ',' + Math.floor(c.p[0][1] / REJA);
    if (!reja.has(k)) reja.set(k, []);
    reja.get(k).push(c);
  }
  const casasCerca = (x, z, r) => {
    const out = [];
    for (let i = Math.floor((x - r) / REJA); i <= Math.floor((x + r) / REJA); i++) {
      for (let j = Math.floor((z - r) / REJA); j <= Math.floor((z + r) / REJA); j++) {
        for (const c of reja.get(i + ',' + j) || []) if (Math.hypot(c.p[0][0] - x, c.p[0][1] - z) < r) out.push(c);
      }
    }
    return out;
  };
  for (const b of lista) {
    if (b.tipo !== 'puente' || b.p.length < 2) continue;
    const { suya, cruza, m } = calles(map, b);
    if (cruza) { sinHacer.push({ nombre: b.name || b.hw, cruza: cruza.name || '', x: m[0], z: m[1] }); continue; }
    const fuera = b.w / 2 + (suya && suya.sinAcera ? 0.45 : ACERA + 0.15);
    // las casas de al lado: donde el pretil caería dentro de una (el mapa trae alguna pegada al puente), no se pone
    const casas = casasCerca(m[0], m[1], 90);
    const enCasa = (x, z) => casas.some(c => enPoligono(c.p, x, z));
    for (const lado of [-1, 1]) {
      // la línea del pretil: el eje del puente corrido a su lado
      const linea = b.p.map((q, i) => {
        const p0 = b.p[Math.max(0, i - 1)], p1 = b.p[Math.min(b.p.length - 1, i + 1)], l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) || 1;
        return [q[0] - (p1[1] - p0[1]) / l * fuera * lado, q[1] + (p1[0] - p0[0]) / l * fuera * lado];
      });
      for (let i = 0; i + 1 < linea.length; i++) {
        const [ax, az] = linea[i], [bx, bz] = linea[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 2));
        const rot = Math.atan2(bx - ax, bz - az);
        for (let k = 0; k < n; k++) {
          const x0 = ax + (bx - ax) * k / n, z0 = az + (bz - az) * k / n, x1 = ax + (bx - ax) * (k + 1) / n, z1 = az + (bz - az) * (k + 1) / n;
          if (enCasa(x0, z0) || enCasa(x1, z1) || enCasa((x0 + x1) / 2, (z0 + z1) / 2)) continue;
          const g = new THREE.BoxGeometry(GRUESO, ALTO + 0.4, L / n + 0.02);
          g.rotateY(rot);
          g.translate((x0 + x1) / 2, (ALTO - 0.4) / 2, (z0 + z1) / 2);
          muros.push(g);
          colliders?.addSegment?.(x0, z0, x1, z1);
        }
      }
      // las pilastras de las puntas
      for (const [x, z] of [linea[0], linea.at(-1)]) {
        if (enCasa(x, z)) continue;
        const g = new THREE.BoxGeometry(0.5, ALTO + 0.65, 0.5);
        g.translate(x, (ALTO + 0.25 - 0.4) / 2, z);
        muros.push(g);
      }
    }
    hechos.push({ nombre: b.name || b.hw, x: m[0], z: m[1], largo: Math.round(Math.hypot(b.p.at(-1)[0] - b.p[0][0], b.p.at(-1)[1] - b.p[0][1])) });
  }
  if (muros.length) {
    const malla = new THREE.Mesh(mergeGeometries(muros, false), new THREE.MeshStandardMaterial({ color: 0xcfcbc1, roughness: 0.9 }));
    malla.name = 'puentesEste';
    malla.castShadow = malla.receiveShadow = true;
    scene.add(malla);
  }
  return { hechos, sinHacer };
}
