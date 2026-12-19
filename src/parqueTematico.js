import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { polyTris, bandTris, paveMesh, paveMaterial, piconRojo, picon, asfalto } from './suelos.js';
import { makeRoadIndex } from './roadIndex.js';

/**
 * (Version 192) El Parque Temático de Arrecife (Avenida Fred Olsen, entre el Cabildo, el Recinto Ferial y la Playa del
 * Reducto), hecho en 3D encima de la foto aérea. José Manuel dijo que antes estaba mejor, «hasta verde como antes»:
 * desde la Version 157 solo era la foto aérea vista de cerca (borrosa) y sin un árbol.
 *
 * Medido sobre la ortofoto oficial del IGN (public/reducto/zona.jpg) y mirado en las fotos de 2017 a 2026 de la ficha del
 * parque (solo se miran, no se copia nada): parterres de picón rojo con palmeras y matas, la franja de picón negro de
 * abajo, la plaza oscura de la fuente de pajarita (con la vela de la cintura), la plaza grande del rosetón, las cinco
 * plazoletas con dibujo (estrella, ajedrez, hexágono, rombos y la redonda), el óvalo oscuro, el camino de asfalto en
 * lazo, los paseos de adoquín beige con su bordillo, las rampas al paseo del mar, el parque infantil vallado con suelo
 * de caucho rojo, los laureles de Indias, bancos de listones y farolas de columna gris. El rectángulo de tierra del medio
 * era césped (fotos de 2017) y vuelve a serlo, como pidió José Manuel.
 *
 *  - `tuneParqueTematico(map)`: las palmeras de los parterres (por `map.extraPalms`, las planta el mundo).
 *  - `buildParqueTematico(scene, colliders, map, { touch })`: el resto. En el móvil, menos matas.
 */

const R = 0.2;   // altura base de lo plano (la acera va a 0,24, la calzada a 0,14)

// los parterres: todo el parque menos las calles (el suelo de picón rojo)
const BASE = [
  [-1299, 627], [-1268, 623], [-1250, 619], [-1232, 613], [-1222, 600], [-1219, 584], [-1213, 573], [-1196, 565],
  [-1170, 556], [-1145, 547], [-1125, 541], [-1104, 536], [-1086, 534], [-1074, 548], [-1066, 570], [-1060, 600],
  [-1057, 625], [-1058, 650], [-1061, 668], [-1062, 697], [-1180, 700], [-1299, 701],
];
// la plaza oscura de la fuente
const PLAZA_OSCURA = [[-1206, 572], [-1182, 562], [-1161, 554], [-1149, 617], [-1180, 624], [-1206, 628], [-1208, 600]];
// el rectángulo del medio: césped (como en 2017)
const CESPED = [[-1213, 641], [-1187, 631], [-1181, 670], [-1212, 672]];
// la franja de abajo, de picón negro, entre el paseo de abajo y el paseo del mar
const FRANJA = [[-1299, 678], [-1180, 675], [-1062, 664], [-1062, 697], [-1180, 700], [-1299, 701]];
// el parque infantil
const INFANTIL = [[-1293, 633], [-1266, 631], [-1265, 670], [-1293, 671]];
// plazas redondas: [x, z, radio, dibujo]
const ROSETON = [-1238, 645, 24.5];
const CENTRO_R = 4.4;   // el círculo gris del centro del rosetón (una tarima baja de piedra)
const PLAZOLETAS = [
  [-1164, 616, 6.5, 'estrella'], [-1127, 606, 6.5, 'ajedrez'], [-1140, 575, 6.5, 'hexagono'],
  [-1105, 640, 6.5, 'rombos'], [-1065, 624, 6.5, 'redonda'],
];
const OVALO = { x: -1103, z: 559, rx: 16.5, rz: 8.5 };
// paseos de adoquín (ejes)
const PASEOS = [
  [[-1296, 629], [-1296, 676]],
  [[-1296, 676], [-1215, 673], [-1180, 672], [-1120, 666], [-1060, 660]],
  [[-1296, 629], [-1263, 627]],
  [[-1214, 639], [-1186, 630], [-1170, 619]],
  [[-1186, 630], [-1180, 672]],
  [[-1262, 625], [-1246, 619], [-1231, 611], [-1222, 599], [-1218, 585], [-1212, 573]],
  [[-1160, 549], [-1151, 606], [-1158, 613]],
  [[-1157, 614], [-1133, 608]],
  [[-1129, 600], [-1137, 581]],
  [[-1134, 570], [-1118, 561]],
  [[-1146, 578], [-1157, 584]],
  [[-1113, 551], [-1123, 537]],
  [[-1093, 551], [-1084, 537]],
  [[-1096, 567], [-1090, 578]],
  [[-1123, 612], [-1108, 634]],
  [[-1099, 637], [-1071, 626]],
  [[-1067, 618], [-1079, 598]],
  [[-1060, 620], [-1052, 613]],
  [[-1064, 631], [-1062, 660]],
  [[-1104, 647], [-1102, 665]],
  [[-1219, 669], [-1219, 699]],
  [[-1238, 620], [-1238, 627]],
];
// rampas de hormigón al paseo del mar (se ensanchan al bajar)
const RAMPAS = [
  [[-1149, 669], [-1141, 669], [-1135, 699], [-1155, 699]],
  [[-1078, 663], [-1070, 663], [-1064, 696], [-1084, 696]],
  [[-1223, 674], [-1215, 674], [-1212, 700], [-1226, 700]],
];
// el camino de asfalto en lazo
const LAZO = [
  [[-1182, 634], [-1165, 630], [-1146, 631], [-1131, 638], [-1124, 650], [-1112, 657], [-1104, 654]],
  [[-1182, 656], [-1162, 659], [-1143, 657], [-1128, 651]],
  [[-1182, 634], [-1186, 645], [-1182, 656]],
];
// laureles de Indias (copa redonda) vistos en la foto: alrededor del parque infantil y de los edificios
const LAURELES = [
  [-1297, 640], [-1297, 656], [-1290, 673], [-1278, 674], [-1266, 673], [-1262, 660], [-1262, 644], [-1270, 629],
  [-1283, 628], [-1233, 593], [-1226, 606], [-1240, 607], [-1219, 591], [-1229, 616], [-1213, 611], [-1210, 590],
  [-1206, 629], [-1190, 676], [-1170, 641], [-1150, 645], [-1098, 651], [-1088, 645], [-1110, 628], [-1083, 612],
  [-1090, 603], [-1118, 593], [-1072, 643], [-1124, 572], [-1150, 590], [-1205, 566],
];
const VELA = [-1183.5, 598.6];   // la escultura de la cintura de la fuente

// ── utilidades ──
function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function dentro(poly, x, z) {
  let inn = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inn = !inn;
  }
  return inn;
}
function distLinea(line, x, z) {
  let d = Infinity;
  for (let i = 0; i < line.length - 1; i++) {
    const [ax, az] = line[i], [bx, bz] = line[i + 1], dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
    d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return d;
}
function elipse(o, n = 40, extra = 0) {
  const p = [];
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2; p.push([o.x + Math.cos(a) * (o.rx + extra), o.z + Math.sin(a) * (o.rz + extra)]); }
  return p;
}

/** ¿(x, z) es parterre libre (para plantar)? `m` = margen a paseos y plazas */
function parterre(x, z, m) {
  if (!dentro(BASE, x, z) || dentro(PLAZA_OSCURA, x, z) || dentro(INFANTIL, x, z)) return false;
  if (Math.hypot(x - ROSETON[0], z - ROSETON[1]) < ROSETON[2] + m) return false;
  for (const [px, pz, r] of PLAZOLETAS) if (Math.hypot(x - px, z - pz) < r + m) return false;
  if (((x - OVALO.x) / (OVALO.rx + m + 1.5)) ** 2 + ((z - OVALO.z) / (OVALO.rz + m + 1.5)) ** 2 < 1) return false;
  for (const l of PASEOS) if (distLinea(l, x, z) < 1.8 + m) return false;
  for (const l of LAZO) if (distLinea(l, x, z) < 1.4 + m) return false;
  for (const r of RAMPAS) if (dentro(r, x, z)) return false;
  return true;
}

// ── texturas ──
function lienzo(size, draw, mpt) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const r = rng(71);
  draw(g, r, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  t.userData.mpt = mpt;
  return t;
}
/** adoquín beige-salmón de los paseos, en espiga suave */
const adoquin = () => lienzo(256, (g, r) => {
  g.fillStyle = '#b79a82'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) for (let x = (y / 16 % 2) * 16; x < 256 + 32; x += 32) {
    const v = r();
    g.fillStyle = v < 0.2 ? '#c6a58c' : v < 0.35 ? '#a88b75' : v < 0.45 ? '#cdb49c' : '#bd9f86';
    g.fillRect(x - 15, y + 1, 30, 14);
  }
}, 2.4);
const bordillo = () => lienzo(128, (g, r) => {
  g.fillStyle = '#8a8076'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 600; i++) { const v = 110 + r() * 40; g.fillStyle = `rgb(${v},${v - 6},${v - 12})`; g.fillRect(r() * 128, r() * 128, 2, 2); }
}, 1.5);
const losaOscura = () => lienzo(256, (g, r) => {
  g.fillStyle = '#3b3a39'; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 64) for (let x = 0; x < 256; x += 64) {
    const v = 52 + r() * 14; g.fillStyle = `rgb(${v},${v},${v - 1})`; g.fillRect(x + 1, y + 1, 62, 62);
  }
  for (let i = 0; i < 1800; i++) { const v = 40 + r() * 40; g.fillStyle = `rgba(${v},${v},${v},0.5)`; g.fillRect(r() * 256, r() * 256, 1.5, 1.5); }
}, 4);
const cesped = () => lienzo(256, (g, r) => {
  g.fillStyle = '#5d8a37'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 26; i++) {
    g.fillStyle = r() < 0.5 ? 'rgba(70,110,40,0.25)' : 'rgba(120,150,70,0.2)';
    g.beginPath(); g.arc(r() * 256, r() * 256, 12 + r() * 30, 0, Math.PI * 2); g.fill();
  }
  for (let i = 0; i < 5000; i++) {
    const v = r(); g.fillStyle = `rgb(${Math.round(60 + v * 60)},${Math.round(105 + v * 60)},${Math.round(35 + v * 30)})`;
    g.fillRect(r() * 256, r() * 256, 1, 2 + r() * 2);
  }
}, 3);
const caucho = () => lienzo(128, (g, r) => {
  g.fillStyle = '#a54a3c'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1500; i++) { const v = r(); g.fillStyle = `rgb(${Math.round(140 + v * 50)},${Math.round(60 + v * 30)},${Math.round(50 + v * 25)})`; g.fillRect(r() * 128, r() * 128, 1.5, 1.5); }
}, 2);
const cauchoVerde = () => lienzo(128, (g, r) => {
  g.fillStyle = '#6e8068'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1500; i++) { const v = r(); g.fillStyle = `rgb(${Math.round(95 + v * 40)},${Math.round(112 + v * 40)},${Math.round(92 + v * 35)})`; g.fillRect(r() * 128, r() * 128, 1.5, 1.5); }
}, 2);

/** dibujos de las plazas redondas (textura centrada: el centro del lienzo es el de la plaza) */
function dibujo(tipo) {
  const c = document.createElement('canvas');
  const S = tipo === 'roseton' ? 1024 : 512;
  c.width = c.height = S;
  const g = c.getContext('2d'), m = S / 2;
  const r = rng(13);
  const base = (col) => { g.fillStyle = col; g.fillRect(0, 0, S, S); for (let i = 0; i < S * 6; i++) { const v = r(); g.fillStyle = `rgba(${v < 0.5 ? '255,255,255' : '60,40,30'},0.06)`; g.fillRect(r() * S, r() * S, 2, 2); } };
  const anillo = (rad, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.beginPath(); g.arc(m, m, rad, 0, Math.PI * 2); g.stroke(); };
  const poli = (n, rad, rot, col, fill = true, w = 6) => {
    g.beginPath();
    for (let i = 0; i <= n; i++) { const a = rot + (i / n) * Math.PI * 2; const x = m + Math.cos(a) * rad, y = m + Math.sin(a) * rad; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
    if (fill) { g.fillStyle = col; g.fill(); } else { g.strokeStyle = col; g.lineWidth = w; g.stroke(); }
  };
  if (tipo === 'roseton') {
    // plaza grande: losa clara con anillos y 24 radios salmón, y el círculo gris del centro
    base('#d8c8b0');
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 2;
      g.strokeStyle = '#b98a70'; g.lineWidth = 7;
      g.beginPath(); g.moveTo(m + Math.cos(a) * 80, m + Math.sin(a) * 80); g.lineTo(m + Math.cos(a) * 470, m + Math.sin(a) * 470); g.stroke();
    }
    for (let k = 0; k < 12; k++) {
      // los arcos en pétalo entre los radios
      const a = (k / 12) * Math.PI * 2;
      g.strokeStyle = '#9d948a'; g.lineWidth = 6;
      g.beginPath(); g.arc(m + Math.cos(a) * 300, m + Math.sin(a) * 300, 78, 0, Math.PI * 2); g.stroke();
    }
    anillo(470, 22, '#9b8f84'); anillo(400, 8, '#b98a70'); anillo(220, 10, '#b98a70'); anillo(140, 8, '#9d948a');
    g.fillStyle = '#9d958c'; g.beginPath(); g.arc(m, m, 70, 0, Math.PI * 2); g.fill();
    anillo(70, 6, '#7d756c');
  } else if (tipo === 'estrella') {
    base('#d3bd9c');
    poli(3, 200, -Math.PI / 2, '#b77c62'); poli(3, 200, Math.PI / 2, '#b77c62');
    poli(6, 96, 0, '#d9c8ab');
    anillo(236, 26, '#8f857b');
  } else if (tipo === 'ajedrez') {
    base('#cdb595');
    const n = 8, L = 300, s0 = m - L / 2, q = L / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = (i + j) % 2 ? '#e8e0cf' : '#34312f'; g.fillRect(s0 + i * q, s0 + j * q, q, q); }
    g.strokeStyle = '#8f857b'; g.lineWidth = 10; g.strokeRect(s0, s0, L, L);
    anillo(236, 26, '#8f857b');
  } else if (tipo === 'hexagono') {
    base('#d2b48a');
    poli(6, 190, 0, '#b77c62', false, 18); poli(6, 120, 0, '#c9a07a'); poli(6, 60, 0, '#9d948a');
    anillo(236, 26, '#8f857b');
  } else if (tipo === 'rombos') {
    base('#ddd0b8');
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
      const x = m + i * 80, y = m + j * 80;
      if (Math.hypot(x - m, y - m) > 190) continue;
      g.fillStyle = (i + j) % 2 ? '#c99a5c' : '#b77c62';
      g.beginPath(); g.moveTo(x, y - 34); g.lineTo(x + 34, y); g.lineTo(x, y + 34); g.lineTo(x - 34, y); g.fill();
    }
    anillo(236, 26, '#8f857b');
  } else {
    base('#d6c6ad');
    anillo(180, 12, '#b98a70'); anillo(110, 10, '#9d948a'); anillo(236, 26, '#8f857b');
    g.fillStyle = '#6f6860'; g.beginPath(); g.arc(m, m, 22, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

/** disco plano con la textura centrada */
function disco(cx, cz, rad, y, tex, n = 48) {
  const pos = [], uv = [];
  const P = (a) => [cx + Math.sin(a) * rad, cz + Math.cos(a) * rad];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, b = ((i + 1) / n) * Math.PI * 2;
    for (const [x, z] of [[cx, cz], P(a), P(b)]) { pos.push(x, y, z); uv.push((x - cx) / (2 * rad) + 0.5, 0.5 - (z - cz) / (2 * rad)); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  const mesh = new THREE.Mesh(g, paveMaterial(tex));
  mesh.receiveShadow = true;
  return mesh;
}

/** pinta una geometría de un color (para juntar piezas de colores en una sola malla) */
function color(geo, hex) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  const c = new THREE.Color(hex), n = g.getAttribute('position').count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.getAttribute('uv')) g.deleteAttribute('uv');
  return g;
}
const caja = (w, h, d, x, y, z, hex, ry = 0) => { const g = new THREE.BoxGeometry(w, h, d); if (ry) g.rotateY(ry); g.translate(x, y, z); return color(g, hex); };
const tubo = (r0, r1, h, x, y, z, hex, n = 8) => { const g = new THREE.CylinderGeometry(r0, r1, h, n); g.translate(x, y + h / 2, z); return color(g, hex); };

// ── el parque infantil: dos torres de madera con tejadillo, puente, tobogán, columpio de nido y giratorio ──
function juegos(piezas) {
  const MADERA = 0xa8774a, ROJO = 0xc4413a, VERDE = 0x3f8a4a, TEJA = 0xd8c7a0, ACERO = 0xb9bec4, AZUL = 0x2f6fc0;
  const torre = (x, z, h) => {
    for (const [dx, dz] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) piezas.push(tubo(0.07, 0.07, h + 1.6, x + dx, R, z + dz, MADERA, 6));
    piezas.push(caja(1.8, 0.1, 1.8, x, R + h, z, MADERA));
    // barandillas de paneles rojos y verdes
    piezas.push(caja(1.7, 0.7, 0.05, x, R + h + 0.4, z - 0.85, ROJO), caja(0.05, 0.7, 1.7, x - 0.85, R + h + 0.4, z, VERDE));
    // tejadillo a dos aguas
    for (const s of [-1, 1]) {
      const g = new THREE.BoxGeometry(2.1, 0.06, 1.25);
      g.rotateZ(s * 0.62); g.translate(x + s * 0.5, R + h + 1.95, z);
      piezas.push(color(g, TEJA));
    }
    piezas.push(caja(0.08, 0.08, 2.1, x, R + h + 2.3, z, MADERA));
  };
  torre(-1283, 645, 1.4);
  torre(-1277, 657, 1.4);
  // puente de tablas entre las torres
  {
    const ax = -1283, az = 645.9, bx = -1277, bz = 656.1, L = Math.hypot(bx - ax, bz - az), ry = Math.atan2(bx - ax, bz - az);
    const g = new THREE.BoxGeometry(0.9, 0.08, L); g.rotateY(ry); g.translate((ax + bx) / 2, R + 1.4, (az + bz) / 2); piezas.push(color(g, MADERA));
    for (const s of [-1, 1]) { const r = new THREE.BoxGeometry(0.05, 0.05, L); r.rotateY(ry); r.translate((ax + bx) / 2 + Math.cos(ry) * 0.45 * s, R + 2.1, (az + bz) / 2 - Math.sin(ry) * 0.45 * s); piezas.push(color(r, ROJO)); }
  }
  // tobogán de acero de la primera torre, hacia el oeste
  {
    const g = new THREE.BoxGeometry(3.4, 0.06, 0.6); g.rotateZ(-0.42); g.translate(-1286.4, R + 0.75, 645); piezas.push(color(g, ACERO));
    for (const s of [-1, 1]) { const b = new THREE.BoxGeometry(3.4, 0.22, 0.04); b.rotateZ(-0.42); b.translate(-1286.4, R + 0.86, 645 + s * 0.3); piezas.push(color(b, ACERO)); }
  }
  // columpio de nido: pórtico en A y el nido azul
  {
    const x = -1285, z = 664;
    for (const dx of [-1.6, 1.6]) for (const s of [-1, 1]) {
      const g = new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6); g.rotateX(s * 0.32); g.translate(x + dx, R + 1.25, z + s * 0.4); piezas.push(color(g, AZUL));
    }
    const viga = new THREE.CylinderGeometry(0.05, 0.05, 3.3, 6); viga.rotateZ(Math.PI / 2); viga.translate(x, R + 2.45, z);
    piezas.push(color(viga, ACERO));
    const nido = new THREE.TorusGeometry(0.5, 0.06, 6, 16); nido.rotateX(Math.PI / 2); nido.translate(x, R + 0.65, z); piezas.push(color(nido, AZUL));
    const red = new THREE.CircleGeometry(0.48, 16); red.rotateX(-Math.PI / 2); red.translate(x, R + 0.64, z); piezas.push(color(red, 0x2a3a5a));
    for (const [dx, dz] of [[-0.45, 0], [0.45, 0], [0, -0.45], [0, 0.45]]) piezas.push(tubo(0.01, 0.01, 1.8, x + dx * 0.6, R + 0.65, z + dz * 0.6, 0x555555, 4));
  }
  // giratorio
  {
    const x = -1272, z = 639;
    piezas.push(tubo(0.8, 0.8, 0.12, x, R + 0.25, z, ROJO, 16), tubo(0.05, 0.05, 1, x, R, z, ACERO, 6));
    const aro = new THREE.TorusGeometry(0.5, 0.03, 4, 14); aro.rotateX(Math.PI / 2); aro.translate(x, R + 1.0, z); piezas.push(color(aro, ACERO));
  }
  // dos balancines de muelle
  for (const [x, z, c] of [[-1270, 650, 0xf2c500], [-1270, 664, VERDE]]) {
    piezas.push(tubo(0.08, 0.08, 0.45, x, R, z, 0x444444, 6), caja(0.3, 0.45, 0.9, x, R + 0.65, z, c));
  }
}

/** la valla del parque infantil: tablillas de colores, con la entrada al este */
function valla(piezas, colliders) {
  const COL = [0xc4413a, 0xf2c500, 0x2f6fc0, 0x3f8a4a];
  const P = INFANTIL;
  for (let i = 0; i < P.length; i++) {
    const [ax, az] = P[i], [bx, bz] = P[(i + 1) % P.length], L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L, n = Math.floor(L / 0.25);
    const hueco = i === 1 ? [L / 2 - 1.2, L / 2 + 1.2] : null;   // la puerta, en el lado del este
    for (let k = 0; k < n; k++) {
      const s = k * 0.25 + 0.12;
      if (hueco && s > hueco[0] && s < hueco[1]) continue;
      piezas.push(caja(0.08, 0.9, 0.03, ax + ux * s, R + 0.45, az + uz * s, COL[k % 4], Math.atan2(ux, uz) + Math.PI / 2));
    }
    for (const h of [0.25, 0.75]) {
      const g = new THREE.BoxGeometry(0.04, 0.05, L); g.rotateY(Math.atan2(ux, uz)); g.translate((ax + bx) / 2, R + h, (az + bz) / 2);
      piezas.push(color(g, 0x8a6a48));
    }
    if (hueco) {
      colliders?.addSegment(ax, az, ax + ux * hueco[0], az + uz * hueco[0]);
      colliders?.addSegment(ax + ux * hueco[1], az + uz * hueco[1], bx, bz);
    } else colliders?.addSegment(ax, az, bx, bz);
  }
}

/** bancos de listones de madera con patas de hierro oscuro y farolas de columna gris, a lo largo de los paseos */
function mobiliario(piezas, luces) {
  const r = rng(555);
  for (const l of PASEOS) {
    for (let i = 0; i < l.length - 1; i++) {
      const [ax, az] = l[i], [bx, bz] = l[i + 1], L = Math.hypot(bx - ax, bz - az);
      if (L < 9) continue;
      const ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux;
      for (let s = 6; s < L - 3; s += 17) {
        const lado = r() < 0.5 ? 1 : -1;
        const x = ax + ux * s + nx * 2.3 * lado, z = az + uz * s + nz * 2.3 * lado;
        if (!parterre(x, z, -1.4)) continue;
        const ry = Math.atan2(ux, uz) + Math.PI / 2;
        // el banco: asiento y respaldo de listones, patas oscuras
        for (const [dy, dd, h] of [[0.45, 0, 0.04], [0.45, 0.13, 0.04], [0.45, -0.13, 0.04], [0.75, -0.22, 0.09], [0.92, -0.24, 0.09]]) {
          const g = new THREE.BoxGeometry(1.8, h, 0.1); g.translate(0, dy, dd * -lado); g.rotateY(ry); g.translate(x, R, z);
          piezas.push(color(g, 0x9a6a3e));
        }
        for (const e of [-0.75, 0.75]) { const g = new THREE.BoxGeometry(0.06, 0.45, 0.45); g.translate(e, 0.22, 0); g.rotateY(ry); g.translate(x, R, z); piezas.push(color(g, 0x2b2b2d)); }
      }
      for (let s = 12; s < L - 4; s += 26) {
        const x = ax + ux * s - nx * 2.1, z = az + uz * s - nz * 2.1;
        if (!parterre(x, z, -1.6)) continue;
        piezas.push(tubo(0.07, 0.1, 4.2, x, R, z, 0x4a4d50, 8), tubo(0.16, 0.12, 0.12, x, R + 4.2, z, 0x4a4d50, 8));
        luces.push([x, R + 4.55, z]);
      }
    }
  }
}

/** la vela de la cintura de la fuente: una hoja triangular alta, de acero y cristal */
function vela(piezas, colliders) {
  const [x, z] = VELA;
  const sh = new THREE.Shape([new THREE.Vector2(-0.9, 0), new THREE.Vector2(0.9, 0), new THREE.Vector2(0.05, 5.2)]);
  const g = new THREE.ExtrudeGeometry(sh, { depth: 0.12, bevelEnabled: false });
  g.translate(0, 0, -0.06); g.rotateY(Math.PI / 2); g.translate(x, 0.6, z);
  piezas.push(color(g, 0x9fb7c4));
  piezas.push(tubo(0.5, 0.6, 0.45, x, 0.3, z, 0xe6e2d8, 10));
  colliders?.addSegment(x - 0.6, z, x + 0.6, z);
}

export function tuneParqueTematico(map) {
  if (map.parqueTematico) return;
  map.parqueTematico = true;
  // el mapa traía un bloque de pisos de 9 m en medio de la plaza del rosetón; en la foto aérea solo está el círculo
  // gris del centro: el bloque se queda en ese círculo, bajo (como hizo el Recinto Ferial en la Version 157)
  for (const b of map.buildings || []) {
    if (!b.p || b.skip) continue;
    const n = b.p.length - 1, cx = b.p.slice(0, n).reduce((t, q) => t + q[0], 0) / n, cz = b.p.slice(0, n).reduce((t, q) => t + q[1], 0) / n;
    if (Math.hypot(cx - ROSETON[0], cz - ROSETON[1]) > 4) continue;
    const c = [];
    for (let i = 0; i <= 20; i++) { const a = (i / 20) * Math.PI * 2; c.push([ROSETON[0] + Math.sin(a) * CENTRO_R, ROSETON[1] + Math.cos(a) * CENTRO_R]); }
    b.pAntes = b.p; b.hAntes = b.h;
    b.p = c; b.h = 0.45; b.skip = true; b.ownRoof = true; b.parqueTematico = true;
  }
  // palmeras de los parterres: muchas washingtonias altas y finas y alguna palmera canaria (fotos de 2017-2026)
  const r = rng(9091), puestas = [];
  const roadIdx = makeRoadIndex(map.roads || [], { margin: 1.5 });
  for (let tries = 0; tries < 2600 && puestas.length < 95; tries++) {
    const x = -1299 + r() * 241, z = 534 + r() * 167;
    if (!parterre(x, z, 0.6) || roadIdx.onRoad(x, z)) continue;
    if (dentro(CESPED, x, z) && r() < 0.75) continue;   // en el césped, pocas
    if (LAURELES.some(([lx, lz]) => Math.hypot(lx - x, lz - z) < 4)) continue;
    if (puestas.some(([px, pz]) => Math.hypot(px - x, pz - z) < 4.2)) continue;
    const canaria = r() < 0.22;
    puestas.push([x, z, canaria ? 6 + r() * 2 : 9 + r() * 4, r() * Math.PI * 2]);
  }
  map.extraPalms = [...(map.extraPalms || []), ...puestas];
}

export function buildParqueTematico(scene, colliders, map, { touch = false } = {}) {
  const grupo = new THREE.Group();
  grupo.name = 'parqueTematico';
  const pon = (m) => { if (m) grupo.add(m); };

  // 1) el suelo: picón rojo, la franja negra, el césped, la plaza oscura, el óvalo, el lazo, los paseos y las rampas
  pon(paveMesh(polyTris(BASE), R - 0.06, piconRojo(), 0xffffff));
  pon(paveMesh(polyTris(FRANJA), R - 0.05, picon(), 0xffffff));
  pon(paveMesh(polyTris(CESPED), R - 0.045, cesped(), 0xffffff));
  pon(paveMesh(polyTris(PLAZA_OSCURA), R - 0.04, losaOscura(), 0xffffff));
  pon(paveMesh(polyTris(INFANTIL), R - 0.04, caucho(), 0xffffff));
  const verdeInf = [];
  for (const [x, z, rr] of [[-1288, 640, 3.2], [-1279, 666, 3], [-1271, 654, 2.6]]) {
    const p = []; for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; p.push([x + Math.cos(a) * rr, z + Math.sin(a) * rr]); }
    verdeInf.push(...polyTris(p));
  }
  pon(paveMesh(verdeInf, R - 0.035, cauchoVerde(), 0xffffff));
  const oscuro = asfalto();
  pon(paveMesh(polyTris(elipse(OVALO)), R - 0.035, losaOscura(), 0xffffff));
  pon(paveMesh(LAZO.flatMap(l => bandTris(l, 2.4)), R - 0.035, oscuro, 0x8a8a8a));
  const bordes = [], suelo = [];
  for (const l of PASEOS) { bordes.push(...bandTris(l, 3.6)); suelo.push(...bandTris(l, 3)); }
  bordes.push(...bandTris(elipse(OVALO, 40, 1.4), 3.3));
  suelo.push(...bandTris(elipse(OVALO, 40, 1.4), 2.6));
  pon(paveMesh(bordes, R - 0.03, bordillo(), 0xffffff));
  pon(paveMesh(suelo, R - 0.02, adoquin(), 0xffffff));
  pon(paveMesh(RAMPAS.flatMap(p => polyTris(p)), R - 0.015, bordillo(), 0xd9d4cc));
  // las plazas redondas con su dibujo
  pon(disco(ROSETON[0], ROSETON[1], ROSETON[2], R - 0.01, dibujo('roseton'), 72));
  for (const [x, z, rr, t] of PLAZOLETAS) pon(disco(x, z, rr, R - 0.01, dibujo(t), 36));

  // 2) lo que levanta del suelo, en una sola malla de colores: juegos, valla, bancos, farolas y la vela de la fuente
  const piezas = [], luces = [];
  juegos(piezas);
  valla(piezas, colliders);
  // la tarima redonda del centro del rosetón: piedra gris con el borde más oscuro
  piezas.push(tubo(CENTRO_R, CENTRO_R + 0.05, 0.42, ROSETON[0], 0.05, ROSETON[1], 0x8f8880, 40), tubo(CENTRO_R - 0.35, CENTRO_R - 0.35, 0.43, ROSETON[0], 0.05, ROSETON[1], 0xa59e95, 40));
  mobiliario(piezas, luces);
  vela(piezas, colliders);
  const cosas = new THREE.Mesh(mergeGeometries(piezas.filter(Boolean), false), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.08 }));
  cosas.castShadow = cosas.receiveShadow = true;
  grupo.add(cosas);
  // los faroles: una esfera clara que se enciende de noche con el resto de la ciudad (no lleva luz propia)
  if (luces.length) {
    const farol = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf4efe2, emissive: 0xffe2a8, emissiveIntensity: 0.35, roughness: 0.4 }), luces.length);
    const m4 = new THREE.Matrix4();
    luces.forEach(([x, y, z], i) => farol.setMatrixAt(i, m4.makeTranslation(x, y, z)));
    grupo.add(farol);
  }

  // 3) la vegetación: laureles de Indias, matas verdes y pitas en los parterres (instanciadas: pocas llamadas)
  const r = rng(321);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), s3 = new THREE.Vector3(), col = new THREE.Color();
  const laureles = [...LAURELES];
  for (let tries = 0; tries < 600 && laureles.length < 48; tries++) {
    const x = -1299 + r() * 241, z = 534 + r() * 167;
    if (parterre(x, z, 1.5) && !laureles.some(([a, b]) => Math.hypot(a - x, b - z) < 7) && !(map.extraPalms || []).some(([a, b]) => Math.hypot(a - x, b - z) < 3)) laureles.push([x, z]);
  }
  const tronco = new THREE.CylinderGeometry(0.2, 0.32, 2.6, 7); tronco.translate(0, 1.3, 0);
  const copa = new THREE.IcosahedronGeometry(1, 1);
  const tr = new THREE.InstancedMesh(tronco, new THREE.MeshStandardMaterial({ color: 0x8a7d6c, roughness: 0.95 }), laureles.length);
  const cp = new THREE.InstancedMesh(copa, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: true }), laureles.length * 3);
  laureles.forEach(([x, z], i) => {
    const s = 0.85 + r() * 0.4;
    tr.setMatrixAt(i, m4.compose(v.set(x, R, z), q.setFromAxisAngle(up, r() * 6), s3.set(s, s, s)));
    for (let k = 0; k < 3; k++) {
      const a = r() * 6, d = k ? 0.9 * s : 0, cs = (k ? 1.6 : 2.3) * s;
      cp.setMatrixAt(i * 3 + k, m4.compose(v.set(x + Math.cos(a) * d, R + 2.4 * s + 1.6 * s + (k ? -0.4 : 0), z + Math.sin(a) * d), q.setFromAxisAngle(up, a), s3.set(cs, cs * 0.78, cs)));
      cp.setColorAt(i * 3 + k, col.setHSL(0.28 + r() * 0.04, 0.5, 0.13 + r() * 0.05));
    }
  });
  for (const m of [tr, cp]) { m.castShadow = true; m.receiveShadow = true; m.computeBoundingSphere(); grupo.add(m); }

  // matas: bolas verdes bajas (y alguna buganvilla), y pitas de hojas en punta
  const nMatas = touch ? 170 : 460, nPitas = touch ? 45 : 120;
  const matas = [], pitas = [];
  for (let tries = 0; tries < nMatas * 12 && matas.length < nMatas; tries++) {
    const x = -1299 + r() * 241, z = 534 + r() * 167;
    if (parterre(x, z, 0.1) && !dentro(CESPED, x, z)) matas.push([x, z]);
  }
  for (let tries = 0; tries < nPitas * 12 && pitas.length < nPitas; tries++) {
    const x = -1299 + r() * 241, z = 534 + r() * 167;
    if (parterre(x, z, 0.3) && !dentro(CESPED, x, z)) pitas.push([x, z]);
  }
  const mata = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1),new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, flatShading: true }), matas.length);
  matas.forEach(([x, z], i) => {
    const w = 0.45 + r() * 0.6, h = w * (0.6 + r() * 0.35);
    mata.setMatrixAt(i, m4.compose(v.set(x, R + h * 0.55, z), q.setFromAxisAngle(up, r() * 6), s3.set(w, h, w * (0.8 + r() * 0.4))));
    const t = r();
    mata.setColorAt(i, t < 0.07 ? col.set(0x9a2f68) : t < 0.2 ? col.setHSL(0.22, 0.25, 0.3) : col.setHSL(0.26 + r() * 0.06, 0.5, 0.14 + r() * 0.08));
  });
  // la pita: un manojo de hojas en punta abiertas
  const hojas = [];
  for (let k = 0; k < 9; k++) {
    const g = new THREE.ConeGeometry(0.09, 0.9, 3); g.translate(0, 0.45, 0); g.rotateZ(0.35 + (k % 3) * 0.22); g.rotateY((k / 9) * Math.PI * 2);
    hojas.push(g);
  }
  const pita = new THREE.InstancedMesh(mergeGeometries(hojas, false), new THREE.MeshStandardMaterial({ color: 0x6f8f6a, roughness: 0.8, flatShading: true }), pitas.length);
  pitas.forEach(([x, z], i) => { const s = 0.8 + r() * 0.7; pita.setMatrixAt(i, m4.compose(v.set(x, R - 0.02, z), q.setFromAxisAngle(up, r() * 6), s3.set(s, s, s))); });
  for (const m of [mata, pita]) { m.castShadow = !touch; m.receiveShadow = true; m.computeBoundingSphere(); grupo.add(m); }

  scene.add(grupo);
  return { grupo, laureles: laureles.length, matas: matas.length, pitas: pitas.length, bancosYFarolas: luces.length };
}
