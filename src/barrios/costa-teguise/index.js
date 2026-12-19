/**
 * LAS CALETAS y COSTA TEGUISE — el este de Arrecife, pasada la rotonda de Los Mármoles (Version 212).
 * Las calles, casas, rótulos y rotondas salen de OpenStreetMap: van en su propio archivo,
 * `public/map/costa-teguise.json` (las piezas llevan `este`), y se juntan al mapa al cargar (mapaEste.js).
 *
 * Límites en metros del juego: x de 1900 a 8300, z de -7300 a -200.
 * Ficha completa: ./LEEME.md
 */

import { desnivelesCostaTeguise } from '../../desniveles/costa-teguise.js';
import { prepararCallesOsm } from '../compartido/callesOsm.js';
import { tuneSueloCostaTeguise, buildSueloCostaTeguise } from '../../costaTeguiseSuelo.js';
import { buildDetallePuertoDelCarmen } from '../../puertoDelCarmenDetalle.js';
import { buildMuellesEste } from '../../muellesEste.js';
import { buildTelamon } from '../../telamon.js';
import { buildMuelleCaletas } from '../../muelleCaletas.js';
import { tuneRotulosCaletas } from '../../rotulosCaletas.js';
import { tuneGolfCostaTeguise, buildGolfCostaTeguise } from '../../golfCostaTeguise.js';
import { tuneTaxisCostaTeguise, buildTaxisCostaTeguise } from '../../taxisCostaTeguise.js';
import { buildPuentesEste } from '../../puentesEste.js';

export const BARRIO = {
  id: 'costa-teguise',
  nombre: 'Las Caletas y Costa Teguise',
  caja: { x0: 1900, x1: 8300, z0: -7300, z1: -200 },
};

// las zonas con calles, para quitar los bultos del terreno (desniveles)
const ZONAS = [
  { nombre: 'Las Caletas', caja: { x0: 2450, x1: 4600, z0: -3000, z1: -1300 } },
  // (solo donde hay casas: más al oeste y al norte están las montañas, que no se tocan)
  { nombre: 'Costa Teguise', caja: { x0: 2900, x1: 7300, z0: -6200, z1: -3000 } },
];
const BLANCO = [243, 241, 236];

/** retoques al mapa antes de levantar la ciudad */
export function prepararMapa(map) {
  if (!map.este) return;   // sin su archivo no hay nada
  map.desnivelesCostaTeguise = desnivelesCostaTeguise({ zonas: ZONAS });
  // autovía, aceras, rayas de borde y calles de guagua, como en Puerto del Carmen (compartido/callesOsm.js)
  const calles = prepararCallesOsm(map, r => r.este, map.este.sentidos?.paradas || []);
  // su suelo: hueco en el suelo general y losas propias con el color de la foto aérea (costaTeguiseSuelo.js)
  tuneSueloCostaTeguise(map);
  // el campo de golf: las losas de suelo de debajo de su césped van finas (Version 216)
  const golf = tuneGolfCostaTeguise(map);
  // las dos paradas de taxi, antes de que parked.js reparta los coches aparcados (Version 216)
  const paradasTaxi = tuneTaxisCostaTeguise(map);
  // el rótulo de Grupo Tiagua, en la rotonda de entrada a Las Caletas (Version 216)
  const rotulos = tuneRotulosCaletas(map);
  // las casas, blancas como en todo Lanzarote (solo las nuevas: las naves de Los Mármoles se quedan como estaban)
  let blancas = 0;
  for (const b of map.buildings) {
    if (!b.este || b.k !== 'gen' || b.skip || b.ownFront || b.ownRoof || b.s || b.f) continue;
    b.f = BLANCO;
    blancas++;
  }
  map.costaTeguise = { ...calles, blancas, golf, paradasTaxi, rotulos };
}

/** primera fase: antes de crear los locales */
export function* construir({ scene, map, colliders }) {
  if (!map.este) return {};
  yield;
  buildSueloCostaTeguise(scene, map);
  yield;
  // las piscinas de los apartamentos y los aparcamientos
  buildDetallePuertoDelCarmen(scene, map, map.este, 'detalleCostaTeguise');
  yield;
  // los muelles y espigones de la costa
  buildMuellesEste(scene, map);
  yield;
  // el barco hundido de Las Caletas
  const telamon = buildTelamon(scene, map, colliders);
  yield;
  // la explanada con su murete y su escollera y la rampa de varada de la bahía del Telamón (Version 216)
  const muelleCaletas = buildMuelleCaletas(scene, map, colliders);
  yield;
  // el campo de golf: calles, greens y salidas (Version 216)
  const golf = buildGolfCostaTeguise(scene, map);
  yield;
  // las paradas de taxi: sus plazas pintadas y el poste (los taxis los pone parked.js)
  const taxis = buildTaxisCostaTeguise(scene, map);
  yield;
  // los pretiles de los seis puentes pequeños (Version 216)
  const puentes = buildPuentesEste(scene, map, colliders);
  yield;
  return { telamon, muelleCaletas, golf, taxis, puentes };
}
