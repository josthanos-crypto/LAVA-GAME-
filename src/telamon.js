import * as THREE from 'three';
import { canvasTex } from './interiorKit.js';
import { setTerrainMode } from './terrain.js';

/**
 * El TELAMÓN, el barco hundido de Las Caletas. Pedido por José Manuel el 03/12/2026: «puedes hacer el barco hundido que
 * está en la costa. Habrá miles de fotos en internet». Hecho de memoria en la Version 212 y repasado con fotos en la
 * Version 216. Las fotos solo se han mirado: aquí no hay ninguna, todo es dibujo.
 *
 * De dónde sale cada dato:
 *  - Historia y medidas (Wikipedia, «Temple Hall (ship)»): carguero escocés de 1954 (Temple Hall, Pantelis, Telamón), de
 *    139,6 m de eslora, 17,9 de manga y 10,6 de puntal; varado a propósito el 31/10/1981; un temporal lo partió por
 *    delante del puente y la mitad de PROA quedó bajo el agua. Lo que se ve es la mitad de POPA con el puente. El
 *    desguace empezó en 2022 y se paró en junio de 2023.
 *  - Sitio, rumbo y planta (foto aérea PNOA del IGN, CC BY 4.0, a 7,5 cm por punto): la popa, redonda, mira a tierra
 *    (al nornordeste, 17° al este del norte) y el corte queda mar adentro; lo que asoma mide unos 77 m, de
 *    x 2674,6 · z -1512,5 (la popa) a x 2652 · z -1438 (el corte). De popa al corte: la caseta de popa, la bodega 5, el
 *    palo con su caseta, la bodega 4 y el puente (los últimos 29 m), con la chimenea a 62 m de la popa y el frente del
 *    puente redondeado. El punto que trae OpenStreetMap (x 2656 · z -1442) cae en el corte, no en el centro: no se usa.
 *  - Qué queda en pie hoy (dos fotos de Wikimedia Commons del 8 de febrero de 2026, «Temple Hall, Punta Grande, Arrecife,
 *    Lanzarote, Kanárské ostrovy 01 y 02», y las cinco «'Telamon' wreck Lanzarote 1802»): está derecho, casi entero
 *    fuera del agua (a popa se ve el timón, como un pilar bajo la bovedilla) y cabeceado hacia el corte, donde la
 *    cubierta queda a unos 5 m del agua. Casco negro de óxido con la franja de abajo naranja y verde; puente de tres
 *    pisos, blanco roto con chorretones; chimenea azul con la boca negra; un palo con su cruceta (unos 24 m sobre
 *    cubierta) y dos plumas apoyadas en el puente; pescantes en arco; caseta de popa con barandilla. Un resto de la
 *    proa asoma del agua más allá del corte (su sitio aquí es aproximado).
 *  - Las bodegas, abiertas y con agua dentro (captura de La Voz de Lanzarote, 22/01/2026).
 *
 * La escora no se aprecia en las fotos: va derecho. Solo es para verlo y rodearlo a nado (choca): no se sube a bordo
 * (en la realidad está prohibido: las chapas se hunden).
 */

const SITIO = [2663.3, -1475.7];   // el centro de lo que asoma
const ESLORA = 77, MANGA = 17.9, PUNTAL = 10.6;
const RUMBO = -0.298;       // el corte (+z del barco) mira al sursuroeste; la popa, a tierra
const ASIENTO = 0.066;      // cabeceado hacia el corte (unos 3,8°)
const ESCORA = 0;
const QUILLA_POPA = -0.3;   // la quilla a popa, casi a flor de agua

// media manga en cubierta a s metros de la popa (medida en la foto aérea)
const MEDIA = [[0, 0.7], [1.5, 2.4], [4, 3.6], [8, 4.7], [13, 5.9], [18, 6.9], [27, 7.7], [39, 8.4], [48, 8.9], [77, MANGA / 2]];
const CUADERNAS = [0, 1.5, 4, 8, 13, 18, 22, 27, 33, 39, 48, 58, 68, 74.5, 77];
const MELLAS = [1.2, -0.9, 0.5, -1.6, 0.8, -0.5, 1.0];   // el corte, a dientes

const media = (s) => {
  for (let i = 1; i < MEDIA.length; i++) {
    if (s <= MEDIA[i][0]) { const [a, va] = MEDIA[i - 1], [b, vb] = MEDIA[i]; return va + (vb - va) * (s - a) / (b - a); }
  }
  return MANGA / 2;
};
const cubierta = (s) => PUNTAL + (s < 26 ? 1.3 * ((26 - s) / 26) ** 2 : 0);        // arrufo hacia la popa
const fondo = (s) => (s < 16 ? 6.8 * ((16 - s) / 16) ** 1.6 : 0);                   // la bovedilla sube hacia la popa
const plan = (s) => (s <= 16 ? 0.3 : s >= 40 ? media(s) - 1 : 0.3 + (media(s) - 1.3) * (s - 16) / 24);
const zDe = (s) => s - ESLORA / 2;

/** el contorno de una cuaderna, de la regala de un costado a la del otro pasando por la quilla */
function cuaderna(s) {
  const b = media(s), d = cubierta(s), f = fondo(s), k = plan(s), m = f + (d - f) * 0.4;
  return [[-b, d], [-b * 0.96, m], [-k, f], [0, f], [k, f], [b * 0.96, m], [b, d]];
}

function azar(semilla) {
  let s = semilla;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

/** el casco por alturas (de -2 m a 14 m sobre el mar): bajo el agua, la franja de algas y óxido vivo, y el negro de óxido */
function pintaCasco(g, w, h) {
  const r = azar(7), y = (m) => h * (1 - (m + 2) / 16);
  g.fillStyle = '#6a4434';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1300; i++) {
    g.fillStyle = ['rgba(134,78,46,.34)', 'rgba(52,36,30,.34)', 'rgba(160,98,54,.22)', 'rgba(40,28,26,.26)', 'rgba(170,158,142,.08)'][Math.floor(r() * 5)];
    g.beginPath();
    g.ellipse(r() * w, r() * y(1.6), 3 + r() * 16, 2 + r() * 9, 0, 0, Math.PI * 2);
    g.fill();
  }
  for (let i = 0; i < 220; i++) {
    g.fillStyle = r() < 0.6 ? 'rgba(34,24,20,.26)' : 'rgba(170,98,48,.25)';
    g.fillRect(r() * w, r() * y(2), 1 + r() * 3, 14 + r() * 70);
  }
  // la franja de abajo: óxido naranja y, pegado al agua, el verde de las algas
  g.fillStyle = '#9a5428';
  g.fillRect(0, y(1.7), w, y(0.55) - y(1.7));
  g.fillStyle = '#4d5a34';
  g.fillRect(0, y(0.55), w, y(-0.2) - y(0.55));
  g.fillStyle = '#1e2a26';
  g.fillRect(0, y(-0.2), w, h - y(-0.2));
  for (let i = 0; i < 500; i++) {
    const m = -0.1 + r() * 1.9;
    g.fillStyle = ['rgba(196,108,44,.5)', 'rgba(66,84,46,.5)', 'rgba(40,28,22,.45)', 'rgba(170,150,96,.25)'][Math.floor(r() * 4)];
    g.fillRect(r() * w, y(m), 4 + r() * 22, 2 + r() * 7);
  }
}

/** las cubiertas: chapa parda con ronchas */
function pintaCubierta(g, w, h) {
  const r = azar(23);
  g.fillStyle = '#54433c';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 900; i++) {
    g.fillStyle = ['rgba(110,70,48,.28)', 'rgba(44,34,30,.35)', 'rgba(150,130,112,.16)', 'rgba(30,24,22,.25)'][Math.floor(r() * 4)];
    g.beginPath();
    g.ellipse(r() * w, r() * h, 3 + r() * 18, 3 + r() * 12, r() * 3, 0, Math.PI * 2);
    g.fill();
  }
}

/** un paño del puente (7,5 m de ancho por un piso): blanco roto, chorretones de óxido y los huecos de las ventanas */
function pintaPuente(g, w, h) {
  const r = azar(41);
  g.fillStyle = '#ddd7c8';
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 70; i++) {
    g.fillStyle = ['rgba(150,84,44,.3)', 'rgba(110,70,46,.24)', 'rgba(240,236,226,.4)', 'rgba(90,66,54,.16)'][Math.floor(r() * 4)];
    g.fillRect(r() * w, r() * h * 0.5, 1 + r() * 4, 8 + r() * h * 0.6);
  }
  for (let i = 0; i < 26; i++) {
    g.fillStyle = 'rgba(130,76,42,.22)';
    g.beginPath();
    g.ellipse(r() * w, r() * h, 2 + r() * 12, 2 + r() * 6, 0, 0, Math.PI * 2);
    g.fill();
  }
  // tres huecos por paño y el chorretón de debajo
  for (let i = 0; i < 3; i++) {
    const x = (i + 0.5) * w / 3 - w * 0.055;
    g.fillStyle = '#1a1512';
    g.fillRect(x, h * 0.26, w * 0.11, h * 0.36);
    g.fillStyle = 'rgba(128,68,36,.4)';
    g.fillRect(x + 3, h * 0.62, w * 0.07, h * 0.3);
  }
  g.fillStyle = 'rgba(60,44,38,.6)';
  g.fillRect(0, 0, w, 3);
  g.fillRect(0, h - 4, w, 4);
}

export function buildTelamon(scene, map, colliders) {
  if (!map.este) return null;
  // cada lista junta triángulos sueltos (x, y, z de cada vértice); las del puente llevan además su (u, v)
  const P = { casco: [], cubierta: [], puente: [], crema: [], azul: [], negro: [] };
  const uvPuente = [];
  const cuad = (l, a, b, c, d) => l.push(...a, ...b, ...c, ...a, ...c, ...d);
  const solido = (l, g) => { const q = g.index ? g.toNonIndexed() : g; for (const v of q.getAttribute('position').array) l.push(v); };
  const caja = (l, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const g = new THREE.BoxGeometry(w, h, d);
    if (rx) g.rotateX(rx);
    if (rz) g.rotateZ(rz);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    solido(l, g);
  };
  /** un tubo de a a b (para el palo, las plumas y los pescantes) */
  const tubo = (l, a, b, r0, r1 = r0, caras = 10) => {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), L = va.distanceTo(vb);
    const g = new THREE.CylinderGeometry(r1, r0, L, caras);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize()));
    g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    solido(l, g);
  };

  // ── el casco: de cuaderna a cuaderna, con el corte a dientes y un mamparo negro detrás ──
  const cu = CUADERNAS.map(s => ({ s, p: cuaderna(s) }));
  const pt = (c, k, mella = false) => [c.p[k][0], c.p[k][1], zDe(c.s) + (mella ? MELLAS[k] : 0)];
  for (let i = 0; i + 1 < cu.length; i++) {
    const a = cu[i], b = cu[i + 1], fin = i + 2 === cu.length;
    for (let k = 0; k < 6; k++) cuad(P.casco, pt(a, k), pt(a, k + 1), pt(b, k + 1, fin), pt(b, k, fin));
    // la cubierta, de banda a banda
    cuad(P.cubierta, pt(a, 0), pt(a, 6), pt(b, 6, fin), pt(b, 0, fin));
    // la amurada de popa (1 m) hasta pasada la bodega 5
    if (b.s <= 27) {
      for (const k of [0, 6]) {
        const [ax, ay, az] = pt(a, k), [bx, by, bz] = pt(b, k);
        cuad(P.casco, [ax, ay, az], [bx, by, bz], [bx, by + 1, bz], [ax, ay + 1, az]);
      }
    }
  }
  // el espejo de popa y su amurada
  for (let k = 1; k < 6; k++) P.casco.push(...pt(cu[0], 0), ...pt(cu[0], k), ...pt(cu[0], k + 1));
  { const a = pt(cu[0], 0), b = pt(cu[0], 6); cuad(P.casco, a, b, [b[0], b[1] + 1, b[2]], [a[0], a[1] + 1, a[2]]); }
  // el mamparo negro del corte, metro y medio adentro
  { const c = { s: ESLORA - 1.6, p: cuaderna(ESLORA - 1.6) }; for (let k = 1; k < 6; k++) P.negro.push(...pt(c, 0), ...pt(c, k), ...pt(c, k + 1)); }
  // el timón, bajo la bovedilla: se ve entero, como un pilar en el agua
  caja(P.casco, 0.4, 5.6, 3.2, 0, 2.8, zDe(5));
  caja(P.casco, 0.7, 6.4, 0.7, 0, 3.2, zDe(3.2));

  const D = PUNTAL;
  // ── la caseta de popa, con su barandilla en el techo ──
  const paredes = (contorno, y0, y1) => {
    for (let i = 0; i < contorno.length; i++) {
      const [ax, az] = contorno[i], [bx, bz] = contorno[(i + 1) % contorno.length], L = Math.hypot(bx - ax, bz - az);
      cuad(P.puente, [ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az]);
      const u = L / 7.5;
      uvPuente.push(0, 0, u, 0, u, 1, 0, 0, u, 1, 0, 1);
    }
    // el techo, en abanico desde el centro
    const cx = contorno.reduce((s, q) => s + q[0], 0) / contorno.length, cz = contorno.reduce((s, q) => s + q[1], 0) / contorno.length;
    for (let i = 0; i < contorno.length; i++) {
      const [ax, az] = contorno[i], [bx, bz] = contorno[(i + 1) % contorno.length];
      P.cubierta.push(cx, y1, cz, ax, y1, az, bx, y1, bz);
    }
  };
  const barandilla = (contorno, y, alto = 1) => {
    for (let i = 0; i < contorno.length; i++) {
      const [ax, az] = contorno[i], [bx, bz] = contorno[(i + 1) % contorno.length], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(L / 1.6));
      for (let k = 0; k < n; k++) caja(P.crema, 0.08, alto, 0.08, ax + (bx - ax) * k / n, y + alto / 2, az + (bz - az) * k / n);
      for (const h of [alto, alto * 0.5]) tubo(P.crema, [ax, y + h, az], [bx, y + h, bz], 0.035, 0.035, 5);
    }
  };
  const popa = [[-3.7, zDe(5)], [3.7, zDe(5)], [4.6, zDe(14)], [-4.6, zDe(14)]];
  paredes(popa, D + 0.5, D + 3.4);
  barandilla(popa, D + 3.4);

  // ── las dos bodegas, abiertas: la brazola y el agua negra dentro ──
  for (const [s0, s1, w] of [[18.4, 27.8, 4.0], [35.7, 45.2, 3.9]]) {
    const z0 = zDe(s0), z1 = zDe(s1), y = cubierta((s0 + s1) / 2);
    caja(P.casco, w * 2 + 0.3, 1.3, 0.3, 0, y + 0.65, z0);
    caja(P.casco, w * 2 + 0.3, 1.3, 0.3, 0, y + 0.65, z1);
    for (const sx of [-1, 1]) caja(P.casco, 0.3, 1.3, z1 - z0, sx * w, y + 0.65, (z0 + z1) / 2);
    cuad(P.negro, [-w, y + 0.2, z0], [w, y + 0.2, z0], [w, y + 0.2, z1], [-w, y + 0.2, z1]);
  }

  // ── el palo (de popa), su caseta y las dos plumas apoyadas en el puente ──
  const zPalo = zDe(30.3);
  caja(P.casco, 6.4, 2.4, 4, 0, D + 1.2, zDe(30.6));
  tubo(P.crema, [0, D + 2.4, zPalo], [0, D + 13, zPalo], 0.58, 0.44, 12);
  caja(P.crema, 4.8, 0.3, 1.1, 0, D + 12.6, zPalo);
  for (const sx of [-1, 1]) tubo(P.crema, [sx * 2.2, D + 12.6, zPalo], [0, D + 9.2, zPalo], 0.09, 0.09, 5);
  tubo(P.crema, [0, D + 13, zPalo], [0, D + 24, zPalo], 0.2, 0.11, 8);
  for (const sx of [-1, 1]) tubo(P.crema, [sx * 1.1, D + 3.2, zPalo + 0.6], [sx * 2.6, D + 6.3, zDe(47.6)], 0.24, 0.17, 8);

  // ── el puente: tres pisos con el frente redondeado hacia el corte ──
  const piso = (s0, s1, w, panza, y0, y1) => {
    const z0 = zDe(s0), z1 = zDe(s1), c = [[-w, z0], [w, z0]];
    for (let i = 0; i <= 8; i++) { const t = 1 - i / 4; c.push([w * t, z1 + panza * (1 - t * t)]); }
    paredes(c, y0, y1);
    return c;
  };
  piso(45.7, 73.0, 8.6, 2.2, D, D + 2.7);
  const botes = piso(47.2, 72.4, 7.5, 2.0, D + 2.7, D + 5.3);
  piso(54.5, 71.6, 5.4, 1.6, D + 5.3, D + 7.7);
  // la chimenea: azul, con la boca negra
  const zCh = zDe(61.8);
  const chim = (l, y0, y1, r) => {
    const g = new THREE.CylinderGeometry(r, r, y1 - y0, 18, 1, true);
    g.scale(1, 1, 1.38);
    g.translate(0, (y0 + y1) / 2, zCh);
    solido(l, g);
  };
  chim(P.azul, D + 7.7, D + 11.2, 2.0);
  chim(P.negro, D + 11.2, D + 12.8, 2.03);
  { const g = new THREE.CircleGeometry(1.95, 18); g.rotateX(-Math.PI / 2); g.scale(1, 1, 1.38); g.translate(0, D + 12.5, zCh); solido(P.negro, g); }
  // los pescantes, en arco, sobre la cubierta de botes
  for (const s of [50, 54, 59, 63]) {
    for (const sx of [-1, 1]) {
      const x = sx * 7.1, z = zDe(s), y = D + 5.3;
      tubo(P.crema, [x, y, z], [x, y + 2.1, z], 0.13, 0.11, 6);
      tubo(P.crema, [x, y + 2.1, z], [x + sx * 1.0, y + 2.9, z], 0.11, 0.1, 6);
      tubo(P.crema, [x + sx * 1.0, y + 2.9, z], [x + sx * 2.3, y + 2.6, z], 0.1, 0.08, 6);
    }
  }
  barandilla(botes.slice(0, 2).concat([[7.5, zDe(54.5)], [-7.5, zDe(54.5)]]), D + 5.3, 0.95);

  // ── un resto de la proa que asoma del agua, más allá del corte (sitio aproximado) ──
  caja(P.casco, 3.4, 4.2, 0.6, 0.8, 6.6, zDe(95), 0.55, 0.3, 0.25);
  caja(P.casco, 1.6, 2.6, 0.5, -2.4, 6.1, zDe(97.5), -0.4, 0.9, 0.1);

  // ── se junta todo: una malla por material ──
  const yBarco = QUILLA_POPA - (ESLORA / 2) * Math.sin(ASIENTO);
  const cosA = Math.cos(ASIENTO), sinA = Math.sin(ASIENTO);
  const geo = (l, uvDe) => {
    const g = new THREE.BufferGeometry(), pos = new Float32Array(l);
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    if (uvDe) {
      const uv = new Float32Array(pos.length / 3 * 2);
      for (let i = 0; i < pos.length / 3; i++) { const [u, v] = uvDe(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2], i); uv[i * 2] = u; uv[i * 2 + 1] = v; }
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    }
    g.computeVertexNormals();
    return g;
  };
  const texCasco = canvasTex(512, 512, pintaCasco), texCubierta = canvasTex(256, 256, pintaCubierta), texPuente = canvasTex(256, 96, pintaPuente);
  for (const t of [texCasco, texCubierta, texPuente]) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  texCasco.wrapT = THREE.ClampToEdgeWrapping;
  const mallas = [
    // el casco, por la altura sobre el mar de cada punto (la franja verde sigue el agua aunque el barco cabecee)
    [geo(P.casco, (x, y, z) => [(z + x * 0.6) / 11, Math.min(0.995, Math.max(0.005, (yBarco + y * cosA - z * sinA + 2) / 16))]),
      new THREE.MeshStandardMaterial({ map: texCasco, roughness: 0.95, metalness: 0.08, side: THREE.DoubleSide })],
    [geo(P.cubierta, (x, y, z) => [x / 7, z / 7]), new THREE.MeshStandardMaterial({ map: texCubierta, roughness: 0.97, side: THREE.DoubleSide })],
    [geo(P.puente, (x, y, z, i) => [uvPuente[i * 2], uvPuente[i * 2 + 1]]), new THREE.MeshStandardMaterial({ map: texPuente, roughness: 0.9, side: THREE.DoubleSide })],
    [geo(P.crema), new THREE.MeshStandardMaterial({ color: 0xb3a68d, roughness: 0.9 })],
    [geo(P.azul), new THREE.MeshStandardMaterial({ color: 0x2f5f93, roughness: 0.85, side: THREE.DoubleSide })],
    [geo(P.negro), new THREE.MeshStandardMaterial({ color: 0x0d1110, roughness: 1, side: THREE.DoubleSide })],
  ];
  const barco = new THREE.Group();
  barco.name = 'telamon';
  for (const [g, m] of mallas) {
    const malla = new THREE.Mesh(g, m);
    malla.castShadow = true;
    malla.receiveShadow = true;
    barco.add(malla);
  }
  const [x, z] = SITIO;
  barco.rotation.set(ASIENTO, RUMBO, ESCORA, 'YXZ');
  barco.position.set(x, yBarco, z);
  setTerrainMode(barco, 'level');
  scene.add(barco);

  // el contorno del casco, para que no se atraviese a nado ni con una barca
  const aMundo = (lx, lz) => [x + lx * Math.cos(RUMBO) + lz * Math.sin(RUMBO), z - lx * Math.sin(RUMBO) + lz * Math.cos(RUMBO)];
  const contorno = [...cu.map(c => aMundo(-media(c.s), zDe(c.s))), ...cu.slice().reverse().map(c => aMundo(media(c.s), zDe(c.s)))];
  contorno.push(contorno[0]);
  if (colliders?.addSegment) for (let i = 0; i + 1 < contorno.length; i++) colliders.addSegment(contorno[i][0], contorno[i][1], contorno[i + 1][0], contorno[i + 1][1]);

  const pecio = (map.este.pecios || []).find(p => /telam/i.test(p.n || ''));
  return { x, z, eslora: ESLORA, rumbo: RUMBO, popa: aMundo(0, zDe(0)), corte: aMundo(0, zDe(ESLORA)), osm: pecio ? [pecio.x, pecio.z] : null };
}
