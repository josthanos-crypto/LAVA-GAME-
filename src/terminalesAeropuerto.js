import * as THREE from 'three';
import { Kit, canvasTex } from './interiorKit.js';
import { rellenar, explanar } from './desniveles/comun.js';

/**
 * Las dos terminales del aeropuerto César Manrique-Lanzarote (13-12-2026).
 *
 * En el mapa (OpenStreetMap) vienen como dos bloques sin nada. Aquí se levantan sobre su planta de verdad:
 * cuerpo blanco, dos franjas de cristal con sus montantes, casetones en la azotea, y por el lado de tierra
 * (el de la carretera, al oeste) la marquesina de la entrada con sus pilares, las puertas y el rótulo con
 * el nombre. Es un modelo aproximado: no está copiado de fotos.
 */
const BLANCO = 0xf1efe9, ZOCALO = 0x8d8f8c, CRISTAL = 0x27465a, ALU = 0xdadcd8, GRIS = 0xb9bbb7, PUERTA = 0x16242c;

const TERMINALES = [
  { clave: 'T1', alto: 13, marquesina: 9 },
  { clave: 'T2', alto: 9, marquesina: 6 },
];
const esTerminal = (b, clave) => b.pdc && /aeropuerto/i.test(b.n || '') && (b.n || '').trim().endsWith(clave);

/** antes de levantar la ciudad: fuera los bloques genéricos (se quedan en el mapa para los tejados y el minimapa) */
export function tuneTerminales(map) {
  for (const t of TERMINALES) {
    for (const b of map.buildings) if (esTerminal(b, t.clave)) { b.h = t.alto; b.skip = true; b.terminal = t.clave; }
  }
  // el terreno trae bultos de varios metros bajo las terminales: se deja liso, empalmado con lo de alrededor
  const M = 22;
  const zonas = map.buildings.filter(b => b.terminal).map((b) => {
    const xs = b.p.map(q => q[0]), zs = b.p.map(q => q[1]);
    return { x0: Math.min(...xs) - M, x1: Math.max(...xs) + M, z0: Math.min(...zs) - M, z1: Math.max(...zs) + M };
  });
  if (zonas.length) rellenar({ zonas, vueltas: 600 });
  // y después una sola explanada para las dos, a la altura de sus entradas: en el juego todo sigue el terreno
  // punto a punto y sobre la cuesta (baja 14 m hacia la pista) las terminales salían torcidas
  const plantas = [], entradas = [];
  for (const t of TERMINALES) {
    const p = map.buildings.find(q => q.terminal === t.clave)?.p.slice(0, -1), e = ladoEntrada(p);
    if (!e) continue;
    const v = t.marquesina / 2;
    plantas.push(p);
    entradas.push([[e.a[0] + e.nx * v, e.a[1] + e.nz * v], [e.b[0] + e.nx * v, e.b[1] + e.nz * v]]);
  }
  const nivel = entradas.length ? explanar({ polis: entradas, radio: 12, margen: 1 })?.nivel : null;
  if (nivel != null) explanar({ polis: [...plantas, ...entradas], radio: 14, margen: 60, nivel });
}

/** la fachada de la entrada: el lado más largo que mira al oeste (a la carretera) */
function ladoEntrada(p) {
  if (!p) return null;
  const n = p.length;
  let area = 0;
  for (let i = 0; i < n; i++) area += p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1];
  const giro = area > 0 ? 1 : -1;
  let mejor = null;
  for (let i = 0; i < n; i++) {
    const a = p[i], b = p[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (L < 2) continue;
    const nx = (b[1] - a[1]) / L * giro, nz = -(b[0] - a[0]) / L * giro;
    if (nx < -0.6 && (!mejor || L > mejor.L)) mejor = { i, a, b, L, nx, nz };
  }
  return mejor;
}

function rotulo(texto, clave) {
  return canvasTex(2048, 160, (c, w, h) => {
    c.fillStyle = '#f1efe9'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#1d6f8f'; c.fillRect(0, 0, 190, h);
    c.fillStyle = '#ffffff'; c.font = 'bold 120px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(clave, 95, h / 2 + 6);
    c.fillStyle = '#2b3a42'; c.font = 'bold 92px Arial, sans-serif'; c.textAlign = 'left';
    c.fillText(texto, 230, h / 2 + 6, w - 260);
  });
}

function placa(clave) {
  return canvasTex(256, 256, (c, w, h) => {
    c.fillStyle = '#1d6f8f'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffffff'; c.font = 'bold 170px Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText(clave, w / 2, h / 2 + 10);
  });
}

function dentro(poly, x, z) {
  let d = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) d = !d;
  }
  return d;
}

function terminal(k, b, t) {
  const p = b.p.slice(0, -1), n = p.length, H = t.alto;
  let area = 0;
  for (let i = 0; i < n; i++) {
    const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % n];
    area += x0 * z1 - x1 * z0;
  }
  const giro = area > 0 ? 1 : -1;
  // el suelo de la terminal es el de su entrada (la fachada larga que mira al oeste); el terreno baja hacia
  // la pista, así que el cuerpo se alarga hacia abajo hasta el punto más hondo de su contorno
  // todo va a ras de suelo (y = 0): el juego lo sube después con el terreno, que aquí es una explanada
  const y0 = 0, hondo = 1.5;

  // el cuerpo: la planta de verdad, levantada
  const forma = new THREE.Shape(p.map(q => new THREE.Vector2(q[0], q[1])));
  const cuerpo = new THREE.ExtrudeGeometry(forma, { depth: H + hondo, bevelEnabled: false });
  cuerpo.rotateX(Math.PI / 2);
  cuerpo.translate(0, y0 + H, 0);
  k.add(cuerpo, BLANCO);
  const peto = new THREE.ExtrudeGeometry(forma, { depth: 0.12, bevelEnabled: false });
  peto.rotateX(Math.PI / 2);
  peto.translate(0, y0 + H + 0.12, 0);
  k.add(peto, GRIS, { list: k.shell });

  let entrada = null;
  for (let i = 0; i < n; i++) {
    const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % n];
    const L = Math.hypot(x1 - x0, z1 - z0);
    k.seg(x0, z0, x1, z1);
    if (L < 2) continue;
    const dx = (x1 - x0) / L, dz = (z1 - z0) / L;
    const nx = dz * giro, nz = -dx * giro;          // hacia fuera
    const ry = Math.atan2(-dz, dx);
    const en = (u, v) => [x0 + dx * u + nx * v, z0 + dz * u + nz * v];
    const pieza = (u, v, y, w, h, d, hex, list = k.shell) => { const [x, z] = en(u, v); k.box(x, y0 + y, z, w, h, d, hex, { ry, list }); };
    pieza(L / 2, 0.05, -hondo, L, hondo + 0.7, 0.14, ZOCALO);                       // zócalo
    pieza(L / 2, 0.08, H - 0.5, L + 0.2, 0.75, 0.3, ALU);               // remate de la azotea
    if (L < 7) continue;
    // dos franjas de cristal con sus montantes
    const franjas = H > 10 ? [[1.1, 3.6], [6.6, 4.2]] : [[1.1, 3.2], [5.6, 2.2]];
    for (const [y, h] of franjas) {
      pieza(L / 2, 0.04, y, L - 2.4, h, 0.1, CRISTAL);
      pieza(L / 2, 0.1, y + h, L - 2, 0.16, 0.22, ALU);
      pieza(L / 2, 0.1, y - 0.16, L - 2, 0.16, 0.22, ALU);
      const m = Math.max(2, Math.round((L - 2.4) / 3.2));
      for (let j = 0; j <= m; j++) pieza(1.2 + (L - 2.4) * j / m, 0.1, y, 0.12, h, 0.16, ALU);
    }
    // el lado de tierra: la fachada larga que mira al oeste
    if (nx < -0.6 && (!entrada || L > entrada.L)) entrada = { L, en, pieza, nx, nz };
  }

  // la entrada: marquesina con pilares, puertas y el rótulo
  if (entrada) {
    const { L, en, pieza, nx, nz } = entrada, M = t.marquesina, a0 = 6, a1 = L - 6;
    pieza((a0 + a1) / 2, M / 2, 5.0, a1 - a0, 0.4, M, BLANCO, k.solid);
    pieza((a0 + a1) / 2, M - 0.1, 4.75, a1 - a0, 0.9, 0.2, ALU, k.solid);
    for (let u = a0 + 1; u <= a1 - 1 + 0.01; u += (a1 - a0 - 2) / Math.max(2, Math.round((a1 - a0) / 11))) {
      const [x, z] = en(u, M - 0.9);
      k.cyl(x, y0 - 1, z, 0.28, 0.28, 6, GRIS);
    }
    const puertas = Math.max(2, Math.round(L / 28));
    for (let j = 0; j < puertas; j++) {
      const u = L * (j + 0.5) / puertas;
      pieza(u, 0.12, 0, 5.2, 3.1, 0.14, PUERTA);
      pieza(u, 0.2, 3.1, 5.6, 0.22, 0.2, ALU);
      for (const du of [-2.7, 0, 2.7]) pieza(u + du, 0.2, 0, 0.14, 3.1, 0.18, ALU);
    }
    const ancho = Math.min(L * 0.62, 78);
    const [rx, rz] = en(L / 2, 0.22);
    k.pic(rx, y0 + H - 1.55, rz, ancho, ancho * 160 / 2048, nx, nz, rotulo('Aeropuerto César Manrique-Lanzarote', t.clave));
    for (const u of [10, L - 10]) {
      const [x, z] = en(u, M + 0.02);
      k.pic(x, y0 + 5.2, z, 1.5, 1.5, nx, nz, placa(t.clave));
    }
  }

  // casetones y máquinas en la azotea (solo donde hay tejado debajo)
  const xs = p.map(q => q[0]), zs = p.map(q => q[1]);
  const X0 = Math.min(...xs), X1 = Math.max(...xs), Z0 = Math.min(...zs), Z1 = Math.max(...zs);
  let s = t.clave === 'T1' ? 7 : 23;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0, puestos = 0; i < 200 && puestos < (t.clave === 'T1' ? 22 : 9); i++) {
    const x = X0 + (X1 - X0) * azar(), z = Z0 + (Z1 - Z0) * azar();
    const w = 3 + azar() * 6, d = 2.5 + azar() * 4, r = Math.hypot(w, d) / 2 + 3;
    if (![[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].every(([a, c]) => dentro(p, x + a, z + c))) continue;
    k.box(x, y0 + H + 0.2, z, w, 1.2 + azar() * 1.4, d, azar() > 0.5 ? GRIS : ALU, { ry: 1.1 });
    puestos++;
  }
  return !!entrada;
}

export function buildTerminales(scene, map, colliders) {
  const k = new Kit();
  const hechas = [];
  for (const t of TERMINALES) {
    const b = map.buildings.find(q => q.terminal === t.clave);
    if (b) hechas.push({ clave: t.clave, entrada: terminal(k, b, t) });
  }
  if (!hechas.length) return null;
  const { group, segs } = k.build('terminalesAeropuerto');
  scene.add(group);
  if (colliders) for (const sg of segs) colliders.addSegment(...sg);
  return { group, hechas };
}
