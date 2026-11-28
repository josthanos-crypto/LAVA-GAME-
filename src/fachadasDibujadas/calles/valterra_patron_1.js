/**
 * Fachadas dibujadas: valterra, tanda 1 (60 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 186) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio, repartido al azar (siempre igual para la misma casa). Para hacerlas de verdad: skill
 * lava-game-fachadas y tools/fachadas_preparar.py, y sustituir cada línea. null = solar, no se dibuja.
 */

export default {
  nombre: 'valterra patron 1',
  aceras: [
    // valterra_000: la Añaza, acera sur, pasos 1-3
    { id: 'valterra_000', a: [657.0, -25.4], b: [631.3, -46.3], anchos: [7.3, 7.3, 9.6, 8.9], altos: [4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_001: la Añaza, acera sur, paso 5
    { id: 'valterra_001', a: [623.3, -53.9], b: [611.9, -63.4], anchos: [7.4, 7.4], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', alto: 'VB VB', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_002: la Añaza, acera norte, paso 6
    { id: 'valterra_002', a: [610.2, -78.1], b: [625.4, -65.4], anchos: [9.9, 9.9], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V VB VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_003: la Añaza, acera norte, paso 5
    { id: 'valterra_003', a: [625.4, -65.3], b: [618.4, -71.1], anchos: [9.1], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_004: la Añaza, acera sur, paso 6
    { id: 'valterra_004', a: [603.6, -70.2], b: [612.8, -62.5], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_005: del Conde de Niebla, acera sur, paso 1
    { id: 'valterra_005', a: [-27.4, -182.7], b: [-42.8, -194.1], anchos: [9.6, 9.6], altos: [6.6, 6.6], casas: [
      { pared: '#e9c3a4', carp: '#f4f4f2', bajo: 'V V P V', alto: 'VB VB', cables: true, contador: { x: 0.7 } },
      { pared: '#e9c3a4', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_006: la Sotileza, acera este, pasos 1-2
    { id: 'valterra_006', a: [237.7, -371.8], b: [229.6, -334.3], anchos: [11.6, 11.6, 7.5, 7.5], altos: [6.6, 4, 4, 4], casas: [
      { pared: '#e9c3a4', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'VB V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_007: la Sotileza, acera este, pasos 6-10
    { id: 'valterra_007', a: [205.4, -251.6], b: [172.8, -143.2], anchos: [9, 9, 8.6, 8.6, 8.6, 8.6, 7.9, 7.9, 7.9, 7.9, 5.9, 5.9, 8.6, 8.6], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'P V', alto: 'V', cables: true, contador: { x: 0.8 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'VR P V', alto: 'VB VB', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'V P V', alto: 'VB V', cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_008: la Sotileza, acera oeste, pasos 5-7
    { id: 'valterra_008', a: [197.6, -258.3], b: [187.2, -223.9], anchos: [8.6, 13.5, 13.8], altos: [4, 4, 0], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      null,
    ] },
    // valterra_009: la Sotileza, acera oeste, pasos 8-10
    { id: 'valterra_009', a: [174.4, -180.1], b: [165.3, -150.0], anchos: [6.7, 11.9, 13], altos: [6.6, 4, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'VB VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V V V V', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_010: de Tarragona, acera oeste, paso 1
    { id: 'valterra_010', a: [328.3, -240.6], b: [323.9, -251.7], anchos: [12], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V V VB', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_011: de Tarragona, acera oeste, pasos 5-6
    { id: 'valterra_011', a: [287.3, -343.4], b: [280.6, -360.3], anchos: [4.5, 7.7, 7.7], altos: [4, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.6 P', cables: true, contador: { x: 0.5 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V VB', cables: true, contador: { x: 0.7 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_012: de Tarragona, acera oeste, pasos 9-11
    { id: 'valterra_012', a: [248.5, -447.3], b: [244.6, -457.4], anchos: [4.5, 23.6, 4.5], altos: [4, 0, 4], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'P V', cables: true, contador: { x: 0.7 } },
      null,
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_013: de Tarragona, acera este, pasos 2-5
    { id: 'valterra_013', a: [320.8, -284.4], b: [294.1, -353.2], anchos: [13.6, 8.7, 8.7, 9.5, 9.5, 8, 8, 8], altos: [6.6, 6.6, 6.6, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'VB V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2.6 P M:2.2', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2.6 P M:2.2', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2.6 P M:2.2', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_014: de Tarragona, acera este, pasos 9-10
    { id: 'valterra_014', a: [265.6, -427.6], b: [248.0, -472.7], anchos: [10.6, 10.6, 9.1, 9.1, 9.1], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_015: la Rosa, acera este, pasos 2-5
    { id: 'valterra_015', a: [367.6, -323.9], b: [331.1, -277.8], anchos: [18.8, 11.1, 10.7, 9.1, 9.1], altos: [0, 4, 6.6, 6.6, 6.6], casas: [
      null,
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#e2c079', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'VB V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.8 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', cables: true, contador: { x: 0.3 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_016: la Rosa, acera este, pasos 7-10
    { id: 'valterra_016', a: [318.1, -261.4], b: [284.7, -217.7], anchos: [4.5, 12.1, 9.5, 9.5, 10.9, 10.9], altos: [6.6, 6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:2 P', alto: 'V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.8 } },
      { pared: '#a9abad', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.5 } },
      { pared: '#e9c3a4', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'VB VB', cables: true, contador: { x: 0.8 } },
      { pared: '#e9c3a4', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#e9c3a4', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'VB VB V', cables: true, contador: { x: 0.6 } },
      { pared: '#e9c3a4', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'VB V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_017: la Rosa, acera oeste, pasos 2-5
    { id: 'valterra_017', a: [356.1, -323.0], b: [324.7, -283.4], anchos: [10.9, 11.1, 10.7, 8.9, 8.9], altos: [6.6, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_018: la Rosa, acera oeste, pasos 7-9
    { id: 'valterra_018', a: [316.6, -273.5], b: [294.4, -244.5], anchos: [10.7, 12.1, 13.8], altos: [6.6, 4, 0], casas: [
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
      null,
    ] },
    // valterra_019: Velázquez, acera sur, paso 1
    { id: 'valterra_019', a: [437.8, -411.2], b: [425.2, -415.2], anchos: [13.2], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V V VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_020: Velázquez, acera norte, paso 2
    { id: 'valterra_020', a: [411.4, -431.4], b: [418.0, -429.3], anchos: [6.9], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_021: Velázquez, acera sur, paso 3
    { id: 'valterra_021', a: [402.0, -424.0], b: [392.0, -427.2], anchos: [10.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_022: Velázquez, acera sur, pasos 5-6
    { id: 'valterra_022', a: [381.7, -430.4], b: [344.5, -442.9], anchos: [7.5, 7.5, 8.1, 8.1, 8.1], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_023: Velázquez, acera sur, pasos 8-14
    { id: 'valterra_023', a: [334.0, -446.1], b: [262.4, -471.1], anchos: [10.2, 11.5, 11.7, 7.1, 7.1, 7.2, 7.2, 13.7], altos: [6.6, 6.6, 4, 4, 4, 4, 4, 6.6], casas: [
      { pared: '#e4cfc9', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'VB V VB', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'VB VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:2 P', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', cables: true, contador: { x: 0.5 } },
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'E:2 P', cables: true, contador: { x: 0.5 } },
      { pared: '#a9abad', carp: '#f4f4f2', bajo: 'E:2 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V V V V', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_024: Velázquez, acera sur, paso 9
    { id: 'valterra_024', a: [321.2, -450.6], b: [334.0, -446.1], anchos: [13.6], altos: [4], casas: [
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_025: Velázquez, acera sur, paso 15
    { id: 'valterra_025', a: [251.9, -474.2], b: [257.0, -472.6], anchos: [5.3], altos: [4], casas: [
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'V P', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_026: Velázquez, acera sur, paso 16
    { id: 'valterra_026', a: [231.4, -478.6], b: [238.2, -476.5], anchos: [7.1], altos: [4], casas: [
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_027: Lérida, acera norte, pasos 1-2
    { id: 'valterra_027', a: [203.6, -394.6], b: [214.4, -391.5], anchos: [5.6, 5.6], altos: [6.6, 6.6], casas: [
      { pared: '#d9b996', carp: '#f4f4f2', bajo: 'E:2 P', alto: 'V', cables: true, contador: { x: 0.6 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'G:2.6 P', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_028: Lérida, acera sur, paso 3
    { id: 'valterra_028', a: [214.3, -380.7], b: [202.8, -384.0], anchos: [6, 6], altos: [6.6, 4], casas: [
      { pared: '#d9b996', carp: '#f4f4f2', bajo: 'G:2.6 P', alto: 'V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_029: Lérida, acera sur, pasos 1-2
    { id: 'valterra_029', a: [200.7, -384.6], b: [211.5, -381.5], anchos: [5.6, 5.6], altos: [9.4, 9.4], casas: [
      { pared: '#e9b99c', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V', cables: true, contador: { x: 0.7 } },
      { pared: '#e9b99c', carp: '#4a3326', bajo: 'E:2 P', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_030: Lérida, acera norte, pasos 3-4
    { id: 'valterra_030', a: [202.6, -394.3], b: [243.5, -382.5], anchos: [10.6, 10.6, 10.6, 10.6], altos: [9.4, 9.4, 9.4, 9.4], casas: [
      { pared: '#e9b99c', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V V', cables: true, contador: { x: 0.4 } },
      { pared: '#e9b99c', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'VB V VB', cables: true, contador: { x: 0.4 } },
      { pared: '#e9b99c', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V V V', cables: true, contador: { x: 0.7 } },
      { pared: '#e9b99c', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V VB V', cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_031: el Indio, acera oeste, pasos 2-5
    { id: 'valterra_031', a: [201.1, -157.1], b: [226.2, -190.2], anchos: [12.7, 9.8, 10.3, 8.8], altos: [4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_032: el Indio, acera este, pasos 2-8
    { id: 'valterra_032', a: [209.2, -150.4], b: [264.3, -223.0], anchos: [13.1, 9.8, 10.3, 8.8, 8.8, 8.8, 8.8, 9.7, 13.2], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_033: el Indio, acera oeste, paso 10
    { id: 'valterra_033', a: [268.1, -252.4], b: [262.2, -244.6], anchos: [9.9], altos: [0], casas: [
      null,
    ] },
    // valterra_034: el Malacabado, acera oeste, pasos 1-5
    { id: 'valterra_034', a: [539.0, -251.8], b: [583.6, -331.1], anchos: [7.7, 7.7, 7.7, 8.1, 8.1, 9.7, 9.7, 10.5, 10.5, 11.3], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_035: el Malacabado, acera este, pasos 4-5
    { id: 'valterra_035', a: [579.7, -304.7], b: [591.7, -326.2], anchos: [13.6, 11.1], altos: [6.6, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', alto: 'VB V V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_036: de Córdoba, acera norte, pasos 4-5
    { id: 'valterra_036', a: [98.4, -567.3], b: [72.4, -557.0], anchos: [6, 6, 8, 8], altos: [4, 4, 4, 6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'P V', cables: true, contador: { x: 0.6 } },
      { pared: '#dd7d70', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_037: de Córdoba, acera norte, paso 10
    { id: 'valterra_037', a: [9.4, -534.8], b: [-7.0, -529.0], anchos: [8.7, 8.7], altos: [6.6, 4], casas: [
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'VR P V', alto: 'V VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_038: de Vicente Vilas González, acera sur, paso 1
    { id: 'valterra_038', a: [197.6, -257.9], b: [178.1, -267.6], anchos: [10.9, 10.9], altos: [4, 4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_039: de Vicente Vilas González, acera sur, paso 2
    { id: 'valterra_039', a: [148.1, -281.2], b: [134.5, -284.9], anchos: [7.1, 7.1], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_040: de Vicente Vilas González, acera norte, paso 5
    { id: 'valterra_040', a: [94.4, -305.7], b: [99.9, -304.1], anchos: [5.7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_041: de Vicente Vilas González, acera norte, paso 2
    { id: 'valterra_041', a: [151.5, -290.8], b: [136.5, -294.9], anchos: [7.8, 7.8], altos: [6.6, 6.6], casas: [
      { pared: '#e9c3a4', carp: '#4a3326', bajo: 'E:2 P', alto: 'VB VB', cables: true, contador: { x: 0.5 } },
      { pared: '#e9c3a4', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_042: de Vicente Vilas González, acera norte, pasos 3-4
    { id: 'valterra_042', a: [127.9, -295.5], b: [109.6, -300.2], anchos: [8.7, 10.3], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_043: de Vicente Vilas González, acera sur, paso 5
    { id: 'valterra_043', a: [87.6, -297.0], b: [104.0, -292.3], anchos: [8.5, 8.5], altos: [6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'V VB', cables: true, contador: { x: 0.6 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_044: de Vicente Vilas González, acera norte, paso 6
    { id: 'valterra_044', a: [81.7, -314.5], b: [76.7, -317.8], anchos: [6.1], altos: [0], casas: [
      null,
    ] },
    // valterra_045: de la Costa Rica, acera oeste, paso 3
    { id: 'valterra_045', a: [-146.7, -374.2], b: [-138.5, -387.9], anchos: [8, 8], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_046: de la Costa Rica, acera este, paso 4
    { id: 'valterra_046', a: [-194.0, -277.7], b: [-203.9, -261.4], anchos: [9.5, 9.5], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_047: de la Costa Rica, acera este, paso 3
    { id: 'valterra_047', a: [-138.0, -369.0], b: [-128.7, -384.5], anchos: [9.1, 9.1], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', alto: 'VB V', cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_048: de la Costa Rica, acera oeste, paso 4
    { id: 'valterra_048', a: [-203.1, -283.2], b: [-211.7, -268.9], anchos: [8.3, 8.3], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_049: del Ingeniero Paz Peraza, acera sur, pasos 1-2
    { id: 'valterra_049', a: [322.3, -197.5], b: [376.6, -172.5], anchos: [8.8, 8.8, 8.8, 8.8, 8.1, 8.1, 8.1], altos: [6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'VB V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', alto: 'VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_050: de Oviedo, acera oeste, paso 5
    { id: 'valterra_050', a: [460.2, -201.6], b: [469.3, -217.7], anchos: [18.5], altos: [0], casas: [
      null,
    ] },
    // valterra_051: de Oviedo, acera oeste, pasos 1-4
    { id: 'valterra_051', a: [469.7, -217.4], b: [477.6, -231.6], anchos: [11.2, 11.2, 8.8, 8.8, 4.5, 4.5], altos: [6.6, 6.6, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V V V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V VB VB', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.6 } },
      { pared: '#b9b2a4', carp: '#4a3326', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_052: de Oviedo, acera este, paso 5
    { id: 'valterra_052', a: [469.0, -197.3], b: [476.1, -209.8], anchos: [7.2, 7.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_053: del Marqués de Comillas, acera oeste, paso 1
    { id: 'valterra_053', a: [350.1, -111.7], b: [353.0, -118.3], anchos: [7.2], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_054: del Marqués de Comillas, acera este, paso 2
    { id: 'valterra_054', a: [364.1, -122.3], b: [357.9, -108.1], anchos: [7.8, 7.8], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_055: del Marqués de Comillas, acera oeste, paso 3
    { id: 'valterra_055', a: [361.7, -137.8], b: [365.9, -147.9], anchos: [10.9], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_056: del Marqués de Comillas, acera este, paso 1
    { id: 'valterra_056', a: [357.8, -108.1], b: [360.8, -114.9], anchos: [7.4], altos: [4], casas: [
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_057: del Marqués de Comillas, acera oeste, paso 2
    { id: 'valterra_057', a: [359.6, -134.0], b: [349.9, -111.8], anchos: [8.1, 8.1, 8.1], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_058: del Marqués de Comillas, acera este, paso 3
    { id: 'valterra_058', a: [369.3, -133.4], b: [374.0, -144.5], anchos: [12], altos: [6.6], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_059: de Extremadura, acera norte, paso 1
    { id: 'valterra_059', a: [699.1, -141.9], b: [721.5, -140.0], anchos: [11.2, 11.2], altos: [9.4, 9.4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.6 } },
    ] },
  ],
};
