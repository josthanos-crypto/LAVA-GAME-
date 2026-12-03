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
  let autovia = 0, sinAcera = 0, unaAcera = 0, conBorde = 0;
  for (const r of map.roads) {
    if (!r.pdc || r.ped) continue;
    // la LZ-2 y sus ramales: autovía (sin aceras, con sus rayas de carriles; circunvalacion.js)
    if (/^(trunk|motorway)/.test(r.hw) && r.ow1 && !r.rb) {
      r.autovia = 1;
      r.lanes = r.lanes || (/_link$/.test(r.hw) ? 1 : 2);
      r.aceraL = 0; r.aceraR = 0;
      autovia++;
    } else if (!r.rb) {
      // (Version 211) las aceras, como dice OpenStreetMap en la calle (sidewalk: both, left, right, no); donde no dice
      // nada, sin acera las carreteras, ramales y caminos que no tienen casas al lado (r.sa, del conversor).
      // La derecha de la calle (de su primer punto al último) es el lado + de world.js
      const sw = r.sw;
      if (sw === 'no' || sw === 'none' || (r.sa && sw !== 'both' && sw !== 'yes' && sw !== 'left' && sw !== 'right')) {
        r.sinAcera = 1;
        sinAcera++;
      } else if (sw === 'left' || sw === 'right') {
        if (sw === 'left') r.sinAceraD = 1; else r.sinAceraI = 1;
        unaAcera++;
      }
      if (r.sinAcera) r.noParking = 1;
      // las carreteras (sin acera en algún lado): raya blanca de borde y arcén (world.js)
      if (r.sinAcera || r.sinAceraD || r.sinAceraI) { r.borde = 1; conBorde++; }
    }
  }
  // por dónde pasan las guaguas: toda calle del pueblo que tiene alguna parada de OpenStreetMap (por su nombre); sin
  // esto no entraban en la Avenida de las Playas, que es estrecha y de un solo sentido (traffic.js: r.guagua)
  const conParada = new Set();
  let callesGuagua = 0;
  for (const [x, z] of map.oeste.sentidos?.paradas || []) {
    let best = null, bd = 18;
    for (const r of map.roads) {
      if (!r.pdc || r.ped || r.rb) continue;
      for (let i = 0; i + 1 < r.p.length; i++) {
        const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
        const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
        if (d < bd) { bd = d; best = r; }
      }
    }
    if (!best) continue;
    best.guagua = 1;
    if (best.name) conParada.add(best.name);
  }
  for (const r of map.roads) if (r.pdc && !r.ped && (r.guagua || conParada.has(r.name))) { r.guagua = 1; callesGuagua++; }
  // las paradas de taxi, antes de que parked.js reparta los coches aparcados
  const paradasTaxi = tuneTaxisPuertoDelCarmen(map);
  // las terminales del aeropuerto, a su altura (en el mapa vienen sin plantas)
  for (const b of map.buildings) if (b.pdc && /aeropuerto/i.test(b.n || '')) { b.h = 14; b.k = 'gen'; }
  // su suelo: hueco en el suelo general y losas propias con el color de la foto aérea (puertoDelCarmenSuelo.js)
  tuneSueloPuertoDelCarmen(map);
  // las casas, blancas como en todo Lanzarote
  const blancas = blanquear(map, BARRIO.caja);
  map.puertoDelCarmen = { autovia, sinAcera, unaAcera, conBorde, callesGuagua, calles: [...conParada], paradasTaxi, blancas };
}

/** primera fase: antes de crear los locales */
export function construir({ scene, map }) {
  if (!map.oeste) return {};
  buildSueloPuertoDelCarmen(scene, map);
  // las piscinas de los apartamentos y los aparcamientos (puertoDelCarmenDetalle.js)
  buildDetallePuertoDelCarmen(scene, map);
  // las paradas de taxi: sus plazas pintadas y el poste (los taxis los pone parked.js)
  buildTaxisPuertoDelCarmen(scene, map);
  return {};
}
