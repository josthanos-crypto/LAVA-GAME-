/**
 * Fachadas dibujadas: el_charco, tanda 2 (40 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 186) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio, repartido al azar (siempre igual para la misma casa). Para hacerlas de verdad: skill
 * lava-game-fachadas y tools/fachadas_preparar.py, y sustituir cada línea. null = solar, no se dibuja.
 */

export default {
  nombre: 'el_charco patron 2',
  aceras: [
    // el_charco_060: la Andoriña, acera oeste, pasos 1-2
    { id: 'el_charco_060', a: [467.9, -31.9], b: [460.4, -51.5], anchos: [8.1, 8.1, 4.7], altos: [4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_061: la Andoriña, acera oeste, pasos 3-4
    { id: 'el_charco_061', a: [451.5, -73.8], b: [440.4, -100.3], anchos: [7.7, 10.5, 10.5], altos: [6.6, 6.6, 6.6], casas: [
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'VR P V _ G:2.8', alto: 'V VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'V V P V', alto: 'VB V VB', cables: true, contador: { x: 0.2 } },
    ] },
    // el_charco_062: la Andoriña, acera este, pasos 1-2
    { id: 'el_charco_062', a: [476.1, -35.3], b: [468.8, -54.7], anchos: [8, 8, 4.7], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_063: la Andoriña, acera este, pasos 3-4
    { id: 'el_charco_063', a: [459.4, -77.1], b: [448.5, -102.9], anchos: [7.7, 10.1, 10.1], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_064: de Cataluña, acera norte, paso 1
    { id: 'el_charco_064', a: [124.4, -121.3], b: [133.5, -122.8], anchos: [9.2], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_065: de Cataluña, acera sur, paso 2
    { id: 'el_charco_065', a: [159.0, -110.1], b: [147.2, -108.2], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_066: de Cataluña, acera norte, paso 3
    { id: 'el_charco_066', a: [134.6, -116.7], b: [157.2, -120.4], anchos: [7.6, 7.6, 7.6], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_067: de Cataluña, acera sur, paso 4
    { id: 'el_charco_067', a: [159.0, -110.1], b: [147.2, -108.2], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_068: de Cataluña, acera sur, paso 1
    { id: 'el_charco_068', a: [124.2, -105.1], b: [136.1, -107.0], anchos: [12], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_069: de Cataluña, acera norte, paso 2
    { id: 'el_charco_069', a: [157.2, -120.4], b: [145.5, -118.5], anchos: [11.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'M:2.4 _ E:3.2 P M:2.2', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_070: de Cataluña, acera sur, paso 3
    { id: 'el_charco_070', a: [144.0, -107.8], b: [155.9, -109.7], anchos: [12], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V _ G:2.8', alto: 'V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_071: de Cataluña, acera norte, paso 4
    { id: 'el_charco_071', a: [157.2, -120.4], b: [145.5, -118.5], anchos: [11.8], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_072: de Cataluña, acera sur, pasos 5-9
    { id: 'el_charco_072', a: [166.5, -110.9], b: [206.1, -117.2], anchos: [8.3, 5.9, 5.9, 6.7, 4.5, 9.1], altos: [4, 6.6, 4, 6.6, 6.6, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#2c4a7a', bajo: 'P V', alto: 'V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'P V', alto: 'V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.8 } },
    ] },
    // el_charco_073: Timanfaya, acera oeste, paso 1
    { id: 'el_charco_073', a: [337.1, -9.4], b: [337.3, -30.4], anchos: [10.5, 10.5], altos: [4, 4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_074: Timanfaya, acera este, pasos 2-4
    { id: 'el_charco_074', a: [345.6, -35.2], b: [345.0, -62.4], anchos: [9, 10.8, 7.5], altos: [4, 4, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V VB', cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_075: Timanfaya, acera este, paso 1
    { id: 'el_charco_075', a: [344.7, -8.9], b: [344.9, -30.3], anchos: [10.7, 10.7], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'V VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', alto: 'VB VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_076: Timanfaya, acera oeste, pasos 2-4
    { id: 'el_charco_076', a: [339.1, -35.2], b: [338.4, -67.5], anchos: [9.1, 10.6, 12.7], altos: [0, 6.6, 4], casas: [
      null,
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'VB VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_077: de Asturias, acera este, pasos 1-5
    { id: 'el_charco_077', a: [588.9, -69.0], b: [557.1, -29.9], anchos: [6.3, 8.9, 13.3, 9.6, 12.4], altos: [6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', alto: 'VB V V VB', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'VB V VB', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.2 } },
    ] },
    // el_charco_078: de Asturias, acera oeste, pasos 1-4
    { id: 'el_charco_078', a: [587.1, -83.4], b: [550.8, -38.8], anchos: [8.1, 8.1, 8.9, 13.3, 9.5, 9.5], altos: [6.6, 6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', alto: 'VB VB', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V V V VB', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', alto: 'V V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_079: Guanapay, acera oeste, paso 1
    { id: 'el_charco_079', a: [110.3, -45.5], b: [106.7, -63.4], anchos: [9.2, 9.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_080: Guanapay, acera este, paso 1
    { id: 'el_charco_080', a: [120.7, -41.8], b: [116.4, -63.3], anchos: [11, 11], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_081: Zonzamas, acera oeste, pasos 2-4
    { id: 'el_charco_081', a: [293.7, -53.3], b: [287.0, -26.2], anchos: [6, 10.6, 11.3], altos: [6.6, 4, 4], casas: [
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'P V', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_082: Zonzamas, acera este, paso 5
    { id: 'el_charco_082', a: [295.4, -21.3], b: [291.4, -5.0], anchos: [8.4, 8.4], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_083: Zonzamas, acera oeste, paso 1
    { id: 'el_charco_083', a: [298.4, -71.5], b: [295.4, -64.9], anchos: [7.3], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.5 } },
    ] },
    // el_charco_084: Zonzamas, acera este, pasos 2-4
    { id: 'el_charco_084', a: [305.5, -60.9], b: [296.3, -23.9], anchos: [8.1, 8.1, 10.6, 11.3], altos: [4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.8 } },
    ] },
    // el_charco_085: Zonzamas, acera oeste, paso 5
    { id: 'el_charco_085', a: [286.8, -23.4], b: [283.9, -11.8], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_086: el Requinto, acera sur, pasos 1-3
    { id: 'el_charco_086', a: [529.1, 25.3], b: [480.9, 54.4], anchos: [10.9, 10.9, 7.3, 7.3, 9.9, 9.9], altos: [4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_087: el Requinto, acera norte, pasos 1-3
    { id: 'el_charco_087', a: [523.7, 18.9], b: [474.8, 48.3], anchos: [10.3, 10.3, 7.3, 7.3, 11, 11], altos: [4, 4, 4, 4, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V _ G:3', alto: 'V V VB', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'VB VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // el_charco_088: Gomera, acera este, paso 1
    { id: 'el_charco_088', a: [231.7, -39.8], b: [223.1, -56.2], anchos: [9.2, 9.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_089: la Coruña, acera norte, pasos 2-6
    { id: 'el_charco_089', a: [485.1, 62.4], b: [524.8, 51.4], anchos: [9.6, 9.6, 9.6, 4.5, 11, 4, 4], altos: [4, 4, 6.6, 4, 4, 4, 0], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V V P V', alto: 'VB V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      null,
    ] },
    // el_charco_090: Orense, acera este, paso 2
    { id: 'el_charco_090', a: [459.7, 26.3], b: [463.6, 32.4], anchos: [7.2], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_091: Trinidad de León Perdomo, acera este, paso 1
    { id: 'el_charco_091', a: [218.9, -113.2], b: [221.8, -101.8], anchos: [11.8], altos: [6.6], casas: [
      { pared: '#efe6c8', carp: '#2c4a7a', bajo: 'M:2.4 _ E:3.2 P M:2.2', alto: 'V V V', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_092: Trinidad de León Perdomo, acera oeste, paso 1
    { id: 'el_charco_092', a: [206.3, -116.6], b: [210.2, -101.5], anchos: [7.8, 7.8], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'E:2 P', alto: 'V VB', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_093: del Norte, acera sur, pasos 1-4
    { id: 'el_charco_093', a: [183.1, -84.3], b: [143.4, -72.8], anchos: [4.5, 8.3, 8.3, 8, 8, 7.8, 7.8], altos: [6.6, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'V P', alto: 'V', cables: true, contador: { x: 0.8 } },
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', cables: true, contador: { x: 0.7 } },
      { pared: '#e6d3b8', carp: '#2c4a7a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // el_charco_094: del Norte, acera norte, paso 5
    { id: 'el_charco_094', a: [131.2, -80.9], b: [143.0, -83.5], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_095: del Norte, acera sur, paso 6
    { id: 'el_charco_095', a: [133.4, -67.9], b: [116.6, -64.1], anchos: [8.6, 8.6], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_096: del Norte, acera norte, pasos 1-4
    { id: 'el_charco_096', a: [210.1, -101.9], b: [140.8, -82.0], anchos: [8, 8, 8, 8.3, 8.3, 8, 8, 7.8, 7.8], altos: [6.6, 6.6, 6.6, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f0dd96', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f0dd96', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'VB V', cables: true, contador: { x: 0.6 } },
      { pared: '#f0dd96', carp: '#1f6e4a', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', cables: true, contador: { x: 0.7 } },
    ] },
    // el_charco_097: del Norte, acera sur, paso 5
    { id: 'el_charco_097', a: [133.9, -69.1], b: [145.6, -71.7], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'M:2.4 _ E:3.2 P M:2.2', cables: true, contador: { x: 0.4 } },
    ] },
    // el_charco_098: del Norte, acera norte, paso 6
    { id: 'el_charco_098', a: [130.6, -80.3], b: [112.8, -76.3], anchos: [9.1, 9.1], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.2 } },
    ] },
    // el_charco_099: de Albacete, acera este, paso 1
    { id: 'el_charco_099', a: [57.7, -70.6], b: [58.4, -64.2], anchos: [6.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#2c4a7a', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.5 } },
    ] },
  ],
};
