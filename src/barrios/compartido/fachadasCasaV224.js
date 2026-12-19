/**
 * (Version 224) Casas de la cola de capturas de fachadas (ver VERSION_WEB.txt, Version 224).
 * Cada tramo: los pasos seguidos que dan al mismo bloque generico (pruebas/cruceFotos.js). Casas de a hacia b:
 * [ancho, alto, color, extra]; alto 0 = solar. Se juntan al final de ACERAS en fachadasCasa.js.
 */
export default [
  // Calle Caldera de Bandama, acera izquierda, paso 10 (centro, intento 0)
  { a: [-958.7, 302.9], b: [-949.4, 306.5], fondo: 9, dentro: [0.356, -0.935], ajustar: true, casas: [
    [10, 12, '#ecd591']] },
  // Calle Coronel Bens, acera derecha, pasos 7-8 (centro, intento 0)
  { a: [-230.3, 379.5], b: [-238, 346.8], fondo: 9, dentro: [0.974, -0.228], ajustar: true, casas: [
    [13, 4, '#a9bb45'], [20.6, 4, '#e3c898']] },
  // Calle Francos, acera derecha, paso 18 (centro, intento 0)
  { a: [-149.8, 228.2], b: [-158.4, 233.3], fondo: 9, dentro: [-0.514, -0.858], ajustar: true, casas: [
    [10, 12, '#f3f1ea']] },
  // Calle Jolatero, acera derecha, paso 1 (centro, intento 0)
  { a: [123.7, 94.9], b: [132.1, 94.3], fondo: 9, dentro: [-0.066, -0.998], ajustar: true, casas: [
    [8.4, 6.6, '#f3f1ea']] },
  // Calle José Ortega y Gasset, acera izquierda, pasos 6-7 (centro, intento 0)
  { a: [-730.5, -178.5], b: [-718, -151.6], fondo: 9, dentro: [0.907, -0.422], ajustar: true, casas: [
    [12, 9.4, '#f3f1ea', { tienda: true }], [13, 9.4, '#f3f1ea'], [4.7, 0, '#f3f1ea', { solar: 'abierto' }]] },
  // Calle José Ortega y Gasset, acera izquierda, pasos 11-14 (centro, intento 0)
  { a: [-707.8, -130.1], b: [-684.1, -80.4], fondo: 9, dentro: [0.903, -0.43], ajustar: true, casas: [
    [8, 4, '#f3f1ea'], [19, 4, '#f3f1ea', { tienda: true }], [14, 0, '#f3f1ea', { solar: 'tapia' }], [14.1, 0, '#f3f1ea', { solar: 'coches' }]] },
  // Calle José Ortega y Gasset, acera izquierda, pasos 18-20 (centro, intento 0)
  { a: [-660.3, -31.2], b: [-656.1, -22.4], fondo: 9, dentro: [0.901, -0.433], ajustar: true, casas: [
    [9.8, 6.6, '#f3f1ea']] },
  // Calle La Catalina, acera izquierda, pasos 1-2 (centro, intento 0)
  { a: [-223.7, -66.5], b: [-202.8, -90.4], fondo: 9, dentro: [-0.752, -0.659], ajustar: true, casas: [
    [15.9, 6.6, '#e6d3b8', { tienda: true }], [15.8, 6.6, '#aaa8a5', { tienda: true }]] },
  // Calle La Porra, acera izquierda, paso 12 (centro, intento 0)
  { a: [-233.6, 410.4], b: [-228.4, 409.3], fondo: 9, dentro: [-0.215, -0.977], ajustar: true, casas: [
    [5.3, 6.6, '#5b5651']] },
  // Calle Paraguay, acera izquierda, paso 5 (centro, intento 0)
  { a: [-457.2, 133.7], b: [-453.2, 142.9], fondo: 9, dentro: [-0.917, 0.399], ajustar: true, casas: [
    [4.4, 0, '#f3f1ea', { solar: 'murete' }], [5.6, 9.4, '#f3f1ea']] },
  // Calle Quiroga, acera izquierda, paso 1 (centro, intento 0)
  { a: [113.8, 416.3], b: [123.8, 416.6], fondo: 9, dentro: [0.026, -1], ajustar: true, casas: [
    [10, 6.6, '#a9abad', { tienda: true }]] },
  // Calle Río de Oro, acera derecha, pasos 7-8 (centro, intento 0)
  { a: [-205.4, 337.6], b: [-192.1, 318.4], fondo: 9, dentro: [0.822, 0.57], ajustar: true, casas: [
    [9.6, 6.6, '#f3f1ea'], [13.8, 6.6, '#f3f1ea']] },
];
