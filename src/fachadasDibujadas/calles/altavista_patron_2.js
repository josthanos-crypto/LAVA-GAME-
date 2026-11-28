/**
 * Fachadas dibujadas: Altavista, tercera tanda, parte 2 (33 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 190) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio (casa terrera con garaje y carpintería verde o marrón), repartido al azar pero siempre igual para la
 * misma casa. Para hacerlas de verdad: skill lava-game-fachadas y tools/fachadas_preparar.py. null = solar.
 */

export default {
  nombre: 'altavista patron 2',
  aceras: [
    // altavista3_060: De Ángel Ganivet, acera sur, paso 12
    { id: 'altavista3_060', a: [-42.9, -987.9], b: [-56.7, -982.2], anchos: [7.5, 7.5], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.2 } },
    ] },
    // altavista3_061: De Ángel Ganivet, acera norte, pasos 1-4
    { id: 'altavista3_061', a: [133.9, -1070.3], b: [87.7, -1051.7], anchos: [6.9, 6.9, 8.1, 8.1, 7.9, 7.9, 4.5], altos: [4, 4, 4, 4, 4, 4, 6.6], casas: [
      { pared: '#a9abad', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', alto: 'V', cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_062: De Ángel Ganivet, acera norte, pasos 6-11
    { id: 'altavista3_062', a: [81.1, -1049.3], b: [14.5, -1022.5], anchos: [7.8, 7.8, 7.8, 7.4, 7.4, 11.6, 9.3, 8.1, 8.1, 8.1, 8.1, 4.5], altos: [4, 4, 4, 4, 4, 6.6, 4, 4, 4, 4, 4, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'V V P V', alto: 'V VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', alto: 'V', cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_063: de Honduras, acera norte, paso 3
    { id: 'altavista3_063', a: [-94.3, -1140.2], b: [-77.5, -1147.5], anchos: [9.2, 9.2], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_064: de Honduras, acera norte, paso 5
    { id: 'altavista3_064', a: [-70.5, -1149.9], b: [-63.9, -1152.8], anchos: [7.2], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_065: de Juan Sebastián el Cano, acera norte, paso 11
    { id: 'altavista3_065', a: [-32.0, -929.6], b: [-26.0, -932.5], anchos: [6.7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_066: de Juan Sebastián el Cano, acera sur, paso 11
    { id: 'altavista3_066', a: [-27.8, -919.1], b: [-21.1, -922.3], anchos: [3.7, 3.7], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'P V', cables: true, contador: { x: 0.6 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_067: Garcilaso de la Vega, acera oeste, pasos 2-3
    { id: 'altavista3_067', a: [212.1, -970.4], b: [215.7, -991.8], anchos: [13.8, 7.9], altos: [4, 0], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.5 } },
      null,
    ] },
    // altavista3_068: Garcilaso de la Vega, acera oeste, pasos 4-8
    { id: 'altavista3_068', a: [219.4, -1015.6], b: [227.9, -1069.1], anchos: [7.3, 9.1, 9.1, 6, 6, 4.5, 7.1, 7.1], altos: [0, 4, 4, 4, 4, 4, 4, 4], casas: [
      null,
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:2.6 P', cables: true, contador: { x: 0.6 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.8 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_069: Garcilaso de la Vega, acera oeste, pasos 9-13
    { id: 'altavista3_069', a: [228.0, -1069.6], b: [234.1, -1110.5], anchos: [11.8, 8.7, 8.2, 8, 4.8], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_070: Garcilaso de la Vega, acera oeste, paso 14
    { id: 'altavista3_070', a: [234.8, -1111.0], b: [236.4, -1121.6], anchos: [10.7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_071: Garcilaso de la Vega, acera este, paso 1
    { id: 'altavista3_071', a: [218.1, -942.8], b: [222.4, -969.1], anchos: [13.3, 13.3], altos: [6.6, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P V _ V', alto: 'V V VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_072: Garcilaso de la Vega, acera este, pasos 2-3
    { id: 'altavista3_072', a: [223.9, -977.6], b: [226.0, -990.5], anchos: [2.4, 2.4, 8.3], altos: [4, 0, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      null,
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_073: Garcilaso de la Vega, acera este, pasos 4-5
    { id: 'altavista3_073', a: [230.0, -1015.4], b: [233.0, -1033.4], anchos: [5.8, 12.5], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_074: Garcilaso de la Vega, acera este, pasos 6-14
    { id: 'altavista3_074', a: [234.5, -1041.9], b: [245.7, -1117.1], anchos: [9.2, 4.5, 6.6, 6.6, 13.4, 8.7, 8.2, 8, 8.5, 4.5], altos: [6.6, 4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 P', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.4 } },
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_075: de Cádiz, acera oeste, paso 9
    { id: 'altavista3_075', a: [368.9, -951.0], b: [372.1, -971.4], anchos: [10.3, 10.3], altos: [4, 4], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.3 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_076: de Valladolid, acera este, pasos 1-2
    { id: 'altavista3_076', a: [479.4, -911.5], b: [467.7, -888.8], anchos: [8.3, 8.3, 8.9], altos: [4, 4, 4], casas: [
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_077: de Valladolid, acera este, paso 3
    { id: 'altavista3_077', a: [461.0, -875.9], b: [458.7, -871.4], anchos: [5.1], altos: [4], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_078: de Valladolid, acera este, pasos 4-6
    { id: 'altavista3_078', a: [458.5, -871.5], b: [445.3, -845.7], anchos: [7.5, 7.4, 7, 7], altos: [4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_079: de Valladolid, acera este, pasos 8-9
    { id: 'altavista3_079', a: [430.8, -816.9], b: [425.3, -806.3], anchos: [6.1, 5.8], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P', alto: 'V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:2.6 P', alto: 'V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_080: de Valladolid, acera este, paso 10
    { id: 'altavista3_080', a: [425.2, -806.3], b: [419.8, -795.7], anchos: [11.9], altos: [6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_081: de Valladolid, acera este, paso 11
    { id: 'altavista3_081', a: [419.8, -795.7], b: [411.2, -779.0], anchos: [9.4, 9.4], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 P', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.2 } },
    ] },
    // altavista3_082: de Valladolid, acera oeste, pasos 1-2
    { id: 'altavista3_082', a: [464.3, -921.5], b: [452.7, -898.8], anchos: [9.3, 9.3, 6.9], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_083: de Valladolid, acera oeste, pasos 4-8
    { id: 'altavista3_083', a: [448.1, -874.7], b: [420.4, -820.8], anchos: [5.7, 7.4, 10.7, 11, 11, 15], altos: [4, 4, 4, 6.6, 6.6, 0], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.3 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'VB V VB', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P V _ V', alto: 'VB V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      null,
    ] },
    // altavista3_084: de Valladolid, acera oeste, paso 12
    { id: 'altavista3_084', a: [426.2, -832.7], b: [420.1, -820.9], anchos: [13.3], altos: [0], casas: [
      null,
    ] },
    // altavista3_085: Pablo Picasso, acera sur, paso 1
    { id: 'altavista3_085', a: [256.0, -1114.6], b: [247.0, -1117.8], anchos: [9.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_086: Pablo Picasso, acera sur, paso 3
    { id: 'altavista3_086', a: [225.1, -1125.0], b: [213.6, -1128.6], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_087: de San Juan de la Cruz, acera este, pasos 2-6
    { id: 'altavista3_087', a: [194.2, -1213.7], b: [207.6, -1289.6], anchos: [10.8, 7.6, 7.6, 8.9, 8.9, 8.9, 8.9, 7.9, 7.9], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.5 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_088: Cervantes, acera norte, paso 1
    { id: 'altavista3_088', a: [403.9, -1503.5], b: [390.8, -1505.7], anchos: [13.3], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_089: de Francisco Matallana Cabrera, acera sur, paso 1
    { id: 'altavista3_089', a: [146.6, -1978.8], b: [141.6, -1974.5], anchos: [6.7], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:2 P', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_090: Guigua, acera norte, paso 2
    { id: 'altavista3_090', a: [-13.9, -1551.4], b: [-4.9, -1549.8], anchos: [9.2], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_091: Guatisea, acera sur, paso 2
    { id: 'altavista3_091', a: [101.4, -1615.9], b: [88.6, -1618.2], anchos: [13], altos: [4], casas: [
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_092: Guatisea, acera norte, paso 6
    { id: 'altavista3_092', a: [64.0, -1645.8], b: [42.1, -1650.1], anchos: [11.1, 11.1], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V _ G:3', alto: 'V VB V', cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:3 _ V P V', alto: 'V VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.5 } },
    ] },
  ],
};
