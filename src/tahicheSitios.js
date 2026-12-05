import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { canvasTex } from './interiorKit.js';
import { flatPoly } from './world.js';

/**
 * (Version 215) Lo que tiene nombre en OpenStreetMap entre Arrecife y Tahíche y viene como un recinto, no como una
 * casa (`sitios` de public/map/tahiche.json), y el Juguete del Viento de la rotonda (`arte`):
 *
 *  - el Centro Penitenciario y el Centro de Inserción Social: su muro alrededor, por el contorno del recinto de
 *    OpenStreetMap (los edificios de dentro son los del mapa), con hueco donde lo cruza una calle;
 *  - un cartel de obra blanca, con su nombre de OpenStreetMap, junto a la calle más cercana a cada sitio que no tiene
 *    una pared propia donde poner el rótulo (el polideportivo, el consultorio, el centro de jardinería…) y a la
 *    Fundación César Manrique, que queda lejos de la carretera;
 *  - el «Juguete del Viento (Fobos)», la escultura móvil de César Manrique del centro de la rotonda de la Fundación:
 *    está donde dice OpenStreetMap; la forma (un mástil con aros que giran y sus cazoletas) está hecha sin foto
 *    delante y es aproximada.
 *
 * No se inventa ningún nombre: todos salen de OpenStreetMap.
 */

const MURO = { alto: 4.6, grosor: 0.45, paso: 6 };
const CARTEL = { ancho: 4.4, alto: 1.5, grosor: 0.42 };

const distTramo = (x, z, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
  return [Math.hypot(x - ax - dx * t, z - az - dz * t), ax + dx * t, az + dz * t, dx, dz];
};

/** la calle con coches más cercana a (x, z): { d, px, pz, dx, dz, w } */
function calleCerca(calles, x, z, max = 150) {
  let best = null;
  for (const r of calles) {
    for (let i = 0; i + 1 < r.p.length; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
      if (Math.min(ax, bx) - x > max || x - Math.max(ax, bx) > max || Math.min(az, bz) - z > max || z - Math.max(az, bz) > max) continue;
      const [d, px, pz, dx, dz] = distTramo(x, z, ax, az, bx, bz);
      if (d < max && (!best || d < best.d)) best = { d, px, pz, dx, dz, w: r.w };
    }
  }
  return best;
}

function caja(w, h, l, x, y, z, giro) {
  const g = new THREE.BoxGeometry(w, h, l);
  g.rotateY(giro);
  g.translate(x, y, z);
  return g.toNonIndexed();
}

/** el muro de un recinto: tramos cortos (siguen la cuesta), sin los que caen en una calle */
function muroRecinto(p, calles, colliders, geoms) {
  let tramos = 0;
  for (let i = 0; i + 1 < p.length; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], L = Math.hypot(bx - ax, bz - az);
    if (L < 0.5) continue;
    const n = Math.max(1, Math.round(L / MURO.paso)), giro = Math.atan2(bx - ax, bz - az);
    for (let k = 0; k < n; k++) {
      const x0 = ax + (bx - ax) * k / n, z0 = az + (bz - az) * k / n, x1 = ax + (bx - ax) * (k + 1) / n, z1 = az + (bz - az) * (k + 1) / n;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      const c = calleCerca(calles, mx, mz, 14);
      if (c && c.d < c.w / 2 + 2.5) continue;   // la entrada: por aquí cruza una calle
      // (enterrado 1 m: en las cuestas el pie no queda al aire)
      geoms.push(caja(MURO.grosor, MURO.alto + 1, L / n + 0.05, mx, (MURO.alto - 1) / 2, mz, giro));
      colliders?.addSegment(x0, z0, x1, z1);
      tramos++;
    }
  }
  return tramos;
}

/** el rótulo de un cartel: el nombre, en una o dos líneas, verde oscuro sobre cal */
function texturaCartel(nombre) {
  return canvasTex(1024, 320, (g, w, h) => {
    g.fillStyle = '#f4f2ec';
    g.fillRect(0, 0, w, h);
    g.fillStyle = '#1f4d3a';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    // en dos líneas si es largo, partiendo por el espacio más cercano a la mitad
    let lineas = [nombre];
    if (nombre.length > 22) {
      const m = nombre.length / 2;
      let corte = -1;
      for (let i = 0; i < nombre.length; i++) if (nombre[i] === ' ' && (corte < 0 || Math.abs(i - m) < Math.abs(corte - m))) corte = i;
      if (corte > 0) lineas = [nombre.slice(0, corte), nombre.slice(corte + 1)];
    }
    let size = lineas.length > 1 ? 104 : 132;
    const fuente = () => { g.font = `700 ${size}px "Barlow Condensed", "Arial Narrow", Arial, sans-serif`; };
    fuente();
    while (Math.max(...lineas.map(l => g.measureText(l).width)) > w - 90 && size > 40) { size -= 4; fuente(); }
    lineas.forEach((l, i) => g.fillText(l, w / 2, h / 2 + (i - (lineas.length - 1) / 2) * size * 1.08));
  });
}

/** un cartel de obra (murete encalado con el nombre por las dos caras), paralelo a la calle */
function cartel(grupo, colliders, nombre, x, z, dx, dz) {
  const L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, giro = Math.atan2(ux, uz);
  const cal = new THREE.MeshStandardMaterial({ color: 0xf2f0ea, roughness: 0.92 });
  const cuerpo = new THREE.Mesh(caja(CARTEL.grosor, CARTEL.alto + 0.8, CARTEL.ancho, x, (CARTEL.alto - 0.8) / 2, z, giro), cal);
  cuerpo.castShadow = true;
  cuerpo.receiveShadow = true;
  grupo.add(cuerpo);
  const mat = new THREE.MeshStandardMaterial({ map: texturaCartel(nombre), roughness: 0.9 });
  for (const lado of [1, -1]) {
    const g = new THREE.PlaneGeometry(CARTEL.ancho - 0.3, (CARTEL.ancho - 0.3) * 320 / 1024);
    // la cara mira hacia el lado `lado` de la calle (la normal del murete es perpendicular a la calle)
    g.rotateY(giro + lado * Math.PI / 2);
    g.translate(x + lado * uz * (CARTEL.grosor / 2 + 0.012), CARTEL.alto - 0.72, z - lado * ux * (CARTEL.grosor / 2 + 0.012));
    grupo.add(new THREE.Mesh(g, mat));
  }
  colliders?.addSegment(x - ux * CARTEL.ancho / 2, z - uz * CARTEL.ancho / 2, x + ux * CARTEL.ancho / 2, z + uz * CARTEL.ancho / 2);
}

/** dónde va el cartel de un sitio: en el punto de su contorno más cercano a una calle, fuera de la calzada */
function sitioDelCartel(s, calles) {
  let best = null;
  for (let i = 0; i + 1 < s.p.length; i++) {
    const [ax, az] = s.p[i], [bx, bz] = s.p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 3));
    for (let k = 0; k < n; k++) {
      const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
      const c = calleCerca(calles, x, z, 120);
      if (c && (!best || c.d < best.c.d)) best = { x, z, c };
    }
  }
  if (!best) return null;
  const { c } = best;
  // a 3 m del borde de la calzada como poco, del lado del sitio
  let nx = best.x - c.px, nz = best.z - c.pz;
  const l = Math.hypot(nx, nz);
  if (l < 0.01) { const m = Math.hypot(c.dx, c.dz) || 1; nx = -c.dz / m; nz = c.dx / m; } else { nx /= l; nz /= l; }
  const d = Math.max(c.d, c.w / 2 + 3);
  return { x: c.px + nx * d, z: c.pz + nz * d, dx: c.dx, dz: c.dz, nx: -nx, nz: -nz };
}

/** el Juguete del Viento: mástil y tres aros con cazoletas que giran cada uno a su aire */
function jugueteDelViento(x, z) {
  const grupo = new THREE.Group();
  grupo.name = 'jugueteDelViento';
  grupo.position.set(x, 0, z);
  const acero = new THREE.MeshStandardMaterial({ color: 0xaeb4ba, metalness: 0.75, roughness: 0.32 });
  const oscuro = new THREE.MeshStandardMaterial({ color: 0x4a4f55, metalness: 0.6, roughness: 0.45 });
  const ALTO = 8.5;
  const pie = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.95, 0.5, 20), oscuro);
  pie.position.y = 0.25;
  const mastil = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.2, ALTO, 14), acero);
  mastil.position.y = ALTO / 2;
  mastil.castShadow = true;
  grupo.add(pie, mastil);
  const veleta = new THREE.Group();   // todo lo de arriba gira despacio con el viento
  veleta.position.y = ALTO + 0.4;
  grupo.add(veleta);
  const aros = [];
  const cazoleta = (r) => {
    const g = new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const m = new THREE.Mesh(g, acero);
    m.material.side = THREE.DoubleSide;
    m.castShadow = true;
    return m;
  };
  [[2.9, 'x', 0.55, 4], [2.25, 'z', -0.8, 4], [1.6, 'x', 1.15, 2]].forEach(([radio, eje, vel, n], k) => {
    const aro = new THREE.Group();
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(radio, 0.065, 8, 56), acero);
    if (eje === 'x') anillo.rotation.y = Math.PI / 2;   // el aro gira sobre un eje horizontal que pasa por su diámetro
    anillo.castShadow = true;
    aro.add(anillo);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + k * 0.6, c = cazoleta(0.34 - k * 0.04);
      if (eje === 'x') c.position.set(0, Math.sin(a) * radio, Math.cos(a) * radio); else c.position.set(Math.cos(a) * radio, Math.sin(a) * radio, 0);
      c.rotation.set(eje === 'x' ? a : 0, 0, eje === 'z' ? a + Math.PI / 2 : 0);
      aro.add(c);
    }
    // el eje del aro, de lado a lado
    const barra = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, radio * 2, 8), acero);
    if (eje === 'x') barra.rotation.z = Math.PI / 2; else barra.rotation.x = Math.PI / 2;
    aro.add(barra);
    veleta.add(aro);
    aros.push({ aro, eje, vel });
  });
  const bola = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), oscuro);
  veleta.add(bola);
  // sin tocar main.js: se mueve solo cada vez que se pinta (el mástil siempre está a la vista con él)
  mastil.onBeforeRender = () => {
    const t = performance.now() / 1000;
    veleta.rotation.y = t * 0.22;
    for (const { aro, eje, vel } of aros) aro.rotation[eje] = t * vel;
  };
  return grupo;
}

/**
 * Los aparcamientos y la piscina de OpenStreetMap, pintados en el suelo. Como los de Puerto del Carmen
 * (puertoDelCarmenDetalle.js), pero partidos en triángulos de 6 m como mucho: aquí el relieve va exagerado y un
 * aparcamiento grande de una sola pieza quedaba volando sobre la cuesta (el del centro penitenciario).
 */
export function buildDetalleTahiche(scene, map) {
  const T = map.tahiche;
  if (!T) return null;
  const partir = new TessellateModifier(6, 8);
  const malla = (poligonos, y, nombre, opciones) => {
    const gs = [];
    for (const p of poligonos) {
      const g = flatPoly(p, y, 0xffffff);
      if (!g) continue;
      g.deleteAttribute('color');
      g.deleteAttribute('uv');
      g.deleteAttribute('normal');
      const fino = partir.modify(g);
      fino.computeVertexNormals();
      gs.push(fino);
    }
    if (!gs.length) return null;
    const m = new THREE.Mesh(mergeGeometries(gs, false), new THREE.MeshStandardMaterial(opciones));
    m.name = nombre;
    m.receiveShadow = true;
    return m;
  };
  const grupo = new THREE.Group();
  grupo.name = 'detalleTahiche';
  const firme = malla(T.aparcamientos || [], 0.06, 'aparcamientosTahiche', { color: 0x4d4d4b, roughness: 0.95, metalness: 0 });
  const agua = malla(T.piscinas || [], 0.13, 'piscinasTahiche', { color: 0x38b6dc, roughness: 0.18, metalness: 0.05 });
  for (const m of [firme, agua]) if (m) grupo.add(m);
  scene.add(grupo);
  return grupo;
}

export function buildSitiosTahiche(scene, map, colliders) {
  const T = map.tahiche;
  if (!T) return null;
  const grupo = new THREE.Group();
  grupo.name = 'sitiosTahiche';
  const calles = map.roads.filter(r => !r.ped && !r.dirt && r.p?.length > 1 && (r.tahiche || r.este));
  const cuenta = { muros: 0, tramos: 0, carteles: [], donde: [], juguete: 0 };

  // los muros de los dos recintos penitenciarios (con hueco también donde entra una vía de servicio: la puerta)
  const conEntradas = [...calles, ...(T.servicio || []).map(v => ({ p: v.p, w: v.w || 4.5 }))];
  const geoms = [];
  for (const s of T.sitios) {
    if (s.k !== 'prison') continue;
    const n = muroRecinto(s.p, conEntradas, colliders, geoms);
    if (n) { cuenta.muros++; cuenta.tramos += n; }
  }
  if (geoms.length) {
    const g = mergeGeometries(geoms.map(q => { q.deleteAttribute('uv'); return q; }), false);
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xd9d5cb, roughness: 0.95 }));
    m.name = 'murosPenitenciario';
    m.castShadow = true;
    m.receiveShadow = true;
    grupo.add(m);
  }

  // los carteles: los sitios sin pared propia para el rótulo, y la Fundación
  for (const s of T.sitios) {
    if (s.k === 'attraction' || s.k === 'prison') continue;
    if (s.rotulo && s.k !== 'museum') continue;
    const q = sitioDelCartel(s, calles);
    if (!q) continue;
    cartel(grupo, colliders, s.n, q.x, q.z, q.dx, q.dz);
    cuenta.carteles.push(s.n);
    // dónde ha quedado y hacia dónde está la calle (para las fotos de prueba)
    cuenta.donde.push({ n: s.n, x: Math.round(q.x), z: Math.round(q.z), nx: q.nx, nz: q.nz });
  }

  // el Juguete del Viento de la rotonda de la Fundación
  const fobos = (T.arte || []).find(a => /juguete del viento/i.test(a.n || ''));
  if (fobos) {
    grupo.add(jugueteDelViento(fobos.x, fobos.z));
    colliders?.addSegment(fobos.x - 0.8, fobos.z, fobos.x + 0.8, fobos.z);
    colliders?.addSegment(fobos.x, fobos.z - 0.8, fobos.x, fobos.z + 0.8);
    cuenta.juguete = 1;
  }
  scene.add(grupo);
  map.sitiosTahiche = cuenta;
  return grupo;
}
