/**
 * DESNIVELES — arreglos del relieve barrio por barrio (brief: BRIEF-DESNIVELES-PUENTES.md).
 *
 * El relieve del juego sale de una malla de alturas cada 10 m (terrain.js) que la tarjeta gráfica y el
 * coche leen igual. Aquí se retoca esa misma malla ANTES de levantar la ciudad (en el prepararMapa de
 * cada barrio): así lo que se ve y lo que pisa el coche siguen coincidiendo y no hace falta tocar
 * terrain.js. Cada barrio tiene su archivo en esta carpeta con sus zonas.
 */
import * as THREE from 'three';
import { terrainGrid, terrainUniforms } from '../terrain.js';
import { huellaCuestas, ponerCuestas, apuntandoCuestas, apuntarCuestas } from '../cuestasGuardadas.js';

// los mismos números que terrain.js (relieve exagerado por encima de KNEE metros)
const KNEE = 2.5, SOFT = 4;

const exag = () => terrainUniforms.terrainExag.value;

/**
 * (Version 242) cuestasGuardadas.js guarda el resultado de suavizarCuestas con la huella de lo que entra. Si se cambia
 * CÓMO se calcula (vueltaDeCuestas, el repaso suave, los umbrales de 0,03, 0,05 y 0,02), hay que subir este número:
 * así lo guardado deja de valer y se calcula de nuevo (y luego se rehace el archivo con ?grabarCuestas=1). Por si se
 * olvida, el primer trozo que se pide se calcula siempre y se compara con el archivo antes de poner nada guardado: si no
 * coincide, se calcula todo y sale un error en la consola.
 */
const CUESTAS_VERSION = 1;

/** altura que se ve a partir de la altura real (igual que terrainLift de terrain.js) */
function subir(h) {
  const e = Math.max(0, h - KNEE);
  return h + (exag() - 1) * e * e / (e + SOFT);
}

/** la altura real que da una altura vista (lo contrario de subir) */
function bajar(d) {
  const dd = d - KNEE;
  if (dd <= 0) return d;
  const a = exag(), b = SOFT - dd;
  return KNEE + (-b + Math.sqrt(b * b + 4 * a * SOFT * dd)) / (2 * a);
}

const dentroDe = (r, x, z) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1;

/** pasa a la imagen que lee la tarjeta gráfica las celdas de la malla que han cambiado */
function aLaTarjeta(grid, celdas) {
  const tex = terrainUniforms.terrainMap.value, datos = tex?.image?.data;
  if (!datos || !celdas.length) return;
  for (const q of celdas) datos[q] = THREE.DataUtils.toHalfFloat(grid[q]);
  tex.needsUpdate = true;
}

/**
 * Rellena hoyos y quita picos: dentro de cada rectángulo de `zonas` el suelo se sustituye por una
 * superficie lisa que empalma con lo que hay alrededor (como una sábana tensada entre los bordes).
 * Para los sótanos, solares excavados y bultos que traen los datos del terreno y que en el juego no existen.
 *
 * @param {{ zonas: Array<{x0:number,x1:number,z0:number,z1:number}>, vueltas?: number }} o
 * @returns {{ cambiadas: number, maxBaja: number, maxSube: number } | null}
 */
export function rellenar({ zonas, vueltas = 300 }) {
  const t = terrainGrid();
  if (!t || !terrainUniforms.terrainOn.value) return null;
  const { grid, nx, nz, x0, z0, cell } = t;
  const tocadas = [];
  let maxBaja = 0, maxSube = 0;
  for (const r of zonas) {
    const i0 = Math.max(1, Math.ceil((r.x0 - x0) / cell - 0.5)), i1 = Math.min(nx - 2, Math.floor((r.x1 - x0) / cell - 0.5));
    const j0 = Math.max(1, Math.ceil((r.z0 - z0) / cell - 0.5)), j1 = Math.min(nz - 2, Math.floor((r.z1 - z0) / cell - 0.5));
    if (i1 < i0 || j1 < j0) continue;
    const antes = [];
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) antes.push(grid[j * nx + i]);
    for (let n = 0; n < vueltas; n++) {
      let mov = 0;
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
        const q = j * nx + i, v = (grid[q - 1] + grid[q + 1] + grid[q - nx] + grid[q + nx]) / 4;
        mov = Math.max(mov, Math.abs(v - grid[q]));
        grid[q] = v;
      }
      if (mov < 0.005) break;
    }
    let k = 0;
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const q = j * nx + i, d = grid[q] - antes[k++];
      if (Math.abs(d) < 0.02) continue;
      tocadas.push(q);
      if (-d > maxBaja) maxBaja = -d;
      if (d > maxSube) maxSube = d;
    }
  }
  aLaTarjeta(grid, tocadas);
  return { cambiadas: tocadas.length, maxBaja, maxSube };
}

/**
 * Una vuelta de suavizarCuestas: cada celda viva con su vecina de la derecha, la de abajo y las dos diagonales de
 * abajo, por ese orden; si entre las dos hay más desnivel del que cabe (`lim1` en recto, `lim2` en diagonal), se
 * reparte lo que sobra entre las que se pueden mover (`libre`). Apunta en `movidas` las celdas que cambia y devuelve
 * lo más que ha sobrado en la vuelta.
 * (Version 235) Era lo que más pesaba de la barra de carga (4 s: con el relieve exagerado del juego casi todas las
 * zonas agotan sus vueltas), así que va escrita a mano, vecina por vecina y sin funciones por medio. Hace las mismas
 * cuentas y en el mismo orden que el bucle de antes (copia en _copia_antes_v235): el terreno sale idéntico.
 */
function vueltaDeCuestas(D, libre, viva, movidas, desde, hasta, w, h, lim1, lim2) {
  let peor = 0;
  for (let j = 0; j < h; j++) {
    const abajo = j < h - 1;
    for (let i = desde[j], fin = hasta[j]; i <= fin; i++) {
      const a = j * w + i;
      if (!viva[a]) continue;
      const la = libre[a];
      let da = D[a];
      if (i < w - 1) {
        const b = a + 1, lb = libre[b];
        if (la || lb) {
          const dif = D[b] - da, sobra = (dif < 0 ? -dif : dif) - lim1;
          if (sobra > 0) {
            if (sobra > peor) peor = sobra;
            const s = (dif < 0 ? -0.5 : 0.5) * sobra;
            if (la && lb) { D[a] += s * 0.5; D[b] -= s * 0.5; movidas[a] = 1; movidas[b] = 1; }
            else if (la) { D[a] += s; movidas[a] = 1; }
            else { D[b] -= s; movidas[b] = 1; }
            da = D[a];
          }
        }
      }
      if (!abajo) continue;
      {
        const b = a + w, lb = libre[b];
        if (la || lb) {
          const dif = D[b] - da, sobra = (dif < 0 ? -dif : dif) - lim1;
          if (sobra > 0) {
            if (sobra > peor) peor = sobra;
            const s = (dif < 0 ? -0.5 : 0.5) * sobra;
            if (la && lb) { D[a] += s * 0.5; D[b] -= s * 0.5; movidas[a] = 1; movidas[b] = 1; }
            else if (la) { D[a] += s; movidas[a] = 1; }
            else { D[b] -= s; movidas[b] = 1; }
            da = D[a];
          }
        }
      }
      if (i < w - 1) {
        const b = a + w + 1, lb = libre[b];
        if (la || lb) {
          const dif = D[b] - da, sobra = (dif < 0 ? -dif : dif) - lim2;
          if (sobra > 0) {
            if (sobra > peor) peor = sobra;
            const s = (dif < 0 ? -0.5 : 0.5) * sobra;
            if (la && lb) { D[a] += s * 0.5; D[b] -= s * 0.5; movidas[a] = 1; movidas[b] = 1; }
            else if (la) { D[a] += s; movidas[a] = 1; }
            else { D[b] -= s; movidas[b] = 1; }
            da = D[a];
          }
        }
      }
      if (i > 0) {
        const b = a + w - 1, lb = libre[b];
        if (la || lb) {
          const dif = D[b] - da, sobra = (dif < 0 ? -dif : dif) - lim2;
          if (sobra > 0) {
            if (sobra > peor) peor = sobra;
            const s = (dif < 0 ? -0.5 : 0.5) * sobra;
            if (la && lb) { D[a] += s * 0.5; D[b] -= s * 0.5; movidas[a] = 1; movidas[b] = 1; }
            else if (la) { D[a] += s; movidas[a] = 1; }
            else { D[b] -= s; movidas[b] = 1; }
            da = D[a];
          }
        }
      }
    }
  }
  return peor;
}

/**
 * Deja en `sig` las celdas «vivas» de la vuelta siguiente (las que se han movido en esta y las ocho de alrededor de
 * cada una) y, de cada fila, entre qué columnas caen (`desdeSig` = w y `hastaSig` = -1 si no hay ninguna). Limpia
 * `movidas`. Las movidas son celdas libres, que nunca están en el borde de la ventana: por eso las dos pasadas (a los
 * lados y luego arriba y abajo) no se salen ni mezclan una fila con la siguiente.
 */
function avivar(movidas, aux, sig, desdeSig, hastaSig, w, h) {
  const N = w * h;
  aux[0] = 0; aux[N - 1] = 0;
  for (let k = 1; k < N - 1; k++) aux[k] = movidas[k - 1] | movidas[k] | movidas[k + 1];
  for (let j = 0; j < h; j++) {
    const fila = j * w, arriba = j > 0 ? -w : 0, debajo = j < h - 1 ? w : 0;
    let d = w, u = -1;
    for (let i = 0; i < w; i++) {
      const k = fila + i, v = aux[k + arriba] | aux[k] | aux[k + debajo];
      sig[k] = v;
      if (v) { if (d === w) d = i; u = i; }
    }
    desdeSig[j] = d; hastaSig[j] = u;
  }
  movidas.fill(0);
}

/**
 * Quita las cuestas bruscas de una caja: donde el suelo sube más de `maxPendiente` entre dos puntos
 * vecinos de la malla, baja el alto y sube el bajo hasta dejarlo en esa pendiente (la tierra que se
 * quita de arriba va abajo, así las hondonadas estrechas se rellenan). No toca:
 *  - el agua ni la franja de costa (lo que se ve por debajo de `fijoBajo` metros);
 *  - los rectángulos de `fijos` (puentes, trincheras y piezas hechas a medida).
 *
 * @param {{ caja: {x0:number,x1:number,z0:number,z1:number}, margen?: number, maxPendiente?: number,
 *   fijoBajo?: number, fijos?: Array<{x0:number,x1:number,z0:number,z1:number}>, vueltas?: number }} o
 * @returns {{ celdas: number, cambiadas: number, maxBaja: number, maxSube: number, vueltas: number, ms: number } | null}
 */
export function suavizarCuestas({ caja, margen = 40, maxPendiente = 0.12, fijoBajo = 3.2, fijos = [], vueltas = 400 }) {
  const t0 = performance.now();
  const t = terrainGrid();
  if (!t || !terrainUniforms.terrainOn.value) return null;
  const { grid, nx, nz, x0, z0, cell, off } = t;
  const ci = (x) => Math.round((x - x0) / cell - 0.5), cj = (z) => Math.round((z - z0) / cell - 0.5);
  // ventana de trabajo: la caja con su margen y una celda más de borde, que no se mueve
  const i0 = Math.max(0, ci(caja.x0 - margen) - 1), i1 = Math.min(nx - 1, ci(caja.x1 + margen) + 1);
  const j0 = Math.max(0, cj(caja.z0 - margen) - 1), j1 = Math.min(nz - 1, cj(caja.z1 + margen) + 1);
  const w = i1 - i0 + 1, h = j1 - j0 + 1;
  if (w < 3 || h < 3) return null;

  const D = new Float32Array(w * h), antes = new Float32Array(w * h), libre = new Uint8Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, d = subir(Math.max(0, grid[(j + j0) * nx + i + i0] - off));
    D[k] = antes[k] = d;
    if (i === 0 || j === 0 || i === w - 1 || j === h - 1 || d <= fijoBajo) continue;
    const x = x0 + (i + i0 + 0.5) * cell, z = z0 + (j + j0 + 0.5) * cell;
    if (!fijos.some(r => dentroDe(r, x, z))) libre[k] = 1;
  }

  // (Version 242) si esta ventana ya está calculada y guardada (misma huella), se pone tal cual (cuestasGuardadas.js)
  const lim1 = maxPendiente * cell, lim2 = lim1 * Math.SQRT2;
  const ventana = { grid, nx, i0, j0, w, h };
  const huella = huellaCuestas({ ...ventana, libre, numeros: [CUESTAS_VERSION, lim1, vueltas, exag(), off, KNEE, SOFT, cell] });
  const puesta = ponerCuestas(huella, ventana);
  if (puesta) return { ...puesta, ms: Math.round(performance.now() - t0) };

  // vecinos: derecha, abajo y las dos diagonales (con su tope de desnivel). Solo se repasan las celdas
  // «vivas»: las que se han movido en la vuelta anterior y las de su alrededor (lo demás ya cumple)
  let viva = new Uint8Array(w * h).fill(1), sig = new Uint8Array(w * h);
  // de cada fila, entre qué columnas quedan celdas vivas (para no repasar la ventana entera en cada vuelta)
  let desde = new Int32Array(h), hasta = new Int32Array(h).fill(w - 1), desdeSig = new Int32Array(h), hastaSig = new Int32Array(h);
  const movidas = new Uint8Array(w * h), aux = new Uint8Array(w * h);
  let n = 0;
  for (; n < vueltas; n++) {
    if (vueltaDeCuestas(D, libre, viva, movidas, desde, hasta, w, h, lim1, lim2) < 0.03) break;
    avivar(movidas, aux, sig, desdeSig, hastaSig, w, h);
    const t = viva; viva = sig; sig = t;
    const d = desde; desde = desdeSig; desdeSig = d;
    const u = hasta; hasta = hastaSig; hastaSig = u;
  }

  // un repaso suave de lo que se ha movido, para que no queden aristas donde empieza la cuesta nueva
  for (let pasada = 0; pasada < 2; pasada++) {
    const C = D.slice();
    for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) {
      const k = j * w + i;
      if (!libre[k] || Math.abs(C[k] - antes[k]) < 0.05) continue;
      let s = 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) s += C[k + dj * w + di];
      D[k] = C[k] * 0.5 + s / 18;
    }
  }

  // de vuelta a la malla (alturas reales) y a la imagen que lee la tarjeta gráfica
  const tex = terrainUniforms.terrainMap.value, datos = tex?.image?.data;
  let cambiadas = 0, maxBaja = 0, maxSube = 0;
  const grabar = apuntandoCuestas(huella), cambios = [], valores = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const k = j * w + i, d = D[k] - antes[k];
    if (!libre[k] || Math.abs(d) < 0.02) continue;
    const q = (j + j0) * nx + i + i0;
    grid[q] = bajar(D[k]) + off;
    if (datos) datos[q] = THREE.DataUtils.toHalfFloat(grid[q]);
    if (grabar) { cambios.push(k); valores.push(grid[q]); }
    cambiadas++;
    if (-d > maxBaja) maxBaja = -d;
    if (d > maxSube) maxSube = d;
  }
  if (tex && cambiadas) tex.needsUpdate = true;
  if (grabar) apuntarCuestas(huella, { w, h, cambios, valores, vueltas: n, maxBaja, maxSube });
  return { celdas: w * h, cambiadas, maxBaja, maxSube, vueltas: n, ms: Math.round(performance.now() - t0) };
}

/**
 * Explanada: deja a una sola altura todo lo que cae dentro de los polígonos de `polis` o a menos de `radio`
 * metros de ellos, y lo empalma con el terreno de alrededor en `margen` metros. Un polígono de dos puntos es
 * un tramo. Sin `nivel` se queda con la media de lo que había. Para los edificios grandes: en el juego todo
 * sigue el terreno punto a punto, y sobre una cuesta un edificio de 200 m saldría torcido.
 *
 * @param {{ polis: number[][][], radio: number, margen: number, nivel?: number }} o
 * @returns {{ celdas: number, nivel: number } | null}  (nivel: en las unidades de la malla, para otra llamada)
 */
export function explanar({ polis, radio, margen, nivel }) {
  const t = terrainGrid();
  if (!t || !terrainUniforms.terrainOn.value) return null;
  const { grid, nx, nz, x0, z0, cell } = t;
  const R = radio + margen;
  const xs = polis.flat().map(q => q[0]), zs = polis.flat().map(q => q[1]);
  const i0 = Math.max(1, Math.floor((Math.min(...xs) - R - x0) / cell)), i1 = Math.min(nx - 2, Math.ceil((Math.max(...xs) + R - x0) / cell));
  const j0 = Math.max(1, Math.floor((Math.min(...zs) - R - z0) / cell)), j1 = Math.min(nz - 2, Math.ceil((Math.max(...zs) + R - z0) / cell));
  const lejos = (p, x, z) => {
    let d = Infinity, dentro = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [ax, az] = p[j], [bx, bz] = p[i], dx = bx - ax, dz = bz - az;
      const u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1)));
      d = Math.min(d, Math.hypot(x - ax - dx * u, z - az - dz * u));
      if (p.length > 2 && (az > z) !== (bz > z) && x < (ax - bx) * (z - bz) / (az - bz) + bx) dentro = !dentro;
    }
    return dentro ? 0 : d;
  };
  const celdas = [];
  let suma = 0, n = 0;
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const x = x0 + (i + 0.5) * cell, z = z0 + (j + 0.5) * cell;
    const d = Math.min(...polis.map(p => lejos(p, x, z)));
    if (d >= R) continue;
    celdas.push([j * nx + i, d]);
    if (d <= radio) { suma += grid[j * nx + i]; n++; }
  }
  if (!celdas.length) return null;
  const y = nivel ?? (n ? suma / n : null);
  if (y === null) return null;
  for (const [q, d] of celdas) {
    const k = Math.max(0, Math.min(1, (d - radio) / margen)), s = k * k * (3 - 2 * k);
    grid[q] = y + (grid[q] - y) * s;
  }
  aLaTarjeta(grid, celdas.map(c => c[0]));
  return { celdas: celdas.length, nivel: y };
}
