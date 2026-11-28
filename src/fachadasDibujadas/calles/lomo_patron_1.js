/**
 * Fachadas dibujadas: lomo, tanda 1 (47 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 186) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio, repartido al azar (siempre igual para la misma casa). Para hacerlas de verdad: skill
 * lava-game-fachadas y tools/fachadas_preparar.py, y sustituir cada línea. null = solar, no se dibuja.
 */

export default {
  nombre: 'lomo patron 1',
  aceras: [
    // lomo_000: de Palencia, acera norte, paso 7
    { id: 'lomo_000', a: [446.6, -764.8], b: [453.9, -762.8], anchos: [7.6], altos: [9.4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', alto: 'V VB', cables: true, contador: { x: 0.4 } },
    ] },
    // lomo_001: de Palencia, acera norte, paso 11
    { id: 'lomo_001', a: [489.0, -749.9], b: [497.5, -746.0], anchos: [9.4], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V V', contador: { x: 0.2 } },
    ] },
    // lomo_002: de Palencia, acera sur, paso 12
    { id: 'lomo_002', a: [503.1, -728.7], b: [490.7, -734.5], anchos: [6.8, 6.8], altos: [4, 4], casas: [
      { pared: '#dd7d70', carp: '#f4f4f2', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', contador: { x: 0.2 } },
    ] },
    // lomo_003: de Palencia, acera norte, paso 13
    { id: 'lomo_003', a: [489.0, -749.9], b: [497.5, -746.0], anchos: [9.4], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', contador: { x: 0.2 } },
    ] },
    // lomo_004: de Palencia, acera norte, paso 15
    { id: 'lomo_004', a: [543.3, -722.9], b: [560.8, -715.2], anchos: [9.5, 9.5], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // lomo_005: de Palencia, acera norte, paso 16
    { id: 'lomo_005', a: [582.9, -709.5], b: [590.3, -706.1], anchos: [8], altos: [6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'VR P V', alto: 'VB VB', cables: true, contador: { x: 0.6 } },
    ] },
    // lomo_006: de Palencia, acera sur, paso 17
    { id: 'lomo_006', a: [596.8, -684.9], b: [584.1, -690.7], anchos: [14], altos: [6.6], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, contador: { x: 0.6 } },
    ] },
    // lomo_007: de Palencia, acera sur, pasos 2-4
    { id: 'lomo_007', a: [323.7, -786.8], b: [332.5, -784.3], anchos: [4.5, 4.5, 10.7], altos: [6.6, 6.6, 6.6], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V', contador: { x: 0.2 } },
      { pared: '#a9abad', carp: '#f4f4f2', bajo: 'E:2 P', alto: 'V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, contador: { x: 0.5 } },
      { pared: '#a9abad', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, contador: { x: 0.2 } },
    ] },
    // lomo_008: de Palencia, acera sur, pasos 5-6
    { id: 'lomo_008', a: [391.2, -766.6], b: [401.8, -762.9], anchos: [6.4, 4.9], altos: [9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P', alto: 'V', contador: { x: 0.3 } },
    ] },
    // lomo_009: de Palencia, acera sur, paso 7
    { id: 'lomo_009', a: [438.7, -752.5], b: [458.7, -747.0], anchos: [10.4, 10.4], altos: [9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V VB VB', contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V VB V', cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_010: de Palencia, acera norte, pasos 8-9
    { id: 'lomo_010', a: [458.8, -761.2], b: [479.0, -755.6], anchos: [9.8, 11.2], altos: [9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V V VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', alto: 'V VB V', contador: { x: 0.5 } },
    ] },
    // lomo_011: de Palencia, acera sur, pasos 10-11
    { id: 'lomo_011', a: [473.9, -742.2], b: [491.2, -734.3], anchos: [8.7, 10.3], altos: [9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, contador: { x: 0.7 } },
    ] },
    // lomo_012: de Palencia, acera norte, paso 12
    { id: 'lomo_012', a: [507.0, -741.2], b: [488.8, -749.5], anchos: [10, 10], altos: [9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', alto: 'VB V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'VB V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, contador: { x: 0.4 } },
    ] },
    // lomo_013: de Palencia, acera sur, paso 13
    { id: 'lomo_013', a: [474.0, -742.2], b: [492.0, -733.9], anchos: [9.9, 9.9], altos: [9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', alto: 'VB V V', cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', alto: 'V V V', contador: { x: 0.6 } },
    ] },
    // lomo_014: de Palencia, acera sur, paso 14
    { id: 'lomo_014', a: [521.4, -719.9], b: [538.8, -711.9], anchos: [9.6, 9.6], altos: [9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V V', contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', alto: 'V VB', contador: { x: 0.2 } },
    ] },
    // lomo_015: de Palencia, acera sur, pasos 15-16
    { id: 'lomo_015', a: [546.4, -709.0], b: [590.3, -689.4], anchos: [9.9, 9.9, 9.4, 9.4, 9.4], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_016: de Palencia, acera norte, paso 17
    { id: 'lomo_016', a: [601.6, -699.6], b: [582.3, -708.4], anchos: [10.6, 10.6], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', alto: 'VB V VB', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_017: de Cáceres, acera sur, pasos 1-4
    { id: 'lomo_017', a: [682.1, -401.7], b: [645.9, -422.4], anchos: [5.4, 8.8, 8.8, 9.3, 9.3], altos: [6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'P V', alto: 'V', contador: { x: 0.7 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'VR P V', alto: 'V V', contador: { x: 0.6 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V VB', contador: { x: 0.5 } },
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'VR P V', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'VB V', contador: { x: 0.6 } },
    ] },
    // lomo_018: de Cáceres, acera sur, paso 6
    { id: 'lomo_018', a: [639.1, -426.3], b: [627.4, -433.1], anchos: [13.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.4 } },
    ] },
    // lomo_019: de Cáceres, acera sur, paso 8
    { id: 'lomo_019', a: [620.0, -437.2], b: [608.6, -443.7], anchos: [13.2], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.8 } },
    ] },
    // lomo_020: de Cáceres, acera sur, paso 10
    { id: 'lomo_020', a: [600.8, -448.3], b: [589.9, -454.6], anchos: [12.6], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', contador: { x: 0.2 } },
    ] },
    // lomo_021: Carretera de los Marmoles, acera sur, pasos 16-20
    { id: 'lomo_021', a: [1441.4, -1251.6], b: [1391.1, -1207.2], anchos: [4.5, 9.2, 9.2, 9.9, 9.9, 10.8, 10.8, 7.1, 7.1], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P', contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', cables: true, contador: { x: 0.6 } },
    ] },
    // lomo_022: Carretera de los Marmoles, acera norte, paso 43
    { id: 'lomo_022', a: [916.0, -998.2], b: [907.4, -994.1], anchos: [9.5], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'V V', contador: { x: 0.6 } },
    ] },
    // lomo_023: de Salamanca, acera oeste, paso 1
    { id: 'lomo_023', a: [434.7, -767.2], b: [443.1, -783.9], anchos: [9.4, 9.4], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'VB VB', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_024: de Salamanca, acera este, paso 2
    { id: 'lomo_024', a: [463.7, -800.4], b: [458.3, -789.7], anchos: [6, 6], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P', alto: 'V', cables: true, contador: { x: 0.8 } },
      { pared: '#e9c3a4', carp: '#1f6e4a', bajo: 'V P', alto: 'V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
    ] },
    // lomo_025: de Salamanca, acera oeste, pasos 3-5
    { id: 'lomo_025', a: [454.0, -805.1], b: [457.4, -811.8], anchos: [2.2, 2.2, 5.5, 5.5, 2.2, 2.2], altos: [6.6, 6.6, 6.6, 0, 6.6, 4], casas: [
      { pared: '#e9c3a4', carp: '#1f6e4a', bajo: 'V P', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, contador: { x: 0.7 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'G:2.6 P', alto: 'V', contador: { x: 0.6 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'P V', alto: 'V', cables: true, contador: { x: 0.3 } },
      null,
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'V P', alto: 'V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, contador: { x: 0.5 } },
      { pared: '#e4cfc9', carp: '#1f6e4a', bajo: 'V P', cables: true, contador: { x: 0.3 } },
    ] },
    // lomo_026: de Salamanca, acera oeste, pasos 6-13
    { id: 'lomo_026', a: [469.9, -832.9], b: [491.9, -876.6], anchos: [4.5, 3.4, 3.4, 10.1, 7, 7, 11.5, 8.1, 8.1, 5.3, 5.3, 4.5], altos: [4, 4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4], casas: [
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'G:2.6 P', cables: true, contador: { x: 0.5 } },
      { pared: '#e9c3a4', carp: '#1f6e4a', bajo: 'G:2.6 P', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', contador: { x: 0.6 } },
      null,
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P', contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.2 } },
    ] },
    // lomo_027: de Salamanca, acera este, paso 1
    { id: 'lomo_027', a: [445.6, -765.4], b: [452.6, -779.2], anchos: [7.7, 7.7], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'VR P V', alto: 'VB VB', cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, contador: { x: 0.3 } },
    ] },
    // lomo_028: de Salamanca, acera oeste, paso 2
    { id: 'lomo_028', a: [453.9, -805.1], b: [448.6, -794.6], anchos: [11.8], altos: [6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'VB V V', cables: true, contador: { x: 0.4 } },
    ] },
    // lomo_029: de Salamanca, acera este, pasos 3-11
    { id: 'lomo_029', a: [459.1, -791.5], b: [501.5, -875.4], anchos: [9.1, 11.1, 7.3, 7.3, 10.7, 6.7, 5, 5, 7, 7, 11.5, 6.2], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.6 } },
      { pared: '#dd7d70', carp: '#4a3326', bajo: 'G:2.8 P V', contador: { x: 0.8 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'P V', cables: true, contador: { x: 0.6 } },
      { pared: '#dd7d70', carp: '#4a3326', bajo: 'P V', cables: true, contador: { x: 0.2 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'G:2.8 P V', contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      null,
    ] },
    // lomo_030: de Salamanca, acera este, pasos 12-13
    { id: 'lomo_030', a: [508.4, -889.6], b: [513.5, -899.8], anchos: [4.6, 6.8], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', alto: 'V', contador: { x: 0.6 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, contador: { x: 0.7 } },
    ] },
    // lomo_031: de Zamora, acera este, pasos 2-6
    { id: 'lomo_031', a: [555.0, -878.3], b: [529.6, -829.3], anchos: [12.8, 11.8, 9.9, 10.1, 10.6], altos: [9.4, 9.4, 9.4, 9.4, 9.4], casas: [
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'VB V VB V', cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V V V', contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V V V', contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V VB', contador: { x: 0.6 } },
    ] },
    // lomo_032: de Zamora, acera este, pasos 7-8
    { id: 'lomo_032', a: [505.4, -782.5], b: [495.1, -762.6], anchos: [11.2, 11.2], altos: [9.4, 4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'VB V VB', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.3 } },
    ] },
    // lomo_033: de Zamora, acera oeste, paso 2
    { id: 'lomo_033', a: [544.9, -883.5], b: [539.9, -873.7], anchos: [10.9], altos: [4], casas: [
      { pared: '#e9c3a4', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.6 } },
    ] },
    // lomo_034: de Zamora, acera oeste, pasos 4-8
    { id: 'lomo_034', a: [532.5, -859.3], b: [483.5, -764.8], anchos: [7.3, 10.1, 9.2, 9.2, 9.2, 9.2, 9.4, 9.4, 9.4, 9.4, 7.3, 7.3], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', alto: 'V V', contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V VB', contador: { x: 0.3 } },
    ] },
    // lomo_035: de José Alonso, acera oeste, pasos 1-2
    { id: 'lomo_035', a: [533.0, -740.0], b: [536.2, -747.4], anchos: [4.5, 4.5], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.6 P', cables: true, contador: { x: 0.4 } },
    ] },
    // lomo_036: de José Alonso, acera este, pasos 1-2
    { id: 'lomo_036', a: [540.6, -726.0], b: [547.3, -741.9], anchos: [13.6, 4.5], altos: [6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V V VB V', contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'V P', alto: 'V', contador: { x: 0.3 } },
    ] },
    // lomo_037: del León, acera este, pasos 4-9
    { id: 'lomo_037', a: [630.1, -792.4], b: [593.7, -728.5], anchos: [7.8, 7.8, 12, 10.5, 11.3, 11.6, 12.5], altos: [4, 4, 9.4, 9.4, 9.4, 9.4, 9.4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', alto: 'V V V', cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V VB V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'VB V V', cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'V V V', cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_038: del León, acera oeste, paso 10
    { id: 'lomo_038', a: [589.2, -739.1], b: [595.1, -749.6], anchos: [12], altos: [9.4], casas: [
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', alto: 'V V V', contador: { x: 0.7 } },
    ] },
    // lomo_039: del León, acera oeste, pasos 2-9
    { id: 'lomo_039', a: [631.3, -812.2], b: [586.2, -732.8], anchos: [6.3, 11.5, 7.8, 7.8, 12, 10.5, 11.3, 11.6, 12.5], altos: [0, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      null,
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'M:2.4 _ E:3.2 P M:2.2', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // lomo_040: del León, acera este, paso 10
    { id: 'lomo_040', a: [597.3, -734.5], b: [603.2, -745.0], anchos: [12], altos: [6.6], casas: [
      { pared: '#e9c3a4', carp: '#4a3326', bajo: 'V V P V', alto: 'VB V VB', cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_041: del León, acera oeste, paso 11
    { id: 'lomo_041', a: [575.1, -716.4], b: [571.9, -708.2], anchos: [8.8], altos: [6.6], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'VR P V', alto: 'V V', contador: { x: 0.8 } },
    ] },
    // lomo_042: Puerto Naos, acera norte, paso 3
    { id: 'lomo_042', a: [853.6, -284.0], b: [862.6, -292.0], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, contador: { x: 0.7 } },
    ] },
    // lomo_043: Puerto Naos, acera sur, paso 3
    { id: 'lomo_043', a: [855.6, -272.7], b: [869.1, -284.7], anchos: [18], altos: [0], casas: [
      null,
    ] },
    // lomo_044: de Agustín de la Hoz Betancort, acera sur, paso 1
    { id: 'lomo_044', a: [873.0, -236.2], b: [882.8, -244.3], anchos: [12.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'M:2.4 _ E:3.2 P M:2.2', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_045: el Claudiano, acera oeste, paso 1
    { id: 'lomo_045', a: [578.0, -229.4], b: [588.2, -247.4], anchos: [10.3, 10.3], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // lomo_046: el Claudiano, acera este, pasos 2-3
    { id: 'lomo_046', a: [598.9, -244.1], b: [608.7, -261.4], anchos: [10, 10], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, contador: { x: 0.5 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, contador: { x: 0.6 } },
    ] },
  ],
};
