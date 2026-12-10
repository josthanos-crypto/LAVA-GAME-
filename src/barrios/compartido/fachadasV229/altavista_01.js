// (Version 229) altavista_01: tramos v229_0000 a v229_0003. Calles: Calle Dos, Calle Los Rodeos, Calle Palma de Mallorca, Calle Telésforo Bravo.
// Casas de a hacia b: [ancho, alto, color, extra]; alto 0 = solar. Indice en INDICE.md.
export default [
  // Calle Dos, acera derecha, pasos 21843-81743 (altavista, intento 0)
  { a: [887.1, -1801.7], b: [898.4, -1805.8], fondo: 9, dentro: [0.355, 0.935], ajustar: true, casas: [
    [12, 9.4, '#a9abad']] },
  // Calle Los Rodeos, acera derecha, pasos 21750-80909 (altavista, intento 0)
  { a: [-232.6, -2001.1], b: [-260.2, -2035.3], fondo: 9, dentro: [0.778, -0.628], ajustar: true, casas: [
    [10.8, 12, '#f3f1ea', { tienda: true }], [10.4, 12, '#f3f1ea', { tienda: true }], [6.3, 12, '#efe3c4', { tienda: true }], [6.7, 12, '#f3f1ea', { tienda: true }], [9.8, 12, '#f3f1ea', { tienda: true }]] },
  // Calle Palma de Mallorca, acera izquierda, pasos 21735-81191 (altavista, intento 0)
  { a: [253.4, -951.3], b: [252.1, -943.4], fondo: 9, dentro: [0.986, 0.165], ajustar: true, casas: [
    [1.1, 6.6, '#dcb98c'], [6.9, 6.6, '#f3f1ea']] },
  // Calle Telésforo Bravo, acera izquierda, pasos 21773-81402 (altavista, intento 0)
  { a: [319.5, -1350.9], b: [318.2, -1343], fondo: 9, dentro: [0.987, 0.16], ajustar: true, casas: [
    [5, 6.6, '#f1e9dc'], [3, 0, '#f3f1ea', { solar: 'abierto' }]] },
];
