import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex } from './interiorKit.js';
import { setTerrainMode } from './terrain.js';

/**
 * (Version 216) EL MUELLE DE LAS CALETAS: lo que hay de obra en la bahía del Telamón, entre el puerto de Los Mármoles
 * y los depósitos de DISA. Pedido por José Manuel el 03/12/2026: «el muelle que hay allí, las caletas. Justo donde
 * está Excavaciones Tiagua, de frente que está la rotonda, pues sigues para allá».
 *
 * De dónde sale cada cosa:
 *  - No hay ningún muelle con ese nombre en OpenStreetMap ni en las búsquedas. Lo que hay, calcado de la foto aérea
 *    PNOA del IGN (CC BY 4.0, pedida al WMS a 12 cm por punto), es una EXPLANADA ganada al mar (la que queda a la
 *    derecha de la carretera nada más pasar la rotonda de Grupo Tiagua), cerrada por un murete de hormigón claro y con
 *    escollera de piedra negra por fuera, y en su esquina del sur una RAMPA DE VARADA de hormigón que se mete en el
 *    agua (OpenStreetMap la trae como «leisure = slipway», way 100856167).
 *  - La rampa: 18,8 m de ancho; en la foto aérea se ve seca unos 50 m y sigue bajo el agua hasta unos 84 m, con sus
 *    carriles a lo largo. En el juego la orilla (la de OpenStreetMap) la corta antes: la parte seca mide unos 20 m.
 *  - En la foto del 8 de febrero de 2026 de Wikimedia Commons («Temple Hall, Punta Grande... 02») se ve la rampa en
 *    primer plano: una losa baja y lisa, verdosa de algas, con piedra oscura al pie.
 *  - En las fotos no se ven norays ni barquillas varadas en la rampa: no se ponen.
 *
 * La rampa y la losa de la punta siguen el suelo del juego, así que se pisan y se baja con el coche hasta el agua
 * (donde ya es mar, se nada). El murete choca. La parte hundida de la rampa es una mancha oscura sobre el agua.
 */

// la rampa: esquina de arriba al oeste, dirección mar adentro (sureste) y dirección a lo ancho (nordeste)
const A = [2492.2, -1464];
const D = [0.559, 0.829];
const N = [0.829, -0.559];
const ANCHO = 18.8;
const SESGO = 5.4;          // la esquina de arriba del este está 5,4 m más mar adentro (el borde de arriba va torcido)
const SECA = 36;            // hasta dónde se hace la losa (pasada la orilla del juego queda bajo el agua)
const HUNDIDA = [12, 84];   // de dónde a dónde va la mancha de la rampa bajo el agua
// la losa de la punta de la explanada (hormigón gris), en el sentido de las agujas del reloj
const LOSA = [[2468.8, -1460.4], [2485, -1459.2], [2486.8, -1451.4], [2471.8, -1441.8], [2464, -1452]];
// el murete, por tramos: oeste y punta; cara del sureste; cara del este y vuelta al norte
const MURETE = [
  [[2434, -1494], [2471.8, -1441.8], [2486.8, -1451.4]],
  [[2492.5, -1468.3], [2539.6, -1500], [2610.4, -1545]],
  [[2610.4, -1545], [2600.5, -1566], [2572, -1615.5], [2563, -1624.5]],
];
const DENTRO = [2530, -1545];   // un punto de la explanada: la escollera va al otro lado del murete
const MURO_H = 0.95, MURO_E = 0.4;

const rampa = (u, v) => [A[0] + D[0] * u + N[0] * v, A[1] + D[1] * u + N[1] * v];

function azar(semilla) {
  let s = semilla;
  return () => ((s = (s * 16807) % 2147483647) / 2147483647);
}

function enPoligono(p, x, z) {
  let dentro = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, zi] = p[i], [xj, zj] = p[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) dentro = !dentro;
  }
  return dentro;
}

/**
 * (Version 247) enPoligono para un polígono enorme (el mar) y muchas preguntas: los lados, repartidos en bandas de z.
 * Mismo resultado: solo cuenta un lado que cruza la z del punto, y esos están todos en su banda
 */
function enPoligonoRapido(p, paso = 10) {
  const bandas = new Map();
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const b0 = Math.floor(Math.min(p[i][1], p[j][1]) / paso), b1 = Math.floor(Math.max(p[i][1], p[j][1]) / paso);
    for (let b = b0; b <= b1; b++) {
      if (!bandas.has(b)) bandas.set(b, []);
      bandas.get(b).push(i, j);
    }
  }
  return (x, z) => {
    const l = bandas.get(Math.floor(z / paso));
    let dentro = false;
    if (l) for (let k = 0; k < l.length; k += 2) {
      const [xi, zi] = p[l[k]], [xj, zj] = p[l[k + 1]];
      if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) dentro = !dentro;
    }
    return dentro;
  };
}

/** hormigón de la rampa: gris, con los carriles a lo largo y verde de algas hacia el agua (u = a lo largo) */
function pintaRampa(g, w, h) {
  const r = azar(11);
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#a39d92');
  grad.addColorStop(0.35, '#8b877c');
  grad.addColorStop(0.6, '#5d6352');
  grad.addColorStop(1, '#2f3a30');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = r() < 0.5 ? 'rgba(40,38,34,.10)' : 'rgba(220,214,200,.08)';
    g.fillRect(r() * w, r() * h, 2 + r() * 10, 6 + r() * 40);
  }
  // juntas de las losas, a lo ancho
  g.fillStyle = 'rgba(30,28,26,.35)';
  for (let y = 0; y < h; y += h / 9) g.fillRect(0, y, w, 2);
  // los carriles: diez a lo largo, oscuros, con su sombra
  for (let i = 0; i < 10; i++) {
    const x = (i + 0.5) * w / 10;
    g.fillStyle = 'rgba(38,30,24,.85)';
    g.fillRect(x - 3, 0, 6, h);
    g.fillStyle = 'rgba(20,18,16,.25)';
    g.fillRect(x + 3, 0, 5, h);
  }
}

/** la rampa bajo el agua: oscura, con los carriles, y se va perdiendo mar adentro */
function pintaHundida(g, w, h) {
  g.clearRect(0, 0, w, h);
  const grad = g.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, 'rgba(22,34,30,.62)');
  grad.addColorStop(0.5, 'rgba(18,30,34,.42)');
  grad.addColorStop(1, 'rgba(14,26,36,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = 'source-atop';
  for (let i = 0; i < 10; i++) {
    g.fillStyle = 'rgba(8,10,10,.5)';
    g.fillRect((i + 0.5) * w / 10 - 3, 0, 6, h);
  }
  g.globalCompositeOperation = 'source-over';
}

/** una malla en rejilla sobre la rampa, de u0 a u1 (con el borde de arriba torcido si u0 es 0) */
function rejillaRampa(u0, u1, y, nu, nv) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nv; j++) {
    const v = (j / nv) * ANCHO, ini = u0 + (u0 === 0 ? SESGO * (j / nv) : 0);
    for (let i = 0; i <= nu; i++) {
      const u = ini + (u1 - ini) * (i / nu), [x, z] = rampa(u, v);
      pos.push(x, y, z);
      uv.push(j / nv, 1 - (u - u0) / (u1 - u0));
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** parte los triángulos hasta que ningún lado pase de `max` metros (lo plano solo sigue el relieve por sus vértices) */
function fina(g, max) {
  let p = Array.from(g.toNonIndexed().getAttribute('position').array);
  for (let vuelta = 0; vuelta < 6; vuelta++) {
    const q = [];
    let partido = false;
    for (let i = 0; i < p.length; i += 9) {
      const t = [p.slice(i, i + 3), p.slice(i + 3, i + 6), p.slice(i + 6, i + 9)];
      const l = [0, 1, 2].map(k => Math.hypot(t[k][0] - t[(k + 1) % 3][0], t[k][2] - t[(k + 1) % 3][2]));
      const k = l.indexOf(Math.max(...l));
      if (l[k] <= max) { q.push(...t[0], ...t[1], ...t[2]); continue; }
      const a = t[k], b = t[(k + 1) % 3], c = t[(k + 2) % 3], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
      q.push(...a, ...m, ...c, ...m, ...b, ...c);
      partido = true;
    }
    p = q;
    if (!partido) break;
  }
  const s = new THREE.BufferGeometry();
  s.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  s.computeVertexNormals();
  return s;
}

/** el murete: cajas de 2 m como mucho, para que siga el suelo */
function murete(tramos) {
  const piezas = [];
  for (const t of tramos) {
    for (let i = 0; i + 1 < t.length; i++) {
      const [ax, az] = t[i], [bx, bz] = t[i + 1], L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 2));
      for (let k = 0; k < n; k++) {
        const g = new THREE.BoxGeometry(MURO_E, MURO_H + 0.5, L / n + 0.02);
        g.rotateY(Math.atan2(bx - ax, bz - az));
        g.translate(ax + (bx - ax) * (k + 0.5) / n, (MURO_H - 0.5) / 2, az + (bz - az) * (k + 0.5) / n);
        piezas.push(g.toNonIndexed());
      }
    }
  }
  return mergeGeometries(piezas, false);
}

/** la escollera: piedras negras por fuera del murete, hasta un poco dentro del agua */
function escollera(tramos, enMar) {
  const r = azar(2161), piezas = [], colores = [];
  const enRampa = (x, z) => {
    const dx = x - A[0], dz = z - A[1], u = dx * D[0] + dz * D[1], v = dx * N[0] + dz * N[1];
    return v > -0.8 && v < ANCHO + 0.8 && u > SESGO * Math.max(0, Math.min(1, v / ANCHO)) - 0.5 && u < 90;
  };
  const enLosa = (x, z) => enPoligono(LOSA, x, z);
  for (const t of tramos) {
    for (let i = 0; i + 1 < t.length; i++) {
      const [ax, az] = t[i], [bx, bz] = t[i + 1], L = Math.hypot(bx - ax, bz - az);
      let nx = (bz - az) / L, nz = -(bx - ax) / L;
      // hacia fuera: al lado contrario de la explanada
      if ((DENTRO[0] - ax) * nx + (DENTRO[1] - az) * nz > 0) { nx = -nx; nz = -nz; }
      for (let s = 0; s < L; s += 1.15) {
        for (let fuera = 0.75; fuera < 7.6; fuera += 1.15) {
          const x = ax + (bx - ax) * (s / L) + nx * (fuera + r() * 0.8) + (r() - 0.5) * 0.9;
          const z = az + (bz - az) * (s / L) + nz * (fuera + r() * 0.8) + (r() - 0.5) * 0.9;
          const tam = 0.42 + r() * 0.5;
          // dentro del agua solo las primeras (a más de 2,5 m de la orilla ya no asoman)
          if (enMar(x, z) && enMar(x - nx * 2.5, z - nz * 2.5)) { r(); r(); r(); continue; }
          if (enRampa(x, z) || enLosa(x, z)) { r(); r(); r(); continue; }
          const g = new THREE.IcosahedronGeometry(tam, 0);
          g.scale(1 + r() * 0.5, 0.6 + r() * 0.35, 1 + r() * 0.4);
          g.rotateY(r() * 6.28);
          g.translate(x, tam * 0.22, z);
          const q = g.index ? g.toNonIndexed() : g;
          q.deleteAttribute('uv');
          q.computeVertexNormals();
          const tono = 0.045 + r() * 0.05, n = q.getAttribute('position').count;
          for (let k = 0; k < n; k++) colores.push(tono, tono * 0.97, tono * 0.94);
          piezas.push(q);
        }
      }
    }
  }
  if (!piezas.length) return null;
  const g = mergeGeometries(piezas, false);
  g.setAttribute('color', new THREE.Float32BufferAttribute(colores, 3));
  return g;
}

export function buildMuelleCaletas(scene, map, colliders) {
  if (!map.este) return null;
  const mar = map.sea;
  const fuera = mar?.outer ? enPoligonoRapido(mar.outer) : null, islas = (mar?.holes || []).map((h) => enPoligonoRapido(h));
  const enMar = (x, z) => !!fuera && fuera(x, z) && !islas.some((h) => h(x, z));
  const grupo = new THREE.Group();
  grupo.name = 'muelleCaletas';

  // la rampa: una losa de hormigón pegada al suelo (lo sigue vértice a vértice: se pisa)
  const tex = canvasTex(512, 1024, pintaRampa);
  const losaRampa = new THREE.Mesh(rejillaRampa(0, SECA, 0.07, 26, 12),
    new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  losaRampa.receiveShadow = true;
  grupo.add(losaRampa);

  // la losa de la punta
  const forma = new THREE.Shape(LOSA.map(([x, z]) => new THREE.Vector2(x, -z)));
  const gl = new THREE.ShapeGeometry(forma);
  gl.rotateX(-Math.PI / 2);
  gl.translate(0, 0.07, 0);
  const losaPunta = new THREE.Mesh(fina(gl, 2.5),
    new THREE.MeshStandardMaterial({ color: 0x9a968c, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
  losaPunta.receiveShadow = true;
  grupo.add(losaPunta);

  // el murete de hormigón claro
  const muro = new THREE.Mesh(murete(MURETE), new THREE.MeshStandardMaterial({ color: 0xd2cec4, roughness: 0.9 }));
  muro.castShadow = muro.receiveShadow = true;
  grupo.add(muro);
  if (colliders?.addSegment) {
    for (const t of MURETE) for (let i = 0; i + 1 < t.length; i++) colliders.addSegment(t[i][0], t[i][1], t[i + 1][0], t[i + 1][1]);
  }

  // la escollera
  const ge = escollera(MURETE, enMar);
  let piedras = 0;
  if (ge) {
    piedras = ge.getAttribute('position').count / 60;
    const m = new THREE.Mesh(ge, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, flatShading: true }));
    m.castShadow = m.receiveShadow = true;
    grupo.add(m);
  }
  scene.add(grupo);

  // la parte hundida de la rampa: una mancha oscura a ras del agua (el mar del juego no deja ver el fondo)
  const th = canvasTex(256, 512, pintaHundida);
  const hundida = new THREE.Mesh(rejillaRampa(HUNDIDA[0], HUNDIDA[1], 0.162, 1, 1),
    new THREE.MeshBasicMaterial({ map: th, transparent: true, depthWrite: false }));
  hundida.name = 'muelleCaletasHundida';
  hundida.renderOrder = 2;
  setTerrainMode(hundida, 'level');
  scene.add(hundida);

  return { rampa: { a: A, d: D, ancho: ANCHO }, piedras, murete: MURETE.reduce((s, t) => s + t.length - 1, 0) };
}
