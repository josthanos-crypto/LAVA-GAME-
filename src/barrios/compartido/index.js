/**
 * COMPARTIDO — lo que no es de un barrio concreto, porque está por toda la ciudad.
 *
 * Aquí van: la costa y el mar, el aeropuerto, la naturaleza de los solares, las señales
 * y los semáforos, las rotondas, los edificios con nombre de todo Arrecife (civic.js),
 * las tiendas (shops.js) y los detalles de azoteas y fachadas (cityDetail.js).
 *
 * Si algo de aquí se puede atar a un barrio, mejor va en la carpeta de ese barrio.
 * Ficha y límites: ./LEEME.md
 */

import { buildCoast } from '../../coast.js';
import { tunePaseoCosta, buildPaseoCosta } from '../../paseoCosta.js';
import { buildAeropuerto } from '../../aeropuerto.js';
import { buildAeropuertoReal } from '../../aeropuertoReal.js';
import { buildNaturaleza } from '../../naturaleza.js';
import { buildTrafficSigns } from '../../senales.js';
import { buildRoundabouts } from '../../roundabouts.js';
import { buildCivic } from '../../civic.js';
import { buildShops } from '../../shops.js';
import { buildCityDetail } from '../../cityDetail.js';
import { desnivelesResto } from '../../desniveles/resto.js';
import { redondearQuiebros } from '../../desniveles/quiebros.js';
import { applyOneWay } from '../../sentidos.js';
import { ajustarCalles } from '../../ajusteCalles.js';
import { tuneAparcadosArgana } from '../../aparcadosArgana.js';
import { tuneAcerasAMano } from '../../acerasAMano.js';
import { buildExplanadaReducto } from '../../explanadaReducto.js';
import { tuneRecorridoHonda, buildRecorridoHonda } from '../../recorridoHonda.js';
import { tuneRecintoFerial, buildRecintoFerial } from '../../recintoFerial.js';
import { tuneRotondaEntrada, buildRotondaEntrada } from '../../rotondaEntrada.js';
import { tuneReductoFoto, buildReductoFoto } from '../../reductoFoto.js';
import { tuneParqueTematico, buildParqueTematico } from '../../parqueTematico.js';
import { suelosSinFoto } from '../../sueloSinFoto.js';
import { tuneAvenidaFredOlsen, buildAvenidaFredOlsen } from '../../avenidaFredOlsen.js';
import { buildWalkIndex } from '../../aceras.js';
import { buildParadasGuagua } from '../../paradasGuagua.js';
import { tuneParqueComercialPuerto, buildParqueComercialPuerto, navesParqueSinFoto } from '../../parqueComercialPuerto.js';
import { buildRamblaArboles } from '../../ramblaArboles.js';
import { buildRamblaGimnasio } from '../../ramblaGimnasio.js';
import { buildRamblaPaseoExtras } from '../../ramblaPaseoExtras.js';
import { buildSanJoseJardin } from '../../sanJoseJardin.js';
import { tuneFaltabaCiudad } from '../../faltabaCiudad.js';
import { tuneNorteFoto, buildNorteFoto } from '../../norteFoto.js';
import { tuneRamblaFaltaba, buildRamblaFaltaba } from '../../ramblaFaltaba.js';
import { tuneAutoviaLZ2, buildAutoviaLZ2 } from '../../autoviaLZ2.js';
import { tuneParkingFajardo, buildParkingFajardo } from '../../parkingFajardo.js';
import { tuneMedianaGobernador, buildMedianaGobernador } from '../../medianaGobernador.js';
import { buildRotulosCapturas } from '../../rotulosCapturas.js';
import { buildContenedoresHospital } from '../../contenedoresHospital.js';
import { tuneRamblaMuroNorte, buildRamblaMuroNorte } from '../../ramblaMuroNorte.js';
import { tuneFachadasCasa } from './fachadasCasa.js';
import { tuneSolares, buildSolares } from '../../solares.js';
import { tuneAparcadosFotos } from '../../aparcadosFotos.js';
import { tuneCircunvalacion } from '../../circunvalacion.js';

export const BARRIO = {
  id: 'compartido',
  nombre: 'Compartido (toda la ciudad)',
  caja: null,   // no tiene caja: se reparte por toda Arrecife
};

/** retoques al mapa antes de levantar la ciudad */
export function prepararMapa(map) {
  // (Version 201) la circunvalación: los trozos de calzada que faltaban y, como es autovía, sin aceras
  tuneCircunvalacion(map);
  // las cuestas bruscas de lo que queda fuera de los barrios (carreteras, periferia), suavizadas
  map.desnivelesResto = desnivelesResto();
  // y los pocos picos y uves que quedaban en mitad de una calle, redondeados
  map.quiebros = redondearQuiebros();
  // el parque comercial de la salida a Costa Teguise (IKEA, Electron): no es de ningún barrio
  tuneParqueComercialPuerto(map);
  // lo que faltaba a lo largo de la Rambla Medular (junto a la comisaría, el cuartel): no venía en el mapa
  tuneRamblaFaltaba(map);
  // las naves que faltaban en los polígonos industriales (nordeste de Arrecife y Playa Honda)
  tuneFaltabaCiudad(map);
  // la franja del norte, con la foto aérea oficial en vez de la arena pintada
  tuneNorteFoto(map);
  // el Recinto Ferial (junto al Cabildo): no es un bloque de pisos, es la cubierta de las fiestas con su aparcamiento
  tuneRecintoFerial(map);
  // la rotonda grande de entrada, junto al Cabildo: sus tres palmeras
  tuneRotondaEntrada(map);
  // esa zona (Recinto Ferial, Cabildo y Parque Temático) con la foto aérea oficial como suelo, y el parque sin césped
  tuneReductoFoto(map);
  // (Version 192) el Parque Temático en 3D, con sus palmeras
  tuneParqueTematico(map);
  // la Avenida Fred Olsen a lo largo de la Playa del Reducto: foto aérea de suelo y las palmeras de la arena
  tuneAvenidaFredOlsen(map);
  // aceras libres: las calles se ajustan a lo que dejan las fachadas y, si no basta, la fachada se echa atrás
  // (ajusteCalles.js). Va aquí, al final, para respetar los edificios que los barrios marcan como hechos a mano.
  // El índice de aceras (aceras.js) se hizo antes con las anchuras viejas: se rehace.
  applyOneWay(map);
  // (Version 188) las calles donde las fotos de frente enseñan coches aparcados en línea (los pone parked.js).
  // (Version 189) Va antes de ajustar las calles: las de sentido único de esa lista no bajan de 5,75 m
  tuneAparcadosFotos(map);
  map.ajusteCalles = ajustarCalles(map);
  // Argana Alta: las calles estrechas de sentido único, con coches aparcados en línea (después de medir las aceras)
  tuneAparcadosArgana(map);
  // (Version 191) aceras a mano donde la medida automática deja escalón o franja gris (acerasAMano.js)
  tuneAcerasAMano(map);
  // el aparcamiento de fuera del Deiland Plaza, con sus coches (vídeo del recorrido Playa Honda → tanatorio)
  tuneRecorridoHonda(map);
  // la autovía LZ-2 hasta Playa Honda: sus palmeras (kit de vídeos del 20-11-2026)
  tuneAutoviaLZ2(map);
  // (Version 167) el palmeral de la isleta de la calle Gobernador José García Hernández
  tuneMedianaGobernador(map);
  // (paseo de la costa, 10-12-2026) el paseo marítimo de la costa, del Cabildo a Playa Honda: sus palmeras
  tunePaseoCosta(map);
  // (Version 167) el aparcamiento de varias plantas de Doctor Juan Negrín con Triana
  tuneParkingFajardo(map);
  // (Version 168) las palmeras de la acera norte de la Rambla Medular, a la altura del 34-36
  tuneRamblaMuroNorte(map);
  buildWalkIndex(map.roads);
  // (Version 180) las fachadas que seguían genéricas, de la segunda pasada de capturas de casa: lo último
  tuneFachadasCasa(map);
  // (Version 226) lo que sigue genérico en el polígono del IKEA (sin foto de Apple) se queda como nave, no como casa con tienda
  navesParqueSinFoto(map);
  // (Version 187) los solares que han ido dejando las aceras de todos los barrios: qué es cada uno (tapia, murete,
  // abierto o con coches). Lo último de todo: necesita el mapa ya terminado
  tuneSolares(map);
}

/**
 * Antes que nada: la orilla de todo Arrecife. Va la primera (como siempre ha ido) para
 * que los muelles, el paseo y el castillo de encima de ella se dibujen encima.
 */
export function construirPrimero({ scene, map, colliders, story }) {
  // la orilla cerrada (menos el muro de la misión, que es el que cede)
  const coast = buildCoast(scene, map, colliders, { skip: [story.site.wallLine] });
  // (paseo de la costa, 10-12-2026) el paseo marítimo de la costa: losas, muro de piedra, farolas y bancos
  const paseoCosta = buildPaseoCosta(scene, colliders);
  return { coast, paseoCosta };
}

/** primera fase: antes de crear los locales */
export function construir({ scene, map, colliders, touch, story }) {
  // aeropuerto de Lanzarote (ACE), borde suroeste de Arrecife
  // (Version 209) con Puerto del Carmen en el mapa va el de verdad, en su sitio (aeropuertoReal.js)
  const aeropuerto = buildAeropuertoReal(scene, map) || buildAeropuerto(scene);
  // la explanada de aparcar de junto al Cabildo, al oeste del Reducto (capturas de «recursos»)
  buildExplanadaReducto(scene, map);
  // del vídeo Deiland Plaza → tanatorio: aparcamiento del Deiland, cartel del municipio, letras ARRECIFE y jardineras
  buildRecorridoHonda(scene, colliders, map);
  // la autovía LZ-2: pórticos de destinos, carteles de salida, señal del aeropuerto y pantalla acústica
  buildAutoviaLZ2(scene, colliders, map);
  // (Version 167) la mediana con arbustos y la araucaria de la calle Gobernador José García Hernández
  buildMedianaGobernador(scene, map);
  buildParkingFajardo(scene, map);
  // (Version 168) los rotulos de Ocaso Seguros, Clinica San Vicente y Casa Decor; los contenedores del parking
  // de los medicos; y el muro blanco de la acera norte de la Rambla Medular
  buildRotulosCapturas(scene, map);
  buildContenedoresHospital(scene, colliders);
  buildRamblaMuroNorte(scene, colliders, map);
  // el Recinto Ferial: la cubierta con el escenario y el aparcamiento
  buildRecintoFerial(scene, colliders, map);
  // la isleta de picón de la rotonda grande de entrada (no venía en la lista de rotondas)
  buildRotondaEntrada(scene);
  buildReductoFoto(scene, colliders);
  buildParqueTematico(scene, colliders, map, { touch });
  // la Avenida Fred Olsen: carril bici rojo, bancos, torre del socorrista y pasarelas de la playa
  buildAvenidaFredOlsen(scene, colliders);
  // las paradas de guagua reales de toda la ciudad (OpenStreetMap), con su nombre; las guaguas paran en ellas
  const paradas = buildParadasGuagua(scene, map, colliders);
  // el parque comercial de la salida a Costa Teguise: IKEA, Electron, las canchas de pádel y los aparcamientos
  buildParqueComercialPuerto(scene, colliders, map);
  // la Rambla Medular: el paseo del centro con sus dos filas de árboles
  const rambla = buildRamblaArboles(scene, colliders, map);
  // las máquinas de hacer deporte del paseo de la Rambla
  buildRamblaGimnasio(scene, colliders, rambla.userData.centros);
  buildRamblaPaseoExtras(scene, rambla.userData.centros);
  // el jardín de picón con matas de la loma del Castillo de San José
  buildSanJoseJardin(scene, map);
  // el suelo de la franja del norte de Arrecife, con su foto aérea
  buildNorteFoto(scene);
  // el aparcamiento de verdad del ALDI y los rótulos de la zona de la comisaría
  buildRamblaFaltaba(scene, colliders, map);
  // rotondas con su isleta y su escultura
  const roundabouts = buildRoundabouts(scene, colliders);
  // edificios y sitios con nombre de toda la ciudad (cabildo, comisarías, hoteles, colegios...)
  const civic = buildCivic(scene, map);
  // más naturaleza por los solares: tuneras, arbustos, rocas de lava, matos y dragos
  buildNaturaleza(scene, map, { count: touch ? 90 : 200 });
  // señales de STOP, ceda el paso y velocidad en los cruces (el tráfico las respeta: traffic.js)
  const senales = buildTrafficSigns(scene, map.roads);
  // las tiendas y sus escaparates (la tiendita del chino y las demás)
  const shops = buildShops(scene, map, colliders);
  // azoteas, depósitos, balcones y demás detalles de los edificios del mapa
  const cityDetail = buildCityDetail(scene, map);
  // (Version 187) los solares vacíos: tierra, tapia de bloque, portón, matos y escombro. Al final: para entonces ya
  // se sabe dónde hay un aparcamiento hecho a mano (map.firmesAparcamiento) y no se pisa
  buildSolares(scene, colliders, map);
  // (Version 192) el suelo de foto aérea de la ciudad, sin aspecto de foto de satélite (tierra con grano)
  suelosSinFoto(scene, { touch });

  return { aeropuerto, roundabouts, civic, senales, shops, cityDetail, paradas };
}
