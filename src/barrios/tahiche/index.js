/**
 * LA SUBIDA A TAHÍCHE y TAHÍCHE — al norte de Arrecife, por la LZ-1 (Version 215).
 * Las calles, casas, rótulos, gasolineras y rotondas salen de OpenStreetMap: van en su propio archivo,
 * `public/map/tahiche.json` (las piezas llevan `tahiche`), y se juntan al mapa al cargar (mapaTahiche.js).
 *
 * Límites en metros del juego: x de -1000 a 1900, z de -7300 a -3000 (y las dos gasolineras de la carretera,
 * un poco más abajo).
 * Ficha completa: ./LEEME.md
 */

import { desnivelesTahiche } from '../../desniveles/tahiche.js';
import { explanadaDeCalle } from '../../desniveles/ladera.js';
import { prepararCallesOsm } from '../compartido/callesOsm.js';
import { tuneSueloTahiche, buildSueloTahiche } from '../../tahicheSuelo.js';
import { buildSitiosTahiche, buildDetalleTahiche } from '../../tahicheSitios.js';
import { buildFarolasTahiche } from '../../tahicheFarolas.js';
import { buildServicioTahiche } from '../../tahicheServicio.js';

export const BARRIO = {
  id: 'tahiche',
  nombre: 'La subida a Tahíche y Tahíche',
  caja: { x0: -1000, x1: 1900, z0: -7300, z1: -3000 },
};

// las zonas con casas, para quitar los bultos del terreno (desniveles). Solo lo edificado: ni la Montaña de Tahíche
// (al este del pueblo: su falda empieza hacia x = 950) ni el malpaís de la Fundación. Las cajas están medidas para que
// el suelo no se mueva más de 10 m: con la montaña dentro, la falda se derramaba sobre el pueblo (60 m).
const ZONAS = [
  { nombre: 'Urbanizaciones del sur (junto a las gasolineras)', caja: { x0: 100, x1: 1150, z0: -3420, z1: -2990 } },
  { nombre: 'Entre la primera rotonda y la de la Fundación', caja: { x0: 380, x1: 980, z0: -4330, z1: -3480 } },
  { nombre: 'Centro penitenciario', caja: { x0: 1560, x1: 1860, z0: -4360, z1: -3960 } },
  { nombre: 'Tahíche sur', caja: { x0: 280, x1: 1020, z0: -5000, z1: -4420 } },
  { nombre: 'Tahíche centro', caja: { x0: -330, x1: 900, z0: -5760, z1: -5020 } },
  { nombre: 'Tahíche norte (plaza)', caja: { x0: -150, x1: 1000, z0: -6000, z1: -5760 } },
  { nombre: 'Tahíche norte (polideportivo)', caja: { x0: -150, x1: 1180, z0: -6440, z1: -6000 } },
];
const BLANCO = [243, 241, 236];
// las calles que van por la falda de una montaña (la Avenida El Golf, por la de Tahíche)
const A_MEDIA_LADERA = ['Avenida El Golf'];

/** retoques al mapa antes de levantar la ciudad */
export function prepararMapa(map) {
  if (!map.tahiche) return;   // sin su archivo no hay nada
  map.desnivelesTahiche = desnivelesTahiche({ zonas: ZONAS });
  // las calles que van a media ladera: su explanada (si no, la calzada sale tumbada y el suelo le tapa un borde)
  map.explanadasTahiche = explanadaDeCalle({ calles: map.roads.filter(r => r.tahiche && A_MEDIA_LADERA.includes(r.name)) });
  // autovía (las dos calzadas de la LZ-1), aceras, rayas de borde y calles de guagua: compartido/callesOsm.js
  const calles = prepararCallesOsm(map, r => r.tahiche, map.tahiche.sentidos?.paradas || []);
  // su suelo: hueco en el suelo general y losas propias con el color de la foto aérea (tahicheSuelo.js)
  tuneSueloTahiche(map);
  // las casas, blancas como en todo Lanzarote
  let blancas = 0;
  for (const b of map.buildings) {
    if (!b.tahiche || b.k !== 'gen' || b.skip || b.ownFront || b.ownRoof || b.s || b.f) continue;
    b.f = BLANCO;
    blancas++;
  }
  map.tahicheCalles = { ...calles, blancas };
}

/** primera fase: antes de crear los locales */
export function* construir({ scene, map, colliders }) {
  if (!map.tahiche) return {};
  yield;
  buildSueloTahiche(scene, map);
  yield;
  // la piscina y los aparcamientos de OpenStreetMap, pintados en el suelo
  buildDetalleTahiche(scene, map);
  yield;
  // las entradas y vías de servicio (la del centro penitenciario, las de la Fundación…): franjas de asfalto o de tierra
  buildServicioTahiche(scene, map);
  yield;
  // el muro del centro penitenciario, los carteles de los sitios con nombre y el Juguete del Viento
  const sitios = buildSitiosTahiche(scene, map, colliders);
  yield;
  // las farolas de la LZ-1 y de las carreteras del pueblo, que el reparto general no llega a poner (tahicheFarolas.js)
  const farolas = buildFarolasTahiche(scene, map);
  yield;
  return { sitios, farolas };
}
