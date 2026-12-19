import * as THREE from 'three';
import { terrainY, terrainUniforms } from './terrain.js';
import { parchearMatrices, crearRamas, darPorMovida } from './aligerarRamas.js';

/**
 * (Version 236) Aligerar el dibujo sin cambiar lo que se ve.
 *
 * Medido en tamaño de móvil antes de esto: en cada fotograma se dibujaban unos 10 millones de triángulos, se
 * estuviera donde se estuviera, y three.js recolocaba y repasaba los 23.000 objetos de la escena. Motivos:
 *  1. Casi toda la ciudad va cosida en unas pocas piezas que cubren la isla entera (edificios, aceras, calzadas,
 *     solares...) y en repetidos (árboles, depósitos de azotea...) repartidos por toda ella. Una pieza así nunca
 *     queda «fuera de la vista»: se manda entera a la tarjeta gráfica aunque solo se vea una esquina.
 *  2. Miles de piezas pequeñas (puertas, ventanas, postes) se dibujaban aunque estuvieran a dos kilómetros, donde
 *     no llegan a ocupar un punto de la pantalla.
 *  3. three.js rehace en cada fotograma la colocación de todos los objetos, se hayan movido o no.
 * Lo que se hace aquí, una vez, justo antes del primer fotograma:
 *  - losetas: cada pieza gigante se parte en losetas (los mismos triángulos, el mismo material) y cada grupo de
 *    repetidos en un grupo por loseta. three.js deja entonces de dibujar las losetas que no se ven. Las losetas
 *    cuelgan de zonas de 2 km: las zonas de más allá del horizonte de la cámara ni se repasan.
 *  - regla del punto: lo que mide menos de un punto de pantalla no se dibuja (lo que brilla se salva: de noche
 *    una luz lejana sí se ve).
 *  - matrices y ramas (aligerarRamas.js): solo se rehace la colocación de lo que se ha movido, y las ramas de la
 *    escena que están quietas y fuera de la vista no se repasan.
 * No se quita ni se simplifica nada: de cerca y de lejos la imagen es la misma.
 * Para comparar o si diera guerra: `?ligero=0` lo apaga entero, `?ligero=t` deja solo las losetas, `?ligero=p`
 * solo la regla del punto, `?ligero=m` solo las matrices y `?ligero=r` las matrices y las ramas.
 *
 * (Version 237) Medido después: la mitad de los triángulos que quedaban eran repetidos pequeños (depósitos, antenas
 * y casetas de azotea, árboles) y, en la Calle Real, 2.200 de las 3.500 piezas que se pintaban estaban a más de
 * 400 m. Tres cambios:
 *  - todos los grupos de repetidos quietos van ahora en losetas, y pequeñas (64 a 512 m, según lo que mide una
 *    copia y desde dónde se ve en esa pantalla), colgadas de zonas de 512 m: una loseta de depósitos deja de
 *    pintarse en cuanto sus copias no llegan a un punto, en vez de pintarse entera la casilla de 600 m porque una
 *    esquina estaba cerca.
 *  - en pantalla táctil el «punto» son 4 puntos de pantalla (en ordenador sigue siendo 1): lo que mide menos no se
 *    pinta. `?punto=1` lo deja como en ordenador, para comparar.
 *  - un brillo propio flojo (un escaparate) ya no libra a una pieza de la regla del punto (`?brillo=0.016`, como antes).
 * Probado y descartado: juntar en una sola pieza las sueltas que comparten material. Quitaba 340 órdenes de
 * pintar en la Calle Real y el tiempo no bajaba ni un 3 % (three.js ya pinta seguidas las del mismo material, y
 * esas son las baratas; las caras son los cambios de material).
 */

const LOSETA = 512;          // lado de la loseta más pequeña (m)
const LOSETA_MAX = 2048;
const ZONA = 2048;           // lado de las zonas que agrupan losetas (m)
const POR_LOSETA = 1500;     // con menos triángulos por loseta que estos, loseta el doble de grande
const LADO_GIGANTE = 1200;   // una pieza más ancha que esto (m) se trocea...
const TRI_MIN = 8000;        // ...si tiene al menos estos triángulos
const INST_MIN = 24;         // repetidos: con menos copias que estas el grupo no se reparte
const LOSETA_COPIAS_MIN = 64;   // lado de la loseta de repetidos más pequeña (m)
const LOSETA_POR_ALCANCE = 0.674; // lado de la loseta de repetidos: esta parte de la distancia a la que una copia deja de verse
const TAN_MEDIA_VISTA = 0.6;    // tangente de medio ángulo de la cámara del juego (62°)
const COPIAS_POR_LOSETA = 6;    // con menos copias por loseta que estas, loseta el doble de grande
const ZONA_COPIAS = 512;        // lado de las zonas que agrupan losetas de repetidos (m)
const PUNTO_TACTIL = 4;         // en pantalla táctil, lo que mide menos de estos puntos no se dibuja
const BRILLO_MIN = 0.25;        // brillo propio a partir del cual una pieza cuenta como luz (se ve de lejos aunque sea diminuta)
const MARGEN_RELIEVE = 12;   // m de holgura sobre el relieve muestreado
const MARGEN_ZONA = 150;     // m de holgura al esconder zonas más allá del horizonte
const PUNTO = 1;             // tamaño en pantalla (puntos) por debajo del cual no se dibuja
const ALTO_SIN_MEDIR = 360;      // alto de pantalla (puntos) que se supone si al trocear aún no se sabe
const MARGEN_COPIAS = 8;     // m de holgura al esconder zonas de repetidos que no llegan a un punto
const LIBERAR_MIN = 40000;   // igual que memoria.js: en el móvil, las formas grandes sueltan su copia en memoria

const estado = { punto: false, enMundo: false, k: 0, cx: 0, cy: 0, cz: 0, fx: 0, fy: 0, fz: -1, quitadas: 0, brilloMin: BRILLO_MIN };
const _s = new THREE.Sphere();
const _v = new THREE.Vector3();
const _f = new THREE.Frustum();
const _m = new THREE.Matrix4();
const _caja = new THREE.Box3();

/** ¿lleva luz propia? (una farola o un rótulo encendido se ven de lejos aunque midan menos de un punto) */
function brilla(o) {
  return brillaMat(o.material);
}
function brillaMat(m) {
  if (!m || Array.isArray(m)) return true;
  if (m.blending === THREE.AdditiveBlending || m.isMeshBasicMaterial || m.isShaderMaterial) return true;
  // (Version 237) un brillo flojo (el 0,12 de un escaparate) no es una luz: a lo lejos no se distingue de la pieza apagada
  const e = m.emissive;
  return !!e && m.emissiveIntensity * Math.max(e.r, e.g, e.b) > estado.brilloMin;
}

let frustumParcheado = false;
/** ¿se ve esta pieza? La cuenta de three.js, más la regla del punto (solo al pintar el mundo con la cámara del juego y sus sombras: otras cámaras, como el taller de coches o el cielo, no se tocan) */
function seVe(frustum, object) {
  let bs = object.boundingSphere;
  if (bs !== undefined) {
    if (bs === null) { object.computeBoundingSphere(); bs = object.boundingSphere; }
  } else {
    const g = object.geometry;
    if (g.boundingSphere === null) g.computeBoundingSphere();
    bs = g.boundingSphere;
  }
  if (object.__desplazada) {
    // una loseta: su matriz es solo un desplazamiento
    const e = object.matrixWorld.elements, c = bs.center;
    _s.center.set(c.x + e[12], c.y + e[13], c.z + e[14]);
    _s.radius = bs.radius;
  } else _s.copy(bs).applyMatrix4(object.matrixWorld);
  if (!frustum.intersectsSphere(_s)) return false;
  if (!estado.punto || !estado.enMundo || !object.isMesh) return true;
  // el tamaño que cuenta: el de la pieza, o el de una copia si es un grupo de repetidos de una loseta
  const rCopia = object.__rCopia;
  const alcance = (rCopia || _s.radius) * estado.k;
  // lo lejos que está hacia el fondo de la pantalla (no en línea recta: en las esquinas las cosas se ven más grandes)
  const c = _s.center;
  let fondo = (c.x - estado.cx) * estado.fx + (c.y - estado.cy) * estado.fy + (c.z - estado.cz) * estado.fz;
  if (rCopia) fondo -= _s.radius;
  if (fondo <= alcance || brilla(object)) return true;
  estado.quitadas++;
  return false;
}
/**
 * la prueba de «¿se ve?» de three.js, con dos añadidos: los grupos de repetidos que ahora van por losetas
 * (`__troceada`) no se dibujan ellos, y lo que mide menos de un punto no se pinta.
 */
function parchearFrustum() {
  if (frustumParcheado) return;
  frustumParcheado = true;
  THREE.Frustum.prototype.intersectsObject = function (object) {
    return object.__troceada ? false : seVe(this, object);
  };
}

const esPuraTraslacion = (e) => Math.abs(e[0] - 1) < 1e-6 && Math.abs(e[5] - 1) < 1e-6 && Math.abs(e[10] - 1) < 1e-6
  && Math.abs(e[1]) + Math.abs(e[2]) + Math.abs(e[4]) + Math.abs(e[6]) + Math.abs(e[8]) + Math.abs(e[9]) < 1e-6;

const sinGancho = (o) => o.onBeforeRender === THREE.Object3D.prototype.onBeforeRender && o.onAfterRender === THREE.Object3D.prototype.onAfterRender;

/** reparte n elementos en losetas según `xzDe(i, salida)`; devuelve { n: nº de losetas, de: loseta de cada uno } */
function repartir(n, lado, xzDe) {
  const de = new Int32Array(n), ids = new Map(), p = [0, 0];
  for (let i = 0; i < n; i++) {
    xzDe(i, p);
    const k = (Math.floor(p[0] / lado) + 512) * 2048 + Math.floor(p[1] / lado) + 512;
    let id = ids.get(k);
    if (id === undefined) { id = ids.size; ids.set(k, id); }
    de[i] = id;
  }
  return { n: ids.size, de };
}

/** los elementos ordenados por loseta: `orden` y dónde empieza cada loseta en él (`ini`, con una de más al final) */
function ordenar(de, nLosetas) {
  const ini = new Int32Array(nLosetas + 1);
  for (let i = 0; i < de.length; i++) ini[de[i] + 1]++;
  for (let k = 0; k < nLosetas; k++) ini[k + 1] += ini[k];
  const pon = ini.slice(0, nLosetas), orden = new Int32Array(de.length);
  for (let i = 0; i < de.length; i++) orden[pon[de[i]]++] = i;
  return { ini, orden };
}

/**
 * la bola que three.js usa para saber si una loseta se ve. El relieve se pone en la tarjeta gráfica (cada punto sube
 * lo que sube el terreno menos lo que sube bajo el jugador), así que la bola tiene que cubrir la loseta ya subida:
 * se guarda cuánto sube el terreno en ella y al pintar se recoloca cuando el jugador cambia de altura.
 * `caja` va en las medidas de la pieza y `e` es su matriz (solo un desplazamiento): el terreno se mira en el mundo.
 */
function bolaDeLoseta(caja, modo, e) {
  let hmin = 0, hmax = 0;
  if (modo !== 'none' && modo !== 'level') {
    hmin = Infinity; hmax = -Infinity;
    // una muestra cada 32 m como mucho (entre dos muestras el relieve no cambia más que la holgura)
    const N = Math.min(8, Math.max(2, Math.ceil(Math.max(caja.max.x - caja.min.x, caja.max.z - caja.min.z) / 32)));
    for (let i = 0; i <= N; i++) {
      for (let j = 0; j <= N; j++) {
        const h = terrainY(e[12] + caja.min.x + (caja.max.x - caja.min.x) * i / N, e[14] + caja.min.z + (caja.max.z - caja.min.z) * j / N);
        if (h < hmin) hmin = h;
        if (h > hmax) hmax = h;
      }
    }
    hmin -= MARGEN_RELIEVE; hmax += MARGEN_RELIEVE;
    if (modo === 'skirt') hmin = Math.min(hmin, 0);   // el faldón: sus puntos de abajo no siguen el terreno
  }
  const dx = caja.max.x - caja.min.x, dy = caja.max.y - caja.min.y + hmax - hmin, dz = caja.max.z - caja.min.z;
  const bola = new THREE.Sphere(new THREE.Vector3((caja.min.x + caja.max.x) / 2, 0, (caja.min.z + caja.max.z) / 2), Math.sqrt(dx * dx + dy * dy + dz * dz) / 2);
  return { bola, y0: (caja.min.y + caja.max.y) / 2 + (hmin + hmax) / 2, fija: modo === 'none' };
}

/** lo que una loseta hereda de su pieza (y vuelve a heredar si alguien lo cambia) */
function heredar(de, a) {
  if (a.material !== de.material) { a.material = de.material; if (a.__zona) a.__zona.mats.add(de.material); }
  if (a.castShadow !== de.castShadow) a.castShadow = de.castShadow;
  if (a.receiveShadow !== de.receiveShadow) a.receiveShadow = de.receiveShadow;
  if (a.renderOrder !== de.renderOrder) a.renderOrder = de.renderOrder;
  if (a.layers.mask !== de.layers.mask) a.layers.mask = de.layers.mask;
  if (a.customDepthMaterial !== de.customDepthMaterial) a.customDepthMaterial = de.customDepthMaterial;
  if (a.customDistanceMaterial !== de.customDistanceMaterial) a.customDistanceMaterial = de.customDistanceMaterial;
}

/**
 * las zonas: grupos vacíos de 2 km, de aquí, colgados de una raíz en la escena. Las losetas van dentro, colocadas
 * donde está su pieza, y las zonas que quedan más allá del horizonte se esconden enteras (three.js ni las repasa).
 */
function crearZonas(scene, lado = ZONA, nombre = 'losetas') {
  const raiz = new THREE.Group();
  raiz.name = nombre;
  raiz.matrixAutoUpdate = false;
  raiz.__fija = true;
  raiz.__quieta = true;
  scene.add(raiz);
  const mapa = new Map(), lista = [];
  /**
   * mete la loseta `m` (bola en las medidas de su pieza, que está en `e`) en su zona. `rCopia`: lo que mide una copia
   * si es una loseta de repetidos que la regla del punto puede quitar (la zona se queda con la mayor de las suyas);
   * `clase`: las losetas de copias de tamaño parecido van juntas en su propia zona, que se esconde a su distancia
   */
  const meter = (m, bola, e, rCopia = Infinity, clase = 0) => {
    const x = bola.center.x + e[12], z = bola.center.z + e[14], r = bola.radius;
    const k = ((Math.floor(x / lado) + 512) * 2048 + Math.floor(z / lado) + 512) * 16 + clase;
    let zona = mapa.get(k);
    if (!zona) {
      zona = { grupo: new THREE.Group(), x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: 0, y1: 0, rMax: 0, mats: new Set() };
      zona.grupo.name = 'zonaLosetas';
      zona.grupo.matrixAutoUpdate = false;
      zona.grupo.__fija = true;
      raiz.add(zona.grupo);
      mapa.set(k, zona);
      lista.push(zona);
    }
    zona.x0 = Math.min(zona.x0, x - r); zona.x1 = Math.max(zona.x1, x + r); zona.z0 = Math.min(zona.z0, z - r); zona.z1 = Math.max(zona.z1, z + r);
    if (rCopia > zona.rMax) zona.rMax = rCopia;
    zona.mats.add(m.material);
    m.__zona = zona;
    m.__desplazada = true;
    m.matrixAutoUpdate = false;
    m.__fija = true;
    m.matrix.makeTranslation(e[12], e[13], e[14]);
    zona.grupo.add(m);
    return zona;
  };
  return { raiz, lista, meter };
}

/** suelta ahora mismo la memoria de un atributo que ya no usa nadie más (si el navegador sabe hacerlo) */
function soltarYa(a, usos) {
  const buf = a?.array?.buffer;
  if (!buf || usos.get(buf) !== 1 || typeof buf.transfer !== 'function') return;
  try { buf.transfer(0); } catch { /* se queda para el recolector */ }
}

/**
 * (Version 242) La caja y la bola de una loseta, con las mismas cuentas que computeBoundingBox y computeBoundingSphere
 * de three.js (Math.min y Math.max punto a punto, el centro de la caja y la mayor distancia), pero leyendo las cifras
 * directamente en vez de pasar cada punto por un Vector3: era un tercio del troceado en el móvil lento.
 */
function cajaYBola(ng) {
  const a = ng.attributes.position;
  if (!a || a.itemSize !== 3 || a.normalized || a.isInterleavedBufferAttribute || Object.keys(ng.morphAttributes).length) {
    ng.computeBoundingBox();
    ng.computeBoundingSphere();
    return;
  }
  const P = a.array, n = a.count * 3;
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < n; i += 3) {
    const x = P[i], y = P[i + 1], z = P[i + 2];
    x0 = Math.min(x0, x); y0 = Math.min(y0, y); z0 = Math.min(z0, z);
    x1 = Math.max(x1, x); y1 = Math.max(y1, y); z1 = Math.max(z1, z);
  }
  ng.boundingBox = new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1));
  const vacia = x1 < x0 || y1 < y0 || z1 < z0;
  const cx = vacia ? 0 : (x0 + x1) * 0.5, cy = vacia ? 0 : (y0 + y1) * 0.5, cz = vacia ? 0 : (z0 + z1) * 0.5;
  let r2 = 0;
  for (let i = 0; i < n; i += 3) {
    const dx = cx - P[i], dy = cy - P[i + 1], dz = cz - P[i + 2];
    r2 = Math.max(r2, dx * dx + dy * dy + dz * dz);
  }
  ng.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, cy, cz), Math.sqrt(r2));
}

/**
 * (Version 243) copia a `out`, seguidos, los trozos de `paso` cifras de A que dice `lista` (de `ini` a `fin`). Los que
 * van seguidos también en A (lo normal: las losetas guardan el orden de la pieza) se copian de una vez.
 */
function copiarTramos(A, out, lista, ini, fin, paso) {
  let w = 0;
  for (let q = ini; q < fin;) {
    let q1 = q + 1;
    while (q1 < fin && lista[q1] === lista[q1 - 1] + 1) q1++;
    const r = lista[q] * paso, n = (q1 - q) * paso;
    if (n >= 64) out.set(A.subarray(r, r + n), w);
    else for (let c = 0; c < n; c++) out[w + c] = A[r + c];
    w += n;
    q = q1;
  }
}

/** una pieza gigante, en losetas: ella se queda con la primera y las demás van a las zonas */
function trocearMalla(o, { touch, usos, zonas, losetas }) {
  const g = o.geometry, pos = g.attributes.position, idx = g.index ? g.index.array : null;
  const nTri = (idx ? idx.length : pos.count) / 3, P = pos.array, e = o.matrixWorld.elements;
  const centro = (t, p) => {
    const a = (idx ? idx[t * 3] : t * 3) * 3, b = (idx ? idx[t * 3 + 1] : t * 3 + 1) * 3, c = (idx ? idx[t * 3 + 2] : t * 3 + 2) * 3;
    p[0] = (P[a] + P[b] + P[c]) / 3 + e[12];
    p[1] = (P[a + 2] + P[b + 2] + P[c + 2]) / 3 + e[14];
  };
  let lado = LOSETA, rep = repartir(nTri, lado, centro);
  while (nTri / rep.n < POR_LOSETA && lado < LOSETA_MAX) { lado *= 2; rep = repartir(nTri, lado, centro); }
  if (rep.n < 2) return null;
  const { ini, orden } = ordenar(rep.de, rep.n);
  const nombres = Object.keys(g.attributes), sello = idx ? new Int32Array(pos.count).fill(-1) : null;
  const soltar = touch && pos.count >= LIBERAR_MIN;
  const modo = o.material.userData?.terrain;
  const hijas = [];
  for (let k = 0; k < rep.n; k++) {
    const t0 = ini[k], t1 = ini[k + 1], nt = t1 - t0, ng = new THREE.BufferGeometry();
    let viejos = null, nv = nt * 3;
    if (idx) {
      // con índice: los puntos de esta loseta, renumerados
      viejos = new Int32Array(Math.min(pos.count, nt * 3));
      const ni = new (nt * 3 > 65535 ? Uint32Array : Uint16Array)(nt * 3);
      nv = 0;
      for (let q = t0, w = 0; q < t1; q++) {
        for (let c = 0; c < 3; c++) {
          const v = idx[orden[q] * 3 + c];
          if (sello[v] < 0) { sello[v] = nv; viejos[nv++] = v; }
          ni[w++] = sello[v];
        }
      }
      ng.setIndex(new THREE.BufferAttribute(ni, 1));
      for (let i = 0; i < nv; i++) sello[viejos[i]] = -1;
    }
    for (const nm of nombres) {
      const a = g.attributes[nm], s = a.itemSize, A = a.array, out = new A.constructor(nv * s);
      if (idx) copiarTramos(A, out, viejos, 0, nv, s);
      else copiarTramos(A, out, orden, t0, t1, 3 * s);
      const na = new THREE.BufferAttribute(out, s, a.normalized);
      if (soltar) na.onUpload(function () { this.array = null; });
      ng.setAttribute(nm, na);
    }
    if (soltar && ng.index) ng.index.onUpload(function () { this.array = null; });
    cajaYBola(ng);
    const b = bolaDeLoseta(ng.boundingBox, modo, e);
    // la primera loseta es la propia pieza: quien la tuviera apuntada sigue teniendo una pieza de verdad
    let m = o;
    if (k === 0) { o.geometry = ng; o.__loseta0 = true; }
    else {
      m = new THREE.Mesh(ng, o.material);
      m.name = o.name;
      heredar(o, m);
      zonas.meter(m, b.bola, e);
      hijas.push(m);
    }
    m.boundingSphere = b.bola;
    losetas.push({ bola: b.bola, y0: b.y0, fija: b.fija });
  }
  g.dispose();
  // en el móvil la forma entera ya no hace falta: su memoria se suelta ahora, sin esperar al recolector (solo las
  // grandes, las mismas que memoria.js ya soltaba al subirlas a la tarjeta)
  if (soltar) for (const a of [...Object.values(g.attributes), g.index]) soltarYa(a, usos);
  return { o, hijas, copias: false };
}

/**
 * un grupo de repetidos (árboles, depósitos...): un grupo por loseta, en las zonas de repetidos. La loseta es más
 * pequeña cuanto más pequeña es una copia (se dejan de ver antes). Si el grupo cabe en una loseta se queda como
 * está, apuntando solo lo que mide una copia para que la regla del punto también lo mire.
 */
function trocearCopias(o, { zonasCopias, losetas, kLoseta }) {
  const n = o.count, M = o.instanceMatrix.array, e = o.matrixWorld.elements, g = o.geometry;
  if (!g.boundingSphere) g.computeBoundingSphere();
  const rg = g.boundingSphere.radius, og = g.boundingSphere.center.length();
  const escalaDe = (r) => Math.sqrt(Math.max(M[r] ** 2 + M[r + 1] ** 2 + M[r + 2] ** 2, M[r + 4] ** 2 + M[r + 5] ** 2 + M[r + 6] ** 2, M[r + 8] ** 2 + M[r + 9] ** 2 + M[r + 10] ** 2));
  let escalaMax = 0;
  for (let i = 0; i < n; i++) { const s = escalaDe(i * 16); if (s > escalaMax) escalaMax = s; }
  const suelta = { o, hijas: [], copias: true, vMat: o.instanceMatrix.version, vCol: o.instanceColor ? o.instanceColor.version : -1, n };
  const quieta = () => { if (!o.__rCopia && !brilla(o)) o.__rCopia = rg * escalaMax; return suelta; };
  if (n < INST_MIN || !(rg * escalaMax > 0)) return quieta();
  const xz = (i, p) => { p[0] = M[i * 16 + 12] + e[12]; p[1] = M[i * 16 + 14] + e[14]; };
  let lado = Math.min(LOSETA, Math.max(LOSETA_COPIAS_MIN, 2 ** Math.round(Math.log2(rg * escalaMax * kLoseta * LOSETA_POR_ALCANCE))));
  let rep = repartir(n, lado, xz);
  while (n / rep.n < COPIAS_POR_LOSETA && lado < LOSETA_MAX) { lado *= 2; rep = repartir(n, lado, xz); }
  if (rep.n < 2) return quieta();
  const { ini, orden } = ordenar(rep.de, rep.n);
  const C = o.instanceColor ? o.instanceColor.array : null;
  const modo = o.material.userData?.terrain, hijas = [], caja = new THREE.Box3(), luce = brilla(o);
  for (let k = 0; k < rep.n; k++) {
    const t0 = ini[k], nt = ini[k + 1] - t0, m = new THREE.InstancedMesh(g, o.material, nt);
    const D = m.instanceMatrix.array;
    let escala = 0;
    caja.makeEmpty();
    for (let q = 0; q < nt; q++) {
      const r = orden[t0 + q] * 16;
      for (let c = 0; c < 16; c++) D[q * 16 + c] = M[r + c];
      const s = escalaDe(r);
      if (s > escala) escala = s;
      const al = (og + rg) * s;
      caja.expandByPoint(_v.set(M[r + 12] - al, M[r + 13] - al, M[r + 14] - al));
      caja.expandByPoint(_v.set(M[r + 12] + al, M[r + 13] + al, M[r + 14] + al));
    }
    if (C) {
      const col = new Float32Array(nt * 3);
      for (let q = 0; q < nt; q++) { const r = orden[t0 + q] * 3; col[q * 3] = C[r]; col[q * 3 + 1] = C[r + 1]; col[q * 3 + 2] = C[r + 2]; }
      m.instanceColor = new THREE.InstancedBufferAttribute(col, 3);
    }
    m.name = o.name;
    heredar(o, m);
    const b = bolaDeLoseta(caja, modo, e);
    m.boundingSphere = b.bola;
    m.__rCopia = rg * escala;
    // clases por tamaño de la copia (cada una el doble que la anterior); lo que brilla, aparte
    const clase = luce ? 15 : Math.min(14, Math.max(0, Math.round(Math.log2(m.__rCopia)) + 5));
    const zona = zonasCopias.meter(m, b.bola, e, luce ? Infinity : m.__rCopia, clase);
    losetas.push({ bola: b.bola, y0: b.y0, fija: b.fija, zona, ey: e[13] });
    hijas.push(m);
  }
  o.__troceada = true;
  return { ...suelta, hijas };
}

/** qué se puede trocear: piezas fijas, de un solo material, sin ganchos, más anchas que LADO_GIGANTE */
function candidatas(scene, raiz = scene) {
  const mallas = [], copias = [];
  // (Version 247) lo que se levanta jugando (`mas`): solo sus matrices, no las de toda la escena
  raiz.updateMatrixWorld(true);
  raiz.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || o.isBatchedMesh || !o.frustumCulled || Array.isArray(o.material) || !o.material || !sinGancho(o)) return;
    if (o.children.length) return;
    const g = o.geometry, pos = g?.attributes?.position;
    if (!pos || !pos.array || pos.isInterleavedBufferAttribute || Object.keys(g.morphAttributes).length || !esPuraTraslacion(o.matrixWorld.elements)) return;
    if (o.isInstancedMesh) {
      if (o.count < 1 || !o.instanceMatrix?.array || o.instanceMatrix.usage !== THREE.StaticDrawUsage) return;
      if (Object.values(g.attributes).some(a => a.isInstancedBufferAttribute)) return;
      copias.push(o);
      return;
    }
    if (g.groups.length > 1 || g.drawRange.start !== 0 || g.drawRange.count !== Infinity) return;
    if (Object.values(g.attributes).some(a => a.isInterleavedBufferAttribute || !a.array || a.count !== pos.count) || (g.index && !g.index.array)) return;
    if ((g.index ? g.index.count : pos.count) / 3 < TRI_MIN) return;
    if (!g.boundingBox) g.computeBoundingBox();
    const c = g.boundingBox;
    if (Math.max(c.max.x - c.min.x, c.max.z - c.min.z) >= LADO_GIGANTE) mallas.push(o);
  });
  // una forma que usan dos piezas no se trocea (habría que repetirla); y cuántas formas usan cada bloque de memoria
  const usos = new Map(), formas = new Set();
  // (Version 247) sin piezas grandes que trocear, la cuenta de toda la escena no hace falta (los repetidos no la usan)
  if (!mallas.length) return { mallas, copias, usos };
  scene.traverse((o) => {
    const g = o.geometry;
    if (!g?.attributes) return;
    if (o.isMesh) usos.set(g, (usos.get(g) || 0) + 1);
    if (formas.has(g)) return;
    formas.add(g);
    for (const a of [...Object.values(g.attributes), g.index]) {
      const buf = (a?.isInterleavedBufferAttribute ? a.data?.array : a?.array)?.buffer;
      if (buf) usos.set(buf, (usos.get(buf) || 0) + 1);
    }
  });
  return { mallas: mallas.filter(o => usos.get(o.geometry) === 1), copias, usos };
}

/** ¿se está dibujando esta pieza? (ella y todos sus padres a la vista, y colgada de la escena) */
function aLaVista(o, scene) {
  for (let p = o; p; p = p.parent) {
    if (!p.visible) return false;
    if (p === scene) return true;
  }
  return false;
}

/**
 * Se llama una vez, con la escena ya montada y antes del primer fotograma. Devuelve el resumen de lo hecho
 * (también en `window.__aligerar`, para las pruebas).
 */
export function aligerar({ scene, camera, renderer, touch = false }) {
  const params = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
  const pedido = params.get('ligero');
  const solo = ['t', 'p', 'm', 'r'].includes(pedido) ? pedido : null;
  const con = (letra) => pedido !== '0' && (!solo || solo === letra);
  const puntoPedido = parseFloat(params.get('punto'));
  const puntoPx = puntoPedido >= 1 && puntoPedido <= 8 ? puntoPedido : (touch ? PUNTO_TACTIL : PUNTO);
  const brilloPedido = parseFloat(params.get('brillo'));
  if (brilloPedido >= 0 && brilloPedido <= 10) estado.brilloMin = brilloPedido;
  const resumen = { losetas: con('t'), punto: con('p'), puntoPx, matrices: con('m') || con('r'), ramas: con('r'), piezas: 0, copias: 0, copiasSueltas: 0, copiasRotas: 0, trozos: 0, zonas: 0, zonasCopias: 0, zonasFuera: 0, ms: 0, quitadasPorPunto: 0, ramasFuera: null, entero: false };   // `entero` (para las pruebas): pinta sin esconder zonas ni ramas
  if (typeof window !== 'undefined') window.__aligerar = resumen;
  if (pedido === '0') return resumen;
  const t0 = performance.now();
  const losetas = [], hechas = [];
  let zonas = null, zonasCopias = null, ramas = null;
  if (resumen.matrices) parchearMatrices();
  if (resumen.losetas) {
    const { mallas, copias, usos } = candidatas(scene);
    zonas = crearZonas(scene);
    zonasCopias = crearZonas(scene, ZONA_COPIAS, 'losetasCopias');
    // una copia de radio r deja de verse a r·k metros (regla del punto): en una pantalla grande se ve desde más lejos
    // y sus losetas pueden ser más grandes (menos órdenes de pintar)
    // (el lado corto: un móvil que abre el juego de pie y luego se tumba; y si aún no hay medida, la de un móvil)
    const alto = Math.min(renderer.domElement.width, renderer.domElement.height) || ALTO_SIN_MEDIR;
    const kLoseta = alto / (TAN_MEDIA_VISTA * puntoPx);
    const opciones = { touch, usos, zonas, zonasCopias, losetas, kLoseta };
    for (const o of [...mallas, ...copias]) {
      try {
        const r = o.isInstancedMesh ? trocearCopias(o, opciones) : trocearMalla(o, opciones);
        if (!r) continue;
        const e = o.matrixWorld.elements;
        hechas.push({ ...r, x: e[12], y: e[13], z: e[14], ve: true });
        if (!r.copias) resumen.piezas++; else if (r.hijas.length) resumen.copias++; else resumen.copiasSueltas++;
        resumen.trozos += r.hijas.length;
      } catch (err) {
        console.error('aligerar: pieza sin trocear', o.name, err);
      }
    }
    zonas.raiz.updateMatrixWorld(true);
    zonasCopias.raiz.updateMatrixWorld(true);
    resumen.zonas = zonas.lista.length;
    resumen.zonasCopias = zonasCopias.lista.length;
  }
  parchearFrustum();
  estado.punto = resumen.punto;
  if (resumen.ramas) {
    scene.updateMatrixWorld(true);
    ramas = crearRamas(scene);
    resumen.ramasFuera = ramas.cuenta;
  }
  resumen.ms = Math.round(performance.now() - t0);

  // (carga por zonas, zonas.js) lo que se levanta después, ya jugando: sus piezas grandes y sus repetidos, a losetas
  // como los de al abrir (las mismas zonas de losetas)
  resumen.mas = (raiz) => {
    const nuevas = [];
    if (!zonas) return nuevas;
    const t1 = performance.now();
    const { mallas, copias, usos } = candidatas(scene, raiz);
    const alto = Math.min(renderer.domElement.width, renderer.domElement.height) || ALTO_SIN_MEDIR;
    const opciones = { touch, usos, zonas, zonasCopias, losetas, kLoseta: alto / (TAN_MEDIA_VISTA * puntoPx) };
    for (const o of [...mallas, ...copias]) {
      try {
        const r = o.isInstancedMesh ? trocearCopias(o, opciones) : trocearMalla(o, opciones);
        if (!r) continue;
        const e = o.matrixWorld.elements;
        const h = { ...r, x: e[12], y: e[13], z: e[14], ve: true };
        hechas.push(h);
        nuevas.push(h);
        if (!r.copias) resumen.piezas++; else if (r.hijas.length) resumen.copias++; else resumen.copiasSueltas++;
        resumen.trozos += r.hijas.length;
      } catch (err) {
        console.error('aligerar: pieza sin trocear', o.name, err);
      }
    }
    zonas.raiz.updateMatrixWorld(true);
    zonasCopias.raiz.updateMatrixWorld(true);
    resumen.zonas = zonas.lista.length;
    resumen.zonasCopias = zonasCopias.lista.length;
    base = NaN;   // las bolas de las losetas nuevas, a su altura en el próximo fotograma
    resumen.ms += Math.round(performance.now() - t1);
    return nuevas;
  };

  // (carga por zonas) lo que devolvió `mas` se suelta: sus losetas fuera de las zonas y de la memoria (la pieza de la
  // que salieron la suelta quien la levantó, levantarZonas.js)
  resumen.menos = (entradas) => {
    if (!entradas?.length) return;
    const fuera = new Set(entradas), bolas = new Set(), tocadas = new Set();
    for (const h of entradas) {
      if (h.o.boundingSphere) bolas.add(h.o.boundingSphere);
      for (const m of h.hijas) {
        bolas.add(m.boundingSphere);
        if (m.__zona) tocadas.add(m.__zona);
        m.removeFromParent();
        if (m.isInstancedMesh) m.dispose(); else m.geometry.dispose();
      }
      h.hijas = [];
    }
    const quitar = (lista, fn) => { let w = 0; for (const x of lista) if (!fn(x)) lista[w++] = x; lista.length = w; };
    quitar(hechas, h => fuera.has(h));
    quitar(losetas, l => bolas.has(l.bola));
    for (const z of tocadas) z.mats = new Set(z.grupo.children.map(c => c.material));
  };

  let base = NaN, repaso = 29, zonasFijas = true, hayFuera = false;
  const verTodas = () => {
    for (const z of zonas.lista) z.grupo.visible = true;
    for (const z of zonasCopias.lista) z.grupo.visible = true;
    hayFuera = false;
    resumen.zonasFuera = 0;
  };
  /** un grupo de repetidos troceado vuelve a ser él mismo (y la rama que lo lleva se mide otra vez, ya con él) */
  const romper = (h) => {
    for (const m of h.hijas) { m.removeFromParent(); m.dispose(); }
    h.hijas = [];
    h.o.__troceada = false;
    h.o.__rCopia = 0;
    h.rota = true;
    resumen.copiasRotas++;
    darPorMovida(h.o);
  };
  /** las losetas siguen a su pieza: se esconden con ella y, si alguien la moviera, se mueven con ella */
  const seguirPiezas = () => {
    for (const h of hechas) {
      if (h.rota || !h.hijas.length) continue;
      // si alguien recoloca o repinta las copias de un grupo de repetidos, ese grupo vuelve a dibujarse entero
      const o = h.o;
      if (h.copias && (o.count !== h.n || o.instanceMatrix.version !== h.vMat || (o.instanceColor ? o.instanceColor.version : -1) !== h.vCol)) { romper(h); continue; }
      const ve = aLaVista(h.o, scene);
      if (ve !== h.ve) { h.ve = ve; for (const m of h.hijas) m.visible = ve; }
      const e = h.o.matrixWorld.elements;
      if (e[12] !== h.x || e[13] !== h.y || e[14] !== h.z) {
        h.x = e[12]; h.y = e[13]; h.z = e[14];
        for (const m of h.hijas) { m.matrix.makeTranslation(h.x, h.y, h.z); m.updateMatrixWorld(true); }
        zonasFijas = false;   // la pieza ya no está donde se repartió: las zonas dejan de esconderse
        verTodas();
      }
    }
  };
  /** las bolas de las losetas, a la altura que toca (el relieve baja lo que sube el suelo bajo el jugador), y con ellas entre qué alturas queda cada zona de repetidos */
  const recolocarBolas = (b) => {
    for (const z of zonasCopias.lista) { z.y0 = Infinity; z.y1 = -Infinity; }
    for (const l of losetas) {
      l.bola.center.y = l.fija ? l.y0 : l.y0 - b;
      const z = l.zona;
      if (!z) continue;
      const y = l.bola.center.y + l.ey, r = l.bola.radius;
      if (y - r < z.y0) z.y0 = y - r;
      if (y + r > z.y1) z.y1 = y + r;
    }
  };
  /** las zonas que no hay que repasar: las de más allá del horizonte y las de repetidos que no llegan a un punto */
  const esconderLejanas = (c, conSombras) => {
    // hasta dónde llega la vista: el fondo es un plano, así que en las esquinas de la pantalla alcanza más que `far`
    const t = Math.tan(THREE.MathUtils.degToRad(c.fov) / 2) / (c.zoom || 1);
    const lim = c.far * Math.hypot(1, t, t * c.aspect) + MARGEN_ZONA;
    let fuera = 0;
    for (const z of zonas.lista) {
      const dx = Math.max(z.x0 - estado.cx, 0, estado.cx - z.x1), dz = Math.max(z.z0 - estado.cz, 0, estado.cz - z.z1);
      const ver = dx * dx + dz * dz < lim * lim;
      if (z.grupo.visible !== ver) z.grupo.visible = ver;
      if (!ver) fuera++;
    }
    // una zona de repetidos sobra si su punto más cercano (hacia el fondo de la pantalla) ya queda donde ninguna
    // copia suya llega a un punto: es la misma cuenta que la regla del punto haría loseta a loseta
    // Y también si cae entera fuera de la pantalla (three.js descartaría sus losetas una a una), salvo que toque la
    // zona donde una luz calcula sombras: su sombra puede caer dentro de la pantalla aunque ella no se vea.
    const { cx, cy, cz, fx, fy, fz } = estado, k = resumen.punto ? estado.k : 0;
    const porVista = c.parent === null && (!conSombras || !!ramas);
    if (porVista) _f.setFromProjectionMatrix(_m.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse));
    for (const z of zonasCopias.lista) {
      const dx = Math.max(z.x0 - cx, 0, cx - z.x1), dz = Math.max(z.z0 - cz, 0, cz - z.z1);
      let ver = dx * dx + dz * dz < lim * lim;
      if (ver && k > 0 && z.rMax < Infinity) {
        const fondo = Math.min((z.x0 - cx) * fx, (z.x1 - cx) * fx) + Math.min((z.y0 - cy) * fy, (z.y1 - cy) * fy) + Math.min((z.z0 - cz) * fz, (z.z1 - cz) * fz);
        // (primero la cuenta barata: solo las zonas que ya quedan lejos miran si algo suyo brilla)
        if (fondo > z.rMax * k + MARGEN_COPIAS) ver = !(fondo > alcanceDe(z) * k + MARGEN_COPIAS);
      }
      if (ver && porVista) {
        _caja.min.set(z.x0, z.y0, z.z0);
        _caja.max.set(z.x1, z.y1, z.z1);
        if (!_f.intersectsBox(_caja)) {
          ver = false;
          if (conSombras) { _caja.getBoundingSphere(_s); ver = ramas.tocaSombra(_s); }
        }
      }
      if (z.grupo.visible !== ver) z.grupo.visible = ver;
      if (!ver) fuera++;
    }
    hayFuera = fuera > 0;
    resumen.zonasFuera = fuera;
  };
  /** cada medio segundo: lo que cambie en una pieza (material, sombras...) pasa a sus losetas */
  const repasar = () => {
    for (const h of hechas) {
      if (h.rota) continue;
      for (const m of h.hijas) heredar(h.o, m);
    }
  };
  /** una zona de repetidos con algo que brilla (de noche, una luz lejana se ve aunque mida menos de un punto) no se esconde por la regla del punto; se mira en cada fotograma, porque los brillos se encienden al anochecer */
  const alcanceDe = (z) => {
    for (const m of z.mats) if (brillaMat(m)) return Infinity;
    return z.rMax;
  };

  // al pintar el mundo: dónde está la cámara, cuánto mide un punto, y las losetas al día
  const pintar = renderer.render;
  renderer.render = function (s, c) {
    const antes = estado.enMundo, mundo = s === scene && c === camera;
    let pausa = null;
    estado.enMundo = mundo;
    if (mundo) {
      if (c.parent === null && c.matrixWorldAutoUpdate) c.updateMatrixWorld();
      const m = c.matrixWorld.elements;
      estado.cx = m[12]; estado.cy = m[13]; estado.cz = m[14];
      estado.fx = -m[8]; estado.fy = -m[9]; estado.fz = -m[10];
      estado.k = renderer.domElement.height / (Math.tan(THREE.MathUtils.degToRad(c.fov) / 2) * puntoPx);
      resumen.quitadasPorPunto = estado.quitadas;
      estado.quitadas = 0;
      if (zonas) {
        const b = terrainUniforms.terrainBase.value * terrainUniforms.terrainOn.value;
        if (!(Math.abs(b - base) < 0.5)) { base = b; recolocarBolas(b); }
        seguirPiezas();
        if (++repaso >= 30) { repaso = 0; repasar(); }
        if (!zonasFijas || resumen.entero) { if (hayFuera) verTodas(); }
      }
    } else if (s === scene) {
      // otra cámara mirando el mundo: lo ve entero
      if (zonas && hayFuera) verTodas();
      if (ramas) pausa = ramas.mostrar();
    }
    try {
      if (mundo && !antes && !resumen.entero) {
        const conSombras = renderer.shadowMap.enabled;
        if (ramas) ramas.antes(c, conSombras);
        // (después de las ramas: ahí se mide dónde calculan sombras las luces en este fotograma)
        if (zonas && zonasFijas) esconderLejanas(c, conSombras);
      }
      return pintar.call(this, s, c);
    } finally {
      if (mundo) { if (ramas && !antes) ramas.despues(); } else if (pausa) ramas.ocultar(pausa);
      estado.enMundo = antes;
    }
  };
  return resumen;
}
