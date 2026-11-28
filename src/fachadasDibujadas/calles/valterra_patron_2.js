/**
 * Fachadas dibujadas: valterra, tanda 2 (57 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 186) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio, repartido al azar (siempre igual para la misma casa). Para hacerlas de verdad: skill
 * lava-game-fachadas y tools/fachadas_preparar.py, y sustituir cada línea. null = solar, no se dibuja.
 */

export default {
  nombre: 'valterra patron 2',
  aceras: [
    // valterra_060: de Extremadura, acera sur, pasos 7-8
    { id: 'valterra_060', a: [604.1, -198.4], b: [592.7, -205.0], anchos: [7.8, 5.4], altos: [6.6, 9.4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_061: de Extremadura, acera sur, paso 10
    { id: 'valterra_061', a: [535.2, -235.9], b: [519.7, -244.7], anchos: [8.9, 8.9], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', alto: 'V VB', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_062: de Extremadura, acera norte, paso 2
    { id: 'valterra_062', a: [750.3, -144.2], b: [739.1, -143.0], anchos: [11.2], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V V VB', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_063: de Extremadura, acera sur, paso 3
    { id: 'valterra_063', a: [726.7, -119.5], b: [738.1, -120.7], anchos: [11.4], altos: [9.4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', alto: 'VB V VB', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_064: de Extremadura, acera norte, paso 5
    { id: 'valterra_064', a: [704.6, -139.3], b: [697.9, -144.8], anchos: [8.7], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_065: de Extremadura, acera norte, paso 7
    { id: 'valterra_065', a: [617.8, -206.3], b: [599.7, -216.9], anchos: [10.5, 10.5], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'VB V V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'VB VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_066: de Extremadura, acera norte, paso 10
    { id: 'valterra_066', a: [538.5, -252.2], b: [527.7, -258.3], anchos: [12.4], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_067: de Adolfo Topham Martinón, acera oeste, pasos 1-4
    { id: 'valterra_067', a: [520.3, -262.4], b: [563.4, -338.9], anchos: [9.5, 9.5, 9.5, 9.4, 9.4, 7.3, 7.3, 8.6, 8.6, 8.6], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_068: de Adolfo Topham Martinón, acera oeste, pasos 5-8
    { id: 'valterra_068', a: [576.3, -359.7], b: [619.9, -437.1], anchos: [7.4, 7.4, 8.1, 8.1, 8.1, 8.1, 10.1, 10.1, 10.1, 11.1], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_069: de Adolfo Topham Martinón, acera este, pasos 1-4
    { id: 'valterra_069', a: [527.9, -258.4], b: [570.8, -334.7], anchos: [9.5, 9.5, 9.5, 9.4, 9.4, 7.3, 7.3, 8.6, 8.6, 8.6], altos: [4, 4, 4, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_070: de Adolfo Topham Martinón, acera este, pasos 5-8
    { id: 'valterra_070', a: [582.6, -354.7], b: [627.0, -433.4], anchos: [8.1, 8.1, 8.1, 8.1, 8.1, 8.1, 10.1, 10.1, 10.1, 11.4], altos: [6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', alto: 'VB V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', alto: 'VB VB V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V V VB', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'VB V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_071: de Badajoz, acera oeste, paso 1
    { id: 'valterra_071', a: [354.5, -349.2], b: [360.0, -365.8], anchos: [8.7, 8.7], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_072: de Badajoz, acera este, paso 1
    { id: 'valterra_072', a: [362.2, -345.5], b: [368.7, -364.5], anchos: [10.1, 10.1], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_073: de Barcelona, acera oeste, pasos 2-3
    { id: 'valterra_073', a: [334.2, -446.1], b: [326.9, -424.0], anchos: [13.9, 9.4], altos: [6.6, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V VB V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_074: de Barcelona, acera este, paso 3
    { id: 'valterra_074', a: [336.4, -419.4], b: [340.2, -430.8], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_075: el Júpiter, acera este, paso 1
    { id: 'valterra_075', a: [129.2, -264.6], b: [125.7, -253.1], anchos: [12], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_076: el Júpiter, acera oeste, paso 1
    { id: 'valterra_076', a: [121.4, -267.1], b: [117.9, -255.5], anchos: [12.1], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_077: Neptuno, acera norte, pasos 1-2
    { id: 'valterra_077', a: [101.8, -385.0], b: [147.1, -370.8], anchos: [10.5, 10.5, 8.8, 8.8, 8.8], altos: [9.4, 9.4, 4, 4, 4], casas: [
      { pared: '#e9b99c', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#e9b99c', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V VB', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_078: Neptuno, acera norte, paso 3
    { id: 'valterra_078', a: [156.5, -368.6], b: [171.5, -364.0], anchos: [7.8, 7.8], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_079: Neptuno, acera sur, paso 4
    { id: 'valterra_079', a: [169.1, -355.3], b: [154.3, -359.9], anchos: [7.7, 7.7], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_080: Neptuno, acera sur, paso 1
    { id: 'valterra_080', a: [94.4, -377.8], b: [118.0, -370.0], anchos: [8.3, 8.3, 8.3], altos: [9.4, 9.4, 9.4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_081: Neptuno, acera sur, paso 2
    { id: 'valterra_081', a: [127.0, -367.5], b: [135.2, -365.3], anchos: [8.5], altos: [9.4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_082: Neptuno, acera sur, paso 3
    { id: 'valterra_082', a: [154.3, -359.9], b: [169.1, -355.3], anchos: [7.7, 7.7], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_083: Neptuno, acera norte, paso 4
    { id: 'valterra_083', a: [171.5, -364.0], b: [156.5, -368.6], anchos: [7.8, 7.8], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V V', cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_084: la Mercedes, acera oeste, pasos 2-3
    { id: 'valterra_084', a: [665.9, -264.5], b: [652.5, -248.0], anchos: [10.6, 10.6], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_085: Gerona, acera norte, paso 1
    { id: 'valterra_085', a: [305.6, -339.3], b: [299.2, -338.8], anchos: [6.4], altos: [9.4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_086: de Colón, acera sur, paso 1
    { id: 'valterra_086', a: [303.2, -191.4], b: [287.4, -204.2], anchos: [10.2, 10.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_087: de Colón, acera norte, paso 1
    { id: 'valterra_087', a: [308.5, -199.4], b: [296.6, -209.0], anchos: [7.6, 7.6], altos: [6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V VB', cables: true, contador: { x: 0.3 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'V P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_088: Artemisa, acera oeste, pasos 1-2
    { id: 'valterra_088', a: [42.2, -213.4], b: [61.3, -253.6], anchos: [9.5, 9.5, 9.5, 8, 8], altos: [6.6, 6.6, 6.6, 9.4, 9.4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'VR P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_089: Artemisa, acera este, paso 1
    { id: 'valterra_089', a: [57.6, -213.0], b: [63.8, -226.1], anchos: [7.2, 7.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_090: de Víctor Fernández, acera norte, paso 1
    { id: 'valterra_090', a: [425.8, -345.1], b: [437.9, -338.4], anchos: [13.9], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'V VB V V', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_091: de Víctor Fernández, acera sur, paso 1
    { id: 'valterra_091', a: [416.2, -340.3], b: [433.6, -330.7], anchos: [9.9, 9.9], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_092: de Jerez, acera oeste, paso 3
    { id: 'valterra_092', a: [-140.3, -740.6], b: [-147.9, -757.3], anchos: [9.2, 9.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_093: de Jerez, acera este, paso 4
    { id: 'valterra_093', a: [-129.2, -745.1], b: [-125.9, -737.8], anchos: [8.1], altos: [0], casas: [
      null,
    ] },
    // valterra_094: de Jerez, acera oeste, paso 2
    { id: 'valterra_094', a: [-147.9, -757.3], b: [-145.1, -751.1], anchos: [6.8], altos: [4], casas: [
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_095: de Jerez, acera este, paso 3
    { id: 'valterra_095', a: [-132.0, -750.8], b: [-136.5, -760.8], anchos: [11], altos: [4], casas: [
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.8 } },
    ] },
    // valterra_096: de Jerez, acera oeste, paso 5
    { id: 'valterra_096', a: [-120.9, -700.8], b: [-117.6, -693.3], anchos: [8.2], altos: [0], casas: [
      null,
    ] },
    // valterra_097: de la Ronda, acera oeste, paso 1
    { id: 'valterra_097', a: [1.3, -591.0], b: [-2.1, -600.9], anchos: [10.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_098: de la Ronda, acera este, paso 1
    { id: 'valterra_098', a: [9.2, -594.4], b: [5.9, -604.3], anchos: [10.5], altos: [4], casas: [
      { pared: '#a9abad', carp: '#f4f4f2', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_099: Apolo, acera sur, paso 2
    { id: 'valterra_099', a: [91.6, -240.5], b: [73.2, -246.0], anchos: [9.6, 9.6], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_100: Apolo, acera sur, paso 5
    { id: 'valterra_100', a: [52.7, -259.2], b: [42.5, -265.6], anchos: [12], altos: [6.6], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V VB VB', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_101: Apolo, acera norte, pasos 1-2
    { id: 'valterra_101', a: [115.1, -245.6], b: [86.7, -254.0], anchos: [8.1, 8.1, 13.5], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_102: Apolo, acera sur, paso 3
    { id: 'valterra_102', a: [73.1, -245.8], b: [85.0, -242.2], anchos: [12.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_103: Apolo, acera norte, paso 4
    { id: 'valterra_103', a: [94.9, -251.6], b: [86.7, -254.0], anchos: [8.6], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_104: del Puerto Rico, acera norte, paso 1
    { id: 'valterra_104', a: [-256.8, -417.4], b: [-244.1, -405.6], anchos: [8.7, 8.7], altos: [9.4, 9.4], casas: [
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'VB V', cables: true, contador: { x: 0.4 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V VB', cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_105: del Puerto Rico, acera sur, paso 3
    { id: 'valterra_105', a: [-239.4, -380.6], b: [-254.5, -389.5], anchos: [8.8, 8.8], altos: [6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_106: del Puerto Rico, acera norte, paso 2
    { id: 'valterra_106', a: [-226.4, -400.7], b: [-231.6, -403.8], anchos: [6], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V', cables: true, contador: { x: 0.2 } },
    ] },
    // valterra_107: de Clavijo y Fajardo, acera oeste, paso 1
    { id: 'valterra_107', a: [441.7, -307.2], b: [449.5, -321.4], anchos: [8.1, 8.1], altos: [9.4, 9.4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2.7 P M:2.2', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:2.7 P M:2.2', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_108: de Clavijo y Fajardo, acera oeste, paso 5
    { id: 'valterra_108', a: [501.3, -416.7], b: [509.0, -431.2], anchos: [8.2, 8.2], altos: [9.4, 9.4], casas: [
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_109: de Clavijo y Fajardo, acera este, paso 1
    { id: 'valterra_109', a: [452.2, -301.6], b: [462.1, -319.7], anchos: [10.4, 10.4], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V V V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_110: de Clavijo y Fajardo, acera este, pasos 4-5
    { id: 'valterra_110', a: [507.4, -398.4], b: [522.6, -425.3], anchos: [8.3, 8.3, 7.2, 7.2], altos: [6.6, 6.6, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'VB V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
    ] },
    // valterra_111: de Francisco Fernández Bethencourt, acera oeste, pasos 1-4
    { id: 'valterra_111', a: [501.3, -272.8], b: [530.9, -326.0], anchos: [11.2, 11.2, 12.1, 12.4, 14], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_112: de Francisco Fernández Bethencourt, acera oeste, pasos 7-10
    { id: 'valterra_112', a: [557.0, -370.1], b: [600.8, -448.4], anchos: [7.4, 7.4, 13.3, 8, 8, 8, 8, 9.9, 9.9, 9.9], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // valterra_113: de Francisco Fernández Bethencourt, acera este, pasos 1-4
    { id: 'valterra_113', a: [509.2, -268.9], b: [538.6, -321.7], anchos: [11, 11, 12.1, 12.4, 14], altos: [6.6, 6.6, 4, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'VB V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
    ] },
    // valterra_114: de Francisco Fernández Bethencourt, acera este, pasos 6-10
    { id: 'valterra_114', a: [563.9, -366.7], b: [607.5, -444.6], anchos: [7, 7.5, 13.3, 8, 8, 8, 8, 9.9, 9.9, 9.9], altos: [6.6, 4, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V VB VB V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V VB', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V VB VB', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // valterra_115: de Benito Pérez Armas, acera oeste, pasos 1-4
    { id: 'valterra_115', a: [468.2, -301.1], b: [508.2, -374.2], anchos: [7.6, 7.6, 7.6, 9.6, 9.6, 9.6, 9.8, 9.8, 11.9], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.3 } },
    ] },
    // valterra_116: de Benito Pérez Armas, acera este, pasos 1-4
    { id: 'valterra_116', a: [471.8, -290.5], b: [514.5, -368.7], anchos: [10.1, 10.1, 10.1, 9.6, 9.6, 9.6, 9.8, 9.8, 10.1], altos: [6.6, 6.6, 6.6, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', alto: 'V VB V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', alto: 'VB V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', alto: 'VB V V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
    ] },
  ],
};
