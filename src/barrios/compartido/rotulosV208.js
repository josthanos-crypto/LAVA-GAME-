/**
 * (Version 210) Rótulos de los negocios del centro de Arrecife que se leen enteros en las fotos de Look Around de la
 * Version 208 (las fotos solo se miran). Solo el nombre, tal como se lee, en el punto de fachada del paso donde se ve:
 * su sitio a lo largo de la calle es aproximado. José Manuel dijo el 03/12/2026 que se pusieran todos y que, si hay que
 * quitar alguno, se quita más adelante. Si el mapa ya trae ese nombre cerca, no se repite (lo mira fachadasCasa.js).
 * Sale de _trabajo_fachadas/v208/v208_rotulos.py. Formato: [nombre, x, z, normal hacia la calle (x, z), tipo].
 * (Version 213) Repasados contra su foto los que parecían palabras sueltas: son el cartel de verdad (HOME, TABLA, FERRER,
 * CONSULTING, LISTAS DE BODA, TIENDA DE ANIMALES, ESCUELA de DANZA, Mercedes-Benz). Corregidos: la autoescuela es
 * «AUTOESCUELA BIT» y la clínica, «CLÍNICA DENTAL ROCH»; Islacolor y Kodak express eran un solo cartel; TABLA es un bar
 * y FERRER, una tienda de ropa. La sede de VOX pasa a tener su fachada entera (src/sedeVox.js).
 */
export default [
  ['Viajes Insular', -284.3, 501.6, 0.084, 0.996, 'gen'],  // Avenida Doctor Rafael González Hernández, paso 5, tramo v208_004
  ['Plata Castillo Clínica Dental', -199.0, 491.1, 0.192, 0.981, 'pharma'],  // Avenida Doctor Rafael González Hernández, paso 10, tramo v208_006
  ['Allianz', -72.5, 543.8, 0.986, -0.164, 'gen'],  // Avenida La Marina, paso 1, tramo v208_008
  ['La Rustica', -71.9, 547.6, 0.986, -0.164, 'food'],  // Avenida La Marina, paso 1, tramo v208_008
  ['CaixaBank', -54.4, 528.8, 0.442, 0.897, 'bank'],  // Avenida La Marina, paso 2, tramo v208_009
  ['Blue Marina Suites', 12.9, 496.9, 0.407, 0.913, 'gen'],  // Avenida La Marina, paso 5, tramo v208_010
  ['Correos', 31.7, 487.0, 0.402, 0.915, 'gen'],  // Avenida La Marina, paso 6, tramo v208_011
  ['PRIMOR', 182.8, 441.1, -0.891, 0.454, 'retail'],  // Avenida La Marina, paso 15, tramo v208_012
  ['hormicasa', -398.5, 541.2, -0.161, -0.987, 'retail'],  // Avenida Mancomunidad, paso 3, tramo v208_014
  ['RE/MAX', -530.0, 479.4, 0.078, 0.997, 'gen'],  // Avenida Mancomunidad, paso 17, tramo v208_015
  ['BROOKLYN FITBOXING', -105.4, 567.3, 0.468, 0.884, 'gen'],  // Blas Cabrera Felipe, paso 4, tramo v208_018
  ['BAR RESTAURANTE LA RUSTICA', -91.8, 560.1, 0.468, 0.884, 'food'],  // Blas Cabrera Felipe, paso 5, tramo v208_018
  ['Ibersys', -12.4, -113.4, 0.413, -0.911, 'tech'],  // Calle Agrupacion Folklorica Arrecife, paso 5, tramo v208_021
  ['telepizza', -522.6, 365.7, 0.965, -0.261, 'food'],  // Calle Almirante Boado Endeiza, paso 9, tramo v208_m01
  ['CaixaBank', 152.1, 452.4, 0.39, 0.921, 'bank'],  // Calle Amigos de Portonao, paso 8, tramo v208_044
  ['El Cafetito', -718.4, 280.1, -0.09, -0.996, 'food'],  // Calle Aniagua, paso 3, tramo v208_047
  ['Loterías y Apuestas del Estado', -632.3, 274.5, -0.072, -0.997, 'gen'],  // Calle Aniagua, paso 6, tramo v208_049
  ['BellPan', -579.0, 268.7, 0.483, -0.876, 'food'],  // Calle Aniagua, paso 13, tramo v208_052
  ['MAPFRE', -368.5, -310.6, 0.11, -0.994, 'gen'],  // Calle Antonio Armas Curbelo, paso 1, tramo v208_053 (recolocado en el juego)
  ['Plata & Reguera', 245.7, 401.6, 0.888, -0.459, 'gen'],  // Calle Aquilino Fernandez, paso 1, tramo v208_059
  ['ZURICH', -355.8, -2.9, -0.894, 0.447, 'gen'],  // Calle Argentina, paso 23, tramo v208_061
  ['Lua logopedia', -629.5, -73.7, -0.407, -0.913, 'pharma'],  // Calle Augusto Lorenzo, paso 18, tramo v208_m04
  ['LISTAS DE BODA', -362.4, 236.2, 0.975, -0.221, 'retail'],  // Calle Cabo Juby, paso 6, tramo v208_089
  ['cajamar', -879.9, -1.1, -0.939, -0.344, 'bank'],  // Calle Caldera de Taburiente, paso 3, tramo v208_093
  ['Celeste peluqueros', -903.4, 23.4, 0.939, 0.345, 'gen'],  // Calle Caldera de Taburiente, paso 6, tramo v208_094
  ['7 camicie', -904.7, 27.1, 0.939, 0.345, 'retail'],  // Calle Caldera de Taburiente, paso 6, tramo v208_094
  ['SEGUROS BILBAO', -383.4, 344.9, -1.0, -0.023, 'gen'],  // Calle Carlos Sáenz Infante, paso 2, tramo v208_m09
  ['ESCUELA de DANZA', -392.0, 360.6, 1.0, 0.022, 'gen'],  // Calle Carlos Sáenz Infante, paso 3, tramo v208_m10
  ['Lolita', -216.9, 484.8, 0.983, -0.183, 'retail'],  // Calle Coronel Bens, paso 2, tramo v208_114
  ['I.E.S. AGUSTIN ESPINOSA', -235.8, 433.3, 0.978, -0.21, 'gen'],  // Calle Coronel Bens, paso 5, tramo v208_117
  ['Ponte Bonita', -267.3, 248.3, 0.97, -0.243, 'retail'],  // Calle Coronel Bens, paso 19, tramo v208_128
  ['PELUQUERIA SITO (LA UNICA)', -265.1, 222.3, -0.956, 0.292, 'gen'],  // Calle Coronel Bens, paso 20, tramo v208_129
  ['CIN PINTURAS CIN CANARIAS', -324.1, 91.2, 0.907, -0.421, 'retail'],  // Calle Doctor Fleming, paso 8, tramo v208_m11 (recolocado en el juego)
  ['AUTOESCUELA BIT', -342.5, 50.0, 0.899, -0.439, 'gen'],  // Calle Doctor Fleming, paso 14, tramo v208_m12
  // (Version 213) «VOX Isla de Lanzarote» ya no va como rótulo de cajón: su fachada entera está en src/sedeVox.js
  ['TOKO BRAVO', -384.4, -79.1, -0.529, 0.849, 'gen'],  // Calle Doctor Fleming, paso 25, tramo v208_144
  ['MERCADO ARRECIFE', -381.1, -77.0, -0.529, 0.849, 'super'],  // Calle Doctor Fleming, paso 25, tramo v208_144
  ['Cabrera Medina', -139.1, 519.3, -0.998, 0.06, 'gen'],  // Calle Doctor Ruperto Gonzalez Negrin, paso 2, tramo v208_146
  ['TABLA', -138.4, 530.2, -0.998, 0.06, 'food'],  // Calle Doctor Ruperto Gonzalez Negrin, paso 3, tramo v208_146
  ['LA FABRICA DEL CARTUCHO', -428.2, 332.9, 0.028, 1.0, 'tech'],  // Calle El Daute, paso 1, tramo v208_151
  ['MAXCOOP', -642.3, 400.8, 0.279, -0.96, 'retail'],  // Calle El Greco, paso 3, tramo v208_m14
  ['Cash Fruta', -540.2, 235.5, 0.949, -0.315, 'super'],  // Calle Eugenio d'Ors, paso 2, tramo v208_181
  ['Arty Belleza', -490.9, 305.5, 0.935, -0.356, 'gen'],  // Calle Eugenio d'Ors, paso 11, tramo v208_187 (recolocado en el juego)
  ['El Rincón de Fajardo', -149.6, 93.1, 0.592, -0.806, 'gen'],  // Calle Fajardo, paso 4, tramo v208_190
  ['VITALDENT', -130.0, 109.4, 0.628, -0.778, 'pharma'],  // Calle Fajardo, paso 6, tramo v208_193
  ['Cabildo de Lanzarote Área de Empleo', -706.6, 301.0, 0.996, -0.092, 'gen'],  // Calle Fenauso, paso 3, tramo v208_204
  ['Noodle Zone', -707.9, 286.9, 0.996, -0.092, 'food'],  // Calle Fenauso, paso 4, tramo v208_204
  ['curbelo gestión inmobiliaria', -960.8, -25.7, -0.939, -0.345, 'gen'],  // Calle Garajonay, paso 28, tramo v208_231
  ['dorsia', -750.1, 390.1, 0.996, -0.093, 'pharma'],  // Calle Guenia, paso 1, tramo v208_236
  ['GENERALI', -729.2, 389.6, -0.957, -0.289, 'gen'],  // Calle Guenia, paso 1, tramo v208_237
  ['PASTELERÍA ARTESANAL', -489.9, -14.8, -0.44, -0.898, 'food'],  // Calle Góngora, paso 8, tramo v208_243
  ['VÍDEO SEGURIDAD', -644.7, 46.3, 0.436, 0.9, 'tech'],  // Calle Góngora, paso 22, tramo v208_251 (recolocado en el juego)
  ['TELECOMUNICACIONES', -641.1, 44.5, 0.436, 0.9, 'tech'],  // Calle Góngora, paso 22, tramo v208_251 (recolocado en el juego)
  ['TIENDA DE ANIMALES', -723.0, 103.9, 0.605, -0.796, 'retail'],  // Calle Góngora, paso 27, tramo v208_255
  ['TELEINSTAL S.L.', -711.0, -138.9, -0.897, 0.442, 'tech'],  // Calle José Ortega y Gasset, paso 9, tramo v208_282
  ['Fancy Cuts Barber Shop', -522.6, 237.0, 0.161, 0.987, 'gen'],  // Calle La Inés, paso 5, tramo v208_308
  ['yoigo', -367.7, 188.5, 0.426, 0.905, 'tech'],  // Calle La Inés, paso 16, tramo v208_310 (recolocado en el juego)
  ['HOME', -225.3, 393.5, -0.978, 0.207, 'gen'],  // Calle La Porra, paso 13, tramo v208_319
  ['FARMACIA La Destila', -316.9, 304.8, 0.997, -0.074, 'pharma'],  // Calle Luis Fajardo Ferrer, paso 9, tramo v208_331
  ['BESTIAL PRINT', -180.7, -85.7, -0.666, 0.746, 'tech'],  // Calle Nicaragua, paso 11, tramo v208_346
  ['LAS ISLAS', -426.7, 203.1, 0.905, -0.425, 'gen'],  // Calle Paraguay, paso 2, tramo v208_359
  ['¡Chao!', -428.4, 199.5, 0.905, -0.425, 'gen'],  // Calle Paraguay, paso 2, tramo v208_359
  ['IOC clínica dental', -434.7, 186.0, 0.905, -0.425, 'pharma'],  // Calle Paraguay, paso 3, tramo v208_359
  ['hormicasa', -656.0, 283.5, 0.997, -0.08, 'retail'],  // Calle Peñas del Chache, paso 7, tramo v208_377
  ['CONSULTING', -254.9, 35.4, -0.427, -0.904, 'gen'],  // Calle Portugal, paso 1, tramo v208_381
  ['ulises', -404.0, 93.1, 0.424, 0.906, 'gen'],  // Calle Portugal, paso 17, tramo v208_m24 (recolocado en el juego)
  ['Atlantis Servicio Jurídico', -147.9, 339.0, 0.082, -0.997, 'gen'],  // Calle Sol, paso 3, tramo v208_428
  ['Radiología Dental Canaria', -125.2, 340.8, 0.082, -0.997, 'pharma'],  // Calle Sol, paso 5, tramo v208_428
  ['FERRER', -719.7, 240.3, 0.096, 0.995, 'retail'],  // Calle Tagoror, paso 5, tramo v208_432
  ['Gestoría Administrativa', -743.6, 242.6, 0.096, 0.995, 'gen'],  // Calle Tagoror, paso 7, tramo v208_432
  ['FREMAP', -598.0, 317.7, 0.995, -0.097, 'pharma'],  // Calle Usaje, paso 1, tramo v208_459
  ['CENTRO ASISTENCIAL', -600.4, 292.2, 0.995, -0.097, 'pharma'],  // Calle Usaje, paso 2, tramo v208_459
  ['Islacolor · Kodak express', -611.1, 220.9, -0.071, -0.998, 'tech'],  // Calle Yuco, paso 2, tramo v208_463 (un solo cartel: antes iban como dos)
  ['Mercedes-Benz', -637.7, 222.9, -0.081, -0.997, 'retail'],  // Calle Yuco, paso 4, tramo v208_465
  ['CLÍNICA DENTAL ROCH', -640.1, 211.2, 0.07, 0.998, 'pharma'],  // Calle Yuco, paso 4, tramo v208_466
];
