/**
 * Fachadas dibujadas: Altavista, tercera tanda, parte 1 (60 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 190) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio (casa terrera con garaje y carpintería verde o marrón), repartido al azar pero siempre igual para la
 * misma casa. Para hacerlas de verdad: skill lava-game-fachadas y tools/fachadas_preparar.py. null = solar.
 */

export default {
  nombre: 'altavista patron 1',
  aceras: [
    // altavista3_000: de Bilbao, acera norte, pasos 2-3
    { id: 'altavista3_000', a: [1073.7, -1601.6], b: [1041.4, -1606.6], anchos: [12.5, 10.1, 10.1], altos: [4, 4, 4], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'V V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.3 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_001: de Andalucía, acera sur, pasos 1-10
    { id: 'altavista3_001', a: [245.8, -828.3], b: [149.7, -783.8], anchos: [9.9, 9.9, 8.4, 8.4, 7.7, 7.2, 7.2, 10.6, 10.6, 7.5, 7.5, 7, 7.1, 6.6, 4.5], altos: [6.6, 6.6, 4, 4, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P V _ V', alto: 'V V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:3 P V _ V', alto: 'V VB V', cables: true, contador: { x: 0.8 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', alto: 'V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f0dd96', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.3 } },
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'P V', alto: 'V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_002: de Andalucía, acera sur, pasos 11-13
    { id: 'altavista3_002', a: [131.2, -775.2], b: [108.7, -764.8], anchos: [4.5, 6.7, 7.4, 7.4], altos: [4, 4, 4, 4], casas: [
      { pared: '#e9b99c', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#e9b99c', carp: '#4a3326', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#e9b99c', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#e9b99c', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_003: de Andalucía, acera sur, paso 15
    { id: 'altavista3_003', a: [102.6, -762.0], b: [90.9, -756.5], anchos: [12.9], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_004: de Andalucía, acera sur, pasos 31-33
    { id: 'altavista3_004', a: [-70.5, -681.5], b: [-95.7, -669.7], anchos: [12.5, 6.6, 8.7], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_005: de Andalucía, acera norte, pasos 1-5
    { id: 'altavista3_005', a: [241.9, -838.6], b: [167.8, -804.3], anchos: [10.3, 10.3, 8.4, 8.4, 7.7, 7.2, 7.2, 11.2, 11.2], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_006: de Andalucía, acera norte, pasos 6-15
    { id: 'altavista3_006', a: [163.6, -801.7], b: [84.7, -765.1], anchos: [8.9, 7, 7.1, 6.6, 7, 7.2, 6.7, 9.7, 13.2, 13.5], altos: [0, 4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      null,
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.3 } },
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.2 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_007: de Andalucía, acera norte, paso 32
    { id: 'altavista3_007', a: [-81.5, -687.8], b: [-99.4, -679.4], anchos: [9.9, 9.9], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_008: de Andalucía, acera norte, pasos 34-36
    { id: 'altavista3_008', a: [-109.3, -674.2], b: [-132.2, -660.4], anchos: [5.5, 13.6, 7.6], altos: [6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P', alto: 'V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:3 P', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_009: de Andalucía, acera norte, pasos 37-40
    { id: 'altavista3_009', a: [-145.3, -653.4], b: [-208.4, -616.1], anchos: [10.3, 7.9, 7.9, 10, 10, 9.1, 9.1, 9.1], altos: [9.4, 9.4, 9.4, 9.4, 9.4, 9.4, 9.4, 9.4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'V VB VB', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', alto: 'V VB', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P V _ V', alto: 'V V V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_010: Chafaris, acera oeste, paso 4
    { id: 'altavista3_010', a: [92.8, -697.8], b: [88.8, -707.0], anchos: [10], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V VB V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_011: el Salvador, acera sur, pasos 1-4
    { id: 'altavista3_011', a: [300.8, -916.6], b: [241.6, -887.7], anchos: [4.5, 9, 9, 12.6, 12.6, 11.1, 11.1], altos: [4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.5 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_012: el Salvador, acera norte, paso 3
    { id: 'altavista3_012', a: [279.9, -918.6], b: [263.5, -910.5], anchos: [9.1, 9.1], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_013: del Arcipreste de Hita, acera este, pasos 1-3
    { id: 'altavista3_013', a: [283.5, -1592.5], b: [273.2, -1537.9], anchos: [7.9, 7.9, 7.9, 9.1, 9.1, 13.5], altos: [4, 4, 4, 4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 P', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:3 P', cables: true, contador: { x: 0.4 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_014: del Arcipreste de Hita, acera oeste, paso 1
    { id: 'altavista3_014', a: [270.2, -1586.9], b: [267.3, -1571.6], anchos: [7.8, 7.8], altos: [6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'G:3 P', alto: 'V V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_015: del Arcipreste de Hita, acera oeste, pasos 2-5
    { id: 'altavista3_015', a: [266.4, -1559.0], b: [258.0, -1512.6], anchos: [5.9, 9.8, 7.3, 7.3, 8.4, 8.4], altos: [4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.2 } },
    ] },
    // altavista3_016: Telesforo Bravo, acera este, pasos 2-6
    { id: 'altavista3_016', a: [356.7, -1578.9], b: [347.7, -1522.3], anchos: [7.3, 7.3, 10.7, 11, 5.4, 5.4, 5.1, 5.1], altos: [4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#d9b996', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_017: Telesforo Bravo, acera este, pasos 12-20
    { id: 'altavista3_017', a: [337.4, -1459.4], b: [325.0, -1384.8], anchos: [4.5, 12.3, 13, 8.1, 8.1, 7.5, 7.5, 11.6, 8.2, 8.2, 20.1, 4.5], altos: [0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0, 4], casas: [
      null,
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.6 } },
      null,
      { pared: '#e4cfc9', carp: '#1f6e4a', bajo: 'P V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_018: Telesforo Bravo, acera oeste, paso 2
    { id: 'altavista3_018', a: [346.9, -1573.1], b: [345.6, -1565.4], anchos: [7.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_019: Telesforo Bravo, acera oeste, paso 3
    { id: 'altavista3_019', a: [345.6, -1565.4], b: [344.4, -1557.9], anchos: [7.6], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_020: Telesforo Bravo, acera oeste, pasos 4-7
    { id: 'altavista3_020', a: [344.3, -1557.9], b: [337.6, -1516.0], anchos: [13.6, 10.9, 10.7, 7.2], altos: [4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.8 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_021: Telesforo Bravo, acera oeste, pasos 17-21
    { id: 'altavista3_021', a: [319.0, -1400.4], b: [306.7, -1326.9], anchos: [2.5, 2.5, 8.2, 8.2, 10, 10, 8.1, 8.1, 8.5, 8.5], altos: [4, 0, 4, 4, 4, 4, 6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      null,
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.2 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'G:3 P', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#e2c079', carp: '#f4f4f2', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_022: de Calderón de la Barca, acera sur, paso 1
    { id: 'altavista3_022', a: [-108.9, -699.8], b: [-90.8, -708.1], anchos: [10, 10], altos: [4, 4], casas: [
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_023: de Calderón de la Barca, acera sur, paso 2
    { id: 'altavista3_023', a: [-79.3, -713.3], b: [-72.5, -716.5], anchos: [7.5], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_024: de Calderón de la Barca, acera sur, paso 4
    { id: 'altavista3_024', a: [-47.8, -718.4], b: [-36.9, -723.4], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_025: Menéndez y Pelayo, acera norte, pasos 9-18
    { id: 'altavista3_025', a: [40.7, -859.6], b: [167.5, -918.5], anchos: [9, 9, 8.1, 9.9, 7.4, 8.1, 13.9, 12.5, 7.4, 7.4, 8.5, 8.5, 8.5, 21.6], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 0], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.8 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
      null,
    ] },
    // altavista3_026: Menéndez y Pelayo, acera sur, paso 2
    { id: 'altavista3_026', a: [-104.0, -776.1], b: [-97.0, -779.4], anchos: [7.8], altos: [4], casas: [
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.2 } },
    ] },
    // altavista3_027: Menéndez y Pelayo, acera sur, pasos 9-18
    { id: 'altavista3_027', a: [46.2, -850.1], b: [122.8, -885.7], anchos: [8.5, 8.5, 8.1, 9.9, 7.4, 4, 4, 13.9, 12.5, 7.4, 7.4, 12.7, 12.7, 4.5], altos: [6.6, 6.6, 4, 4, 4, 4, 4, 4, 6.6, 4, 4, 4, 0, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', cables: true, contador: { x: 0.3 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.8 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      null,
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_028: del Doctor Ramón y Cajal, acera sur, pasos 1-16
    { id: 'altavista3_028', a: [114.4, -935.3], b: [23.0, -891.3], anchos: [4.5, 13.9, 7.1, 10, 13.6, 10.3, 10.1, 10.3, 3.5, 3.5, 3.6, 3.6, 7.2, 5.2, 5.2, 9.8, 7, 8.4, 8.4, 18.9], altos: [6.6, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 6.6, 6.6, 6.6, 0], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.6 P', alto: 'V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.5 } },
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#e2c079', carp: '#4a3326', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#a9abad', carp: '#4a3326', bajo: 'P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#d9b996', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'VB V', cables: true, contador: { x: 0.7 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V VB', cables: true, contador: { x: 0.7 } },
      null,
    ] },
    // altavista3_029: del Doctor Ramón y Cajal, acera norte, pasos 1-16
    { id: 'altavista3_029', a: [160.4, -966.7], b: [21.0, -899.5], anchos: [4.5, 13.9, 7.1, 10, 13.6, 10.3, 10.1, 5.1, 5.1, 7.1, 7.1, 7.2, 10.3, 9.8, 7, 8.4, 8.4, 8.6, 8.6], altos: [4, 4, 4, 4, 4, 4, 4, 0, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f0dd96', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      null,
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_030: de Huelva, acera norte, paso 1
    { id: 'altavista3_030', a: [-88.2, -653.7], b: [-63.0, -665.5], anchos: [9.3, 9.3, 9.3], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_031: de Huelva, acera norte, paso 2
    { id: 'altavista3_031', a: [-63.0, -665.5], b: [-52.1, -670.6], anchos: [12], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_032: de Huelva, acera sur, paso 4
    { id: 'altavista3_032', a: [-16.4, -675.4], b: [-8.1, -679.2], anchos: [9.2], altos: [6.6], casas: [
      { pared: '#a9abad', carp: '#1f6e4a', bajo: 'V P V', alto: 'VB V', cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_033: de Néstor de la Torre, acera norte, paso 2
    { id: 'altavista3_033', a: [545.6, -1789.7], b: [557.5, -1787.9], anchos: [12], altos: [4], casas: [
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_034: de Néstor de la Torre, acera norte, paso 4
    { id: 'altavista3_034', a: [607.8, -1779.7], b: [620.6, -1777.6], anchos: [12.9], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_035: de Néstor de la Torre, acera sur, pasos 2-4
    { id: 'altavista3_035', a: [540.7, -1778.1], b: [621.7, -1765.3], anchos: [8.3, 8.3, 8.3, 8, 8, 8, 8, 12.5, 12.5], altos: [4, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.6 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'V V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_036: Fasnia, acera sur, paso 8
    { id: 'altavista3_036', a: [252.8, -1589.7], b: [270.1, -1587.4], anchos: [8.7, 8.7], altos: [4, 4], casas: [
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.4 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_037: Fasnia, acera sur, paso 10
    { id: 'altavista3_037', a: [356.8, -1579.0], b: [375.4, -1575.7], anchos: [9.4, 9.4], altos: [6.6, 6.6], casas: [
      { pared: '#f0dd96', carp: '#1f6e4a', bajo: 'G:3 P', alto: 'V V', cables: true, contador: { x: 0.3 } },
      { pared: '#f0dd96', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.4 } },
    ] },
    // altavista3_038: Tornajo, acera este, pasos 1-5
    { id: 'altavista3_038', a: [375.4, -2034.1], b: [366.3, -1982.3], anchos: [10.4, 8.9, 8.9, 11.4, 5, 8], altos: [4, 4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P V _ V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.8 } },
    ] },
    // altavista3_039: Tornajo, acera este, paso 6
    { id: 'altavista3_039', a: [363.3, -1977.7], b: [360.9, -1964.4], anchos: [13.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_040: Tornajo, acera oeste, pasos 1-6
    { id: 'altavista3_040', a: [360.4, -2035.1], b: [348.5, -1967.8], anchos: [8.7, 8.9, 8.9, 5.7, 5.7, 5, 12, 13.4], altos: [4, 4, 4, 4, 4, 4, 6.6, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#d9b996', carp: '#4a3326', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'P V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.6 P', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'V V V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_041: las Quemadas, acera oeste, pasos 1-2
    { id: 'altavista3_041', a: [364.0, -1747.2], b: [371.0, -1785.5], anchos: [10.5, 10.5, 8.9, 8.9], altos: [6.6, 6.6, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'V VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', alto: 'V V V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_042: las Quemadas, acera oeste, paso 13
    { id: 'altavista3_042', a: [403.6, -1956.4], b: [406.3, -1970.0], anchos: [13.9], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_043: las Quemadas, acera oeste, pasos 14-17
    { id: 'altavista3_043', a: [407.4, -1975.3], b: [417.4, -2025.4], anchos: [13.8, 9.2, 9.2, 10.3, 8.7], altos: [6.6, 6.6, 6.6, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V VB V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'VB VB', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', alto: 'V V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.8 } },
    ] },
    // altavista3_044: las Quemadas, acera este, pasos 1-2
    { id: 'altavista3_044', a: [385.7, -1751.8], b: [391.7, -1784.7], anchos: [12.6, 10.4, 10.4], altos: [6.6, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V V V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.4 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'V V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_045: las Quemadas, acera este, pasos 4-6
    { id: 'altavista3_045', a: [396.0, -1823.6], b: [400.4, -1847.4], anchos: [9, 9.2, 6], altos: [6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', alto: 'V', cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_046: Vizcaya, acera sur, pasos 1-13
    { id: 'altavista3_046', a: [612.4, -1061.2], b: [499.8, -1164.7], anchos: [9.1, 9.1, 9.1, 8.7, 8.7, 9.3, 9.7, 5.6, 6.9, 9.6, 5.9, 4.5, 4.5, 4.5, 10, 10, 10, 8.9, 8.9, 8.9], altos: [6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 6.6, 4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V VB', cables: true, contador: { x: 0.2 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V', alto: 'VB V', cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'V VB', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.4 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'V VB', cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'VB VB VB', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'P V', alto: 'V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 P', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'P V', alto: 'V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:2.6 P', alto: 'V', cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'P V', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'G:3 _ V P V', alto: 'VB VB V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V V P V', alto: 'VB VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.2 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'V VB VB', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.3 } },
      { pared: '#9d9890', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.6 } },
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.2 } },
    ] },
    // altavista3_047: Vizcaya, acera sur, pasos 15-16
    { id: 'altavista3_047', a: [461.1, -1199.9], b: [475.0, -1187.1], anchos: [9.5, 9.4], altos: [4, 0], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.3 } },
      null,
    ] },
    // altavista3_048: Vizcaya, acera sur, pasos 17-19
    { id: 'altavista3_048', a: [428.7, -1230.2], b: [409.5, -1248.3], anchos: [8.2, 12.1, 6.2], altos: [6.6, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', alto: 'V V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:2 P', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.6 } },
    ] },
    // altavista3_049: Vizcaya, acera norte, paso 1
    { id: 'altavista3_049', a: [620.2, -1069.3], b: [607.9, -1080.6], anchos: [8.3, 8.3], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P', alto: 'V V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'VB VB', cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_050: Vizcaya, acera norte, pasos 2-7
    { id: 'altavista3_050', a: [590.1, -1095.4], b: [560.8, -1122.2], anchos: [2.6, 2.6, 9.3, 9.7, 2.8, 2.8, 6.9, 4.5], altos: [6.6, 0, 4, 6.6, 6.6, 6.6, 4, 4], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'P V', alto: 'V', cables: true, contador: { x: 0.3 } },
      null,
      { pared: '#e9b99c', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 P V _ V', alto: 'VB V V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.6 P', alto: 'V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#e9b99c', carp: '#1f6e4a', bajo: 'V P', alto: 'V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.3 } },
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_051: Vizcaya, acera norte, pasos 8-12
    { id: 'altavista3_051', a: [553.6, -1128.9], b: [541.3, -1140.1], anchos: [4.5, 4.5, 4.5, 4.5, 9.6], altos: [4, 4, 6.6, 6.6, 0], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', alto: 'V', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.6 P', alto: 'V', cables: true, contador: { x: 0.2 } },
      null,
    ] },
    // altavista3_052: Vizcaya, acera norte, pasos 13-14
    { id: 'altavista3_052', a: [518.5, -1162.7], b: [501.8, -1178.1], anchos: [8.2, 8.2, 6.4], altos: [4, 4, 0], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P', cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
      null,
    ] },
    // altavista3_053: Vizcaya, acera norte, pasos 17-18
    { id: 'altavista3_053', a: [439.3, -1234.7], b: [419.8, -1253.0], anchos: [12.7, 7, 7], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_054: la Majada, acera este, pasos 2-5
    { id: 'altavista3_054', a: [263.5, -2028.1], b: [255.9, -1985.1], anchos: [9.2, 9.2, 11.3, 8.9, 5.1], altos: [6.6, 6.6, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V VB', cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.8 } },
    ] },
    // altavista3_055: la Majada, acera oeste, paso 1
    { id: 'altavista3_055', a: [250.8, -2037.2], b: [249.0, -2027.3], anchos: [10], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.5 } },
    ] },
    // altavista3_056: la Majada, acera oeste, pasos 2-5
    { id: 'altavista3_056', a: [248.3, -2018.0], b: [242.6, -1985.3], anchos: [5.7, 11.3, 8.9, 7.2], altos: [6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.6 P', alto: 'V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'V V V', cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 0.9 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'V VB', cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_057: del Coronel Capaz, acera sur, pasos 2-3
    { id: 'altavista3_057', a: [-92.4, -1015.8], b: [-70.2, -1024.7], anchos: [9.9, 14], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
    ] },
    // altavista3_058: De Ángel Ganivet, acera sur, paso 1
    { id: 'altavista3_058', a: [139.7, -1059.9], b: [118.5, -1051.4], anchos: [7.6, 7.6, 7.6], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:2 P', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2 P', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'E:2 P', cables: true, contador: { x: 0.3 } },
    ] },
    // altavista3_059: De Ángel Ganivet, acera sur, pasos 2-10
    { id: 'altavista3_059', a: [118.4, -1051.7], b: [27.6, -1015.2], anchos: [8.7, 7.9, 7.9, 12.3, 9.5, 12.6, 7.4, 7.4, 11.6, 9.3, 4.5], altos: [4, 6.6, 6.6, 4, 4, 4, 4, 4, 4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.5 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V', alto: 'VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'G:3 P', alto: 'V VB', cables: true, contador: { x: 0.4 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'E:3.2 P M:2.2', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V V P V', cables: true, contador: { x: 0.5 } },
      { pared: '#e6d3b8', carp: '#1f6e4a', bajo: 'G:3 P V _ V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:3 P', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', zoc: { t: 'granito', c: '#8f9296', h: 0.9 }, cables: true, contador: { x: 0.2 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 P', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'P V', cables: true, contador: { x: 0.4 } },
    ] },
  ],
};
