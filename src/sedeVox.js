import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex } from './interiorKit.js';

/**
 * (Version 213) La sede de VOX de la Calle Doctor Fleming (Arrecife centro). Pedido por José Manuel el 04/12/2026:
 * «haz la sede de VOX súper guapa... lo más realista. Y pon a un tío en la puerta con una pulsera de la bandera de
 * España y el cartel que esté iluminado en verde».
 *
 * Lo que se ve en la foto de la calle (Look Around, paso 15 de Doctor Fleming; la foto solo se mira): casa de una
 * planta de pared crema; un ventanal de carpintería verde con montante de cuatro cristales y, en el cristal grande,
 * el vinilo blanco con «VOX» en verde y «Isla de Lanzarote» junto a una barrita con la bandera; a su derecha, la
 * puerta verde de dos hojas con dos escalones y una bandera de España detrás del cristal; a la izquierda, los
 * contadores con sus cables y el portal gris del edificio de al lado.
 *
 * De la foto no sale el cartel luminoso: lo pidió José Manuel (un cajón de luz verde encima del ventanal y de la
 * puerta, que de noche alumbra la pared y la acera). El hombre de la puerta tampoco es nadie de verdad.
 * Las medidas salen de la foto y son aproximadas; el ventanal se ha bajado un poco para que quepa el cartel en los
 * 4 m que mide la casa en el juego.
 */

// la acera hecha a mano de la Calle Doctor Fleming (fachadas.js del centro): de a hacia b, y hacia dónde mira
const A = [-353.9, 26.6], B = [-337.1, 61];
const SUELO = 0.24;                         // la acera
const S_PUERTA = 13.05, S_VENTANA = 17.1, S_CARTEL = 15.3, S_CONTADORES = 19.2, S_PORTAL = 21.1;   // metros desde a
const VERDE = '#63be21', CARPINTERIA = 0x1d6b3f, ROJO = '#c60b1e', AMARILLO = '#ffc400';

const barra = (g, x, y, w, h) => {   // la bandera en pequeño: rojo, amarillo (doble) y rojo
  g.fillStyle = ROJO; g.fillRect(x, y, w, h);
  g.fillStyle = AMARILLO; g.fillRect(x, y + h / 4, w, h / 2);
};

/** el cristal del ventanal: montante de cuatro cristales arriba y, abajo, el vinilo */
function vinilo(g, w, h) {
  const cielo = g.createLinearGradient(0, 0, 0, h);
  cielo.addColorStop(0, '#3d4a55'); cielo.addColorStop(1, '#161b20');
  g.fillStyle = cielo;
  g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.07)';
  g.beginPath(); g.moveTo(w * 0.05, h * 0.42); g.lineTo(w * 0.3, 0); g.lineTo(w * 0.42, 0); g.lineTo(w * 0.17, h * 0.42); g.fill();
  // el vinilo blanco, en los dos tercios de abajo del cristal grande
  const y0 = h * 0.43;
  g.fillStyle = '#f4f5f2';
  g.fillRect(0, y0, w, h - y0);
  g.fillStyle = VERDE;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `900 ${Math.round(h * 0.3)}px "Arial Black", "Barlow", Arial, sans-serif`;
  g.fillText('VOX', w / 2, y0 + (h - y0) * 0.42);
  const f = Math.round(h * 0.062);
  g.font = `600 ${f}px "Barlow", Arial, sans-serif`;
  const texto = 'Isla de Lanzarote', tw = g.measureText(texto).width, tx = w / 2 + f * 0.4;
  g.fillStyle = '#34383c';
  g.fillText(texto, tx, y0 + (h - y0) * 0.82);
  barra(g, tx - tw / 2 - f * 0.75, y0 + (h - y0) * 0.82 - f * 0.62, f * 0.32, f * 1.2);
}

/** la puerta de dos hojas: cuarterón abajo, cristal arriba con la bandera detrás y el montante */
function puerta(g, w, h) {
  g.fillStyle = '#1d6b3f';
  g.fillRect(0, 0, w, h);
  const hoja = w / 2, mont = h * 0.1;
  // montante: tres cristales
  for (let i = 0; i < 3; i++) { g.fillStyle = '#1a2026'; g.fillRect(w * 0.04 + i * w * 0.32, h * 0.012, w * 0.28, mont - h * 0.024); }
  for (let k = 0; k < 2; k++) {
    const x = k * hoja + hoja * 0.1, ancho = hoja * 0.8;
    // el cristal de arriba, con la bandera colgada por dentro (rojo, amarillo con el escudo, rojo)
    const gy = mont + h * 0.03, gh = h * 0.47;
    g.fillStyle = '#20262c'; g.fillRect(x, gy, ancho, gh);
    const by = gy + gh * 0.08, bh = gh * 0.84;
    g.fillStyle = ROJO; g.fillRect(x, by, ancho, bh);
    g.fillStyle = AMARILLO; g.fillRect(x, by + bh / 4, ancho, bh / 2);
    if (k === 0) {   // el escudo, en la hoja de la izquierda
      g.fillStyle = '#8c2a22'; g.fillRect(x + ancho * 0.36, by + bh * 0.36, ancho * 0.28, bh * 0.3);
      g.fillStyle = '#c9a23a'; g.fillRect(x + ancho * 0.36, by + bh * 0.31, ancho * 0.28, bh * 0.05);
      g.fillStyle = '#d8d8d2'; g.fillRect(x + ancho * 0.26, by + bh * 0.36, ancho * 0.07, bh * 0.3); g.fillRect(x + ancho * 0.67, by + bh * 0.36, ancho * 0.07, bh * 0.3);
    }
    g.fillStyle = 'rgba(20,26,32,.28)'; g.fillRect(x, gy, ancho, gh);   // el cristal, por delante
    g.fillStyle = 'rgba(255,255,255,.08)';
    g.beginPath(); g.moveTo(x, gy + gh); g.lineTo(x + ancho * 0.5, gy); g.lineTo(x + ancho * 0.75, gy); g.lineTo(x + ancho * 0.25, gy + gh); g.fill();
    // el cuarterón de abajo
    g.strokeStyle = '#124a2b'; g.lineWidth = w * 0.012;
    g.strokeRect(x, gy + gh + h * 0.04, ancho, h * 0.3);
    g.strokeStyle = '#2a8a55'; g.lineWidth = w * 0.006;
    g.strokeRect(x + w * 0.02, gy + gh + h * 0.055, ancho - w * 0.04, h * 0.27);
  }
  // la junta de las dos hojas y los tiradores
  g.fillStyle = '#0f3a22'; g.fillRect(w / 2 - w * 0.006, mont, w * 0.012, h - mont);
  g.fillStyle = '#c9b06a';
  for (const sx of [-1, 1]) g.fillRect(w / 2 + sx * w * 0.045 - w * 0.01, h * 0.6, w * 0.02, h * 0.07);
}

/** la cara del cartel luminoso */
function cartel(g, w, h) {
  g.fillStyle = VERDE;
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#ffffff';
  g.textBaseline = 'middle';
  g.textAlign = 'left';
  g.font = `900 ${Math.round(h * 0.78)}px "Arial Black", "Barlow", Arial, sans-serif`;
  const a = g.measureText('VOX').width;
  const f = Math.round(h * 0.4);
  g.font = `700 ${f}px "Barlow", Arial, sans-serif`;
  const b = g.measureText('Isla de Lanzarote').width;
  const hueco = h * 0.5, x0 = (w - a - hueco - b) / 2;
  g.font = `900 ${Math.round(h * 0.78)}px "Arial Black", "Barlow", Arial, sans-serif`;
  g.fillText('VOX', x0, h * 0.54);
  barra(g, x0 + a + hueco * 0.38, h * 0.3, h * 0.07, h * 0.42);
  g.font = `700 ${f}px "Barlow", Arial, sans-serif`;
  g.fillStyle = '#ffffff';
  g.fillText('Isla de Lanzarote', x0 + a + hueco, h * 0.55);
}

/** resplandor redondo (para la pared y la acera, de noche) */
function resplandor(g, w, h) {
  const r = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
  r.addColorStop(0, 'rgba(120,255,60,1)'); r.addColorStop(0.45, 'rgba(90,220,40,.38)'); r.addColorStop(1, 'rgba(60,180,20,0)');
  g.clearRect(0, 0, w, h);
  g.fillStyle = r;
  g.fillRect(0, 0, w, h);
}

/** la pulsera con la bandera, en la muñeca derecha (humanModel.js: la muñeca queda 22,6 cm por debajo del codo) */
function pulsera(parts) {
  const t = canvasTex(8, 32, (g, w, h) => barra(g, 0, 0, w, h));
  const aro = new THREE.Mesh(new THREE.CylinderGeometry(0.039, 0.037, 0.03, 20, 1, true),
    new THREE.MeshStandardMaterial({ map: t, roughness: 0.7, side: THREE.DoubleSide }));
  aro.position.set(0, -0.226, 0);
  parts.elbowR.add(aro);
}

const HOMBRE = {
  sex: 'm', skin: 0xc99a74, hair: 0x2e2620, hairStyle: 'short', beard: false, eyes: 0x3a2616,
  top: 0x1f2d55, topStyle: 'short', bottom: 0xb9a37e, bottomStyle: 'pants', belt: 0x3a2618,
  shoes: 0x4a2f1c, shoeStyle: 'shoe', height: 1.78, build: 1.12, watch: false,
};

/**
 * monta la sede sobre la pared de la acera y pone al hombre en la puerta (con T se le saluda).
 * Devuelve el grupo y el sitio de la puerta.
 */
export function buildSedeVox(scene, map, locales) {
  const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
  // hacia la calle: la derecha de quien va de a a b mirando... se toma del lado donde está el eje de Doctor Fleming
  let nx = uz, nz = -ux;
  const calle = (map.roads || []).filter(r => /doctor fleming/i.test(r.name || ''));
  const medio = [A[0] + ux * 15, A[1] + uz * 15];
  let cerca = null, dc = 60;
  for (const r of calle) for (const q of r.p) { const d = Math.hypot(q[0] - medio[0], q[1] - medio[1]); if (d < dc) { dc = d; cerca = q; } }
  if (cerca && (cerca[0] - medio[0]) * nx + (cerca[1] - medio[1]) * nz < 0) { nx = -nx; nz = -nz; }

  const grupo = new THREE.Group();
  grupo.name = 'sedeVox';
  grupo.position.set(A[0], SUELO, A[1]);
  grupo.rotation.y = Math.atan2(nx, nz);          // +z del grupo, hacia la calle
  // dentro del grupo, la pared corre por el eje x: ¿hacia dónde cae b?
  const sx = (ux * Math.cos(grupo.rotation.y) - uz * Math.sin(grupo.rotation.y)) >= 0 ? 1 : -1;
  const X = (s) => sx * s;

  const piezas = { verde: [], gris: [], hormigon: [], negro: [], blanco: [] };
  const caja = (lista, w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); lista.push(g.toNonIndexed()); };
  const plano = (mat, w, h, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); grupo.add(m); return m; };
  const std = (o) => new THREE.MeshStandardMaterial(o);

  // ── el ventanal: marco verde, montante de cuatro cristales y el cristal grande con el vinilo ──
  const vw = 2.6, vy0 = 0.8, vy1 = 3.0, m = 0.09, xv = X(S_VENTANA);
  caja(piezas.verde, vw, m, 0.13, xv, vy0 + m / 2, 0.065);
  caja(piezas.verde, vw, m, 0.13, xv, vy1 - m / 2, 0.065);
  for (const k of [-1, 1]) caja(piezas.verde, m, vy1 - vy0, 0.13, xv + k * (vw / 2 - m / 2), (vy0 + vy1) / 2, 0.065);
  const yMont = vy1 - 0.46;
  caja(piezas.verde, vw, 0.07, 0.11, xv, yMont, 0.06);
  for (const k of [-1, 0, 1]) caja(piezas.verde, 0.06, 0.4, 0.11, xv + k * (vw - 2 * m) / 4, yMont + 0.21, 0.06);
  caja(piezas.hormigon, vw + 0.16, 0.06, 0.2, xv, vy0 - 0.03, 0.1);   // el alféizar
  plano(std({ map: canvasTex(1024, 860, vinilo), roughness: 0.18, metalness: 0.25 }), vw - 2 * m, vy1 - vy0 - 2 * m, xv, (vy0 + vy1) / 2, 0.085);

  // ── la puerta: dos escalones, el marco y las dos hojas ──
  const pw = 1.5, py0 = 0.3, py1 = 3.0, xp = X(S_PUERTA);
  caja(piezas.hormigon, pw + 0.5, 0.15, 0.62, xp, 0.075, 0.31);
  caja(piezas.hormigon, pw + 0.3, 0.15, 0.32, xp, 0.225, 0.16);
  caja(piezas.verde, pw + 0.16, 0.09, 0.13, xp, py1 - 0.045, 0.065);
  for (const k of [-1, 1]) caja(piezas.verde, 0.09, py1 - py0, 0.13, xp + k * (pw / 2 + 0.035), (py0 + py1) / 2, 0.065);
  plano(std({ map: canvasTex(512, 920, puerta), roughness: 0.4, metalness: 0.1 }), pw, py1 - py0 - 0.09, xp, (py0 + py1 - 0.09) / 2, 0.085);

  // ── los contadores con sus cables y el portal gris del edificio de al lado ──
  const xc = X(S_CONTADORES);
  caja(piezas.gris, 0.36, 0.5, 0.16, xc - 0.25, 3.05, 0.08);
  caja(piezas.gris, 0.3, 0.38, 0.14, xc + 0.22, 3.1, 0.07);
  caja(piezas.negro, 0.025, 1.0, 0.025, xc - 0.25, 3.72, 0.03);
  caja(piezas.negro, 1.5, 0.025, 0.025, xc + 0.5, 3.4, 0.03);
  caja(piezas.negro, 0.025, 0.6, 0.025, xc + 0.22, 3.55, 0.03);
  const xg = X(S_PORTAL);
  caja(piezas.blanco, 1.9, 3.0, 0.03, xg, 1.5, 0.015);
  caja(piezas.gris, 1.15, 2.45, 0.07, xg, 1.225, 0.045);
  caja(piezas.negro, 0.5, 0.95, 0.02, xg - 0.27, 1.75, 0.09);
  caja(piezas.negro, 0.5, 0.95, 0.02, xg + 0.27, 1.75, 0.09);

  // ── el cartel luminoso: el cajón verde oscuro y su cara, que alumbra ──
  const cw = 4.4, ch = 0.62, cy = 3.43, xk = X(S_CARTEL);
  caja(piezas.verde, cw + 0.08, ch + 0.08, 0.16, xk, cy, 0.08);
  const caraTex = canvasTex(1408, 198, cartel);
  const cara = std({ map: caraTex, emissive: 0xffffff, emissiveMap: caraTex, emissiveIntensity: 0.35, roughness: 0.5 });
  const frente = plano(cara, cw, ch, xk, cy, 0.165);
  // de noche: el resplandor en la pared y en la acera (aditivo; se regula con el color, no con la opacidad)
  const luzTex = canvasTex(256, 256, resplandor);
  const luz = (o) => new THREE.MeshBasicMaterial({ map: luzTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: 0x000000, ...o });
  const enPared = plano(luz({ polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 7.4, 3.4, xk, cy - 0.5, 0.1);
  const enAcera = plano(luz({ polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 7.5, 3.6, xk, 0.03, 1.75);
  enAcera.rotation.x = -Math.PI / 2;
  enPared.renderOrder = enAcera.renderOrder = 2;

  const mats = {
    verde: std({ color: CARPINTERIA, roughness: 0.55 }),
    gris: std({ color: 0x9a9da0, roughness: 0.5, metalness: 0.4 }),
    hormigon: std({ color: 0xb9b4a6, roughness: 0.9 }),
    negro: std({ color: 0x17191c, roughness: 0.6 }),
    blanco: std({ color: 0xeeece6, roughness: 0.9 }),
  };
  for (const k of Object.keys(piezas)) {
    const malla = new THREE.Mesh(mergeGeometries(piezas[k], false), mats[k]);
    malla.castShadow = k !== 'negro';
    malla.receiveShadow = true;
    grupo.add(malla);
  }
  // la noche la da el juego (dayNight.night: 0 de día, 1 de noche cerrada): el cartel sube de brillo y aparece el resplandor
  frente.onBeforeRender = () => {
    const n = globalThis.__game?.dayNight?.night ?? 0;
    const k = n < 0.05 ? 0 : Math.min(1, (n - 0.05) / 0.35);
    cara.emissiveIntensity = 0.35 + 1.35 * k;
    enPared.material.color.setScalar(0.5 * k);
    enAcera.material.color.setScalar(0.42 * k);
    enPared.visible = enAcera.visible = k > 0.01;
  };
  scene.add(grupo);

  // ── el hombre de la puerta: al lado de los escalones, mirando a la calle, con su pulsera ──
  const sitio = (s, d) => [A[0] + ux * s + nx * d, A[1] + uz * s + nz * d];
  const en = sitio(S_PUERTA - 1.45, 0.75);
  const npc = locales?.addStreetNpc?.({
    name: 'El de la puerta',
    look: HOMBRE,
    at: en,
    face: Math.atan2(nx, nz),
    pose: 'stand',
    dress: (parts) => pulsera(parts),
    talk: ({ me, visits }) => (visits === 0 ? [
      { who: 'El de la puerta', text: 'Buenas. Esta es la sede de VOX en Lanzarote.' },
      { who: me, text: 'Buenas. Iba de paso por la calle.', player: true },
      { who: 'El de la puerta', text: 'Pues nada, que tengas buen día.' },
    ] : [
      { who: 'El de la puerta', text: 'Buenas otra vez.' },
    ]),
  });
  return { grupo, puerta: sitio(S_PUERTA, 0.5), hombre: en, npc: !!npc, haciaLaCalle: [nx, nz] };
}
