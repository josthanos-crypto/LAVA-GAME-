/**
 * (Version 201) La circunvalación de Arrecife (LZ-3) como la autovía que es. Pedido por José Manuel el 30-11-2026 en el
 * puente de Francisco Matallana: «solo tienes un lado hecho, encima tienes una acera, que ahí no hay acera ni nada. Esto
 * es una circunvalación, está prohibido andar por ahí ... Arregla la circunvalación entera, tienes que ponerle las
 * líneas, todo».
 *
 *  - Huecos: el mapa del norte (public/extras/arrecife-norte-datos.js) se sacó recortando por un borde y junto a ese borde
 *    se perdieron trozos de las calzadas (la que va al este, 127 m bajo el puente de Francisco Matallana y 320 m entre el
 *    enlace de la LZ-1 y Maneje). Se rellenan con los puntos de OpenStreetMap (vías 460936062, 350119668, 196494347 y
 *    350119670), alargando la calle que llega hasta el hueco y acabando justo en la punta de la que sigue (así el
 *    tráfico pasa de una a otra).
 *  - Sin aceras ni bordillos (world.js), sin acera para el que va a pie (aceras.js) y sin patinadores (skaters.js): los
 *    peatones (peds.js) ya no iban por calles de 13 m o más.
 *  - Rayas de autovía (rayasAutovia): carriles de 3,5 m centrados en la calzada, línea continua en los dos bordes de los
 *    carriles y discontinua entre carril y carril. Las usan world.js y puenteRayas.js (dentro de las zanjas).
 */

const CARRIL = 3.5;

export const esAutovia = (r) => !!r.autovia;

// [punta donde se corta la calzada, puntos de OpenStreetMap hasta la punta de la calle que sigue]
const HUECOS = [
  // puente de Francisco Matallana: la calzada que va al este
  [[27.1, -1948.11], [[50, -1968], [74, -1986], [106, -2009], [120, -2018], [129.9, -2022.97]]],
  // puente de Francisco Matallana: la calzada que va al oeste, justo debajo del tablero
  [[125.26, -2037.26], [[105.32, -2025.5]]],
  // entre el enlace de la LZ-1 y Maneje: la calzada que va al este
  [[770.61, -2068.03], [[813.8, -2065.4], [849, -2060.9], [871.1, -2057.4], [889.1, -2053.9], [909.4, -2049.1],
    [947, -2038], [975.9, -2028.2], [1012.9, -2016.2], [1089.57, -1986.42]]],
  // y la que va al oeste, en la salida de la LZ-1
  [[787.25, -2082.59], [[750.4, -2084.44]]],
];

const esCircunvalacion = (r) => /circunvalaci/i.test(r.name || '') && !r.ped && !r.dirt && r.p?.length > 1;

export function tuneCircunvalacion(map) {
  const calzadas = map.roads.filter(esCircunvalacion);
  let rellenos = 0;
  for (const [punta, puntos] of HUECOS) {
    const r = calzadas.find((c) => Math.hypot(c.p.at(-1)[0] - punta[0], c.p.at(-1)[1] - punta[1]) < 0.5);
    if (!r) continue;   // ya está (el mapa trae la calle entera)
    const fin = puntos.at(-1);
    if (calzadas.some((c) => c !== r && Math.hypot(c.p.at(-1)[0] - fin[0], c.p.at(-1)[1] - fin[1]) < 0.5)) continue;
    r.p = [...r.p, ...puntos.map((q) => [...q])];
    rellenos++;
  }
  for (const r of calzadas) { r.autovia = 1; r.aceraL = 0; r.aceraR = 0; }
  map.circunvalacion = { calzadas: calzadas.length, rellenos };
}

/** las rayas de una calzada de autovía: desplazamientos (izquierda +) de las continuas y de las discontinuas */
export function rayasAutovia(r) {
  const n = Math.max(1, Math.round(r.lanes || 2));
  const ancho = Math.min(n * CARRIL, r.w - 1.2);
  const continuas = [ancho / 2, -ancho / 2];
  const discontinuas = [];
  for (let k = 1; k < n; k++) discontinuas.push(-ancho / 2 + (ancho * k) / n);
  return { continuas, discontinuas };
}

/** lo que se aparta del eje de la calzada el centro del carril de la derecha (traffic.js; la derecha, positiva) */
export function carrilDerecho(r) {
  const n = Math.max(1, Math.round(r.lanes || 2));
  const ancho = Math.min(n * CARRIL, r.w - 1.2);
  return ancho / 2 - ancho / n / 2;
}
