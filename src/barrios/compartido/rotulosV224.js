/**
 * (Version 224) Rotulos de los tramos del centro que se quedaron sin poner en la 222. Cada uno en su sitio por su
 * direccion publica (Apple Maps, la web del negocio o la oficial) o, si no la tiene, por la foto y su calle. Solo el
 * nombre tal como se lee en la foto. Sale de _trabajo_fachadas/v224/rot224.py.
 * Formato: [nombre, x, z, normal hacia la calle (x, z), tipo].
 */
export default [
  ['Dirección Insular de la Administración General del Estado', -125.1, 573.7, 0.438, 0.899, 'gen'],  // Blas Cabrera Felipe, tramo v208_017: Blas Cabrera Felipe 6 (direccion publica)
  ['LA LUPE', -230.9, 409.8, 0.215, 0.977, 'gen'],  // Calle La Porra, tramo v208_317: Coronel Bens 9, esquina con La Porra (direccion publica)
  ['Sanitas', -218.4, -72.5, 0.752, 0.659, 'gen'],  // Calle La Catalina, tramo v208_306: esquina Doctor Gomez Ulla 15 / La Catalina (oficina Sanitas)
  ['GAME', -536.4, 410.0, -0.995, 0.1, 'gen'],  // Calle Ildefonsol Valls de la Torre, tramo v208_164: Coronel Ildefonso Valls de la Torre (Apple Maps); en el orden de la foto: veterinaria, optica, GAME (separado de los rotulos de al lado)
  ['CLINICA VETERINARIA', -537.8, 396.4, -0.995, 0.1, 'pharma'],  // Calle Ildefonsol Valls de la Torre, tramo v208_164: en la foto, en el mismo bloque que GAME y la optica (separado de los rotulos de al lado)
  ['PELUQUERIA QUINTERO', -728.0, -173.1, -0.907, 0.422, 'gen'],  // Calle José Ortega y Gasset, tramo v208_280: foto + camara en la Calle Jose Ortega y Gasset
  ['Autos Roso', -618.5, 367.5, -0.084, -0.996, 'gen'],  // Calle Manolo Millares, tramo v208_380: Manolo Millares 103 (Apple Maps) (separado de los rotulos de al lado)
  ['PODODENT', -111.9, -34.1, 0.746, 0.666, 'pharma'],  // Calle Cuba, tramo v208_135: Calle Laguna 9 (Apple Maps y su web)
];
