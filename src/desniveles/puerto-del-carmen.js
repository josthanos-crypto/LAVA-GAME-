/**
 * Desniveles de PUERTO DEL CARMEN y de la franja hasta Playa Honda (x -15100…-5400 · z -20…5900).
 *
 * 1) Relieve real: el juego exagera las cuestas 2,35 veces porque Arrecife es llano. Puerto del Carmen está en
 *    una ladera de verdad (del mar a la LZ-40 se suben 80 m): exagerado no se podía ni mirar. Al oeste de
 *    x = -7400 (Matagorda) el relieve va tal cual lo da el IGN, y entre x = -5400 (el borde de Playa Honda) y
 *    x = -7400 (el aeropuerto) se pasa poco a poco de exagerado a real (`relieveReal`, terrain.js).
 * 2) Bultos: el modelo del terreno trae escalones de piscinas, sótanos, muros y solares excavados. En las zonas
 *    con calles las cuestas se dejan, como mucho, en un 15 % (las calles más pinas del pueblo rondan el 12 %).
 *    La orilla y las playas no se tocan, ni los cruces a distinto nivel (van en trinchera.js).
 */
import { relieveReal } from '../terrain.js';
import { suavizarCuestas, rellenar } from './comun.js';
import { TRINCHERAS } from '../trinchera.js';

export const RELIEVE_REAL = { xNada: -5400, xLleno: -7400 };

/** se llama desde el prepararMapa del barrio, antes de levantar la ciudad */
export function desnivelesPuertoDelCarmen({ zonas = [], fijos = [] } = {}) {
  const real = relieveReal(RELIEVE_REAL);
  const suaves = zonas.map(z => ({ nombre: z.nombre, ...suavizarCuestas({ caja: z.caja, margen: 40, maxPendiente: 0.15, fijos, vueltas: 300 }) }));
  // 3) los cruces a distinto nivel (trinchera.js): el modelo del terreno trae a medias el terraplén de verdad y la
  //    muesca del puente. Alrededor de cada cruce el suelo se deja liso, empalmado con lo de alrededor, y encima
  //    trinchera.js pone su zanja o su terraplén
  const cruces = rellenar({ zonas: cajasDeCruces() });
  return { real, suaves, cruces };
}

/** la caja (con 20 m de margen) de la franja de cada cruce a distinto nivel del oeste */
function cajasDeCruces() {
  return TRINCHERAS.filter(t => t.o[0] < RELIEVE_REAL.xNada).map((t) => {
    const L = t.llano + t.rampa + 20, W = t.ancho + t.talud + 20;
    const xs = [], zs = [];
    for (const a of [-L, L]) for (const l of [-W, W]) {
      xs.push(t.o[0] + t.u[0] * a - t.u[1] * l);
      zs.push(t.o[1] + t.u[1] * a + t.u[0] * l);
    }
    return { x0: Math.min(...xs), x1: Math.max(...xs), z0: Math.min(...zs), z1: Math.max(...zs) };
  });
}
