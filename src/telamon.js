import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex } from './interiorKit.js';
import { setTerrainMode } from './terrain.js';

/**
 * (Version 212) El TELAMÓN, el barco hundido de Las Caletas. Pedido por José Manuel el 03/12/2026: «puedes hacer el
 * barco hundido que está en la costa».
 *
 * Lo que se sabe (Wikipedia, «Temple Hall (ship)», y su ficha en español): carguero hecho en Escocia en 1953-54
 * (Temple Hall, luego Pantelis y Telamón), de 139,5 m de eslora y 17,9 m de manga; quedó varado el 31 de octubre de
 * 1981 en la bahía entre Arrecife y Costa Teguise, se partió en dos y la parte de proa acabó bajo el agua. Está en
 * 28°58′32,6″ N, 13°31′21,5″ O (aquí, x 2665 · z -1472) y se ve desde la Avenida de los Corales.
 *
 * Aquí va la mitad que asoma (la de popa): el casco oxidado, escorado y medio hundido, con lo que queda del puente,
 * la chimenea, dos pares de postes de carga y las bocas de las bodegas, y el corte abierto por delante. Está hecho de
 * memoria con esos datos, sin foto delante: la forma, el rumbo y lo que queda en pie son aproximados. Solo es para
 * verlo (no se pisa).
 */

const SITIO = [2665, -1472];
const ESLORA = 72, MANGA = 17.9, PUNTAL = 11;
const RUMBO = 0.62;      // hacia dónde mira el corte (radianes; aproximado)
const ESCORA = 0.13, ASIENTO = -0.045, CALADO = 5.0;   // escorado y con la popa algo más hundida

/** óxido: marrones con chorretones oscuros y manchas anaranjadas */
function oxido(g, w, h) {
  g.fillStyle = '#7a4226';
  g.fillRect(0, 0, w, h);
  const rnd = (() => { let s = 7; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
  for (let i = 0; i < 900; i++) {
    const x = rnd() * w, y = rnd() * h, r = 2 + rnd() * 14;
    g.fillStyle = ['rgba(168,88,40,.4)', 'rgba(60,34,24,.35)', 'rgba(196,112,48,.3)', 'rgba(34,24,20,.25)'][Math.floor(rnd() * 4)];
    g.beginPath(); g.ellipse(x, y, r, r * (0.5 + rnd()), 0, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 160; i++) {
    const x = rnd() * w, y = rnd() * h * 0.6;
    g.fillStyle = 'rgba(30,18,14,.28)';
    g.fillRect(x, y, 1 + rnd() * 3, 20 + rnd() * 90);
  }
}

/** la planta de la cubierta: popa redonda y, por delante, el corte (algo mellado) */
function planta() {
  const b = MANGA / 2, L = ESLORA, s = new THREE.Shape();
  s.moveTo(-b, L / 2);
  // el corte: de babor a estribor, a dientes
  const dientes = [[-0.55, -1.8], [-0.2, 1.2], [0.1, -2.6], [0.45, 0.8], [0.75, -1.4]];
  for (const [u, d] of dientes) s.lineTo(b * u, L / 2 + d);
  s.lineTo(b, L / 2);
  s.lineTo(b, -L / 2 + 16);
  // la popa, redonda
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI;
    s.lineTo(b * Math.cos(a), -L / 2 + 16 - 16 * Math.sin(a));
  }
  s.lineTo(-b, L / 2);
  return s;
}

export function buildTelamon(scene, map) {
  if (!map.este) return null;
  const pecio = (map.este.pecios || []).find(p => /telam/i.test(p.n || ''));
  const [x, z] = pecio ? [pecio.x, pecio.z] : SITIO;
  const piezas = [];
  const flat = (g) => { const q = g.index ? g.toNonIndexed() : g; return q; };
  const caja = (w, h, d, px, py, pz, ry = 0, rz = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rz) g.rotateZ(rz);
    if (ry) g.rotateY(ry);
    g.translate(px, py, pz);
    piezas.push(flat(g));
  };
  const tubo = (r, h, px, py, pz, rz = 0) => {
    const g = new THREE.CylinderGeometry(r, r, h, 12);
    if (rz) g.rotateZ(rz);
    g.translate(px, py, pz);
    piezas.push(flat(g));
  };
  // el casco: la planta, de la quilla (y = 0) a la cubierta (y = PUNTAL)
  const casco = new THREE.ExtrudeGeometry(planta(), { depth: PUNTAL, bevelEnabled: false });
  casco.rotateX(Math.PI / 2);        // (x, z de la planta) y hacia abajo
  casco.translate(0, PUNTAL, 0);
  piezas.push(flat(casco));
  const y0 = PUNTAL, zP = -ESLORA / 2;
  // lo que queda del puente y de los alojamientos, a popa: dos pisos y la caseta de arriba
  caja(14.5, 5.2, 13, 0, y0 + 2.6, zP + 21);
  caja(11.5, 2.8, 10, 0, y0 + 6.6, zP + 21.5);
  caja(7, 2.4, 5, 0, y0 + 9.2, zP + 23);
  // la chimenea, caída hacia un lado
  tubo(1.5, 6.5, 1.2, y0 + 10.2, zP + 17.5, 0.22);
  // la toldilla y el molinete de popa
  caja(MANGA - 3, 1.1, 9, 0, y0 + 0.55, zP + 8);
  // las bocas de las dos bodegas que quedan, con su brazola
  for (const zc of [zP + 38, zP + 56]) caja(10.5, 1.3, 11, 0, y0 + 0.65, zc);
  // dos pares de postes de carga con su travesaño
  for (const zc of [zP + 30.5, zP + 47]) {
    for (const sx of [-1, 1]) tubo(0.42, 13, sx * 4.2, y0 + 6.5, zc);
    caja(9.2, 0.5, 0.5, 0, y0 + 12.6, zc);
  }
  // una pluma caída sobre la cubierta y la amurada de los costados
  caja(0.4, 0.4, 15, 3.2, y0 + 1.9, zP + 39, 0.25, 0);
  for (const sx of [-1, 1]) caja(0.25, 1.1, ESLORA - 20, sx * (MANGA / 2 - 0.12), y0 + 0.55, 2);

  const tex = canvasTex(512, 512, oxido);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  const g = mergeGeometries(piezas.map((q) => { for (const k of Object.keys(q.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') q.deleteAttribute(k); return q; }), false);
  // la textura, por metros y no por cara: así el óxido no se estira en el casco
  const p = g.getAttribute('position'), n = g.getAttribute('normal'), uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const vertical = Math.abs(n.getY(i)) < 0.5;
    uv[i * 2] = (vertical ? (Math.abs(n.getX(i)) > 0.5 ? p.getZ(i) : p.getX(i)) : p.getX(i)) / 14;
    uv[i * 2 + 1] = (vertical ? p.getY(i) : p.getZ(i)) / 14;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  const malla = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.96, metalness: 0.1, side: THREE.DoubleSide }));
  malla.castShadow = true;
  malla.receiveShadow = true;
  const barco = new THREE.Group();
  barco.name = 'telamon';
  barco.add(malla);
  barco.rotation.set(ASIENTO, RUMBO, ESCORA, 'YXZ');
  barco.position.set(x, -CALADO, z);
  setTerrainMode(barco, 'level');
  scene.add(barco);
  return { x, z, eslora: ESLORA, deOsm: !!pecio };
}
