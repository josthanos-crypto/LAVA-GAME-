import * as THREE from 'three';
import { isTouchDevice } from './touch.js';

/**
 * (Version 209) El suelo de Puerto del Carmen y de la franja hasta Playa Honda.
 *
 * Como la franja del norte (norteFoto.js): se abre un hueco en el suelo general (map.groundHoles) y aquí se pone el
 * suelo de esa caja en losas de 400 m. Donde hay calles o casas la malla es fina (10 m; 20 en el móvil), porque la
 * ladera cambia mucho de altura; en el campo de alrededor, de 50 m. Lleva la ortofoto oficial (PNOA, © Instituto
 * Geográfico Nacional de España, CC BY 4.0, servicio WMS del IGN, bajada el 02/12/2026 con
 * tools/puerto_del_carmen_foto.py): `public/pdc/suelo.jpg`, a 4 m por punto (`suelo-m.jpg`, a 8 m, en el móvil).
 * De la foto solo se usa el color de cada zona (campo de lava, jable, lo verde): sueloSinFoto.js la desenfoca y le
 * pone encima el grano de tierra, como al resto del juego.
 */

export const CAJA_SUELO = { x0: -13200, x1: -5400, z0: 0, z1: 5200 };
// y la punta de la pista del aeropuerto, al sur de Playa Honda (su foto, public/honda, acaba en z = 1600)
const CAJA_PISTA = { x0: -5400, x1: -4200, z0: 1600, z1: 3200 };
// lo que abarca la foto (public/pdc/suelo.jpg)
const FOTO = { x0: -13200, x1: -4200, z0: 0, z1: 5200 };
const LOSA = 400, CAMPO = 50;

/** el hueco en el suelo general y las losas que van finas */
export function tuneSueloPuertoDelCarmen(map) {
  if (map.sueloPuertoDelCarmen) return;
  const finas = new Set();
  const marca = (x, z) => finas.add(Math.floor(x / LOSA) + ',' + Math.floor(z / LOSA));
  for (const r of map.roads) {
    if (!r.pdc) continue;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 100));
      for (let k = 0; k <= n; k++) {
        const x = ax + (bx - ax) * k / n, z = az + (bz - az) * k / n;
        // con margen: que la calle no quede justo en el borde de una losa gruesa
        for (const [dx, dz] of [[0, 0], [60, 0], [-60, 0], [0, 60], [0, -60]]) marca(x + dx, z + dz);
      }
    }
  }
  for (const b of map.buildings) if (b.pdc) marca(b.p[0][0], b.p[0][1]);
  // la pista y las calles de rodaje del aeropuerto, también en malla fina
  const a = map.oeste?.aeropuerto;
  for (const r of [...(a?.pistas || []), ...(a?.rodaduras || [])]) {
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 100));
      for (let k = 0; k <= n; k++) marca(ax + (bx - ax) * k / n, az + (bz - az) * k / n);
    }
  }
  map.sueloPuertoDelCarmen = { finas };
  map.groundHoles = [...(map.groundHoles || []), { ...CAJA_SUELO }, { ...CAJA_PISTA }];
}

export function buildSueloPuertoDelCarmen(scene, map) {
  const finas = map.sueloPuertoDelCarmen?.finas;
  // el material sale del suelo fino que ya existe (lleva puesto lo del terreno)
  const modelo = scene.getObjectByName('sueloFinoHonda')?.children.find(m => m.isMesh);
  if (!finas || !modelo) return null;
  const movil = isTouchDevice(), fina = movil ? 20 : 10;
  const base = import.meta.env.BASE_URL || './';
  const tex = new THREE.TextureLoader().load(base + 'pdc/suelo' + (movil ? '-m' : '') + '.jpg');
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
  grupo.name = 'sueloOeste';
  grupo.userData.mpp = movil ? 8 : 4;   // metros por punto de la foto (lo lee sueloSinFoto.js)
  const W = FOTO.x1 - FOTO.x0, H = FOTO.z1 - FOTO.z0;
  for (const C of [CAJA_SUELO, CAJA_PISTA]) for (let x = C.x0; x < C.x1; x += LOSA) {
    for (let z = C.z0; z < C.z1; z += LOSA) {
      const x1 = Math.min(x + LOSA, C.x1), z1 = Math.min(z + LOSA, C.z1);
      const celda = finas.has(Math.floor(x / LOSA) + ',' + Math.floor(z / LOSA)) ? fina : CAMPO;
      const g = new THREE.PlaneGeometry(x1 - x, z1 - z, Math.ceil((x1 - x) / celda), Math.ceil((z1 - z) / celda));
      g.rotateX(-Math.PI / 2);
      g.translate((x + x1) / 2, -0.35, (z + z1) / 2);
      const p = g.getAttribute('position'), uv = g.getAttribute('uv');
      for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - FOTO.x0) / W, 1 - (p.getZ(i) - FOTO.z0) / H);
      const m = new THREE.Mesh(g, mats[celda]);
      m.receiveShadow = true;
      grupo.add(m);
    }
  }
  scene.add(grupo);
  return grupo;
}
