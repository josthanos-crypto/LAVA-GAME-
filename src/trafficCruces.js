/**
 * (Version 217) CRUCES A MITAD DE CALLE, SOLO PARA EL TRÁFICO. El tráfico (traffic.js) enlaza las calles solo por sus
 * puntas. En Cercado Nuevo las calles que se metieron en la Version 215 acaban a mitad de las calles del mapa del norte
 * de Arrecife (que no se parte en las esquinas y no se toca): se veían unidas, pero ningún coche doblaba de unas a otras.
 *
 * Aquí, para la lista del tráfico (no para el dibujo), la calle de siempre se parte en dos en el punto donde acaba la
 * otra. Las dos mitades son copias con las mismas propiedades; las señales (`_sign`) se quedan en las puntas de verdad
 * y la esquina nueva va sin señal (prioridad a la derecha, como los cruces sin señal).
 */

const ZONAS = [
  { nombre: 'Cercado Nuevo', x0: 100, x1: 560, z0: -3440, z1: -2660 },
];
const TOCA = 1.5;    // la punta está sobre la otra calle si queda a menos de esto de su eje (m)
const PUNTA = 3;     // si ya cae a menos de esto de una punta de la otra, ya están enlazadas

const dentro = ([x, z]) => ZONAS.some(c => x >= c.x0 && x <= c.x1 && z >= c.z0 && z <= c.z1);

/** el punto del eje de r más cercano a q, si está a menos de TOCA y lejos de sus puntas: { i, punto } */
function sobre(r, q) {
  if (Math.hypot(r.p[0][0] - q[0], r.p[0][1] - q[1]) < PUNTA) return null;
  if (Math.hypot(r.p.at(-1)[0] - q[0], r.p.at(-1)[1] - q[1]) < PUNTA) return null;
  let mejor = null, md = TOCA;
  for (let i = 0; i < r.p.length - 1; i++) {
    const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
    const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1e-6;
    const t = Math.max(0, Math.min(1, ((q[0] - ax) * dx + (q[1] - az) * dz) / l2));
    const px = ax + dx * t, pz = az + dz * t, d = Math.hypot(px - q[0], pz - q[1]);
    if (d < md) { md = d; mejor = { i, punto: [q[0], q[1]] }; }
  }
  return mejor;
}

function partir(r, { i, punto }) {
  const sign = r._sign || [null, null];
  const a = { ...r, p: [...r.p.slice(0, i + 1), punto], _sign: [sign[0], null], _partida: r };
  const b = { ...r, p: [punto, ...r.p.slice(i + 1)], _sign: [null, sign[1]], _partida: r };
  for (const o of [a, b]) { delete o._paradas; delete o._cum; }
  return [a, b];
}

/** devuelve la lista del tráfico con las calles partidas donde otra acaba a mitad; cuenta las partidas en .partidas */
export function partirEnCruces(roads) {
  let lista = roads.slice(), partidas = 0;
  const puntas = [];
  for (const r of roads) for (const q of [r.p[0], r.p.at(-1)]) if (dentro(q)) puntas.push({ q, r });
  for (const { q, r: duena } of puntas) {
    for (let k = 0; k < lista.length; k++) {
      const r = lista[k];
      if (r === duena || r.glorieta || !r.p.some(dentro)) continue;
      const s = sobre(r, q);
      if (!s) continue;
      lista = [...lista.slice(0, k), ...partir(r, s), ...lista.slice(k + 1)];
      partidas++;
      break;
    }
  }
  lista.partidas = partidas;
  return lista;
}
