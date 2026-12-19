// (Version 229) lomo_01: tramos v229_0718 a v229_0723. Calles: Calle Oceano Atlantico, Calle Oceano Glaciar Artico, Calle Pedro Naveran, Calle Timon, Calle Velacho, Rambla Medular.
// Casas de a hacia b: [ancho, alto, color, extra]; alto 0 = solar. Indice en INDICE.md.
export default [
  // Calle Oceano Atlantico, acera derecha, pasos 22274-22275 (lomo, intento 0)
  { a: [1194.2, -1156.1], b: [1183.1, -1151.2], fondo: 9, dentro: [-0.43, -0.903], ajustar: true, casas: [
    [12, 4, '#efcfb0', { tienda: true }]] },
  // Calle Oceano Glaciar Artico, acera izquierda, pasos 22010-22009 (lomo, intento 0)
  { a: [1099.2, -1452.3], b: [1097.2, -1440.5], fondo: 9, dentro: [0.987, 0.159], ajustar: true, casas: [
    [11.9, 6.6, '#d8d8d6']] },
  // Calle Pedro Naveran, acera izquierda, pasos 22191-81229 (lomo, intento 0)
  { a: [1586.9, -1145.8], b: [1592, -1135], fondo: 9, dentro: [0.898, -0.439], ajustar: true, casas: [
    [12, 6.6, '#e6e6e2']] },
  // Calle Timon, acera derecha, pasos 22293-81450 (lomo, intento 0)
  { a: [875.6, -425.9], b: [906.7, -451.1], fondo: 9, dentro: [0.61, 0.793], ajustar: true, casas: [
    [12, 6.6, '#e9e9e6'], [11.5, 9.4, '#ddd9d2'], [16.5, 6.6, '#e9e9e6']] },
  // Calle Velacho, acera izquierda, pasos 22318-81481 (lomo, intento 0)
  { a: [676.7, -738.4], b: [680.5, -731.3], fondo: 9, dentro: [0.883, -0.47], ajustar: true, casas: [
    [4, 6.6, '#f3f1ea', { tienda: true }], [3, 6.6, '#f3f1ea'], [1, 6.6, '#2b3138']] },
  // Rambla Medular, acera derecha, pasos 22089-81561 (lomo, intento 0)
  { a: [-495.2, -395.4], b: [-503.1, -396.7], fondo: 9, dentro: [0.2, -0.98], ajustar: true, casas: [
    [1.8, 0, '#f1eee7', { solar: 'sin_ver' }], [6.2, 12, '#f3f1ea']] },
];
