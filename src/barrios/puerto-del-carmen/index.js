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
import { tuneSueloPuertoDelCarmen, buildSueloPuertoDelCarmen } from '../../puertoDelCarmenSuelo.js';
import { buildDetallePuertoDelCarmen } from '../../puertoDelCarmenDetalle.js';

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
  let autovia = 0, sinAcera = 0;
  for (const r of map.roads) {
    if (!r.pdc) continue;
    // la LZ-2 y sus ramales: autovía (sin aceras, con sus rayas de carriles; circunvalacion.js)
    if (/^(trunk|motorway)/.test(r.hw) && r.ow1 && !r.rb) {
      r.autovia = 1;
      r.lanes = r.lanes || (/_link$/.test(r.hw) ? 1 : 2);
      r.aceraL = 0; r.aceraR = 0;
      autovia++;
    } else if (r.sa && !r.rb) {
      // carreteras, ramales y caminos sin casas al lado: sin acera
      r.sinAcera = 1;
      r.noParking = 1;
      sinAcera++;
    }
  }
  // las terminales del aeropuerto, a su altura (en el mapa vienen sin plantas)
  for (const b of map.buildings) if (b.pdc && /aeropuerto/i.test(b.n || '')) { b.h = 14; b.k = 'gen'; }
  // su suelo: hueco en el suelo general y losas propias con el color de la foto aérea (puertoDelCarmenSuelo.js)
  tuneSueloPuertoDelCarmen(map);
  // las casas, blancas como en todo Lanzarote
  const blancas = blanquear(map, BARRIO.caja);
  map.puertoDelCarmen = { autovia, sinAcera, blancas };
}

/** primera fase: antes de crear los locales */
export function construir({ scene, map }) {
  if (!map.oeste) return {};
  buildSueloPuertoDelCarmen(scene, map);
  // las piscinas de los apartamentos y los aparcamientos (puertoDelCarmenDetalle.js)
  buildDetallePuertoDelCarmen(scene, map);
  return {};
}
