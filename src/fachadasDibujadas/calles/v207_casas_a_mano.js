/**
 * Fachadas dibujadas de la Version 207 sobre casas hechas a mano (los kits de aceras de src/barrios/), que tenían
 * color y altura pero las ventanas genéricas. Mismas a, b y anchos que su acera del kit; cada casa descrita mirando
 * las fotos de Look Around de la cola (solo se miran). null = casa que no sale clara en las fotos: se queda como estaba.
 */

export default {
  nombre: 'casas a mano v207',
  aceras: [
    // v207_m00: Calle Muyay: acera hecha a mano de src/barrios/altavista/oeste.js (pasos 1, 3, 9)
    { id: 'v207_m00', a: [145.1, -1978.1], b: [112.2, -1800.5], anchos: [10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 10], altos: [6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 4, 6.6, 4, 6.6, 6.6, 4, 4, 4, 6.6, 6.6, 6.6, 4], casas: [
      null,
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'G P', alto: 'VA', cables: true, contador: { x: 0.6 } },
      null,
      null,
      { pared: '#efe3c4', carp: '#2e211b', bajo: 'G P', cables: true, contador: { x: 0.4 } },
      null,
      null,
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#8b8f93', bajo: 'P PD:3', alto: 'VA', cables: true },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
    ] },
    // v207_m01: Calle Muyay: acera hecha a mano de src/barrios/altavista/oeste.js (pasos 3, 9)
    { id: 'v207_m01', a: [130.3, -1970.6], b: [99.5, -1802], anchos: [9, 10, 11, 11, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 11, 11, 8], altos: [6.6, 6.6, 9.2, 9.2, 6.6, 6.6, 6.6, 9.2, 6.6, 6.6, 6.6, 4, 6.6, 6.6, 6.6, 6.6, 4], casas: [
      null,
      null,
      null,
      { pared: '#a9abad', carp: '#4a2c1f', bajo: 'P V V', alto: 'V V' },
      null,
      null,
      null,
      null,
      null,
      { pared: '#d4d6d6', carp: '#1f7a45', bajo: 'V P PD', cables: true, contador: { x: 0.6 } },
      { pared: '#dcc8a4', carp: '#f4f4f2', bajo: 'P', alto: 'VA', esq: { c: '#8f9696', t: 'pilastra', lados: [0] } },
      null,
      null,
      null,
      null,
      null,
      null,
    ] },
    // v207_m02: Calle Marques de Santillana: acera hecha a mano de src/barrios/altavista/santillana.js (pasos 1)
    { id: 'v207_m02', a: [244.9, -1187.6], b: [266.5, -1320.4], anchos: [10, 11, 10, 10, 11, 10, 10, 10, 10, 10, 10, 10, 9], altos: [4, 6.6, 9.2, 8, 6.6, 4, 4, 6.6, 6.6, 4, 0, 4, 6.6], casas: [
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'P G', cables: true },
      { pared: '#f3f1ea', carp: '#8b8f93', bajo: 'V G:3.5', esq: { c: '#a65a3e', t: 'pilastra', lados: [0] }, cables: true },
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
    ] },
    // v207_m03: Calle Málaga: acera hecha a mano de src/barrios/altavista/malaga.js (pasos 3)
    { id: 'v207_m03', a: [20.3, -1272.4], b: [52.3, -1286.6], anchos: [12, 12, 11], altos: [6.6, 6.6, 6.6], casas: [
      null,
      { pared: '#6e6f70', carp: '#f4f4f2', bajo: 'G' },
      { pared: '#f3f1ea', carp: '#8a5a2b', bajo: 'P G', alto: 'V B', barandilla: '#f3f1ea', zoc: { t: 'liso', c: '#6b6d70', h: 1 }, cables: true, contador: { x: 0.2 } },
    ] },
    // v207_m04: Calle Málaga: acera hecha a mano de src/barrios/altavista/malaga.js (pasos 7, 8, 9)
    { id: 'v207_m04', a: [-61.5, -1238.3], b: [-25.2, -1254.4], anchos: [10, 10, 10, 10], altos: [6.6, 4, 6.6, 4], casas: [
      { pared: '#efe3c4', carp: '#2e211b', bajo: 'G P', alto: 'V', num: 27, numX: 0.7, esq: { c: '#7e8b86', t: 'pilastra', lados: [1] }, cables: true },
      { pared: '#e6d3b8', carp: '#2e211b', bajo: 'V:2.2 P V', zoc: { t: 'liso', c: '#9c5a4a', h: 1.6 }, cables: true },
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'VR:2 VR P', alto: 'VA:2 B', reja: '#f4f4f2', barandilla: '#f4f4f2', zoc: { t: 'piedra', c: '#b0916a', junta: '#e3d3b6', h: 1.5 } },
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'V V', franja: { c: '#8e9093', y: 2.9, h: 0.2 }, zoc: { t: 'liso', c: '#8e9093', h: 0.6 }, cables: true },
    ] },
    // v207_m05: Calle Málaga: acera hecha a mano de src/barrios/titerroy/este.js (pasos 10)
    { id: 'v207_m05', a: [-61.5, -1238.3], b: [-88.9, -1226.1], anchos: [15, 15], altos: [6.6, 6.6], casas: [
      null,
      { pared: '#e8dca8', carp: '#f4f4f2', bajo: 'VR P P P VR', alto: 'VA VA', reja: '#f4f4f2', zoc: { t: 'liso', c: '#8a6f55', h: 1 }, esq: { c: '#8a6f55', t: 'pilastra', lados: [0, 1] } },
    ] },
    // v207_m06: Avenida Temisa: acera hecha a mano de src/barrios/altavista/oeste.js (pasos 16, 17, 18, 19, 23, 24, 25, 27, 28, 29, 30)
    { id: 'v207_m06', a: [-17.2, -1647.3], b: [-35.8, -1546.3], anchos: [12, 12, 12, 12, 12, 12, 12, 8, 11], altos: [4, 6.6, 6.6, 6.6, 4, 4, 4, 0, 0], casas: [
      null,
      null,
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'P V V P', alto: 'VA VA', contador: { x: 0.3 } },
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'P V G:3', contador: { x: 0.35 } },
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'V P V', cables: true, num: 39, numX: 0.45, contador: { x: 0.7 } },
      { pared: '#f3f1ea', carp: '#4a2c1f', bajo: 'G P V P G', cables: true, num: 37, numX: 0.3, ventanaAlta: true, contador: { x: 0.75 } },
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'PD P VA', zoc: { t: 'granito', c: '#3a302e', h: 2.2 }, cables: true },
      null,
      null,
    ] },
    // v207_m07: Avenida Temisa: acera hecha a mano de src/barrios/altavista/oeste.js (pasos 20, 21)
    { id: 'v207_m07', a: [-38, -1536.6], b: [-43.5, -1506], anchos: [8, 8, 8, 7], altos: [4, 4, 4, 4], casas: [
      { pared: '#f3f1ea', carp: '#2e211b', bajo: 'P V V', zoc: { t: 'liso', c: '#2b2a2e', h: 1.3 }, cables: true, contador: { x: 0.1 }, barandilla: '#2a2a2a' },
      null,
      null,
      null,
    ] },
    // v207_m08: Avenida Temisa: acera hecha a mano de src/barrios/titerroy/este.js (pasos 1, 40, 43, 46, 49, 52, 55, 58)
    { id: 'v207_m08', a: [-114, -1197.5], b: [-115.9, -1173.5], anchos: [12, 12], altos: [6.6, 6.6], casas: [
      { pared: '#ecd3c3', carp: '#f4f4f2', bajo: 'P P V', alto: 'VR VR', franja: { c: '#f4f4f2', y: 3, h: 0.15 }, reja: '#f4f4f2' },
      { pared: '#efe3c4', carp: '#f4f4f2', bajo: 'P V', alto: 'VA VB', franja: { c: '#f4f4f2', y: 3, h: 0.15 }, barandilla: '#f4f4f2' },
    ] },
    // v207_m09: Calle Garcia Lorca: acera hecha a mano de src/barrios/maneje/calles2.js (pasos 3)
    { id: 'v207_m09', a: [165.7, -1137.8], b: [156.5, -1085.6], anchos: [13, 13, 13, 14], altos: [6.6, 6.6, 0, 4], casas: [
      null,
      { pared: '#f3f1ea', carp: '#2e211b', bajo: 'P V', zoc: { t: 'granito', c: '#d6cdc0', h: 1 }, cables: true, contador: { x: 0.5 } },
      null,
      null,
    ] },
    // v207_m10: Calle Garcia Lorca: acera hecha a mano de src/barrios/maneje/calles2.js (pasos 3)
    { id: 'v207_m10', a: [156.1, -1140.3], b: [149.7, -1096], anchos: [14.9, 14.9, 15], altos: [4, 4, 4], casas: [
      null,
      { pared: '#f3f1ea', carp: '#6b4a3a', bajo: 'G', zoc: { t: 'granito', c: '#9a9690', h: 0.4 }, franja: { c: '#f3f1ea', y: 2.9, h: 0.12 } },
      null,
    ] },
  ],
};
