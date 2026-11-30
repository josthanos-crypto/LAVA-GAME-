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
