import * as THREE from 'three';
import { isTouchDevice } from './touch.js';

/**
 * (Version 215) El suelo de la subida a Tahíche y del pueblo.
 *
 * Como el de Costa Teguise (costaTeguiseSuelo.js): se abre un hueco en el suelo general (map.groundHoles) y aquí se
 * pone el suelo de esas cajas en losas de 400 m, finas (10 m; 20 en el móvil) donde hay calles o casas y de 50 m en
 * el campo. Lleva la ortofoto oficial (PNOA, © Instituto Geográfico Nacional de España, CC BY 4.0, servicio WMS del
 * IGN, bajada el 04/12/2026 con tools/tahiche_foto.py): `public/tahiche/suelo.jpg`, a 4 m por punto (`suelo-m.jpg`,
 * a 8 m, en el móvil). De la foto solo se usa el color de cada zona (sueloSinFoto.js la desenfoca).
 */

// dos cajas, entre lo que ya tenía foto: al norte de la franja del norte de Arrecife (norteFoto.js: hasta z = -2790),
// al este del campo de arriba (campoReal.js: hasta x = 0 y z = -3700) y al oeste del suelo del este (desde x = 1700)
export const CAJAS_SUELO = [
  { x0: 0, x1: 1700, z0: -3700, z1: -2790 },
  { x0: -1500, x1: 1700, z0: -7700, z1: -3700 },
];
// lo que abarca la foto (public/tahiche/suelo.jpg)
const FOTO = { x0: -1500, x1: 1700, z0: -7700, z1: -2790 };
const LOSA = 400, CAMPO = 50, MARCA = 100, FONDO = 100;
// los bordes que tocan un suelo de malla fina (la franja del norte y el campo de arriba): ahí las losas van finas
// también, que una losa gruesa pegada a una fina se hunde distinto en las lomas y deja ver una raja
const BORDE_FINO = { z1: -2790, x0: 0, zCampo: -3700 };
// el suelo del este que queda al norte de la franja (la tercera caja de costaTeguiseSuelo.js) y sus losas de 400 m
const ESTE = { x0: 1700, z0: -7700, z1: -2790 };

/** el hueco en el suelo general y dónde hay calles o casas (en celdas de 100 m): ahí las losas van finas */
export function tuneSueloTahiche(map) {
  if (map.sueloTahiche) return;
  const marcas = new Set();
  const marca = (x, z) => marcas.add(Math.floor(x / MARCA) + ',' + Math.floor(z / MARCA));
  for (const r of map.roads) {
    if (!r.tahiche) continue;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 50));
      for (let k = 0; k <= n; k++) marca(ax + (bx - ax) * k / n, az + (bz - az) * k / n);
    }
  }
  for (const b of map.buildings) if (b.tahiche) marca(b.p[0][0], b.p[0][1]);
  // y las entradas y vías de servicio (tahicheServicio.js), que también van pintadas sobre el suelo
  for (const v of map.tahiche?.servicio || []) {
    for (let i = 0; i < v.p.length - 1; i++) {
      const [ax, az] = v.p[i], [bx, bz] = v.p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 50));
      for (let k = 0; k <= n; k++) marca(ax + (bx - ax) * k / n, az + (bz - az) * k / n);
    }
  }
  // Entre x = 1700 y x = 1900 el suelo es del este (costaTeguiseSuelo.js), que solo pone finas las losas donde hay
  // calles o casas suyas: el centro penitenciario caía en una losa gruesa (de 50 m, que además se hunde en las lomas) y
  // sus casas y su aparcamiento quedaban volando. Se le apuntan como finas las losas donde hay algo de Tahíche, y las
  // dos filas de losas que se tocan en x = 1700 van iguales (fina con fina), para que no se abra una raja entre ellas.
  const delEste = map.sueloCostaTeguise?.finas, forzadas = new Set();
  if (delEste) {
    const claveEste = (x, z) => Math.floor((ESTE.x0 + Math.floor((x - ESTE.x0) / LOSA) * LOSA) / LOSA) + ',' + Math.floor((ESTE.z0 + Math.floor((z - ESTE.z0) / LOSA) * LOSA) / LOSA);
    for (const k of marcas) {
      const [cx, cz] = k.split(',').map(Number), x = (cx + 0.5) * MARCA, z = (cz + 0.5) * MARCA;
      if (z >= ESTE.z1) continue;
      for (const [dx, dz] of [[0, 0], [60, 0], [-60, 0], [0, 60], [0, -60]]) if (x + dx >= ESTE.x0 && z + dz < ESTE.z1) delEste.add(claveEste(x + dx, z + dz));
    }
    const C = CAJAS_SUELO[1];
    for (let z = C.z0; z < C.z1; z += LOSA) {
      const mia = conCalles(marcas, C.x1 - LOSA, C.x1, z, Math.min(z + LOSA, C.z1)), k = claveEste(ESTE.x0 + 1, z + 1);
      if (mia) delEste.add(k); else if (delEste.has(k)) forzadas.add(z);
    }
  }
  map.sueloTahiche = { marcas, forzadas };
  map.groundHoles = [...(map.groundHoles || []), ...CAJAS_SUELO.map(c => ({ ...c }))];
}

/** ¿hay calles o casas en esta losa (o a menos de 60 m de ella)? */
function conCalles(marcas, x0, x1, z0, z1) {
  for (let cx = Math.floor((x0 - 60) / MARCA); cx <= Math.floor((x1 + 60) / MARCA); cx++) {
    for (let cz = Math.floor((z0 - 60) / MARCA); cz <= Math.floor((z1 + 60) / MARCA); cz++) if (marcas.has(cx + ',' + cz)) return true;
  }
  return false;
}

export function buildSueloTahiche(scene, map) {
  const marcas = map.sueloTahiche?.marcas;
  // el material sale del suelo fino que ya existe (lleva puesto lo del terreno)
  const modelo = scene.getObjectByName('sueloFinoHonda')?.children.find(m => m.isMesh);
  if (!marcas || !modelo) return null;
  const movil = isTouchDevice(), fina = movil ? 20 : 10;
  const base = import.meta.env.BASE_URL || './';
  const tex = new THREE.TextureLoader().load(base + 'tahiche/suelo' + (movil ? '-m' : '') + '.jpg');
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
  const material = (celda) => {
    const m = modelo.material.clone();
    m.map = tex;
    m.color.set(0xffffff);
    m.userData = { ...modelo.material.userData, terrainSeg: celda };
    return m;
  };
  const mats = { [fina]: material(fina), [CAMPO]: material(CAMPO) };
  const grupo = new THREE.Group();
  grupo.name = 'sueloTahiche';
  grupo.userData.mpp = movil ? 8 : 4;   // metros por punto de la foto (lo lee sueloSinFoto.js)
  const W = FOTO.x1 - FOTO.x0, H = FOTO.z1 - FOTO.z0;
  for (const C of CAJAS_SUELO) for (let x = C.x0; x < C.x1; x += LOSA) {
    for (let z = C.z0; z < C.z1; z += LOSA) {
      const xa = x, za = z, x1 = Math.min(x + LOSA, C.x1), z1 = Math.min(z + LOSA, C.z1);
      const alBorde = z1 === BORDE_FINO.z1 || (xa === BORDE_FINO.x0 && C.x0 === BORDE_FINO.x0) || (z1 === BORDE_FINO.zCampo && xa < BORDE_FINO.x0);
      const conEste = x1 === C.x1 && map.sueloTahiche.forzadas?.has(za);   // pegada a una losa fina del este
      const celda = alBorde || conEste || conCalles(marcas, xa, x1, za, z1) ? fina : CAMPO;
      const g = new THREE.PlaneGeometry(x1 - xa, z1 - za, Math.ceil((x1 - xa) / celda), Math.ceil((z1 - za) / celda));
      g.rotateX(-Math.PI / 2);
      g.translate((xa + x1) / 2, -0.35, (za + z1) / 2);
      const p = g.getAttribute('position'), uv = g.getAttribute('uv');
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - FOTO.x0) / W, 1 - (p.getZ(i) - FOTO.z0) / H);
      const m = new THREE.Mesh(g, mats[celda]);
      m.receiveShadow = true;
      grupo.add(m);
    }
  }
  // fondo: debajo de todo, otra capa del mismo suelo en losas de 100 m, 3 m más abajo. Una losa gruesa se hunde algo
  // más que la fina de al lado en las lomas (terrain.js, TERRAIN_SAG) y por la raja se veía el blanco del cielo, porque
  // aquí debajo no hay suelo general (está el hueco); con el fondo se ve tierra
  {
    const mat = material(FONDO);
    for (const C of CAJAS_SUELO) {
      const g = new THREE.PlaneGeometry(C.x1 - C.x0, C.z1 - C.z0, Math.ceil((C.x1 - C.x0) / FONDO), Math.ceil((C.z1 - C.z0) / FONDO));
      g.rotateX(-Math.PI / 2);
      g.translate((C.x0 + C.x1) / 2, -3.35, (C.z0 + C.z1) / 2);
      const p = g.getAttribute('position'), uv = g.getAttribute('uv');
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - FOTO.x0) / W, 1 - (p.getZ(i) - FOTO.z0) / H);
      const m = new THREE.Mesh(g, mat);
      m.name = 'fondoTahiche';
      grupo.add(m);
    }
  }
  // tapajuntas: la franja del norte cuenta sus losas desde otro sitio y sus puntos no caen sobre los de aquí; en las
  // lomas quedaba una fila de puntitos claros en la junta (z = -2790). Una tira estrecha, un palmo más abajo, la tapa
  {
    const C = CAJAS_SUELO[0], g = new THREE.PlaneGeometry(C.x1 - C.x0, 6, Math.ceil((C.x1 - C.x0) / 5), 2);
    g.rotateX(-Math.PI / 2);
    g.translate((C.x0 + C.x1) / 2, -0.6, C.z1);
    const p = g.getAttribute('position'), uv = g.getAttribute('uv');
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - FOTO.x0) / W, 1 - (Math.min(p.getZ(i), FOTO.z1) - FOTO.z0) / H);
    const m = new THREE.Mesh(g, mats[fina]);
    m.receiveShadow = true;
    grupo.add(m);
  }
  scene.add(grupo);
  return grupo;
}
