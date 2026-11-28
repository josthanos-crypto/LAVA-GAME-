/**
 * Fachadas dibujadas: argana_baja, tanda 1 (32 tramos de src/barrios/compartido/fachadasCasa.js).
 * (Version 186) OJO: estas NO están descritas casa a casa. De la foto de Look Around salen el color de la pared, las
 * plantas y si el bajo es tienda; las puertas, ventanas, garajes, zócalo y color de la carpintería van con el patrón
 * del barrio, repartido al azar (siempre igual para la misma casa). Para hacerlas de verdad: skill
 * lava-game-fachadas y tools/fachadas_preparar.py, y sustituir cada línea. null = solar, no se dibuja.
 */

export default {
  nombre: 'argana_baja patron 1',
  aceras: [
    // argana_baja_000: de Isaac Viera, acera este, pasos 1-6
    { id: 'argana_baja_000', a: [-1820.9, -901.3], b: [-1761.6, -986.8], anchos: [7.7, 7.7, 7.7, 7.5, 7.5, 8.8, 8.8, 8.3, 8.3, 8.3, 8.1, 8.1, 7], altos: [6.6, 6.6, 6.6, 6.6, 6.6, 4, 4, 4, 4, 4, 6.6, 6.6, 4], casas: [
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'VR P V', alto: 'V V', contador: { x: 0.5 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'V P G:2.8', alto: 'V VB', contador: { x: 0.4 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'VR P V', alto: 'VB V', contador: { x: 0.4 } },
      { pared: '#9d9890', carp: '#1f6e4a', bajo: 'G:2.8 P V', alto: 'VB VB', cables: true, contador: { x: 0.2 } },
      { pared: '#9d9890', carp: '#f4f4f2', bajo: 'V P G:2.8', alto: 'V V', contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, cables: true, contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V', zoc: { t: 'granito', c: '#6f716f', h: 1.1 }, cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:2.7 P M:2.2', alto: 'V V', cables: true, contador: { x: 0.5 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:2.7 P M:2.2', alto: 'V V', contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.4 } },
    ] },
    // argana_baja_001: de Alfonso XII, acera norte, paso 2
    { id: 'argana_baja_001', a: [-1655.4, -801.6], b: [-1650.0, -804.3], anchos: [6], altos: [6.6], casas: [
      { pared: '#dd7d70', carp: '#4a3326', bajo: 'V P', alto: 'V', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
    ] },
    // argana_baja_002: de Alfonso XII, acera norte, paso 6
    { id: 'argana_baja_002', a: [-1589.1, -825.2], b: [-1578.6, -831.0], anchos: [12], altos: [4], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.5 } },
    ] },
    // argana_baja_003: de Alfonso XII, acera norte, paso 12
    { id: 'argana_baja_003', a: [-1529.4, -856.9], b: [-1519.0, -862.6], anchos: [11.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'VR P V _ G:2.8', contador: { x: 0.5 } },
    ] },
    // argana_baja_004: de Juana de Arco, acera sur, paso 5
    { id: 'argana_baja_004', a: [-1458.8, -84.2], b: [-1451.9, -86.4], anchos: [7.2], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'E:2 P', cables: true, contador: { x: 0.7 } },
    ] },
    // argana_baja_005: de Juana de Arco, acera sur, paso 6
    { id: 'argana_baja_005', a: [-1462.2, -73.5], b: [-1456.0, -75.5], anchos: [6.5], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', contador: { x: 0.5 } },
    ] },
    // argana_baja_006: el Rápido, acera oeste, paso 2
    { id: 'argana_baja_006', a: [-2002.8, -1286.9], b: [-1985.2, -1305.9], anchos: [8.6, 8.6, 8.6], altos: [6.6, 6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.0 }, contador: { x: 0.6 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', alto: 'VB V', zoc: { t: 'granito', c: '#8f9296', h: 1.0 }, cables: true, contador: { x: 0.7 } },
    ] },
    // argana_baja_007: el Rápido, acera este, paso 2
    { id: 'argana_baja_007', a: [-1989.5, -1285.5], b: [-1980.2, -1295.5], anchos: [13.6], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V _ G:3', cables: true, contador: { x: 0.2 } },
    ] },
    // argana_baja_008: de Luisa Linares, acera sur, paso 1
    { id: 'argana_baja_008', a: [-1577.2, -834.1], b: [-1592.2, -843.1], anchos: [8.7, 8.7], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P G:2.8', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P G:2.8', cables: true, contador: { x: 0.7 } },
    ] },
    // argana_baja_009: Liria, acera norte, paso 1
    { id: 'argana_baja_009', a: [-1648.4, -798.4], b: [-1670.0, -811.1], anchos: [8.4, 8.4, 8.4], altos: [4, 4, 4], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V', cables: true, contador: { x: 0.3 } },
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P G:2.8', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.3 } },
    ] },
    // argana_baja_010: Liria, acera norte, paso 10
    { id: 'argana_baja_010', a: [-1766.3, -868.4], b: [-1777.1, -874.7], anchos: [12.6], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V V P V', alto: 'V V V', cables: true, contador: { x: 0.7 } },
    ] },
    // argana_baja_011: Mararía, acera sur, paso 5
    { id: 'argana_baja_011', a: [-1716.3, -785.8], b: [-1708.2, -781.4], anchos: [9.2], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', alto: 'VB VB', cables: true, contador: { x: 0.8 } },
    ] },
    // argana_baja_012: el Islote de Fermina, acera oeste, paso 1
    { id: 'argana_baja_012', a: [-1626.1, -286.3], b: [-1629.0, -305.7], anchos: [9.8, 9.8], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V _ G:3', alto: 'V VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#f4f4f2', bajo: 'G:3 _ V P V', alto: 'V V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.2 }, cables: true, contador: { x: 0.7 } },
    ] },
    // argana_baja_013: el Islote de Fermina, acera oeste, paso 2
    { id: 'argana_baja_013', a: [-1628.4, -305.7], b: [-1630.0, -316.4], anchos: [10.8], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.4 } },
    ] },
    // argana_baja_014: el Islote de Fermina, acera este, paso 1
    { id: 'argana_baja_014', a: [-1614.5, -289.0], b: [-1616.0, -299.6], anchos: [10.7], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.5 } },
    ] },
    // argana_baja_015: el Islote de Fermina, acera oeste, paso 3
    { id: 'argana_baja_015', a: [-1630.0, -316.4], b: [-1628.4, -305.7], anchos: [10.8], altos: [0], casas: [
      null,
    ] },
    // argana_baja_016: de Juan II, acera este, paso 8
    { id: 'argana_baja_016', a: [-1657.1, -301.8], b: [-1656.0, -294.0], anchos: [7.9], altos: [6.6], casas: [
      { pared: '#f0dd96', carp: '#4a3326', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 1.1 }, contador: { x: 0.5 } },
    ] },
    // argana_baja_017: de Jesús Soto Morales, acera sur, paso 11
    { id: 'argana_baja_017', a: [-1631.2, -913.5], b: [-1637.2, -917.9], anchos: [7.4], altos: [0], casas: [
      null,
    ] },
    // argana_baja_018: de Jesús Soto Morales, acera sur, paso 12
    { id: 'argana_baja_018', a: [-1608.8, -902.5], b: [-1623.4, -913.1], anchos: [9, 9], altos: [6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'VR P V', alto: 'VB V', cables: true, contador: { x: 0.2 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'V P V', alto: 'V V', contador: { x: 0.3 } },
    ] },
    // argana_baja_019: los Ancones, acera norte, paso 2
    { id: 'argana_baja_019', a: [-1895.3, -970.0], b: [-1883.4, -971.7], anchos: [12], altos: [6.6], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'V P V _ G:3', alto: 'V V VB', contador: { x: 0.4 } },
    ] },
    // argana_baja_020: Salazones, acera sur, pasos 2-3
    { id: 'argana_baja_020', a: [-1935.1, -1072.0], b: [-1907.6, -1070.5], anchos: [8.6, 8.6, 10.3], altos: [4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#f4f4f2', bajo: 'G:2.8 P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.5 } },
    ] },
    // argana_baja_021: Salazones, acera sur, pasos 6-7
    { id: 'argana_baja_021', a: [-1855.5, -1068.3], b: [-1849.4, -1068.0], anchos: [5.7, 4.5], altos: [6.6, 4], casas: [
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'P V', alto: 'V', contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'G:2.6 P', contador: { x: 0.7 } },
    ] },
    // argana_baja_022: Salazones, acera sur, pasos 4-5
    { id: 'argana_baja_022', a: [-1911.9, -1071.0], b: [-1875.8, -1069.0], anchos: [9, 9, 9, 9], altos: [6.6, 6.6, 6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'VR P V', alto: 'V V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.7 } },
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'V P G:2.8', alto: 'V V', contador: { x: 0.7 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'VB V', zoc: { t: 'granito', c: '#6f716f', h: 1.0 }, cables: true, contador: { x: 0.7 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V V', cables: true, contador: { x: 0.4 } },
    ] },
    // argana_baja_023: Taro, acera oeste, pasos 16-17
    { id: 'argana_baja_023', a: [-1645.3, -696.2], b: [-1658.1, -714.2], anchos: [9.5, 12.5], altos: [6.6, 6.6], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'E:3.2 P M:2.2', alto: 'V V', cables: true, contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'VR P V _ G:2.8', alto: 'V VB VB', contador: { x: 0.3 } },
    ] },
    // argana_baja_024: Taro, acera oeste, pasos 19-20
    { id: 'argana_baja_024', a: [-1663.2, -723.0], b: [-1687.9, -761.8], anchos: [10.3, 10.3, 8.5, 8.5, 8.5], altos: [4, 4, 4, 4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', cables: true, contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V _ G:2.8', contador: { x: 0.3 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'G:2.8 P V', contador: { x: 0.4 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, contador: { x: 0.4 } },
    ] },
    // argana_baja_025: Islote del Quemado, acera oeste, paso 1
    { id: 'argana_baja_025', a: [-1691.9, 53.6], b: [-1693.9, 39.5], anchos: [7.1, 7.1], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.7 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.6 } },
    ] },
    // argana_baja_026: Islote del Quemado, acera este, paso 1
    { id: 'argana_baja_026', a: [-1681.1, 51.2], b: [-1683.3, 36.5], anchos: [7.4, 7.4], altos: [6.6, 6.6], casas: [
      { pared: '#e6d3b8', carp: '#f4f4f2', bajo: 'V P G:2.8', alto: 'V VB', contador: { x: 0.3 } },
      { pared: '#e6d3b8', carp: '#4a3326', bajo: 'G:2.8 P V', alto: 'V VB', zoc: { t: 'granito', c: '#8f9296', h: 1.1 }, contador: { x: 0.7 } },
    ] },
    // argana_baja_027: Islote del Quemado, acera este, paso 3
    { id: 'argana_baja_027', a: [-1687.0, 14.5], b: [-1689.9, -2.8], anchos: [8.8, 8.8], altos: [6.6, 6.6], casas: [
      { pared: '#efe6c8', carp: '#1f6e4a', bajo: 'V P V', alto: 'V V', cables: true, contador: { x: 0.2 } },
      { pared: '#efe6c8', carp: '#4a3326', bajo: 'VR P V', alto: 'VB V', contador: { x: 0.6 } },
    ] },
    // argana_baja_028: de Eduardo Martinón Tresguerras, acera norte, paso 3
    { id: 'argana_baja_028', a: [-1859.3, -1021.3], b: [-1849.0, -1020.7], anchos: [10.3], altos: [4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'V P V _ G:3', contador: { x: 0.6 } },
    ] },
    // argana_baja_029: de Eduardo Martinón Tresguerras, acera sur, pasos 2-4
    { id: 'argana_baja_029', a: [-1871.5, -1011.5], b: [-1859.5, -1010.8], anchos: [12.7, 4.5, 4.5], altos: [4, 4, 4], casas: [
      { pared: '#e2c079', carp: '#4a3326', bajo: 'G:3 _ V P V', cables: true, contador: { x: 0.7 } },
      { pared: '#e2c079', carp: '#1f6e4a', bajo: 'G:2.6 P', zoc: { t: 'granito', c: '#6f716f', h: 1.2 }, cables: true, contador: { x: 0.4 } },
      { pared: '#e2c079', carp: '#4a3326', bajo: 'G:2.6 P', cables: true, contador: { x: 0.4 } },
    ] },
    // argana_baja_030: Berruguete, acera oeste, paso 1
    { id: 'argana_baja_030', a: [-1560.2, -890.3], b: [-1552.7, -902.7], anchos: [7.3, 7.3], altos: [4, 4], casas: [
      { pared: '#f1eee7', carp: '#4a3326', bajo: 'VR P V', contador: { x: 0.8 } },
      { pared: '#f1eee7', carp: '#1f6e4a', bajo: 'V P V', contador: { x: 0.6 } },
    ] },
    // argana_baja_031: de Hernán Cortés, acera este, paso 3
    { id: 'argana_baja_031', a: [-1769.6, 19.8], b: [-1769.9, 7.0], anchos: [12.8], altos: [6.6], casas: [
      { pared: '#d9b996', carp: '#4a3326', bajo: 'G:3 _ V P V', alto: 'V V VB V', zoc: { t: 'granito', c: '#b9b2a4', h: 0.9 }, cables: true, contador: { x: 0.8 } },
    ] },
  ],
};
