/**
 * (Version 215) CALLES A MEDIA LADERA. Una calle que va por la falda de una montaña (la Avenida El Golf, por la de
 * Tahíche) pisa un suelo que sube mucho de un borde al otro (y más con el relieve exagerado).
 * La calzada salía tumbada de lado y el suelo de la ladera le tapaba el borde de arriba.
 *
 * Aquí se le hace a la calle su explanada, como en una carretera de verdad: a lo ancho, el suelo se deja a la altura
 * que tiene en el eje de la calle (desmonte por el lado de la montaña y terraplén por el otro) y de ahí vuelve poco a
 * poco al suelo de siempre (el talud). A lo largo, la calle conserva su cuesta, algo alisada.
 *
 * Se retoca la misma malla de alturas que leen la tarjeta gráfica y el coche (como comun.js), ANTES de levantar la
 * ciudad. En las puntas sueltas de la calle la explanada se deshace poco a poco, para empalmar con lo que sigue.
 */
import * as THREE from 'three';
import { terrainGrid, terrainUniforms } from '../terrain.js';

const PASO = 5;   // metros entre los puntos del eje

const suave = (t) => { const u = Math.max(0, Math.min(1, t)); return u * u * (3 - 2 * u); };

/**
 * @param {{ calles: Array<{p:number[][], w:number}>, llano?: number, talud?: number, puntas?: number, alisar?: number }} o
 *   llano: metros a cada lado del borde de la calzada que quedan a la altura del eje; talud: metros en los que vuelve
 *   al suelo de siempre; puntas: metros en los que se deshace en cada punta suelta; alisar: metros de la media con la
 *   que se alisa la cuesta a lo largo
 * @returns {{ cambiadas: number, maxBaja: number, maxSube: number, metros: number } | null}
 */
export function explanadaDeCalle({ calles, llano = 8, talud = 26, puntas = 45, alisar = 20 }) {
  const t = terrainGrid();
  if (!t || !terrainUniforms.terrainOn.value || !calles?.length) return null;
  const { grid, nx, nz, x0, z0, cell } = t;
  const antes = (x, z) => {   // la altura de la malla (sin exagerar) en un punto, como la lee la tarjeta gráfica
    const fx = Math.max(0, Math.min(nx - 1.001, (x - x0) / cell - 0.5)), fz = Math.max(0, Math.min(nz - 1.001, (z - z0) / cell - 0.5));
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
    return (grid[j * nx + i] * (1 - u) + grid[j * nx + i + 1] * u) * (1 - v) + (grid[(j + 1) * nx + i] * (1 - u) + grid[(j + 1) * nx + i + 1] * u) * v;
  };
  // las puntas sueltas: las que no tocan la punta de otra de estas calles
  const k2 = (q) => Math.round(q[0]) + ',' + Math.round(q[1]);
  const veces = new Map();
  for (const r of calles) for (const q of [r.p[0], r.p.at(-1)]) veces.set(k2(q), (veces.get(k2(q)) || 0) + 1);
  const sueltas = [];
  for (const r of calles) for (const q of [r.p[0], r.p.at(-1)]) if (veces.get(k2(q)) === 1) sueltas.push(q);

  // el eje, punto a punto, con su altura (alisada a lo largo de cada calle)
  const eje = [];
  let metros = 0;
  for (const r of calles) {
    const pts = [];
    for (let i = 0; i + 1 < r.p.length; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / PASO));
      metros += L;
      for (let k = i ? 1 : 0; k <= n; k++) pts.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]);
    }
    const h = pts.map(q => antes(q[0], q[1])), m = Math.max(0, Math.round(alisar / PASO));
    pts.forEach((q, i) => {
      // media de los vecinos, sin pasarse de las puntas (la ventana se encoge: la punta se queda como está)
      const a = Math.min(m, i, pts.length - 1 - i);
      let s = 0;
      for (let k = i - a; k <= i + a; k++) s += h[k];
      const fin = sueltas.length ? Math.min(...sueltas.map(e => Math.hypot(e[0] - q[0], e[1] - q[1]))) : Infinity;
      eje.push([q[0], q[1], s / (2 * a + 1), r.w / 2 + llano, suave(fin / puntas)]);
    });
  }
  if (!eje.length) return null;

  // cada celda de la malla cerca del eje: a la altura del punto del eje más cercano, con su peso
  const alcance = Math.max(...eje.map(e => e[3])) + talud;
  const X0 = Math.min(...eje.map(e => e[0])) - alcance, X1 = Math.max(...eje.map(e => e[0])) + alcance;
  const Z0 = Math.min(...eje.map(e => e[1])) - alcance, Z1 = Math.max(...eje.map(e => e[1])) + alcance;
  const i0 = Math.max(1, Math.floor((X0 - x0) / cell - 0.5)), i1 = Math.min(nx - 2, Math.ceil((X1 - x0) / cell - 0.5));
  const j0 = Math.max(1, Math.floor((Z0 - z0) / cell - 0.5)), j1 = Math.min(nz - 2, Math.ceil((Z1 - z0) / cell - 0.5));
  const nuevas = [];
  let maxBaja = 0, maxSube = 0;
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const x = x0 + (i + 0.5) * cell, z = z0 + (j + 0.5) * cell;
    let mejor = null, d = Infinity;
    for (const e of eje) {
      const q = Math.hypot(e[0] - x, e[1] - z);
      if (q < d) { d = q; mejor = e; }
    }
    if (!mejor || d >= mejor[3] + talud) continue;
    const peso = mejor[4] * (d <= mejor[3] ? 1 : 1 - suave((d - mejor[3]) / talud));
    const q = j * nx + i, dif = (mejor[2] - grid[q]) * peso;
    if (Math.abs(dif) < 0.01) continue;
    nuevas.push([q, grid[q] + dif]);
    if (-dif > maxBaja) maxBaja = -dif;
    if (dif > maxSube) maxSube = dif;
  }
  const tex = terrainUniforms.terrainMap.value, datos = tex?.image?.data;
  for (const [q, v] of nuevas) {
    grid[q] = v;
    if (datos) datos[q] = THREE.DataUtils.toHalfFloat(v);
  }
  if (tex && nuevas.length) tex.needsUpdate = true;
  // (maxBaja y maxSube van en metros de la malla, sin exagerar)
  return { cambiadas: nuevas.length, maxBaja, maxSube, metros: Math.round(metros) };
}
