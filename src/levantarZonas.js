import * as THREE from 'three';
import { esCuadro, cuadrosCerca, aCaja, cajaDeCuadro, LADO } from './zonas.js';
import { pasosMundo } from './world.js';
import { construirBarriosAlPrincipio, construirBarriosPasos, construirBarriosConLocales, CAJAS_BARRIOS } from './barrios/index.js';
import { tessellateFlat, wrapScene } from './terrain.js';
import { freeBigGeometry } from './memoria.js';

/**
 * (Version 247) LA CARGA POR CUADROS, como los juegos grandes (zonas.js).
 * Mientras se conduce, se levantan por detrás los cuadros de 250 m que caen a menos de RADIO metros del coche y los
 * barrios hechos a mano cuya caja cae a menos de RADIO_BARRIO, primero los de delante (se mira dónde estará el coche
 * dentro de ADELANTE_S segundos). Se trabaja unos milisegundos por fotograma (PRESUPUESTO_MS), a pasos (world.js,
 * pasosMundo), así que el juego no se para. Solo si el coche llega a un cuadro que aún no está (un salto de sitio, o
 * más deprisa de lo que da tiempo a levantar) sale la pantalla «Cargando…» hasta tener lo de alrededor.
 * Cada cuadro va en su grupo (`cuadro-c:i:j`), con sus choques y sus programas de la tarjeta gráfica preparados antes
 * de ponerlo en la escena. Con `soltar` (en el móvil) los cuadros que se quedan lejos (a RADIO + SOLTAR_EXTRA durante
 * SOLTAR_S segundos) se sueltan: fuera de la escena y de la memoria. Los barrios de fuera de Arrecife también (LEJOS).
 * Lo levantado al abrir (main.js, unidadesAlAbrir) no se suelta.
 */
export const RADIO = { pc: 700, movil: 450 };
export const RADIO_BARRIO = { pc: 450, movil: 300 };
const ADELANTE_S = 3;
const PRESUPUESTO_MS = { pc: 6, movil: 5 };
/** si el coche está a menos de esto (m) de un cuadro que falta, se levanta ya, con la pantalla de carga */
const URGENTE = 30;
const SOLTAR_EXTRA = 350;
const SOLTAR_S = 15;
const LEJOS_BARRIO = 3500;
const LEJOS_BARRIO_S = 30;
/** los barrios que no se sueltan nunca: los de Arrecife están todos cerca unos de otros */
const SIEMPRE = new Set(['b:arrecife-centro', 'b:valterra', 'b:san-francisco-javier', 'b:titerroy', 'b:argana-alta', 'b:altavista', 'b:maneje']);

/** las unidades a levantar alrededor de un punto: los cuadros a menos de `radio` y los barrios a menos de `radioBarrio` */
export function unidadesCerca(x, z, radio, radioBarrio) {
  const out = cuadrosCerca(x, z, radio);
  for (const [k, caja] of Object.entries(CAJAS_BARRIOS)) {
    const d = aCaja(caja, x, z);
    if (d <= radioBarrio) out.push({ k, d });
  }
  return out.sort((a, b) => a.d - b.d);
}

export function crearLevantador({ scene, camera, renderer, map, hechas, ctx, aligerado, touch, pantalla, soltar = false, apagado = false }) {
  const radio = touch ? RADIO.movil : RADIO.pc, radioBarrio = touch ? RADIO_BARRIO.movil : RADIO_BARRIO.pc;
  const presupuesto = touch ? PRESUPUESTO_MS.movil : PRESUPUESTO_MS.pc;
  /** lo levantado aquí, por unidad: su grupo, sus choques y lo que aligerar.js hizo con él */
  const levantadas = new Map();
  const lejos = new Map();
  let actual = null;          // lo que se está levantando: { k, pasos, grupo, z, esperando, t0, ms }
  let quiero = [];            // lo que falta, por orden
  let mirar = 0;
  let px = NaN, pz = NaN, vx = 0, vz = 0;
  const cola = [];            // lo que se pide que se termine ya (levantarEn)

  /** apunta los tramos que se añaden a una rejilla (collision.js) hasta que se llama a lo que devuelve */
  const apuntar = (rejilla, lista) => {
    const propio = Object.prototype.hasOwnProperty.call(rejilla, 'addSegment');
    const antes = rejilla.addSegment;
    rejilla.addSegment = function (...a) { const s = antes.apply(this, a); if (s) lista.push(s); return s; };
    return () => { if (propio) rejilla.addSegment = antes; else delete rejilla.addSegment; };
  };

  /** los pasos de una unidad; cada `yield` deja pintar; si se cede una promesa, se espera a que acabe */
  function* pasosUnidad(k, grupo) {
    if (esCuadro(k)) {
      yield* pasosMundo(scene, map, null, renderer, { zonas: new Set([k]), primera: false, colliders: ctx.colliders, roadNames: ctx.roadNames });
    } else {
      const solo = new Set([k]);
      construirBarriosAlPrincipio({ ...ctx, scene, zonas: solo }, ctx.barrios);
      yield;
      yield* construirBarriosPasos({ ...ctx, scene, zonas: solo }, ctx.barrios);
      yield construirBarriosConLocales({ ...ctx, scene, zonas: solo, salida: ctx.barrios });
    }
    yield 'recogido';
    tessellateFlat(grupo, touch ? 8 : 6);
    yield;
    // el relieve a los materiales nuevos antes de compilar (si no, se pintan sin él y flotan)
    yo.antesDeEnvolver?.(k);
    wrapScene(grupo);
    yield;
    // los programas de la tarjeta gráfica, preparados antes de que se vea (sin parón al aparecer)
    yield renderer.compileAsync(grupo, camera, scene).catch((err) => console.warn('Cuadro ' + k + ': programas', err));
  }

  function empezar(k) {
    const grupo = new THREE.Group();
    grupo.name = (esCuadro(k) ? 'cuadro-' : 'barrio-') + k;
    const z = { grupo, choques: [], nombres: [], entradas: [] };
    return { k, grupo, z, pasos: pasosUnidad(k, grupo), esperando: false, recogiendo: true, t0: performance.now(), ms: 0 };
  }

  /** un paso del trabajo: lo que se añade a la escena en él pasa a su grupo, y sus choques se apuntan */
  function paso(t) {
    const antes = t.recogiendo ? new Set(scene.children) : null;
    const fin1 = apuntar(ctx.colliders, t.z.choques), fin2 = apuntar(ctx.roadNames, t.z.nombres);
    const t1 = performance.now();
    let r;
    try {
      r = t.pasos.next();
    } catch (err) {
      console.error('Cuadro ' + t.k + ':', err);
      r = { done: true };
    } finally {
      fin1();
      fin2();
      if (antes) for (const c of [...scene.children]) if (!antes.has(c)) t.grupo.add(c);
      const d = performance.now() - t1;
      t.ms += d;
      t.n = (t.n || 0) + 1;
      // los pasos más largos, para las pruebas
      if (d > 30) (window.__pasosLargos ||= []).push({ k: t.k, i: t.n, que: typeof r?.value === 'string' ? r.value : '', ms: Math.round(d) });
      const q = (window.__pasosQue ||= {})[(t.k[0]) + ':' + (typeof r?.value === 'string' ? r.value : '-')] ||= { n: 0, ms: 0, max: 0 };
      q.n++; q.ms += d; q.max = Math.max(q.max, d);
    }
    if (r.value === 'recogido') t.recogiendo = false;
    else if (r.value?.then) {
      t.esperando = true;
      // lo que se añade mientras se espera (las terrazas de los locales) también es suyo
      const antesP = t.recogiendo ? new Set(scene.children) : null;
      r.value.catch((err) => console.error('Cuadro ' + t.k + ':', err)).finally(() => {
        if (antesP) for (const c of [...scene.children]) if (!antesP.has(c) && c !== t.grupo) t.grupo.add(c);
        t.esperando = false;
      });
    }
    return r.done;
  }

  function terminar(t) {
    const t1 = performance.now();
    scene.add(t.grupo);
    if (touch) freeBigGeometry(t.grupo);
    t.z.entradas = yo.aligerado?.mas?.(t.grupo) || [];
    levantadas.set(t.k, t.z);
    lejos.delete(t.k);
    hechas.add(t.k);
    const fin = performance.now() - t1;
    if (fin > 30) (window.__pasosLargos ||= []).push({ k: t.k, i: 'terminar', ms: Math.round(fin) });
    window.__cuadros = { ...window.__cuadros, [t.k]: { ms: Math.round(t.ms + fin), total: Math.round(performance.now() - t.t0) } };
  }

  /** lo que falta alrededor del coche y de donde estará, con lo de delante primero */
  function repasar(x, z) {
    const ax = x + THREE.MathUtils.clamp(vx * ADELANTE_S, -radio * 0.6, radio * 0.6);
    const az = z + THREE.MathUtils.clamp(vz * ADELANTE_S, -radio * 0.6, radio * 0.6);
    const prio = new Map();
    for (const { k, d } of [...unidadesCerca(x, z, radio, radioBarrio), ...unidadesCerca(ax, az, radio, radioBarrio)]) {
      if (hechas.has(k)) continue;
      // por la distancia a donde estará; lo que ya está casi encima, antes que nada
      const dAhora = esCuadro(k) ? aCaja(cajaDeCuadro(k), x, z) : aCaja(CAJAS_BARRIOS[k], x, z);
      const p = Math.min(d, dAhora < LADO * 0.5 ? dAhora - 1000 : Infinity);
      if (!prio.has(k) || p < prio.get(k)) prio.set(k, p);
    }
    quiero = [...prio.entries()].sort((a, b) => a[1] - b[1]).map(e => e[0]);
  }

  /** levanta lo pedido hasta acabar el tiempo de este fotograma */
  function trabajar(ms) {
    const t0 = performance.now();
    while (performance.now() - t0 < ms) {
      if (!actual) {
        const k = cola.shift() || quiero.shift();
        if (!k) return;
        if (hechas.has(k)) continue;
        actual = empezar(k);
      }
      if (actual.esperando) return;
      if (paso(actual)) { terminar(actual); actual = null; }
    }
  }

  /** suelta una unidad levantada aquí: fuera de la escena y de la memoria (lo que comparte con el resto se queda) */
  function soltarUnidad(k) {
    const z = levantadas.get(k);
    if (!z) return;
    const t0 = performance.now();
    levantadas.delete(k);
    lejos.delete(k);
    hechas.delete(k);
    yo.aligerado?.menos?.(z.entradas);
    z.grupo.removeFromParent();
    ctx.colliders.removeSegments?.(z.choques);
    ctx.roadNames.removeSegments?.(z.nombres);
    const usados = new Set();
    const materiales = (o) => (Array.isArray(o.material) ? o.material : o.material ? [o.material] : []);
    const texturas = (m) => Object.values(m).filter(t => t?.isTexture);
    scene.traverse((o) => {
      if (o.geometry) usados.add(o.geometry);
      for (const m of materiales(o)) { usados.add(m); for (const t of texturas(m)) usados.add(t); }
    });
    const fuera = new Set();
    z.grupo.traverse((o) => {
      if (o.isInstancedMesh) o.dispose();
      if (o.geometry && !usados.has(o.geometry)) fuera.add(o.geometry);
      for (const m of materiales(o)) {
        if (usados.has(m)) continue;
        fuera.add(m);
        for (const t of texturas(m)) if (!usados.has(t)) fuera.add(t);
      }
    });
    for (const x of fuera) x.dispose();
    z.grupo.clear();
    window.__soltadas = { ...window.__soltadas, [k]: Math.round(performance.now() - t0) };
  }

  /** cada 0,5 s: lo levantado aquí que lleva rato lejos se suelta (de uno en uno) */
  function repasarLejos(x, z, paso) {
    for (const k of levantadas.keys()) {
      if (SIEMPRE.has(k)) continue;
      const d = esCuadro(k) ? aCaja(cajaDeCuadro(k), x, z) : aCaja(CAJAS_BARRIOS[k], x, z);
      const limite = esCuadro(k) ? radio + SOLTAR_EXTRA : LEJOS_BARRIO;
      if (d < limite) { lejos.delete(k); continue; }
      const t = (lejos.get(k) || 0) + paso;
      lejos.set(k, t);
      if (t >= (esCuadro(k) ? SOLTAR_S : LEJOS_BARRIO_S)) { soltarUnidad(k); return; }
    }
  }

  /**
   * Levanta ya todo lo de alrededor de un punto (al empezar en un sitio, o si el coche llega a lo que falta), con la
   * pantalla de carga. `radioAhora`: hasta dónde se espera (lo de más allá sigue por detrás, jugando).
   */
  async function levantarEn(x, z, radioAhora = radio * 0.6) {
    if (apagado) return;
    const faltan = unidadesCerca(x, z, radioAhora, radioBarrio).map(u => u.k).filter(k => !hechas.has(k));
    if (!faltan.length && !actual) return;
    pantalla.on('Cargando lo de alrededor…');
    try {
      cola.unshift(...faltan);
      const total = faltan.length || 1;
      while (actual || faltan.some(k => !hechas.has(k))) {
        trabajar(40);
        const n = faltan.filter(k => hechas.has(k)).length;
        pantalla.progreso('Cargando lo de alrededor…', Math.round(100 * n / total));
        await new Promise(r => setTimeout(r, 0));
      }
    } finally {
      pantalla.off();
    }
  }

  /** en cada fotograma: lo que falta, por detrás y poco a poco; lo que lleva rato lejos, fuera */
  function vigilar(dt, x, z) {
    if (apagado) return;
    if (Number.isFinite(px) && dt > 0) {
      const k = Math.min(1, dt * 2);
      vx += ((x - px) / dt - vx) * k;
      vz += ((z - pz) / dt - vz) * k;
      if (Math.hypot(x - px, z - pz) > 200) { vx = 0; vz = 0; }   // un salto de sitio no es velocidad
    }
    px = x;
    pz = z;
    if ((mirar -= dt) <= 0) {
      mirar = 0.3;
      repasar(x, z);
      // el coche ya está encima de un cuadro que falta: se termina ya, con la pantalla
      const urge = cuadrosCerca(x, z, URGENTE).some(({ k }) => !hechas.has(k));
      if (urge && !yo.ocupado()) { levantarEn(x, z); return; }
      if (soltar) repasarLejos(x, z, 0.3);
    }
    trabajar(presupuesto);
  }

  let enPantalla = false;
  const pantallaReal = pantalla;
  pantalla = {
    on: (m) => { enPantalla = true; pantallaReal.on(m); },
    progreso: (m, p) => pantallaReal.progreso(m, p),
    off: () => { enPantalla = false; pantallaReal.off(); },
  };

  const yo = {
    aligerado, vigilar, levantarEn, soltar: soltarUnidad,
    ocupado: () => enPantalla,
    /** lo que queda por levantar alrededor (para las pruebas) */
    estado: () => ({ actual: actual?.k || null, faltan: quiero.length, hechas: hechas.size, levantadas: levantadas.size }),
  };
  window.__levantador = yo;
  return yo;
}
