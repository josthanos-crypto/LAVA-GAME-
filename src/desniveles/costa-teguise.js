/**
 * Desniveles de LAS CALETAS y COSTA TEGUISE (x 1900…8300 · z -7300…-1300).
 *
 * El relieve es el del IGN, exagerado como en Arrecife (es una ladera suave: del mar a lo alto de la urbanización se
 * suben unos 70 m en 2 km). El modelo del terreno trae escalones de piscinas, sótanos, muros y solares: en las zonas
 * con calles las cuestas se dejan, como mucho, en un 15 %. La orilla y las playas no se tocan (suavizarCuestas deja
 * fijo lo que está a ras de mar).
 */
import { suavizarCuestas } from './comun.js';

/** se llama desde el prepararMapa del barrio, antes de levantar la ciudad */
export function desnivelesCostaTeguise({ zonas = [], fijos = [] } = {}) {
  return zonas.map(z => ({ nombre: z.nombre, ...suavizarCuestas({ caja: z.caja, margen: 40, maxPendiente: 0.15, fijos, vueltas: 300 }) }));
}
