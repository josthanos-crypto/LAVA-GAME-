import * as THREE from 'three';
import { TODAS, ARRECIFE, cercaDe, LEJOS, LEJOS_S, distanciaA } from './zonas.js';
import { buildWorld } from './world.js';
import { construirBarriosAlPrincipio, construirBarrios, construirBarriosConLocales } from './barrios/index.js';
import { tessellateFlat, wrapScene } from './terrain.js';
import { freeBigGeometry } from './memoria.js';

/**
 * (Carga por zonas, zonas.js) Levanta, ya jugando, las zonas que no se levantaron al abrir: cuando el jugador se acerca
 * a una (a CERCA metros de su caja; las de Arrecife, a CERCA_ARRECIFE), o cuando se elige empezar en ella.
 * Mientras se levanta, el juego se para con la pantalla de carga («Cargando Puerto del Carmen…») y luego sigue igual:
 * la misión, la policía, el vehículo y la hora no cambian.
 * Lo levantado va en un grupo propio (`zona-<nombre>`), con sus calles, edificios y su barrio, troceado en losetas
 * como lo de al abrir (aligerar.js) y con sus programas de la tarjeta gráfica ya preparados.
 * (Version 241) Con `soltar` (en el móvil), una zona levantada aquí que se queda lejos (a LEJOS metros durante LEJOS_S
 * segundos) se suelta entera: fuera de la escena, de la tarjeta gráfica y de la memoria, con sus choques y sus nombres
 * de calle. Al volver se levanta otra vez como la primera. Las que se levantaron al abrir no se sueltan.
 */
export function crearLevantador({ scene, camera, renderer, map, hechas, ctx, aligerado, touch, pantalla, soltar = false }) {
  const yendo = new Map();
  /** lo levantado aquí, por zona: su grupo, sus losetas (aligerar.js) y sus choques y nombres de calle */
  const levantadas = new Map();
  const lejos = new Map();
  let espera = 1;

  /** apunta los tramos que se añaden a una rejilla (collision.js) hasta que se llama a lo que devuelve */
  const apuntar = (rejilla, lista) => {
    const propio = Object.prototype.hasOwnProperty.call(rejilla, 'addSegment');
    const antes = rejilla.addSegment;
    rejilla.addSegment = function (...a) { const s = antes.apply(this, a); if (s) lista.push(s); return s; };
    return () => { if (propio) rejilla.addSegment = antes; else delete rejilla.addSegment; };
  };

  async function levantar(k) {
    if (!k || hechas.has(k)) return;
    if (yendo.has(k)) return yendo.get(k);
    // de una en una: los choques y nombres que se apuntan son los de la zona que se está levantando
    if (yendo.size) { await Promise.allSettled([...yendo.values()]); return levantar(k); }
    const p = (async () => {
      const t0 = performance.now();
      const nombre = TODAS[k]?.nombre || k;
      pantalla.on('Cargando ' + nombre + '…');
      const solo = new Set([k]);
      const grupo = new THREE.Group();
      grupo.name = 'zona-' + k;
      const z = { grupo, choques: [], nombres: [], entradas: [] };
      const fin1 = apuntar(ctx.colliders, z.choques), fin2 = apuntar(ctx.roadNames, z.nombres);
      // cada paso se levanta en la escena de verdad (hay piezas que buscan otras ya puestas: el suelo de fuera copia el
      // de Playa Honda, las farolas de Tahíche usan las de la ciudad) y lo nuevo pasa a su grupo nada más acabar el paso
      // (sin esperas en medio: lo que cuelgan otros mientras tanto, como las fachadas dibujadas, se queda donde está)
      const recoger = (antes) => { for (const c of [...scene.children]) if (!antes.has(c)) grupo.add(c); };
      const paso = async (pct, fn) => {
        pantalla.progreso('Cargando ' + nombre + '…', pct);
        await new Promise(r => setTimeout(r, 0));
        const antes = new Set(scene.children);
        try { fn(); } catch (err) { console.error('Zona ' + k + ':', err); } finally { recoger(antes); }
      };
      try {
        await paso(10, () => buildWorld(scene, map, null, renderer, { zonas: solo, primera: false, colliders: ctx.colliders, roadNames: ctx.roadNames }));
        await paso(45, () => construirBarriosAlPrincipio({ ...ctx, scene, zonas: solo }, ctx.barrios));
        await paso(55, () => construirBarrios({ ...ctx, scene, zonas: solo }, ctx.barrios));
        pantalla.progreso('Cargando ' + nombre + '…', 70);
        const antes = new Set(scene.children);
        try { await construirBarriosConLocales({ ...ctx, scene, zonas: solo, salida: ctx.barrios }); } catch (err) { console.error('Zona ' + k + ':', err); } finally { recoger(antes); }
        await paso(80, () => tessellateFlat(grupo, touch ? 8 : 6));
        scene.add(grupo);
        // el relieve a los materiales nuevos antes de compilar (si no, hasta el repaso de cada 2 s se pintan sin él y flotan)
        await paso(88, () => { yo.antesDeEnvolver?.(k); wrapScene(grupo); if (touch) freeBigGeometry(grupo); z.entradas = yo.aligerado?.mas?.(grupo) || []; });
        pantalla.progreso('Cargando ' + nombre + '…', 94);
        try { await renderer.compileAsync(grupo, camera, scene); } catch (err) { console.warn('Zona ' + k + ': programas', err); }
      } finally {
        fin1();
        fin2();
        levantadas.set(k, z);
        lejos.delete(k);
        hechas.add(k);
        yendo.delete(k);
        const ms = Math.round(performance.now() - t0);
        window.__zonas = { ...window.__zonas, [k]: ms };
        pantalla.off();
      }
    })();
    yendo.set(k, p);
    return p;
  }

  /** suelta una zona levantada aquí: fuera de la escena y de la memoria (lo que comparte con el resto se queda) */
  function soltarZona(k) {
    const z = levantadas.get(k);
    if (!z || yendo.size) return;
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

  /** en cada fotograma: si el jugador está cerca de una zona que falta, se levanta; si lleva rato lejos de una, se suelta */
  function vigilar(dt, x, z) {
    if (yendo.size || (espera -= dt) > 0) return;
    const paso = 0.5 - espera;
    espera = 0.5;
    for (const k of Object.keys(TODAS)) {
      if (hechas.has(k) || distanciaA(k, x, z) > cercaDe(k)) continue;
      levantar(k);
      return;
    }
    if (!soltar) return;
    for (const k of levantadas.keys()) {
      // (Version 245) las de Arrecife no se sueltan: están todas a menos de LEJOS unas de otras
      if (ARRECIFE[k] || distanciaA(k, x, z) < LEJOS) { lejos.delete(k); continue; }
      const t = (lejos.get(k) || 0) + paso;
      lejos.set(k, t);
      if (t >= LEJOS_S) { soltarZona(k); return; }
    }
  }

  const yo = { aligerado, levantar, vigilar, soltar: soltarZona, ocupado: () => yendo.size > 0 };
  return yo;
}
