/**
 * Fachadas dibujadas: el_charco, tanda 1 (60 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 186) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio, repartido al azar (siempre igual para la misma casa). Para hacerlas de verdad: skill
 * lava-game-fachadas y tools/fachadas_preparar.py, y sustituir cada línea. null = solar, no se dibuja.
 */

export default {
  nombre: 'el_charco patron 1',
  aceras: [
    // el_charco_000: de Jacinto Borges Díaz, acera norte, pasos 16-17
    { id: 'el_charco_000', a: [293.2, -3.5], b: [336.9, -8.4], anchos: [10.9, 10.9, 11.1, 11.1], altos: [6.6, 6.6, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'V V V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'VB V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_001: de Jacinto Borges Díaz, acera norte, paso 19
    { id: 'el_charco_001', a: [345.4, -8.8], b: [360.0, -10.2], anchos: [7.3, 7.3], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_002: la Palma, acera sur, paso 1
    { id: 'el_charco_002', a: [476.6, -111.1], b: [448.6, -102.8], anchos: [9.7, 9.7, 9.7], altos: [6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', alto: 'V V VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'VB VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V VB', cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_003: la Palma, acera norte, paso 2
    { id: 'el_charco_003', a: [451.4, -113.5], b: [465.6, -117.7], anchos: [7.4, 7.4], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_004: la Palma, acera sur, pasos 4-5
    { id: 'el_charco_004', a: [440.9, -100.2], b: [413.1, -93.0], anchos: [9.1, 9.9, 9.9], altos: [4, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V VB', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V _ G:3', alto: 'V VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_005: la Palma, acera norte, pasos 6-8
    { id: 'el_charco_005', a: [403.9, -98.2], b: [366.9, -87.1], anchos: [12.6, 7.5, 7.5, 11], altos: [0, 4, 4, 4], casas: [
      null,
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_006: la Palma, acera sur, pasos 9-10
    { id: 'el_charco_006', a: [382.7, -77.8], b: [352.9, -69.3], anchos: [8.3, 8.3, 8.3, 6.2], altos: [4, 4, 4, 0], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#2c4a7a', bajo: 'VR P V', cables: true, contador: { x: 0.8 } },
      null,
    ] },
    // el_charco_007: la Palma, acera norte, paso 11
    { id: 'el_charco_007', a: [316.0, -72.2], b: [336.7, -78.6], anchos: [10.8, 10.8], altos: [4, 4], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_008: la Palma, acera sur, pasos 12-13
    { id: 'el_charco_008', a: [329.8, -67.4], b: [304.9, -59.8], anchos: [12, 7.1, 7.1], altos: [4, 4, 4], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_009: la Palma, acera norte, paso 1
    { id: 'el_charco_009', a: [465.8, -117.7], b: [454.3, -114.3], anchos: [11.9], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_010: la Palma, acera sur, paso 2
    { id: 'el_charco_010', a: [448.6, -102.9], b: [465.6, -107.9], anchos: [8.8, 8.8], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_011: la Palma, acera sur, paso 3
    { id: 'el_charco_011', a: [431.4, -97.8], b: [440.9, -100.2], anchos: [9.8], altos: [4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_012: la Palma, acera norte, pasos 4-5
    { id: 'el_charco_012', a: [441.4, -110.5], b: [414.1, -103.4], anchos: [12.1, 8.1, 8.1], altos: [4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_013: la Palma, acera sur, paso 7
    { id: 'el_charco_013', a: [387.1, -84.3], b: [395.0, -86.7], anchos: [8.2], altos: [4], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_014: la Palma, acera sur, paso 8
    { id: 'el_charco_014', a: [362.4, -77.1], b: [381.7, -82.6], anchos: [10.1, 10.1], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_015: la Palma, acera norte, paso 9
    { id: 'el_charco_015', a: [373.2, -89.9], b: [365.7, -87.6], anchos: [7.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_016: la Palma, acera sur, paso 11
    { id: 'el_charco_016', a: [318.9, -62.9], b: [335.5, -68.0], anchos: [8.7, 8.7], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_017: la Palma, acera norte, pasos 12-13
    { id: 'el_charco_017', a: [336.7, -78.6], b: [292.0, -64.8], anchos: [10.9, 10.9, 8.3, 8.3, 8.3], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_018: de Pérez Galdós, acera norte, pasos 1-2
    { id: 'el_charco_018', a: [90.0, -23.4], b: [112.6, -36.4], anchos: [9, 8.5, 8.5], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.1 P M:2.2', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.1 P M:2.2', cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_019: de Pérez Galdós, acera sur, paso 3
    { id: 'el_charco_019', a: [137.0, -37.3], b: [126.7, -31.2], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.2 } },
    ] },
    // el_charco_020: de Pérez Galdós, acera norte, pasos 4-11
    { id: 'el_charco_020', a: [121.9, -40.3], b: [184.7, -77.2], anchos: [7.7, 7.7, 9.4, 10.2, 10.2, 10.7, 10.7, 10.5, 7.3, 8.1, 4.5], altos: [4, 4, 4, 4, 4, 4, 4, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#e6d3b8', carp: '#2c4a7a', bajo: 'E:2.7 P M:2.2', alto: 'VB V', cables: true, contador: { x: 0.3 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'E:2 P', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_021: de Pérez Galdós, acera sur, paso 13
    { id: 'el_charco_021', a: [237.3, -99.3], b: [227.1, -92.9], anchos: [12], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V V V', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_022: de Pérez Galdós, acera norte, pasos 14-19
    { id: 'el_charco_022', a: [227.1, -101.6], b: [271.1, -143.5], anchos: [10.4, 7.2, 5.7, 13.7, 7.4, 7.4, 9], altos: [6.6, 6.6, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'E:3.2 P M:2.2', alto: 'V V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'VB VB', cables: true, contador: { x: 0.4 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_023: de Pérez Galdós, acera sur, paso 2
    { id: 'el_charco_023', a: [104.0, -17.2], b: [113.3, -22.7], anchos: [10.8], altos: [6.6], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'VB V V', cables: true, contador: { x: 0.8 } },
    ] },
    // el_charco_024: de Pérez Galdós, acera norte, paso 3
    { id: 'el_charco_024', a: [131.1, -47.3], b: [121.7, -41.7], anchos: [11], altos: [4], casas: [
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_025: de Pérez Galdós, acera sur, pasos 4-5
    { id: 'el_charco_025', a: [134.2, -36.0], b: [148.3, -44.4], anchos: [7, 9.4], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.8 } },
    ] },
    // el_charco_026: de Pérez Galdós, acera sur, pasos 7-10
    { id: 'el_charco_026', a: [175.3, -62.7], b: [202.0, -78.3], anchos: [9.4, 10.5, 7.3, 4.5], altos: [4, 4, 0, 0], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.3 } },
      null,
      null,
    ] },
    // el_charco_027: de Pérez Galdós, acera sur, pasos 11-12
    { id: 'el_charco_027', a: [209.4, -81.8], b: [221.4, -89.4], anchos: [5.3, 8.9], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#dd7d70', carp: '#2c4a7a', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_028: de Pérez Galdós, acera norte, paso 13
    { id: 'el_charco_028', a: [232.6, -106.8], b: [222.6, -100.5], anchos: [11.7], altos: [4], casas: [
      { pared: '#dd7d70', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.8 } },
    ] },
    // el_charco_029: de Pérez Galdós, acera sur, pasos 14-16
    { id: 'el_charco_029', a: [232.3, -96.3], b: [248.9, -106.8], anchos: [8.8, 7.3, 4.5], altos: [6.6, 6.6, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'VB VB', cables: true, contador: { x: 0.6 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:2 P', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.2 } },
      { pared: '#a9abad', carp: '#2c4a7a', bajo: 'E:2 P', cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_030: de Pérez Galdós, acera este, pasos 18-21
    { id: 'el_charco_030', a: [263.2, -119.6], b: [307.9, -180.1], anchos: [7.4, 7.4, 7.8, 7.8, 10.1, 10.1, 24.7], altos: [6.6, 6.6, 6.6, 6.6, 4, 4, 0], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:2 P', alto: 'VB VB', cables: true, contador: { x: 0.3 } },
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
      null,
    ] },
    // el_charco_031: el Sarambeque, acera este, pasos 1-2
    { id: 'el_charco_031', a: [405.0, -152.9], b: [409.2, -125.7], anchos: [11.7, 7.9, 7.9], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
    ] },
    // el_charco_032: el Sarambeque, acera oeste, paso 3
    { id: 'el_charco_032', a: [401.4, -111.7], b: [399.6, -123.5], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_033: el Sarambeque, acera este, paso 4
    { id: 'el_charco_033', a: [411.1, -119.6], b: [413.6, -103.2], anchos: [8.3, 8.3], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_034: el Sarambeque, acera este, paso 6
    { id: 'el_charco_034', a: [413.4, -93.2], b: [413.7, -79.3], anchos: [13.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_035: el Sarambeque, acera oeste, paso 7
    { id: 'el_charco_035', a: [396.9, -70.1], b: [396.6, -85.5], anchos: [7.7, 7.7], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_036: el Sarambeque, acera este, pasos 10-11
    { id: 'el_charco_036', a: [413.3, -45.6], b: [415.3, -29.2], anchos: [4.7, 11.9], altos: [0, 4], casas: [
      null,
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_037: el Sarambeque, acera oeste, pasos 1-2
    { id: 'el_charco_037', a: [394.5, -155.6], b: [399.4, -124.2], anchos: [7.9, 7.9, 7.9, 7.9], altos: [6.6, 6.6, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_038: el Sarambeque, acera este, paso 3
    { id: 'el_charco_038', a: [412.0, -113.3], b: [410.2, -125.2], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_039: el Sarambeque, acera oeste, paso 4
    { id: 'el_charco_039', a: [400.5, -117.9], b: [403.6, -97.8], anchos: [10.2, 10.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_040: el Sarambeque, acera este, pasos 7-8
    { id: 'el_charco_040', a: [413.8, -78.6], b: [414.1, -64.3], anchos: [6.6, 7.7], altos: [0, 6.6], casas: [
      null,
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V VB', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_041: el Sarambeque, acera oeste, pasos 9-10
    { id: 'el_charco_041', a: [405.4, -65.8], b: [402.5, -44.7], anchos: [9.7, 11.5], altos: [4, 0], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      null,
    ] },
    // el_charco_042: el Sarambeque, acera oeste, paso 11
    { id: 'el_charco_042', a: [405.3, -34.4], b: [406.5, -27.5], anchos: [7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_043: el Carenero, acera oeste, pasos 3-4
    { id: 'el_charco_043', a: [535.8, 37.2], b: [527.0, 26.2], anchos: [10, 4.5], altos: [0, 4], casas: [
      null,
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.6 P', cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_044: el Carenero, acera oeste, paso 7
    { id: 'el_charco_044', a: [523.2, 18.0], b: [515.7, 9.0], anchos: [11.7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_045: el Carenero, acera este, paso 1
    { id: 'el_charco_045', a: [569.7, 58.5], b: [564.8, 53.3], anchos: [7.1], altos: [0], casas: [
      null,
    ] },
    // el_charco_046: el Carenero, acera este, pasos 3-4
    { id: 'el_charco_046', a: [541.1, 25.8], b: [533.1, 15.7], anchos: [4.5, 8.6], altos: [4, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_047: el Carenero, acera oeste, paso 5
    { id: 'el_charco_047', a: [529.1, 24.8], b: [537.7, 35.6], anchos: [13.8], altos: [6.6], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'V V P V', alto: 'V V V V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_048: el Carenero, acera este, pasos 6-7
    { id: 'el_charco_048', a: [541.4, 25.6], b: [522.9, 3.5], anchos: [8.8, 8.8, 11.2], altos: [6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.8 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'V V V', cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_049: Fuerteventura, acera este, paso 1
    { id: 'el_charco_049', a: [261.3, -106.6], b: [263.3, -94.4], anchos: [6.2, 6.2], altos: [4, 0], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      null,
    ] },
    // el_charco_050: Fuerteventura, acera este, paso 2
    { id: 'el_charco_050', a: [264.4, -82.8], b: [268.5, -57.8], anchos: [8.5, 8.5, 8.5], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_051: Fuerteventura, acera oeste, paso 4
    { id: 'el_charco_051', a: [262.5, -33.2], b: [262.1, -42.0], anchos: [8.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_052: Fuerteventura, acera este, paso 5
    { id: 'el_charco_052', a: [271.0, -50.3], b: [272.9, -40.5], anchos: [10], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_053: Fuerteventura, acera oeste, pasos 1-2
    { id: 'el_charco_053', a: [251.3, -105.4], b: [258.7, -60.5], anchos: [7.9, 7.9, 7.9, 10.8, 10.8], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.2 } },
    ] },
    // el_charco_054: Fuerteventura, acera este, paso 4
    { id: 'el_charco_054', a: [272.1, -28.6], b: [271.6, -39.3], anchos: [10.7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_055: Fuerteventura, acera oeste, paso 5
    { id: 'el_charco_055', a: [260.6, -50.3], b: [263.7, -34.5], anchos: [8, 8], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_056: del Ingeniero Paz Peraza, acera oeste, paso 1
    { id: 'el_charco_056', a: [503.0, -72.6], b: [499.0, -77.8], anchos: [6.6], altos: [9.4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'VB V', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_057: del Ingeniero Paz Peraza, acera este, paso 1
    { id: 'el_charco_057', a: [513.6, -83.6], b: [507.7, -91.3], anchos: [9.8], altos: [9.4], casas: [
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'VB VB VB', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_058: el Salto, acera este, paso 1
    { id: 'el_charco_058', a: [173.8, -60.7], b: [174.9, -54.1], anchos: [6.7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_059: el Salto, acera oeste, paso 1
    { id: 'el_charco_059', a: [143.9, -71.5], b: [146.5, -55.2], anchos: [8.2, 8.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
    ] },
  ],
};
