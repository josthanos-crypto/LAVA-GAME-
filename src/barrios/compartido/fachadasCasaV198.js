/**
 * (Version 198) Casas de la cola de capturas de fachadas (ver VERSION_WEB.txt, Version 198).
 * Cada tramo: los pasos seguidos que dan al mismo bloque generico (pruebas/cruceFotos.js). Casas de a hacia b:
 * [ancho, alto, color, extra]; alto 0 = solar. Se juntan al final de ACERAS en fachadasCasa.js.
 */
export default [
  // Calle Muelle, acera izquierda, pasos 1-59 (el_charco, intento 0)
  { a: [260.8, 13.7], b: [267.9, 11.9], fondo: 9, casas: [
    [7.3, 4, '#f3f1ea']] },
  // Calle Juan de Quesada, acera derecha, pasos 11-14 (el_charco, intento 0)
  { a: [650.1, -13], b: [623.2, 16.8], fondo: 9, casas: [
    [14, 4, '#f3f1ea'], [10, 4, '#f3f1ea'], [9, 9.4, '#f3f1ea', { tienda: true }], [7, 9.4, '#a9abad', { tienda: true }]] },
  // Calle Tres Papas, acera izquierda, pasos 5-8 (el_charco, intento 0)
  { a: [455, -65.1], b: [460.3, -51.5], fondo: 9, casas: [
    [6, 4, '#f3f1ea'], [8.6, 4, '#efe3c4', { tienda: true }]] },
  // Calle Tres Papas, acera derecha, pasos 6-8 (el_charco, intento 0)
  { a: [452.6, -64.4], b: [421.2, -55.8], fondo: 9, casas: [
    [10.4, 4, '#d6c19f'], [9.1, 4, '#f3f1ea'], [13, 6.6, '#e2d9b0']] },
  // Calle Juan de Quesada, acera derecha, pasos 3-4 (el_charco, intento 0)
  { a: [751.6, -107], b: [743.9, -114.5], fondo: 9, casas: [
    [2.5, 4, '#efe3c4'], [8.3, 0, '#efe3c4', { solar: 'murete' }]] },
  // Calle Juan de Quesada, acera derecha, pasos 16-17 (el_charco, intento 0)
  { a: [599.4, 39.8], b: [586.5, 53.3], fondo: 9, casas: [
    [6, 4, '#f3f1ea'], [6.5, 4, '#f3f1ea'], [6, 4, '#f3f1ea', { tienda: true }]] },
  // Calle Tres Papas, acera izquierda, pasos 3-4 (el_charco, intento 0)
  { a: [490, -74.7], b: [462.8, -67.1], fondo: 9, casas: [
    [14, 9.4, '#f3f1ea'], [14.3, 9.4, '#9a9a97']] },
  // Calle Tres Papas, acera derecha, pasos 3-4 (el_charco, intento 0)
  { a: [484.8, -83.5], b: [460.9, -77.7], fondo: 9, casas: [
    [12, 12, '#9a9a97'], [12.7, 12, '#dfe0e4']] },
  // Calle Agua Marina, acera izquierda, pasos 3-4 (playa_honda, intento 0)
  { a: [-3357.1, 775.8], b: [-3359.6, 760.8], fondo: 9, casas: [
    [7, 6.6, '#f3f1ea'], [8.3, 4, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, pasos 13-15 (playa_honda, intento 1)
  { a: [-4497, 870.1], b: [-4497.3, 853.1], fondo: 9, casas: [
    [9, 6.6, '#f3f1ea'], [8, 6.6, '#f3f1ea']] },
  // Calle Bolardo, acera izquierda, pasos 1-2 (playa_honda, intento 0)
  { a: [-3977, 1245.8], b: [-3963.8, 1243.8], fondo: 9, casas: [
    [7, 0, '#f3f1ea', { solar: 'murete' }], [6.3, 6.6, '#f3f1ea']] },
  // Calle Goleta, acera izquierda, pasos 1-3 (playa_honda, intento 0)
  { a: [-3947.4, 1100.8], b: [-3954.2, 1101.6], fondo: 9, casas: [
    [6.8, 6.6, '#f3f1ea']] },
  // Calle Goleta, acera derecha, pasos 1-3 (playa_honda, intento 0)
  { a: [-3963, 1090], b: [-3955.9, 1089.2], fondo: 9, casas: [
    [7.1, 0, '#f3f1ea', { solar: 'tapia' }]] },
  // Calle Juan de Quesada, acera izquierda, paso 18 (el_charco, intento 0)
  { a: [573.6, 90.9], b: [572.7, 97.6], fondo: 9, casas: [
    [6.8, 4, '#f3f1ea', { tienda: true }]] },
  // Calle La Graciosa, acera izquierda, paso 3 (el_charco, intento 0)
  { a: [250.3, -8.7], b: [249.5, -14.7], fondo: 9, casas: [
    [6, 6.6, '#e3e3ea']] },
  // Calle Lugo, acera izquierda, paso 1 (el_charco, intento 1)
  { a: [481.3, 71], b: [487.6, 71.4], fondo: 9, casas: [
    [6.2, 6.6, '#f3f1ea']] },
  // Calle Lugo, acera izquierda, paso 2 (el_charco, intento 1)
  { a: [505.2, 84.2], b: [511.3, 84.7], fondo: 9, casas: [
    [6.2, 4, '#f3f1ea']] },
  // Calle Lugo, acera derecha, paso 1 (el_charco, intento 1)
  { a: [487.5, 71.4], b: [489.9, 80], fondo: 9, casas: [
    [8.9, 9.4, '#f3f1ea']] },
  // Calle Lugo, acera derecha, paso 2 (el_charco, intento 1)
  { a: [516.9, 66.2], b: [524.5, 62.3], fondo: 9, casas: [
    [3.6, 4, '#f3f1ea'], [5, 0, '#f3f1ea', { solar: 'abierto' }]] },
  // Calle Muelle, acera derecha, paso 1 (el_charco, intento 0)
  { a: [272.3, 26.5], b: [282, 24.2], fondo: 9, casas: [
    [5, 6.6, '#f3f1ea'], [5, 4, '#f3f1ea']] },
  // Calle Muelle, acera derecha, paso 2 (el_charco, intento 0)
  { a: [283.6, -9.3], b: [281.7, -0.2], fondo: 9, casas: [
    [9.3, 6.6, '#f3f1ea']] },
  // Calle Orense, acera derecha, paso 1 (el_charco, intento 0)
  { a: [451.3, 30.7], b: [441.3, 30.1], fondo: 9, casas: [
    [4.5, 4, '#f3f1ea'], [5.5, 6.6, '#f3f1ea']] },
  // Calle Orense, acera izquierda, paso 2 (el_charco, intento 0)
  { a: [451.9, 30.7], b: [455.5, 36.2], fondo: 9, casas: [
    [3, 4, '#f3f1ea'], [3.6, 4, '#f3f1ea']] },
  // Calle Pasaje Fotografo Gabriel Fernandez, acera izquierda, paso 1 (el_charco, intento 0)
  { a: [357.5, 294.1], b: [350.2, 300.9], fondo: 9, casas: [
    [4, 9.4, '#f3f1ea'], [6, 9.4, '#3a3633']] },
  // Calle Pasaje Fotografo Gabriel Fernandez, acera izquierda, paso 2 (el_charco, intento 1)
  { a: [349.4, 302], b: [345, 311], fondo: 9, casas: [
    [10, 6.6, '#f3f1ea']] },
  // Calle Pontevedra, acera izquierda, paso 1 (el_charco, intento 0)
  { a: [408.5, 31.2], b: [403.6, 39.9], fondo: 9, casas: [
    [3, 4, '#b3a7a0'], [7, 6.6, '#b3a7a0']] },
  // Calle Pontevedra, acera izquierda, paso 1 (el_charco, intento 1)
  { a: [427.6, -9.3], b: [437.1, -12.2], fondo: 9, casas: [
    [4, 4, '#f3f1ea'], [6, 4, '#f3f1ea']] },
  // Calle Pontevedra, acera izquierda, paso 2 (el_charco, intento 1)
  { a: [418.5, -1.4], b: [418.3, -7.5], fondo: 9, casas: [
    [6.1, 4, '#f3f1ea']] },
  // Calle Tres Papas, acera izquierda, paso 1 (el_charco, intento 0)
  { a: [514.1, -63.1], b: [508.6, -69.7], fondo: 9, casas: [
    [3, 12, '#8f8a86', { tienda: true }], [5.6, 12, '#f3f1ea', { tienda: true }]] },
  // Calle Tres Papas, acera izquierda, paso 2 (el_charco, intento 0)
  { a: [507.1, -69.2], b: [497.7, -65.6], fondo: 9, casas: [
    [7, 9.4, '#efe8da'], [3, 9.4, '#8a8b88']] },
  // Calle Tres Papas, acera derecha, paso 1 (el_charco, intento 0)
  { a: [505.7, -94.6], b: [499, -102.1], fondo: 9, casas: [
    [10, 9.4, '#e6d3b8', { tienda: true }]] },
  // Calle Trinidad De Leon Perdomo, acera derecha, paso 4 (el_charco, intento 0)
  { a: [219.1, -113.3], b: [226.8, -115.3], fondo: 9, casas: [
    [5, 6.6, '#9b4a35', { tienda: true }], [3, 6.6, '#9b4a35']] },
  // Calle Trinidad De Leon Perdomo, acera derecha, paso 3 (el_charco, intento 1)
  { a: [217.6, -120.3], b: [219.1, -113.3], fondo: 9, casas: [
    [7.1, 6.6, '#f3f1ea']] },
  // Pasaje El Velero, acera derecha, paso 1 (el_charco, intento 1)
  { a: [160.1, 30.8], b: [170.1, 30.8], fondo: 9, casas: [
    [6.5, 6.6, '#8f8f8c'], [3.5, 4, '#f3f1ea']] },
  // Avenida Playa Honda, acera izquierda, paso 1 (playa_honda, intento 0)
  { a: [-3404.2, 1219], b: [-3413.8, 1219.2], fondo: 9, casas: [
    [4.2, 4, '#f3f1ea'], [5.4, 0, '#f3f1ea', { solar: 'murete' }]] },
  // Calle Agua Marina, acera izquierda, paso 2 (playa_honda, intento 0)
  { a: [-3355.4, 786.7], b: [-3353.7, 796.5], fondo: 9, casas: [
    [10, 6.6, '#f3f1ea']] },
  // Calle Agua Marina, acera izquierda, paso 5 (playa_honda, intento 0)
  { a: [-3360.8, 748.8], b: [-3357.4, 758], fondo: 9, casas: [
    [9.8, 6.6, '#f3f1ea']] },
  // Calle Agua Marina, acera izquierda, paso 7 (playa_honda, intento 0)
  { a: [-3365.4, 727.5], b: [-3364, 735.5], fondo: 9, casas: [
    [6, 6.6, '#f3f1ea'], [2.1, 6.6, '#f3f1ea']] },
  // Calle Agua Marina, acera izquierda, paso 8 (playa_honda, intento 0)
  { a: [-3364.9, 712.3], b: [-3363.2, 722.1], fondo: 9, casas: [
    [10, 6.6, '#f3f1ea']] },
  // Calle Agua Marina, acera derecha, paso 7 (playa_honda, intento 0)
  { a: [-3358.3, 725.6], b: [-3348.5, 723.9], fondo: 9, casas: [
    [10, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 2 (playa_honda, intento 1)
  { a: [-4297.9, 826.6], b: [-4297.6, 833.4], fondo: 9, casas: [
    [6.8, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 3 (playa_honda, intento 1)
  { a: [-4329.2, 834.8], b: [-4319.2, 834.4], fondo: 9, casas: [
    [3.5, 6.6, '#d9a98a'], [6.5, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 6 (playa_honda, intento 1)
  { a: [-4373, 851.4], b: [-4372.8, 856.7], fondo: 9, casas: [
    [2.5, 6.6, '#f3f1ea'], [2.8, 0, '#f3f1ea', { solar: 'murete' }]] },
  // Calle Anzuelo, acera izquierda, paso 7 (playa_honda, intento 1)
  { a: [-4398.3, 834.6], b: [-4388.8, 834.2], fondo: 9, casas: [
    [5, 6.6, '#f3f1ea'], [4.6, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 8 (playa_honda, intento 1)
  { a: [-4402.2, 830], b: [-4402, 835.3], fondo: 9, casas: [
    [5.4, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 10 (playa_honda, intento 1)
  { a: [-4439.1, 834.5], b: [-4429.1, 834.1], fondo: 9, casas: [
    [3.5, 4, '#f3f1ea'], [6.5, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 11 (playa_honda, intento 1)
  { a: [-4456.1, 850.1], b: [-4450.8, 850.1], fondo: 9, casas: [
    [5.2, 4, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 16 (playa_honda, intento 1)
  { a: [-4507.2, 862.6], b: [-4507.1, 870.6], fondo: 9, casas: [
    [5.2, 9.4, '#f3f1ea'], [2.8, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 17 (playa_honda, intento 1)
  { a: [-4516.9, 869.9], b: [-4517, 861.2], fondo: 9, casas: [
    [4.7, 6.6, '#f3f1ea'], [4, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera izquierda, paso 20 (playa_honda, intento 1)
  { a: [-4565.6, 870.2], b: [-4555.6, 870.1], fondo: 9, casas: [
    [3, 0, '#f3f1ea', { solar: 'abierto' }], [7, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 2 (playa_honda, intento 1)
  { a: [-4304.9, 813.4], b: [-4304.5, 823.3], fondo: 9, casas: [
    [4.5, 6.6, '#f3f1ea'], [5.5, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 4 (playa_honda, intento 1)
  { a: [-4353.4, 836], b: [-4344.6, 835.6], fondo: 9, casas: [
    [8.8, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 6 (playa_honda, intento 1)
  { a: [-4373.5, 829.6], b: [-4373.3, 836.2], fondo: 9, casas: [
    [5, 4, '#f3f1ea'], [1.7, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 7 (playa_honda, intento 1)
  { a: [-4399, 818.5], b: [-4398.6, 828.4], fondo: 9, casas: [
    [4, 6.6, '#f3f1ea'], [6, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 8 (playa_honda, intento 1)
  { a: [-4411, 819.3], b: [-4404.5, 819], fondo: 9, casas: [
    [6.4, 4, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 9 (playa_honda, intento 1)
  { a: [-4419.5, 831.6], b: [-4414.1, 831.4], fondo: 9, casas: [
    [5.3, 4, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 10 (playa_honda, intento 1)
  { a: [-4441.1, 819], b: [-4440.8, 825.9], fondo: 9, casas: [
    [3.5, 6.6, '#f3f1ea'], [3.4, 6.6, '#f3f1ea']] },
  // Calle Anzuelo, acera derecha, paso 17 (playa_honda, intento 1)
  { a: [-4517, 861.2], b: [-4510.2, 861.2], fondo: 9, casas: [
    [5, 4, '#f3f1ea'], [1.8, 0, '#f3f1ea', { solar: 'murete' }]] },
  // Calle Barlovento, acera derecha, paso 7 (playa_honda, intento 0)
  { a: [-3608.7, 1061.6], b: [-3617.3, 1063.1], fondo: 9, casas: [
    [8.7, 6.6, '#f3f1ea']] },
  // Calle Barlovento, acera derecha, paso 8 (playa_honda, intento 0)
  { a: [-3649, 1060.1], b: [-3657.8, 1061.5], fondo: 9, casas: [
    [4, 4, '#f3f1ea'], [4.9, 6.6, '#f3f1ea']] },
  // Calle Bolardo, acera izquierda, paso 3 (playa_honda, intento 0)
  { a: [-3950.1, 1238.6], b: [-3942, 1236.5], fondo: 9, casas: [
    [8.3, 4, '#f3f1ea']] },
  // Calle Bolardo, acera izquierda, paso 4 (playa_honda, intento 0)
  { a: [-3962.7, 1251.9], b: [-3963.8, 1243.8], fondo: 9, casas: [
    [4, 6.6, '#f3f1ea'], [4.1, 6.6, '#f3f1ea']] },
];
