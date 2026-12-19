import * as THREE from 'three';
import { applyOneWay, crossings, Calzada } from './sentidos.js';
import { aplicarPlantas } from './plantas.js';
import { roadMarks, cutLine } from './marcasViales.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SegmentGrid } from './collision.js';
import {
  groundTexture, asphaltTexture, sidewalkTexture, pedestrianTexture,
  sandTexture, facadeVariants, groundStrips, barkTexture, charcoGroundStrip, charcoFacadeTexture, charcoBalconyTexture,
  waterNormalTexture, frondTexture, compartida,
} from './textures.js';
import { buildParksAndPlazas } from './parks.js';
import { buildSports } from './sports.js';
import { createSky, createStars, createClouds, oceanMaterial, windowGlow } from './realism.js';
import { isTouchDevice } from './touch.js';
import { applyExtras } from './extraData.js';
import { zone, markZones, charcoPromenade } from './zones.js';
import { makeRoadIndex } from './roadIndex.js';
import { caraArriba } from './caraArriba.js';
import { unirOeste, unirSentidosOeste, limitesSinOeste } from './mapaOeste.js';
import { unirEste, unirSentidosEste } from './mapaEste.js';
import { unirTahiche, unirSentidosTahiche } from './mapaTahiche.js';
import { vistaDe, esCuadro, cajaDeCuadro } from './zonas.js';
import { esAutovia, rayasAutovia } from './circunvalacion.js';
import { anillosRotonda, anilloGeometry, anilloRayas, dentroDeAnillos, recortar, cruzaZanja, aCaballoZanja, sinZanja, caminoSinTalud, enTalud, bajoTablero } from './rotondasCalzada.js';

export async function loadMap(onProgress) {
  onProgress?.('Descargando mapa de Arrecife…', 10);
  const [res, sen, pla, pdc, est, tah] = await Promise.all([fetch('map/arrecife.json'), fetch('map/sentidos.json').catch(() => null),
    fetch('map/plantas.json').catch(() => null), fetch('map/puerto-del-carmen.json').catch(() => null),
    fetch('map/costa-teguise.json').catch(() => null), fetch('map/tahiche.json').catch(() => null)]);
  const base = await res.json();
  // (Version 209) Puerto del Carmen y la franja hasta Playa Honda, de su propio archivo (mapaOeste.js)
  try { unirOeste(base, pdc && pdc.ok ? await pdc.json() : null); } catch (e) { console.warn('Sin Puerto del Carmen:', e.message); }
  // (Version 212) Las Caletas y Costa Teguise, de su propio archivo (mapaEste.js)
  try { unirEste(base, est && est.ok ? await est.json() : null); } catch (e) { console.warn('Sin Costa Teguise:', e.message); }
  // (Version 215) la subida a Tahíche y el pueblo, de su propio archivo (mapaTahiche.js)
  try { unirTahiche(base, tah && tah.ok ? await tah.json() : null); } catch (e) { console.warn('Sin Tahíche:', e.message); }
  const map = applyExtras(base);
  // sentidos de las calles y pasos de peatones de OpenStreetMap (sentidos.js); sin ellos, todo doble sentido
  try { map.sentidos = sen && sen.ok ? await sen.json() : null; } catch { map.sentidos = null; }
  unirSentidosOeste(map);
  unirSentidosEste(map);
  unirSentidosTahiche(map);
  // plantas reales de los edificios (Catastro, plantas.js): antes de los retoques a mano de los barrios
  try { map.plantas = aplicarPlantas(map, pla && pla.ok ? await pla.json() : null); } catch { map.plantas = null; }
  return map;
}


/** cuánto sube la acera sobre la calzada (m); peds.js, character.js, etc. ponen a la gente encima */
export const WALK_RISE = 0.10;
function matStd(opts) {
  return new THREE.MeshStandardMaterial({ roughness: 0.88, metalness: 0.02, ...opts });
}

/** material PBR a partir de una textura que trae sus mapas (rugosidad/metal + relieve) */
function matPBR(tex, opts = {}, bumpScale = 1.5) {
  const o = tex.userData.orm, b = tex.userData.bump;
  for (const t of [o, b]) if (t) { t.repeat.copy(tex.repeat); t.offset.copy(tex.offset); }
  return new THREE.MeshStandardMaterial({
    map: tex,
    roughnessMap: o || null,
    metalnessMap: o || null,
    bumpMap: b || null,
    bumpScale,
    roughness: 1,
    metalness: 1,
    ...opts,
  });
}

/**
 * Ventanas encendidas por la noche: cada ventana (celda de la textura) decide
 * con un hash de su posición si tiene luz y de qué color (cálida o fría).
 */
function addWindowLights(mat, onRatio = 0.5, strength = 1.6) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uGlow = windowGlow;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;')
      .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGlow;\nvarying vec3 vWPos;')
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        {
          float isWin = texture2D(metalnessMap, vMetalnessMapUv).b;
          vec2 cell = floor(vMapUv * vec2(1.0, 1.0)) + floor(vWPos.xz / 19.0) * 7.0 + floor(vWPos.y / 3.0) * 3.1;
          float r = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 lamp = mix(vec3(1.0, 0.7, 0.4), vec3(0.78, 0.86, 1.0), step(0.86, r));
          totalEmissiveRadiance += isWin * step(${(1 - onRatio).toFixed(2)}, r) * uGlow * lamp * ${strength.toFixed(2)};
        }
      `);
  };
  mat.customProgramCacheKey = () => 'win' + onRatio + strength;
}

// Flat ribbon along a polyline + discs at joints so corners don't crack open
// (Version 196) disco(x, z, r) false = sin disco en esa esquina: al lado de una zanja el disco (del ancho de la calzada)
// caía dentro y el sombreador lo bajaba a la cuesta, debajo del puente (la mancha negra del puente del Cabildo)
function roadGeometry(points, width, y, disco = null, cerca = null) {
  const half = width / 2;
  const positions = [], uvs = [], indices = [];
  let vi = 0, dist = 0;

  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1];
    const dx = bx - ax, dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) continue;
    // (Version 247) un cuadro solo hace lo suyo (el resto lo tiraba recortarAlCuadro); la cuenta del largo, igual
    if (cerca && !cerca(ax, az, bx, bz)) { dist += len; continue; }
    const nx = -dz / len, nz = dx / len;

    positions.push(
      ax + nx * half, y, az + nz * half,
      ax - nx * half, y, az - nz * half,
      bx + nx * half, y, bz + nz * half,
      bx - nx * half, y, bz - nz * half,
    );
    const v0 = dist / 8, v1 = (dist + len) / 8;
    uvs.push(0, v0, 1, v0, 0, v1, 1, v1);
    indices.push(vi, vi + 2, vi + 1, vi + 1, vi + 2, vi + 3);
    vi += 4;
    dist += len;
  }

  // joint discs
  const DISC = 8;
  for (let i = 1; i < points.length - 1; i++) {
    const [cx, cz] = points[i];
    if (cerca && !cerca(cx, cz, cx, cz)) continue;
    if (disco && !disco(cx, cz, half)) continue;
    const center = vi;
    positions.push(cx, y, cz);
    uvs.push(0.5, 0);
    vi++;
    for (let s = 0; s <= DISC; s++) {
      const a = (s / DISC) * Math.PI * 2;
      positions.push(cx + Math.cos(a) * half, y, cz + Math.sin(a) * half);
      uvs.push(0.5, 0);
      vi++;
      if (s > 0) indices.push(center, center + s, center + s + 1);
    }
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/** bordillo: cara vertical de piedra entre la calzada y la acera */
function curbGeometry(points, y0, y1, cerca = null) {
  const positions = [], indices = [];
  let vi = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1];
    if (Math.hypot(bx - ax, bz - az) < 0.05) continue;
    if (cerca && !cerca(ax, az, bx, bz)) continue;
    positions.push(ax, y0, az, bx, y0, bz, ax, y1, az, bx, y1, bz);
    indices.push(vi, vi + 1, vi + 2, vi + 1, vi + 3, vi + 2);
    vi += 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

function offsetPolyline(points, off) {
  const out = [];
  for (let i = 0; i < points.length; i++) {
    const [px, pz] = points[i];
    const [ax, az] = points[Math.max(0, i - 1)];
    const [bx, bz] = points[Math.min(points.length - 1, i + 1)];
    const dx = bx - ax, dz = bz - az;
    const len = Math.hypot(dx, dz) || 1;
    out.push([px + (-dz / len) * off, pz + (dx / len) * off]);
  }
  return out;
}

// thin continuous line ribbon (edge markings)
function lineGeometry(points, y, HW = 0.12, cerca = null) {
  const positions = [], indices = [];
  let vi = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1];
    const dx = bx - ax, dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) continue;
    if (cerca && !cerca(ax, az, bx, bz)) continue;
    const nx = -dz / len, nz = dx / len;
    positions.push(
      ax + nx * HW, y, az + nz * HW, ax - nx * HW, y, az - nz * HW,
      bx + nx * HW, y, bz + nz * HW, bx - nx * HW, y, bz - nz * HW,
    );
    indices.push(vi, vi + 2, vi + 1, vi + 1, vi + 2, vi + 3);
    vi += 4;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

export function polyShape(pts) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], -pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], -pts[i][1]);
  return shape;
}

export function flatPoly(pts, y, color) {
  let g;
  try { g = new THREE.ShapeGeometry(polyShape(pts)); } catch { return null; }
  g.rotateX(-Math.PI / 2);
  g.translate(0, y, 0);
  const c = new THREE.Color(color);
  const n = g.getAttribute('position').count;
  const cols = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  return g.toNonIndexed();
}

function centroid(pts) {
  let x = 0, z = 0;
  for (const [px, pz] of pts) { x += px; z += pz; }
  return [x / pts.length, z / pts.length];
}

function ringPath(pts) {
  const p = new THREE.Path();
  p.moveTo(pts[0][0], -pts[0][1]);
  for (let i = 1; i < pts.length; i++) p.lineTo(pts[i][0], -pts[i][1]);
  return p;
}

function buildSea(scene, map) {
  if (!map.sea) return null;
  const shape = polyShape(map.sea.outer);
  for (const h of map.sea.holes) shape.holes.push(ringPath(h));
  let g;
  try { g = new THREE.ShapeGeometry(shape); } catch { return null; }
  g.rotateX(-Math.PI / 2);
  g.translate(0, 0.15, 0);
  const mat = oceanMaterial(waterNormalTexture());
  // el agua se queda al nivel del mar aunque el terreno suba (terrain.js)
  mat.userData.terrain = 'level';
  const mesh = new THREE.Mesh(g, mat);
  mesh.receiveShadow = true;
  scene.add(mesh);
  // el Charco de San Ginés: misma agua que el mar
  const inland = map.inlandWater || [];
  for (const poly of inland) {
    let wg;
    try { wg = new THREE.ShapeGeometry(polyShape(poly)); } catch { continue; }
    wg.rotateX(-Math.PI / 2);
    wg.translate(0, 0.15, 0);
    const wm = new THREE.Mesh(wg, mat);
    wm.receiveShadow = true;
    scene.add(wm);
  }

  // fondo turquesa del bajío visto a través del agua junto a la costa
  const shallow = [lineGeometry(map.sea.outer, 0.155, 7)];
  for (const h of map.sea.holes) shallow.push(lineGeometry(h, 0.155, 7));
  for (const poly of inland) shallow.push(lineGeometry(poly, 0.155, 4));
  scene.add(new THREE.Mesh(
    mergeGeometries(shallow.map(x => x.toNonIndexed()), false),
    new THREE.MeshBasicMaterial({ color: 0x3fb2b0, transparent: true, opacity: 0.32, depthWrite: false, userData: { terrain: 'level' } })
  ));
  // espuma en la orilla
  const foam = [lineGeometry(map.sea.outer, 0.17, 0.6)];
  for (const h of map.sea.holes) foam.push(lineGeometry(h, 0.17, 0.6));
  for (const poly of inland) foam.push(lineGeometry(poly, 0.17, 0.35));
  const foamMat = new THREE.MeshBasicMaterial({ color: 0xf2fbff, transparent: true, opacity: 0.55, depthWrite: false, userData: { terrain: 'level' } });
  scene.add(new THREE.Mesh(mergeGeometries(foam.map(x => x.toNonIndexed()), false), foamMat));
  mat.userData.foamMat = foamMat;
  return mat;
}

function pointInPoly(poly, x, z) {
  let inn = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inn = !inn;
  }
  return inn;
}

/** ¿cae a menos de d metros del eje de alguna calle o pasarela? */
function nearRoad(roads, x, z, d) {
  for (const r of roads) {
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
      if (Math.min(ax, bx) - d > x || Math.max(ax, bx) + d < x || Math.min(az, bz) - d > z || Math.max(az, bz) + d < z) continue;
      const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
      if (Math.hypot(ax + dx * t - x, az + dz * t - z) < d + r.w / 2) return true;
    }
  }
  return false;
}

function buildBeaches(scene, map) {
  if (!map.beaches?.length) return;
  const bases = [];
  const group = new THREE.Group();
  const rng = (() => { let s = 777; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const POLE = new THREE.MeshStandardMaterial({ color: 0xe8e2d4, roughness: 0.5 });
  const CANVAS = [0xd94f3d, 0x2a6db5, 0xe0b520, 0x3e8a4f];

  map.beaches.forEach((b, bi) => {
    const g = flatPoly(b, 0.135, 0xd9d2c6);
    if (g) bases.push(g);
    // la del Reducto se monta aparte, con su gente (beach.js)
    if (bi === 0 && polyArea(b) > 2000) return;
    const xs = b.map(q => q[0]), zs = b.map(q => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const z0 = Math.min(...zs), z1 = Math.max(...zs);
    let placed = 0;
    for (let tries = 0; tries < 200 && placed < 9; tries++) {
      const x = x0 + rng() * (x1 - x0), z = z0 + rng() * (z1 - z0);
      if (!pointInPoly(b, x, z) || nearRoad(map.roads, x, z, 3.5)) continue;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.1, 6), POLE);
      pole.position.set(x, 1.15, z);
      pole.castShadow = true;
      // sombrilla de tela: cono bajo con 8 gajos
      const shade = new THREE.Mesh(
        new THREE.ConeGeometry(1.3, 0.38, 16, 1, true),
        new THREE.MeshStandardMaterial({ color: CANVAS[placed % CANVAS.length], roughness: 0.85, side: THREE.DoubleSide })
      );
      shade.position.set(x, 2.12, z);
      shade.castShadow = true;
      group.add(pole, shade);
      const towel = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.02, 1.7),
        new THREE.MeshStandardMaterial({ color: CANVAS[(placed + 2) % CANVAS.length], roughness: 0.95 })
      );
      towel.position.set(x + 1.1, 0.15, z + 0.4);
      towel.rotation.y = rng() * Math.PI;
      towel.receiveShadow = true;
      group.add(towel);
      placed++;
    }
  });
  if (bases.length) {
    const sand = arenaTex();
    const mesh = new THREE.Mesh(
      mergeGeometries(bases, false),
      matStd({ map: sand, roughness: 0.95, metalness: 0, vertexColors: true })
    );
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  scene.add(group);
}

function signedArea(pts) {
  let a = 0;
  for (let i = 0; i < pts.length - 1; i++) a += pts[i][0] * pts[i + 1][1] - pts[i + 1][0] * pts[i][1];
  return a / 2;
}

function polyArea(pts) {
  let a = 0;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    a += (pts[j][0] + pts[i][0]) * (pts[j][1] - pts[i][1]);
  }
  return Math.abs(a / 2);
}

function buildCastles(scene, map, colliders, extra = []) {
  const all = [...(map.castles || []), ...extra];
  if (!all.length) return;
  const stone = new THREE.Color(0xb09468);
  const walls = new WallBatch();
  const merlons = [];
  const roofs = [];
  const flags = new THREE.Group();

  for (const c of all) {
    const pts = c.p;
    const big = polyArea(pts) > 8000;
    const H = c.h || (big ? 3.2 : 6);
    colliders.addPolygon(pts);
    const out = signedArea(pts) >= 0 ? 1 : -1;

    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      if (len < 0.3) continue;
      const nx = out * (bz - az) / len, nz = -out * (bx - ax) / len;
      walls.quad(ax, az, bx, bz, 0, H, nx, nz, 0, len / 3, 0, H / 3, stone);
      const ux = (bx - ax) / len, uz = (bz - az) / len;
      for (let d = 0.8; d + 0.7 < len; d += 1.6) {
        const mg = new THREE.BoxGeometry(0.7, 0.55, 0.45);
        mg.rotateY(-Math.atan2(uz, ux));
        mg.translate(ax + ux * (d + 0.35), H + 0.27, az + uz * (d + 0.35));
        merlons.push(mg);
      }
    }
    if (!big) {
      const rg = flatPoly(pts, H, 0x94794f);
      if (rg) roofs.push(rg);
      const [cx, cz] = centroid(pts);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6),
        new THREE.MeshStandardMaterial({ color: 0x777777, metalness: 0.6, roughness: 0.4 }));
      pole.position.set(cx, H + 1.6, cz);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.7),
        new THREE.MeshStandardMaterial({ color: 0xc8452e, side: THREE.DoubleSide, roughness: 0.9 }));
      flag.position.set(cx + 0.68, H + 2.8, cz);
      flags.add(pole, flag);
    }
  }

  // sillería volcánica: reutiliza el ruido de la acera, teñido de piedra
  const stoneTex = piedraTex();
  const wallMesh = new THREE.Mesh(walls.geometry(),
    matPBR(stoneTex, { vertexColors: true, side: THREE.DoubleSide }, 3));
  wallMesh.castShadow = true;
  wallMesh.receiveShadow = true;
  scene.add(wallMesh);
  if (merlons.length) {
    const mm = new THREE.Mesh(mergeGeometries(merlons, false),
      new THREE.MeshStandardMaterial({ color: 0xa8906c, roughness: 0.95 }));
    mm.castShadow = true;
    mm.receiveShadow = true;
    scene.add(mm);
  }
  if (roofs.length) {
    scene.add(new THREE.Mesh(mergeGeometries(roofs, false),
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 })));
  }
  scene.add(flags);
}

const FUEL_BRANDS = {
  disa: ['#d40f1c', '#ffffff'],
  repsol: ['#ff7a00', '#003263'],
  shell: ['#fbce07', '#dd1d21'],
  bp: ['#009b3a', '#ffe200'],
  plenergy: ['#00a651', '#ffffff'],
  moeve: ['#00857d', '#e8f5f3'],
};

/** el punto más cercano de una calle con coches (no sendas ni peatonales) y su ancho */
function nearestRoadPoint(map, x, z) {
  let best = null;
  for (const r of map.roads) {
    if (r.path || r.ped || r.dirt || r.w < 6) continue;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
      if (l2 < 1) continue;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
      const px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
      if (!best || d < best.d) best = { px, pz, d, w: r.w };
    }
  }
  return best;
}

/**
 * (Version 234) Lo mismo que nearestRoadPoint, sin recorrer todas las calles en cada pregunta (se hacen miles para
 * colocar las gasolineras: más de un segundo de la carga). Los tramos van repartidos en casillas y se mira por anillos
 * alrededor del punto hasta que lo encontrado está más cerca que lo que queda sin mirar. Da el mismo tramo que antes:
 * entre dos igual de cerca, el primero del mapa.
 */
const CELDA_CALLES = 64;
function indiceCalles(map) {
  const tramos = [], celdas = new Map();
  let i0 = Infinity, i1 = -Infinity, j0 = Infinity, j1 = -Infinity, raro = false;
  for (const r of map.roads) {
    if (r.path || r.ped || r.dirt || r.w < 6) continue;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
      if (l2 < 1) continue;
      if (![ax, az, bx, bz].every(Number.isFinite)) { raro = true; continue; }
      const n = tramos.length;
      tramos.push([ax, az, dx, dz, l2, r.w]);
      const a0 = Math.floor(Math.min(ax, bx) / CELDA_CALLES), a1 = Math.floor(Math.max(ax, bx) / CELDA_CALLES);
      const b0 = Math.floor(Math.min(az, bz) / CELDA_CALLES), b1 = Math.floor(Math.max(az, bz) / CELDA_CALLES);
      for (let a = a0; a <= a1; a++) {
        for (let b = b0; b <= b1; b++) {
          const k = a + ',' + b;
          if (!celdas.has(k)) celdas.set(k, []);
          celdas.get(k).push(n);
        }
      }
      i0 = Math.min(i0, a0); i1 = Math.max(i1, a1); j0 = Math.min(j0, b0); j1 = Math.max(j1, b1);
    }
  }
  const visto = new Int32Array(tramos.length).fill(-1);
  let consulta = 0;
  return (x, z) => {
    // con algún punto sin número en el mapa, como antes (no debería pasar)
    if (raro || !Number.isFinite(x) || !Number.isFinite(z)) return nearestRoadPoint(map, x, z);
    const ci = Math.floor(x / CELDA_CALLES), cj = Math.floor(z / CELDA_CALLES);
    const tope = Math.max(ci - i0, i1 - ci, cj - j0, j1 - cj);
    let best = null, mejor = -1;
    consulta++;
    for (let k = 0; k <= tope; k++) {
      for (let a = ci - k; a <= ci + k; a++) {
        const borde = a === ci - k || a === ci + k;
        for (let b = cj - k; b <= cj + k; b += borde ? 1 : 2 * k || 1) {
          for (const n of celdas.get(a + ',' + b) || []) {
            if (visto[n] === consulta) continue;
            visto[n] = consulta;
            const [ax, az, dx, dz, l2, w] = tramos[n];
            const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
            const px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
            if (!best || d < best.d || (d === best.d && n < mejor)) { best = { px, pz, d, w }; mejor = n; }
          }
        }
      }
      // lo que queda sin mirar está a más de k casillas
      if (best && best.d <= k * CELDA_CALLES) break;
    }
    return best;
  };
}

function buildFuelStations(scene, map, colliders) {
  if (!map.fuel?.length) return;
  const calleCerca = indiceCalles(map);
  const group = new THREE.Group();
  const POST = new THREE.MeshStandardMaterial({ color: 0xd8d8d8, metalness: 0.6, roughness: 0.35 });
  const DARKM = new THREE.MeshStandardMaterial({ color: 0x15181c, roughness: 0.15, metalness: 0.2 });

  const bboxes = map.buildings.map(b => {
    const xs = b.p.map(q => q[0]), zs = b.p.map(q => q[1]);
    return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs), b.p];
  });
  // (Version 183) ni dentro de un edificio ni encima de la calzada de una calle (en Doctor Juan Negrín la marquesina
  // caía atravesada sobre las dos calles)
  const calz = new Calzada(map.roads);
  const insideBuilding = (x, z) => !!calz.roadAt(x, z, 0.3) || bboxes.some(([x0, x1, z0, z1, poly]) =>
    x > x0 && x < x1 && z > z0 && z < z1 && pointInPoly(poly, x, z));

  const placed = [];
  for (const f of map.fuel) {
    const dx = Math.sin(f.a), dz = Math.cos(f.a);
    let steps = 0;
    while (insideBuilding(f.x, f.z) && steps++ < 8) { f.x += dx * 2; f.z += dz * 2; }
    const fitsAt = (x, z, a) => {
      const c = Math.cos(a), s = Math.sin(a);
      return [[-6.6, -4.4], [6.6, -4.4], [-6.6, 4.4], [6.6, 4.4], [0, 0], [0, -4.4], [0, 4.4]]
        .every(([lx, lz]) => !insideBuilding(x + lx * c + lz * s, z - lx * s + lz * c));
    };
    // el nodo de OSM suele estar dentro de la tienda: se busca el solar libre más cercano junto a la calle,
    // con la marquesina paralela a la calzada y mirando a ella, para que no quede la versión de acera
    if (!fitsAt(f.x, f.z, f.a)) {
      let best = null;
      for (let r = 6; r <= 48 && !best; r += 3) {
        for (let k = 0; k < 24 && !best; k++) {
          const t = k / 24 * Math.PI * 2, x = f.x + Math.cos(t) * r, z = f.z + Math.sin(t) * r;
          const n = calleCerca(x, z);
          if (!n || n.d < n.w / 2 + 8.5 || n.d > n.w / 2 + 16) continue;
          const a = Math.atan2(n.px - x, n.pz - z);
          if (fitsAt(x, z, a) && !placed.some(([ox, oz]) => Math.hypot(ox - x, oz - z) < 16)) best = [x, z, a];
        }
      }
      if (best) [f.x, f.z, f.a] = best;
    }
    // si ni siquiera cabe el surtidor solo fuera de la calzada, no se pone (mejor nada que un surtidor en mitad de la calle)
    {
      const c0 = Math.cos(f.a), s0 = Math.sin(f.a);
      if ([[0, 0], [-2.2, 0], [2.2, 0], [2.4, 0.6]].some(([lx, lz]) => calz.roadAt(f.x + lx * c0 + lz * s0, f.z - lx * s0 + lz * c0, 0.3))) continue;
    }
    placed.push([f.x, f.z]);
    const cos = Math.cos(f.a), sin = Math.sin(f.a);
    const corner = (lx, lz) => [f.x + lx * cos + lz * sin, f.z - lx * sin + lz * cos];
    const canopyFits = [[-5.2, -3], [5.2, -3], [-5.2, 3], [5.2, 3], [0, 0]]
      .every(([lx, lz]) => { const [cx2, cz2] = corner(lx, lz); return !insideBuilding(cx2, cz2); });

    const st = new THREE.Group();
    const key = (f.brand || '').toLowerCase().replace(/[^a-z]/g, '');
    const [c1, c2] = FUEL_BRANDS[key] || ['#c8452e', '#ffffff'];

    if (canopyFits) {
      const canopy = new THREE.Mesh(new THREE.BoxGeometry(13, 0.5, 8.5),
        new THREE.MeshStandardMaterial({ color: 0xf2f2ee, roughness: 0.5 }));
      canopy.position.y = 4.6;
      canopy.castShadow = true;
      st.add(canopy);
      // plafones de luz bajo la marquesina
      const under = new THREE.Mesh(new THREE.PlaneGeometry(12, 7.6),
        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4e0, emissiveIntensity: 0.6 }));
      under.rotation.x = Math.PI / 2;
      under.position.y = 4.34;
      st.add(under);
      const band = new THREE.Mesh(new THREE.BoxGeometry(13.1, 0.34, 8.6),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(c1), roughness: 0.4 }));
      band.position.y = 4.36;
      st.add(band);
      for (const [px, pz] of [[-5.2, -3], [5.2, -3], [-5.2, 3], [5.2, 3]]) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 4.35, 10), POST);
        post.position.set(px, 2.18, pz);
        post.castShadow = true;
        st.add(post);
      }
    }
    for (const ix of canopyFits ? [-2.6, 2.6] : [0]) {
      const isle = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22, 1.3),
        new THREE.MeshStandardMaterial({ color: 0xbdbdb8, roughness: 0.8 }));
      isle.position.set(ix, 0.11, 0);
      st.add(isle);
      const pump = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.6, 0.55),
        new THREE.MeshStandardMaterial({ color: 0xe8e8e4, roughness: 0.35 }));
      pump.position.set(ix, 1.02, 0);
      pump.castShadow = true;
      st.add(pump);
      const pband = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.34, 0.57),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(c1), roughness: 0.35 }));
      pband.position.set(ix, 1.62, 0);
      st.add(pband);
      const screen = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.58), DARKM);
      screen.position.set(ix, 1.05, 0);
      st.add(screen);
    }
    const tc = document.createElement('canvas');
    tc.width = 256; tc.height = 512;
    const ctx = tc.getContext('2d');
    ctx.scale(2, 2);
    ctx.fillStyle = c1;
    ctx.fillRect(0, 0, 128, 256);
    ctx.fillStyle = c2;
    ctx.fillRect(8, 8, 112, 90);
    ctx.fillStyle = c1;
    let size = 30;
    const name = f.brand.toUpperCase();
    ctx.font = `bold ${size}px "Arial Narrow", Arial`;
    while (ctx.measureText(name).width > 104 && size > 12) {
      size -= 2;
      ctx.font = `bold ${size}px "Arial Narrow", Arial`;
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name, 64, 53);
    ctx.fillStyle = '#111';
    ctx.fillRect(10, 112, 108, 110);
    ctx.fillStyle = '#ffb21a';
    ctx.font = 'bold 26px "Courier New", monospace';
    ctx.fillText('1.39', 64, 140);
    ctx.fillText('1.02', 64, 190);
    const ttex = new THREE.CanvasTexture(tc);
    ttex.colorSpace = THREE.SRGBColorSpace;
    const totem = new THREE.Mesh(new THREE.BoxGeometry(1.5, 3.4, 0.4),
      new THREE.MeshStandardMaterial({ map: ttex, emissive: 0xffffff, emissiveMap: ttex, emissiveIntensity: 0.25, roughness: 0.3 }));
    totem.position.set(canopyFits ? 6.8 : 2.4, 1.9, canopyFits ? 3.4 : 0.6);
    totem.castShadow = true;
    st.add(totem);

    st.position.set(f.x, 0.14, f.z);
    st.rotation.y = f.a;
    group.add(st);
    colliders.addPolygon([[f.x - 2, f.z - 1], [f.x + 2, f.z - 1], [f.x + 2, f.z + 1], [f.x - 2, f.z + 1], [f.x - 2, f.z - 1]]);
  }
  scene.add(group);
}

function buildFountains(scene, map) {
  for (const [x, z] of map.fountains || []) {
    const g = new THREE.Group();
    const stone = new THREE.MeshStandardMaterial({ color: 0xcfc5b2, roughness: 0.85 });
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 2.5, 0.55, 32), stone);
    basin.position.y = 0.28;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.1, 32),
      new THREE.MeshPhysicalMaterial({ color: 0x2a6f86, roughness: 0.05, clearcoat: 1 }));
    water.position.y = 0.5;
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.3, 16), stone);
    column.position.y = 1.1;
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.6, 0.25, 24), stone);
    top.position.y = 1.8;
    g.add(basin, water, column, top);
    g.position.set(x, 0.12, z);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    scene.add(g);
  }
}

function buildShrubs(scene, map) {
  const spots = [];
  const rng = (() => { let s = 31337; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  for (const a of map.areas || []) {
    if (a.k !== 'park') continue;
    // el parque de Aniagua lleva sus propios matorrales, en sus parterres (buganvillas.js)
    if (a.p.length === 5 && Math.abs(a.p[0][0] + 749.01) < 0.6 && Math.abs(a.p[0][1] - 252.81) < 0.6) continue;
    const xs = a.p.map(q => q[0]), zs = a.p.map(q => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const z0 = Math.min(...zs), z1 = Math.max(...zs);
    const n = Math.min(14, Math.max(3, Math.round((x1 - x0) * (z1 - z0) / 250)));
    for (let k = 0; k < n * 3 && spots.filter(s => s[3] === a).length < n; k++) {
      const x = x0 + rng() * (x1 - x0), z = z0 + rng() * (z1 - z0);
      if (pointInPoly(a.p, x, z)) spots.push([x, z, 0.5 + rng() * 0.7, a]);
    }
  }
  for (const [x, z] of map.benches || []) {
    if (rng() < 0.3) spots.push([x + (rng() - 0.5) * 4, z + (rng() - 0.5) * 4, 0.4 + rng() * 0.4, null]);
  }
  if (!spots.length) return;
  // arbusto: icosaedro deformado (silueta irregular, no una bola)
  const geo = new THREE.IcosahedronGeometry(1, 2);
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    const k = 0.82 + Math.sin(pos.getX(i) * 9.1 + pos.getZ(i) * 5.3) * 0.1 + Math.cos(pos.getY(i) * 11.7) * 0.08;
    pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * k * 0.78, pos.getZ(i) * k);
  }
  geo.computeVertexNormals();
  const mesh = new THREE.InstancedMesh(geo,
    new THREE.MeshStandardMaterial({ color: 0x41682f, roughness: 0.9, flatShading: true }), spots.length);
  const m = new THREE.Matrix4();
  spots.forEach(([x, z, s], i) => {
    m.makeScale(s, s, s);
    m.setPosition(x, s * 0.6 + 0.1, z);
    mesh.setMatrixAt(i, m);
  });
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  scene.add(mesh);
}

function buildTrafficLights(scene, map) {
  const spots = [];
  const key = p => Math.round(p[0]) + ',' + Math.round(p[1]);
  const degree = new Map();
  for (const r of map.roads) {
    if (r.ped || r.dirt || r.p.length < 2) continue;
    for (const e of [r.p[0], r.p[r.p.length - 1]]) {
      degree.set(key(e), (degree.get(key(e)) || 0) + 1);
    }
  }
  for (const r of map.roads) {
    if (r.ped || !r.major || r.p.length < 2 || spots.length > 130) continue;
    for (const end of [0, 1]) {
      const e = end === 0 ? r.p[0] : r.p[r.p.length - 1];
      if ((degree.get(key(e)) || 0) < 3) continue;
      const n = end === 0 ? r.p[1] : r.p[r.p.length - 2];
      const dx = n[0] - e[0], dz = n[1] - e[1];
      const len = Math.hypot(dx, dz);
      if (len < 8) continue;
      const ux = dx / len, uz = dz / len;
      spots.push([e[0] + ux * 4.2 - uz * (r.w / 2 + 0.7), e[1] + uz * 4.2 + ux * (r.w / 2 + 0.7), Math.atan2(-ux, -uz)]);
    }
  }
  if (!spots.length) return;

  const poleGeo = new THREE.CylinderGeometry(0.06, 0.07, 3.1, 10);
  const poles = new THREE.InstancedMesh(poleGeo,
    new THREE.MeshStandardMaterial({ color: 0x3a3f45, metalness: 0.6, roughness: 0.45 }), spots.length);

  const c = document.createElement('canvas');
  c.width = 64; c.height = 192;
  const ctx = c.getContext('2d');
  ctx.scale(2, 2);
  ctx.fillStyle = '#1a1d20';
  ctx.fillRect(0, 0, 32, 96);
  for (const [i, col] of [['#5a1a14'], ['#5a4a14'], ['#43e05a']].entries()) {
    ctx.fillStyle = col[0];
    ctx.beginPath();
    ctx.arc(16, 18 + i * 30, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  const headTex = new THREE.CanvasTexture(c);
  headTex.colorSpace = THREE.SRGBColorSpace;
  const headGeo = new THREE.BoxGeometry(0.26, 0.78, 0.26);
  const heads = new THREE.InstancedMesh(headGeo,
    new THREE.MeshStandardMaterial({ map: headTex, emissive: 0xffffff, emissiveMap: headTex, emissiveIntensity: 0.9, roughness: 0.3 }), spots.length);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  spots.forEach(([x, z, rot], i) => {
    q.setFromAxisAngle(up, rot);
    m.compose(new THREE.Vector3(x, 1.55, z), q, new THREE.Vector3(1, 1, 1));
    poles.setMatrixAt(i, m);
    m.compose(new THREE.Vector3(x, 3.4, z), q, new THREE.Vector3(1, 1, 1));
    heads.setMatrixAt(i, m);
  });
  poles.castShadow = heads.castShadow = true;
  scene.add(poles, heads);
}

const SIGN_STYLE = {
  super: ['#1d7a3e', '#ffffff'],
  food: ['#b03a26', '#fdf3e3'],
  pharma: ['#0e7a4a', '#eafff3'],
  bank: ['#1d3a6b', '#e8eefc'],
  retail: ['#31536b', '#f2ede2'],
  tech: ['#c46a1b', '#fff6e8'],
  gen: ['#3f5666', '#eef2f0'],
};

// real business names from OSM painted onto facade signs
// (Version 215) antes iban todos en UNA textura de 2048 px de ancho: con ~1.400 rótulos medía 2048x25344 y la
// tarjeta gráfica la encogía (rótulos borrosos; en el móvil mucho peor). Ahora se reparten en páginas de como
// mucho 4096 px por lado (o el máximo de la tarjeta si es menor), con una malla por página: 4 mallas en el PC.
// Cada rótulo conserva su casilla de 512x72 en el PC. En el móvil la casilla es de 256x36 (la mitad, como
// la dejaba la tarjeta del móvil antes de la Versión 214) para no comerse la memoria: así cabe en 1 página.
const SIGN_CELL = { w: 512, h: 72 };
const SIGN_TEX_MAX = 4096;

function buildSigns(map, scene, renderer) {
  if (!(map.signs || []).length) return;
  // ordenados de oeste a este: cada página es una franja del mapa y la cámara descarta las que no ve
  const signs = map.signs.slice().sort((a, b) => a.x - b.x);
  const k = isTouchDevice() ? 0.5 : 1;
  const cw = SIGN_CELL.w * k, ch = SIGN_CELL.h * k;
  const maxTex = Math.min(SIGN_TEX_MAX, renderer ? renderer.capabilities.maxTextureSize : SIGN_TEX_MAX);
  const cols = Math.max(1, Math.floor(maxTex / cw));
  const rowsMax = Math.max(1, Math.floor(maxTex / ch));
  // mismo reparto en todas las páginas (franjas parecidas, sin una última casi vacía)
  const pages = Math.ceil(signs.length / (cols * rowsMax));
  const perPage = Math.ceil(signs.length / pages);
  for (let i = 0; i < signs.length; i += perPage) {
    const page = signs.slice(i, i + perPage);
    // si caben en menos columnas (pocas), la página se estrecha
    const pc = Math.min(cols, page.length);
    const tex = signPageTexture(page, pc, Math.ceil(page.length / pc), cw, ch, k);
    scene.add(signPageMesh(page, pc, tex));
  }
}

// pinta una página de rótulos: cada uno en su casilla (se dibuja a tamaño 512x72 y se escala con k)
function signPageTexture(page, cols, rows, cw, ch, k) {
  const CW = SIGN_CELL.w, CH = SIGN_CELL.h;
  const canvas = document.createElement('canvas');
  canvas.width = cols * cw;
  canvas.height = rows * ch;
  const ctx = canvas.getContext('2d');
  page.forEach((s, i) => {
    ctx.setTransform(k, 0, 0, k, (i % cols) * cw, Math.floor(i / cols) * ch);
    const [bg, fg] = SIGN_STYLE[s.k] || SIGN_STYLE.gen;
    const grad = ctx.createLinearGradient(0, 0, 0, CH);
    grad.addColorStop(0, bg);
    grad.addColorStop(1, shade(bg, -0.25));
    ctx.fillStyle = grad;
    ctx.fillRect(2, 2, CW - 4, CH - 4);
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(2, 2, CW - 4, 6);
    ctx.fillStyle = fg;
    let size = 38;
    let name = s.name.toUpperCase();
    if (name.length > 36) name = name.slice(0, 35) + '…';      // la letra ya se encoge hasta caber (Version 210)
    ctx.font = `bold ${size}px "Arial Narrow", Arial, sans-serif`;
    while (ctx.measureText(name).width > CW - 40 && size > 16) {
      size -= 2;
      ctx.font = `bold ${size}px "Arial Narrow", Arial, sans-serif`;
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 3 * k;
    ctx.fillText(name, CW / 2, CH / 2 + 2);
    ctx.shadowBlur = 0;
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// la malla de una página: cajón de rótulo con grosor (no una pegatina plana), 12 vértices por rótulo
function signPageMesh(page, cols, tex) {
  const rows = Math.ceil(page.length / cols);
  const pw = tex.image.width, ph = tex.image.height;
  const sx = pw / cols / SIGN_CELL.w, sy = ph / rows / SIGN_CELL.h;   // escala de la casilla (1 en el PC, 0,5 en el móvil)
  // (Version 214) D = 0.30: el frente del rótulo queda a 0,35 m de la pared, por delante de las fachadas dibujadas
  // (fachadasDibujadas/index.js las pega a 0,05 m, o a 0,15 m por delante de la cornisa) para que no lo tapen.
  const W = 3.6, H = 0.55, Y = 2.62, D = 0.30;
  const positions = [], uvs = [], normals = [], indices = [];
  let vi = 0;
  const quad = (p, uv, n) => {
    positions.push(...p);
    uvs.push(...uv);
    for (let q = 0; q < 4; q++) normals.push(...n);
    indices.push(vi, vi + 1, vi + 2, vi + 1, vi + 3, vi + 2);
    vi += 4;
  };
  page.forEach((s, i) => {
    const tx = s.nz, tz = -s.nx;
    const ox = s.x + s.nx * (0.05 + D), oz = s.z + s.nz * (0.05 + D);
    const bx = s.x + s.nx * 0.05, bz = s.z + s.nz * 0.05;
    const u0 = (i % cols) / cols, u1 = u0 + 1 / cols;
    const v1 = 1 - Math.floor(i / cols) / rows, v0 = v1 - 1 / rows;
    quad([
      ox - tx * W / 2, Y - H / 2, oz - tz * W / 2,
      ox + tx * W / 2, Y - H / 2, oz + tz * W / 2,
      ox - tx * W / 2, Y + H / 2, oz - tz * W / 2,
      ox + tx * W / 2, Y + H / 2, oz + tz * W / 2,
    ], [u0, v0, u1, v0, u0, v1, u1, v1], [s.nx, 0, s.nz]);
    // canto superior e inferior (color del borde de la casilla, unos píxeles hacia dentro)
    const ue = u0 + 6 * sx / pw, vt = v1 - 16 * sy / ph, vb = v0 + 6 * sy / ph;
    quad([
      bx - tx * W / 2, Y + H / 2, bz - tz * W / 2,
      bx + tx * W / 2, Y + H / 2, bz + tz * W / 2,
      ox - tx * W / 2, Y + H / 2, oz - tz * W / 2,
      ox + tx * W / 2, Y + H / 2, oz + tz * W / 2,
    ], [ue, vt, ue, vt, ue, vt, ue, vt], [0, 1, 0]);
    quad([
      ox - tx * W / 2, Y - H / 2, oz - tz * W / 2,
      ox + tx * W / 2, Y - H / 2, oz + tz * W / 2,
      bx - tx * W / 2, Y - H / 2, bz - tz * W / 2,
      bx + tx * W / 2, Y - H / 2, bz + tz * W / 2,
    ], [ue, vb, ue, vb, ue, vb, ue, vb], [0, -1, 0]);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeBoundingSphere();
  // rótulos retroiluminados: brillan solos por la noche
  const mat = new THREE.MeshStandardMaterial({
    map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.12,
    roughness: 0.35, metalness: 0.0, side: THREE.DoubleSide,
  });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uGlow = windowGlow;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uGlow;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= 1.0 + uGlow * 9.0;');
  };
  const mesh = new THREE.Mesh(g, mat);
  mesh.name = 'rotulos';
  mesh.castShadow = true;
  return mesh;
}

function shade(hex, k) {
  const c = new THREE.Color(hex);
  c.offsetHSL(0, 0, k * 0.5);
  return '#' + c.getHexString();
}

function buildStreetlights(map) {
  const spots = [];
  // (Version 134) una farola no se pone si cae en la calzada de otra calle: en las carreteras de dos calzadas
  // pegadas (la del Cabildo) salían farolas plantadas en mitad del asfalto, sobre la raya doble
  const calz = new Calzada(map.roads);
  for (const r of map.roads) {
    if (!r.major) continue;
    let acc = 0, side = 1;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
      const dx = bx - ax, dz = bz - az;
      const len = Math.hypot(dx, dz) || 0.001;
      let d = 28 - acc;
      while (d < len) {
        const t = d / len;
        const off = (r.w / 2 + 1.1) * side;
        // ángulo hacia la calzada para el brazo de la farola
        const lx = ax + dx * t + (-dz / len) * off, lz = az + dz * t + (dx / len) * off;
        // (Version 196) ni debajo del tablero de un puente (la farola lo atravesaba) ni en la cuesta de una zanja
        if (!calz.roadAt(lx, lz, 0.3, r) && !bajoTablero(lx, lz) && !enTalud(lx, lz, 0.5, true)) spots.push([lx, lz, Math.atan2(dx / len * side, dz / len * side)]);
        side = -side;
        d += 28;
      }
      acc = (acc + len) % 28;
      if (spots.length > 900) break;
    }
    if (spots.length > 900) break;
  }

  const group = new THREE.Group();
  const H = 6.2;
  // báculo: fuste cónico + brazo curvo hacia la calzada
  const fuste = new THREE.CylinderGeometry(0.06, 0.1, H, 10);
  fuste.translate(0, H / 2, 0);
  const brazo = new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0, H - 0.3, 0), new THREE.Vector3(0, H + 0.25, 0), new THREE.Vector3(1.3, H + 0.15, 0)), 8, 0.045, 6);
  const base = new THREE.CylinderGeometry(0.16, 0.18, 0.6, 10);
  base.translate(0, 0.3, 0);
  const poleGeo = mergeGeometries([fuste.toNonIndexed(), brazo.toNonIndexed(), base.toNonIndexed()], false);
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x3f454b, metalness: 0.7, roughness: 0.4 });
  const poles = new THREE.InstancedMesh(poleGeo, poleMat, spots.length);
  const headGeo = new THREE.BoxGeometry(0.62, 0.1, 0.26);
  headGeo.translate(1.45, H + 0.1, 0);
  const headMat = new THREE.MeshStandardMaterial({
    color: 0x2e3338, emissive: 0xffe8a8, emissiveIntensity: 0, metalness: 0.3, roughness: 0.4,
  });
  const heads = new THREE.InstancedMesh(headGeo, headMat, spots.length);
  // charco de luz en el suelo (se mezcla aditivamente por la noche)
  const glowGeo = new THREE.CircleGeometry(4.2, 24);
  const gc = document.createElement('canvas');
  gc.width = gc.height = 128;
  const gctx = gc.getContext('2d');
  const gg = gctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gg.addColorStop(0, 'rgba(255,255,255,1)');
  gg.addColorStop(0.45, 'rgba(255,255,255,0.45)');
  gg.addColorStop(1, 'rgba(255,255,255,0)');
  gctx.fillStyle = gg;
  gctx.fillRect(0, 0, 128, 128);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0xffc878, map: new THREE.CanvasTexture(gc), transparent: true, opacity: 0,
    depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const glows = new THREE.InstancedMesh(glowGeo, glowMat, spots.length);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const flat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
  spots.forEach(([x, z, a], i) => {
    q.setFromAxisAngle(up, a);
    m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(1, 1, 1));
    poles.setMatrixAt(i, m);
    heads.setMatrixAt(i, m);
    const hx = x + Math.cos(a) * 1.45, hz = z - Math.sin(a) * 1.45;
    // (Version 183) sin charco si queda a caballo del borde de una zanja: se doblaba por la pared como una cuña blanca
    const k = aCaballoZanja(hx, hz, 4.2) ? 0 : 1;
    m.compose(new THREE.Vector3(hx, 0.21, hz), flat, new THREE.Vector3(k, k, k));
    glows.setMatrixAt(i, m);
  });
  poles.castShadow = true;
  group.add(poles, heads, glows);

  // luz real de las farolas más cercanas al jugador: un juego fijo de focos
  // que se recolocan (el número de luces no cambia, así no se recompila nada)
  const lampPos = spots.map(([x, z, a]) => [x + Math.cos(a) * 1.45, z - Math.sin(a) * 1.45]);
  const pool = [];
  // cada foco lo paga todo píxel iluminado (también de día, con intensidad 0): en el móvil, solo dos
  for (let i = 0; i < (isTouchDevice() ? 2 : 6); i++) {
    const s = new THREE.SpotLight(0xffc98a, 0, 34, 1.15, 0.75, 1.5);
    s.position.set(0, -50, 0);
    s.target.position.set(0, -60, 0);
    group.add(s, s.target);
    pool.push(s);
  }
  let tick = 0;
  // groundY(x, z): cuánto sube el suelo ahí respecto al jugador (las cuestas de Argana y Honda); si
  // no se pasa, el foco se queda a la altura de una farola en llano
  group.userData.updateLamps = (px, pz, night, dt, groundY = null) => {
    const on = THREE.MathUtils.smoothstep(night, 0.04, 0.3);
    tick -= dt;
    if (tick <= 0 && on > 0) {
      tick = 0.4;
      const near = lampPos
        .map((p, i) => [Math.hypot(p[0] - px, p[1] - pz), i])
        .sort((a, b) => a[0] - b[0])
        .slice(0, pool.length);
      near.forEach(([, i], k) => {
        const [lx, lz] = lampPos[i];
        const dy = groundY ? groundY(lx, lz) : 0;
        pool[k].position.set(lx, H - 0.05 + dy, lz);
        pool[k].target.position.set(lx, dy, lz);
        pool[k].target.updateMatrixWorld();
      });
    }
    for (const s of pool) s.intensity = on * 140;
    // los 900 discos de luz del suelo no se dibujan de día (con opacidad 0 seguían costando)
    glows.visible = on > 0.01;
  };
  group.userData.headMat = headMat;
  group.userData.glowMat = glowMat;
  group.userData.spots = spots;
  group.userData.lampPos = lampPos;   // (Version 215) para que un barrio añada sus farolas a las de los focos (tahicheFarolas.js)
  return group;
}

function dashGeometry(points, y, cerca = null) {
  const positions = [], indices = [];
  let vi = 0;
  const DASH = 3, GAP = 4, HW = 0.07;
  for (let i = 0; i < points.length - 1; i++) {
    const [ax, az] = points[i], [bx, bz] = points[i + 1];
    const dx = bx - ax, dz = bz - az;
    const len = Math.hypot(dx, dz);
    if (len < DASH) continue;
    if (cerca && !cerca(ax, az, bx, bz)) continue;
    const ux = dx / len, uz = dz / len;
    const nx = -uz, nz = ux;
    for (let d = 1; d + DASH < len; d += DASH + GAP) {
      const x0 = ax + ux * d, z0 = az + uz * d;
      const x1 = ax + ux * (d + DASH), z1 = az + uz * (d + DASH);
      positions.push(
        x0 + nx * HW, y, z0 + nz * HW, x0 - nx * HW, y, z0 - nz * HW,
        x1 + nx * HW, y, z1 + nz * HW, x1 - nx * HW, y, z1 - nz * HW,
      );
      indices.push(vi, vi + 2, vi + 1, vi + 1, vi + 2, vi + 3);
      vi += 4;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

const PALETTES = {
  res: [[1, 1, 0.98], [0.99, 0.97, 0.92], [1, 0.99, 0.96], [0.96, 0.94, 0.88], [0.85, 0.95, 1], [1, 0.9, 0.76], [0.8, 0.93, 1], [1, 0.86, 0.68], [0.87, 1, 0.88], [1, 0.82, 0.8], [0.95, 0.88, 1]],
  gen: [[0.98, 0.93, 0.82], [0.92, 0.86, 0.74], [1, 0.96, 0.86], [0.86, 0.84, 0.78], [1, 0.88, 0.7], [0.85, 0.94, 0.98]],
  industrial: [[0.78, 0.79, 0.81], [0.72, 0.74, 0.77], [0.85, 0.83, 0.78]],
  church: [[1, 0.94, 0.8]],
};

const FLOOR_H = 3.0;
const WINDOW_W = 4.0;
const ATLAS_W = 16.0; // ground-floor atlas covers 16m (4 cells of 4m)

class WallBatch {
  constructor() {
    this.positions = []; this.normals = []; this.uvs = []; this.cols = []; this.indices = [];
    this.vi = 0;
  }
  quad(ax, az, bx, bz, y0, y1, nx, nz, u0, u1, v0, v1, color) {
    this.positions.push(ax, y0, az, bx, y0, bz, ax, y1, az, bx, y1, bz);
    for (let k = 0; k < 4; k++) {
      this.normals.push(nx, 0, nz);
      this.cols.push(color.r, color.g, color.b);
    }
    this.uvs.push(u0, v0, u1, v0, u0, v1, u1, v1);
    // orden de vértices coherente con la normal: la cara delantera mira hacia (nx, nz)
    // (los contornos de OSM vienen en los dos sentidos; si no, una de cada diez
    // casas salía con las paredes del revés, negras)
    const v = this.vi;
    if ((bz - az) * nx - (bx - ax) * nz >= 0) this.indices.push(v, v + 2, v + 1, v + 1, v + 2, v + 3);
    else this.indices.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
    this.vi += 4;
  }
  /** da la vuelta a las caras del último cuadrilátero */
  flipLast() {
    const n = this.indices.length;
    const [a, b, c, d, e, f] = this.indices.slice(n - 6);
    this.indices.splice(n - 6, 6, a, c, b, d, f, e);
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.normals, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uvs, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.cols, 3));
    g.setIndex(this.indices);
    return g;
  }
}

/** (Version 247) a pasos (pasosMundo): un `yield` cada 40 edificios */
function* buildBuildings(map, colliders, scene) {
  const roofGeoms = [];
  // plantas de ventanas: tres fachadas distintas (verde con balcón, azul con reja, madera) repartidas
  // por manzana, para que la ciudad no salga con la misma ventana en todas partes
  const uppers = [new WallBatch(), new WallBatch(), new WallBatch()];
  const parapet = new WallBatch(); // remate de azotea
  const cornice = new WallBatch(); // cornisa saliente sobre la planta baja
  const bands = { shop: new WallBatch(), shop2: new WallBatch(), res: new WallBatch(), ind: new WallBatch() };
  // zona piloto del Charco de San Ginés: casas blancas con carpintería azul (o verde) y zócalo de piedra
  markZones(map);
  const charco = zone('charco');
  const zoneBands = { b: new WallBatch(), g: new WallBatch() };
  const zoneUpper = { b: new WallBatch(), g: new WallBatch(), k: new WallBatch() };
  const color = new THREE.Color();
  const pcolor = new THREE.Color();
  const roof = new THREE.Color();
  const white = new THREE.Color(1, 1, 0.97);

  const isletCastles = [];
  const SG = [171, 1300];
  const sgHoles = (map.sea?.holes || []).filter(h => {
    const [hx, hz] = centroid(h);
    return Math.hypot(hx - SG[0], hz - SG[1]) < 250;
  });
  let nEdif = 0;
  for (const b of map.buildings) {
    if (++nEdif % 15 === 0) yield 'edificios';
    const pts = b.p;
    colliders.addPolygon(pts);
    if (b.skip) continue;   // tiene su propio modelo (la iglesia de San Ginés)

    if (sgHoles.length) {
      const [bcx, bcz] = centroid(pts);
      if (sgHoles.some(h => pointInPoly(h, bcx, bcz))) {
        isletCastles.push({ name: 'Castillo de San Gabriel', p: pts, h: Math.max(b.h, 5) });
        continue;
      }
    }

    if (b.c) {
      roof.setRGB(b.c[0] / 255, b.c[1] / 255, b.c[2] / 255).convertSRGBToLinear();
      color.copy(roof).lerp(white, 0.62);
    } else {
      const pal = PALETTES[b.k] || PALETTES.gen;
      const base = pal[Math.floor(Math.abs(pts[0][0] * 7 + pts[0][1] * 13)) % pal.length];
      color.setRGB(base[0], base[1], base[2]);
      roof.copy(color).multiplyScalar(0.82);
    }
    if (b.f) {
      color.setRGB(b.f[0] / 255, b.f[1] / 255, b.f[2] / 255).convertSRGBToLinear().lerp(white, 0.25);
    }
    const hash = Math.abs(Math.sin(pts[0][0] * 12.9898 + pts[0][1] * 78.233) * 43758.5453) % 1;
    const inCharco = b.zone === 'charco';
    const tone = inCharco ? (hash < charco.carpentry.blueShare ? 'b' : 'g') : null;
    if (inCharco) {
      const wc = charco.walls.colors[Math.floor(hash * 97) % charco.walls.colors.length];
      color.setRGB(wc[0] / 255, wc[1] / 255, wc[2] / 255).convertSRGBToLinear();
    }
    // Calle Real: blancos, cremas, beiges y piedra clara (vídeo de referencia 2020)
    if (b.zone === 'real') {
      const rc = zone('real').walls.colors;
      const wc = rc[Math.floor(hash * 89) % rc.length];
      color.setRGB(wc[0] / 255, wc[1] / 255, wc[2] / 255).convertSRGBToLinear();
    }

    const hasUpper = b.h > 4.5;
    const hb = hasUpper ? FLOOR_H : b.h;
    const shopBand = (hash * 13) % 1 < 0.55 ? bands.shop : bands.shop2;
    const ground = inCharco ? zoneBands[tone] : b.s ? shopBand : (b.k === 'industrial' ? bands.ind : bands.res);
    // un tercio de las casas azules lleva balcón de madera pintado (vídeo de referencia 2020)
    const balcony = inCharco && tone === 'b' && (hash * 7.3) % 1 < 0.38;
    const upperB = inCharco ? zoneUpper[balcony ? 'k' : tone] : uppers[Math.floor(hash * 31) % 3];
    const atlasShift = (Math.abs(Math.floor(pts[0][0] * 3 + pts[0][1] * 5)) % 4) * 4;
    // OSM mezcla polígonos horarios y antihorarios: la normal siempre hacia fuera
    const out = signedArea(pts) >= 0 ? 1 : -1;
    // soportales: tramos sin la pared del bajo (el modelo propio pone lo que va debajo), [[ax, az, bx, bz]]
    const same = (o, ax, az, bx, bz) => (Math.hypot(o[0] - ax, o[1] - az) < 0.05 && Math.hypot(o[2] - bx, o[3] - bz) < 0.05)
      || (Math.hypot(o[0] - bx, o[1] - bz) < 0.05 && Math.hypot(o[2] - ax, o[3] - az) < 0.05);
    let run = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
      const len = Math.hypot(bx - ax, bz - az);
      if (len < 0.05) continue;
      const nx = out * (bz - az) / len, nz = -out * (bx - ax) / len;

      if (!b.openGround?.some(o => same(o, ax, az, bx, bz))) {
        ground.quad(ax, az, bx, bz, 0, hb, nx, nz,
          (run + atlasShift) / ATLAS_W, (run + atlasShift + len) / ATLAS_W, 0, 1, color);
      }

      if (hasUpper) {
        const rows = Math.max(1, Math.round((b.h - hb) / FLOOR_H));
        upperB.quad(ax, az, bx, bz, hb, b.h, nx, nz,
          run / WINDOW_W, (run + len) / WINDOW_W, 0, rows, color);
        // cornisa: banda que sobresale 12 cm entre planta baja y primera
        const o = 0.12;
        pcolor.copy(color).multiplyScalar(0.96);
        cornice.quad(ax + nx * o, az + nz * o, bx + nx * o, bz + nz * o, hb - 0.08, hb + 0.14, nx, nz, 0, 1, 0, 1, pcolor);
        cornice.quad(ax, az, bx, bz, hb + 0.14, hb + 0.14, 0, 0, 0, 1, 0, 1, pcolor);
        cornice.positions.splice(-12, 12,
          ax, hb + 0.14, az, bx, hb + 0.14, bz, ax + nx * o, hb + 0.14, az + nz * o, bx + nx * o, hb + 0.14, bz + nz * o);
        cornice.normals.splice(-12, 12, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
        // la cara de arriba de la cornisa, mirando al cielo
        if (nz * (bx - ax) - nx * (bz - az) < 0) cornice.flipLast();
      }
      pcolor.copy(color).multiplyScalar(0.92);
      parapet.quad(ax, az, bx, bz, b.h, b.h + 0.6, nx, nz, 0, 1, 0, 1, pcolor);
      // cara interior del pretil (se ve desde edificios más altos)
      parapet.quad(bx - nx * 0.2, bz - nz * 0.2, ax - nx * 0.2, az - nz * 0.2, b.h, b.h + 0.6, -nx, -nz, 0, 1, 0, 1, pcolor);
      run += len;
    }

    const shape = new THREE.Shape();
    shape.moveTo(pts[0][0], -pts[0][1]);
    for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], -pts[i][1]);
    let rg;
    try { rg = new THREE.ShapeGeometry(shape); } catch { continue; }
    rg.rotateX(-Math.PI / 2);
    rg.translate(0, b.h, 0);
    const rc = rg.getAttribute('position').count;
    const rcols = new Float32Array(rc * 3);
    for (let i = 0; i < rc; i++) {
      rcols[i * 3] = roof.r; rcols[i * 3 + 1] = roof.g; rcols[i * 3 + 2] = roof.b;
    }
    rg.setAttribute('color', new THREE.BufferAttribute(rcols, 3));
    roofGeoms.push(rg.toNonIndexed());
  }

  const facades = fachadasTex();
  uppers.forEach((batch, i) => {
    if (!batch.vi) return;
    const upperMat = matPBR(facades[i], { vertexColors: true, side: THREE.DoubleSide, emissive: 0x000000 }, 2.2);
    addWindowLights(upperMat, 0.45, 1.8);
    const upperMesh = new THREE.Mesh(batch.geometry(), upperMat);
    upperMesh.castShadow = true;
    upperMesh.receiveShadow = true;
    scene.add(upperMesh);
  });

  const parapetMesh = new THREE.Mesh(
    parapet.geometry(),
    matStd({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.92 })
  );
  parapetMesh.castShadow = true;
  parapetMesh.receiveShadow = true;
  scene.add(parapetMesh);

  if (cornice.vi) {
    const corniceMesh = new THREE.Mesh(cornice.geometry(),
      matStd({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.85 }));
    corniceMesh.castShadow = true;
    corniceMesh.receiveShadow = true;
    scene.add(corniceMesh);
  }

  if (zoneUpper.k.vi) {
    const m = new THREE.Mesh(zoneUpper.k.geometry(), matPBR(charcoBalconTex(charco.carpentry), { vertexColors: true, side: THREE.DoubleSide, emissive: 0x000000 }, 2.2));
    addWindowLights(m.material, 0.45, 1.8);
    m.castShadow = m.receiveShadow = true;
    scene.add(m);
  }
  for (const t of ['b', 'g']) {
    const green = t === 'g';
    if (zoneBands[t].vi) {
      const m = new THREE.Mesh(zoneBands[t].geometry(), matPBR(charcoBajoTex(charco.carpentry, green), { vertexColors: true, side: THREE.DoubleSide, emissive: 0x000000 }, 1.6));
      addWindowLights(m.material, 0.3, 0.9);
      m.castShadow = m.receiveShadow = true;
      scene.add(m);
    }
    if (zoneUpper[t].vi) {
      const m = new THREE.Mesh(zoneUpper[t].geometry(), matPBR(charcoFachadaTex(charco.carpentry, green), { vertexColors: true, side: THREE.DoubleSide, emissive: 0x000000 }, 2.2));
      addWindowLights(m.material, 0.45, 1.8);
      m.castShadow = m.receiveShadow = true;
      scene.add(m);
    }
  }

  const strips = bajosTex();
  for (const key of ['shop', 'shop2', 'res', 'ind']) {
    if (!bands[key].vi) continue;
    const shop = key.startsWith('shop');
    const mat = matPBR(strips[key], { vertexColors: true, side: THREE.DoubleSide, emissive: 0x000000 }, 1.6);
    // escaparates encendidos al anochecer (casi todos los comercios)
    addWindowLights(mat, shop ? 0.85 : 0.35, shop ? 0.45 : 0.9);
    const mesh = new THREE.Mesh(bands[key].geometry(), mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // azoteas: grava/hormigón con algo de textura
  if (!roofGeoms.length) return isletCastles;
  yield 'fachadas';
  const roofs = new THREE.Mesh(
    mergeGeometries(roofGeoms, false),
    matPBR(azoteaTex(4), { vertexColors: true }, 0.8)
  );
  roofs.castShadow = true;
  roofs.receiveShadow = true;
  scene.add(roofs);
  return isletCastles;
}

function buildPalms(map) {
  const spots = [];
  const rng = (() => { let s = 1234; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();

  for (const [x, z] of map.trees || []) {
    spots.push([x, z, 5 + rng() * 3, rng() * Math.PI * 2]);
  }
  for (const a of map.areas || []) {
    if (a.k !== 'park') continue;
    const xs = a.p.map(q => q[0]), zs = a.p.map(q => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const z0 = Math.min(...zs), z1 = Math.max(...zs);
    const n = Math.min(10, Math.max(2, Math.round((x1 - x0) * (z1 - z0) / 400)));
    for (let k = 0; k < n; k++) {
      spots.push([x0 + rng() * (x1 - x0), z0 + rng() * (z1 - z0), 4 + rng() * 3, rng() * Math.PI * 2]);
    }
  }

  // fila de palmeras del paseo del Charco (vídeo de referencia 2020, min. 11:00–13:15 y 18:15)
  for (const [x, z] of charcoPromenade(map).palms) spots.push([x, z, 6 + rng() * 2.5, rng() * Math.PI * 2]);
  // palmeras puestas a mano (la Plaza de Las Palmas); sin gastar azar, para no mover las demás
  for (const [x, z, h = 7, a = 0] of map.extraPalms || []) spots.push([x, z, h, a]);

  for (const r of map.roads) {
    if (!r.major) continue;
    for (let i = 1; i < r.p.length - 1; i += 2) {
      if (rng() > 0.3) continue;
      const [ax, az] = r.p[i - 1], [bx, bz] = r.p[i];
      const dx = bx - ax, dz = bz - az;
      const len = Math.hypot(dx, dz) || 1;
      const side = rng() > 0.5 ? 1 : -1;
      const off = r.w / 2 + 2.5 + rng() * 2;
      spots.push([bx + (-dz / len) * off * side, bz + (dx / len) * off * side, 4.5 + rng() * 2.5, rng() * Math.PI * 2]);
      if (spots.length >= 700) break;
    }
    if (spots.length >= 700) break;
  }
  // ninguna palmera en la calzada: ni las del mapa (OpenStreetMap las pone a veces encima de la
  // calle), ni las de los parques echadas a suerte, ni las de las avenidas al caer en una bocacalle
  const roadIdx = makeRoadIndex(map.roads, { margin: 0.9 });
  const planted = spots.filter(([x, z]) => !roadIdx.onRoad(x, z));
  spots.length = 0;
  spots.push(...planted);

  const group = new THREE.Group();
  // tronco de palmera canaria: engrosado en la base, ligeramente curvo
  const trunkGeo = new THREE.CylinderGeometry(0.2, 0.3, 1, 12, 6);
  const tp = trunkGeo.getAttribute('position');
  for (let i = 0; i < tp.count; i++) {
    const y = tp.getY(i) + 0.5;
    tp.setX(i, tp.getX(i) + Math.sin(y * 2.4) * 0.05);
    const bulge = y < 0.12 ? 1 + (0.12 - y) * 3 : 1;
    tp.setX(i, tp.getX(i) * bulge);
    tp.setZ(i, tp.getZ(i) * bulge);
  }
  trunkGeo.computeVertexNormals();
  const bark = cortezaTex();
  const trunkMat = matStd({ map: bark, color: 0xd8bc94, roughness: 0.95, bumpMap: bark, bumpScale: 2 });
  const trunk = new THREE.InstancedMesh(trunkGeo, trunkMat, spots.length);

  // corona: 14 frondas arqueadas (planos curvos con hoja recortada)
  const leafParts = [];
  for (let i = 0; i < 14; i++) {
    const L = 3.4 + (i % 3) * 0.35;
    const leaf = new THREE.PlaneGeometry(1.7, L, 2, 8);
    leaf.translate(0, L / 2, 0);
    const lp = leaf.getAttribute('position');
    for (let k = 0; k < lp.count; k++) {
      const t = lp.getY(k) / L;
      // arco: sube y cae por su peso; un poco de "V" en la sección
      lp.setZ(k, -t * t * L * 0.62 + Math.abs(lp.getX(k)) * 0.25);
      lp.setY(k, lp.getY(k) * (1 - t * 0.25));
    }
    const tilt = i < 5 ? -0.25 : (i < 10 ? 0.35 : 0.85);
    leaf.rotateX(-Math.PI / 2 + 0.9 - tilt);
    leaf.rotateY((i / 14) * Math.PI * 2 + (i % 2) * 0.2);
    leafParts.push(leaf);
  }
  const leafGeo = mergeGeometries(leafParts, false);
  leafGeo.computeVertexNormals();
  const leafMat = matStd({
    map: hojaTex(), alphaTest: 0.45, side: THREE.DoubleSide,
    color: 0xb8c890, roughness: 0.7, metalness: 0,
  });
  const leaves = new THREE.InstancedMesh(leafGeo, leafMat, spots.length);
  // cogollo / dátiles
  const budGeo = new THREE.SphereGeometry(0.42, 10, 8);
  budGeo.scale(1, 0.8, 1);
  const buds = new THREE.InstancedMesh(budGeo, matStd({ color: 0x8a6a3a, roughness: 0.95 }), spots.length);

  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const col = new THREE.Color();
  spots.forEach(([x, z, h, rot], i) => {
    q.setFromAxisAngle(up, rot);
    m.compose(new THREE.Vector3(x, h / 2, z), q, new THREE.Vector3(1, h, 1));
    trunk.setMatrixAt(i, m);
    const s = 0.85 + (h - 4) * 0.06;
    m.compose(new THREE.Vector3(x, h, z), q, new THREE.Vector3(s, s, s));
    leaves.setMatrixAt(i, m);
    buds.setMatrixAt(i, m);
    col.setHSL(0.22 + Math.sin(i * 1.7) * 0.03, 0.4, 0.55 + Math.cos(i * 2.3) * 0.08);
    leaves.setColorAt(i, col);
  });
  trunk.castShadow = leaves.castShadow = true;
  trunk.receiveShadow = leaves.receiveShadow = true;
  group.add(trunk, leaves, buds);
  group.userData.leaves = leaves;
  return group;
}

/** (Version 196) los trozos seguidos de cen cuyos puntos (ni el de cen ni el de ext, su borde de fuera) no caen en la
 * cuesta de tierra de una zanja */
function fueraDeTalud(cen, ext) {
  const out = [];
  let cur = [];
  for (let i = 0; i < cen.length; i++) {
    if (enTalud(cen[i][0], cen[i][1], 0, true) || enTalud(ext[i][0], ext[i][1], 0, true)) { if (cur.length > 1) out.push(cur); cur = []; } else cur.push(cen[i]);
  }
  if (cur.length > 1) out.push(cur);
  return out;
}

/** (Version 196) para roadGeometry: sin disco en las esquinas que quedan a caballo del borde de una zanja */
const sinCaballo = (x, z, r) => !aCaballoZanja(x, z, r);

/** la misma polilínea con puntos intermedios cada `step` metros como mucho */
function densify(pts, step) {
  const out = [pts[0]];
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / step));
    for (let k = 1; k <= n; k++) out.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]);
  }
  return out;
}

/** (Version 247) las texturas de calzada, acera y paseo, una vez: cada cuadro (zonas.js) usa las mismas */
const unaVez = (hacer) => {
  const hechas = new Map();
  return (...a) => { const k = a.join('|'); if (!hechas.has(k)) hechas.set(k, hacer(...a)); return hechas.get(k); };
};
const asfaltoTex = unaVez((a) => { const t = compartida(asphaltTexture, a); t.repeat.set(0.3, 0.3); return t; });
const aceraTex = unaVez((a) => { const t = compartida(sidewalkTexture, a); t.repeat.set(0.5, 0.5); return t; });
const paseoTex = unaVez((a) => { const t = pedestrianTexture(a); t.repeat.set(0.35, 0.35); return t; });
const azoteaTex = unaVez((a) => { const t = pedestrianTexture(a); t.repeat.set(0.12, 0.12); return t; });
// las de las fachadas (world.js, buildBuildings): pintarlas costaba unos 100 ms por cuadro
const fachadasTex = unaVez(() => facadeVariants());
const bajosTex = unaVez(() => groundStrips());
const charcoBalconTex = unaVez((c) => charcoBalconyTexture(c));
const charcoBajoTex = unaVez((c, verde) => charcoGroundStrip(c, verde));
const charcoFachadaTex = unaVez((c, verde) => charcoFacadeTexture(c, verde));
const arenaTex = unaVez(() => { const t = sandTexture(); t.repeat.set(0.08, 0.08); return t; });
const piedraTex = unaVez(() => sidewalkTexture(8));
const cortezaTex = unaVez(() => { const t = barkTexture(); t.repeat.set(2, 5); return t; });
const hojaTex = unaVez(() => frondTexture());

/**
 * (Version 247) Lo de las calles de un cuadro (zonas.js) se levanta con todas las calles que lo tocan y luego se queda
 * solo con los triángulos que tienen el centro dentro del cuadro: así cada trozo encaja con el del cuadro de al lado
 * sin pisarse ni dejar raja (las calzadas van en puntos cada 6 m: el corte no se nota). Sin cuadros, igual.
 * @returns {THREE.BufferGeometry|null} null si no queda nada
 */
function recortarAlCuadro(g, cajas) {
  if (!g || !cajas?.length) return g;
  const src = g.index ? g.toNonIndexed() : g;
  if (Object.values(src.attributes).some(a => a.isInterleavedBufferAttribute)) return src;
  const p = src.getAttribute('position'), n = Math.floor(p.count / 3);
  const quedan = [];
  for (let t = 0; t < n; t++) {
    const x = (p.getX(3 * t) + p.getX(3 * t + 1) + p.getX(3 * t + 2)) / 3, z = (p.getZ(3 * t) + p.getZ(3 * t + 1) + p.getZ(3 * t + 2)) / 3;
    for (const c of cajas) if (x >= c.x0 && x < c.x1 && z >= c.z0 && z < c.z1) { quedan.push(t); break; }
  }
  if (quedan.length === n) return src;
  if (!quedan.length) return null;
  const out = new THREE.BufferGeometry();
  for (const [nombre, a] of Object.entries(src.attributes)) {
    const s = a.itemSize, arr = new a.array.constructor(quedan.length * 3 * s);
    let o = 0;
    for (const t of quedan) { arr.set(a.array.subarray(t * 3 * s, (t + 1) * 3 * s), o); o += 3 * s; }
    out.setAttribute(nombre, new THREE.BufferAttribute(arr, s, a.normalized));
  }
  out.userData = { ...src.userData };
  return out;
}

/**
 * Levanta la ciudad: calles, aceras, edificios, carteles, parques, mar, gasolineras, palmeras y el suelo.
 * (Carga por cuadros, zonas.js) `opc.zonas`: solo lo de esas unidades (`base` y cuadros). La primera vez
 * (`opc.primera`, por defecto) va también lo que es de toda la isla (mar, foto aérea, suelo, farolas y los nombres de
 * todas las calles); las siguientes, solo lo de los cuadros nuevos, con los mismos choques (`opc.colliders`).
 */
export function buildWorld(scene, mapEntero, onProgress, renderer, opc = {}) {
  const pasos = pasosMundo(scene, mapEntero, onProgress, renderer, opc);
  for (;;) {
    const r = pasos.next();
    if (r.done) return r.value;
  }
}

/**
 * (Version 247) buildWorld a pasos: cada `yield` es un buen sitio para dejar pintar un fotograma (levantarZonas.js
 * levanta los cuadros así, por detrás, sin parar el juego).
 */
export function* pasosMundo(scene, mapEntero, onProgress, renderer, opc = {}) {
  const { zonas = null, primera = true } = opc;
  const map = zonas ? vistaDe(mapEntero, zonas) : mapEntero;
  const colliders = opc.colliders || new SegmentGrid();
  const roadNames = opc.roadNames || new SegmentGrid();
  const ortho = primera ? map.meta.ortho : null;
  const cajas = zonas ? [...zonas].filter(esCuadro).map(cajaDeCuadro) : null;
  const recorte = (g) => recortarAlCuadro(g, cajas);

  onProgress?.('Asfaltando calles…', 35);
  // los nombres de las calles, de toda la isla y a la primera (los cuadros no los ponen: se pisarían)
  for (const r of primera ? mapEntero.roads : cajas?.length ? [] : map.roads) {
    if (r.name) roadNames.addPolygon(r.p, r.name);
  }

  applyOneWay(map);
  // los pasos de peatones de las calles de estos cuadros (los del borde se recortan con lo demás)
  const marks = roadMarks(map.roads, crossings(map), map.buildings);
  yield 'marcas';
  const roadGeoms = [], dashGeoms = [], edgeGeoms = [], walkGeoms = [], pedGeoms = [], curbGeoms = [], kerbTops = [], gutters = [];
  // (Version 183) las rotondas, redondas: su anillo entero y sus rayas (rotondasCalzada.js); sus arcos del mapa ya no
  // se pintan y las rayas y aceras de las calles que entran se paran en el borde del anillo
  const anillos = anillosRotonda(map.roads);
  const arcoPintado = new Set(anillos.flatMap(a => [...a.arcos]));
  const enAnillo = dentroDeAnillos(anillos);
  for (const a of anillos) {
    roadGeoms.push(anilloGeometry(a));
    const { bordes, discontinua } = anilloRayas(a);
    edgeGeoms.push(bordes);
    if (discontinua) dashGeoms.push(discontinua);
  }
  const sinAnillo = (pts) => recortar(pts, anillos).flatMap(sinZanja);
  // índice de calzadas para recortar aceras, bordillos y cunetas en los cruces: la acera de una calle
  // ya no cruza por encima del asfalto de otra (se veía en las rotondas y en los cruces grandes)
  const CCELL = 24;
  const carriage = new Map();
  for (const r of map.roads) {
    if (r.ped || r.dirt) continue;
    const half = r.w / 2 - 0.3;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
      const x0 = Math.floor((Math.min(ax, bx) - half - 1) / CCELL), x1 = Math.floor((Math.max(ax, bx) + half + 1) / CCELL);
      const z0 = Math.floor((Math.min(az, bz) - half - 1) / CCELL), z1 = Math.floor((Math.max(az, bz) + half + 1) / CCELL);
      for (let cx = x0; cx <= x1; cx++) {
        for (let cz = z0; cz <= z1; cz++) {
          const k = cx * 100003 + cz;
          if (!carriage.has(k)) carriage.set(k, []);
          carriage.get(k).push([ax, az, bx, bz, half, r]);
        }
      }
    }
  }
  const onOtherRoad = (x, z, self) => {
    if (!arcoPintado.has(self) && enAnillo(x, z)) return true;
    const list = carriage.get(Math.floor(x / CCELL) * 100003 + Math.floor(z / CCELL));
    if (!list) return false;
    for (const [ax, az, bx, bz, half, r] of list) {
      if (r === self) continue;
      const dx = bx - ax, dz = bz - az, L2 = dx * dx + dz * dz || 1;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / L2));
      if (Math.hypot(ax + dx * t - x, az + dz * t - z) < half) return true;
    }
    return false;
  };
  // una línea (acera, bordillo, cuneta) partida en tramos limpios, fuera de la calzada de las demás calles
  const runs = (pts, self) => {
    const out = [];
    let cur = [];
    for (let i = 0; i < pts.length; i++) {
      const q = pts[i];
      // (Version 183) ni dentro de la zanja de una trinchera que la calle cruza por encima (ver cruzaZanja)
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      // (Version 196) ni en la cuesta de una zanja o de un terraplén (subía o bajaba torcido por ella)
      const qBad = onOtherRoad(q[0], q[1], self) || cruzaZanja(q[0], q[1], b[0] - a[0], b[1] - a[1]) || enTalud(q[0], q[1], 0, true) || bajoTablero(q[0], q[1], 1.5, true);
      const midBad = !qBad && cur.length > 0 && onOtherRoad((q[0] + cur[cur.length - 1][0]) / 2, (q[1] + cur[cur.length - 1][1]) / 2, self);
      if (qBad || midBad) {
        if (cur.length > 1) out.push(cur);
        cur = qBad ? [] : [q];
      } else cur.push(q);
    }
    if (cur.length > 1) out.push(cur);
    return out;
  };
  // (Version 247) en un cuadro, cada calle solo hace sus trozos de cerca (a 30 m del cuadro: lo más ancho de una
  // calzada con su acera); lo de más lejos lo tiraba luego recortarAlCuadro
  const cerca = cajas?.length ? ((M) => {
    const bs = cajas.map(c => [c.x0 - M, c.x1 + M, c.z0 - M, c.z1 + M]);
    return (ax, az, bx, bz) => bs.some(b => Math.max(ax, bx) >= b[0] && Math.min(ax, bx) <= b[1] && Math.max(az, bz) >= b[2] && Math.min(az, bz) <= b[3]);
  })(30) : null;
  const rG = (p, w, y, d) => roadGeometry(p, w, y, d, cerca), cG = (p, y0, y1) => curbGeometry(p, y0, y1, cerca);
  const lG = (p, y, hw = 0.12) => lineGeometry(p, y, hw, cerca), dG = (p, y) => dashGeometry(p, y, cerca);
  let nCalles = 0;
  for (const r0 of map.roads) {
    if (++nCalles % 8 === 0) yield 'calles';
    // para dibujar, un punto cada 6 m: así la calzada se dobla con las cuestas (terrain.js)
    const r = { ...r0, p: densify(r0.p, 6) };
    if (r0.dirt) continue;   // los caminos de tierra del campo los pinta casaCampo.js, sin acera ni bordillo
    if (r.ped) {
      // (Version 196) sin los trozos que cruzan una zanja por encima o suben por la cuesta de tierra de sus lados
      for (const run of caminoSinTalud(r.p)) pedGeoms.push(rG(run, r.w, 0.13, sinCaballo));
      continue;
    }
    if (arcoPintado.has(r0)) continue;   // el anillo entero ya está puesto arriba
    const y = 0.14 + (r.major ? 0.02 : 0);
    // (Version 193) sin el trozo que cruza por encima de una zanja (lo pone el puente)
    for (const run of sinZanja(r.p)) roadGeoms.push(rG(run, r.w, y, sinCaballo));
    // acera elevada 10 cm sobre la calzada (que se note el escalón), con bordillo de piedra clara
    // por encima y la cuneta más oscura al pie (José Manuel: «que se diferencie la acera con relieve»)
    const walkY = y + WALK_RISE;
    if (r0.glorieta) {
      // los arcos de rotonda no llevan acera (la isleta pone su bordillo: roundabouts.js); solo el
      // borde pintado, para que el anillo se lea como calzada
      edgeGeoms.push(lG(offsetPolyline(r.p, r.w / 2 - 0.35), y + 0.01, 0.08));
      edgeGeoms.push(lG(offsetPolyline(r.p, -r.w / 2 + 0.35), y + 0.01, 0.08));
      continue;
    }
    // (Version 201) la circunvalación es autovía: sin aceras ni bordillos, y sus rayas de carriles (circunvalacion.js)
    if (esAutovia(r0)) {
      const { continuas, discontinuas } = rayasAutovia(r0);
      for (const d of continuas) for (const run of sinAnillo(offsetPolyline(r.p, d))) edgeGeoms.push(lG(run, y + 0.012, 0.08));
      for (const d of discontinuas) for (const run of sinAnillo(offsetPolyline(r.p, d))) dashGeoms.push(dG(run, y + 0.012));
      continue;
    }
    // (Version 209) las carreteras y caminos sin casas al lado (r.sinAcera: Puerto del Carmen) no llevan acera ni bordillo
    for (const side of r0.sinAcera ? [] : [1, -1]) {
      // (Version 211) y las que solo tienen acera a un lado (OpenStreetMap: sidewalk=left o right)
      if (side > 0 ? r0.sinAceraD : r0.sinAceraI) continue;
      // (hasta la fachada si ajusteCalles.js la ha medido: aceraL / aceraR; si no, 2,2 m)
      const aw = (side > 0 ? r0.aceraL : r0.aceraR) || 2.2;
      // (Version 196) sin los trozos que se suben por la cuesta de tierra de una zanja: en la calle de abajo del puente del
      // Cabildo la acera llega hasta las fachadas y su borde de fuera subía por el talud (desde abajo, unas barras
      // largas en el cielo a los dos lados del puente). Ahí van los caminos de peatones del mapa, en el fondo
      const cen = offsetPolyline(r.p, side * (r.w / 2 + aw / 2)), ext = offsetPolyline(r.p, side * (r.w / 2 + aw));
      for (const tramo of fueraDeTalud(cen, ext)) for (const run of runs(tramo, r0)) walkGeoms.push(rG(run, aw, walkY, sinCaballo));
      for (const run of runs(offsetPolyline(r.p, side * r.w / 2), r0)) curbGeoms.push(cG(side > 0 ? run : [...run].reverse(), y - 0.02, walkY));
      for (const run of runs(offsetPolyline(r.p, side * (r.w / 2 + 0.1)), r0)) kerbTops.push(lG(run, walkY + 0.004, 0.1));
      for (const run of runs(offsetPolyline(r.p, side * (r.w / 2 - 0.18)), r0)) gutters.push(lG(run, y + 0.004, 0.18));
    }
    // (Version 211) las carreteras de Puerto del Carmen (r.borde: sin acera en algún lado) llevan también su raya de
    // borde, y el arcén por fuera: la raya va al ancho de sus carriles (3,5 m cada uno; 4 m el carril único de un
    // ramal) cuando la calzada es más ancha que eso
    if (r.major || r0.borde) {
      let borde = r.w / 2 - 0.35;
      if (r0.pdc || r0.este || r0.tahiche) {
        const n = r0.ow ? (r0.lanes || 1) : Math.max(1, (r0.lanes || 2) / 2);
        borde = Math.min(borde, r0.ow ? (n === 1 ? 2 : n * 1.75) : n * 3.5);
      }
      for (const s of [1, -1]) for (const run of sinAnillo(offsetPolyline(r.p, s * borde))) edgeGeoms.push(lG(run, y + 0.01, 0.08));
    }
    // línea del medio: solo donde separa algo. En doble sentido, discontinua y continua al llegar a un
    // cruce; en sentido único solo si la calle es ancha (dos carriles), como separación de carriles
    // (Version 211) en Puerto del Carmen mandan los datos de la calle: sin raya donde OpenStreetMap dice que no hay
    // rayas pintadas (lm = 0) o que es de un solo carril, y con ella en las de un sentido con dos carriles
    const osm = r0.pdc || r0.este || r0.tahiche;   // los trozos sacados de OpenStreetMap: el oeste, el este (Version 212) y Tahíche (215)
    const twoLanes = osm && r0.lm === 0 ? false
      : osm && r0.lanes ? (r0.ow ? r0.lanes >= 2 && r.w >= 6.5 : r0.lanes >= 2 && (r.major || r.w >= 6.5))
        : r0.ow ? r.w >= 9 : (r.major || r.w >= 6.5);
    if (twoLanes) {
      // (sin pintar encima de las bandas de los pasos de peatones: marks.clip)
      const { a0, a1, b0, b1 } = marks.centre(r0);
      if (b0 - a1 > 6) for (const [s0, e0] of marks.clip(r0, a1, b0)) if (e0 - s0 > 4) for (const run of sinAnillo(cutLine(r.p, s0, e0))) dashGeoms.push(dG(run, y + 0.012));
      if (!r0.ow) {
        if (a1 - a0 > 2) for (const [s0, e0] of marks.clip(r0, a0, a1)) for (const run of sinAnillo(cutLine(r.p, s0, e0))) edgeGeoms.push(lG(run, y + 0.012, 0.07));
        if (b1 - b0 > 2) for (const [s0, e0] of marks.clip(r0, b0, b1)) for (const run of sinAnillo(cutLine(r.p, s0, e0))) edgeGeoms.push(lG(run, y + 0.012, 0.07));
      }
    }
  }
  yield 'calles';
  const maxAniso = renderer ? renderer.capabilities.getMaxAnisotropy() : 8;
  // las formas de una lista, juntas en una y recortadas al cuadro (null si no queda nada)
  const juntar = (geoms) => (geoms.length ? recorte(mergeGeometries(geoms.map(g => g.toNonIndexed()), false)) : null);
  const pedGeo = juntar(pedGeoms);
  if (pedGeo) {
    const pedMesh = new THREE.Mesh(pedGeo, matPBR(paseoTex(maxAniso), {}, 1.2));
    pedMesh.receiveShadow = true;
    scene.add(pedMesh);
  }
  const asphalt = asfaltoTex(maxAniso);
  const roadGeo = juntar(roadGeoms);
  if (roadGeo) {
  const roadMesh = new THREE.Mesh(roadGeo, matPBR(asphalt, {}, 1.0));
  // (Version 134) en las curvas cerradas y en las bocas de las rotondas algún triángulo de la calzada quedaba del
  // revés y no se pintaba; por el agujero asomaba la foto aérea como una mancha gris borrosa (caraArriba.js)
  caraArriba(roadMesh.geometry);
  // (Version 183) el asfalto, por metros del mundo (como la pintura): donde dos calzadas se pisan (las dos de la
  // circunvalación, los cruces) cada una llevaba la textura a su manera y se veía el suelo a parches
  {
    const p = roadMesh.geometry.getAttribute('position'), uv = roadMesh.geometry.getAttribute('uv');
    for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 8, p.getZ(i) / 8);
    uv.needsUpdate = true;
  }
  roadMesh.receiveShadow = true;
  scene.add(roadMesh);
  }
  yield 'calzada';

  const walkGeo = juntar(walkGeoms);
  if (walkGeo) {
    const walkMesh = new THREE.Mesh(walkGeo, matPBR(aceraTex(maxAniso), {}, 1.4));
    walkMesh.receiveShadow = true;
    scene.add(walkMesh);
  }
  const curbGeo = juntar(curbGeoms);
  if (curbGeo) {
    const curbMesh = new THREE.Mesh(curbGeo, matStd({ color: 0xbcb8b0, roughness: 0.8, side: THREE.DoubleSide }));
    curbMesh.receiveShadow = true;
    scene.add(curbMesh);
  }
  const kerbGeo = juntar(kerbTops), gutterGeo = juntar(gutters);
  if (kerbGeo) {
    const kerb = new THREE.Mesh(kerbGeo,
      matStd({ color: 0xd8d4cc, roughness: 0.75, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    kerb.receiveShadow = true;
    scene.add(kerb);
  }
  if (gutterGeo) {
    const gutter = new THREE.Mesh(gutterGeo,
      matStd({ color: 0x55534f, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    gutter.receiveShadow = true;
    scene.add(gutter);
  }
  yield 'aceras';

  // pasos de peatones (sentidos.js: los de OpenStreetMap y los de las bocas de los cruces), líneas de
  // detención, cedas y flechas de sentido: todo a ras de la calzada y siguiendo su pendiente
  const zebra = marks.geometries();
  // pintura vial: reflectante, algo gastada
  const paintMat = new THREE.MeshStandardMaterial({
    color: 0xe6e6dc, roughness: 0.55, metalness: 0,
    map: asphalt, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  });
  paintMat.onBeforeCompile = (sh) => {
    // el asfalto se transparenta por la pintura desgastada
    sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `
      vec4 aT = texture2D(map, vMapUv * 3.0);
      float wear = smoothstep(0.18, 0.32, dot(aT.rgb, vec3(0.333)));
      diffuseColor.rgb = mix(diffuseColor.rgb * 0.55, diffuseColor.rgb, wear * 0.5 + 0.5);
    `);
  };
  const zebraGeo = zebra.length ? recorte(mergeGeometries(zebra, false)) : null;
  if (zebraGeo) {
    // una sola malla (30.000 triángulos): partirla por cuadros no compensa, porque el relieve se pone en
    // la tarjeta gráfica y el recorte por vista fallaría en las cuestas
    const zm = new THREE.Mesh(zebraGeo, paintMat);
    zm.receiveShadow = true;
    zm.name = 'marcas-viales';
    scene.add(zm);
  }
  for (const arr of [dashGeoms, edgeGeoms]) {
    const g = juntar(arr);
    if (!g) continue;
    // uvs de mundo para que el desgaste no se repita
    const p = g.getAttribute('position');
    const uv = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { uv[i * 2] = p.getX(i) * 0.25; uv[i * 2 + 1] = p.getZ(i) * 0.25; }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    const mesh = new THREE.Mesh(g, paintMat);
    mesh.receiveShadow = true;
    scene.add(mesh);
  }

  // las farolas, de toda la isla y a la primera: llevan sus luces de noche (main.js, dayNight.js)
  const streetlights = primera ? buildStreetlights(mapEntero) : null;
  if (streetlights) scene.add(streetlights);

  if (ortho) {
    onProgress?.('Colocando la foto aérea…', 45);
    const loader = new THREE.TextureLoader();
    const w = (ortho.x1 - ortho.x0) / 2;
    const h = (ortho.z1 - ortho.z0) / 2;
    // en el móvil, fotos de 2048 px (las de 4096 pueden tumbar Safari en el iPhone)
    const dir = isTouchDevice() ? 'ortho-m' : 'ortho';
    for (let qy = 0; qy < 2; qy++) {
      for (let qx = 0; qx < 2; qx++) {
        const file = `q${qx}${qy}.jpg`;
        const tex = loader.load(`${dir}/${file}`, undefined, undefined, () => {
          // si no está la versión ligera, se usa la grande
          if (dir !== 'ortho') loader.load(`ortho/${file}`, (full) => { tex.image = full.image; tex.needsUpdate = true; });
        });
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAniso;
        // con una malla de ~15 m (20 m en el móvil) para que la foto aérea siga el terreno
        const seg = isTouchDevice() ? 20 : 15;
        const plane = new THREE.Mesh(
          new THREE.PlaneGeometry(w, h, Math.ceil(w / seg), Math.ceil(h / seg)),
          // modo 'ground': sigue el terreno y no se dibuja sobre el agua (terrain.js)
          matStd({ map: tex, roughness: 1, metalness: 0, userData: { terrain: 'ground', terrainSeg: seg } })
        );
        plane.rotation.x = -Math.PI / 2;
        plane.position.set(ortho.x0 + w * (qx + 0.5), 0.1, ortho.z0 + h * (qy + 0.5));
        plane.receiveShadow = true;
        scene.add(plane);
      }
    }
  }

  yield 'pintura';
  onProgress?.('Levantando Arrecife…', 55);
  const isletCastles = yield* buildBuildings(map, colliders, scene);
  yield 'azoteas';
  buildSigns(map, scene, renderer);
  yield 'carteles';
  onProgress?.('Plazas, parques y canchas…', 68);
  // campos, pistas y canchas antes que los parques (que pintan lo que quede)
  buildSports(map, scene, colliders);
  yield 'deportes';
  buildParksAndPlazas(map, scene);
  yield 'parques';
  onProgress?.('Mar, playa y castillos…', 72);
  const seaMat = primera ? buildSea(scene, map) : null;
  buildBeaches(scene, map);
  buildCastles(scene, map, colliders, isletCastles);
  yield 'playa';
  // los semáforos (que ahora funcionan y el tráfico respeta) los pone senales.js
  // buildTrafficLights(scene, map);
  onProgress?.('Gasolineras, bancos y jardines…', 78);
  buildFuelStations(scene, map, colliders);
  buildFountains(scene, map);
  buildShrubs(scene, map);
  yield 'gasolineras';

  onProgress?.('Plantando palmeras…', 75);
  const palms = buildPalms(map);
  scene.add(palms);

  // (carga por zonas) las zonas que llegan después no traen suelo ni mar: ya están puestos para toda la isla
  if (!primera) return { colliders, roadNames, animate: () => {}, streetlights: null, noAO: [palms.userData.leaves], streetHeadMat: null, streetGlowMat: null };

  // suelo de alrededor de la foto aérea: debajo de ella no hace falta y, como su malla es de 60 m, con las
  // cuestas asomaba por encima de las calles. Entra 30 m bajo el borde de la foto para que no quede raja
  const b = map.meta.bounds;
  const gw = (b.maxX - b.minX) + 3000, gh = (b.maxZ - b.minZ) + 3000;
  const gx0 = (b.minX + b.maxX) / 2 - gw / 2, gz0 = (b.minZ + b.maxZ) / 2 - gh / 2;
  const ba = limitesSinOeste(map);
  const uw = (ba.maxX - ba.minX) + 3000, uh = (ba.maxZ - ba.minZ) + 3000;
  const ux0 = (ba.minX + ba.maxX) / 2 - uw / 2, uz0 = (ba.minZ + ba.maxZ) / 2 - uh / 2;
  // huecos: la foto aérea y los suelos que se pintan aparte (map.groundHoles: el campo de casaCampo.js)
  const holes = [
    ...(ortho ? [{ x0: ortho.x0 + 30, x1: ortho.x1 - 30, z0: ortho.z0 + 30, z1: ortho.z1 - 30 }] : []),
    ...(map.groundHoles || []),
  ];
  // cada rectángulo que pisa un hueco se parte en los trozos de alrededor
  const cut = ([x0, x1, z0, z1], h) => (h.x1 <= x0 || h.x0 >= x1 || h.z1 <= z0 || h.z0 >= z1) ? [[x0, x1, z0, z1]] : [
    [x0, x1, z0, Math.max(z0, h.z0)], [x0, x1, Math.min(z1, h.z1), z1],
    [x0, Math.max(x0, h.x0), Math.max(z0, h.z0), Math.min(z1, h.z1)], [Math.min(x1, h.x1), x1, Math.max(z0, h.z0), Math.min(z1, h.z1)],
  ];
  const rects = holes.reduce((rs, h) => rs.flatMap(r => cut(r, h)), [[gx0, gx0 + gw, gz0, gz0 + gh]]);
  // Playa Honda y su alrededor: el terreno cambia mucho, así que el suelo va en cuadrícula fina (10 m, como la
  // malla del terreno) y no en trozos de 60 m, que asomaban por encima de las calles y se tragaban las casas
  // (los barrios pueden pedir más trozos finos con map.groundFine: p. ej. la Calle Tanganillo de Argana Alta)
  const FINOS = [{ x0: -5400, x1: -2880, z0: -200, z1: 1600 }, ...(map.groundFine || [])];
  const finoParts = [];
  let gruesoRects = rects;
  for (const FINO of FINOS) {
    const resto = [];
    for (const r of gruesoRects) {
      const [x0, x1, z0, z1] = r;
      const ix0 = Math.max(x0, FINO.x0), ix1 = Math.min(x1, FINO.x1), iz0 = Math.max(z0, FINO.z0), iz1 = Math.min(z1, FINO.z1);
      if (ix1 - ix0 > 1 && iz1 - iz0 > 1) { finoParts.push([ix0, ix1, iz0, iz1]); resto.push(...cut(r, FINO)); }
      else resto.push(r);
    }
    gruesoRects = resto;
  }
  const groundPart = (cell) => ([x0, x1, z0, z1]) => {
    const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, Math.ceil((x1 - x0) / cell), Math.ceil((z1 - z0) / cell));
    g.rotateX(-Math.PI / 2);
    g.translate((x0 + x1) / 2, -0.35, (z0 + z1) / 2);
    // la textura, como si fuera una sola pieza (con la medida del mapa de antes de Puerto del Carmen: al crecer
    // el mapa, el grano del suelo de siempre no se estira)
    const p = g.getAttribute('position'), uv = g.getAttribute('uv');
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) - ux0) / uw, (uz0 + uh - p.getZ(i)) / uh);
    return g;
  };
  const big = ([x0, x1, z0, z1]) => x1 - x0 > 1 && z1 - z0 > 1;
  const groundTex = groundTexture(maxAniso);
  const groundMat = (seg) => matStd({
    map: groundTex,
    roughness: 0.98,
    metalness: 0,
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2,
    userData: { terrain: 'ground', terrainSeg: seg },
  });
  const ground = new THREE.Mesh(mergeGeometries(gruesoRects.filter(big).map(groundPart(60)), false), groundMat(60));
  ground.receiveShadow = true;
  scene.add(ground);
  if (finoParts.length) {
    // en teselas de 400 m, cada una con su esfera: lo que queda fuera de la vista no se dibuja (en una
    // sola malla eran ~137.000 triángulos que se pintaban siempre, hasta desde el centro de Arrecife);
    // en el móvil, celdas de 20 m (la cuarta parte de triángulos)
    const TILE = 400, CELL = isTouchDevice() ? 20 : 10, finoMat = groundMat(CELL);
    const fino = new THREE.Group();
    fino.name = 'sueloFinoHonda';
    for (const [x0, x1, z0, z1] of finoParts.filter(big)) {
      for (let x = x0; x < x1; x += TILE) {
        for (let z = z0; z < z1; z += TILE) {
          const t = [x, Math.min(x + TILE, x1), z, Math.min(z + TILE, z1)];
          if (!big(t)) continue;
          const m = new THREE.Mesh(groundPart(CELL)(t), finoMat);
          m.receiveShadow = true;
          fino.add(m);
        }
      }
    }
    scene.add(fino);
  }

  const animate = (time) => {
    if (seaMat) {
      seaMat.userData.time.value = time;
      const fm = seaMat.userData.foamMat;
      if (fm) fm.opacity = 0.45 + Math.sin(time * 0.9) * 0.15;
    }
  };

  return {
    colliders,
    roadNames,
    animate,
    streetlights,
    noAO: [palms.userData.leaves, streetlights.children[2]],
    streetHeadMat: streetlights?.userData?.headMat || null,
    streetGlowMat: streetlights?.userData?.glowMat || null,
  };
}

export function setupLights(scene, bounds) {
  const sky = createSky(scene);
  const stars = createStars(scene);
  const clouds = createClouds(scene);
  // calima suave canaria
  scene.fog = new THREE.FogExp2(0xc9dbe6, 0.00042);

  const hemi = new THREE.HemisphereLight(0xb8dcff, 0xb89a72, 0.4);
  scene.add(hemi);

  // sol atlántico (luz cálida de Lanzarote)
  const sun = new THREE.DirectionalLight(0xffe2b0, 3.0);
  sun.position.set(90, 170, 110);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  sun.shadow.camera.left = -150;
  sun.shadow.camera.right = 150;
  sun.shadow.camera.top = 150;
  sun.shadow.camera.bottom = -150;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 700;
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 2.5;
  scene.add(sun, sun.target);

  // relleno azul del cielo (luz rebotada desde el lado opuesto al sol)
  const fill = new THREE.DirectionalLight(0xa8c8e8, 0.25);
  fill.position.set(-80, 40, -60);
  scene.add(fill);

  return { sun, hemi, fill, sky, stars, clouds, cloudsMat: clouds.material };
}
