import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Kit } from './interiorKit.js';

/**
 * (Version 202) El Parque Islas Canarias, entre el Gran Hotel y el casino, como está ahora. José Manuel (30-11-2026):
 * «es una mierda ... viene como con jardineras y tal, luego tiene una placita en el centro con un círculo, con un
 * dibujo». En el juego solo se veían los caminos y la foto aérea borrosa debajo.
 *
 * Como en las fotos de internet (Flickr 2024, Alamy) y en la ortofoto del IGN (PNOA):
 *  - las jardineras: cuadros y rectángulos levantados con murete de piedra clara, rellenos de picón negro y con
 *    arbustos, buganvillas y alguna palmera (las palmeras las planta el mundo: map.extraPalms);
 *  - la plaza del este, de losa gris clara con el borde redondeado hacia el casino, y en medio el óvalo del mosaico de
 *    azulejo roto (trencadís) verde, azul y amarillo;
 *  - las farolas altas con la cabeza curvada y los bancos alrededor de la plaza.
 * La zona de juegos de colores ya venía del mapa (OpenStreetMap) y no se toca. Medidas de la ortofoto (± 1 m).
 */

const PIEDRA = 0xddd8cc, PICON = 0x2b2724;
// [x0, z0, x1, z1] de cada jardinera (el norte es -z)
const JARDINERAS = [
  [-385.3, 530.1, -366.8, 544.6], [-361.1, 527.1, -347.0, 542.4], [-340.4, 522.7, -311.9, 546.8],
  [-306.6, 520.5, -288.6, 541.5], [-287.7, 517.0, -248.1, 529.3], [-245.1, 514.8, -224.0, 527.0],
  [-282.0, 533.6, -255.0, 549.0], [-276.7, 555.6, -255.0, 567.9], [-390.1, 550.3, -363.3, 570.9],
  [-358.9, 548.1, -344.8, 567.9], [-338.2, 551.2, -317.1, 569.6], [-394.5, 574.0, -375.0, 587.1],
  [-373.0, 574.0, -360.2, 587.1], [-354.9, 572.2, -343.5, 582.8], [-375.6, 595.9, -358.0, 614.8],
  [-351.4, 595.9, -341.8, 612.6],
];
// la plaza del este y el óvalo del mosaico
const PLAZA = { x0: -252.5, z0: 528, x1: -211, z1: 575 };
const OVALO = { x: -238.2, z: 550.1, rx: 8.6, rz: 14.3 };

/** azulejo roto: trozos verdes, azul marino y amarillos con la llaga blanca */
function trencadis() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#d6d1c4';
  g.fillRect(0, 0, 512, 512);
  let s = 23;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const COL = ['#2f8a3c', '#3c9a46', '#1d2f86', '#233a9a', '#2f8a3c', '#1d2f86', '#f0c419', '#5aa84a'];
  for (let y = 0; y < 512; y += 22) {
    for (let x = 0; x < 512; x += 22) {
      g.fillStyle = COL[Math.floor(r() * (r() < 0.12 ? COL.length : COL.length - 2))];
      const cx = x + 11 + (r() - 0.5) * 6, cy = y + 11 + (r() - 0.5) * 6;
      g.beginPath();
      const n = 4 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + r() * 0.6, d = 11 + r() * 5;
        const px = cx + Math.cos(a) * d, py = cy + Math.sin(a) * d;
        if (i) g.lineTo(px, py); else g.moveTo(px, py);
      }
      g.closePath();
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function losaGris() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#b9b6ae';
  g.fillRect(0, 0, 256, 256);
  let s = 7;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let y = 0; y < 256; y += 32) {
    for (let x = ((y / 32) % 2) * 32; x < 256 + 64; x += 64) {
      const v = (r() - 0.5) * 16;
      g.fillStyle = `rgb(${206 + v},${203 + v},${196 + v})`;
      g.fillRect(x - 64 + 1, y + 1, 62, 30);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** el borde de la plaza: recta por el oeste y redondeada hacia el este (hacia el casino) */
function bordePlaza() {
  const { x0, z0, x1, z1 } = PLAZA, zm = (z0 + z1) / 2, r = (z1 - z0) / 2, xc = x1 - r * 0.6;
  const pts = [[x0, z0], [xc, z0]];
  for (let i = 1; i < 16; i++) {
    const a = -Math.PI / 2 + (i / 16) * Math.PI;
    pts.push([xc + Math.cos(a) * (x1 - xc), zm + Math.sin(a) * r]);
  }
  pts.push([xc, z1], [x0, z1]);
  return pts;
}

/** suelo plano (polígono en planta) a la altura y, con la textura repetida cada `cada` metros */
function suelo(pts, y, mat, cada) {
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), 24);
  g.rotateX(-Math.PI / 2);
  g.translate(0, y, 0);
  const uv = g.getAttribute('uv'), pos = g.getAttribute('position');
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / cada, pos.getZ(i) / cada);
  const m = new THREE.Mesh(g, mat);
  m.receiveShadow = true;
  return m;
}

export function tuneParqueIslasCanarias(map) {
  // una palmera en cada jardinera grande (como en las fotos), de alturas distintas
  const palmas = [];
  JARDINERAS.forEach(([x0, z0, x1, z1], i) => {
    if ((x1 - x0) * (z1 - z0) < 250) return;
    palmas.push([(x0 + x1) / 2 + ((i % 3) - 1) * 2, (z0 + z1) / 2, 6.5 + (i % 4) * 1.2]);
  });
  map.extraPalms = [...(map.extraPalms || []), ...palmas];
  map.parqueIslasCanarias = { jardineras: JARDINERAS.length, palmeras: palmas.length };
}

export function buildParqueIslasCanarias(scene, colliders, { touch = false } = {}) {
  const k = new Kit();
  let s = 5;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  // las jardineras: murete de piedra clara, picón negro dentro y las plantas
  for (const [x0, z0, x1, z1] of JARDINERAS) {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, w = x1 - x0, d = z1 - z0;
    k.box(cx, 0, z0 + 0.15, w, 0.5, 0.3, PIEDRA, { list: k.shell });
    k.box(cx, 0, z1 - 0.15, w, 0.5, 0.3, PIEDRA, { list: k.shell });
    k.box(x0 + 0.15, 0, cz, 0.3, 0.5, d - 0.6, PIEDRA, { list: k.shell });
    k.box(x1 - 0.15, 0, cz, 0.3, 0.5, d - 0.6, PIEDRA, { list: k.shell });
    k.box(cx, 0, cz, w - 0.6, 0.42, d - 0.6, PICON, { list: k.shell });
    const n = touch ? 3 : Math.min(10, Math.max(3, Math.round((w * d) / 45)));
    for (let i = 0; i < n; i++) {
      const x = x0 + 1.2 + r() * (w - 2.4), z = z0 + 1.2 + r() * (d - 2.4), q = r();
      if (q < 0.3) k.ball(x, 0.95, z, 0.9 + r() * 0.4, 0xb0207a, { sy: 0.8 });          // buganvilla
      else if (q < 0.55) k.ball(x, 0.75, z, 0.6 + r() * 0.3, 0x7a9a3a, { sy: 0.7 });   // tabaiba
      else k.ball(x, 0.85, z, 0.7 + r() * 0.5, 0x3f6e34, { sy: 0.75 });               // arbusto
    }
    k.block(cx, cz, w, d);
  }
  // farolas altas con la cabeza curvada, alrededor de la plaza
  const farola = (x, z, ang) => {
    k.cyl(x, 0, z, 0.08, 0.13, 7.5, 0x9aa0a4, { seg: 8 });
    const ux = Math.cos(ang), uz = Math.sin(ang);
    k.box(x + ux * 0.6, 7.45, z + uz * 0.6, 1.3, 0.12, 0.16, 0x9aa0a4, { ry: -ang });
    k.box(x + ux * 1.15, 7.2, z + uz * 1.15, 0.45, 0.14, 0.3, 0xfff3d0, { ry: -ang, list: k.glow });
  };
  const { x: ox, z: oz, rx, rz } = OVALO;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.3;
    farola(ox + Math.cos(a) * (rx + 3.5), oz + Math.sin(a) * (rz + 3.5), a + Math.PI);
  }
  // bancos alrededor del óvalo
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const x = ox + Math.cos(a) * (rx + 2), z = oz + Math.sin(a) * (rz + 2);
    const ry = -Math.atan2(Math.cos(a) * rz, -Math.sin(a) * rx);
    k.box(x, 0.2, z, 1.8, 0.08, 0.5, 0x8a6a48, { ry });
    k.box(x, 0, z, 1.6, 0.2, 0.35, PIEDRA, { ry });
  }

  const { group, segs } = k.build('parqueIslasCanarias');
  // la plaza de losa clara y el óvalo del mosaico, encima de la foto aérea
  const losa = new THREE.MeshStandardMaterial({ map: losaGris(), roughness: 0.85, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  group.add(suelo(bordePlaza(), 0.17, losa, 4));
  const ov = [];
  for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; ov.push([ox + Math.cos(a) * rx, oz + Math.sin(a) * rz]); }
  const mosaico = new THREE.MeshStandardMaterial({ map: trencadis(), roughness: 0.25, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  group.add(suelo(ov, 0.19, mosaico, 9));
  // el borde del óvalo, de piedra blanca
  const anillo = [];
  for (let i = 0; i < 48; i++) {
    const a0 = (i / 48) * Math.PI * 2, a1 = ((i + 1) / 48) * Math.PI * 2;
    const ax = ox + Math.cos(a0) * (rx + 0.2), az = oz + Math.sin(a0) * (rz + 0.2);
    const bx = ox + Math.cos(a1) * (rx + 0.2), bz = oz + Math.sin(a1) * (rz + 0.2);
    const L = Math.hypot(bx - ax, bz - az);
    const b = new THREE.BoxGeometry(L + 0.05, 0.1, 0.4);
    b.rotateY(-Math.atan2(bz - az, bx - ax));
    b.translate((ax + bx) / 2, 0.2, (az + bz) / 2);
    anillo.push(b);
  }
  const borde = new THREE.Mesh(mergeGeometries(anillo, false), new THREE.MeshStandardMaterial({ color: 0xf1eee6, roughness: 0.6 }));
  borde.receiveShadow = true;
  group.add(borde);

  scene.add(group);
  for (const sg of segs) colliders.addSegment(...sg);
  return group;
}

