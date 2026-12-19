import * as THREE from 'three';

/**
 * (Version 236) La parte de `aligerar.js` que ahorra procesador: three.js repasa en cada fotograma los 23.000
 * objetos de la escena dos veces (una para recolocarlos y otra para ver cuáles caen en pantalla), estén donde estén.
 *
 *  - matrices: solo se rehace la colocación de lo que se ha movido (el resultado es el mismo número a número).
 *  - ramas: la escena se reparte en ramas (cada cosa colgada de la escena y, si es muy grande, sus hijas). Una rama
 *    que lleva medio segundo quieta tiene medida su bola; si la bola queda fuera de la vista, la rama entera se
 *    esconde SOLO mientras se pinta ese fotograma (al acabar vuelve a estar como estaba: el juego no lo nota).
 *    three.js habría descartado sus piezas una a una con la misma cuenta, así que lo que se pinta es lo mismo.
 *    No se esconden nunca las ramas con luces, con muñecos animados o con piezas que el juego manda pintar siempre,
 *    ni, con las sombras encendidas, las que tocan la zona donde una luz calcula sombras (su sombra puede caer
 *    dentro de la pantalla aunque ellas no se vean).
 *    Las matrices de una rama escondida y que queda lejos del borde de la pantalla (a más de 50 m) se repasan una
 *    vez de cada ocho: si algo dentro echa a andar, se nota como mucho ocho fotogramas después y la rama deja de
 *    esconderse. Las que rozan el borde se repasan siempre.
 */

const QUIETA = 30;        // fotogramas sin moverse para dar una rama por quieta
const REPASO = 8;         // las matrices de una rama escondida se repasan un fotograma de cada tantos
const RAMA_GRANDE = 250;  // radio (m) a partir del cual una rama se reparte por sus hijas...
const RAMA_MUCHOS = 24;   // ...si tiene más objetos que estos
const NIVELES = 3;        // hasta cuántos niveles se baja
const SOMBRA_MARGEN = 30; // m de más alrededor de la zona de sombras de cada luz
const LUCES_CADA = 180;   // cada cuántos fotogramas se vuelve a buscar qué luces hay
const POR_FOTO = 3000;    // objetos que se miden por fotograma, como mucho
const REPASAR_FOTO = 200; // objetos que se vuelven a medir por fotograma, por si algo cambió sin moverse
const REMEDIR = 300;      // fotogramas que vale una medida
const HOLGURA = 2;        // m de más en el radio
const BORDE = 50;         // m: una rama escondida a menos de esto de la vista sigue repasando sus matrices

const ramas = [];
const escondidas = [];
const _b = new THREE.Sphere();
const _f = new THREE.Frustum();
const _m = new THREE.Matrix4();
const _p = new THREE.Vector3(), _q = new THREE.Vector3();
let foto = 0, todoMovido = 0, lucesViejas = true;
let bolas = new Float64Array(4096), nBolas = 0, mN = 0, mNunca = false;

/** apunta una cosa colgada de un nodo repartido como rama propia */
function registrar(o) {
  let r = o.__rama;
  if (r === undefined) r = o.__rama = { o, bola: new THREE.Sphere(), nunca: true, movida: 0, hecha: -1, caduca: 0, viva: false, n: 1, fase: Math.floor(Math.random() * REPASO) };
  if (!r.viva) { r.viva = true; r.movida = foto; ramas.push(r); }
  return r;
}

/** un nodo repartido que se mueve deja de estar repartido: vuelve a ser una rama entera */
function juntar(o) {
  o.__partida = false;
  for (const c of o.children) {
    if (c.__rama !== undefined) c.__rama.viva = false;
    if (c.__partida) juntar(c);
  }
}

/** ¿hay alguna luz ahí dentro? */
function tieneLuz(o) {
  if (o.isLight) return true;
  for (const c of o.children) if (tieneLuz(c)) return true;
  return false;
}

/** algo se ha movido (o se ha colgado): las ramas que lo llevan dentro dejan de darse por quietas */
function marcar(o) {
  if (o.__partida === true) {
    todoMovido = foto;
    // (la escena no se junta: si se moviera ella, basta con dar todas las medidas por viejas)
    if (o.parent !== null) {
      juntar(o);
      if (o.parent.__partida === true) registrar(o);
    }
  }
  for (let p = o; p !== null; p = p.parent) { const r = p.__rama; if (r !== undefined) r.movida = foto; }
}

/** (Version 237) para `aligerar.js`: una pieza ha cambiado sin moverse (vuelve a pintarse ella en vez de sus losetas) y la rama que la lleva tiene que medirse otra vez */
export function darPorMovida(o) {
  marcar(o);
}

let matricesParcheadas = false;
/**
 * `updateMatrixWorld` y `updateWorldMatrix` de three.js, iguales pero sin rehacer la matriz de lo que no se ha
 * movido: three.js la recompone en cada fotograma para todos los objetos. Aquí se compara posición, giro y escala
 * con los de la última vez y solo si cambian (o cambia el padre) se recompone; lo demás es su mismo código. Los
 * objetos con su propio `updateMatrix` (los coches en las zanjas, cocheTrinchera.js) se recomponen siempre, como
 * antes, y los que llevan la matriz puesta a mano (`matrixAutoUpdate = false`) se dan siempre por movidos, salvo
 * los de `aligerar.js` (`__fija`). Un nodo `__quieta` que no se ha movido no baja a sus hijos.
 */
export function parchearMatrices() {
  if (matricesParcheadas) return;
  matricesParcheadas = true;
  const proto = THREE.Object3D.prototype, componer = proto.updateMatrix, colgar = proto.add;
  /** recompone la matriz si hace falta; dice si lo ha hecho */
  const recomponer = (o) => {
    if (o.updateMatrix !== componer) { o.updateMatrix(); marcar(o); return true; }
    const p = o.position, q = o.quaternion, e = o.scale;
    let c = o.__colocada;
    if (c === undefined) c = o.__colocada = [NaN, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    if (c[0] === p.x && c[1] === p.y && c[2] === p.z && c[3] === q._x && c[4] === q._y && c[5] === q._z && c[6] === q._w
      && c[7] === e.x && c[8] === e.y && c[9] === e.z) return false;
    c[0] = p.x; c[1] = p.y; c[2] = p.z; c[3] = q._x; c[4] = q._y; c[5] = q._z; c[6] = q._w; c[7] = e.x; c[8] = e.y; c[9] = e.z;
    o.updateMatrix();
    marcar(o);
    return true;
  };
  // lo que se cuelga (o se vuelve a colgar) de otro objeto: su matriz del mundo hay que rehacerla
  proto.add = function (o) {
    const r = colgar.apply(this, arguments);
    if (arguments.length === 1 && o && o.isObject3D && o.parent === this) {
      if (!lucesViejas && tieneLuz(o)) lucesViejas = true;
      o.matrixWorldNeedsUpdate = true;
      marcar(o);
      if (this.__partida === true && !o.__fija) registrar(o);
    }
    return r;
  };
  proto.updateMatrixWorld = function (force) {
    if (this.matrixAutoUpdate) recomponer(this);
    else if (!this.__fija) { this.matrixWorldNeedsUpdate = true; marcar(this); }
    if (this.__padre !== this.parent) {
      // ha cambiado de padre (también sin pasar por `add`, como hace `attach`)
      if (this.__padre !== undefined && this.parent !== null) {
        marcar(this);
        if (this.parent.__partida === true && !this.__fija) registrar(this);
      }
      this.__padre = this.parent;
      this.matrixWorldNeedsUpdate = true;
    }
    if (this.matrixWorldNeedsUpdate || force) {
      if (this.matrixWorldAutoUpdate === true) {
        if (this.parent === null) this.matrixWorld.copy(this.matrix);
        else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
      }
      this.matrixWorldNeedsUpdate = false;
      force = true;
    } else if (this.__quieta) return;
    const hijos = this.children;
    for (let i = 0, l = hijos.length; i < l; i++) hijos[i].updateMatrixWorld(force);
  };
  // (lo usan getWorldPosition, lookAt y compañía) three.js dejaba aquí marcado «hay que rehacer» en el objeto y en
  // todos sus padres hasta la escena, y con eso el fotograma siguiente rehacía la escena entera: si el objeto no se
  // ha movido, la marca se queda como estaba
  proto.updateWorldMatrix = function (updateParents, updateChildren) {
    const parent = this.parent;
    if (updateParents === true && parent !== null) parent.updateWorldMatrix(true, false);
    if (this.matrixAutoUpdate) {
      const marca = this.matrixWorldNeedsUpdate;
      if (!recomponer(this)) this.matrixWorldNeedsUpdate = marca;
    }
    if (this.matrixWorldAutoUpdate === true) {
      if (this.parent === null) this.matrixWorld.copy(this.matrix);
      else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
    }
    if (updateChildren === true) {
      const hijos = this.children;
      for (let i = 0, l = hijos.length; i < l; i++) hijos[i].updateWorldMatrix(false, true);
    }
  };
}

/** la bola de una pieza (la misma que usa three.js para decidir si se ve), a la lista de la rama que se mide */
function medirUno(c) {
  mN++;
  if (c.isLight || c.isLOD || c.__loseta0) { mNunca = true; return; }
  if (c.__troceada) return;
  if (c.isMesh || c.isLine || c.isPoints) {
    if (!c.frustumCulled || c.isSkinnedMesh || c.isBatchedMesh) { mNunca = true; return; }
    let bs = c.boundingSphere;
    if (bs === undefined) {
      const g = c.geometry;
      if (!g) return;
      if (g.boundingSphere === null) g.computeBoundingSphere();
      bs = g.boundingSphere;
    } else if (bs === null) { c.computeBoundingSphere(); bs = c.boundingSphere; }
    _b.copy(bs).applyMatrix4(c.matrixWorld);
  } else if (c.isSprite) {
    if (!c.frustumCulled) { mNunca = true; return; }
    _b.center.set(0, 0, 0);
    _b.radius = 0.7071067811865476;
    _b.applyMatrix4(c.matrixWorld);
  } else return;
  if (nBolas * 4 + 4 > bolas.length) { const mas = new Float64Array(bolas.length * 2); mas.set(bolas); bolas = mas; }
  const k = nBolas * 4;
  // una bola con medidas rotas three.js la pinta siempre: esa rama no se esconde
  if (!Number.isFinite(_b.center.x + _b.center.y + _b.center.z + _b.radius)) { mNunca = true; return; }
  bolas[k] = _b.center.x; bolas[k + 1] = _b.center.y; bolas[k + 2] = _b.center.z; bolas[k + 3] = _b.radius;
  nBolas++;
}

/** mide la bola que envuelve todo lo que cuelga de una rama; devuelve cuántos objetos ha mirado */
function medirRama(r) {
  mN = 0; mNunca = false; nBolas = 0;
  try { r.o.traverse(medirUno); } catch { mNunca = true; }
  r.n = mN;
  r.hecha = foto;
  r.caduca = foto + REMEDIR + Math.floor(Math.random() * REMEDIR);
  let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
  for (let i = 0; i < nBolas; i++) {
    const k = i * 4, x = bolas[k], y = bolas[k + 1], z = bolas[k + 2], rad = bolas[k + 3];
    if (x - rad < x0) x0 = x - rad; if (x + rad > x1) x1 = x + rad;
    if (y - rad < y0) y0 = y - rad; if (y + rad > y1) y1 = y + rad;
    if (z - rad < z0) z0 = z - rad; if (z + rad > z1) z1 = z + rad;
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2;
  let radio = 0;
  for (let i = 0; i < nBolas; i++) {
    const k = i * 4, d = Math.hypot(bolas[k] - cx, bolas[k + 1] - cy, bolas[k + 2] - cz) + bolas[k + 3];
    if (d > radio) radio = d;
  }
  r.bola.center.set(cx, cy, cz);
  r.bola.radius = radio + HOLGURA;
  // sin nada que pintar dentro, o con algo raro en las medidas: esa rama no se toca
  r.nunca = mNunca || nBolas === 0 || !(radio >= 0) || !Number.isFinite(cx + cy + cz + radio);
  return mN;
}

/** reparte un nodo en ramas: cada hija es una rama, y las muy grandes y pobladas se reparten a su vez */
function partir(nodo, nivel) {
  nodo.__partida = true;
  for (const c of nodo.children) {
    if (c.__fija || c.isCamera) continue;
    const r = registrar(c);
    medirRama(r);
    if (nivel < NIVELES && r.n > RAMA_MUCHOS && c.children.length > 1 && r.bola.radius > RAMA_GRANDE) {
      r.viva = false;
      partir(c, nivel + 1);
    }
  }
}

/**
 * Prepara las ramas de la escena (hace falta `parchearMatrices`). Devuelve lo que `aligerar.js` llama al pintar:
 * `antes(cámara, conSombras)` esconde las ramas quietas que no se ven, `despues()` las deja como estaban, y
 * `mostrar()` / `ocultar(lista)` las enseñan un momento si otra cámara pinta el mundo a mitad de fotograma.
 * `tocaSombra(bola)` (Version 237) dice si una bola toca la zona de sombras de alguna luz, para las zonas de repetidos.
 */
export function crearRamas(scene) {
  const cuenta = { ramas: 0, fuera: 0, objetosFuera: 0 };
  partir(scene, 1);
  for (let i = ramas.length - 1; i >= 0; i--) if (!ramas[i].viva) ramas.splice(i, 1);
  cuenta.ramas = ramas.length;

  const luces = [], zonasSombra = [];
  let nZonas = 0, lucesEn = 0;
  /** las bolas que envuelven la zona donde cada luz calcula sombras este fotograma */
  const zonasDeSombra = () => {
    if (lucesViejas || foto - lucesEn > LUCES_CADA) {
      luces.length = 0;
      scene.traverse((o) => { if (o.isLight && o.shadow) luces.push(o); });
      lucesViejas = false;
      lucesEn = foto;
    }
    nZonas = 0;
    for (const l of luces) {
      if (!l.castShadow || !l.visible) continue;
      const cam = l.shadow.camera;
      let z = zonasSombra[nZonas];
      if (!z) z = zonasSombra[nZonas] = new THREE.Sphere();
      nZonas++;
      l.getWorldPosition(_p);
      if (l.isDirectionalLight && cam.isOrthographicCamera) {
        // una caja que sale de la luz hacia donde apunta
        l.target.getWorldPosition(_q).sub(_p).normalize();
        const ancho = Math.max(Math.abs(cam.left), Math.abs(cam.right)), alto = Math.max(Math.abs(cam.top), Math.abs(cam.bottom));
        z.center.copy(_p).addScaledVector(_q, (cam.near + cam.far) / 2);
        z.radius = Math.hypot((cam.far - cam.near) / 2, ancho, alto) + SOMBRA_MARGEN;
      } else {
        z.center.copy(_p);
        z.radius = (cam.far > 0 && Number.isFinite(cam.far) ? cam.far : 1000) + SOMBRA_MARGEN;
      }
    }
  };

  const antes = (camera, conSombras) => {
    foto++;
    if (camera.parent !== null) return;
    _f.setFromProjectionMatrix(_m.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let medir = POR_FOTO, repasar = REPASAR_FOTO, objetos = 0;
    if (conSombras) zonasDeSombra(); else nZonas = 0;
    for (let i = 0; i < ramas.length; i++) {
      const r = ramas[i], o = r.o;
      if (!r.viva || o.parent === null) {
        r.viva = false;
        ramas[i] = ramas[ramas.length - 1];
        ramas.pop();
        i--;
        continue;
      }
      const mov = r.movida > todoMovido ? r.movida : todoMovido;
      if (foto - mov <= QUIETA) continue;
      if (r.hecha <= mov) {
        if (medir <= 0) continue;
        medir -= medirRama(r);
      } else if (foto > r.caduca && repasar > 0) repasar -= medirRama(r);
      if (r.nunca || o.visible === false) continue;
      const b = r.bola;
      if (_f.intersectsSphere(b)) continue;
      let enSombra = false;
      for (let k = 0; k < nZonas && !enSombra; k++) enSombra = zonasSombra[k].intersectsSphere(b);
      if (enSombra) continue;
      o.visible = false;
      if ((r.fase + foto) % REPASO !== 0) {
        _b.center.copy(b.center);
        _b.radius = b.radius + BORDE;
        if (!_f.intersectsSphere(_b)) o.__quieta = true;
      }
      escondidas.push(o);
      objetos += r.n;
    }
    cuenta.ramas = ramas.length;
    cuenta.fuera = escondidas.length;
    cuenta.objetosFuera = objetos;
  };
  const despues = () => {
    for (const o of escondidas) { o.visible = true; o.__quieta = false; }
    escondidas.length = 0;
  };
  const mostrar = () => {
    if (!escondidas.length) return null;
    for (const o of escondidas) o.visible = true;
    return escondidas.slice();
  };
  const ocultar = (lista) => { for (const o of lista) o.visible = false; };
  /** ¿toca esta bola la zona donde alguna luz calcula sombras en este fotograma? (vale después de `antes`) */
  const tocaSombra = (bola) => {
    for (let k = 0; k < nZonas; k++) if (zonasSombra[k].intersectsSphere(bola)) return true;
    return false;
  };
  return { antes, despues, mostrar, ocultar, tocaSombra, cuenta };
}
