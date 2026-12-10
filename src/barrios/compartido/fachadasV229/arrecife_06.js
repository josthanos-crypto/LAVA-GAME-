// (Version 229) arrecife_06: tramos v229_0228 a v229_0267. Calles: Calle El Tres de Mayo, Calle El Triburcio, Calle El Valbanera, Calle Emilio Ley, Calle Escotilla, Calle Esperanza, Calle Fajardo, Calle Federico Moreno Torroba, Calle Figueroa, Calle Francisco Matallana Cabrera, Calle Francos, Calle Fray Luis De Leon, Calle Gaida, Calle Galicia, Calle Garcia de Hita, Calle Gomera, Calle Guadalajara, Calle Guardilama, Calle Guatemala, Calle Guipuzcoa.
// Casas de a hacia b: [ancho, alto, color, extra]; alto 0 = solar. Indice en INDICE.md.
export default [
  // Calle El Tres de Mayo, acera izquierda, pasos 80501-50222 (arrecife, intento 0)
  { a: [-966.4, -797.9], b: [-971.7, -791.8], fondo: 9, dentro: [0.772, 0.635], ajustar: true, casas: [
    [6.4, 9.4, '#f3f1ea'], [1.6, 0, '#f3f1ea', { solar: 'abierto' }]] },
  // Calle El Triburcio, acera izquierda, pasos 90294-90295 (arrecife, intento 0)
  { a: [-435.3, 424.5], b: [-435.6, 404.5], fondo: 9, dentro: [-1, 0.004], ajustar: true, casas: [
    [3, 0, '#f1eee7', { solar: 'sin_ver' }], [5.5, 6.6, '#f3f1ea'], [11.5, 6.6, '#f3f1ea']] },
  // Calle El Triburcio, acera derecha, paso 90294 (arrecife, intento 0)
  { a: [-426.9, 416.6], b: [-426.6, 408.6], fondo: 9, dentro: [1, 0.014], ajustar: true, casas: [
    [2.5, 0, '#f3f1ea', { solar: 'tapia' }], [5.5, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle El Valbanera, acera derecha, pasos 80504-80503 (arrecife, intento 0)
  { a: [-891.4, -761.4], b: [-896.7, -755.3], fondo: 9, dentro: [-0.847, -0.531], ajustar: true, casas: [
    [8, 4, '#e9e9e6', { tienda: true }]] },
  // Calle Emilio Ley, acera izquierda, pasos 90297-90298 (arrecife, intento 0)
  { a: [131.7, 190.9], b: [117, 197.2], fondo: 9, dentro: [0.33, 0.944], ajustar: true, casas: [
    [16, 12, '#f3f1ea', { tienda: true }]] },
  // Calle Escotilla, acera izquierda, pasos 80506-80505 (arrecife, intento 0)
  { a: [868.4, -543.8], b: [865.2, -551.2], fondo: 9, dentro: [-0.918, 0.397], ajustar: true, casas: [
    [1, 0, '#f3f1ea', { solar: 'abierto' }], [7, 6.6, '#f3f1ea']] },
  // Calle Escotilla, acera izquierda, pasos 80512-80507 (arrecife, intento 0)
  { a: [921.4, -434.1], b: [906.3, -452.8], fondo: 9, dentro: [-0.798, 0.603], ajustar: true, casas: [
    [22, 6.6, '#d9d9dc'], [2, 0, '#f3f1ea', { solar: 'abierto' }]] },
  // Calle Esperanza, acera izquierda, pasos 90300-90302 (arrecife, intento 0)
  { a: [-69.1, 500.6], b: [-67.6, 512.6], fondo: 9, dentro: [0.985, -0.17], ajustar: true, casas: [
    [6.6, 17.6, '#f3f1ea'], [5.5, 17.6, '#f3f1ea', { tienda: true }]] },
  // Calle Esperanza, acera derecha, paso 90300 (arrecife, intento 0)
  { a: [-81.2, 494.6], b: [-79.1, 506.4], fondo: 9, dentro: [-0.986, 0.169], ajustar: true, casas: [
    [1.2, 0, '#f1eee7', { solar: 'sin_ver' }], [9.6, 9.4, '#e0c4a8', { tienda: true }], [1.2, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Esperanza, acera izquierda, paso 90300 (arrecife, intento 0)
  { a: [-70.1, 492.7], b: [-69.2, 500.6], fondo: 9, dentro: [0.985, -0.174], ajustar: true, casas: [
    [3.8, 0, '#f1eee7', { solar: 'sin_ver' }], [1.4, 12, '#e8b878'], [2.8, 17.6, '#f3f1ea']] },
  // Calle Esperanza, acera derecha, paso 90301 (arrecife, intento 0)
  { a: [-75.5, 526.1], b: [-72.8, 541.8], fondo: 9, dentro: [-0.987, 0.164], ajustar: true, casas: [
    [1.9, 17.6, '#f3f1ea', { tienda: true }], [4.5, 17.6, '#f3f1ea', { tienda: true }], [9.6, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Esperanza, acera izquierda, paso 90301 (arrecife, intento 0)
  { a: [-66.1, 524.5], b: [-65.1, 532.4], fondo: 9, dentro: [0.986, -0.164], ajustar: true, casas: [
    [3.6, 17.6, '#f3f1ea', { tienda: true }], [2.2, 0, '#f3f1ea', { solar: 'abierto' }], [2.2, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Esperanza, acera izquierda, pasos 90303-90301 (arrecife, intento 0)
  { a: [-67.6, 512.6], b: [-66.1, 524.5], fondo: 9, dentro: [0.986, -0.164], ajustar: true, casas: [
    [12, 17.6, '#f3f1ea', { tienda: true }]] },
  // Calle Fajardo, acera derecha, pasos 80515-50238 (arrecife, intento 0)
  { a: [-140.9, 100.2], b: [-134.9, 105.5], fondo: 9, dentro: [-0.647, 0.762], ajustar: true, casas: [
    [1.2, 6.6, '#a9abad', { tienda: true }], [6.8, 6.6, '#f3f1ea', { tienda: true }]] },
  // Calle Fajardo, acera derecha, pasos 80517-80518 (arrecife, intento 0)
  { a: [-119.6, 117.8], b: [-114, 123.5], fondo: 9, dentro: [-0.697, 0.717], ajustar: true, casas: [
    [8, 12, '#e6d3b8', { tienda: true }]] },
  // Calle Federico Moreno Torroba, acera izquierda, pasos 90304-90305 (arrecife, intento 0)
  { a: [-3153.4, 668.5], b: [-3129.4, 667.8], fondo: 9, dentro: [-0.091, -0.996], ajustar: true, casas: [
    [7, 4, '#f3f1ea'], [8, 4, '#f3f1ea'], [7.4, 4, '#f3f1ea'], [1.6, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Federico Moreno Torroba, acera derecha, pasos 90304-90305 (arrecife, intento 0)
  { a: [-3151.6, 688.7], b: [-3131.7, 686.7], fondo: 9, dentro: [0.088, 0.996], ajustar: true, casas: [
    [2.7, 4, '#f3f1ea'], [8.1, 4, '#f3f1ea'], [9.2, 4, '#f3f1ea']] },
  // Calle Figueroa, acera izquierda, pasos 80537-80536 (arrecife, intento 0)
  { a: [-150.1, 274.2], b: [-157.8, 276.5], fondo: 9, dentro: [0.274, 0.962], ajustar: true, casas: [
    [4.5, 4, '#7e8b86'], [3.5, 4, '#f3f1ea']] },
  // Calle Figueroa, acera derecha, pasos 80540-20156 (arrecife, intento 0)
  { a: [-118, 255.5], b: [-125.7, 257.6], fondo: 9, dentro: [-0.267, -0.964], ajustar: true, casas: [
    [1.3, 0, '#f1eee7', { solar: 'sin_ver' }], [6.7, 12, '#f3f1ea']] },
  // Calle Figueroa, acera izquierda, pasos 80542-80541 (arrecife, intento 0)
  { a: [-102.6, 258.6], b: [-111.8, 262.7], fondo: 9, dentro: [0.514, 0.858], ajustar: true, casas: [
    [5.2, 6.6, '#f3f1ea'], [4.9, 4, '#f3f1ea']] },
  // Calle Figueroa, acera derecha, pasos 80542-80541 (arrecife, intento 0)
  { a: [-109.6, 250.8], b: [-113.9, 254.7], fondo: 9, dentro: [-0.484, -0.875], ajustar: true, casas: [
    [5.8, 12, '#f3f1ea']] },
  // Calle Francisco Matallana Cabrera, acera izquierda, pasos 80552-80551 (arrecife, intento 0)
  { a: [107.7, -1952], b: [106.6, -1946.8], fondo: 9, dentro: [0.583, 0.813], ajustar: true, casas: [
    [5.4, 0, '#f3f1ea', { solar: 'tapia' }]] },
  // Calle Francos, acera izquierda, pasos 80555-80554 (arrecife, intento 0)
  { a: [-108.5, 219.1], b: [-117.5, 218.1], fondo: 9, dentro: [0.515, 0.857], ajustar: true, casas: [
    [9, 12, '#e9e7e2', { tienda: true }]] },
  // Calle Fray Luis De Leon, acera derecha, pasos 80559-80558 (arrecife, intento 0)
  { a: [306, -1077.3], b: [304.7, -1069.4], fondo: 9, dentro: [-0.986, -0.168], ajustar: true, casas: [
    [6.3, 6.6, '#e4cfc9'], [1.7, 6.6, '#e4cfc9']] },
  // Calle Fray Luis De Leon, acera izquierda, pasos 80561-80560 (arrecife, intento 0)
  { a: [318.3, -1087.4], b: [317, -1079.5], fondo: 9, dentro: [0.985, 0.171], ajustar: true, casas: [
    [8, 4, '#dfe6ee']] },
  // Calle Gaida, acera izquierda, pasos 80562-80563 (arrecife, intento 0)
  { a: [-986.8, -714.3], b: [-981.6, -720.4], fondo: 9, dentro: [-0.77, -0.638], ajustar: true, casas: [
    [5, 6.6, '#f3f1ea'], [3, 6.6, '#efe3c4']] },
  // Calle Galicia, acera derecha, pasos 80566-80565 (arrecife, intento 0)
  { a: [475.6, -6], b: [468.8, -1.7], fondo: 9, dentro: [-0.544, -0.839], ajustar: true, casas: [
    [8, 0, '#f3f1ea', { solar: 'tapia' }]] },
  // Calle Garcia de Hita, acera izquierda, pasos 90314-90321 (arrecife, intento 0)
  { a: [116.9, 196.1], b: [147.1, 265.9], fondo: 9, dentro: [0.928, -0.374], ajustar: true, casas: [
    [2.9, 0, '#f1eee7', { solar: 'sin_ver' }], [1.6, 6.6, '#f3f1ea'], [5.2, 12, '#b3a595'], [1.1, 12, '#e0b99a'], [2, 0, '#f1eee7', { solar: 'sin_ver' }], [8, 12, '#e0b99a', { tienda: true }], [1.7, 0, '#f1eee7', { solar: 'sin_ver' }], [6.6, 4, '#dcb98c', { tienda: true }], [1.8, 4, '#9c958a'], [2.2, 0, '#f1eee7', { solar: 'sin_ver' }], [7.5, 4, '#d8cdb8'], [0.9, 12, '#efe3c4'], [2.3, 0, '#f1eee7', { solar: 'sin_ver' }], [16.5, 12, '#efe3c4'], [11.9, 12, '#a58f7c', { tienda: true }], [3.9, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Garcia de Hita, acera izquierda, pasos 90324-90327 (arrecife, intento 0)
  { a: [149, 273.6], b: [163.7, 306.4], fondo: 9, dentro: [0.911, -0.413], ajustar: true, casas: [
    [6.7, 0, '#f1eee7', { solar: 'sin_ver' }], [3.9, 4, '#f3f1ea'], [2.9, 6.6, '#f3f1ea', { tienda: true }], [3.3, 0, '#f1eee7', { solar: 'sin_ver' }], [6.7, 4, '#f3f1ea'], [2.2, 0, '#f1eee7', { solar: 'sin_ver' }], [7.5, 4, '#f3f1ea'], [2.8, 4, '#c9ad8a']] },
  // Calle Garcia de Hita, acera izquierda, pasos 90328-90331 (arrecife, intento 0)
  { a: [170.3, 321], b: [185.2, 349.4], fondo: 9, dentro: [0.91, -0.414], ajustar: true, casas: [
    [9.9, 12, '#c9a55a', { tienda: true }], [14, 12, '#f3f1ea', { tienda: true }], [4.5, 0, '#f1eee7', { solar: 'sin_ver' }], [3.6, 12, '#f3f1ea', { tienda: true }]] },
  // Calle Gomera, acera izquierda, pasos 90340-90341 (arrecife, intento 0)
  { a: [216, -51.9], b: [210.9, -62.8], fondo: 9, dentro: [-0.884, 0.468], ajustar: true, casas: [
    [3.7, 4, '#f3f1ea'], [8.3, 4, '#f3f1ea']] },
  // Calle Gomera, acera derecha, paso 90341 (arrecife, intento 0)
  { a: [220.9, -63.5], b: [214.5, -73.7], fondo: 9, dentro: [0.885, -0.465], ajustar: true, casas: [
    [5, 4, '#d9d2c2'], [7, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Gomera, acera derecha, paso 90341 (arrecife, intento 0)
  { a: [232, -60.3], b: [228.9, -67.7], fondo: 9, dentro: [0.883, -0.469], ajustar: true, casas: [
    [8, 0, '#f3f1ea', { solar: 'abierto' }]] },
  // Calle Guadalajara, acera derecha, pasos 80593-80592 (arrecife, intento 0)
  { a: [-827.4, -1402.9], b: [-832.2, -1409.3], fondo: 9, dentro: [0.802, -0.597], ajustar: true, casas: [
    [6, 0, '#f3f1ea', { solar: 'abierto' }], [2, 6.6, '#f3f1ea']] },
  // Calle Guardilama, acera derecha, pasos 90343-90344 (arrecife, intento 0)
  { a: [278.3, -103.4], b: [306, -104.2], fondo: 9, dentro: [0.01, 1], ajustar: true, casas: [
    [6.4, 0, '#f1eee7', { solar: 'sin_ver' }], [10.5, 6.6, '#e0b99a'], [5.1, 0, '#f3f1ea', { solar: 'tapia' }], [5.7, 6.6, '#f3f1ea']] },
  // Calle Guardilama, acera izquierda, pasos 90343-90342 (arrecife, intento 0)
  { a: [284.5, -116.4], b: [300.4, -117.8], fondo: 9, dentro: [-0.149, -0.989], ajustar: true, casas: [
    [2.2, 0, '#f1eee7', { solar: 'sin_ver' }], [9.4, 4, '#f3f1ea'], [4.4, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Guardilama, acera derecha, pasos 90345-90346 (arrecife, intento 0)
  { a: [305.9, -102.3], b: [332.4, -92.9], fondo: 9, dentro: [-0.387, 0.922], ajustar: true, casas: [
    [6.5, 6.6, '#f3f1ea'], [3.5, 6.6, '#f3f1ea'], [10.7, 4, '#f3f1ea'], [7.3, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Guardilama, acera izquierda, paso 90346 (arrecife, intento 0)
  { a: [317.9, -110.3], b: [343.8, -99.6], fondo: 9, dentro: [0.383, -0.924], ajustar: true, casas: [
    [1.6, 0, '#f1eee7', { solar: 'sin_ver' }], [8.6, 4, '#f3f1ea'], [17.8, 0, '#f1eee7', { solar: 'sin_ver' }]] },
  // Calle Guatemala, acera derecha, pasos 80606-80605 (arrecife, intento 0)
  { a: [-640.8, -193.3], b: [-645.2, -185.9], fondo: 9, dentro: [-0.462, -0.887], ajustar: true, casas: [
    [8.7, 9.4, '#f3f1ea']] },
  // Calle Guipuzcoa, acera izquierda, pasos 80610-80611 (arrecife, intento 0)
  { a: [741.5, -1269.2], b: [748.4, -1264.4], fondo: 9, dentro: [0.858, -0.513], ajustar: true, casas: [
    [4.6, 4, '#e6d3b8'], [3.8, 0, '#a9abad', { solar: 'murete' }]] },
];
