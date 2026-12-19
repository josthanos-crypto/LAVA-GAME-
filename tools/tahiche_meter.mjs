// Pasa los datos de OpenStreetMap de la subida a Tahíche y del pueblo (../data/tahiche_osm/*.json, los baja
// tools/tahiche_bajar.py) al formato del juego y los deja en public/map/tahiche.json.
// Es el conversor de Costa Teguise (tools/costa_teguise_meter.mjs) mirando al norte: las piezas llevan `tahiche`
// (`norte` ya lo usan las calles del norte de Arrecife de public/extras/arrecife-norte-datos.js).
// No toca public/map/arrecife.json ni costa-teguise.json: el juego junta los tres al cargar (src/mapaTahiche.js).
// Uso (desde la carpeta del juego):  node tools/tahiche_meter.mjs
import { readFileSync, writeFileSync, existsSync } from 'fs';
import { meterCercado } from './cercado_nuevo.mjs';

const AQUI = new URL('..', import.meta.url);
const lee = (ruta) => JSON.parse(readFileSync(new URL(ruta, AQUI), 'utf8'));
const raw = {};
const lista = (k) => {
  if (!raw[k]) raw[k] = existsSync(new URL(`../data/tahiche_osm/${k}.json`, AQUI)) ? lee(`../data/tahiche_osm/${k}.json`) : [];
  return raw[k];
};
const viejo = lee('public/map/arrecife.json');
const este = lee('public/map/costa-teguise.json');
// las calles y casas del norte de Arrecife que el juego mete al cargar (public/extras/arrecife-mapa.js)
const norte = (() => {
  const window = {};
  // eslint-disable-next-line no-new-func
  new Function('window', readFileSync(new URL('public/extras/arrecife-norte-datos.js', AQUI), 'utf8'))(window);
  return window.ARRECIFE_NORTE || { calles: [], casas: [] };
})();
const SALIDA = new URL('public/map/tahiche.json', AQUI);

const LAT0 = 28.9625, LON0 = -13.55, R = 6378137;
const r2 = (v) => Math.round(v * 100) / 100;
const r1 = (v) => Math.round(v * 10) / 10;
const toXZ = (lat, lon) => [
  r2((lon - LON0) * (Math.PI / 180) * R * Math.cos(LAT0 * Math.PI / 180)),
  r2(-(lat - LAT0) * (Math.PI / 180) * R),
];

const ANCHO = {
  motorway: 14, trunk: 13, primary: 11, secondary: 9.5, tertiary: 8, unclassified: 6.5, residential: 6.5,
  living_street: 5.5, motorway_link: 8, trunk_link: 8, primary_link: 8, secondary_link: 7, tertiary_link: 7,
};
const geo = (el) => (el.geometry || []).filter(Boolean).map(g => toXZ(g.lat, g.lon));
const largo = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const centro = (p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
const kmh = (v) => { const n = parseInt(String(v || '').replace(/[^0-9]/g, ''), 10); return n > 0 && n < 130 ? n : 0; };
const enPoligono = (P, x, z) => {
  let d = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [ax, az] = P[i], [bx, bz] = P[j];
    if ((az > z) !== (bz > z) && x < ax + (z - az) / (bz - az) * (bx - ax)) d = !d;
  }
  return d;
};

// ---------- hasta dónde llega esta tanda ----------
// De donde se acaban las calles del norte de Arrecife (z = -3003: la LZ-1 ya sube hasta ahí con sus dos calzadas, y
// al este de x = 770 no había nada al norte de la circunvalación) hasta pasado Tahíche (z = -7300, como el este), y
// por el este hasta tocar Costa Teguise (x = 1900 y su borde en diagonal). Nazaret y Teguise pueblo, otra tanda.
const Z_NORTE_VIEJO = -3003.4, X_NORTE_VIEJO = 770.6;
const TAHICHE = [[-1000, -7300], [1900, -7300], [1900, -3100], [2450, -2800], [2450, -2300], [X_NORTE_VIEJO, -2300],
  [X_NORTE_VIEJO, Z_NORTE_VIEJO], [-1000, Z_NORTE_VIEJO]];
const dentro = ([x, z]) => enPoligono(TAHICHE, x, z);
// para las calles, 130 m más hacia lo de siempre: una calle nueva puede empezar en la punta de una vieja que se
// acaba antes del borde. En esa franja solo entra lo que no pisa una calle que ya está
const MARGEN = 130;
const CALLES = [[-1000, -7300], [1900, -7300], [1900, -3100], [2450, -2800], [2450, -2300 + MARGEN], [X_NORTE_VIEJO - MARGEN, -2300 + MARGEN],
  [X_NORTE_VIEJO - MARGEN, Z_NORTE_VIEJO + MARGEN], [-1000, Z_NORTE_VIEJO + MARGEN]];
const dentroCalles = ([x, z]) => enPoligono(CALLES, x, z);
/** los trozos de una línea que caen dentro (cada uno acaba justo en el borde) */
function recortar(p, cabe) {
  const d = p.map(cabe);
  if (d.every(Boolean)) return [p];
  if (!d.some(Boolean)) return [];
  const corte = (a, b) => {   // a dentro, b fuera: el último punto de dentro
    let lo = 0, hi = 1;
    for (let n = 0; n < 14; n++) {
      const m = (lo + hi) / 2;
      if (cabe([a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m])) lo = m; else hi = m;
    }
    return [r2(a[0] + (b[0] - a[0]) * lo), r2(a[1] + (b[1] - a[1]) * lo)];
  };
  const trozos = [];
  let run = null;
  for (let i = 0; i < p.length; i++) {
    if (d[i]) {
      if (!run) { run = []; if (i > 0) run.push(corte(p[i], p[i - 1])); }
      run.push(p[i]);
    } else if (run) {
      run.push(corte(p[i - 1], p[i]));
      trozos.push(run);
      run = null;
    }
  }
  if (run) trozos.push(run);
  return trozos.filter(t => t.length >= 2 && largo(t) >= 25);
}

// ---------- lo que ya está (Arrecife, su norte y el este) ----------
const callesViejas = [...viejo.roads, ...norte.calles, ...este.roads].filter(r => r.p?.length > 1);
const casasViejas = [...viejo.buildings, ...norte.casas, ...este.buildings].filter(b => b.p?.length > 2);
const clave = (p) => Math.round(p[0] / 2) + ',' + Math.round(p[1] / 2);
const yaEstan = new Set(callesViejas.flatMap(r => [clave(r.p[0]) + '|' + clave(r.p.at(-1)), clave(r.p.at(-1)) + '|' + clave(r.p[0])]));
// los tramos de las calles que ya están cerca de la zona, por celdas: para no pintar dos veces el trozo que ya está.
// Una calle nueva pisa una vieja si va por su mismo eje (a menos de 2,5 m: son los mismos puntos de OpenStreetMap);
// un ramal que se le acerca para unirse a ella no la pisa
const CEL = 20, PISA = 2.5;
const tramosViejos = new Map();
for (const r of callesViejas) {
  if (r.ped || r.dirt) continue;
  for (let i = 0; i < r.p.length - 1; i++) {
    const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
    if (Math.max(ax, bx) < -1200 || Math.min(ax, bx) > 2700 || Math.max(az, bz) < -7500 || Math.min(az, bz) > -2000) continue;
    for (let cx = Math.floor((Math.min(ax, bx) - PISA) / CEL); cx <= Math.floor((Math.max(ax, bx) + PISA) / CEL); cx++) {
      for (let cz = Math.floor((Math.min(az, bz) - PISA) / CEL); cz <= Math.floor((Math.max(az, bz) + PISA) / CEL); cz++) {
        const k = cx + ',' + cz;
        if (!tramosViejos.has(k)) tramosViejos.set(k, []);
        tramosViejos.get(k).push([ax, az, bx, bz]);
      }
    }
  }
}
const distTramo = (x, z, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
  return Math.hypot(x - ax - dx * t, z - az - dz * t);
};
const pisaVieja = ([x, z]) => (tramosViejos.get(Math.floor(x / CEL) + ',' + Math.floor(z / CEL)) || []).some(([ax, az, bx, bz]) => distTramo(x, z, ax, az, bx, bz) < PISA);
const puntasViejas = callesViejas.filter(r => !r.ped && !r.dirt).flatMap(r => [r.p[0], r.p.at(-1)])
  .filter(q => q[0] > -1200 && q[0] < 2700 && q[1] < -2000 && q[1] > -7500);

// ---------- calles: se parten en los cruces (el tráfico del juego solo enlaza las calles por sus puntas) ----------
const VIAS = /^(motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link|pedestrian)$/;
const vias = [];
{
  const vistas = new Set();
  for (const el of lista('calles')) {
    if (el.type !== 'way' || vistas.has(el.id) || !VIAS.test(el.tags?.highway || '') || !el.nodes || (el.geometry || []).length !== el.nodes.length) continue;
    vistas.add(el.id);
    vias.push(el);
  }
}
const esGrande = (t) => /^(trunk|motorway)$/.test(t.highway);
const esRotonda = (t) => t.junction === 'roundabout' || t.junction === 'circular';
// quién usa cada nodo
const usos = new Map();
for (const el of vias) {
  const t = el.tags, peat = t.highway === 'pedestrian';
  for (const id of new Set(el.nodes)) {
    let u = usos.get(id);
    if (!u) usos.set(id, u = { n: 0, grande: 0, rotonda: 0, coches: 0 });
    u.n++;
    if (/^(trunk|motorway)/.test(t.highway)) u.grande++;
    if (esRotonda(t)) u.rotonda++;
    if (!peat) u.coches++;
  }
}
const trozosDeVia = (el) => {
  const t = el.tags, n = el.nodes.length, cortes = [0];
  for (let i = 1; i < n - 1; i++) {
    const u = usos.get(el.nodes[i]);
    if (!u || u.n < 2) continue;
    // la carretera grande (cada calzada de la LZ-1) solo se parte en las rotondas: en la boca de una calle o de un
    // ramal el juego pondría un paso de peatones cruzándola (los pasos de verdad, los de OpenStreetMap, sí salen)
    if (esGrande(t) && !esRotonda(t) && !u.rotonda) continue;
    if (t.highway === 'pedestrian' ? u.n < 2 : u.coches < 2) continue;
    cortes.push(i);
  }
  cortes.push(n - 1);
  const out = [];
  for (let k = 0; k + 1 < cortes.length; k++) out.push(el.geometry.slice(cortes[k], cortes[k + 1] + 1).map(g => toXZ(g.lat, g.lon)));
  return out;
};

const roads = [], one = [], two = [], puentes = [];
const cuenta = { vias: 0, trozos: 0, repetidas: 0, recortadas: 0, fuera: 0, cortadas: 0, enPunta: 0 };
for (const el of vias) {
  const t = el.tags || {};
  cuenta.vias++;
  for (let p of trozosDeVia(el)) {
    if (p.length < 2) continue;
    cuenta.trozos++;
    if (!p.some(dentroCalles)) { cuenta.fuera++; continue; }
    if (yaEstan.has(clave(p[0]) + '|' + clave(p.at(-1)))) { cuenta.repetidas++; continue; }
    // lo que cae fuera de la zona (en la franja de margen) y pisa una calle que ya está, no entra; se deja un punto
    // más por cada lado, para que empalme con ella
    if (p.some(q => !dentro(q))) {
      const vale = p.map(q => dentro(q) || !pisaVieja(q));
      let a = vale.indexOf(true), b = vale.lastIndexOf(true);
      if (a < 0) { cuenta.repetidas++; continue; }
      const a0 = a, b0 = b;
      a = Math.max(0, a - 1); b = Math.min(p.length - 1, b + 1);
      if (a > 0 || b < p.length - 1 || a < a0 || b > b0) { p = p.slice(a, b + 1).map(q => [...q]); cuenta.recortadas++; }
      // la calle vieja se acaba en el borde de su recorte, en mitad de un tramo de OpenStreetMap: si su punta cae en
      // el tramo del punto de más, la calle nueva empieza (o acaba) justo en esa punta
      const enTramo = (v, x) => {   // v: el último punto bueno; x: el punto de más
        let o = null, mejor = Infinity;
        for (const q of puntasViejas) {
          if (distTramo(q[0], q[1], v[0], v[1], x[0], x[1]) > PISA) continue;
          const d = Math.hypot(q[0] - v[0], q[1] - v[1]);
          if (d < mejor) { mejor = d; o = q; }
        }
        return o;
      };
      if (a < a0) { const o = enTramo(p[1], p[0]); if (o) { p[0] = [o[0], o[1]]; cuenta.enPunta++; } }
      if (b > b0) { const o = enTramo(p.at(-2), p.at(-1)); if (o) { p[p.length - 1] = [o[0], o[1]]; cuenta.enPunta++; } }
      if (p.length < 2 || largo(p) < 1) continue;
    }
    const hw = t.highway, ped = hw === 'pedestrian';
    const trozos = recortar(p, dentroCalles);
    if (!trozos.length) { cuenta.fuera++; continue; }
    if (trozos.length > 1 || trozos[0] !== p) cuenta.cortadas++;
    for (p of trozos) {
      // las carreteras de un solo sentido (cada calzada de una carretera partida, los ramales): más estrechas que la
      // de dos sentidos de su clase, que si no las dos calzadas se pisan
      const unSentido = (t.oneway === 'yes' || t.oneway === '1' || t.oneway === '-1') && !esRotonda(t);
      const estrecha = { primary: 7.5, secondary: 7, tertiary: 6.5, primary_link: 6.5, secondary_link: 6, tertiary_link: 6, trunk_link: 7 }[hw];
      const ancho = ped ? 5 : (unSentido && estrecha) ? estrecha : (ANCHO[hw] || 6.5);
      const rd = {
        w: ancho, major: /^(motorway|trunk|primary|secondary)/.test(hw) ? 1 : 0, ...(ped ? { ped: 1 } : {}),
        name: t.name || '', p, tahiche: 1, hw,
      };
      if (t.ref) rd.ref = t.ref;
      if (Number(t.lanes) > 0) rd.lanes = Number(t.lanes);
      if (esRotonda(t)) rd.rb = 1;
      if (t.bridge && t.bridge !== 'no') rd.br = 1;
      if (t.tunnel && t.tunnel !== 'no') rd.tu = 1;
      if (t.layer && Number(t.layer)) rd.ly = Number(t.layer);
      if (t.sidewalk) rd.sw = t.sidewalk;
      if (t.lane_markings === 'no') rd.lm = 0;
      if (t.surface && !/asphalt|paved|concrete/.test(t.surface)) rd.sf = t.surface;
      if (t.oneway === 'yes' || t.oneway === '1' || t.oneway === '-1') rd.ow1 = 1;
      roads.push(rd);
      if (rd.br || rd.tu) puentes.push({ tipo: rd.br ? 'puente' : 'tunel', capa: rd.ly || 0, hw, name: rd.name, ref: t.ref || '', w: rd.w, p });
      // sentidos (igual que tools/sentidos.mjs)
      if (!ped) {
        const ln = Number(t.lanes) || 0, v = kmh(t.maxspeed);
        const ow = t.oneway === 'yes' || t.oneway === '1' || t.oneway === 'true' || rd.rb || (hw === 'motorway' && t.oneway !== 'no');
        // (se apuntan en la calle y se sacan al final, cuando ya se sabe cuáles se quedan)
        rd._sen = { ln, v, al: t.oneway === '-1' || t.oneway === 'reverse' ? -1 : ow ? 1 : 0 };
      }
    }
  }
}

// ---------- empalmes con las calles que ya están ----------
// Las calles de siempre se acaban en el borde de su recorte, en mitad de un tramo, y las del este en x = 1900. Cada
// punta nueva que queda a menos de 30 m de una punta vieja se lleva hasta ella: si está casi encima, se pone justo
// encima (el tráfico enlaza las calles por la punta, redondeada al metro); si no, la calle se alarga hasta allí
// cuando la vieja sigue en la misma dirección (es su continuación, no una calle de al lado).
{
  let pegadas = 0, alargadas = 0;
  const puntasNuevas = roads.flatMap(r => [r.p[0], r.p.at(-1)]);
  for (const r of roads) {
    if (r.ped) continue;
    for (const fin of [0, 1]) {
      const e = fin ? r.p.at(-1) : r.p[0];
      if (dentro(e) && e[0] < 1890 && e[1] < Z_NORTE_VIEJO - 40) continue;   // bien dentro: no es un borde
      let o = null, d = 30;
      for (const q of puntasViejas) { const dd = Math.hypot(q[0] - e[0], q[1] - e[1]); if (dd < d) { d = dd; o = q; } }
      if (!o) continue;
      if (d < 3) {
        if (d > 0.001) { console.log("  pega", r.name || r.hw, [...e], "->", o); e[0] = o[0]; e[1] = o[1]; pegadas++; }
        continue;
      }
      if (puntasNuevas.some(q => q !== e && Math.hypot(q[0] - o[0], q[1] - o[1]) < 0.6)) continue;   // ya llega otra
      const v = fin ? r.p.at(-2) : r.p[1], ux = e[0] - v[0], uz = e[1] - v[1], wx = o[0] - e[0], wz = o[1] - e[1];
      const cos = (ux * wx + uz * wz) / ((Math.hypot(ux, uz) * Math.hypot(wx, wz)) || 1);
      if (cos < 0.7) continue;
      console.log("  alarga", r.name || r.hw, e, "->", o);
      if (fin) r.p.push([o[0], o[1]]); else r.p.unshift([o[0], o[1]]);
      alargadas++;
    }
  }
  console.log('empalmes con las calles que ya están: puntas puestas encima', pegadas, '· calles alargadas', alargadas);
}

// ---------- fuera los cabos sueltos de la franja de margen ----------
// En la franja de margen (ya dentro de lo de siempre) hay calles de OpenStreetMap que el mapa viejo no trae. Las que
// unen lo nuevo con una calle vieja se quedan; las que se quedarían colgando (un trozo que acaba en el corte, sin
// llegar a ninguna calle) se quitan, y así hasta que no queda ninguna.
{
  const k1 = (q) => Math.round(q[0]) + ',' + Math.round(q[1]);
  let quitadas = 0;
  for (let vuelta = 0; vuelta < 20; vuelta++) {
    const veces = new Map();
    for (const r of roads) for (const q of [r.p[0], r.p.at(-1)]) veces.set(k1(q), (veces.get(k1(q)) || 0) + 1);
    // (una punta también está cogida si cae en mitad de otra calle nueva)
    const enMedio = new Set(roads.flatMap(r => r.p.slice(1, -1).map(k1)));
    const cogida = (q) => veces.get(k1(q)) > 1 || enMedio.has(k1(q)) || pisaVieja(q) || puntasViejas.some(o => Math.hypot(o[0] - q[0], o[1] - q[1]) < 1.5);
    const antes = roads.length;
    for (let i = roads.length - 1; i >= 0; i--) {
      const r = roads[i];
      if (r.p.every(dentro)) continue;
      const fuera0 = !dentro(r.p[0]), fuera1 = !dentro(r.p.at(-1));
      if ((fuera0 && !cogida(r.p[0])) || (fuera1 && !cogida(r.p.at(-1)))) roads.splice(i, 1);
    }
    quitadas += antes - roads.length;
    if (antes === roads.length) break;
  }
  console.log('cabos sueltos quitados en la franja de margen', quitadas);
}
// los sentidos de las calles que se quedan (igual que tools/sentidos.mjs)
for (const rd of roads) {
  const s = rd._sen;
  delete rd._sen;
  if (!s) continue;
  const plano = rd.p.flat().map(v => Math.round(v * 10) / 10);
  if (s.al < 0) {
    const q = [];
    for (let i = plano.length - 2; i >= 0; i -= 2) q.push(plano[i], plano[i + 1]);
    one.push([s.ln, s.v, ...q]);
  } else if (s.al > 0) one.push([s.ln, s.v, ...plano]);
  else two.push([s.ln, s.v, ...plano]);
}
for (let i = puentes.length - 1; i >= 0; i--) if (!roads.some(r => r.p === puentes[i].p)) puentes.splice(i, 1);

// ---------- rotondas: anillos de calzada casi redondos ----------
const roundabouts = [];
{
  const arcos = roads.filter(r => r.rb);
  const nodo = (q) => Math.round(q[0] * 2) + ',' + Math.round(q[1] * 2);
  const grupo = new Map();
  const raiz = (i) => { while (grupo.get(i) !== i) i = grupo.get(i); return i; };
  arcos.forEach((_, i) => grupo.set(i, i));
  const porNodo = new Map();
  arcos.forEach((r, i) => {
    for (const q of r.p) {
      const k = nodo(q);
      if (porNodo.has(k)) grupo.set(raiz(i), raiz(porNodo.get(k)));
      else porNodo.set(k, i);
    }
  });
  const anillos = new Map();
  arcos.forEach((r, i) => { const g = raiz(i); if (!anillos.has(g)) anillos.set(g, []); anillos.get(g).push(r); });
  for (const rs of anillos.values()) {
    // puntos repartidos cada 2 m por el anillo (el centro no se va hacia donde hay más puntos)
    const pts = [];
    for (const r of rs) for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 2));
      for (let k = 0; k < n; k++) pts.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]);
    }
    if (pts.length < 6) continue;
    const [cx, cz] = centro(pts);
    const d = pts.map(q => Math.hypot(q[0] - cx, q[1] - cz)), rm = d.reduce((s, v) => s + v, 0) / d.length;
    const desv = Math.sqrt(d.reduce((s, v) => s + (v - rm) ** 2, 0) / d.length);
    // ¿da la vuelta entera? (que haya puntos en los ocho rumbos)
    const rumbos = new Set(pts.map(q => Math.floor((Math.atan2(q[1] - cz, q[0] - cx) + Math.PI) / (Math.PI / 4)) % 8));
    const w = Math.max(...rs.map(r => r.w));
    const redonda = rumbos.size === 8 && desv / rm < 0.12 && rm >= 5 && rm <= 60;
    for (const r of rs) r.anillo = redonda ? 1 : 0;
    // (las que ya están en el mapa de siempre o en el del este no se repiten)
    if (redonda && !(este.roundabouts || []).some(o => Math.hypot(o[0] - cx, o[1] - cz) < 5)) roundabouts.push([r2(cx), r2(cz), Math.round(rm * 10) / 10, w]);
  }
}

// ---------- edificios ----------
const buildings = [];
// los que ya están: por celdas, para mirar si el centro de uno nuevo cae dentro de uno viejo
const CV = 50, viejasPorCelda = new Map();
for (const b of casasViejas) {
  const xs = b.p.map(q => q[0]), zs = b.p.map(q => q[1]);
  if (Math.max(...xs) < -1300 || Math.min(...xs) > 2700 || Math.max(...zs) < -7500 || Math.min(...zs) > -2000) continue;
  for (let cx = Math.floor(Math.min(...xs) / CV); cx <= Math.floor(Math.max(...xs) / CV); cx++) {
    for (let cz = Math.floor(Math.min(...zs) / CV); cz <= Math.floor(Math.max(...zs) / CV); cz++) {
      const k = cx + ',' + cz;
      if (!viejasPorCelda.has(k)) viejasPorCelda.set(k, []);
      viejasPorCelda.get(k).push(b.p);
    }
  }
}
const yaHayCasa = ([x, z]) => (viejasPorCelda.get(Math.floor(x / CV) + ',' + Math.floor(z / CV)) || []).some(p => enPoligono(p, x, z));
const altura = (t, id) => {
  if (t.height && parseFloat(t.height) > 0) return parseFloat(t.height);
  if (t['building:levels'] && parseFloat(t['building:levels']) > 0) return parseFloat(t['building:levels']) * 3.1 + 0.4;
  const s = id % 100, b = t.building;
  if (/^(house|bungalow|detached|semidetached_house|terrace|cabin|garage|garages|shed|hut|roof)$/.test(b)) return /garage|shed|hut|roof/.test(b) ? 2.8 : 3.5 + (s % 3) * 0.6;
  if (b === 'hotel' || t.tourism === 'hotel') return 9.7;
  if (b === 'apartments') return 6.6;
  if (/commercial|retail|supermarket/.test(b)) return 5 + (s % 3);
  if (/industrial|warehouse/.test(b)) return 6 + (s % 4);
  if (b === 'church' || b === 'chapel' || t.amenity === 'place_of_worship') return 7;
  if (/school|university|civic|public/.test(b)) return 6.6;
  if (b === 'museum') return 4.2;
  return 3.5 + (s % 4) * 1.05;   // «yes»: en el pueblo casi todo son casas de una o dos plantas
};
const tipo = (t) => (t.building === 'church' || t.building === 'chapel') ? 'church' : /industrial|warehouse/.test(t.building) ? 'industrial'
  : /apartments|residential|house|detached|terrace|bungalow|hotel/.test(t.building) ? 'res' : 'gen';
// las gasolineras de la carretera (las dos Moeve del km 2) caen 150 m al sur del borde, donde ya están las calles
// pero no había ni surtidores ni tienda: entran ellas y los edificios de su solar
const SOLAR_GASOLINERA = 70;
const gasolineras = [];
for (const el of lista('gasolineras')) {
  const p = el.geometry ? geo(el) : null;
  const pt = el.lat != null ? toXZ(el.lat, el.lon) : p ? centro(p) : null;
  if (!pt) continue;
  const enZona = dentro(pt) || (pt[0] > 300 && pt[0] < 1000 && pt[1] > Z_NORTE_VIEJO && pt[1] < -2300);
  const repetida = [...(viejo.fuel || []), ...(este.fuel || [])].some(f => Math.hypot(f.x - pt[0], f.z - pt[1]) < 60);
  if (!enZona || repetida) continue;
  gasolineras.push({ pt, t: el.tags || {} });
}
const enSolarGasolinera = (c) => gasolineras.some(g => Math.hypot(g.pt[0] - c[0], g.pt[1] - c[1]) < SOLAR_GASOLINERA);
const techos = [];   // las marquesinas (building = roof) junto a una gasolinera: no se levantan como casa
let casasRepetidas = 0;
const meteEdificio = (p, t, id) => {
  if (p.length < 4) return;
  if (Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) > 0.05) p = [...p, p[0]];
  const c = centro(p.slice(0, -1));
  const gas = enSolarGasolinera(c);
  if (!dentro(c) && !gas) return;
  if (yaHayCasa(c)) { casasRepetidas++; return; }
  if (gas && t.building === 'roof') { techos.push(p); return; }
  const b = { h: Math.round(altura(t, id) * 10) / 10, k: tipo(t), p, tahiche: 1 };
  if (t.name) b.n = t.name;
  if (t['building:levels']) b.pl = Number(t['building:levels']) || undefined;
  if (t.building && t.building !== 'yes') b.tb = t.building;
  buildings.push(b);
};
const vistosEd = new Set();
for (const el of lista('edificios')) {
  if (el.type !== 'way' || vistosEd.has(el.id)) continue;
  vistosEd.add(el.id);
  meteEdificio(geo(el), el.tags || {}, el.id);
}
for (const el of lista('edificios_rel')) {
  if (el.type !== 'relation') continue;
  for (const m of el.members || []) {
    if (m.type !== 'way' || m.role !== 'outer' || !m.geometry || vistosEd.has(m.ref)) continue;
    vistosEd.add(m.ref);
    meteEdificio(m.geometry.map(g => toXZ(g.lat, g.lon)), el.tags || {}, el.id);
  }
}

// ---------- alturas de verdad: las plantas del Catastro (tools/tahiche_plantas.py), como src/plantas.js ----------
// Cada edificio coge las partes del Catastro cuyo centro cae dentro de su contorno y se queda con las plantas del
// cuerpo principal: la más alta que ocupe al menos un cuarto de la superficie. Altura = plantas x 3 m + 0,4 de peto.
// (El juego ya hace esto al cargar con public/map/plantas.json, pero ese archivo solo cubre Arrecife: aquí la altura
// va puesta en tahiche.json.) Fuente: Dirección General del Catastro.
const plantas = { conDato: 0, cambiados: 0, sinDato: 0, porPlantas: {} };
if (existsSync(new URL('../data/tahiche_plantas.json', AQUI))) {
  const partes = lee('../data/tahiche_plantas.json').partes || [];
  const CP = 32, rejilla = new Map();
  for (const q of partes) {
    const k = Math.floor(q[0] / CP) + ',' + Math.floor(q[1] / CP);
    if (!rejilla.has(k)) rejilla.set(k, []);
    rejilla.get(k).push(q);
  }
  for (const b of buildings) {
    const xs = b.p.map(q => q[0]), zs = b.p.map(q => q[1]);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
    const porPl = new Map();
    let total = 0;
    for (let cx = Math.floor(x0 / CP); cx <= Math.floor(x1 / CP); cx++) for (let cz = Math.floor(z0 / CP); cz <= Math.floor(z1 / CP); cz++) {
      for (const [x, z, pl, m2] of rejilla.get(cx + ',' + cz) || []) {
        if (x < x0 || x > x1 || z < z0 || z > z1 || !enPoligono(b.p, x, z)) continue;
        porPl.set(pl, (porPl.get(pl) || 0) + m2);
        total += m2;
      }
    }
    const arriba = [...porPl].filter(([pl]) => pl > 0);
    if (!total || !arriba.length) { plantas.sinDato++; continue; }
    arriba.sort((u, v) => v[0] - u[0]);
    const principal = (arriba.find(([, m2]) => m2 >= total * 0.25) || arriba.sort((u, v) => v[1] - u[1])[0])[0];
    const h = Math.round((principal * 3 + 0.4) * 10) / 10;
    plantas.conDato++;
    plantas.porPlantas[principal] = (plantas.porPlantas[principal] || 0) + 1;
    if (Math.abs(h - b.h) > 0.5) plantas.cambiados++;
    b.hOsm = b.h;
    b.h = h;
    b.pl = principal;
    b.cat = 1;   // altura del Catastro
  }
  console.log('alturas del Catastro:', partes.length, 'partes ·', plantas.conDato, 'edificios con dato (', plantas.cambiados, 'cambian) ·', plantas.sinDato, 'sin dato · por plantas', JSON.stringify(plantas.porPlantas));
} else console.log('alturas del Catastro: falta ../data/tahiche_plantas.json (python tools/tahiche_plantas.py); se quedan las estimadas');

// ---------- Cercado Nuevo (tools/cercado_nuevo.mjs): las calles de OpenStreetMap y las casas del Catastro que faltaban
// en la urbanización al oeste de la LZ-1, a la altura de las gasolineras (al sur del corte de z = -3003) ----------
const cercado = meterCercado({ vias, trozosDeVia, roads, buildings, callesViejas, casasViejas, aqui: AQUI, ANCHO, one, two });
console.log('Cercado Nuevo:', cercado.calles, 'calles (' + Math.round(cercado.metros) + ' m:', [...cercado.nombres].join(', ') + ') ·',
  cercado.casas, 'casas del Catastro (por plantas', JSON.stringify(cercado.porPlantas) + ') ·', cercado.yaEstaban, 'que ya estaban ·',
  cercado.sinPlantas, 'sin planta sobre rasante');

// ---------- rótulos de los negocios con nombre: pegados a la pared más cercana ----------
const CAT = (t) => {
  const v = t.shop || t.amenity || t.tourism || t.office || t.craft || t.leisure || '';
  if (/supermarket|convenience|greengrocer/.test(v)) return 'super';
  if (/restaurant|cafe|bar|pub|fast_food|ice_cream/.test(v)) return 'food';
  if (/pharmacy|clinic|doctors|dentist|hospital/.test(v)) return 'pharma';
  if (/bank|insurance/.test(v)) return 'bank';
  if (/electronics|mobile_phone|computer/.test(v)) return 'tech';
  if (/clothes|shoes|gift|jewelry|hotel|apartment|guest_house|hairdresser|hardware|garden_centre/.test(v)) return 'retail';
  return 'gen';
};
const FUERA = /^(parking|parking_entrance|bench|fountain|drinking_water|waste_basket|waste_disposal|recycling|toilets|bus_station|taxi|bicycle_parking|bicycle_rental|charging_station|vending_machine|atm|post_box|shelter|fuel|telephone|shower|information|viewpoint|artwork|attraction|picnic_site)$/;
const CELDA = 40, porCelda = new Map();
buildings.forEach((b) => {
  for (let i = 0; i < b.p.length - 1; i++) {
    const [ax, az] = b.p[i], [bx, bz] = b.p[i + 1];
    for (let cx = Math.floor((Math.min(ax, bx) - 20) / CELDA); cx <= Math.floor((Math.max(ax, bx) + 20) / CELDA); cx++) {
      for (let cz = Math.floor((Math.min(az, bz) - 20) / CELDA); cz <= Math.floor((Math.max(az, bz) + 20) / CELDA); cz++) {
        const k = cx + ',' + cz;
        if (!porCelda.has(k)) porCelda.set(k, []);
        porCelda.get(k).push([b, i]);
      }
    }
  }
});
// ---------- calles sin casas al lado (carreteras, ramales, caminos): sin acera ----------
{
  const hayCasa = (x, z) => {
    for (const [b, i] of porCelda.get(Math.floor(x / CELDA) + ',' + Math.floor(z / CELDA)) || []) {
      const [ax, az] = b.p[i], [bx, bz] = b.p[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
      const u = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
      if (Math.hypot(x - ax - dx * u, z - az - dz * u) < 20) return true;
    }
    return false;
  };
  for (const r of roads) {
    if (r.ped) continue;
    let con = 0, n = 0;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], m = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / 15));
      for (let k = 0; k < m; k++) { n++; if (hayCasa(ax + (bx - ax) * (k + 0.5) / m, az + (bz - az) * (k + 0.5) / m)) con++; }
    }
    if (con / n < 0.25) r.sa = 1;
  }
}

/** el punto más cercano de una calle con coches */
function calleCerca(x, z, max = 400) {
  let best = null;
  for (const r of roads) {
    if (r.ped) continue;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
      if (l2 < 1) continue;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
      const px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
      if (d < max && (!best || d < best.d)) best = { px, pz, d, dx, dz, r };
    }
  }
  return best;
}
/** un rótulo en la pared de `b` que mejor mira a (hx, hz): la más larga de las que dan hacia allí */
function rotuloEnPared(b, hx, hz, name, k) {
  const [cx, cz] = centro(b.p.slice(0, -1));
  let best = null;
  for (let i = 0; i < b.p.length - 1; i++) {
    const [ax, az] = b.p[i], [bx, bz] = b.p[i + 1], dx = bx - ax, dz = bz - az, l = Math.hypot(dx, dz);
    if (l < 4.2) continue;
    let nx = -dz / l, nz = dx / l;
    const mx = (ax + bx) / 2, mz = (az + bz) / 2;
    if ((mx - cx) * nx + (mz - cz) * nz < 0) { nx = -nx; nz = -nz; }
    const hl = Math.hypot(hx - mx, hz - mz) || 1, mira = ((hx - mx) * nx + (hz - mz) * nz) / hl;
    const nota = mira * 2 + Math.min(l, 14) / 14 - hl / 200;
    if (!best || nota > best.nota) best = { nota, x: r2(mx), z: r2(mz), nx: Math.round(nx * 1000) / 1000, nz: Math.round(nz * 1000) / 1000 };
  }
  if (!best) return null;
  b.s = 1;
  return { x: best.x, z: best.z, nx: best.nx, nz: best.nz, name, k, tahiche: 1 };
}

const signs = [], vistosN = new Set(), nombresPuestos = new Set();
const arte = [];   // las obras de arte con nombre (el Juguete del Viento de la rotonda): las hace el barrio
for (const el of lista('negocios')) {
  if (el.type !== 'node' || vistosN.has(el.id)) continue;
  vistosN.add(el.id);
  const t = el.tags || {}, pt = toXZ(el.lat, el.lon);
  if (!t.name || !dentro(pt)) continue;
  if (t.tourism === 'artwork') { arte.push({ x: pt[0], z: pt[1], n: t.name, tipo: t.artwork_type || '', autor: t.artist_name || '' }); continue; }
  if (FUERA.test(t.amenity || '') || FUERA.test(t.tourism || '')) continue;
  let best = null, bestD = 20;
  for (const [b, i] of porCelda.get(Math.floor(pt[0] / CELDA) + ',' + Math.floor(pt[1] / CELDA)) || []) {
    const [ax, az] = b.p[i], [bx, bz] = b.p[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz;
    if (l2 < 4) continue;
    const u = Math.max(0.15, Math.min(0.85, ((pt[0] - ax) * dx + (pt[1] - az) * dz) / l2));
    const px = ax + dx * u, pz = az + dz * u, d = Math.hypot(pt[0] - px, pt[1] - pz);
    if (d >= bestD) continue;
    const [cx, cz] = centro(b.p), l = Math.sqrt(l2);
    let nx = -dz / l, nz = dx / l;
    if ((px - cx) * nx + (pz - cz) * nz < 0) { nx = -nx; nz = -nz; }
    bestD = d;
    best = { x: r2(px), z: r2(pz), nx: Math.round(nx * 1000) / 1000, nz: Math.round(nz * 1000) / 1000, name: t.name, k: CAT(t), tahiche: 1, b };
  }
  if (best) { best.b.s = 1; delete best.b; signs.push(best); nombresPuestos.add(t.name); }
}

// ---------- los sitios con nombre que vienen como recinto (la Fundación César Manrique, el centro penitenciario,
// colegios, el polideportivo…): su contorno para el barrio y su rótulo en el edificio de dentro que da a la calle ----------
const cerrado = (p) => p.length >= 4 && Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) < 0.5;
const area = (p) => Math.abs(p.reduce((s, q, i) => { const n = p[(i + 1) % p.length]; return s + q[0] * n[1] - n[0] * q[1]; }, 0)) / 2;
const sitios = [];
{
  const vistos = new Set();
  for (const el of lista('sitios')) {
    if (el.type !== 'way' || vistos.has(el.id)) continue;
    vistos.add(el.id);
    const t = el.tags || {}, p = geo(el);
    if (!t.name || !cerrado(p)) continue;
    const c = centro(p.slice(0, -1));
    if (!dentro(c)) continue;
    const k = t.amenity || t.tourism || t.shop || t.leisure || t.office || t.landuse || '';
    if (/^(parking|residential|golf_course|landfill|fuel|park|playground|pitch)$/.test(k)) {
      // los parques y canchas van con las zonas verdes; el aparcamiento, con los aparcamientos
      continue;
    }
    const s = { n: t.name, k, p: p.map(q => [r1(q[0]), r1(q[1])]), a: Math.round(area(p)) };
    // ¿es el propio edificio? (su contorno coincide con una casa)
    const propio = buildings.find(b => { const cb = centro(b.p.slice(0, -1)); return Math.hypot(cb[0] - c[0], cb[1] - c[1]) < 1.5 && Math.abs(area(b.p) - area(p)) < 0.15 * area(p) + 4; });
    const dentroDe = propio ? [propio] : buildings.filter(b => { const cb = centro(b.p.slice(0, -1)); return enPoligono(p, cb[0], cb[1]); });
    s.edificios = dentroDe.length;
    if (propio) { s.edificio = 1; propio.n = propio.n || t.name; }
    for (const b of dentroDe) b.sitio = t.name;
    const calle = calleCerca(c[0], c[1]);
    if (calle) s.calle = [r1(calle.px), r1(calle.pz)];
    if (!nombresPuestos.has(t.name) && dentroDe.length && calle) {
      // el edificio más grande de los que dan a la calle
      const mejor = [...dentroDe].sort((x, y) => area(y.p) - area(x.p))[0];
      const rot = rotuloEnPared(mejor, calle.px, calle.pz, t.name, CAT(t));
      if (rot) { signs.push(rot); nombresPuestos.add(t.name); s.rotulo = 1; }
    }
    sitios.push(s);
  }
}

// ---------- gasolineras: en el centro de su marquesina (el techo de OpenStreetMap), con su lado largo como él ----------
const fuel = [];
for (const g of gasolineras) {
  let [x, z] = g.pt, a = 0, techo = null, dt = 45;
  for (const p of techos) { const c = centro(p.slice(0, -1)), d = Math.hypot(c[0] - x, c[1] - z); if (d < dt) { dt = d; techo = p; } }
  if (techo) {
    [x, z] = centro(techo.slice(0, -1));
    let lado = null;
    for (let i = 0; i < techo.length - 1; i++) { const l = Math.hypot(techo[i + 1][0] - techo[i][0], techo[i + 1][1] - techo[i][1]); if (!lado || l > lado.l) lado = { l, dx: techo[i + 1][0] - techo[i][0], dz: techo[i + 1][1] - techo[i][1] }; }
    a = Math.atan2(-lado.dz, lado.dx);   // el eje largo de la marquesina del juego es (cos a, -sin a)
  } else {
    const c = calleCerca(x, z, 80);
    if (c) a = Math.atan2(-c.dz, c.dx);
  }
  fuel.push({ x: r2(x), z: r2(z), brand: g.t.brand || g.t.name || 'GASOLINA', a: Math.round(a * 1000) / 1000, tahiche: 1, ...(g.t.name ? { n: g.t.name } : {}) });
}

// ---------- zonas verdes, canchas, piscinas, aparcamientos, árboles, pasos y semáforos ----------
const ZONA = { park: 'park', garden: 'garden', playground: 'playground', pitch: 'pitch' };
const areas = [];
for (const el of lista('zonas')) {
  const t = el.tags || {}, p = geo(el), k = ZONA[t.leisure];
  if (!k || !cerrado(p) || !dentro(centro(p))) continue;
  areas.push({ k, p, n: t.name || '', ...(k === 'pitch' ? { sport: t.sport || '' } : {}), tahiche: 1 });
}
const piscinas = lista('zonas').filter(el => el.tags?.leisure === 'swimming_pool').map(geo).filter(p => cerrado(p) && dentro(centro(p)));
const aparcamientos = lista('aparcamientos').map(geo).filter(p => cerrado(p) && dentro(centro(p)));
const trees = lista('arboles').filter(el => el.type === 'node').map(el => toXZ(el.lat, el.lon)).filter(q => dentro(q)).map(q => [r1(q[0]), r1(q[1])]);
const cross = [], luz = [];
for (const el of lista('rotondas_semaforos')) {
  if (el.type !== 'node') continue;
  const t = el.tags || {}, q = toXZ(el.lat, el.lon).map(r1);
  if (!dentro(q)) continue;
  if (t.highway === 'traffic_signals' || t.crossing === 'traffic_signals') luz.push(q);
  if ((t.highway === 'crossing' || t.crossing) && t.crossing !== 'no') cross.push(q);
}

// ---------- señales y paradas (como tools/sentidos.mjs) ----------
const stop = [], ceda = [], paradas = [];
for (const el of lista('senales')) {
  if (el.type !== 'node') continue;
  const t = el.tags || {}, q = toXZ(el.lat, el.lon).map(r1);
  if (!dentro(q)) continue;
  if (t.highway === 'stop') stop.push(q);
  if (t.highway === 'give_way') ceda.push(q);
  if (t.highway === 'bus_stop') paradas.push([...q, t.name || '', t.shelter === 'yes' ? 1 : 0, t.bench === 'yes' ? 1 : 0]);
}
const taxis = [];
for (const el of lista('taxis')) {
  const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null || lon == null) continue;
  const q = toXZ(lat, lon).map(r1);
  if (dentro(q)) taxis.push(q);
}

// ---------- paseos y carril bici (para más adelante: el barrio no los pinta todavía) ----------
const paseos = [];
for (const el of lista('paseos')) {
  const t = el.tags || {};
  if (el.type !== 'way' || !/^(footway|cycleway|path)$/.test(t.highway || '')) continue;
  const p = geo(el);
  if (p.length < 2 || !dentro(centro(p))) continue;
  paseos.push({ k: t.highway === 'cycleway' ? 'bici' : 'pie', n: t.name || '', p: p.map(q => [r1(q[0]), r1(q[1])]) });
}

// ---------- entradas y vías de servicio (highway = service): las pinta el barrio (src/tahicheServicio.js) ----------
// Las entradas del centro penitenciario y de la Fundación César Manrique, los accesos a aparcamientos y naves y alguna
// calle corta que OpenStreetMap trae como vía de servicio. No son calles del juego (no llevan tráfico, aceras ni pasos):
// van aparte, en `servicio`, y el barrio las pinta como una franja de asfalto o de tierra. Solo entran las seguras:
// las de dentro de un sitio con nombre (el centro penitenciario, la Fundación), las que traen de qué es el firme, las
// que tienen nombre de calle y las cortas (hasta 150 m) que salen de una calle del juego. Las largas del campo sin dato
// del firme (no se sabe si son de asfalto o de tierra) se quedan fuera, con los caminos de tierra.
const servicio = [];
const cuentaServicio = { vias: 0, sueltas: 0, metros: 0 };
{
  const TIERRA = /^(unpaved|dirt|earth|ground|gravel|fine_gravel|compacted|sand)$/;
  const cand = [];
  const vistas = new Set();
  for (const el of lista('paseos')) {
    const t = el.tags || {};
    if (el.type !== 'way' || vistas.has(el.id) || t.highway !== 'service' || (t.tunnel && t.tunnel !== 'no') || (t.bridge && t.bridge !== 'no')) continue;
    vistas.add(el.id);
    const p = geo(el);
    if (p.length < 2 || largo(p) < 6 || p.some(q => !dentro(q))) continue;
    cand.push({ el, t, p, vale: false });
  }
  const tocaCalle = (q) => { const c = calleCerca(q[0], q[1], 30); return !!c && c.d < c.r.w / 2 + 3; };
  const enSitio = (p) => sitios.some(s => p.some(q => enPoligono(s.p, q[0], q[1])));
  for (const c of cand) {
    const sale = tocaCalle(c.p[0]) || tocaCalle(c.p.at(-1));
    c.vale = enSitio(c.p) || (sale && (!!c.t.surface || !!c.t.name || largo(c.p) <= 150));
  }
  for (const c of cand) {
    if (!c.vale) { cuentaServicio.sueltas++; continue; }
    const t = c.t, w = t.service === 'driveway' ? 3.5 : t.service === 'parking_aisle' ? 5 : 4.5;
    const s = { w, p: c.p.map(q => [r1(q[0]), r1(q[1])]) };
    if (t.name) s.n = t.name;
    if (TIERRA.test(t.surface || '')) s.tierra = 1;
    if (t.access === 'private' || t.access === 'no') s.priv = 1;
    servicio.push(s);
    cuentaServicio.vias++;
    cuentaServicio.metros += largo(c.p);
  }
}

// ---------- límites y salida ----------
const todos = [...roads.flatMap(r => r.p), ...buildings.flatMap(b => b.p)];
const bounds = {
  minX: Math.min(...todos.map(q => q[0])), maxX: Math.max(...todos.map(q => q[0])),
  minZ: Math.min(...todos.map(q => q[1])), maxZ: Math.max(...todos.map(q => q[1])),
};
const out = {
  meta: {
    zona: 'La subida de Arrecife a Tahíche (LZ-1) y el pueblo de Tahíche', fuente: 'OpenStreetMap (ODbL)',
    fecha: new Date().toISOString().slice(0, 10), bounds, roads: roads.length, buildings: buildings.length, signs: signs.length,
  },
  roads, buildings, signs, fuel, areas, trees, roundabouts, piscinas, aparcamientos, puentes, taxis, sitios, arte, paseos, servicio,
  sentidos: { one, two, cross, luz, stop, ceda, paradas },
};
writeFileSync(SALIDA, JSON.stringify(out));
const km = roads.reduce((s, r) => s + largo(r.p), 0) / 1000;
console.log(`Tahíche: ${roads.length} calles (${km.toFixed(1)} km), ${buildings.length} edificios, ${signs.length} rótulos, ` +
  `${fuel.length} gasolineras, ${areas.length} zonas, ${trees.length} árboles, ${roundabouts.length} rotondas redondas, ` +
  `${puentes.length} puentes/túneles, ${piscinas.length} piscinas, ${aparcamientos.length} aparcamientos, ${sitios.length} sitios con nombre, ${arte.length} obras de arte, ${paseos.length} paseos`);
console.log('vías de OpenStreetMap', cuenta.vias, '· trozos al partirlas en los cruces', cuenta.trozos, '· repetidas', cuenta.repetidas, '· recortadas junto a lo viejo', cuenta.recortadas, '(acaban en la punta de la vieja:', cuenta.enPunta + ')',
  '· fuera de la zona', cuenta.fuera, '· cortadas en el borde', cuenta.cortadas, '· casas que ya estaban', casasRepetidas);
console.log('sentido único', one.length, '· doble', two.length, '· pasos', cross.length, '· semáforos', luz.length, '· STOP', stop.length, '· ceda', ceda.length, '· paradas', paradas.length, '· taxis', taxis.length);
console.log('sin acera', roads.filter(r => r.sa).length, '· autovía (trunk de un sentido)', roads.filter(r => /^trunk|^motorway/.test(r.hw) && r.ow1).length, '· arcos de rotonda', roads.filter(r => r.rb).length);
console.log('vías de servicio', cuentaServicio.vias, '(' + Math.round(cuentaServicio.metros) + ' m) · largas sin dato del firme o sueltas, fuera', cuentaServicio.sueltas);
console.log('gasolineras:', fuel.map(f => `${f.brand} ${f.x},${f.z} a=${f.a}`).join(' | '));
console.log('rótulos:', signs.map(s => s.name).join(' | '));
console.log('sitios:', sitios.map(s => `${s.n} [${s.k}] ${s.a} m2, ${s.edificios} edif.${s.rotulo ? ' (rótulo)' : ''}`).join(' | '));
console.log('arte:', arte.map(s => `${s.n} ${s.x},${s.z}`).join(' | '));
console.log('límites', bounds);
