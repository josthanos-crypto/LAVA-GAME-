/**
 * (Version 242) Las cuestas suavizadas, guardadas en un archivo.
 *
 * Al abrir el juego, cada barrio quita las cuestas bruscas de su relieve (suavizarCuestas, desniveles/comun.js). Son
 * cientos de vueltas sobre 760.000 puntos del relieve: 2 s en el PC y 8 s en un móvil lento, siempre con el mismo
 * resultado. Aquí se guarda ese resultado (public/map/cuestas.bin) y, al abrir, se pone tal cual.
 *
 * No puede salir un relieve equivocado: cada trozo guardado lleva la huella exacta de lo que entró (las alturas de
 * su ventana, punto a punto, qué puntos se pueden mover, la pendiente, las vueltas y el relieve exagerado). Si algo
 * cambia (el terreno, la caja de un barrio, un puente nuevo), la huella ya no coincide y ese trozo se calcula como
 * siempre. Lo único que se pierde con un archivo viejo es el tiempo.
 *
 * Para rehacer el archivo, tras cambiar relieves o desniveles: abrir el juego con `?grabarCuestas=1` al final de la
 * dirección; al llegar al menú se descarga `cuestas.bin`, que va a public/map/. En la consola, `__cuestasGuardadas`
 * dice cuántos trozos se han puesto del archivo y cuántos se han calculado.
 */
import * as THREE from 'three';
import { terrainUniforms } from './terrain.js';

const ARCHIVO = 'map/cuestas.bin';
const MAGIA = 0x53455543;   // «CUES»
const FORMATO = 1;

let guardadas = null;   // huella -> { valores, mascara, n, vueltas, maxBaja, maxSube }
let deMuestra = null;   // el primer trozo pedido que está en el archivo: ese se calcula siempre y se compara, antes
                        // de poner ninguno guardado
let faltaMuestra = false;
let grabadas = null;    // con ?grabarCuestas=1: lo calculado, para el archivo nuevo
export const cuentaCuestas = { usadas: 0, calculadas: 0, enArchivo: 0, muestra: null };
const ESPERA_ARCHIVO = 20000;   // ms: si el archivo no llega en este tiempo, se calcula todo

/** lee el archivo (si no está o no se entiende, se calcula todo como siempre) */
export async function cargarCuestas({ grabar = false } = {}) {
  if (typeof window !== 'undefined') window.__cuestasGuardadas = cuentaCuestas;
  if (grabar) { grabadas = []; return; }
  try {
    const control = new AbortController(), reloj = setTimeout(() => control.abort(), ESPERA_ARCHIVO);
    const r = await fetch(ARCHIVO, { signal: control.signal });
    const datos = r.ok ? await r.arrayBuffer() : null;
    clearTimeout(reloj);
    if (!datos) return;
    guardadas = leer(new DataView(datos));
    cuentaCuestas.enArchivo = guardadas?.size || 0;
    faltaMuestra = !!guardadas;
  } catch (e) {
    console.warn('Cuestas guardadas:', e);
    guardadas = null;
  }
}

/** al terminar de preparar el mapa: fuera de la memoria (y con ?grabarCuestas=1, el archivo nuevo) */
export function terminarCuestas() {
  const { enArchivo, calculadas } = cuentaCuestas;
  if (enArchivo && calculadas) console.info(`Cuestas: ${calculadas} trozos calculados al abrir (el archivo está viejo: ?grabarCuestas=1 lo rehace)`);
  guardadas = null;
  if (grabadas) descargar(escribir(grabadas));
  grabadas = null;
}

/** mezcla de 32 bits (murmur3) */
function mezclar(h, k) {
  k = Math.imul(k, 0xcc9e2d51); k = (k << 15) | (k >>> 17); k = Math.imul(k, 0x1b873593);
  h ^= k; h = (h << 13) | (h >>> 19);
  return (Math.imul(h, 5) + 0xe6546b64) | 0;
}

/**
 * la huella de una ventana del relieve: sus alturas (bit a bit), qué puntos se pueden mover y los números que
 * deciden el resultado. Dos mezclas distintas: 64 bits.
 */
export function huellaCuestas({ grid, nx, i0, j0, w, h, libre, numeros }) {
  const bits = new Uint32Array(grid.buffer, grid.byteOffset, grid.length);
  const n64 = new Float64Array(numeros), n32 = new Uint32Array(n64.buffer);
  let a = 0x9747b28c, b = 0x2545f491;
  for (const x of n32) { a = mezclar(a, x); b = mezclar(b, x ^ 0x5bd1e995); }
  for (let j = 0; j < h; j++) {
    const fila = (j + j0) * nx + i0, fl = j * w;
    for (let i = 0; i < w; i++) {
      const x = bits[fila + i], l = libre[fl + i];
      a = mezclar(mezclar(a, x), l);
      b = mezclar(b, Math.imul(x ^ Math.imul(l, 0x27d4eb2d), 0x85ebca6b) ^ i);
    }
  }
  return (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0') + '-' + w + 'x' + h;
}

/**
 * Si esa ventana está guardada, la pone en el relieve (y en la imagen de la tarjeta gráfica) y devuelve lo mismo que
 * habría devuelto el cálculo; si no, null.
 */
export function ponerCuestas(huella, { grid, nx, i0, j0, w, h }) {
  const g = guardadas?.get(huella);
  if (g && faltaMuestra) { faltaMuestra = false; deMuestra = huella; return null; }
  if (!g || huella === deMuestra) { if (huella !== deMuestra) cuentaCuestas.calculadas++; return null; }
  const tex = terrainUniforms.terrainMap.value, datos = tex?.image?.data;
  let c = 0;
  for (let k = 0; k < w * h; k++) {
    if (!(g.mascara[k >> 3] & (1 << (k & 7)))) continue;
    const q = (Math.floor(k / w) + j0) * nx + (k % w) + i0;
    grid[q] = g.valores[c++];
    if (datos) datos[q] = THREE.DataUtils.toHalfFloat(grid[q]);
  }
  if (tex && g.n) tex.needsUpdate = true;
  cuentaCuestas.usadas++;
  return { celdas: w * h, cambiadas: g.n, maxBaja: g.maxBaja, maxSube: g.maxSube, vueltas: g.vueltas };
}

/** ¿hay que apuntar lo que cambia? (grabando, o el trozo de muestra que se compara con el archivo) */
export const apuntandoCuestas = (huella) => !!grabadas || (!!guardadas && huella === deMuestra);

/**
 * El trozo de muestra, calculado, contra lo guardado: si no coinciden es que ha cambiado CÓMO se calcula sin subir
 * CUESTAS_VERSION (desniveles/comun.js). Lo que quede se calcula y sale un error en la consola, para que se vea.
 */
function comprobarMuestra(huella, { cambios, valores, vueltas, maxBaja, maxSube }) {
  const g = guardadas?.get(huella);
  if (!g) return;
  let igual = g.n === cambios.length && g.vueltas === vueltas && g.maxBaja === maxBaja && g.maxSube === maxSube;
  for (let i = 0; igual && i < cambios.length; i++) {
    const k = cambios[i];
    igual = !!(g.mascara[k >> 3] & (1 << (k & 7))) && Object.is(g.valores[i], Math.fround(valores[i]));
  }
  cuentaCuestas.muestra = igual;
  if (igual) return;
  guardadas = null;
  console.error('Cuestas: el archivo no coincide con el cálculo (¿se cambió desniveles/comun.js sin subir CUESTAS_VERSION?). Se calcula todo; ?grabarCuestas=1 lo rehace');
}

/** apunta el resultado de una ventana calculada (solo con ?grabarCuestas=1) */
export function apuntarCuestas(huella, { w, h, cambios, valores, vueltas, maxBaja, maxSube }) {
  if (huella === deMuestra && !grabadas) { comprobarMuestra(huella, { cambios, valores, vueltas, maxBaja, maxSube }); return; }
  if (!grabadas) return;
  const mascara = new Uint8Array(Math.ceil((w * h) / 8));
  for (const k of cambios) mascara[k >> 3] |= 1 << (k & 7);
  grabadas.push({ huella, mascara, valores: Float32Array.from(valores), n: cambios.length, vueltas, maxBaja, maxSube });
}

// ── el archivo: cabecera (magia, formato, cuántas) y por cada ventana: huella (texto de 32 bytes, rellenado),
//    puntos cambiados, vueltas, lo más que baja y sube, la máscara de puntos cambiados y sus alturas nuevas ──
const LARGO_HUELLA = 32;

function leer(dv) {
  if (dv.byteLength < 12 || dv.getUint32(0, true) !== MAGIA || dv.getUint32(4, true) !== FORMATO) return null;
  const mapa = new Map(), n = dv.getUint32(8, true);
  let o = 12;
  for (let e = 0; e < n; e++) {
    let huella = '';
    for (let i = 0; i < LARGO_HUELLA; i++) { const c = dv.getUint8(o + i); if (c) huella += String.fromCharCode(c); }
    o += LARGO_HUELLA;
    const cambiadas = dv.getUint32(o, true), vueltas = dv.getUint32(o + 4, true), lm = dv.getUint32(o + 8, true);
    const maxBaja = dv.getFloat64(o + 12, true), maxSube = dv.getFloat64(o + 20, true);
    o += 28;
    const mascara = new Uint8Array(dv.buffer, dv.byteOffset + o, lm);
    o += lm;
    // los puntos marcados tienen que ser tantos como alturas guardadas (si no, el archivo está roto)
    let marcados = 0;
    for (const b of mascara) for (let v = b; v; v &= v - 1) marcados++;
    if (marcados !== cambiadas) return null;
    const valores = new Float32Array(cambiadas);
    for (let i = 0; i < cambiadas; i++) valores[i] = dv.getFloat32(o + i * 4, true);
    o += cambiadas * 4;
    mapa.set(huella, { mascara, valores, n: cambiadas, vueltas, maxBaja, maxSube });
  }
  return mapa;
}

function escribir(lista) {
  const largo = 12 + lista.reduce((s, g) => s + LARGO_HUELLA + 28 + g.mascara.length + g.n * 4, 0);
  const dv = new DataView(new ArrayBuffer(largo));
  dv.setUint32(0, MAGIA, true); dv.setUint32(4, FORMATO, true); dv.setUint32(8, lista.length, true);
  let o = 12;
  for (const g of lista) {
    for (let i = 0; i < LARGO_HUELLA; i++) dv.setUint8(o + i, i < g.huella.length ? g.huella.charCodeAt(i) : 0);
    o += LARGO_HUELLA;
    dv.setUint32(o, g.n, true); dv.setUint32(o + 4, g.vueltas, true); dv.setUint32(o + 8, g.mascara.length, true);
    dv.setFloat64(o + 12, g.maxBaja, true); dv.setFloat64(o + 20, g.maxSube, true);
    o += 28;
    new Uint8Array(dv.buffer, o, g.mascara.length).set(g.mascara);
    o += g.mascara.length;
    for (let i = 0; i < g.n; i++) dv.setFloat32(o + i * 4, g.valores[i], true);
    o += g.n * 4;
  }
  return dv.buffer;
}

function descargar(buffer) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([buffer], { type: 'application/octet-stream' }));
  a.download = 'cuestas.bin';
  document.body.appendChild(a);
  a.click();
  a.remove();
}
