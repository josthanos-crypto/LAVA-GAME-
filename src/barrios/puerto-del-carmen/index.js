/**
 * PUERTO DEL CARMEN (Tías) — con Los Pocillos, Matagorda, la LZ-40 y la franja del aeropuerto hasta Playa Honda.
 * Las calles, casas, rótulos y rotondas salen de OpenStreetMap (Version 209): van en su propio archivo,
 * `public/map/puerto-del-carmen.json` (las piezas llevan `pdc`), y se juntan al mapa al cargar (mapaOeste.js).
 *
 * Límites en metros del juego: x de -12960 a -5320, z de 350 a 4900.
 * Ficha completa: ./LEEME.md
 */

import { desnivelesPuertoDelCarmen } from '../../desniveles/puerto-del-carmen.js';
import { blanquear } from '../compartido/blanquear.js';
import { prepararCallesOsm } from '../compartido/callesOsm.js';
import { tuneSueloPuertoDelCarmen, buildSueloPuertoDelCarmen } from '../../puertoDelCarmenSuelo.js';
import { buildDetallePuertoDelCarmen } from '../../puertoDelCarmenDetalle.js';
import { tuneTerminales, buildTerminales } from '../../terminalesAeropuerto.js';
import { buildAeropuertoExtras } from '../../aeropuertoExtras.js';
import { tuneTaxisPuertoDelCarmen, buildTaxisPuertoDelCarmen } from '../../taxisPuertoDelCarmen.js';

export const BARRIO = {
  id: 'puerto-del-carmen',
  nombre: 'Puerto del Carmen',
  caja: { x0: -12960, x1: -5320, z0: 350, z1: 4900 },
};

// las zonas con calles, para quitar los bultos del terreno (desniveles) — el pueblo y la franja del aeropuerto
const ZONAS = [
  { nombre: 'el aeropuerto y la LZ-2', caja: { x0: -6750, x1: -5400, z0: 450, z1: 2050 } },
  { nombre: 'Matagorda y Los Pocillos', caja: { x0: -9300, x1: -6000, z0: 2050, z1: 4500 } },
  { nombre: 'Puerto del Carmen', caja: { x0: -12960, x1: -9300, z0: 3150, z1: 4900 } },
];

/** retoques al mapa antes de levantar la ciudad */
export function prepararMapa(map) {
  if (!map.oeste) return;   // sin su archivo no hay pueblo
  // relieve real (sin exagerar) y fuera los bultos del terreno en las zonas con calles
  map.desnivelesPuertoDelCarmen = desnivelesPuertoDelCarmen({ zonas: ZONAS });
  // autovía, aceras, rayas de borde y calles de guagua: lo mismo que en el este (compartido/callesOsm.js)
  const { autovia, sinAcera, unaAcera, conBorde, callesGuagua, calles } = prepararCallesOsm(map, r => r.pdc, map.oeste.sentidos?.paradas || []);
  // las paradas de taxi, antes de que parked.js reparta los coches aparcados
  const paradasTaxi = tuneTaxisPuertoDelCarmen(map);
  // las terminales del aeropuerto llevan modelo propio (terminalesAeropuerto.js)
  tuneTerminales(map);
  // su suelo: hueco en el suelo general y losas propias con el color de la foto aérea (puertoDelCarmenSuelo.js)
  tuneSueloPuertoDelCarmen(map);
  // las casas, blancas como en todo Lanzarote
  const blancas = blanquear(map, BARRIO.caja);
  map.puertoDelCarmen = { autovia, sinAcera, unaAcera, conBorde, callesGuagua, calles, paradasTaxi, blancas };
}

/** primera fase: antes de crear los locales */
export function* construir({ scene, colliders, map }) {
  if (!map.oeste) return {};
  yield;
  buildTerminales(scene, map, colliders);
  yield;
  // (Version 232) torre de control, aviones en sus pasarelas, focos y pintura de la pista (aeropuertoExtras.js)
  buildAeropuertoExtras(scene, map, colliders);
  yield;
  buildSueloPuertoDelCarmen(scene, map);
  yield;
  // las piscinas de los apartamentos y los aparcamientos (puertoDelCarmenDetalle.js)
  buildDetallePuertoDelCarmen(scene, map);
  yield;
  // las paradas de taxi: sus plazas pintadas y el poste (los taxis los pone parked.js)
  buildTaxisPuertoDelCarmen(scene, map);
  yield;
  return {};
}
