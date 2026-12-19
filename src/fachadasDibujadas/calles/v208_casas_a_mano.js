/**
 * Fachadas dibujadas de la Version 208 sobre casas hechas a mano (los kits de aceras de src/barrios/), que tenían
 * color y altura pero las ventanas genéricas. Mismas a, b y anchos que su acera del kit; cada casa descrita mirando
 * las fotos de Look Around de la cola (solo se miran). null = casa que no sale clara en las fotos: se queda como estaba.
 */

export default {
  nombre: 'casas a mano v208',
  aceras: [
    // v208_m00: Calle Alegranza: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 5, 6, 7)
    { id: 'v208_m00', a: [-203.5, 173.6], b: [-168, 237.8], anchos: [73.4], altos: [9.4], casas: [
      { pared: '#f3f1ea', bajo: '_ M:5 _ M:3.6 VR _ _ _', alto: '_', persiana: '#c9a59a', reja: '#b58f86', zoc: { t: 'liso', c: '#8e9093', h: 0.6 } },
    ] },
    // v208_m01: Calle Almirante Boado Endeiza: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 8, 9)
    { id: 'v208_m01', a: [-507.7, 420.7], b: [-524.6, 358.2], anchos: [10.8, 10.8, 10.8, 10.8, 10.8, 10.8], altos: [12.2, 12.2, 12.2, 12.2, 12.2, 12.2], casas: [
      null,
      null,
      null,
      { pared: '#d8b060', carp: '#f4f4f2', bajo: 'G P Es:2.6 Es:1.3', alto: 'B B B', barandilla: '#f4f4f2', marcoEscaparate: '#f4f4f2', zoc: { t: 'granito', c: '#8f8c8a', h: 3.2 } },
      null,
      { pared: '#8f8a86', carp: '#f4f4f2', bajo: 'P:1.2 Es:2.4 Es:2.4', alto: 'VA VA VA', franja: { c: '#c8322c', y: 3, h: 0.6 }, marcoEscaparate: '#1e1e1e' },
    ] },
    // v208_m02: Calle Almirante Boado Endeiza: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 8, 9)
    { id: 'v208_m02', a: [-504.3, 384.5], b: [-511.3, 358.8], anchos: [13.3, 13.3], altos: [15, 15], casas: [
      { pared: '#b4b6b0', carp: '#3d5a48', bajo: '_ P:1.6 VR:1.5 _', alto: 'VA VA VA', reja: '#f4f4f2', contador: { x: 0.3 } },
      { pared: '#b4b6b0', carp: '#4f7a62', bajo: '_ Es:2 Es:1.6', alto: 'VA VA VA', marcoEscaparate: '#4f7a62' },
    ] },
    // v208_m03: Calle Augusto Lorenzo: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 12)
    { id: 'v208_m03', a: [-721.9, -43.6], b: [-682.9, -61], anchos: [8.5, 8.5, 8.5, 8.5, 8.5], altos: [4, 6.6, 4, 9.4, 9.4], casas: [
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#1f3d36', bajo: 'Es:2.4 _ P', alto: 'VA VA', marcoEscaparate: '#4a2c1f', zoc: { t: 'granito', c: '#2b2b2d', h: 1.3 }, num: 30, numX: 0.85 },
      null,
    ] },
    // v208_m04: Calle Augusto Lorenzo: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 15, 18)
    { id: 'v208_m04', a: [-668.9, -56.2], b: [-620.9, -77.6], anchos: [8.8, 8.8, 8.8, 8.8, 8.8, 8.8], altos: [6.6, 6.6, 9.4, 9.4, 9.4, 9.4], casas: [
      { pared: '#f3f1ea', carp: '#2f8f72', bajo: '_ VR:3 _', alto: '_', reja: '#2f8f72', cables: true },
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#4a2c1f', bajo: 'V P V:2', alto: '_', zoc: { t: 'liso', c: '#1f4f9a', h: 1 } },
      { pared: '#f3f1ea', carp: '#4a2c1f', bajo: 'P V P', alto: '_ VA', cables: true },
    ] },
    // v208_m05: Calle Augusto Lorenzo: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 24)
    { id: 'v208_m05', a: [-629.7, -85.4], b: [-584.6, -106.6], anchos: [10, 10, 10, 10, 10], altos: [9.4, 6.6, 4, 6.6, 4], casas: [
      null,
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: '_ VC P', zoc: { t: 'liso', c: '#8e9093', h: 0.8 }, cables: true },
    ] },
    // v208_m06: Calle Augusto Lorenzo: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 24)
    { id: 'v208_m06', a: [-610, -82.3], b: [-579, -97], anchos: [8.6, 8.6, 8.6, 8.6], altos: [6.6, 6.6, 4, 4], casas: [
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#2e7d57', bajo: 'V V V', zoc: { t: 'liso', c: '#9a9da0', h: 1 }, cables: true },
    ] },
    // v208_m07: Calle Cabo Juby: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 9, 10, 11, 14, 19, 24, 29, 34, 39, 44, 49, 54, 59)
    { id: 'v208_m07', a: [-347.8, 281.5], b: [-344.9, 325], anchos: [10.9, 10.9, 10.9, 10.9], altos: [15, 12.2, 12.2, 9.4], casas: [
      null,
      { pared: '#c8ae88', carp: '#a3955f', bajo: 'P:1.2 _ P:2 _', alto: 'B B', barandilla: '#efe3c4' },
      null,
      { pared: '#c8ae88', bajo: '_ Es:2.4 _', alto: 'B B', franja: { c: '#e03a4a', y: 3, h: 0.8 }, marcoEscaparate: '#b3a36a' },
    ] },
    // v208_m08: Calle Cabo Juby: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 9, 10, 11, 14, 17, 19, 22, 24, 27, 29, 32, 34, 37, 39, 42, 44, 47, 49, 52, 54, 57, 59)
    { id: 'v208_m08', a: [-356.5, 299.5], b: [-354.6, 326.9], anchos: [27.5], altos: [6.6], casas: [
      { pared: '#f3f1ea', carp: '#4a2c1f', bajo: 'VR:0.9 _ _ V _ _ _', alto: '_', reja: '#4a2c1f', zoc: { t: 'liso', c: '#1e1e1e', h: 0.8 }, cables: true },
    ] },
    // v208_m09: Calle Carlos Sáenz Infante: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 2, 3, 4, 5)
    { id: 'v208_m09', a: [-383.3, 340.3], b: [-385.4, 431.8], anchos: [15.3, 15.3, 15.3, 15.3, 15.3, 15.3], altos: [6.6, 6.6, 4, 6.6, 6.6, 6.6], casas: [
      { pared: '#a9abad', carp: '#2e2e2e', bajo: 'Es:4.5', alto: 'VA VA', zoc: { t: 'granito', c: '#7e8b86', h: 2.6 }, marcoEscaparate: '#2e2e2e' },
      { pared: '#f3f1ea', carp: '#8a5a2b', bajo: 'V P', alto: 'V V', zoc: { t: 'liso', c: '#8e9eb0', h: 1 } },
      { pared: '#a9abad', carp: '#2e2e2e', bajo: 'Es:3 Es:3', zoc: { t: 'granito', c: '#7e8b86', h: 2.6 }, marcoEscaparate: '#2e2e2e' },
      null,
      null,
      null,
    ] },
    // v208_m10: Calle Carlos Sáenz Infante: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 2, 3, 4, 5)
    { id: 'v208_m10', a: [-391.6, 340.9], b: [-392.7, 391.3], anchos: [12.6, 12.6, 12.6, 12.6], altos: [4, 4, 4, 4], casas: [
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'V' },
      { pared: '#f3f1ea', carp: '#222222', bajo: 'Es Es Es P', marcoEscaparate: '#222222', reja: '#222222' },
      { pared: '#f3f1ea', carp: '#2e211b', bajo: 'G:3 V', cables: true },
      { pared: '#f3f1ea', carp: '#3f7f76', bajo: 'P', zoc: { t: 'piedra', c: '#34302d', h: 0.6 }, cables: true },
    ] },
    // v208_m11: Calle Doctor Fleming: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 7, 8, 9, 10)
    { id: 'v208_m11', a: [-332.8, 72.4], b: [-316.2, 108.2], anchos: [9.9, 9.9, 9.9, 9.9], altos: [9.4, 6.6, 6.6, 6.6], casas: [
      { pared: '#f3f1ea', carp: '#8b8f93', bajo: 'Es:3.5 Es:3', alto: 'VA VA', zoc: { t: 'liso', c: '#8e9093', h: 0.5 }, marcoEscaparate: '#8b8f93' },
      { pared: 'bloque', carp: '#4a2c1f', bajo: 'Es:2.6 Es:2 P', alto: 'VA VA', marcoEscaparate: '#4a2c1f' },
      { pared: 'bloque', carp: '#8b8f93', bajo: 'P Es:2.4', alto: 'VA VA', marcoEscaparate: '#f4f4f2' },
      { pared: '#e6d3b8', carp: '#8b8f93', bajo: 'P Es:4.5', alto: 'VA VA', marcoEscaparate: '#8b8f93', cables: true },
    ] },
    // v208_m12: Calle Doctor Fleming: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 14, 15, 16)
    { id: 'v208_m12', a: [-353.9, 26.6], b: [-337.1, 61], anchos: [12.8, 12.8, 12.8], altos: [4, 4, 4], casas: [
      { pared: '#efe3c4', carp: '#1f7a45', bajo: 'Es:1.8 Es:3.5', marcoEscaparate: '#1f7a45', cables: true },
      // (Version 213) la sede de VOX: la pared lisa; el ventanal, la puerta y el cartel los pone src/sedeVox.js
      { pared: '#efe3c4', carp: '#1d6b3f', bajo: '_' },
      { pared: '#f3f1ea', carp: '#8b8f93', bajo: 'Es:3 P Es', zoc: { t: 'granito', c: '#3a3d42', h: 1 }, franja: { c: '#e8892b', y: 2.9, h: 0.6 }, marcoEscaparate: '#8b8f93' },
    ] },
    // v208_m13: Calle Doctor Fleming: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 14, 15, 16)
    { id: 'v208_m13', a: [-343.9, 21.2], b: [-326.5, 56.9], anchos: [9.9, 9.9, 9.9, 9.9], altos: [9.4, 9.4, 9.4, 9.4], casas: [
      null,
      { pared: '#f3f1ea', carp: '#8a5a2b', bajo: 'V P V', alto: 'V V', zoc: { t: 'bloque', c: '#c9c9c6', h: 2.2 }, reja: '#222222', cables: true },
      { pared: '#f3f1ea', carp: '#8b8f93', bajo: 'M:2.6 Es:4', alto: 'VA VA', marcoEscaparate: '#8b8f93', persiana: '#f2f2ef' },
      null,
    ] },
    // v208_m14: Calle El Greco: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 3)
    { id: 'v208_m14', a: [-663.8, 394.5], b: [-640.4, 401.3], anchos: [12.2, 12.2], altos: [12.2, 12.2], casas: [
      null,
      { pared: '#f3f1ea', carp: '#5a5c60', bajo: 'Es Es G:3', alto: 'VA B', marcoEscaparate: '#222222', barandilla: '#f4f4f2', cables: true },
    ] },
    // v208_m15: Calle El Greco: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 7)
    { id: 'v208_m15', a: [-587.8, 418.3], b: [-575.6, 416.7], anchos: [12.3], altos: [12.2], casas: [
      { pared: '#f3f1ea', carp: '#4a2c1f', bajo: 'V V V', alto: 'V V V' },
    ] },
    // v208_m16: Calle Eugenio d'Ors: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 6)
    { id: 'v208_m16', a: [-523.2, 248.8], b: [-492.8, 328.7], anchos: [85.5], altos: [9.4], casas: [
      { pared: '#e6d3b8', carp: '#8b8f93', bajo: 'VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4', alto: 'VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4 VA:2.4', zoc: { t: 'granito', c: '#7e8b86', h: 0.5 }, ventanaAlta: true },
    ] },
    // v208_m17: Calle Góngora: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 18)
    { id: 'v208_m17', a: [-581.9, 14.8], b: [-624.6, 35.6], anchos: [9.5, 9.5, 9.5, 9.5, 9.5], altos: [12.2, 12.2, 6.6, 9.4, 6.6], casas: [
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'G:3', alto: 'VA VA', zoc: { t: 'liso', c: '#8e9093', h: 1.3 }, garajeVentanas: true },
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'P', alto: 'VA', zoc: { t: 'liso', c: '#8e9093', h: 1.3 }, num: 36, numX: 0.1 },
    ] },
    // v208_m18: Calle Igualdad: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60)
    { id: 'v208_m18', a: [-372.7, 432.2], b: [-370.4, 339.1], anchos: [9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3, 9.3], altos: [6.6, 6.6, 9.4, 9.4, 6.6, 6.6, 4, 4, 6.6, 6.6], casas: [
      null,
      null,
      null,
      null,
      null,
      { pared: '#a9abad', carp: '#2e211b', bajo: 'P Es:4', alto: 'VA VA', zoc: { t: 'granito', c: '#8e9093', h: 3 }, marcoEscaparate: '#4a2c1f' },
      null,
      null,
      null,
      null,
    ] },
    // v208_m20: Calle Nicaragua: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 11)
    { id: 'v208_m20', a: [-197.6, -84.4], b: [-184.3, -73.1], anchos: [8.7, 8.7], altos: [6.6, 6.6], casas: [
      null,
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'V:1.6 V', alto: 'V V', zoc: { t: 'liso', c: '#7d7c86', h: 1 }, cables: true },
    ] },
    // v208_m21: Calle Nicaragua: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 13, 16)
    { id: 'v208_m21', a: [-168.7, -73.1], b: [-131.8, -38.9], anchos: [10.1, 10.1, 10.1, 10.1, 10.1], altos: [9.4, 9.4, 9.4, 9.4, 9.4], casas: [
      { pared: '#cdb89a', carp: '#2e211b', bajo: 'Es:3 Mr:3', alto: 'VA VA', marcoEscaparate: '#2e2e2e' },
      null,
      null,
      null,
      { pared: '#e6d3b8', carp: '#8b8f93', bajo: 'G:3 Es', alto: 'VA VA', marcoEscaparate: '#2e2e2e' },
    ] },
    // v208_m22: Calle Paraguay: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 7, 8)
    { id: 'v208_m22', a: [-464, 121.6], b: [-480.4, 87.1], anchos: [9.5, 9.5, 9.5, 9.5], altos: [4, 4, 4, 4], casas: [
      { pared: '#f3f1ea', carp: '#5f7480', bajo: 'VR', zoc: { t: 'liso', c: '#8e9eb0', h: 0.7 }, reja: '#5f7480', cables: true },
      null,
      { pared: '#f3f1ea', carp: '#4a2c1f', bajo: 'PD:3 T', zoc: { t: 'liso', c: '#b4b6b8', h: 0.8 } },
      null,
    ] },
    // v208_m23: Calle Peru: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 11)
    { id: 'v208_m23', a: [-560.5, -48.9], b: [-500.9, -61.5], anchos: [12.2, 12.2, 12.2, 12.2, 12.2], altos: [9.4, 4, 4, 6.6, 4], casas: [
      { pared: '#efe3c4', carp: '#f4f4f2', bajo: 'G:5 P', alto: 'VA VA', franja: { c: '#f3f1ea', y: 3, h: 0.2 }, contador: { x: 0.1 } },
      null,
      null,
      null,
      null,
    ] },
    // v208_m24: Calle Portugal: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 16, 17)
    { id: 'v208_m24', a: [-422.1, 102], b: [-352.3, 69.3], anchos: [9.6, 9.6, 9.6, 9.6, 9.6, 9.6, 9.6, 9.6], altos: [12.2, 12.2, 12.2, 12.2, 12.2, 12.2, 12.2, 12.2], casas: [
      null,
      { pared: '#8e9093', carp: '#222222', bajo: 'E:3.6', alto: 'VA VA', rejaEscaparate: '#222222' },
      { pared: '#a5482f', carp: '#8b8f93', bajo: 'E:3 E:3 P', alto: 'VA VA', toldo: '#e0263a', marcoEscaparate: '#e0263a', rejaEscaparate: '#e0263a', num: 30, numX: 0.92 },
      { pared: '#8f9bb0', carp: '#3f7f76', bajo: 'E:2.6', alto: 'VA VA', rejaEscaparate: '#3f7f76' },
      null,
      null,
      null,
      null,
    ] },
    // v208_m25: Calle Tomas Lubary: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 4)
    { id: 'v208_m25', a: [-561.5, -59.7], b: [-579.1, -96.8], anchos: [10.3, 10.3, 10.3, 10.3], altos: [9.4, 9.4, 6.6, 6.6], casas: [
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'P V', zoc: { t: 'liso', c: '#a9abad', h: 0.9 }, cables: true },
    ] },
    // v208_m26: Calle Tomas Lubary: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 4)
    { id: 'v208_m26', a: [-551.4, -60.3], b: [-569.8, -100.3], anchos: [11, 11, 11, 11], altos: [6.6, 9.4, 4, 4], casas: [
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#2e211b', bajo: 'V', zoc: { t: 'liso', c: '#a3b2c2', h: 1.3 } },
    ] },
    // v208_m27: Calle Tomas Lubary: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 6)
    { id: 'v208_m27', a: [-584.9, -107.2], b: [-592.1, -122.8], anchos: [8.6, 8.6], altos: [4, 4], casas: [
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'P', zoc: { t: 'liso', c: '#8e9093', h: 0.6 }, cables: true },
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'PD:3', cables: true },
    ] },
    // v208_m28: Calle Trinidad: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 2, 3, 5)
    { id: 'v208_m28', a: [2.5, 108.2], b: [-35.1, 73.9], anchos: [12.7, 12.7, 12.7, 12.7], altos: [4, 4, 4, 4], casas: [
      { pared: '#f3f1ea', carp: '#8b8f93', bajo: 'Es:3.5 Es:3.5', franja: { c: '#4b4f55', y: 2.7, h: 0.5 }, marcoEscaparate: '#c9c9c6' },
      null,
      { pared: '#e6d3b8', bajo: 'T:3' },
      { pared: '#f3f1ea', carp: '#3f7f76', bajo: 'M:4', marcoPersiana: '#3f7f76' },
    ] },
    // v208_m29: Calle Uruguay: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 4)
    { id: 'v208_m29', a: [-502.4, -63.7], b: [-485.2, -33.9], anchos: [8.6, 8.6, 8.6, 8.6], altos: [9.4, 9.4, 9.4, 9.4], casas: [
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'V P', zoc: { t: 'granito', c: '#3a4660', h: 2.3 } },
      null,
      null,
      null,
    ] },
    // v208_m30: Calle Uruguay: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 13)
    { id: 'v208_m30', a: [-470.1, -24.4], b: [-433.9, 52.4], anchos: [8.5, 8.5, 8.5, 8.5, 8.5, 8.5, 8.5, 8.5, 8.5, 8.5], altos: [6.6, 6.6, 9.4, 9.4, 4, 4, 9.4, 9.4, 9.4, 9.4], casas: [
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      null,
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'P', alto: 'VA VA' },
      { pared: '#f3f1ea', carp: '#f4f4f2', bajo: 'P', alto: 'VA VA', cables: true },
    ] },
    // v208_m31: Calle Uruguay: acera hecha a mano de src/barrios/arrecife-centro/fachadas.js (pasos 13)
    { id: 'v208_m31', a: [-479.2, -19.8], b: [-442.8, 57.4], anchos: [10.7, 10.7, 10.7, 10.7, 10.7, 10.7, 10.7, 10.7], altos: [12.2, 12.2, 12.2, 12.2, 9.4, 9.4, 4, 4], casas: [
      null,
      null,
      null,
      null,
      null,
      null,
      { pared: '#8e9093', carp: '#f4f4f2', bajo: 'VA VB', zoc: { t: 'granito', c: '#7e8b86', h: 3 } },
      { pared: '#f3f1ea', carp: '#1f7a45', bajo: 'V', zoc: { t: 'liso', c: '#55565a', h: 1 } },
    ] },
  ],
};
