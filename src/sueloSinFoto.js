import * as THREE from 'three';

/**
 * (Version 192) El suelo, sin aspecto de foto de satélite. José Manuel: «termina todos los parques y los solares, que no
 * se vea como una imagen de satélite».
 *
 * El suelo de toda la ciudad es la foto aérea (public/ortho, unos 0,7 m por punto; 1,4 en el móvil) y la del norte
 * (norteFoto.js, 1 m). Entre las casas, en los solares y en los parques que no están dibujados se veían los tejados,
 * los coches y las sombras de la foto, borrosos. Aquí, en la tarjeta gráfica:
 *  - la foto se mira muy desenfocada (a unos 25 m) y llevada hacia el color de la tierra: solo da el tono de cada
 *    zona (campo de lava, jable, tierra, lo verde), sin tejados, coches ni sombras;
 *  - encima va grano de suelo por metros del mundo (piedrecillas y manchas, a tres escalas) y, donde la foto es verde,
 *    matojo más oscuro. De cerca parece tierra; desde arriba sigue encajando con la foto.
 * No se toca el suelo de las zonas hechas a mano con foto fina (Reducto, Fred Olsen, trasera del Hospital): llevan
 * pintadas de verdad (plazas de aparcamiento, el carril bici).
 *
 * `suelosSinFoto(scene, { touch })`: se llama una vez al construir (antes de `wrapScene`, que le añade el relieve).
 */

const DE_MANO = new Set(['sueloReducto', 'sueloFredOlsen', 'sueloHospitalTrasera']);
const DESENFOQUE = 25;  // metros: de la foto solo queda el color de cada zona (campo de lava, jable, tierra, lo verde)

/** grano de suelo en gris (media 0,5), que se repite sin costuras */
function texturaGrano() {
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, S, S);
  let s = 4711;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const punto = (x, y, w, col) => {
    g.fillStyle = col;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) g.fillRect(x + dx, y + dy, w, w);
  };
  const mancha = (x, y, rad, col) => {
    g.fillStyle = col;
    for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { g.beginPath(); g.arc(x + dx, y + dy, rad, 0, Math.PI * 2); g.fill(); }
  };
  for (let i = 0; i < 40; i++) mancha(r() * S, r() * S, 10 + r() * 40, r() < 0.5 ? 'rgba(0,0,0,0.07)' : 'rgba(255,255,255,0.07)');
  for (let i = 0; i < 7000; i++) {
    const v = r();
    punto(r() * S, r() * S, 0.8 + r() * 2.6, v < 0.4 ? `rgba(30,30,30,${0.25 + r() * 0.3})` : v < 0.8 ? `rgba(220,220,220,${0.2 + r() * 0.25})` : `rgba(90,90,90,0.4)`);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 4;
  return t;
}

/** el sombreador: foto desenfocada (el color) por grano de suelo (el detalle) */
function cambiar(material, grano, sesgo, touch) {
  // va encadenado al gancho que ya tenga (el relieve de terrain.js y lo que se le haya sumado): el propio del material
  // o, si no tiene, el del prototipo en el momento de compilar
  const tiene = (k) => Object.prototype.hasOwnProperty.call(material, k);
  const antes = tiene('onBeforeCompile') ? material.onBeforeCompile : null;
  const claveAntes = tiene('customProgramCacheKey') ? material.customProgramCacheKey : null;
  // sin gancho propio, el del prototipo ya trae el relieve: que wrapScene no lo vuelva a meter
  if (!antes) material.userData.__terrain = true;
  material.onBeforeCompile = function (shader, renderer) {
    (antes || Object.getPrototypeOf(this).onBeforeCompile).call(this, shader, renderer);
    shader.uniforms.granoSuelo = { value: grano };
    shader.uniforms.sesgoFoto = { value: sesgo };
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vSueloXZ;')
      .replace('#include <fog_vertex>', '#include <fog_vertex>\nvSueloXZ = ( modelMatrix * vec4( transformed, 1.0 ) ).xz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vSueloXZ;\nuniform sampler2D granoSuelo;\nuniform float sesgoFoto;')
      .replace('#include <map_fragment>', `
#ifdef USE_MAP
  vec3 foto = texture2D( map, vMapUv, sesgoFoto ).rgb;
  float lum = dot( foto, vec3( 0.299, 0.587, 0.114 ) );
  float verde = smoothstep( 0.004, 0.03, foto.g - max( foto.r, foto.b ) );
  float g1 = texture2D( granoSuelo, vSueloXZ * 0.45 ).r;
  float g2 = texture2D( granoSuelo, vSueloXZ * 0.105 + 0.37 ).r;
  ${touch ? 'float g3 = 0.5;' : 'float g3 = texture2D( granoSuelo, vSueloXZ * 0.027 + 0.71 ).r;'}
  float det = 1.0 + ( g1 - 0.5 ) * 0.75 + ( g2 - 0.5 ) * 0.5 + ( g3 - 0.5 ) * 0.35;
  // un poco hacia el color de la tierra (los tejados blancos de la foto quedan como hormigón, no como manchas)
  vec3 base = mix( foto, vec3( clamp( lum, 0.05, 0.32 ) ) * vec3( 1.12, 0.96, 0.78 ), 0.45 );
  vec3 col = base * det;
  col = mix( col, vec3( 0.11, 0.17, 0.06 ) * ( 0.6 + det * 0.55 ), verde * 0.55 );
  diffuseColor.rgb *= col;
#endif
`);
  };
  material.customProgramCacheKey = function () {
    return (claveAntes || Object.getPrototypeOf(this).customProgramCacheKey).call(this) + '|sueloSinFoto' + (touch ? 'm' : '') + sesgo.toFixed(1);
  };
  material.needsUpdate = true;
}

export function suelosSinFoto(scene, { touch = false } = {}) {
  const grano = texturaGrano();
  const hechos = new Set();
  let n = 0;
  const visitar = (o, fuera) => {
    if (fuera || DE_MANO.has(o.name)) return;
    if (o.isMesh && !o.isInstancedMesh) {
      const m = o.material;
      if (m && !Array.isArray(m) && !hechos.has(m) && m.map && !m.map.isCanvasTexture && !(m.map.image instanceof HTMLCanvasElement)
        && m.userData?.terrain === 'ground') {
        // metros por punto de la foto: la general, 0,7 (1,4 en el móvil); la del norte, 1 (2)
        // (Version 209) y la del oeste (Puerto del Carmen) trae apuntada la suya en su grupo
        const mpp = o.parent?.userData?.mpp || (o.parent?.name === 'sueloNorte' ? (touch ? 2 : 1) : (touch ? 1.43 : 0.71));
        cambiar(m, grano, Math.max(0, Math.log2(DESENFOQUE / mpp)), touch);
        hechos.add(m);
        n++;
      }
    }
    for (const h of o.children) visitar(h, false);
  };
  visitar(scene, false);
  return n;
}
