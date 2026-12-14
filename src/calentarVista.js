/**
 * Preparar la ciudad entera para la tarjeta gráfica antes de jugar.
 *
 * three.js sube cada textura y cada malla a la tarjeta la primera vez que entra en cámara. Al empezar solo se
 * ha dibujado lo que hay delante del coche: al bajarse (la cámara gira 90° hacia la puerta) o al dar la vuelta,
 * de golpe entra media ciudad nueva y el juego se quedaba helado varios segundos (José Manuel, 29-11-2026:
 * «bajarse del coche y coger otro coche, esto es una odisea»).
 *
 * Aquí, con la pantalla de carga puesta, se pinta una vez hacia los cuatro lados con un ángulo ancho (100°)
 * desde donde empieza el jugador, con el personaje a la vista para que también se prepare él.
 */
const LADOS = 4;
const FOV = 100;
const INCLINACION = -0.15;   // un poco hacia abajo: entran el suelo de cerca y los tejados de lejos

const respiro = () => new Promise(r => setTimeout(r, 0));

/**
 * (Version 234) Los programas de la tarjeta gráfica, todos a la vez.
 *
 * Cada clase de material (asfalto, fachada, cristal, zanja…) necesita su programa en la tarjeta gráfica, y el juego
 * tiene casi 300. three.js los prepara uno a uno la primera vez que se dibuja algo con ellos, y se queda esperando a
 * cada uno: eran 45 de los 65 segundos de «Preparando la ciudad…» (José Manuel, 14-12-2026: «tarda un montón en
 * abrirse»). Aquí se piden todos de golpe, para que el ordenador los prepare a la vez con todos sus núcleos, y se
 * espera a que estén sin dejar la pantalla helada (la barra sigue avanzando).
 *
 * Para pedir exactamente los mismos programas que luego se van a usar, se piden desde dentro del primer fotograma
 * de verdad (`pintar`), con sus luces, su niebla y su lienzo: ese fotograma no dibuja nada (la ciudad se esconde un
 * momento) y solo sirve para encargarlos. Si el navegador no deja preguntar «¿ya están?» sin quedarse esperando
 * (extensión KHR_parallel_shader_compile), se pinta como siempre.
 *
 * @returns {Promise<{ programas: number, nuevos: number, ms: number } | null>}
 */
export async function compilarProgramas({ renderer, scene, pintar, onProgress, tope = 120 }) {
  if (!renderer.extensions.get('KHR_parallel_shader_compile')) { pintar(); return null; }
  const t0 = performance.now(), habia = renderer.info.programs.length;
  const suyo = scene.onBeforeRender;
  let encargados = false;
  scene.onBeforeRender = function (r, s, camara) {
    suyo.apply(this, arguments);
    if (encargados) return;
    encargados = true;
    renderer.compile(scene, camara);
    scene.visible = false;
  };
  try {
    pintar();
  } finally {
    scene.onBeforeRender = suyo;
    scene.visible = true;
  }
  const programas = renderer.info.programs;
  for (;;) {
    let listos = 0;
    for (const p of programas) if (p.isReady()) listos++;
    onProgress?.(listos, programas.length);
    if (listos >= programas.length || performance.now() - t0 > tope * 1000) break;
    await new Promise(r => setTimeout(r, 40));
  }
  return { programas: programas.length, nuevos: programas.length - habia, ms: Math.round(performance.now() - t0) };
}

export async function calentarVista({ camera, render, extras = [], onProgress }) {
  const pos = camera.position.clone(), quat = camera.quaternion.clone();
  const { fov, aspect } = camera;
  const vis = extras.map(o => o.visible);
  extras.forEach(o => { o.visible = true; });
  camera.fov = FOV;
  camera.aspect = 1;
  camera.updateProjectionMatrix();
  try {
    for (let i = 0; i < LADOS; i++) {
      camera.rotation.set(INCLINACION, (i * 2 * Math.PI) / LADOS, 0, 'YXZ');
      camera.updateMatrixWorld();
      render();
      onProgress?.(i + 1, LADOS);
      await respiro();
    }
  } finally {
    extras.forEach((o, i) => { o.visible = vis[i]; });
    camera.position.copy(pos);
    camera.quaternion.copy(quat);
    camera.fov = fov;
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
  }
}
