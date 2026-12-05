import * as THREE from 'three';
import { flatPoly } from './world.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * (Version 209) Lo que más se ve de Puerto del Carmen desde la calle y desde arriba, además de sus casas: las
 * piscinas de los apartamentos y hoteles (más de mil) y los aparcamientos. Con la planta de OpenStreetMap
 * (public/map/puerto-del-carmen.json, `piscinas` y `aparcamientos`): cada una es su polígono pintado en el suelo,
 * todas juntas en una sola malla por tipo (no pesan). Las piscinas llevan su borde claro alrededor.
 */

const sinColor = (g) => { g?.deleteAttribute('color'); g?.deleteAttribute('uv'); return g; };

/** el polígono agrandado `d` metros desde su centro (para el borde de la piscina) */
function agrandar(p, d) {
  let cx = 0, cz = 0;
  for (const q of p) { cx += q[0]; cz += q[1]; }
  cx /= p.length; cz /= p.length;
  return p.map(([x, z]) => {
    const l = Math.hypot(x - cx, z - cz) || 1;
    return [x + (x - cx) / l * d, z + (z - cz) / l * d];
  });
}

function malla(geoms, nombre, opciones) {
  const gs = geoms.filter(Boolean);
  if (!gs.length) return null;
  const m = new THREE.Mesh(mergeGeometries(gs, false), new THREE.MeshStandardMaterial(opciones));
  m.name = nombre;
  m.receiveShadow = true;
  return m;
}

export function buildDetallePuertoDelCarmen(scene, map, o = map.oeste, nombre = 'detallePuertoDelCarmen') {
  // (Version 212: vale también para el este, con `map.este` y su nombre)
  if (!o) return null;
  const grupo = new THREE.Group();
  grupo.name = nombre;
  const piscinas = o.piscinas || [], aparcamientos = o.aparcamientos || [];
  const bordes = malla(piscinas.map(p => sinColor(flatPoly(agrandar(p, 0.9), 0.1, 0xffffff))), 'piscinasBorde', { color: 0xe6e1d6, roughness: 0.9, metalness: 0 });
  const agua = malla(piscinas.map(p => sinColor(flatPoly(p, 0.13, 0xffffff))), 'piscinasAgua', { color: 0x38b6dc, roughness: 0.18, metalness: 0.05 });
  const firme = malla(aparcamientos.map(p => sinColor(flatPoly(p, 0.06, 0xffffff))), 'aparcamientosOeste', { color: 0x4d4d4b, roughness: 0.95, metalness: 0 });
  for (const m of [firme, bordes, agua]) if (m) grupo.add(m);
  scene.add(grupo);
  return grupo;
}
