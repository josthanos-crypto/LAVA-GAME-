import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { makeCar, pickModel, BRAND_SHARE } from './carModels.js';

/**
 * Coches aparcados correctamente: en línea junto al bordillo, dentro de la
 * calzada y con su plaza pintada (solo en calles con anchura de sobra). Solo existen cerca del jugador: al alejarte se
 * recogen y al volver aparecen los mismos en el mismo sitio. Se pueden robar
 * y, si les das un golpe, se desplazan.
 */
const STEP = 13;     // metros entre huecos de aparcamiento
const NEAR = 115;    // radio con coches aparcados alrededor del jugador
const CELL = 60;
const CURB = 0.05;   // altura del bordillo: el coche queda algo ladeado

const hash = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

export class ParkedCars {
  constructor(scene, map, { max = 14, colliders = null } = {}) {
    this.scene = scene;
    this.max = max;
    this.colliders = colliders;
    this.spots = [];
    this.grid = new Map();
    this.active = new Map(); // hueco -> coche
    this.tick = 0;
    // donde no se aparca: terrazas de bares y bancos
    const avoid = [
      ...(map.signs || []).filter(s => s.k === 'food').map(s => [s.x + s.nx * 2.6, s.z + s.nz * 2.6]),
      ...(map.benches || []).map(([x, z]) => [x, z]),
      // (Version 211) ni encima de las paradas de taxi (taxisPuertoDelCarmen.js)
      ...(map.taxiSpots || []).map(([x, z]) => [x, z]),
    ];
    let id = 0;
    (map.roads || []).forEach((r, ri) => {
      // solo calles normales con sitio para que pase el tráfico al lado
      // aparcar correctamente: en linea junto al bordillo, dentro de la calzada; solo
      // en calles con anchura para que el trafico pase al lado (antes iban medio subidos a la acera)
      if (r.ped || r.major || r.noParking || r.p.length < 2) return;
      // (Version 188) las calles con foto (aparcadosFotos.js: r.aparca = 1 o 2 lados). Si es estrecha, solo cuando es
      // de sentido unico y mide al menos 5,6 m: el trafico va por el centro y pasa junto a los aparcados. Los dos
      // lados, solo con 7,4 m o mas. Con foto, los coches van mas juntos y hay mas huecos ocupados
      const foto = r.aparca || 0;
      if (r.w < 7.6 && !(foto && r.ow && r.w >= 5.6)) return;
      const lado0 = hash(ri * 7.3) < 0.5 ? 1 : -1;
      const paso = foto ? 7.5 : STEP, ocupa = foto ? 0.7 : 0.42;
      for (const side of (foto === 2 && r.w >= 7.4 ? [lado0, -lado0] : [lado0])) {
      let total = 0;
      for (let i = 1; i < r.p.length; i++) total += Math.hypot(r.p[i][0] - r.p[i - 1][0], r.p[i][1] - r.p[i - 1][1]);
      let acc = 0, next = 11;
      for (let i = 1; i < r.p.length; i++) {
        const [ax, az] = r.p[i - 1], [bx, bz] = r.p[i];
        const len = Math.hypot(bx - ax, bz - az);
        if (len < 0.01) continue;
        while (next < acc + len && next < total - 11) {
          const t = (next - acc) / len;
          const ux = (bx - ax) / len, uz = (bz - az) / len;
          const off = r.w / 2 - 1.05;
          const x = ax + (bx - ax) * t + uz * off * side;
          const z = az + (bz - az) * t - ux * off * side;
          id++;
          next += paso;
          if (hash(id * 3.1) > ocupa) continue;
          if (avoid.some(([qx, qz]) => (qx - x) ** 2 + (qz - z) ** 2 < 49)) continue;
          const { type, color } = pickModel(hash(id * 5.7), hash(id * 9.1));
          if (type === 'taxi') continue;
          // sin meterse en fachadas: se prueba el morro, el centro y la zaga
          if (colliders && [-1.5, 0, 1.5].some(o => colliders.circleContacts(x + ux * o, z + uz * o, 1.0).length)) continue;
          // aparcados en el sentido de su lado (a la derecha de la marcha), rectos y sin inclinar
          const heading = Math.atan2(ux, uz) + (side > 0 ? 0 : Math.PI);
          const roll = 0;
          // cx, cz: el centro de la calzada a su altura
          const brand = hash(id * 4.7) < BRAND_SHARE;
          const spot = { id, x, z, heading, roll, type, color, brand, taken: false, cx: x - uz * off * side, cz: z + ux * off * side };
          this.spots.push(spot);
          const k = Math.floor(x / CELL) + ',' + Math.floor(z / CELL);
          if (!this.grid.has(k)) this.grid.set(k, []);
          this.grid.get(k).push(spot);
        }
        acc += len;
      }
      }
    });
    // las plazas de la calle, pintadas en el asfalto (la raya de fuera y las dos de los extremos)
    const bayGeoms = [];
    for (const sp of this.spots) {
      const dx = sp.x - sp.cx, dz = sp.z - sp.cz;
      const dL = Math.hypot(dx, dz) || 1;
      const ox = dx / dL, oz = dz / dL;          // hacia el bordillo
      const fx = Math.sin(sp.heading), fz = Math.cos(sp.heading);
      const mk = (w, d, px, pz) => {
        const g = new THREE.BoxGeometry(w, 0.012, d);
        g.rotateY(sp.heading);
        g.translate(px, 0.148, pz);
        bayGeoms.push(g);
      };
      mk(0.08, 5.2, sp.x + ox * 1.02, sp.z + oz * 1.02);
      for (const e of [-2.6, 2.6]) mk(1.95, 0.08, sp.x + fx * e - ox * 0.0, sp.z + fz * e);
    }
    if (bayGeoms.length) {
      const m = new THREE.Mesh(
        mergeGeometries(bayGeoms, false),
        new THREE.MeshStandardMaterial({ color: 0xcfcdc6, roughness: 0.85 }),
      );
      m.receiveShadow = true;
      scene.add(m);
    }
    // aparcamientos con sus plazas pintadas (map.lotSpots: [x, z, rumbo]): derechos, sin bordillo
    for (const [x, z, heading] of map.lotSpots || []) {
      id++;
      if (hash(id * 3.1) > 0.9) continue;    // alguna plaza libre
      const { type, color } = pickModel(hash(id * 5.7), hash(id * 9.1));
      if (type === 'taxi') continue;
      const spot = { id, x, z, heading, roll: 0, type, color, brand: hash(id * 4.7) < BRAND_SHARE, taken: false, cx: x, cz: z, lot: true };
      this.spots.push(spot);
      const k = Math.floor(x / CELL) + ',' + Math.floor(z / CELL);
      if (!this.grid.has(k)) this.grid.set(k, []);
      this.grid.get(k).push(spot);
    }
    // (Version 211) las paradas de taxi de Puerto del Carmen (map.taxiSpots: [x, z, rumbo]): taxis de Tías, y casi
    // siempre hay alguno fuera haciendo una carrera
    // (Version 216) la plaza puede decir su modelo de taxi (las de Costa Teguise: el taxi de siempre)
    for (const [x, z, heading, tipo] of map.taxiSpots || []) {
      id++;
      if (hash(id * 3.1) > 0.8) continue;
      const spot = { id, x, z, heading, roll: 0, type: tipo || 'taxiTias', color: 0xf2f2f2, brand: false, taken: false, cx: x, cz: z, lot: true };
      this.spots.push(spot);
      const k = Math.floor(x / CELL) + ',' + Math.floor(z / CELL);
      if (!this.grid.has(k)) this.grid.set(k, []);
      this.grid.get(k).push(spot);
    }
  }

  /** coches aparcados que hay ahora mismo en la calle */
  get cars() { return [...this.active.values()]; }

  update(dt, px, pz, extra = []) {
    // los que han recibido un golpe se deslizan hasta pararse
    for (const [spot, car] of this.active) slide(spot, car.group, dt, this.colliders);
    for (const e of extra) if (e.mesh && e.kick) slide(e, e.mesh, dt, this.colliders);

    this.tick -= dt;
    if (this.tick > 0) return;
    this.tick = 0.4;
    const want = [];
    const cx = Math.floor(px / CELL), cz = Math.floor(pz / CELL), r = Math.ceil(NEAR / CELL);
    for (let i = -r; i <= r; i++) {
      for (let j = -r; j <= r; j++) {
        for (const s of this.grid.get((cx + i) + ',' + (cz + j)) || []) {
          if (s.taken) continue;
          const d = Math.hypot(s.x - px, s.z - pz);
          // los del aparcamiento van antes que los de la calle: así se ve lleno, como en las fotos
          if (d < NEAR) want.push([s.lot ? d - 40 : d, s]);
        }
      }
    }
    want.sort((a, b) => a[0] - b[0]);
    const keep = new Set(want.slice(0, this.max).map(w => w[1]));
    for (const [spot, car] of this.active) {
      if (!keep.has(spot)) { this.scene.remove(car.group); this.active.delete(spot); }
    }
    for (const spot of keep) {
      if (this.active.has(spot)) continue;
      const car = makeCar(spot.type, spot.color, { brand: spot.brand });
      car.group.position.set(spot.x, 0.165, spot.z);
      car.group.rotation.set(0, spot.heading, spot.roll);
      car.group.userData.setLights?.(this.night || 0);
      car.spot = spot;
      this.scene.add(car.group);
      this.active.set(spot, car);
    }
    // de lejos, sin llantas ni matrículas
    for (const [spot, car] of this.active) {
      const d = Math.hypot(spot.x - px, spot.z - pz);
      car.group.userData.setDetail?.(d < 70);
      car.group.userData.setDist?.(d);   // de lejos, la carrocería ligera (Version 133)
    }
  }

  setLights(night) {
    this.night = night;
    for (const car of this.active.values()) car.group.userData.setLights?.(night);
  }

  /** distancia al aparcado más cercano (Infinity si no hay ninguno) */
  nearest(x, z) {
    let bd = Infinity;
    for (const spot of this.active.keys()) bd = Math.min(bd, Math.hypot(spot.x - x, spot.z - z));
    return bd;
  }

  /** robar el aparcado más cercano: el jugador se queda con el mismo coche */
  take(x, z, maxD = 3.6) {
    let best = null, bd = maxD;
    for (const [spot, car] of this.active) {
      const d = Math.hypot(spot.x - x, spot.z - z);
      if (d < bd) { bd = d; best = [spot, car]; }
    }
    if (!best) return null;
    const [spot, car] = best;
    this.active.delete(spot);
    spot.taken = true;
    car.group.rotation.z = 0;
    car.group.userData.setDetail?.(true);
    car.group.userData.setDist?.(0);
    return {
      mesh: car.group, body: car.body, wheels: car.wheels, dims: car.dims,
      type: spot.type, color: spot.color, brand: spot.brand, x: spot.x, z: spot.z, heading: spot.heading,
    };
  }

  /**
   * choque contra los aparcados (y contra los coches que ha dejado el
   * jugador): el coche del jugador se mide con tres círculos a lo largo
   * (morro, centro y zaga); a pie, con uno. Devuelve la velocidad del golpe.
   */
  collide(body, isCar, extra = []) {
    const probes = isCar ? [[-1.25, 0.95], [0, 1.0], [1.25, 0.95]] : [[0, 0.35]];
    let hit = 0;
    for (const [spot, c] of this.active) hit = Math.max(hit, push(body, probes, spot, c.dims, isCar));
    for (const e of extra) if (e.dims && e.mesh) hit = Math.max(hit, push(body, probes, e, e.dims, isCar));
    return hit;
  }
}

/** empuja al jugador fuera de la caja del coche parado y le pasa parte del golpe */
function push(body, probes, o, dims, isCar) {
  const dx0 = o.x - body.pos.x, dz0 = o.z - body.pos.y;
  if (dx0 * dx0 + dz0 * dz0 > 64) return 0;
  const fx = Math.sin(body.heading), fz = Math.cos(body.heading);
  const hl = dims.length / 2 + 0.03, hw = dims.width / 2 + 0.03;
  const sx = Math.sin(o.heading), sz = Math.cos(o.heading);
  let hit = 0, kn = null;
  for (const [off, r] of probes) {
    const px = body.pos.x + fx * off, pz = body.pos.y + fz * off;
    // al sistema del coche parado (a lo largo / a lo ancho)
    const rx = px - o.x, rz = pz - o.z;
    const along = rx * sx + rz * sz, side = rx * sz - rz * sx;
    const ca = Math.max(-hl, Math.min(hl, along)), cs = Math.max(-hw, Math.min(hw, side));
    let na = along - ca, ns = side - cs;
    let d = Math.hypot(na, ns);
    if (d >= r) continue;
    if (d < 1e-4) {
      // dentro: sale por el lado más cercano
      if (hl - Math.abs(along) < hw - Math.abs(side)) { na = Math.sign(along) || 1; ns = 0; } else { na = 0; ns = Math.sign(side) || 1; }
      d = 0;
    } else { na /= d; ns /= d; }
    const depth = r - d;
    const wx = na * sx + ns * sz, wz = na * sz - ns * sx; // de vuelta al mundo
    body.pos.x += wx * depth;
    body.pos.y += wz * depth;
    if (!body.vel) continue;
    const vn = body.vel.x * wx + body.vel.y * wz;
    if (vn >= 0) continue;
    hit = Math.max(hit, -vn);
    body.vel.x -= wx * vn * 1.3;
    body.vel.y -= wz * vn * 1.3;
    body.vel.multiplyScalar(isCar ? 0.82 : 0.9);
    if (-vn >= hit) kn = [wx, wz, along * ns - side * na];
  }
  // con el coche, el aparcado se lleva parte del golpe y se desplaza (un empujón por choque)
  if (isCar && hit > 2 && kn) {
    const k = o.kick || (o.kick = { vx: 0, vz: 0, w: 0 });
    k.vx -= kn[0] * hit * 0.22;
    k.vz -= kn[1] * hit * 0.22;
    k.w += kn[2] * hit * 0.04;
  }
  return hit;
}

function slide(o, mesh, dt, colliders) {
  const k = o.kick;
  if (!k) return;
  o.x += k.vx * dt;
  o.z += k.vz * dt;
  o.heading += k.w * dt;
  const f = Math.max(0, 1 - 3.2 * dt);
  k.vx *= f; k.vz *= f; k.w *= f;
  // contra las fachadas se para en seco
  for (const c of colliders?.circleContacts(o.x, o.z, 1.0) || []) {
    o.x += c.nx * c.depth;
    o.z += c.nz * c.depth;
    const vn = k.vx * c.nx + k.vz * c.nz;
    if (vn < 0) { k.vx -= c.nx * vn; k.vz -= c.nz * vn; }
    k.w *= 0.5;
  }
  mesh.position.x = o.x;
  mesh.position.z = o.z;
  mesh.rotation.y = o.heading;
  if (Math.abs(k.vx) + Math.abs(k.vz) + Math.abs(k.w) < 0.02) o.kick = null;
}
