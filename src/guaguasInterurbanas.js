import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { canvasTex } from './interiorKit.js';

/**
 * (Version 211) Las guaguas interurbanas de Lanzarote, las que pasan por Puerto del Carmen (las azules de guaguas.js
 * son las municipales de Arrecife y no salen de la ciudad). Pedido por José Manuel el 03/12/2026.
 *
 * Lo que se sabe de verdad (foto de La Voz de Lanzarote de mayo de 2026, «Nuevas guaguas de Intercity Bus», de frente):
 * blancas, con el frente negro alrededor del parabrisas, el letrero de luces blancas arriba («INTERCITYBUS LANZAROTE»)
 * y, debajo del parabrisas, el rótulo «INTERCITY BUS» (INTERCITY en verde, BUS en azul) con «LANZAROTE» en gris.
 * Son de 13 m; aquí van de 12 para que doblen las esquinas del pueblo. Los costados y la trasera no se ven en la
 * foto: van blancos con la franja de ventanas oscura y el mismo rótulo. Ni la marca ni la matrícula son las de verdad.
 * traffic.js las pone en las calles de Puerto del Carmen (r.pdc) en lugar de las azules.
 */

export const GUAGUA_INTER_LEN = 12;
const L = GUAGUA_INTER_LEN, W = 2.55, H = 3.2, ZF = L / 2, ZR = -L / 2;
const AXF = 3.3, AXR = -3.0, WR = 0.5, Y0 = 0.3, YB = 1.0, ARCH = 0.62;
const WIN0 = 1.36, WIN1 = 2.72, DOORS = [[4.1, 5.2], [-0.5, 0.8]];
const VERDE = '#2f9e44', AZUL = '#1f6fb5', GRIS = '#7d8288';

/** «INTERCITY BUS» en sus dos colores y «LANZAROTE» debajo, centrado en el lienzo */
function rotulo(g, w, h, fondo) {
  if (fondo) { g.fillStyle = fondo; g.fillRect(0, 0, w, h); } else g.clearRect(0, 0, w, h);
  const f = Math.round(h * 0.5);
  g.font = `800 ${f}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  const a = g.measureText('INTERCITY').width, b = g.measureText('BUS').width, x0 = (w - a - b - f * 0.12) / 2;
  g.fillStyle = VERDE; g.fillText('INTERCITY', x0, h * 0.36);
  g.font = `italic 800 ${f}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;
  g.fillStyle = AZUL; g.fillText('BUS', x0 + a + f * 0.12, h * 0.36);
  g.font = `600 ${Math.round(h * 0.2)}px "Barlow", Arial, sans-serif`;
  g.fillStyle = GRIS;
  g.textAlign = 'center';
  g.fillText('L A N Z A R O T E', w / 2, h * 0.8);
}

/** la franja de ventanas de los costados: cristal oscuro con sus montantes */
function ventanas(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#20262d'); sky.addColorStop(0.5, '#0d1014'); sky.addColorStop(1, '#090b0e');
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.05)';
  for (let x = -h; x < w; x += w / 6) { g.beginPath(); g.moveTo(x, h); g.lineTo(x + h * 0.6, 0); g.lineTo(x + h * 0.9, 0); g.lineTo(x + h * 0.3, h); g.fill(); }
  g.fillStyle = '#050607';
  for (let i = 0; i <= 8; i++) g.fillRect(i * (w / 8) - 4, 0, 8, h);
}

/** el letrero de arriba: luces blancas sobre negro, como en la foto */
function destino(g, w, h) {
  g.fillStyle = '#07080a';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#f4f6f8';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = `700 ${Math.round(h * 0.46)}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;
  g.fillText('INTERCITYBUS', w / 2, h * 0.3);
  g.font = `600 ${Math.round(h * 0.36)}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`;
  g.fillText('LANZAROTE', w / 2, h * 0.74);
}

/** el parabrisas: cristal con el reflejo del cielo, para que el frente negro no sea una tabla */
function parabrisas(g, w, h) {
  const sky = g.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, '#5d6f80'); sky.addColorStop(0.45, '#2b3540'); sky.addColorStop(1, '#12161b');
  g.fillStyle = sky;
  g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.10)';
  g.beginPath(); g.moveTo(w * 0.1, h); g.lineTo(w * 0.38, 0); g.lineTo(w * 0.52, 0); g.lineTo(w * 0.24, h); g.fill();
  g.beginPath(); g.moveTo(w * 0.62, h); g.lineTo(w * 0.8, 0); g.lineTo(w * 0.86, 0); g.lineTo(w * 0.68, h); g.fill();
  // la junta del medio y los dos limpiaparabrisas
  g.strokeStyle = '#07080a'; g.lineWidth = w * 0.006;
  g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
  g.lineWidth = w * 0.008;
  g.beginPath(); g.moveTo(w * 0.3, h * 0.98); g.lineTo(w * 0.47, h * 0.72); g.moveTo(w * 0.7, h * 0.98); g.lineTo(w * 0.53, h * 0.72); g.stroke();
}

function puerta(g, w, h) {
  g.fillStyle = '#0c0f13';
  g.fillRect(0, 0, w, h);
  g.strokeStyle = '#4b5158';
  g.lineWidth = w * 0.05;
  g.strokeRect(w * 0.03, h * 0.01, w * 0.94, h * 0.98);
  g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
}

/** matrícula inventada */
function matricula(g, w, h) {
  g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#1f4fb5'; g.fillRect(0, 0, w * 0.09, h);
  g.fillStyle = '#111';
  g.font = `700 ${Math.round(h * 0.72)}px "Barlow", Arial, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('2026 LZT', w * 0.55, h * 0.55);
}

// piezas y materiales: se hacen una vez y las comparten todas
let PARTS = null;
function parts() {
  if (PARTS) return PARTS;
  const geo = { paint: [], dark: [], tire: [], rim: [] };
  const flat = (g) => (g.index ? g.toNonIndexed() : g);
  const box = (list, x, y, z, w, h, d) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y + h / 2, z); list.push(flat(g)); };
  const round = (list, x, y, z, w, h, d, r) => { const g = new RoundedBoxGeometry(w, h, d, 2, r); g.translate(x, y + h / 2, z); list.push(flat(g)); };
  // carrocería: la parte de arriba entera y, por debajo, los faldones entre las ruedas
  round(geo.paint, 0, YB, 0, W, H - YB, L, 0.14);
  for (const [z0, z1] of [[AXF + ARCH, ZF], [AXR + ARCH, AXF - ARCH], [ZR, AXR - ARCH]]) round(geo.paint, 0, Y0, (z0 + z1) / 2, W - 0.02, YB - Y0 + 0.12, z1 - z0, 0.1);
  // el aire acondicionado en el techo
  round(geo.paint, 0, H - 0.05, -1.2, W - 0.7, 0.24, 2.6, 0.08);
  // el frente negro (la máscara del parabrisas y del letrero), los huecos de las ruedas, parachoques y retrovisores
  box(geo.dark, 0, 1.3, ZF - 0.03, W - 0.1, H - 1.36, 0.08);
  for (const z of [AXF, AXR]) box(geo.dark, 0, Y0 - 0.05, z, W - 0.5, YB - Y0 + 0.12, ARCH * 2);
  box(geo.dark, 0, Y0 - 0.06, ZF - 0.04, W - 0.06, 0.24, 0.16);
  box(geo.dark, 0, Y0 - 0.06, ZR + 0.04, W - 0.06, 0.24, 0.16);
  for (const sx of [-1, 1]) {
    box(geo.dark, sx * (W / 2 + 0.2), 2.7, ZF - 0.12, 0.44, 0.06, 0.06);
    box(geo.dark, sx * (W / 2 + 0.4), 2.2, ZF - 0.06, 0.08, 0.5, 0.2);
  }
  for (const z of [AXF, AXR]) for (const sx of [-1, 1]) {
    const t = new THREE.CylinderGeometry(WR, WR, 0.32, 20); t.rotateZ(Math.PI / 2); t.translate(sx * (W / 2 - 0.2), WR, z); geo.tire.push(flat(t));
    const r = new THREE.CylinderGeometry(0.3, 0.3, 0.34, 14); r.rotateZ(Math.PI / 2); r.translate(sx * (W / 2 - 0.2), WR, z); geo.rim.push(flat(r));
  }

  const std = (o) => new THREE.MeshStandardMaterial(o);
  const decal = (tex, o = {}) => std({ map: tex, transparent: true, depthWrite: false, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, ...o });
  const opaco = { transparent: false, depthWrite: true, roughness: 0.12, metalness: 0.3 };
  const merge = (list) => mergeGeometries(list, false);
  PARTS = {
    paint: merge(geo.paint), dark: merge(geo.dark), tire: merge(geo.tire), rim: merge(geo.rim),
    mats: {
      paint: std({ color: 0xf1f2f0, roughness: 0.34, metalness: 0.12 }),
      dark: std({ color: 0x131517, roughness: 0.55 }),
      glass: decal(canvasTex(512, 300, parabrisas), { transparent: false, depthWrite: true, roughness: 0.1, metalness: 0.4 }),
      tire: std({ color: 0x151515, roughness: 0.92 }),
      rim: std({ color: 0xb8bcc2, roughness: 0.3, metalness: 0.8 }),
      head: std({ color: 0xeeeeea, emissive: 0xfff3d6, emissiveIntensity: 0, roughness: 0.2 }),
      tail: std({ color: 0xb3121b, emissive: 0xff1a1a, emissiveIntensity: 0, roughness: 0.3 }),
      amber: std({ color: 0xe58a1f, roughness: 0.3 }),
      windows: decal(canvasTex(1536, 200, ventanas), opaco),
      logo: decal(canvasTex(768, 192, (g, w, h) => rotulo(g, w, h))),
      rearWin: decal(canvasTex(256, 128, (g, w, h) => { g.fillStyle = '#0d1014'; g.fillRect(0, 0, w, h); }), opaco),
      door: decal(canvasTex(128, 256, puerta), opaco),
      plate: decal(canvasTex(256, 56, matricula), { transparent: false, depthWrite: true }),
      sign: (() => { const t = canvasTex(512, 96, destino); return std({ map: t, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 0.9, roughness: 0.4 }); })(),
      shadow: new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, depthWrite: false }),
    },
  };
  return PARTS;
}

function plane(group, mat, w, h, x, y, z, nx, nz) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z);
  m.rotation.y = Math.atan2(nx, nz);
  group.add(m);
  return m;
}

/** una guagua interurbana: el morro hacia +z y el suelo en y = 0; devuelve lo mismo que makeGuagua (guaguas.js) */
export function makeGuaguaInterurbana() {
  const P = parts(), M = P.mats;
  const group = new THREE.Group();
  group.name = 'guagua interurbana';
  const body = new THREE.Group();
  group.add(body);
  for (const k of ['paint', 'dark', 'tire', 'rim']) {
    const m = new THREE.Mesh(P[k], M[k]);
    m.castShadow = k === 'paint';
    m.receiveShadow = true;
    body.add(m);
  }
  const detail = [];
  // costados: la franja de ventanas, el rótulo en la chapa de abajo y, a la derecha, las dos puertas
  const wz0 = ZR + 0.4, wz1 = ZF - 0.5;
  for (const sx of [-1, 1]) {
    plane(body, M.windows, wz1 - wz0, WIN1 - WIN0, sx * (W / 2 + 0.006), (WIN0 + WIN1) / 2, (wz0 + wz1) / 2, sx, 0);
    plane(body, M.logo, 2.6, 0.65, sx * (W / 2 + 0.014), 0.98, sx > 0 ? 1.2 : -1.9, sx, 0);
  }
  for (const [z0, z1] of DOORS) plane(body, M.door, z1 - z0, 2.4, -(W / 2 + 0.012), Y0 + 0.05 + 1.2, (z0 + z1) / 2, -1, 0);
  // delante: el parabrisas, el letrero de luces, el rótulo debajo, los faros y la matrícula
  plane(body, M.glass, W - 0.34, 1.42, 0, 2.02, ZF + 0.02, 0, 1);
  plane(body, M.sign, 1.9, 0.36, 0, 2.94, ZF + 0.03, 0, 1);
  plane(body, M.logo, 1.5, 0.375, 0, 1.08, ZF + 0.016, 0, 1);
  for (const sx of [-1, 1]) plane(body, M.head, 0.42, 0.15, sx * 0.92, 0.72, ZF + 0.014, 0, 1);
  detail.push(plane(body, M.plate, 0.52, 0.11, 0, 0.48, ZF + 0.016, 0, 1));
  // detrás: la luna, el rótulo, los pilotos y la matrícula
  plane(body, M.rearWin, W - 0.5, 1.1, 0, 2.3, ZR - 0.012, 0, -1);
  plane(body, M.logo, 1.7, 0.425, 0, 1.3, ZR - 0.014, 0, -1);
  const lens = new THREE.CircleGeometry(0.08, 14);
  for (const sx of [-1, 1]) {
    [[1.0, M.amber], [0.82, M.tail], [0.64, M.tail]].forEach(([y, mat]) => {
      const l = new THREE.Mesh(lens, mat);
      l.position.set(sx * (W / 2 - 0.22), y, ZR - 0.012);
      l.rotation.y = Math.PI;
      body.add(l);
    });
  }
  detail.push(plane(body, M.plate, 0.52, 0.11, 0, 0.5, ZR - 0.016, 0, -1));
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.2, L + 0.2), M.shadow);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.012;
  shadow.renderOrder = 1;
  group.add(shadow);

  group.userData.carType = 'guagua';
  group.userData.body = body;
  group.userData.paint = M.paint;
  group.userData.headlights = [M.head];
  group.userData.taillights = [M.tail];
  let near = true;
  group.userData.setDetail = (v) => {
    if (v === near) return;
    near = v;
    for (const o of detail) o.visible = v;
  };
  group.userData.setLights = (night) => {
    M.head.emissiveIntensity = night * 3.05;
    M.tail.emissiveIntensity = night * 2.05;
  };
  return { group, body, dims: { length: L, width: W, height: H }, model: 'guagua', brand: false };
}
