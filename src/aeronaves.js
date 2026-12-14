import * as THREE from 'three';

/**
 * Aeronaves que se pueden pilotar (13-12-2026): un helicóptero de guerra, un caza y un avión comercial.
 * Son «coches» para el resto del juego (makeCar los devuelve con la misma ficha: group, body, wheels, dims) y
 * car.js los hace volar cuando su ficha lleva FLY ('heli' o 'avion').
 *
 * En el modelo, +z es el morro, x el ancho e y = 0 el suelo. `group.userData.aeronave(dt, vel, enElAire)` gira
 * los rotores y recoge o saca el tren.
 */
export const AERONAVES = {
  heli: {
    name: 'el helicóptero',
    drive: { FLY: 'heli', MAX_SPEED: 65, ENGINE: 10, RADIUS: 1.2, CLIMB: 9, DESC: 9, CEIL: 220, TURN: 1.1, CAM_BACK: 9, CAM_UP: 3, REACH: 6 },
  },
  caza: {
    name: 'el caza',
    drive: { FLY: 'avion', MAX_SPEED: 190, ENGINE: 30, BRAKE: 20, RADIUS: 1.3, CLIMB: 32, DESC: 26, CEIL: 420, TURN: 0.75, TAKEOFF: 55, STALL: 45, CAM_BACK: 13, CAM_UP: 3.5, REACH: 7 },
  },
  avion: {
    name: 'el avión',
    drive: { FLY: 'avion', MAX_SPEED: 120, ENGINE: 9, BRAKE: 14, RADIUS: 2.1, CLIMB: 13, DESC: 11, CEIL: 420, TURN: 0.3, TAKEOFF: 65, STALL: 55, CAM_BACK: 40, CAM_UP: 12, REACH: 14 },
  },
};

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.25, side: THREE.DoubleSide, ...o });
const CRISTAL = () => new THREE.MeshStandardMaterial({ color: 0x1b2a38, roughness: 0.08, metalness: 0.7 });
const GOMA = () => mat(0x15171a, { roughness: 0.9, metalness: 0 });

/** añade una pieza al grupo, con su sombra */
function pieza(g, geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true;
  g.add(m);
  return m;
}
/** elipsoide de semiejes (a, b, c) */
const elip = (a, b, c, seg = 16) => new THREE.SphereGeometry(1, seg, Math.max(8, seg / 2)).scale(a, b, c);
/** cilindro tumbado a lo largo de z: radio delante r1, detrás r0, largo l */
const tubo = (r1, r0, l, seg = 16) => new THREE.CylinderGeometry(r1, r0, l, seg).rotateX(Math.PI / 2);
/** superficie plana y horizontal (ala) con los puntos [x, z] y grosor t hacia abajo */
function ala(pts, t) {
  const s = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, z)));
  return new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }).rotateX(Math.PI / 2);
}
/** superficie vertical a lo largo (deriva) con los puntos [z, y] y grosor t, centrada en x = 0 */
function deriva(pts, t) {
  const s = new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(z, y)));
  return new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false }).rotateY(-Math.PI / 2).translate(t / 2, 0, 0);
}
const espejo = (pts) => pts.map(([x, z]) => [-x, z]);

/** pata del tren con su rueda; devuelve el grupo (se esconde en vuelo) */
function pata(g, x, z, alto, r, material) {
  const p = new THREE.Group();
  pieza(p, new THREE.CylinderGeometry(0.06, 0.06, alto, 6), material, x, r + alto / 2, z);
  pieza(p, new THREE.CylinderGeometry(r, r, 0.22, 12).rotateZ(Math.PI / 2), GOMA(), x, r, z);
  g.add(p);
  return p;
}

function heli(body) {
  const verde = mat(0x4a5230), oscuro = mat(0x2f351f), negro = mat(0x17191b, { roughness: 0.8 });
  const Y = 1.75;
  pieza(body, elip(0.95, 1.05, 3.6), verde, 0, Y, 0.6);                      // fuselaje
  pieza(body, elip(0.62, 0.55, 1.5), CRISTAL(), 0, Y + 0.62, 2.0);           // cabina del artillero (delante)
  pieza(body, elip(0.66, 0.6, 1.4), CRISTAL(), 0, Y + 0.95, 0.5);            // cabina del piloto (detrás y más alta)
  pieza(body, tubo(0.55, 0.3, 6.2, 10), verde, 0, Y + 0.25, -4.6);           // botalón de cola
  pieza(body, deriva([[-8.2, Y - 0.2], [-7.2, Y - 0.1], [-6.9, Y + 2.3], [-7.9, Y + 2.3]], 0.14), oscuro);
  pieza(body, ala([[-1.1, -7.5], [1.1, -7.5], [1.1, -6.9], [-1.1, -6.9]], 0.08), oscuro, 0, Y + 0.5, 0);
  // motores a los lados del rotor, con sus escapes
  for (const s of [-1, 1]) {
    pieza(body, elip(0.42, 0.42, 1.5, 10), oscuro, s * 0.75, Y + 0.95, -1.1);
    pieza(body, tubo(0.2, 0.24, 0.7, 8), negro, s * 0.8, Y + 0.95, -2.6);
    // alas cortas con dos lanzacohetes cada una
    pieza(body, ala(s > 0 ? [[0.8, 0.2], [2.9, -0.1], [2.9, -0.8], [0.8, -1.0]] : espejo([[0.8, 0.2], [2.9, -0.1], [2.9, -0.8], [0.8, -1.0]]), 0.12), verde, 0, Y + 0.05, 0);
    for (const x of [1.6, 2.6]) {
      pieza(body, tubo(0.24, 0.24, 1.9, 10), oscuro, s * x, Y - 0.35, -0.35);
      pieza(body, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 10).rotateX(Math.PI / 2), negro, s * x, Y - 0.35, 0.61);
    }
    // tren fijo
    pata(body, s * 1.15, 1.3, Y - 1.25, 0.3, oscuro);
  }
  pata(body, 0, -6.6, Y - 0.9, 0.22, oscuro);
  // cañón bajo el morro y bola de sensores
  pieza(body, elip(0.3, 0.3, 0.3, 10), negro, 0, Y - 0.2, 4.15);
  pieza(body, tubo(0.05, 0.05, 1.6, 6), negro, 0, Y - 0.95, 3.2);
  pieza(body, new THREE.BoxGeometry(0.4, 0.3, 0.6), negro, 0, Y - 0.85, 2.5);
  // rotor principal (4 palas) y de cola
  const mastil = pieza(body, new THREE.CylinderGeometry(0.14, 0.18, 0.9, 8), negro, 0, Y + 1.75, -0.6);
  const rotor = new THREE.Group();
  rotor.position.set(0, Y + 2.2, -0.6);
  for (let k = 0; k < 4; k++) {
    const pala = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 6.6), negro);
    pala.position.set(Math.sin(k * Math.PI / 2) * 3.3, 0, Math.cos(k * Math.PI / 2) * 3.3);
    pala.rotation.y = k * Math.PI / 2;
    pala.castShadow = true;
    rotor.add(pala);
  }
  body.add(rotor);
  const cola = new THREE.Group();
  cola.position.set(0.22, Y + 1.5, -7.45);
  for (let k = 0; k < 2; k++) {
    const pala = new THREE.Mesh(new THREE.BoxGeometry(0.04, 2.4, 0.2), negro);
    pala.rotation.x = k * Math.PI / 2;
    cola.add(pala);
  }
  body.add(cola);
  void mastil;
  return {
    dims: { length: 12.4, width: 2.0, zf: 4.2, zr: -8.2, wheelR: 0.3, wheelZ: [1.3, -6.6] },
    tick: (dt, vel, aire, gira) => { rotor.rotation.y += dt * 26 * gira; cola.rotation.x += dt * 60 * gira; },
  };
}

function caza(body) {
  const gris = mat(0x8b9299), gris2 = mat(0x6e757c), negro = mat(0x1a1c1f, { roughness: 0.7 });
  const Y = 1.9;
  pieza(body, tubo(0.75, 0.95, 9.5, 14), gris, 0, Y, -1.0);                                   // fuselaje
  pieza(body, new THREE.ConeGeometry(0.75, 5.2, 14).rotateX(Math.PI / 2), gris, 0, Y, 6.35);  // morro
  pieza(body, elip(0.52, 0.55, 2.2), CRISTAL(), 0, Y + 0.55, 3.2);                            // cabina
  pieza(body, new THREE.BoxGeometry(1.1, 0.5, 4.5), gris, 0, Y + 0.55, 0.2);                  // lomo
  const alaD = [[0.7, 2.6], [1.5, 0.9], [5.6, -1.9], [5.6, -3.1], [0.7, -3.6]];              // ala con su raíz adelantada
  const colaD = [[0.7, -5.4], [3.1, -7.0], [3.1, -7.9], [0.7, -7.6]];
  for (const s of [-1, 1]) {
    pieza(body, ala(s > 0 ? alaD : espejo(alaD), 0.14), gris, 0, Y + 0.1, 0);
    pieza(body, ala(s > 0 ? colaD : espejo(colaD), 0.1), gris, 0, Y + 0.05, 0);
    // tomas de aire, toberas y derivas inclinadas hacia fuera
    pieza(body, new THREE.BoxGeometry(0.7, 0.8, 3.2), gris2, s * 1.0, Y - 0.25, 0.9);
    pieza(body, tubo(0.5, 0.42, 1.5, 12), negro, s * 0.55, Y - 0.05, -6.4);
    const d = pieza(body, deriva([[-6.6, 0], [-4.2, 0], [-5.9, 2.7], [-7.0, 2.7]], 0.1), gris2, s * 0.85, Y + 0.45, 0);
    d.rotation.z = -s * 0.32;
    // misil en la punta del ala
    pieza(body, tubo(0.09, 0.09, 2.8, 8), mat(0xe9e9e4), s * 5.7, Y + 0.05, -2.4);
    pieza(body, new THREE.ConeGeometry(0.09, 0.4, 8).rotateX(Math.PI / 2), negro, s * 5.7, Y + 0.05, -0.8);
  }
  const tren = [pata(body, 0, 4.2, Y - 1.35, 0.26, gris2), pata(body, -1.3, -1.4, Y - 1.4, 0.32, gris2), pata(body, 1.3, -1.4, Y - 1.4, 0.32, gris2)];
  // llama del posquemador (solo acelerando en vuelo)
  const fuego = new THREE.MeshBasicMaterial({ color: 0xffa040, transparent: true, opacity: 0.85, toneMapped: false });
  const llamas = [-1, 1].map(s => pieza(body, new THREE.ConeGeometry(0.36, 3.2, 10).rotateX(-Math.PI / 2), fuego, s * 0.55, Y - 0.05, -8.7));
  for (const l of llamas) { l.castShadow = false; l.visible = false; }
  return {
    dims: { length: 16.8, width: 2.4, zf: 8.9, zr: -7.9, wheelR: 0.3, wheelZ: [4.2, -1.4] },
    tick: (dt, vel, aire, gira) => {
      for (const p of tren) p.visible = !aire;
      for (const l of llamas) { l.visible = aire && gira > 0.6; l.scale.z = 0.8 + Math.random() * 0.4; }
    },
  };
}

function avion(body) {
  const blanco = mat(0xf2f3f1, { metalness: 0.1 }), vientre = mat(0xc9ced2), azul = mat(0x12a7a0), naranja = mat(0xf07a1c), gris = mat(0x8d949b);
  const Y = 3.6, R = 2.0;
  pieza(body, tubo(R, R, 26, 20), blanco, 0, Y, 0);                                           // fuselaje
  pieza(body, elip(R, R, 4.4, 20), blanco, 0, Y, 13);                                         // morro
  pieza(body, tubo(R, 0.55, 8, 20), blanco, 0, Y + 0.55, -17).rotation.x = -0.14;             // cono de cola, levantado
  pieza(body, elip(1.3, 0.45, 1.1, 12), CRISTAL(), 0, Y + 0.95, 15.2);                        // parabrisas
  // ventanillas: una banda oscura fina a cada lado, y la franja de color por debajo
  for (const s of [-1, 1]) {
    pieza(body, new THREE.BoxGeometry(0.03, 0.34, 23), CRISTAL(), s * (R - 0.02), Y + 0.55, 0.5);
    pieza(body, new THREE.BoxGeometry(0.03, 0.3, 27), azul, s * (R - 0.05), Y - 0.35, 0);
  }
  pieza(body, new THREE.BoxGeometry(4.6, 1.1, 8), vientre, 0, Y - 1.6, -0.5);                 // carenado del ala
  const alaD = [[1.6, 3.2], [17.0, -5.6], [17.0, -7.0], [6.0, -3.6], [1.6, -3.2]];
  const colaD = [[0.9, -15.6], [6.2, -19.2], [6.2, -20.2], [0.9, -18.6]];
  for (const s of [-1, 1]) {
    pieza(body, ala(s > 0 ? alaD : espejo(alaD), 0.42), blanco, 0, Y - 1.1, 0).rotation.z = s * 0.07;   // con algo de diedro
    pieza(body, ala(s > 0 ? colaD : espejo(colaD), 0.22), blanco, 0, Y + 1.0, 0);
    pieza(body, deriva([[-6.9, 0], [-5.6, 0], [-6.3, 1.7], [-7.0, 1.7]], 0.12), naranja, s * 17.0, Y - 0.05, 0);  // aleta de punta de ala
    // motor colgado bajo el ala
    pieza(body, tubo(1.05, 0.85, 3.6, 16), gris, s * 5.6, Y - 2.2, 0.8);
    pieza(body, tubo(0.95, 0.95, 0.12, 16), mat(0x1a1c1f), s * 5.6, Y - 2.2, 2.62);
    pieza(body, new THREE.BoxGeometry(0.3, 0.9, 2.6), blanco, s * 5.6, Y - 1.45, 0.3);
  }
  pieza(body, deriva([[-20.4, 0], [-13.6, 0], [-18.6, 6.6], [-21.0, 6.6]], 0.3), naranja, 0, Y + 1.5, 0);   // timón de cola
  const tren = [pata(body, 0, 12, Y - R - 0.9, 0.45, gris), pata(body, -2.9, -1.6, Y - R - 0.8, 0.55, gris), pata(body, 2.9, -1.6, Y - R - 0.8, 0.55, gris)];
  return {
    dims: { length: 37.6, width: 4.0, zf: 17.2, zr: -20.4, wheelR: 0.5, wheelZ: [12, -1.6] },
    tick: (dt, vel, aire) => { for (const p of tren) p.visible = !aire; },
  };
}

/** la ficha de una aeronave, como la de makeCar */
export function makeAeronave(type) {
  const group = new THREE.Group(), body = new THREE.Group();
  group.add(body);
  const { dims, tick } = ({ heli, caza, avion })[type](body);
  group.userData.aeronave = tick;
  return { group, body, wheels: [], headlights: [], taillights: [], dims, model: type, brand: false };
}
