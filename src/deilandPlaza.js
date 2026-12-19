import * as THREE from 'three';
import { Kit, canvasTex } from './interiorKit.js';
import { explanar } from './desniveles/comun.js';

/**
 * (Version 232) El centro comercial Deiland, en Playa Honda, junto a la autovía.
 *
 * En el mapa (OpenStreetMap) viene como un bloque sin nada y el juego le ponía ventanas de pisos. Aquí se levanta
 * sobre su planta de verdad, mirando fotos suyas (prensa de Lanzarote y fotos de visitantes; solo se miran):
 *  - hacia el aparcamiento y la autovía (norte): blanco, la galería de tiendas en sombra bajo el balcón corrido con
 *    columnas redondas, arriba las ventanas de arco de dos en dos, la gran cristalera de medio punto de la entrada
 *    con su bóveda, el sol dorado con «Deiland» en azul y las letras doradas «Centro Comercial» en lo alto;
 *  - hacia la plaza de Playa Honda (sur): la celosía de lamas blancas con el sol dorado y el nombre en gris, y debajo
 *    la entrada entre columnas blancas;
 *  - calles Crujía, Chimidas y Princesa Ico: el bajo azul marino con escaparates y persianas y ventanas de aluminio.
 * Es un modelo aproximado: no lleva los nombres de las tiendas (esos van aparte, con sus rótulos).
 */
const BLANCO = 0xf3f1ea, MARINO = 0x25365a, CRISTAL = 0x22384a, ALU = 0xd9dadb, GRIS = 0xb9bbb7;
const LAMA = 0xfbfaf6, VIDRIO = 0x7fa9c2, PUERTA = 0x16242c, PERSIANA = 0xc6c8c9, VENTANA = 0x1c2633, OSCURO = 0x2b2f33;
const ALTO = 10.4, BAJO = 4.3;
// dos esquinas del bloque en el mapa (noroeste y noreste), para encontrarlo
const NO = [-3673.32, 613.53], NE = [-3516.89, 601.15];
const cerca = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1;

/** antes de levantar la ciudad: fuera el bloque genérico (se queda en el mapa para el choque y el minimapa) */
export function tuneDeiland(map) {
  const b = (map.buildings || []).find(q => !q.skip && Array.isArray(q.p) && q.p.some(v => cerca(v, NO)) && q.p.some(v => cerca(v, NE)));
  if (!b) return;
  b.skip = true;
  b.h = ALTO;
  b.deiland = true;
  // el suelo de debajo, a una sola altura: en el juego cada punto sigue el terreno y un edificio tan largo salía torcido
  explanar({ polis: [b.p.slice(0, -1)], radio: 6, margen: 24 });
}

function estrella(c, cx, cy, R, r, lados = 8) {
  c.beginPath();
  for (let i = 0; i < lados * 2; i++) {
    const a = i * Math.PI / lados - Math.PI / 2, q = i % 2 ? r : R;
    c[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * q, cy + Math.sin(a) * q);
  }
  c.closePath();
}

/** las letras sueltas (fondo transparente): el sol y «Deiland» en azul, del lado del aparcamiento */
function letrasNorte() {
  return canvasTex(1536, 384, (c, w, h) => {
    const cx = 196, cy = h / 2;
    c.fillStyle = '#f2b01e'; estrella(c, cx, cy, 186, 116); c.fill();
    c.strokeStyle = '#c4820f'; c.lineWidth = 26;
    c.beginPath(); c.arc(cx, cy, 70, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 16; c.beginPath(); c.arc(cx + 8, cy + 4, 26, 0, Math.PI * 2); c.stroke();
    c.fillStyle = '#2a2f86'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.font = '900 318px "Cooper Black", Georgia, "Times New Roman", serif';
    c.fillText('Deiland', 420, 310, 1100);
  });
}

/** «Centro Comercial» en letras doradas, de pie en la azotea */
function letrasAzotea() {
  return canvasTex(2048, 256, (c, w, h) => {
    c.fillStyle = '#eaa41a'; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.font = 'bold 216px "Arial Rounded MT Bold", "Arial Black", Arial, sans-serif';
    c.fillText('Centro Comercial', w / 2, 204, 2010);
  });
}

/** el rótulo de la celosía, del lado de la plaza: el sol dorado calado, «Deiland» en gris y «CENTRO COMERCIAL» */
function letrasSur() {
  return canvasTex(2048, 512, (c, w, h) => {
    const cx = 262, cy = h / 2;
    c.fillStyle = '#f0b01c';
    estrella(c, cx, cy, 240, 176); c.fill();
    c.globalCompositeOperation = 'destination-out';
    estrella(c, cx, cy, 176, 130); c.fill();
    c.globalCompositeOperation = 'source-over';
    estrella(c, cx, cy, 104, 96); c.fill();
    c.globalCompositeOperation = 'destination-out';
    estrella(c, cx, cy, 62, 57); c.fill();
    c.globalCompositeOperation = 'source-over';
    c.textAlign = 'left'; c.textBaseline = 'alphabetic';
    c.fillStyle = '#9b9da1'; c.font = 'bold 300px Arial, Helvetica, sans-serif';
    c.fillText('Deiland', 570, 300, 1430);
    c.fillStyle = '#2b2d30'; c.font = 'bold 96px Arial, Helvetica, sans-serif';
    if ('letterSpacing' in c) c.letterSpacing = '12px';
    c.fillText('CENTRO COMERCIAL', 640, 446, 1300);
  });
}

function dentro(poly, x, z) {
  let d = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) d = !d;
  }
  return d;
}

export function buildDeiland(scene, colliders, map) {
  const b = (map.buildings || []).find(q => q.deiland);
  if (!b) return null;
  const k = new Kit();
  const p = b.p.slice(0, -1), n = p.length, H = ALTO, hondo = 1.2;
  let area = 0;
  for (let i = 0; i < n; i++) area += p[i][0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * p[i][1];
  const giro = area > 0 ? 1 : -1;
  const texNorte = letrasNorte(), texAzotea = letrasAzotea(), texSur = letrasSur();
  const carteles = [];      // letras sueltas: se añaden al final, con su material recortado
  const huecos = [];        // por donde pasan la bóveda y el lucernario: ahí no van máquinas
  const sueltos = [];       // mallas aparte (el suelo de la plaza)

  // el cuerpo: la planta de verdad, levantada (y algo hundida, por si el suelo no queda del todo liso)
  const forma = new THREE.Shape(p.map(q => new THREE.Vector2(q[0], q[1])));
  const cuerpo = new THREE.ExtrudeGeometry(forma, { depth: H + hondo, bevelEnabled: false });
  cuerpo.rotateX(Math.PI / 2);
  cuerpo.translate(0, H, 0);
  k.add(cuerpo, BLANCO);
  const azotea = new THREE.ExtrudeGeometry(forma, { depth: 0.1, bevelEnabled: false });
  azotea.rotateX(Math.PI / 2);
  azotea.translate(0, H + 0.1, 0);
  k.add(azotea, GRIS, { list: k.shell });

  for (let i = 0; i < n; i++) {
    const [x0, z0] = p[i], [x1, z1] = p[(i + 1) % n];
    const L = Math.hypot(x1 - x0, z1 - z0);
    if (L < 2) continue;
    const dx = (x1 - x0) / L, dz = (z1 - z0) / L;
    const nx = dz * giro, nz = -dx * giro;          // hacia fuera
    const ry = Math.atan2(-dz, dx), haciaFuera = Math.atan2(nx, nz);
    const en = (u, v) => [x0 + dx * u + nx * v, z0 + dz * u + nz * v];
    const pieza = (u, v, y, w, h, d, hex, list = k.shell) => { const [x, z] = en(u, v); k.box(x, y, z, w, h, d, hex, { ry, list }); };
    const plano = (geo, u, v, y, hex, list = k.solid) => { const [x, z] = en(u, v); k.add(geo.rotateY(haciaFuera).translate(x, y, z), hex, { list }); };
    const cartel = (tex, u, v, y, w, h) => { const [x, z] = en(u, v); carteles.push({ tex, x, y, z, w, h, nx, nz }); };
    pieza(L / 2, 0.1, H - 0.15, L + 0.4, 0.85, 0.34, BLANCO);                       // pretil

    if (nz < -0.7 && L > 100) {
      // ── la fachada del aparcamiento ──
      const M = 5.6, uA = L * 0.5, A = 7.2;                // vuelo del balcón, centro y medio ancho del frontis
      pieza(L / 2, 0.05, 0, L, BAJO, 0.12, MARINO);        // el bajo, en sombra
      const vanos = Math.round(L / 7.8), paso = L / vanos;
      for (let j = 0; j < vanos; j++) {
        const u = (j + 0.5) * paso;
        if (Math.abs(u - uA) < A + 1) continue;
        pieza(u, 0.12, 0.4, paso - 1.7, 3.1, 0.12, CRISTAL);          // escaparate
        pieza(u, 0.18, 3.5, paso - 1.5, 0.14, 0.18, ALU);
        // arriba, las ventanas de arco, de dos en dos
        for (const du of [-1.15, 1.15]) {
          pieza(u + du, 0.06, 6.2, 1.3, 1.75, 0.1, VENTANA);
          plano(new THREE.CircleGeometry(0.65, 10, 0, Math.PI), u + du, 0.115, 7.95, VENTANA, k.shell);
          pieza(u + du, 0.1, 6.08, 1.5, 0.12, 0.16, BLANCO);
        }
      }
      // el balcón corrido: losa, peto y columnas redondas
      const m0 = 1.5, m1 = L - 1.5;
      pieza((m0 + m1) / 2, M / 2, BAJO, m1 - m0, 0.4, M, BLANCO, k.solid);
      pieza((m0 + m1) / 2, M - 0.16, BAJO - 0.3, m1 - m0, 1.75, 0.32, BLANCO, k.solid);
      pieza((m0 + m1) / 2, M - 0.16, BAJO + 1.45, m1 - m0 + 0.2, 0.14, 0.44, ALU, k.solid);
      const cols = Math.round((m1 - m0) / 7.8);
      for (let j = 0; j <= cols; j++) {
        const [x, z] = en(m0 + 0.7 + (m1 - m0 - 1.4) * j / cols, M - 0.85);
        k.cyl(x, -0.6, z, 0.36, 0.36, BAJO + 0.6, BLANCO, { seg: 10 });
      }
      // la entrada: puertas de cristal y, encima, el frontis blanco con la cristalera de medio punto
      pieza(uA, 0.12, 0, 11, 3.7, 0.14, PUERTA);
      pieza(uA, 0.2, 3.7, 11.4, 0.2, 0.2, ALU);
      for (const du of [-5.5, -2.75, 0, 2.75, 5.5]) pieza(uA + du, 0.2, 0, 0.12, 3.7, 0.18, ALU);
      const F = M - 0.3, R = 4.7, yB = BAJO + 1.9, yA = H - 0.5;
      pieza(uA, F / 2, BAJO + 0.4, 2 * A, H + 0.5 - BAJO - 0.4, F, BLANCO, k.solid);
      pieza(uA, F + 0.03, yB, 2 * R, yA - yB, 0.06, VIDRIO, k.solid);
      plano(new THREE.CircleGeometry(R, 24, 0, Math.PI), uA, F + 0.06, yA, VIDRIO);
      for (const r of [R, R * 0.52]) plano(new THREE.TorusGeometry(r, r === R ? 0.26 : 0.12, 6, 24, Math.PI), uA, F + 0.1, yA, BLANCO);
      for (const a of [Math.PI / 4, Math.PI / 2, 3 * Math.PI / 4]) {
        plano(new THREE.BoxGeometry(0.12, R, 0.12).translate(0, R / 2, 0).rotateZ(a - Math.PI / 2), uA, F + 0.1, yA, BLANCO);
      }
      pieza(uA, F + 0.1, yA - 0.1, 2 * R + 0.5, 0.2, 0.16, BLANCO, k.solid);
      for (const du of [-R, -R / 2, 0, R / 2, R]) pieza(uA + du, F + 0.1, yB, 0.14, yA - yB, 0.14, BLANCO, k.solid);
      // la bóveda de cristal que entra hasta el lucernario del pasillo central
      const largo = 26, vL = -28;
      plano(new THREE.CylinderGeometry(R, R, largo, 20, 1, true, Math.PI / 2, Math.PI).rotateX(Math.PI / 2), uA, F - largo / 2, yA, VIDRIO);
      for (let d = 2; d < largo; d += 4.8) plano(new THREE.TorusGeometry(R + 0.04, 0.11, 5, 18, Math.PI), uA, F - d, yA, BLANCO);
      // el lucernario a dos aguas del pasillo, a lo largo del edificio
      const lu0 = 22, lu1 = L - 22, ancho = 4.6, sube = 2.5;
      const luc = new THREE.CylinderGeometry(1, 1, lu1 - lu0, 3).rotateZ(Math.PI / 2).rotateX(-Math.PI / 2).scale(1, sube / 1.5, ancho / 0.866);
      const [lx, lz] = en((lu0 + lu1) / 2, vL);
      const lucNI = luc.toNonIndexed(); lucNI.computeVertexNormals();
      k.add(lucNI.rotateY(ry).translate(lx, H + 0.2 + sube / 3, lz), VIDRIO);
      for (let u = lu0 + 3; u < lu1; u += 6) pieza(u, vL, H + 0.15, 0.16, 0.2, 2 * ancho + 0.3, BLANCO, k.solid);
      huecos.push([en(lu0 - 2, vL - ancho - 2), en(lu1 + 2, vL - ancho - 2), en(lu1 + 2, vL + ancho + 2), en(lu0 - 2, vL + ancho + 2)]);
      huecos.push([en(uA - R - 2, vL), en(uA + R + 2, vL), en(uA + R + 2, 1), en(uA - R - 2, 1)]);
      // las letras: el sol y «Deiland» sobre el peto, al lado de la cristalera; «Centro Comercial» en lo alto
      cartel(texNorte, uA - A - 9.5, M + 0.12, BAJO + 2.0, 16, 4);
      cartel(texAzotea, uA + A + 22, -1.2, H + 1.9, 34, 4.25);
      for (let u = uA + A + 6.5; u < uA + A + 39; u += 6.2) pieza(u, -1.6, H + 0.2, 0.12, 2.2, 0.12, GRIS, k.solid);
      continue;
    }

    if (nz > 0.7 && L > 80) {
      // ── la entrada de la plaza de Playa Honda: celosía de lamas blancas y pórtico de columnas ──
      const V = 3.2, Y0 = BAJO + 0.45, Y1 = H + 2.3, uC = L / 2;
      pieza(L / 2, 0.05, 0, L, BAJO, 0.12, OSCURO);
      const vanos = Math.round(L / 6.2), paso = L / vanos;
      for (let j = 0; j < vanos; j++) {
        const u = (j + 0.5) * paso, puerta = Math.abs(u - uC) < 6.5;
        pieza(u, 0.12, puerta ? 0 : 0.35, paso - 0.7, puerta ? 3.6 : 3.2, 0.12, puerta ? PUERTA : CRISTAL);
        pieza(u, 0.18, 3.6, paso - 0.5, 0.14, 0.18, ALU);
      }
      pieza(L / 2, V / 2, BAJO, L, 0.42, V, BLANCO, k.solid);            // la visera
      const cols = Math.round(L / 6.2);
      for (let j = 0; j <= cols; j++) {
        const [x, z] = en(0.6 + (L - 1.2) * j / cols, V - 0.6);
        k.cyl(x, -0.6, z, 0.3, 0.3, BAJO + 0.6, BLANCO, { seg: 10 });
      }
      // las lamas, con sus tres largueros
      for (let u = 0.25; u < L; u += 0.55) pieza(u, V, Y0, 0.1, Y1 - Y0, 0.34, LAMA);
      for (const y of [Y0, (Y0 + Y1) / 2, Y1 - 0.14]) pieza(L / 2, V - 0.22, y, L, 0.14, 0.12, LAMA);
      for (const u of [0.1, L - 0.1]) pieza(u, V / 2, Y0, 0.12, Y1 - Y0, V, LAMA);
      cartel(texSur, uC, V + 0.3, (Y0 + Y1) / 2 + 0.2, 25.6, 6.4);
      // el suelo de la plaza, de adoquín claro (partido en trozos para que siga el terreno)
      const fondo = 21, [px, pz] = en(L / 2, fondo / 2);
      const suelo = new THREE.PlaneGeometry(L, fondo, Math.ceil(L / 5), 5).rotateX(-Math.PI / 2).rotateY(ry).translate(px, 0.06, pz);
      const plaza = new THREE.Mesh(suelo, new THREE.MeshStandardMaterial({ color: 0xcfc6b4, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
      plaza.name = 'deilandPlazaSuelo';
      plaza.receiveShadow = true;
      sueltos.push(plaza);
      continue;
    }

    if (nx > 0.7 && L < 40) {
      // ── el ala que cierra la plaza por el oeste: escaparates de cristal bajo una visera oscura ──
      pieza(L / 2, 0.05, 0, L, BAJO, 0.12, OSCURO);
      const vanos = Math.max(1, Math.round(L / 4.2)), paso = L / vanos;
      for (let j = 0; j < vanos; j++) pieza((j + 0.5) * paso, 0.12, 0.3, paso - 0.5, 3.0, 0.12, CRISTAL);
      pieza(L / 2, 0.8, 3.45, L, 0.85, 1.6, OSCURO, k.solid);
      pieza(L / 2, 0.1, BAJO, L, 0.2, 0.22, ALU);
      continue;
    }

    // ── los otros lados: bajo azul marino con escaparates y persianas, ventanas de aluminio arriba ──
    pieza(L / 2, 0.05, 0, L, BAJO, 0.12, MARINO);
    pieza(L / 2, 0.1, BAJO, L, 0.2, 0.22, ALU);
    if (L < 8) continue;
    const vanos = Math.max(1, Math.round(L / 4.7)), paso = L / vanos;
    for (let j = 0; j < vanos; j++) {
      const u = (j + 0.5) * paso;
      if (nx > 0.7 && j % 3 !== 2) {
        // calle Crujía: persianas metálicas y alguna puerta
        pieza(u, 0.12, 0, 3.1, 3.1, 0.12, PERSIANA);
        pieza(u, 0.16, 3.1, 3.3, 0.28, 0.2, ALU);
      } else if (j % 4 === 3) {
        pieza(u, 0.12, 0, 1.1, 2.3, 0.12, ALU);
      } else {
        pieza(u, 0.12, 0.6, paso - 1.0, 2.7, 0.12, CRISTAL);
        pieza(u, 0.16, 3.3, paso - 0.8, 0.14, 0.18, ALU);
        pieza(u, 0.16, 0.46, paso - 0.8, 0.14, 0.18, ALU);
      }
      pieza(u, 0.06, 6.2, 1.9, 1.5, 0.1, CRISTAL);
      pieza(u, 0.1, 7.7, 2.1, 0.12, 0.16, ALU);
      pieza(u, 0.1, 6.08, 2.1, 0.12, 0.16, ALU);
    }
    // el nombre, arriba, en los lados largos que dan a una calle (este y oeste)
    if (Math.abs(nx) > 0.7 && L > 50) cartel(texNorte, L / 2, 0.16, 8.55, 7.2, 1.8);
  }

  // máquinas en la azotea (solo donde hay tejado debajo y no pasa el lucernario)
  const xs = p.map(q => q[0]), zs = p.map(q => q[1]);
  const X0 = Math.min(...xs), X1 = Math.max(...xs), Z0 = Math.min(...zs), Z1 = Math.max(...zs);
  let s = 41;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0, puestos = 0; i < 300 && puestos < 14; i++) {
    const x = X0 + (X1 - X0) * azar(), z = Z0 + (Z1 - Z0) * azar();
    const w = 3 + azar() * 5, d = 2.5 + azar() * 3, r = Math.hypot(w, d) / 2 + 4;
    const puntos = [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]];
    if (!puntos.every(([a, c]) => dentro(p, x + a, z + c))) continue;
    if (huecos.some(hu => puntos.some(([a, c]) => dentro(hu, x + a, z + c)))) continue;
    k.box(x, H + 0.2, z, w, 1.1 + azar() * 1.2, d, azar() > 0.5 ? GRIS : ALU, { ry: 0.08 });
    puestos++;
  }

  const { group } = k.build('deilandPlaza');
  for (const c of carteles) {
    const g = new THREE.PlaneGeometry(c.w, c.h);
    g.rotateY(Math.atan2(c.nx, c.nz));
    g.translate(c.x, c.y, c.z);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: c.tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.6, emissive: 0xffffff, emissiveMap: c.tex, emissiveIntensity: 0.35 }));
    m.name = 'deilandLetras';
    group.add(m);
  }
  for (const m of sueltos) group.add(m);
  scene.add(group);
  void colliders;   // el choque lo da el bloque del mapa
  return { group };
}
