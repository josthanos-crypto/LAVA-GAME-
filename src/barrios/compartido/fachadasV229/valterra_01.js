// (Version 229) valterra_01: tramos v229_0736 a v229_0743. Calles: Calle Badajoz, Calle Doctor Gómez Ulla, Calle El Malacabado, Calle La Añaza, Calle Lérida, Calle Tarragona, Calle Velázquez.
// Casas de a hacia b: [ancho, alto, color, extra]; alto 0 = solar. Indice en INDICE.md.
export default [
  // Calle Badajoz, acera izquierda, pasos 21121-21122 (valterra, intento 0)
  { a: [371.4, -399.5], b: [373.9, -407.1], fondo: 9, dentro: [-0.944, -0.331], ajustar: true, casas: [
    [8, 4, '#f3f1ea']] },
  // Calle Doctor Gómez Ulla, acera izquierda, pasos 21055-80387 (valterra, intento 0)
  { a: [94.6, -377.1], b: [86.8, -368], fondo: 9, dentro: [0.772, 0.636], ajustar: true, casas: [
    [12, 9.4, '#8f8f8c', { tienda: true }]] },
  // Calle El Malacabado, acera izquierda, pasos 21006-21010 (valterra, intento 0)
  { a: [592.4, -348.9], b: [617.2, -390], fondo: 9, dentro: [-0.87, -0.493], ajustar: true, casas: [
    [4.4, 6.6, '#e9e6dc'], [4.1, 0, '#f1eee7', { solar: 'sin_ver' }], [4, 6.6, '#f3f1ea'], [9.1, 6.6, '#f3f1ea'], [9.1, 6.6, '#f3f1ea'], [4.1, 6.6, '#e9e6dc'], [4.6, 6.6, '#f3f1ea'], [4.3, 0, '#f1eee7', { solar: 'sin_ver' }], [4.3, 6.6, '#e9e6dc']] },
  // Calle La Añaza, acera derecha, pasos 21112-80778 (valterra, intento 0)
  { a: [511.5, -155.9], b: [503.9, -158.5], fondo: 9, dentro: [0.355, -0.935], ajustar: true, casas: [
    [8, 6.6, '#efe3c4']] },
  // Calle Lérida, acera derecha, pasos 21103-80938 (valterra, intento 0)
  { a: [271.9, -361.9], b: [279.7, -359.6], fondo: 9, dentro: [-0.286, 0.958], ajustar: true, casas: [
    [8.1, 9.4, '#9c6b6b', { tienda: true }]] },
  // Calle Lérida, acera derecha, pasos 21104-80940 (valterra, intento 0)
  { a: [302.9, -353.4], b: [310.6, -351], fondo: 9, dentro: [-0.273, 0.962], ajustar: true, casas: [
    [8, 12, '#f3f1ea', { tienda: true }]] },
  // Calle Tarragona, acera izquierda, pasos 21029-81395 (valterra, intento 0)
  { a: [271.7, -379.5], b: [267.7, -390.8], fondo: 9, dentro: [-0.933, 0.361], ajustar: true, casas: [
    [12, 4, '#e4cfc9', { tienda: true }]] },
  // Calle Velázquez, acera izquierda, pasos 20919-81482 (valterra, intento 0)
  { a: [264.3, -470.5], b: [256.7, -473.2], fondo: 9, dentro: [-0.328, 0.945], ajustar: true, casas: [
    [8, 9.4, '#f3f1ea', { tienda: true }]] },
];
