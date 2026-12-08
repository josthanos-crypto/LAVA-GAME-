/**
 * Desniveles de la SUBIDA A TAHÍCHE y del pueblo (x -1000…1900 · z -7300…-3000).
 *
 * El relieve es el del IGN, exagerado como en Arrecife y en Costa Teguise (la carretera sube de unos 75 m sobre el
 * mar, donde se acaban las calles de Arrecife, a unos 130 m en el pueblo). El modelo del terreno trae escalones de
 * solares, muros y huertas: en las zonas con casas las cuestas se dejan, como mucho, en un 15 %. Las montañas (la de
 * Tahíche, al este del pueblo, y la de Maneje, al oeste) y el malpaís no se tocan: las cajas solo cogen lo edificado.
 */
import { suavizarCuestas } from './comun.js';

/** se llama desde el prepararMapa del barrio, antes de levantar la ciudad */
export function desnivelesTahiche({ zonas = [], fijos = [] } = {}) {
  return zonas.map(z => ({ nombre: z.nombre, ...suavizarCuestas({ caja: z.caja, margen: 30, maxPendiente: 0.15, fijos, vueltas: 300 }) }));
}
