import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { setTerrainMode } from './terrain.js';

/**
 * (Version 212) Los muelles, diques y espigones de la costa de Las Caletas y Costa Teguise, con la planta que tienen
 * en OpenStreetMap (man_made = pier, breakwater o groyne; van en `muelles` de public/map/costa-teguise.json).
 * Los que vienen como una línea se levantan con su anchura de costumbre; los que vienen como un recinto cerrado, con
 * su planta entera. Se quedan al nivel del mar (no siguen el relieve). Son solo para verlos: todavía no se pisan.
 */

const ANCHO = { pier: 5, breakwater: 9, groyne: 7 };
const ALTO = { pier: 1.5, breakwater: 2.2, groyne: 1.4 };
const FONDO = 1.6;   // lo que se mete bajo el agua

function tramo(a, b, w, h) {
  const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz);
  if (L < 0.2) return null;
  const g = new THREE.BoxGeometry(w, h + FONDO, L);
  g.rotateY(Math.atan2(dx, dz));
  g.translate((a[0] + b[0]) / 2, (h - FONDO) / 2, (a[1] + b[1]) / 2);
  return g.toNonIndexed();
}

function nudo(q, w, h) {
  const g = new THREE.CylinderGeometry(w / 2, w / 2, h + FONDO, 14);
  g.translate(q[0], (h - FONDO) / 2, q[1]);
  return g.toNonIndexed();
}

function recinto(p, h) {
  const s = new THREE.Shape();
  p.forEach(([x, z], i) => (i ? s.lineTo(x, z) : s.moveTo(x, z)));
  let g;
  try { g = new THREE.ExtrudeGeometry(s, { depth: h + FONDO, bevelEnabled: false }); } catch { return null; }
  // la planta está en (x, z del mapa): se tumba y se sube hasta su altura
  g.rotateX(Math.PI / 2);
  g.translate(0, h, 0);
  return g.toNonIndexed();
}

export function buildMuellesEste(scene, map) {
  const lista = map.este?.muelles || [];
  if (!lista.length) return null;
  const piezas = { hormigon: [], piedra: [] };
  for (const m of lista) {
    const w = ANCHO[m.k] || 6, h = ALTO[m.k] || 1.5, a = m.k === 'pier' ? piezas.hormigon : piezas.piedra;
    if (m.cerrado && m.p.length >= 4) {
      const g = recinto(m.p, h);
      if (g) a.push(g);
      continue;
    }
    for (let i = 0; i + 1 < m.p.length; i++) {
      const g = tramo(m.p[i], m.p[i + 1], w, h);
      if (g) a.push(g);
    }
    for (const q of m.p) a.push(nudo(q, w, h));
  }
  const grupo = new THREE.Group();
  grupo.name = 'muellesEste';
  const limpia = (g) => { for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k); return g; };
  const mats = {
    hormigon: new THREE.MeshStandardMaterial({ color: 0xb9b4a8, roughness: 0.9, side: THREE.DoubleSide }),
    piedra: new THREE.MeshStandardMaterial({ color: 0x5a5651, roughness: 1, side: THREE.DoubleSide }),
  };
  for (const k of ['hormigon', 'piedra']) {
    if (!piezas[k].length) continue;
    const m = new THREE.Mesh(mergeGeometries(piezas[k].map(limpia), false), mats[k]);
    m.castShadow = true;
    m.receiveShadow = true;
    grupo.add(m);
  }
  setTerrainMode(grupo, 'level');
  scene.add(grupo);
  return grupo;
}
