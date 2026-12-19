import { tuneTaxisPuertoDelCarmen, buildTaxisPuertoDelCarmen } from './taxisPuertoDelCarmen.js';

/**
 * (Version 216) Las dos paradas de taxi de Costa Teguise que trae OpenStreetMap (amenity = taxi; van en `taxis` de
 * public/map/costa-teguise.json): el nodo 605048160 (sin nombre) y el 12368003701 («Taxilanz»).
 *
 * Se hacen con lo mismo que las de Puerto del Carmen (taxisPuertoDelCarmen.js): tres plazas pintadas de amarillo en
 * la calle con coches más cercana, el poste con la placa de TAXI y los taxis aparcados. Los taxis son de Teguise, no
 * de Tías: como no se ha encontrado cómo van rotulados los de Teguise (ni reglamento ni foto), aparcan los taxis de
 * siempre del juego (blancos, modelo `taxi`), sin el techo beige ni el escudo de Tías. El número de plazas no viene
 * en el mapa: son tres.
 */

const CLAVE = 'paradasTaxiEste';

/** antes de levantar la ciudad (y de que parked.js reparta los coches) */
export function tuneTaxisCostaTeguise(map) {
  if (!map.este?.taxis?.length) return 0;
  return tuneTaxisPuertoDelCarmen(map, { puntos: map.este.taxis, calle: (r) => r.este, tipo: 'taxi', clave: CLAVE });
}

export function buildTaxisCostaTeguise(scene, map) {
  return buildTaxisPuertoDelCarmen(scene, map, { clave: CLAVE, nombre: 'paradas de taxi de Costa Teguise' });
}
