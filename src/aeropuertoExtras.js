import * as THREE from 'three';
import { Kit, canvasTex, glowMaterial } from './interiorKit.js';
import { makeAeronave } from './aeronaves.js';

/**
 * (Version 232) Lo que le faltaba al aeropuerto César Manrique-Lanzarote para parecer un aeropuerto:
 *  - la torre de control, junto a las terminales;
 *  - cuatro aviones aparcados de morro en la T1, cada uno con su pasarela y su tren de maletas (son de adorno:
 *    los que se pilotan son los de AERONAVES_APARCADAS);
 *  - los focos de la plataforma y la manga de viento;
 *  - la pintura: guías amarillas de los puestos, las cabeceras de la pista con sus números (03 y 21), las marcas de
 *    toma de contacto y la H del helicóptero.
 *  - (Version 233) de noche: los focos alumbran la plataforma, la pista lleva sus luces de borde y de umbral y la
 *    cabina de la torre se ve encendida.
 * Es un modelo aproximado: la torre y los aviones no están copiados de fotos y no llevan nombre de ninguna compañía.
 */

// la fachada de la T1 que da a la plataforma: origen en su esquina norte, U a lo largo (hacia el sur) y N hacia la pista
const O = [-5604, 1227], U = [-0.4515, 0.8923], N = [0.8923, 0.4515], CARA = 6.8;
const TOPE_SIN_HALO = 0.34;   // lo más que se enciende una luz de color cuando no hay halo que la envuelva
const P = (s, v) => [O[0] + U[0] * s + N[0] * v, O[1] + U[1] * s + N[1] * v];
const RUMBO_PISTA = Math.atan2(U[0], U[1]);        // el morro hacia el suroeste, como la pista
const RUMBO_TERMINAL = Math.atan2(-N[0], -N[1]);   // el morro hacia la terminal
const RY_N = Math.atan2(-N[1], N[0]), RY_U = Math.atan2(-U[1], U[0]);   // cajas con el largo hacia la pista o a lo largo

/** dónde empieza la partida si se elige «Aeropuerto»: en la plataforma, entre las tres aeronaves */
export const AEROPUERTO_SALIDA = { at: P(-232, 126), rumbo: RUMBO_PISTA };

/** las tres aeronaves que se pilotan, aparcadas en la plataforma con sitio por delante para despegar (main.js) */
export const AERONAVES_APARCADAS = [
  { tipo: 'avion', at: P(-200, 146), rumbo: RUMBO_PISTA },
  { tipo: 'caza', at: P(-200, 106), rumbo: RUMBO_PISTA },
  { tipo: 'heli', at: P(-250, 106), rumbo: RUMBO_PISTA },
];

const TORRE = [-5632, 1158];
const PUESTOS = [50, 110, 170, 230];      // a lo largo de la fachada de la T1
const V_AVION = CARA + 22 + 17.2;         // el centro del avión, con el morro a 22 m de la fachada
// cola y franja de cada avión de adorno (colores sin compañía)
const LIBREAS = [[0x1f4fa8, 0x1f4fa8], [0xd22630, 0x23305e], [0xf2c230, 0x2b2d31], [0x2e9b4f, 0x2e9b4f]];
const BLANCO = 0xf1efe9, GRIS = 0xb9bbb7, OSCURO = 0x3a3d41, CRISTAL = 0x1f3a4a, PASARELA = 0xe6e8e5;
// los mástiles de los focos: cinco delante de la T1 y uno junto a las aeronaves que se pilotan
const FOCOS = [20, 80, 140, 200, 260].map(s => P(s, CARA + 13)).concat([P(-225, 84)]);
const ALCANCE = 44, DELANTE = 24;        // radio del charco de luz de cada foco y cuánto cae por delante del mástil

const parecido = (a, b) => Math.abs((a >> 16) - (b >> 16)) < 4 && Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) < 4 && Math.abs((a & 255) - (b & 255)) < 4;

function torre(k) {
  const [x, z] = TORRE;
  k.box(x + 4, -1, z, 16, 6.5, 11, BLANCO);                       // el edificio de abajo
  k.box(x + 4, 5.5, z, 16.4, 0.4, 11.4, GRIS);
  k.box(x + 4, 1.6, z + 5.52, 12, 1.6, 0.1, CRISTAL);
  k.box(x + 4, 1.6, z - 5.52, 12, 1.6, 0.1, CRISTAL);
  k.box(x, -1, z, 6.4, 30.5, 6.4, BLANCO);                        // el fuste
  for (const [dx, dz, w, d] of [[0, 3.22, 1.1, 0.1], [0, -3.22, 1.1, 0.1], [3.22, 0, 0.1, 1.1], [-3.22, 0, 0.1, 1.1]]) {
    k.box(x + dx, 8, z + dz, w, 19, d, CRISTAL);
  }
  k.cyl(x, 29.5, z, 6.4, 4.4, 2.2, BLANCO, { seg: 8 });           // la ménsula
  k.cyl(x, 31.7, z, 6.6, 6.6, 0.25, GRIS, { seg: 8 });            // la pasarela de fuera
  k.cyl(x, 31.9, z, 6.7, 5.6, 3.1, 0x3d5563, { seg: 8, list: k.glow });   // la cabina, de cristal y abierta hacia arriba (de noche, encendida)
  k.cyl(x, 35.0, z, 7.2, 7.2, 0.6, BLANCO, { seg: 8 });           // la cubierta
  k.cyl(x, 35.6, z, 1.6, 2.2, 1.3, GRIS, { seg: 8 });
  k.cyl(x, 36.9, z, 0.07, 0.1, 6.5, OSCURO, { seg: 6 });
  k.ball(x, 43.4, z, 0.34, 0xd22630, { list: k.glow });
  k.block(x + 2.8, z, 18.5, 11.2, 0);
}

function avionAparcado(k, s, i) {
  const [x, z] = P(s, V_AVION);
  const { group } = makeAeronave('avion');
  group.position.set(x, 0, z);
  group.rotation.y = RUMBO_TERMINAL;
  group.updateMatrixWorld(true);
  const [cola, franja] = LIBREAS[i % LIBREAS.length];
  group.traverse((m) => {
    if (!m.isMesh) return;
    let hex = m.material.color.getHex();
    if (parecido(hex, 0xf07a1c)) hex = cola; else if (parecido(hex, 0x12a7a0)) hex = franja;
    k.add(m.geometry.clone().applyMatrix4(m.matrixWorld), hex);
    m.geometry.dispose();
    m.material.dispose();
  });
  k.block(x, z, 4.2, 36, RUMBO_TERMINAL);
}

/** la pasarela: de la fachada a la puerta de delante del avión (queda al lado sur del morro) */
function pasarela(k, s) {
  const lado = s + 3.75, v0 = CARA - 0.5, v1 = V_AVION - 9.6, largo = v1 - v0;
  const [x, z] = P(lado, (v0 + v1) / 2);
  k.box(x, 3.4, z, largo, 2.7, 3.3, PASARELA, { ry: RY_N });
  k.box(x, 4.5, z, largo - 1.5, 0.8, 3.38, CRISTAL, { ry: RY_N });
  k.box(x, 6.1, z, largo + 0.3, 0.14, 3.6, GRIS, { ry: RY_N });
  const [rx, rz] = P(lado, CARA + 4);
  k.cyl(rx, 3.2, rz, 2.7, 2.7, 3.2, PASARELA, { seg: 12 });       // la rotonda, junto a la terminal
  k.cyl(rx, -1, rz, 0.4, 0.4, 4.4, GRIS, { seg: 8 });
  const [bx, bz] = P(lado, v1 - 4);                                // el carro de ruedas, junto al avión
  k.box(bx, -0.3, bz, 1.6, 0.9, 3.4, OSCURO, { ry: RY_N });
  k.box(bx, 0.6, bz, 0.7, 2.9, 0.7, GRIS, { ry: RY_N });
  k.block(bx, bz, 3.4, 1.6, RY_U);
}

/** el tren de maletas, al otro lado del morro */
function carritos(k, s, i) {
  const MALETAS = [0x2456a5, 0xd8271c, 0x1b1d20, 0x2e7d46, 0x7b3fa0, 0xe8702a];
  for (let j = 0; j < 4; j++) {
    const [x, z] = P(s - 9.5, V_AVION - 14 + j * 3.3);
    if (j === 0) {
      k.box(x, 0.25, z, 2.4, 0.9, 1.3, 0xe8b422, { ry: RY_N });
      k.box(x, 1.15, z, 1.0, 0.7, 1.2, OSCURO, { ry: RY_N });
      continue;
    }
    k.box(x, 0.35, z, 2.6, 0.18, 1.4, GRIS, { ry: RY_N });
    k.box(x, 0.53, z, 2.2, 0.55 + ((i + j) % 3) * 0.2, 1.1, MALETAS[(i * 3 + j) % MALETAS.length], { ry: RY_N });
  }
}

function focos(k) {
  for (const [x, z] of FOCOS) {
    k.cyl(x, -1, z, 0.2, 0.42, 26, GRIS, { seg: 8 });
    k.box(x, 24.6, z, 4.2, 0.8, 0.7, OSCURO, { ry: RY_U });
    const [lx, lz] = [x + N[0] * 0.4, z + N[1] * 0.4];
    k.box(lx, 24.7, lz, 3.8, 0.6, 0.1, 0xfff4e2, { ry: RY_U, list: k.glow });
  }
}

/** el charco de luz de cada foco en el suelo (se suma por la noche, como el de las farolas) */
function charcos() {
  const tex = canvasTex(128, 128, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.5, 'rgba(255,255,255,0.5)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, w, h);
  });
  const mat = new THREE.MeshBasicMaterial({ color: 0xffe9c2, map: tex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending,
    polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  const grupo = new THREE.Group();
  grupo.name = 'aeropuertoCharcos';
  grupo.visible = false;
  for (const [x, z] of FOCOS) {
    const g = new THREE.PlaneGeometry(2 * ALCANCE, 2 * ALCANCE).rotateX(-Math.PI / 2).translate(x + N[0] * DELANTE, 0.16, z + N[1] * DELANTE);
    grupo.add(new THREE.Mesh(g, mat));
  }
  return { grupo, mat };
}

/** las dos cabeceras de la pista: dónde empieza cada una y hacia dónde corre */
function cabeceras(map) {
  const pistas = map.oeste.aeropuerto.pistas || [];
  if (!pistas.length) return [];
  const p0 = pistas[0].p, norte = p0[0], sur = pistas.reduce((m, r) => [r.p[0], r.p[r.p.length - 1]].reduce((a, q) => (q[1] > a[1] ? q : a), m), p0[p0.length - 1]);
  return [{ en: norte, hacia: U, texto: '21' }, { en: sur, hacia: [-U[0], -U[1]], texto: '03' }];
}

/** las luces de la pista: blancas por los dos bordes (ámbar en el último tramo) y verdes en cada umbral */
function lucesPista(k, map) {
  const [n, s] = cabeceras(map);
  if (!n || !s) return;
  const dx = s.en[0] - n.en[0], dz = s.en[1] - n.en[1], L = Math.hypot(dx, dz), d = [dx / L, dz / L], q = [-d[1], d[0]];
  const pt = (a, t) => [n.en[0] + d[0] * a + q[0] * t, n.en[1] + d[1] * a + q[1] * t];
  const medio = (map.oeste.aeropuerto.pistas[0].w || 45) / 2 + 1.2;
  for (let a = 0; a <= L; a += 60) {
    for (const lado of [-1, 1]) {
      const [x, z] = pt(a, lado * medio);
      k.box(x, 0.05, z, 0.9, 0.3, 0.9, a < 600 || a > L - 600 ? 0xe88a10 : 0xfff6e0, { list: k.glow });
    }
  }
  for (const a of [-2, L + 2]) {
    for (let t = -medio + 1.5; t <= medio - 1.4; t += 3.2) {
      const [x, z] = pt(a, t);
      k.box(x, 0.05, z, 0.8, 0.3, 0.8, 0x00c23a, { list: k.glow });
    }
  }
}

/** la manga de viento, junto a la cabecera de Playa Honda */
function manga(k) {
  const [x, z] = [-4853.5, 980.8];
  k.cyl(x, -0.5, z, 0.07, 0.1, 7.5, 0xf1efe9, { seg: 6 });
  k.cyl(x, 6.9, z, 0.16, 0.55, 3.4, 0xf07a1c, { seg: 8, rx: Math.PI / 2, ry: RUMBO_PISTA });
}

/** un rectángulo pintado en el suelo, de a a b y w de ancho (el juego lo trocea después para que siga el relieve) */
function cinta(pos, a, b, w, y) {
  const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, hx = -dz / l * w / 2, hz = dx / l * w / 2;
  pos.push(a[0] + hx, y, a[1] + hz, b[0] + hx, y, b[1] + hz, a[0] - hx, y, a[1] - hz,
    a[0] - hx, y, a[1] - hz, b[0] + hx, y, b[1] + hz, b[0] - hx, y, b[1] - hz);
}

function malla(pos, color, nombre) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  // las normales, siempre hacia arriba (según el orden de los puntos, alguna cinta saldría del revés)
  const nor = g.getAttribute('normal');
  for (let i = 0; i < nor.count; i++) nor.setXYZ(i, 0, 1, 0);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }));
  m.name = nombre;
  m.receiveShadow = true;
  return m;
}

/** un letrero pintado en el suelo (número de pista, H), con lo de arriba del dibujo hacia `hacia` */
function pintado(texto, [x, z], hacia, ancho, largo, nombre) {
  const tex = canvasTex(256, 256, (c, w, h) => {
    c.clearRect(0, 0, w, h);
    c.fillStyle = '#eceae2'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `bold ${texto.length > 1 ? 210 : 230}px Arial, sans-serif`;
    c.fillText(texto, w / 2, h / 2 + 12, w - 10);
    if (texto === 'H') { c.strokeStyle = '#eceae2'; c.lineWidth = 12; c.beginPath(); c.arc(w / 2, h / 2, 118, 0, Math.PI * 2); c.stroke(); }
  });
  const g = new THREE.PlaneGeometry(ancho, largo).rotateX(-Math.PI / 2).rotateY(Math.atan2(-hacia[0], -hacia[1])).translate(x, 0.13, z);
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.4, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }));
  m.name = nombre;
  return m;
}

function pintura(map) {
  const grupo = new THREE.Group();
  grupo.name = 'aeropuertoPintura';
  const amarilla = [], blanca = [];
  // los puestos de la T1: la guía de entrada, la barra de parada y la calle que las une
  for (const s of PUESTOS) {
    cinta(amarilla, P(s, 122), P(s, CARA + 20), 0.35, 0.12);
    cinta(amarilla, P(s - 3.5, CARA + 21), P(s + 3.5, CARA + 21), 0.45, 0.12);
  }
  cinta(amarilla, P(PUESTOS[0] - 25, 122), P(PUESTOS[PUESTOS.length - 1] + 25, 122), 0.35, 0.12);
  // las dos cabeceras de la pista: teclas de piano, número y marcas de toma de contacto
  const extremos = cabeceras(map);
  for (const e of extremos) {
    const d = e.hacia, q = [-d[1], d[0]];
    const pt = (a, t) => [e.en[0] + d[0] * a + q[0] * t, e.en[1] + d[1] * a + q[1] * t];
    for (let i = 0; i < 6; i++) for (const lado of [-1, 1]) cinta(blanca, pt(6, lado * (3 + i * 3.3)), pt(36, lado * (3 + i * 3.3)), 1.8, 0.12);
    for (const lado of [-1, 1]) cinta(blanca, pt(300, lado * 9), pt(345, lado * 9), 6, 0.12);
    for (const a of [150, 450]) for (const lado of [-1, 1]) for (const t of [7, 10.6]) cinta(blanca, pt(a, lado * t), pt(a + 22, lado * t), 1.8, 0.12);
    grupo.add(pintado(e.texto, pt(52, 0), d, 16, 14, 'pistaNumero' + e.texto));
  }
  const heli = AERONAVES_APARCADAS.find(a => a.tipo === 'heli');
  if (heli) grupo.add(pintado('H', heli.at, U, 22, 22, 'helipuerto'));
  if (amarilla.length) grupo.add(malla(amarilla, 0xd9b530, 'aeropuertoGuias'));
  if (blanca.length) grupo.add(malla(blanca, 0xe9e7df, 'aeropuertoCabeceras'));
  return grupo;
}

export function buildAeropuertoExtras(scene, map, colliders) {
  if (!map.oeste?.aeropuerto) return null;
  const k = new Kit();
  torre(k);
  PUESTOS.forEach((s, i) => { avionAparcado(k, s, i); pasarela(k, s); carritos(k, s, i); });
  focos(k);
  manga(k);
  lucesPista(k, map);
  // lo que brilla (focos, luces de pista, cabina y baliza de la torre) lleva su material: de día casi apagado, de noche encendido
  const luz = glowMaterial(0.25);
  // (Version 236) sin halo (calidad baja: el móvil) una luz de color muy encendida se va a blanco: ahí a lo que tiene color se le
  // pone tope, y el verde de la cabecera sigue verde. Con halo no cambia nada, y a lo blanco tampoco.
  const tope = { value: 0 };
  luz.onBeforeCompile = (sh) => {
    sh.uniforms.uTopeColor = tope;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uTopeColor;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        totalEmissiveRadiance *= vColor.rgb;
        float picoLuz = max(totalEmissiveRadiance.r, max(totalEmissiveRadiance.g, totalEmissiveRadiance.b));
        if (uTopeColor > 0.0 && picoLuz > uTopeColor) {
          float mayor = max(vColor.r, max(vColor.g, vColor.b)), menor = min(vColor.r, min(vColor.g, vColor.b));
          totalEmissiveRadiance *= mix(1.0, uTopeColor / picoLuz, smoothstep(0.5, 0.85, (mayor - menor) / max(mayor, 1e-4)));
        }`);
  };
  luz.customProgramCacheKey = () => 'aeropuerto-glow';
  const { group, segs } = k.build('aeropuertoExtras', { glow: luz });
  group.add(pintura(map));
  const { grupo: suelo, mat: charcoMat } = charcos();
  group.add(suelo);
  // sin tocar main.js: la noche se lee cada vez que se pintan las luces (están repartidas por todo el aeropuerto)
  const luces = group.children.find(m => m.material === luz);
  if (luces) {
    luces.onBeforeRender = (renderer) => {
      tope.value = renderer.getRenderTarget() ? 0 : TOPE_SIN_HALO;
      const e = THREE.MathUtils.smoothstep(window.__game?.dayNight?.night || 0, 0.04, 0.3);
      luz.emissiveIntensity = 0.25 + e * 2.1;
      charcoMat.opacity = e * 0.5;
      suelo.visible = e > 0.01;
    };
  }
  scene.add(group);
  if (colliders) for (const sg of segs) colliders.addSegment(...sg);
  return { group };
}
