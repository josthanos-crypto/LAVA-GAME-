// (Version 214) Qué fachadas faltan: recorre todas las calles del mapa ya montado y mira, a cada lado, si la casa que
// da a la calle está hecha (con fotos o a mano) o sigue siendo un bloque genérico. Uso, con el juego en «Conducir»:
//   const F = await import('/pruebas/fachadasFaltan.js'); const r = await F.faltan(); await F.guardar(r, 'http://localhost:5311/');
// Devuelve los tramos que faltan (para la cola de fotos: tools/fachadas_faltan.md) y un resumen por calle.
const generico = b => !(b.skip || b.ownFront || b.ownRoof || b.edificioReal || b.zone);
const PASO = 4;       // metros entre miradas a lo largo de la calle
const FONDO = 13;     // hasta dónde se busca la fachada desde el borde de la calzada
const HUECO = 9;      // dos trozos que faltan separados por menos de esto se juntan

function rayo(ox, oz, dx, dz, p, max) {
  let best = null;
  for (let i = 0; i < p.length - 1; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1];
    const ex = bx - ax, ez = bz - az, den = dx * ez - dz * ex;
    if (Math.abs(den) < 1e-9) continue;
    const t = ((ax - ox) * ez - (az - oz) * ex) / den, s = ((ax - ox) * dz - (az - oz) * dx) / den;
    if (t > 0.3 && t < max && s >= 0 && s <= 1 && (best === null || t < best)) best = t;
  }
  return best;
}

function dentro(p, x, z) {
  let d = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [x1, z1] = p[i], [x2, z2] = p[j];
    if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) d = !d;
  }
  return d;
}

export async function faltan({ soloArrecife = true } = {}) {
  const map = window.__game.map;
  // las fachadas hechas a mano (los marco() de src) no cuentan como que faltan
  const HECHOS = (await import('/src/marcosHechos.json')).default;
  const B = map.buildings.filter(b => Array.isArray(b.p) && b.p.length >= 4 && (!soloArrecife || !(b.pdc || b.este)));
  // rejilla de 40 m para no mirar los 20.000 edificios en cada rayo
  const C = 40, rej = new Map();
  B.forEach((b, k) => {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const [x, z] of b.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    for (let i = Math.floor(x0 / C); i <= Math.floor(x1 / C); i++) {
      for (let j = Math.floor(z0 / C); j <= Math.floor(z1 / C); j++) {
        const key = i + ',' + j;
        if (!rej.has(key)) rej.set(key, []);
        rej.get(key).push(k);
      }
    }
  });
  const cerca = (x, z) => {
    const s = new Set(), i0 = Math.floor(x / C), j0 = Math.floor(z / C);
    for (let i = i0 - 1; i <= i0 + 1; i++) for (let j = j0 - 1; j <= j0 + 1; j++) for (const k of rej.get(i + ',' + j) || []) s.add(k);
    return s;
  };
  const roads = map.roads.filter(r => Array.isArray(r.p) && r.p.length >= 2 && !r.dirt && (!soloArrecife || !(r.pdc || r.este)));
  const tramos = [], porCalle = new Map(), puntos = [];
  let total = 0, falta = 0, hecho = 0;
  roads.forEach((r, ri) => {
    // puntos a lo largo de la calle, cada PASO metros
    const pts = [];
    let s = 0, sig = PASO / 2;
    for (let i = 1; i < r.p.length; i++) {
      const [ax, az] = r.p[i - 1], [bx, bz] = r.p[i], L = Math.hypot(bx - ax, bz - az);
      if (L < 0.01) continue;
      const u = [(bx - ax) / L, (bz - az) / L];
      while (sig <= s + L) {
        const f = (sig - s) / L;
        pts.push({ x: ax + (bx - ax) * f, z: az + (bz - az) * f, u, s: sig });
        sig += PASO;
      }
      s += L;
    }
    if (!pts.length) return;
    const nombre = r.name || '';
    if (!porCalle.has(nombre)) porCalle.set(nombre, { calle: nombre, hecho: 0, falta: 0, nada: 0 });
    const acc = porCalle.get(nombre);
    const max = (r.w || 6.5) / 2 + FONDO;
    for (const lado of ['der', 'izq']) {
      const sg = lado === 'der' ? 1 : -1;
      const marcas = pts.map((q) => {
        const n = [-q.u[1] * sg, q.u[0] * sg];
        const cand = cerca(q.x, q.z);
        // el eje de la calle no debería caer dentro de un edificio; si cae, ese punto no vale
        let mejor = null;
        for (const k of cand) {
          const b = B[k];
          if (dentro(b.p, q.x, q.z)) return { q, c: 'dentro' };
          const t = rayo(q.x, q.z, n[0], n[1], b.p, max);
          if (t !== null && (!mejor || t < mejor.t)) mejor = { t, k };
        }
        if (!mejor) return { q, c: 'nada' };
        const hx = q.x + n[0] * mejor.t, hz = q.z + n[1] * mejor.t;
        const aMano = HECHOS.some(([x1, z1, x2, z2]) => {
          const ex = x2 - x1, ez = z2 - z1, E = ex * ex + ez * ez || 1;
          const f = Math.max(0, Math.min(1, ((hx - x1) * ex + (hz - z1) * ez) / E));
          return Math.hypot(x1 + ex * f - hx, z1 + ez * f - hz) < 2.5;
        });
        return { q, c: generico(B[mejor.k]) && !aMano ? 'falta' : 'hecho', t: mejor.t, n, k: mejor.k, h: B[mejor.k].h };
      });
      for (const m of marcas) {
        if (m.t) puntos.push([Math.round(m.q.x + m.n[0] * m.t), Math.round(m.q.z + m.n[1] * m.t), m.c === 'falta' ? 0 : 1]);
        if (m.c === 'falta') { acc.falta += PASO; falta += PASO; total += PASO; }
        else if (m.c === 'hecho') { acc.hecho += PASO; hecho += PASO; total += PASO; }
        else acc.nada += PASO;
      }
      // tiradas seguidas que faltan (se saltan huecos cortos)
      let cur = null;
      const cerrar = () => {
        if (cur && cur.pts.length * PASO >= 8) {
          tramos.push({ calle: nombre, road: ri, lado, ped: r.ped ? 1 : 0, w: r.w || 6.5, L: cur.pts.length * PASO,
            d: +(cur.dsum / cur.pts.length).toFixed(1),
            este: r.este ? 1 : 0, pdc: r.pdc ? 1 : 0,
            // (Version 229) cada mirada lleva ademas el punto de fachada que toca, el edificio (k) y su alto: lo usa el cruce con las fotos
            pts: cur.pts.map(m => [+m.q.x.toFixed(1), +m.q.z.toFixed(1), +(Math.atan2(m.q.u[0], -m.q.u[1]) * 180 / Math.PI).toFixed(0),
              +(m.q.x + m.n[0] * m.t).toFixed(2), +(m.q.z + m.n[1] * m.t).toFixed(2), m.k, m.h || 0]) });
        }
        cur = null;
      };
      let ultimo = -1e9;
      for (const m of marcas) {
        if (m.c === 'falta') {
          if (cur && m.q.s - ultimo > HUECO) cerrar();
          if (!cur) cur = { pts: [], dsum: 0 };
          cur.pts.push(m);
          cur.dsum += m.t;
          ultimo = m.q.s;
        }
      }
      cerrar();
    }
  });
  const calles = [...porCalle.values()].filter(c => c.hecho + c.falta > 0).sort((a, b) => b.falta - a.falta);
  return { fecha: new Date().toISOString(), paso: PASO, metros: { total, hecho, falta }, calles, tramos, puntos };
}

export async function guardar(r, url) {
  const res = await fetch(url, { method: 'POST', body: JSON.stringify(r) });
  return res.text();
}
