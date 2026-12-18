import * as THREE from 'three';
import { ZONAS, CERCA, distanciaA } from './zonas.js';
import { buildWorld } from './world.js';
import { construirBarriosAlPrincipio, construirBarrios, construirBarriosConLocales } from './barrios/index.js';
import { tessellateFlat, wrapScene } from './terrain.js';
import { freeBigGeometry } from './memoria.js';

/**
 * (Carga por zonas, zonas.js) Levanta, ya jugando, las zonas que no se levantaron al abrir: cuando el jugador se acerca
 * a una (a CERCA metros de su caja), o cuando se elige empezar en ella.
 * Mientras se levanta, el juego se para con la pantalla de carga («Cargando Puerto del Carmen…») y luego sigue igual:
 * la misión, la policía, el vehículo y la hora no cambian.
 * Lo levantado va en un grupo propio (`zona-<nombre>`), con sus calles, edificios y su barrio, troceado en losetas
 * como lo de al abrir (aligerar.js) y con sus programas de la tarjeta gráfica ya preparados.
 */
export function crearLevantador({ scene, camera, renderer, map, hechas, ctx, aligerado, touch, pantalla }) {
  const yendo = new Map();
  let espera = 1;

  async function levantar(k) {
    if (!k || hechas.has(k)) return;
    if (yendo.has(k)) return yendo.get(k);
    const p = (async () => {
      const t0 = performance.now();
      const nombre = ZONAS[k]?.nombre || k;
      pantalla.on('Cargando ' + nombre + '…');
      const solo = new Set([k]);
      const grupo = new THREE.Group();
      grupo.name = 'zona-' + k;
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
        await paso(88, () => { wrapScene(grupo); if (touch) freeBigGeometry(grupo); yo.aligerado?.mas?.(grupo); });
        pantalla.progreso('Cargando ' + nombre + '…', 94);
        try { await renderer.compileAsync(grupo, camera, scene); } catch (err) { console.warn('Zona ' + k + ': programas', err); }
      } finally {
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

  /** en cada fotograma: si el jugador está cerca de una zona que falta, se levanta */
  function vigilar(dt, x, z) {
    if (yendo.size || (espera -= dt) > 0) return;
    espera = 0.5;
    for (const k of Object.keys(ZONAS)) {
      if (hechas.has(k) || distanciaA(k, x, z) > CERCA) continue;
      levantar(k);
      return;
    }
  }

  const yo = { aligerado, levantar, vigilar, ocupado: () => yendo.size > 0 };
  return yo;
}
