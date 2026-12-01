import { Kit, canvasTex } from './interiorKit.js';

/**
 * (Version 202) El Real Casino Club Náutico de Arrecife, al lado de la Delegación del Gobierno, en Blas Cabrera Felipe.
 * José Manuel (30-11-2026): «el casino ... tampoco está bien. Tienes como un solar de mierda allí». En el mapa solo venían
 * tres cajas sueltas y el resto (la pista y la piscina) se veía como un solar con la foto aérea.
 *
 * Como en las fotos de internet (Canarias7 2024, Alamy) y en la ortofoto del IGN (PNOA):
 *  - el edificio blanco tipo barco: planta baja con ventanales oscuros, la franja azul marino gruesa con barandilla
 *    blanca de barco por encima y el cuerpo alto metido hacia dentro con el rótulo «Real Club Náutico» y los mástiles
 *    con banderas en la azotea (Version 204: el frente, al norte y seguido, ver FRENTE);
 *  - el ala de la piscina, de una planta, con su franja azul; la pista verde en medio y la piscina al sur, con su
 *    solárium y las tumbonas, cerrada al mar por un murete blanco con remate azul.
 * Medidas sacadas de la ortofoto (± 1 m).
 */

const WHITE = 0xf7f6f1, NAVY = 0x1b2c55, DARK = 0x22303c, DECK = 0xe6dfd2;
const PB = 4.2, BANDA = 0.75, ALTO = 3.3;

// [x0, z0, x1, z1] de cada cuerpo (el norte es -z)
// (Version 204) el frente da al NORTE, al aparcamiento (foto de Festival Atlántico 2018 y Canarias7 2024): una sola
// fachada larga y seguida de punta a punta, con el cuerpo alto del rótulo en la mitad del este, el porche blanco de la
// entrada debajo, las banderas en el extremo del este y la esquina redondeada hacia Blas Cabrera Felipe
const FRENTE = [-213, 521.5, -160.5, 533.5];  // la crujía del frente (planta baja + franja + barandilla)
const ESQUINA_R = 6;                           // la punta redonda del este, hacia la curva de la calle
const ALTO_CUERPO = [-193, 523, -167, 532.5];  // el cuerpo alto con el rótulo
const PORCHE = [-191, 518.6, -183, 521.5];     // el porche blanco de la entrada, con sus escalones
const OESTE = [-213, 533.5, -194, 562];        // el ala del oeste, hacia el mar
const ALA = [-169, 533.5, -154, 579];          // el ala de la piscina, a Blas Cabrera Felipe
const PISTA = [-190, 538, -170, 557];
const PISCINA = [-205, 564, -171, 576.5];
const SOLARIUM = [-208, 561.5, -169, 580.5];

const centro = (x0, z0, x1, z1) => ({ x: (x0 + x1) / 2, z: (z0 + z1) / 2, w: x1 - x0, d: z1 - z0 });

export function tuneCasinoNautico(map) {
  // fuera las tres cajas del mapa (se quedan sus plantas para los choques)
  for (const b of map.buildings || []) {
    const n = b.p.length;
    const cx = b.p.reduce((s, q) => s + q[0], 0) / n, cz = b.p.reduce((s, q) => s + q[1], 0) / n;
    if (cx > -215 && cx < -150 && cz > 520 && cz < 582) { b.skip = true; b.casinoNautico = true; }
  }
}

/** un cuerpo blanco con la franja azul arriba y, si se pide, la barandilla de barco encima */
function cuerpo(k, [x0, z0, x1, z1], y0, h, { barandilla = true } = {}) {
  const c = centro(x0, z0, x1, z1);
  k.box(c.x, y0, c.z, c.w, h, c.d, WHITE, { list: k.shell });
  k.box(c.x, y0 + h, c.z, c.w + 0.3, BANDA, c.d + 0.3, NAVY, { list: k.shell });
  // la azotea, clara: la franja azul solo es el canto
  k.box(c.x, y0 + h + BANDA, c.z, c.w - 0.2, 0.03, c.d - 0.2, 0xe4e1d9, { list: k.shell });
  if (!barandilla) return;
  const y = y0 + h + BANDA;
  const lados = [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]];
  for (const [ax, az, bx, bz] of lados) {
    const L = Math.hypot(bx - ax, bz - az), ry = Math.atan2(bz - az, bx - ax);
    const mx = (ax + bx) / 2, mz = (az + bz) / 2;
    k.box(mx, y + 1.0, mz, L, 0.06, 0.06, WHITE, { ry: -ry });
    k.box(mx, y + 0.5, mz, L, 0.04, 0.04, WHITE, { ry: -ry });
    for (let s = 0; s <= L; s += 1.6) k.box(ax + (bx - ax) * (s / L), y, az + (bz - az) * (s / L), 0.06, 1.0, 0.06, WHITE);
  }
}

/** una fila de ventanales oscuros a lo largo de un lado (normal hacia fuera nx, nz) */
function ventanas(k, ax, az, bx, bz, nx, nz, y, alto, paso = 3.2, ancho = 2.2) {
  const L = Math.hypot(bx - ax, bz - az), ry = -Math.atan2(bz - az, bx - ax);
  for (let s = paso / 2 + 0.6; s < L - 0.8; s += paso) {
    const x = ax + (bx - ax) * (s / L) + nx * 0.06, z = az + (bz - az) * (s / L) + nz * 0.06;
    k.box(x, y, z, ancho, alto, 0.12, DARK, { ry, list: k.shell });
  }
}

const ROTULO = canvasTex(512, 72, (g, w, h) => {
  g.fillStyle = '#f7f6f1';
  g.fillRect(0, 0, w, h);
  g.fillStyle = '#1b2c55';
  g.font = 'italic 700 50px "Barlow", Arial, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('Real Club Náutico', w / 2, h / 2 + 2);
});

const bandera = (colores) => canvasTex(96, 64, (g, w, h) => {
  colores.forEach((c, i) => { g.fillStyle = c; g.fillRect(0, (i * h) / colores.length, w, h / colores.length + 1); });
});
const BANDERAS = [
  bandera(['#c60b1e', '#ffc400', '#ffc400', '#c60b1e']),   // España
  canvasTex(96, 64, (g, w, h) => { ['#ffffff', '#0033a0', '#ffcc00'].forEach((c, i) => { g.fillStyle = c; g.fillRect((i * w) / 3, 0, w / 3 + 1, h); }); }),   // Canarias
  bandera(['#ffffff', '#1b2c55', '#ffffff']),               // la del club (blanca y azul)
  bandera(['#d21f2b', '#ffffff', '#1b6a3a']),               // de señales
];

export function buildCasinoNautico(scene, colliders) {
  const k = new Kit();
  // la crujía del frente: planta baja con ventanales, franja azul y barandilla de barco, de punta a punta
  cuerpo(k, FRENTE, 0, PB);
  const [x0, z0, x1, z1] = FRENTE;
  ventanas(k, x0, z0, PORCHE[0] - 0.5, z0, 0, -1, 0.9, 2.4, 3.4, 2.6);
  ventanas(k, PORCHE[2] + 0.5, z0, x1, z0, 0, -1, 0.9, 2.4, 3.4, 2.6);
  ventanas(k, x0, z1, x0, z0, -1, 0, 0.9, 2.4, 3.4, 2.6);
  // la punta redonda del este (la esquina de la curva de Blas Cabrera Felipe), con la misma franja azul
  {
    const cz = (z0 + z1) / 2, r = (z1 - z0) / 2;
    k.cyl(x1, 0, cz, r, r, PB, WHITE, { seg: 24, list: k.shell });
    k.cyl(x1, PB, cz, r + 0.15, r + 0.15, BANDA, NAVY, { seg: 24, list: k.shell });
    k.cyl(x1, PB + BANDA, cz, r - 0.1, r - 0.1, 0.03, 0xe4e1d9, { seg: 24, list: k.shell });
  }
  // el cuerpo alto con el rótulo, en la mitad del este, y sus ventanales
  cuerpo(k, ALTO_CUERPO, PB + BANDA, ALTO, { barandilla: false });
  const [a0, b0, a1, b1] = ALTO_CUERPO;
  ventanas(k, a0, b0, a1, b0, 0, -1, PB + BANDA + 0.4, 1.4, 3.6, 2.6);
  k.pic((a0 + a1) / 2, PB + BANDA + ALTO - 0.55, b0 - 0.08, 11, 1.25, 0, -1, ROTULO);
  // el porche blanco de la entrada, bajo el rótulo, con la puerta de cristal y tres escalones
  {
    const c = centro(...PORCHE);
    k.box(c.x, 0, c.z, c.w, 2.9, c.d, WHITE, { list: k.shell });
    k.box(c.x, 2.9, c.z, c.w + 0.2, 0.3, c.d + 0.2, NAVY, { list: k.shell });
    k.box(c.x, 0.45, PORCHE[1] - 0.04, 2.2, 2.3, 0.1, DARK, { list: k.shell });
    for (let i = 0; i < 3; i++) k.box(c.x, i * 0.15, PORCHE[1] - 0.45 - (2 - i) * 0.35, c.w - 1, 0.15, 0.4 + (2 - i) * 0.7, 0xdedad2, { list: k.shell });
  }
  // las banderas, en mástiles sobre la azotea del extremo del este
  BANDERAS.forEach((tex, i) => {
    const x = a1 + 1.5 + i * 1.6, z = z0 + 1.2, y = PB + BANDA;
    k.cyl(x, y, z, 0.035, 0.05, 5.2, 0xd9dcdf, { seg: 6 });
    k.pic(x + 0.62, y + 4.6, z, 1.15, 0.75, 0, 1, tex);
    k.pic(x + 0.62, y + 4.6, z, 1.15, 0.75, 0, -1, tex);
  });
  // detrás: el ala del oeste (hacia el mar) y el ala de la piscina (a la calle), de una planta
  cuerpo(k, OESTE, 0, PB);
  ventanas(k, OESTE[0], OESTE[3], OESTE[0], OESTE[1], -1, 0, 0.9, 2.4, 3.4, 2.6);
  cuerpo(k, ALA, 0, PB);
  ventanas(k, ALA[2], ALA[1], ALA[2], ALA[3], 1, 0, 0.9, 2.4, 3.4, 2.6);
  ventanas(k, ALA[0], ALA[3], ALA[0], 560, -1, 0, 0.9, 2.5, 3.0, 2.6);

  // la pista verde con sus rayas y la valla alta de malla
  const p = centro(...PISTA);
  k.box(p.x, 0, p.z, p.w, 0.2, p.d, 0x3f7f4a, { list: k.shell });
  const raya = (x, z, w, d) => k.box(x, 0.2, z, w, 0.012, d, 0xf2f2ee, { list: k.shell });
  raya(p.x, PISTA[1] + 0.6, p.w - 1.2, 0.08); raya(p.x, PISTA[3] - 0.6, p.w - 1.2, 0.08);
  raya(PISTA[0] + 0.6, p.z, 0.08, p.d - 1.2); raya(PISTA[2] - 0.6, p.z, 0.08, p.d - 1.2);
  raya(p.x, p.z, p.w - 1.2, 0.08);
  for (let x = PISTA[0]; x <= PISTA[2] + 0.01; x += 2.5) for (const z of [PISTA[1], PISTA[3]]) k.cyl(x, 0, z, 0.04, 0.04, 3.2, 0x2f5f3a, { seg: 5 });
  for (const z of [PISTA[1], PISTA[3]]) k.box(p.x, 3.15, z, p.w, 0.05, 0.05, 0x2f5f3a);

  // el solárium y la piscina, con las tumbonas y el murete al mar
  const s = centro(...SOLARIUM);
  k.box(s.x, 0, s.z, s.w, 0.25, s.d, DECK, { list: k.shell });
  const w = centro(...PISCINA);
  k.box(w.x, 0.25, w.z, w.w + 0.6, 0.04, w.d + 0.6, 0xffffff, { list: k.shell });
  k.box(w.x, 0.27, w.z, w.w, 0.03, w.d, 0x2fa8d8, { list: k.glow });
  for (let i = 1; i < 6; i++) k.box(PISCINA[0] + (w.w * i) / 6, 0.305, w.z, 0.12, 0.01, w.d - 1.5, 0x1b6f9e, { list: k.glow });
  for (let x = PISCINA[0] + 1.5; x < PISCINA[2] - 1; x += 2.6) {
    k.box(x, 0.25, 578.6, 0.75, 0.3, 1.9, 0xffffff);
    k.box(x, 0.55, 579.3, 0.75, 0.05, 0.6, 0xffffff, { ry: 0 });
  }
  k.box(s.x, 0, SOLARIUM[3] + 0.15, s.w, 1.2, 0.3, WHITE, { list: k.shell });
  k.box(s.x, 1.2, SOLARIUM[3] + 0.15, s.w + 0.1, 0.18, 0.4, NAVY, { list: k.shell });
  k.box(SOLARIUM[0] - 0.15, 0, (SOLARIUM[1] + SOLARIUM[3]) / 2, 0.3, 1.2, s.d, WHITE, { list: k.shell });
  k.box(SOLARIUM[0] - 0.15, 1.2, (SOLARIUM[1] + SOLARIUM[3]) / 2, 0.4, 0.18, s.d, NAVY, { list: k.shell });

  // los choques: cada cuerpo y el murete del solárium
  for (const [ax, az, bx, bz] of [[FRENTE[0], FRENTE[1], FRENTE[2] + ESQUINA_R, FRENTE[3]], PORCHE, OESTE, ALA]) k.block((ax + bx) / 2, (az + bz) / 2, bx - ax, bz - az);
  k.seg(SOLARIUM[0], SOLARIUM[3] + 0.15, SOLARIUM[2], SOLARIUM[3] + 0.15);
  k.seg(SOLARIUM[0] - 0.15, SOLARIUM[1], SOLARIUM[0] - 0.15, SOLARIUM[3]);

  const { group, segs } = k.build('casinoNautico');
  scene.add(group);
  for (const sg of segs) colliders.addSegment(...sg);
  return group;
}

