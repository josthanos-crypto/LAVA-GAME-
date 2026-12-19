// Cruza los pasos nuevos de las capturas con el mapa del juego (Version 191). Uso: tools/fachadas_nuevas.md
const tocable = b => b && Array.isArray(b.p) && !(b.skip || b.ownFront || b.ownRoof || b.edificioReal);
const MAX = 18;

function rayoPoligono(ox, oz, dx, dz, p) {
  let best = null;
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1];
    const ex = bx - ax, ez = bz - az, den = dx * ez - dz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((ax - ox) * ez - (az - oz) * ex) / den, s = ((ax - ox) * dz - (az - oz) * dx) / den;
    if (t > 0.3 && t < MAX && s >= 0 && s <= 1 && (!best || t < best.t)) best = { t, e: [ex, ez], i };
  }
  return best;
}

function cerca(ox, oz, d, roads) {
  let best = null;
  for (const r of roads) {
    if (!Array.isArray(r.p) || r.p.length < 2 || r.ped) continue;
    for (let i = 1; i < r.p.length; i++) {
      const [px, pz] = r.p[i - 1], [qx, qz] = r.p[i], ex = qx - px, ez = qz - pz, E = ex * ex + ez * ez || 1;
      const s = Math.max(0, Math.min(1, ((ox - px) * ex + (oz - pz) * ez) / E));
      const dd = Math.hypot(px + ex * s - ox, pz + ez * s - oz);
      if (dd < d && (!best || dd < best.d)) best = { d: dd, r, u: [ex / Math.sqrt(E), ez / Math.sqrt(E)] };
    }
  }
  return best;
}

export async function cruzar() {
  const g = window.__game, map = g.map, B = map.buildings;
  const pasos = await (await fetch('/__datos/pasos.json')).json();
  const circ = B.map(b => {
    if (!Array.isArray(b.p)) return null;
    let x = 0, z = 0;
    for (const q of b.p) { x += q[0]; z += q[1]; }
    x /= b.p.length; z /= b.p.length;
    let r = 0;
    for (const q of b.p) r = Math.max(r, Math.hypot(q[0] - x, q[1] - z));
    return [x, z, r];
  });
  const fotos = [];
  for (const p of pasos) {
    const rd = cerca(p.x, p.z, 25, map.roads);
    for (const lado of ['izq', 'der']) {
      const f = p.fotos[lado];
      if (!f) continue;
      const a = f.rumbo * Math.PI / 180, dx = Math.sin(a), dz = -Math.cos(a);
      let hit = null;
      for (let k = 0; k < B.length; k++) {
        const c = circ[k];
        if (!c) continue;
        const cx = c[0] - p.x, cz = c[1] - p.z, along = cx * dx + cz * dz;
        if (along < -c[2] || along > MAX + c[2] || Math.abs(cx * dz - cz * dx) > c[2]) continue;
        const h = rayoPoligono(p.x, p.z, dx, dz, B[k].p);
        if (h && (!hit || h.t < hit.t)) hit = { ...h, k };
      }
      fotos.push({ barrio: p.barrio, calle: p.calle, real: p.real, intento: p.intento, paso: p.paso, lado, f: f.f, rumbo: f.rumbo,
        x: p.x, z: p.z, road: rd ? rd.r.name || null : null, roadD: rd ? +rd.d.toFixed(1) : null, roadU: rd ? rd.u.map(v => +v.toFixed(3)) : null, roadW: rd ? rd.r.w : null,
        hit: hit ? { k: hit.k, t: +hit.t.toFixed(2), x: +(p.x + dx * hit.t).toFixed(2), z: +(p.z + dz * hit.t).toFixed(2), e: hit.e.map(v => +v.toFixed(3)),
          gen: tocable(B[hit.k]), real: !!B[hit.k].edificioReal, h: B[hit.k].h } : null });
    }
  }
  const r = await fetch('/__guardar/cruce.json', { method: 'POST', body: JSON.stringify(fotos) });
  const n = fotos.length, conHit = fotos.filter(f => f.hit).length, gen = fotos.filter(f => f.hit?.gen).length;
  return { n, conHit, gen, guardado: await r.text(), edificios: B.length };
}

function distRoads(x, z, roads) {
  let m = 1e9;
  for (const r of roads) {
    if (!Array.isArray(r.p) || r.p.length < 2 || r.ped || r.dirt) continue;
    for (let i = 1; i < r.p.length; i++) {
      const [px, pz] = r.p[i - 1], [qx, qz] = r.p[i], ex = qx - px, ez = qz - pz, E = ex * ex + ez * ez || 1;
      const s = Math.max(0, Math.min(1, ((x - px) * ex + (z - pz) * ez) / E));
      m = Math.min(m, Math.hypot(px + ex * s - x, pz + ez * s - z) - r.w / 2);
    }
  }
  return m;
}

export async function tramos() {
  const g = window.__game, map = g.map, B = map.buildings;
  const F = (await (await fetch('/__datos/cruce.json')).json()).filter(f => f.hit && f.hit.gen);
  const grupos = new Map();
  for (const f of F) {
    const k = [f.barrio, f.calle, f.intento, f.lado].join('|');
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(f);
  }
  const runs = [];
  for (const lista of grupos.values()) {
    lista.sort((a, b) => a.paso - b.paso);
    let cur = null;
    for (const f of lista) {
      if (cur && f.hit.k === cur.k && f.paso - cur.fotos.at(-1).paso <= 2) cur.fotos.push(f);
      else { cur = { k: f.hit.k, fotos: [f] }; runs.push(cur); }
    }
  }
  const out = [];
  for (const r of runs) {
    const fs = r.fotos, b = B[r.k], h0 = fs[0].hit;
    let e = h0.e, L = Math.hypot(e[0], e[1]);
    let u = [e[0] / L, e[1] / L];
    // u en el sentido de avance de los pasos (si hay uno solo, en el de la calle)
    const dir = fs.length > 1 ? [fs.at(-1).x - fs[0].x, fs.at(-1).z - fs[0].z] : (fs[0].roadU || u);
    if (u[0] * dir[0] + u[1] * dir[1] < 0) u = [-u[0], -u[1]];
    const n0 = [-u[1], u[0]];
    const sOf = q => (q[0] - h0.x) * u[0] + (q[1] - h0.z) * u[1];
    const ss = fs.map(f => sOf([f.hit.x, f.hit.z]));
    let gaps = [];
    for (let i = 1; i < fs.length; i++) gaps.push(Math.hypot(fs[i].x - fs[i - 1].x, fs[i].z - fs[i - 1].z));
    gaps.sort((a, c) => a - c);
    const sp = Math.min(16, Math.max(7, gaps.length ? gaps[gaps.length >> 1] : 10));
    let s0 = Math.min(...ss) - sp / 2, s1 = Math.max(...ss) + sp / 2;
    // dentro del bloque: solo hasta donde llega el bloque genérico junto a la fachada
    const nIn = [0, 1].map(sg => sg ? n0 : [-n0[0], -n0[1]]).find(n => {
      const m = [h0.x + n[0] * 2, h0.z + n[1] * 2];
      return dentro(b.p, m[0], m[1]);
    }) || n0;
    const vs = b.p.map(q => ({ s: sOf(q), t: (q[0] - h0.x) * nIn[0] + (q[1] - h0.z) * nIn[1] })).filter(v => v.t < 9 && v.t > -1.5);
    if (vs.length) { s0 = Math.max(s0, Math.min(...vs.map(v => v.s))); s1 = Math.min(s1, Math.max(...vs.map(v => v.s))); }
    if (s1 - s0 < 5) { out.push({ descartado: 'corto', calle: fs[0].calle, pasos: fs.map(f => f.paso) }); continue; }
    // fondo libre de calzadas
    let fondo = 9;
    for (let t = 0.5; t <= 9; t += 0.5) {
      let choca = false;
      for (let s = s0 + 0.3; s <= s1 - 0.3; s += 1) {
        const x = h0.x + u[0] * s + nIn[0] * t, z = h0.z + u[1] * s + nIn[1] * t;
        if (distRoads(x, z, map.roads) < 0.3) { choca = true; break; }
      }
      if (choca) { fondo = t - 0.5; break; }
    }
    if (fondo < 5) { out.push({ descartado: 'calzada', calle: fs[0].calle, pasos: fs.map(f => f.paso), fondo }); continue; }
    const P = s => [+(h0.x + u[0] * s).toFixed(1), +(h0.z + u[1] * s).toFixed(1)];
    out.push({ barrio: fs[0].barrio, calle: fs[0].calle, real: fs[0].real, intento: fs[0].intento, lado: fs[0].lado, k: r.k, h: b.h,
      a: P(s0), b: P(s1), L: +(s1 - s0).toFixed(1), fondo: Math.floor(fondo),
      fotos: fs.map(f => ({ paso: f.paso, f: f.f, t: +((sOf([f.hit.x, f.hit.z]) - s0) / (s1 - s0)).toFixed(2), d: f.hit.t,
        sentido: (() => { const a = f.rumbo * Math.PI / 180, dx = Math.sin(a), dz = -Math.cos(a); return (u[0] * dz - u[1] * dx) > 0 ? 'b<-izq der->a' : 'a<-izq der->b'; })() })) });
  }
  // el mismo trozo de bloque visto en dos intentos: se queda el de más fotos
  const buenos = out.filter(o => !o.descartado).sort((x, y) => y.fotos.length - x.fotos.length);
  const elegidos = [];
  for (const o of buenos) {
    const solapa = elegidos.some(e => {
      if (e.k !== o.k) return false;
      const ux = (e.b[0] - e.a[0]) / e.L, uz = (e.b[1] - e.a[1]) / e.L;
      const pa = (o.a[0] - e.a[0]) * ux + (o.a[1] - e.a[1]) * uz, pb = (o.b[0] - e.a[0]) * ux + (o.b[1] - e.a[1]) * uz;
      const lo = Math.max(0, Math.min(pa, pb)), hi = Math.min(e.L, Math.max(pa, pb));
      return hi - lo > 3;
    });
    if (!solapa) elegidos.push(o);
  }
  const res = { tramos: elegidos, descartados: out.filter(o => o.descartado), repetidos: buenos.length - elegidos.length };
  await fetch('/__guardar/tramos.json', { method: 'POST', body: JSON.stringify(res) });
  return { tramos: elegidos.length, fotos: elegidos.reduce((s, o) => s + o.fotos.length, 0), descartados: res.descartados.length, repetidos: res.repetidos };
}

function dentro(p, x, z) {
  let c = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [xi, zi] = p[i], [xj, zj] = p[j];
    if ((zi > z) !== (zj > z) && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) c = !c;
  }
  return c;
}
