/**
 * Aceras puestas a mano donde la medida automática (ajusteCalles.js) se queda corta y entre la acera y las casas
 * queda una franja de suelo gris más baja, o donde la acera no casa con la del tramo de al lado y hace escalón.
 *
 * Calle Fajardo, desde Doctor Juan Negrín (donde empieza la peatonal Hermanos Zerolo): el primer tramo, de doble
 * sentido, mide 7,5 m y lleva aceras hasta 6 m del eje; la calle de sentido único que sigue mide 3,6 m y tenía
 * aceras de 2,3 y 2,6 m. Quedaba un escalón de acera al pasar de un tramo al otro y una franja gris hasta las
 * fachadas (José Manuel, 29-11-2026: «se ve fatal el salto de acera»). Con 4,2 m la acera llega a la línea de la
 * del tramo ancho y a las casas (lo que se mete por debajo de un edificio no se ve).
 *
 * Va después de ajusteCalles.js y antes de rehacer el índice de aceras (buildWalkIndex).
 */
const ACERAS = [
  { name: 'Calle Fajardo', from: [-172.4, 69.3], w: 3.6, aceraL: 4.2, aceraR: 4.2 },
];

const cerca = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) < 1;

export function tuneAcerasAMano(map) {
  for (const f of ACERAS) {
    const r = map.roads.find(q => q.name === f.name && !q.ped && q.p?.length && cerca(q.p[0], f.from) && Math.abs(q.w - f.w) < 0.3);
    if (!r) continue;
    r.aceraL = f.aceraL;
    r.aceraR = f.aceraR;
  }
}
