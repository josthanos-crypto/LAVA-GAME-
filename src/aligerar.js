import * as THREE from 'three';
import { terrainY, terrainUniforms } from './terrain.js';
import { parchearMatrices, crearRamas } from './aligerarRamas.js';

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
 */

const LOSETA = 512;          // lado de la loseta más pequeña (m)
const LOSETA_MAX = 2048;
const ZONA = 2048;           // lado de las zonas que agrupan losetas (m)
const POR_LOSETA = 1500;     // con menos triángulos por loseta que estos, loseta el doble de grande
const LADO_GIGANTE = 1200;   // una pieza más ancha que esto (m) se trocea...
const TRI_MIN = 8000;        // ...si tiene al menos estos triángulos
const INST_MIN = 24;         // repetidos: al menos estas copias
const MARGEN_RELIEVE = 12;   // m de holgura sobre el relieve muestreado
const MARGEN_ZONA = 150;     // m de holgura al esconder zonas más allá del horizonte
const PUNTO = 1;             // tamaño en pantalla (puntos) por debajo del cual no se dibuja
const LIBERAR_MIN = 40000;   // igual que memoria.js: en el móvil, las formas grandes sueltan su copia en memoria

const estado = { punto: false, enMundo: false, k: 0, cx: 0, cy: 0, cz: 0, fx: 0, fy: 0, fz: -1, quitadas: 0 };
const _s = new THREE.Sphere();
const _v = new THREE.Vector3();

/** ¿lleva luz propia? (una farola o un rótulo encendido se ven de lejos aunque midan menos de un punto) */
function brilla(o) {
  const m = o.material;
  if (!m || Array.isArray(m)) return true;
  if (m.blending === THREE.AdditiveBlending || m.isMeshBasicMaterial || m.isShaderMaterial) return true;
  const e = m.emissive;
  return !!e && m.emissiveIntensity > 0.05 && e.r + e.g + e.b > 0.05;
}

let frustumParcheado = false;
/**
 * la prueba de «¿se ve?» de three.js, con dos añadidos: los grupos de repetidos que ahora van por losetas
 * (`__troceada`) no se dibujan ellos, y lo que mide menos de un punto tampoco. Lo segundo solo al pintar el mundo
 * con la cámara del juego (y sus sombras): otras cámaras (el taller de coches, el cielo) no se tocan.
 */
function parchearFrustum() {
  if (frustumParcheado) return;
  frustumParcheado = true;
  THREE.Frustum.prototype.intersectsObject = function (object) {
    if (object.__troceada) return false;
    let bs = object.boundingSphere;
    if (bs !== undefined) {
      if (bs === null) { object.computeBoundingSphere(); bs = object.boundingSphere; }
    } else {
      const g = object.geometry;
      if (g.boundingSphere === null) g.computeBoundingSphere();
      bs = g.boundingSphere;
    }
    _s.copy(bs).applyMatrix4(object.matrixWorld);
    if (!this.intersectsSphere(_s)) return false;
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
    const N = 8;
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
  if (a.material !== de.material) a.material = de.material;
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
function crearZonas(scene) {
  const raiz = new THREE.Group();
  raiz.name = 'losetas';
  raiz.matrixAutoUpdate = false;
  raiz.__fija = true;
  raiz.__quieta = true;
  scene.add(raiz);
  const mapa = new Map(), lista = [];
  /** mete la loseta `m` (bola en las medidas de su pieza, que está en `e`) en su zona */
  const meter = (m, bola, e) => {
    const x = bola.center.x + e[12], z = bola.center.z + e[14], r = bola.radius;
    const k = (Math.floor(x / ZONA) + 512) * 2048 + Math.floor(z / ZONA) + 512;
    let zona = mapa.get(k);
    if (!zona) {
      zona = { grupo: new THREE.Group(), x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity };
      zona.grupo.name = 'zonaLosetas';
      zona.grupo.matrixAutoUpdate = false;
      zona.grupo.__fija = true;
      raiz.add(zona.grupo);
      mapa.set(k, zona);
      lista.push(zona);
    }
    zona.x0 = Math.min(zona.x0, x - r); zona.x1 = Math.max(zona.x1, x + r); zona.z0 = Math.min(zona.z0, z - r); zona.z1 = Math.max(zona.z1, z + r);
    m.matrixAutoUpdate = false;
    m.__fija = true;
    m.matrix.makeTranslation(e[12], e[13], e[14]);
    zona.grupo.add(m);
  };
  return { raiz, lista, meter };
}

/** suelta ahora mismo la memoria de un atributo que ya no usa nadie más (si el navegador sabe hacerlo) */
function soltarYa(a, usos) {
  const buf = a?.array?.buffer;
  if (!buf || usos.get(buf) !== 1 || typeof buf.transfer !== 'function') return;
  try { buf.transfer(0); } catch { /* se queda para el recolector */ }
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
      if (idx) {
        for (let i = 0, w = 0; i < nv; i++) { const r = viejos[i] * s; for (let c = 0; c < s; c++) out[w++] = A[r + c]; }
      } else {
        const paso = 3 * s;
        for (let q = t0, w = 0; q < t1; q++) { const r = orden[q] * paso; for (let c = 0; c < paso; c++) out[w++] = A[r + c]; }
      }
      const na = new THREE.BufferAttribute(out, s, a.normalized);
      if (soltar) na.onUpload(function () { this.array = null; });
      ng.setAttribute(nm, na);
    }
    if (soltar && ng.index) ng.index.onUpload(function () { this.array = null; });
    ng.computeBoundingBox();
    ng.computeBoundingSphere();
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

/** un grupo de repetidos (árboles, depósitos...) repartido por la isla: un grupo por loseta, en las zonas */
function trocearCopias(o, { zonas, losetas }) {
  const n = o.count, M = o.instanceMatrix.array, e = o.matrixWorld.elements, g = o.geometry;
  const rep = repartir(n, LOSETA, (i, p) => { p[0] = M[i * 16 + 12] + e[12]; p[1] = M[i * 16 + 14] + e[14]; });
  if (rep.n < 2) return null;
  const { ini, orden } = ordenar(rep.de, rep.n);
  if (!g.boundingSphere) g.computeBoundingSphere();
  const rg = g.boundingSphere.radius, og = g.boundingSphere.center.length();
  const C = o.instanceColor ? o.instanceColor.array : null;
  const modo = o.material.userData?.terrain, hijas = [], caja = new THREE.Box3();
  for (let k = 0; k < rep.n; k++) {
    const t0 = ini[k], nt = ini[k + 1] - t0, m = new THREE.InstancedMesh(g, o.material, nt);
    const D = m.instanceMatrix.array;
    let escala = 0;
    caja.makeEmpty();
    for (let q = 0; q < nt; q++) {
      const r = orden[t0 + q] * 16;
      for (let c = 0; c < 16; c++) D[q * 16 + c] = M[r + c];
      const s = Math.sqrt(Math.max(M[r] ** 2 + M[r + 1] ** 2 + M[r + 2] ** 2, M[r + 4] ** 2 + M[r + 5] ** 2 + M[r + 6] ** 2, M[r + 8] ** 2 + M[r + 9] ** 2 + M[r + 10] ** 2));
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
    zonas.meter(m, b.bola, e);
    losetas.push({ bola: b.bola, y0: b.y0, fija: b.fija });
    hijas.push(m);
  }
  o.__troceada = true;
  return { o, hijas, copias: true, vMat: o.instanceMatrix.version, vCol: o.instanceColor ? o.instanceColor.version : -1, n };
}

/** qué se puede trocear: piezas fijas, de un solo material, sin ganchos, más anchas que LADO_GIGANTE */
function candidatas(scene) {
  const mallas = [], copias = [];
  scene.updateMatrixWorld(true);
  scene.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || o.isBatchedMesh || !o.frustumCulled || Array.isArray(o.material) || !o.material || !sinGancho(o)) return;
    if (o.children.length) return;
    const g = o.geometry, pos = g?.attributes?.position;
    if (!pos || !pos.array || pos.isInterleavedBufferAttribute || Object.keys(g.morphAttributes).length || !esPuraTraslacion(o.matrixWorld.elements)) return;
    if (o.isInstancedMesh) {
      if (o.count < INST_MIN || !o.instanceMatrix?.array || o.instanceMatrix.usage !== THREE.StaticDrawUsage) return;
      if (Object.values(g.attributes).some(a => a.isInstancedBufferAttribute)) return;
      const M = o.instanceMatrix.array;
      let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (let i = 0; i < o.count; i++) { const x = M[i * 16 + 12], z = M[i * 16 + 14]; if (x < x0) x0 = x; if (x > x1) x1 = x; if (z < z0) z0 = z; if (z > z1) z1 = z; }
      const tri = (g.index ? g.index.count : pos.count) / 3 * o.count;
      if (Math.max(x1 - x0, z1 - z0) >= LADO_GIGANTE && tri >= TRI_MIN) copias.push(o);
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
  const pedido = new URLSearchParams(typeof location !== 'undefined' ? location.search : '').get('ligero');
  const solo = ['t', 'p', 'm', 'r'].includes(pedido) ? pedido : null;
  const con = (letra) => pedido !== '0' && (!solo || solo === letra);
  const resumen = { losetas: con('t'), punto: con('p'), matrices: con('m') || con('r'), ramas: con('r'), piezas: 0, copias: 0, trozos: 0, zonas: 0, zonasFuera: 0, ms: 0, quitadasPorPunto: 0, ramasFuera: null, entero: false };   // `entero` (para las pruebas): pinta sin esconder zonas ni ramas
  if (typeof window !== 'undefined') window.__aligerar = resumen;
  if (pedido === '0') return resumen;
  const t0 = performance.now();
  const losetas = [], hechas = [];
  let zonas = null, ramas = null;
  if (resumen.matrices) parchearMatrices();
  if (resumen.losetas) {
    const { mallas, copias, usos } = candidatas(scene);
    zonas = crearZonas(scene);
    const opciones = { touch, usos, zonas, losetas };
    for (const o of [...mallas, ...copias]) {
      try {
        const r = o.isInstancedMesh ? trocearCopias(o, opciones) : trocearMalla(o, opciones);
        if (!r) continue;
        const e = o.matrixWorld.elements;
        hechas.push({ ...r, x: e[12], y: e[13], z: e[14], ve: true });
        if (r.copias) resumen.copias++; else resumen.piezas++;
        resumen.trozos += r.hijas.length;
      } catch (err) {
        console.error('aligerar: pieza sin trocear', o.name, err);
      }
    }
    zonas.raiz.updateMatrixWorld(true);
    resumen.zonas = zonas.lista.length;
  }
  parchearFrustum();
  estado.punto = resumen.punto;
  if (resumen.ramas) {
    scene.updateMatrixWorld(true);
    ramas = crearRamas(scene);
    resumen.ramasFuera = ramas.cuenta;
  }
  resumen.ms = Math.round(performance.now() - t0);

  let base = NaN, repaso = 0, zonasFijas = true, hayFuera = false;
  const verTodas = () => { for (const z of zonas.lista) z.grupo.visible = true; hayFuera = false; resumen.zonasFuera = 0; };
  /** las losetas siguen a su pieza: se esconden con ella y, si alguien la moviera, se mueven con ella */
  const seguirPiezas = () => {
    for (const h of hechas) {
      if (h.rota) continue;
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
  /** las zonas que quedan más allá del horizonte de la cámara, fuera del repaso de three.js */
  const esconderLejanas = (c) => {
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
    hayFuera = fuera > 0;
    resumen.zonasFuera = fuera;
  };
  /** cada medio segundo: lo que cambie en una pieza (material, sombras...) pasa a sus losetas */
  const repasar = () => {
    for (const h of hechas) {
      if (h.rota) continue;
      const o = h.o;
      // si alguien recoloca las copias de un grupo de repetidos (hoy nadie), ese grupo vuelve a dibujarse entero
      if (h.copias && (o.count !== h.n || o.instanceMatrix.version !== h.vMat || (o.instanceColor ? o.instanceColor.version : -1) !== h.vCol)) {
        for (const m of h.hijas) { m.removeFromParent(); m.dispose(); }
        o.__troceada = false;
        h.rota = true;
        continue;
      }
      for (const m of h.hijas) heredar(o, m);
    }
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
      estado.k = renderer.domElement.height / (Math.tan(THREE.MathUtils.degToRad(c.fov) / 2) * PUNTO);
      resumen.quitadasPorPunto = estado.quitadas;
      estado.quitadas = 0;
      if (zonas) {
        const b = terrainUniforms.terrainBase.value * terrainUniforms.terrainOn.value;
        if (!(Math.abs(b - base) < 0.5)) { base = b; for (const l of losetas) l.bola.center.y = l.fija ? l.y0 : l.y0 - b; }
        seguirPiezas();
        if (zonasFijas && !resumen.entero) esconderLejanas(c);
        else if (hayFuera) verTodas();
        if (++repaso >= 30) { repaso = 0; repasar(); }
      }
    } else if (s === scene) {
      // otra cámara mirando el mundo: lo ve entero
      if (zonas && hayFuera) verTodas();
      if (ramas) pausa = ramas.mostrar();
    }
    try {
      if (mundo && ramas && !antes && !resumen.entero) ramas.antes(c, renderer.shadowMap.enabled);
      return pintar.call(this, s, c);
    } finally {
      if (mundo) { if (ramas && !antes) ramas.despues(); } else if (pausa) ramas.ocultar(pausa);
      estado.enMundo = antes;
    }
  };
  return resumen;
}
