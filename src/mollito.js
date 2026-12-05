import * as THREE from 'three';
import { HULLS, boatGeometry } from './charco.js';

/**
 * (Version 202) El mollito: el muelle pequeño de enfrente de la Delegación del Gobierno, pegado a la Biblioteca
 * Universitaria, entre el casino y la Biblioteca. José Manuel (30-11-2026): «hay como un pequeño muelle que los niños se
 * tiran allí ... van allá a bañarse la gente. Hay barquitos allí».
 *
 * Forma y sitio sacados de la ortofoto del IGN (PNOA): una explanada de adoquín oscuro que sale del paseo hacia el mar,
 * con su borde de piedra, la escalerilla para subir del agua en la punta y las barquitas fondeadas en la bahía de
 * delante del casino.
 */

const SEA = 0.15;
const TOP = 0.32;          // a ras del paseo
const HONDO = -1.6;        // hasta donde bajan los muros por debajo del agua
// las cuatro esquinas: arriba (paseo) de oeste a este y la punta en el mar de este a oeste
const MUELLE = [[-133.4, 600.5], [-121.4, 600], [-116, 625.4], [-124.9, 627.4]];
// barquitas fondeadas (como en la ortofoto): x, z, rumbo
const BARCAS = [
  [-150, 618, 0.4], [-141, 632, 2.1], [-128, 641, 1.2], [-112, 636, 2.8], [-99, 646, 0.2], [-160, 640, 1.7],
  [-176, 628, 3.6], [-187, 646, 0.9], [-147, 656, 2.5], [-118, 660, 4.1], [-92, 628, 5.2], [-170, 664, 0.6],
];

function adoquin() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#3a3836';
  g.fillRect(0, 0, 256, 256);
  let s = 41;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < 256; y += 21) {
    for (let x = -((y / 21) % 2) * 12; x < 256; x += 24) {
      const v = (r() - 0.5) * 26;
      g.fillStyle = `rgb(${82 + v},${79 + v},${76 + v})`;
      g.fillRect(x + 1.5, y + 1.5, 21 + r() * 2, 18 + r() * 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** caja de la a a la b (planta), de y0 a y1, con grueso e */
function muro(a, b, y0, y1, e, mat) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const m = new THREE.Mesh(new THREE.BoxGeometry(L, y1 - y0, e), mat);
  m.position.set((a[0] + b[0]) / 2, (y0 + y1) / 2, (a[1] + b[1]) / 2);
  m.rotation.y = -Math.atan2(b[1] - a[1], b[0] - a[0]);
  m.castShadow = m.receiveShadow = true;
  return m;
}

export function buildMollito(scene, colliders, { touch = false } = {}) {
  const group = new THREE.Group();
  group.name = 'mollito';
  // todo al nivel del mar (no sube con el terreno): el muelle a ras del paseo y las barcas en el agua
  const nivel = (m) => { m.userData.terrain = 'level'; return m; };
  const tex = adoquin();
  tex.repeat.set(0.35, 0.35);
  const suelo = nivel(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.95 }));
  const piedra = nivel(new THREE.MeshStandardMaterial({ color: 0x6d6862, roughness: 0.9 }));
  const borde = nivel(new THREE.MeshStandardMaterial({ color: 0xbdb7ab, roughness: 0.8 }));
  const acero = nivel(new THREE.MeshStandardMaterial({ color: 0xc9ccd0, metalness: 0.7, roughness: 0.35 }));

  // la explanada: un polígono plano con la textura por metros
  const shape = new THREE.Shape(MUELLE.map(([x, z]) => new THREE.Vector2(x, -z)));
  const g = new THREE.ShapeGeometry(shape);
  g.rotateX(-Math.PI / 2);
  g.translate(0, TOP, 0);
  const uv = g.getAttribute('uv'), pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / 3, pos.getZ(i) / 3);
  const losa = new THREE.Mesh(g, suelo);
  losa.receiveShadow = true;
  group.add(losa);
  // los muros de los tres lados del mar (bajan bajo el agua) y el bordillo de piedra clara por encima
  for (let i = 1; i < 4; i++) {
    const a = MUELLE[i], b = MUELLE[(i + 1) % 4];
    group.add(muro(a, b, HONDO, TOP - 0.01, 0.5, piedra));
    const bord = muro(a, b, TOP - 0.02, TOP + 0.12, 0.45, borde);
    group.add(bord);
  }
  // la escalerilla de la punta, para subir del agua
  {
    const [c, d] = [MUELLE[2], MUELLE[3]];
    const mx = (c[0] + d[0]) / 2, mz = (c[1] + d[1]) / 2;
    const ux = (c[0] - d[0]), uz = (c[1] - d[1]), L = Math.hypot(ux, uz);
    const nx = uz / L, nz = -ux / L;   // hacia el mar
    for (const s of [-0.28, 0.28]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.3, 6), acero);
      rail.position.set(mx + (ux / L) * s + nx * 0.3, TOP - 0.55, mz + (uz / L) * s + nz * 0.3);
      group.add(rail);
      const asa = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 5, 10, Math.PI), acero);
      asa.position.set(mx + (ux / L) * s + nx * 0.15, TOP + 0.6, mz + (uz / L) * s + nz * 0.15);
      asa.rotation.y = Math.atan2(nx, nz) + Math.PI / 2;
      group.add(asa);
    }
    for (let y = TOP - 1.5; y < TOP; y += 0.3) {
      const pel = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.03, 0.05), acero);
      pel.position.set(mx + nx * 0.3, y, mz + nz * 0.3);
      pel.rotation.y = -Math.atan2(uz, ux);
      group.add(pel);
    }
  }

  // las barquitas fondeadas: mismas barcas que el Charco, balanceándose
  const lista = touch ? BARCAS.slice(0, 6) : BARCAS;
  const mat = nivel(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, side: THREE.DoubleSide }));
  const barcas = lista.map(([x, z, ry], i) => {
    const m = new THREE.Mesh(boatGeometry(HULLS[i % HULLS.length]), mat);
    m.position.set(x, SEA - 0.02, z);
    m.rotation.y = ry;
    m.scale.setScalar(1.15);
    m.castShadow = !touch;
    m.userData.fase = i * 1.7;
    group.add(m);
    return m;
  });
  // se mecen solas: cada barca se mueve justo antes de dibujarse (si no se ve, no gasta)
  for (const b of barcas) {
    b.onBeforeRender = () => {
      const t = performance.now() / 1000;
      b.position.y = SEA - 0.02 + Math.sin(t * 1.1 + b.userData.fase) * 0.035;
      b.rotation.z = Math.sin(t * 0.9 + b.userData.fase) * 0.03;
      b.updateMatrixWorld();
    };
  }
  scene.add(group);
  return group;
}
