// Pasa los datos de OpenStreetMap de Las Caletas y Costa Teguise (../data/costa_teguise_raw.json, los baja
// tools/costa_teguise_bajar.py) al formato del juego y los deja en public/map/costa-teguise.json.
// Es el conversor de Puerto del Carmen (tools/puerto_del_carmen_meter.mjs) mirando al este: las piezas llevan `este`.
// No toca public/map/arrecife.json: el juego junta los dos al cargar (src/mapaEste.js).
// Uso (desde la carpeta del juego):  node tools/costa_teguise_meter.mjs
import { readFileSync, writeFileSync } from 'fs';

const AQUI = new URL('..', import.meta.url);
const raw = JSON.parse(readFileSync(new URL('../data/costa_teguise_raw.json', AQUI), 'utf8'));
const viejo = JSON.parse(readFileSync(new URL('public/map/arrecife.json', AQUI), 'utf8'));
const SALIDA = new URL('public/map/costa-teguise.json', AQUI);

const LAT0 = 28.9625, LON0 = -13.55, R = 6378137;
const r2 = (v) => Math.round(v * 100) / 100;
const toXZ = (lat, lon) => [
  r2((lon - LON0) * (Math.PI / 180) * R * Math.cos(LAT0 * Math.PI / 180)),
  r2(-(lat - LAT0) * (Math.PI / 180) * R),
];
// la caja del mapa de siempre: dentro de ella puede haber calles que ya están (la Avenida Las Palmeras y el
// arranque de la carretera de Las Caletas); fuera, todo es nuevo
const VIEJO = viejo.meta.bounds;
const enCajaVieja = ([x, z], m = 0) => x <= VIEJO.maxX + m && z >= VIEJO.minZ - m;

const ANCHO = {
  motorway: 14, trunk: 13, primary: 11, secondary: 9.5, tertiary: 8, unclassified: 6.5, residential: 6.5,
  living_street: 5.5, motorway_link: 8, trunk_link: 8, primary_link: 8, secondary_link: 7, tertiary_link: 7,
};
const lista = (k) => raw[k] || [];
const geo = (el) => (el.geometry || []).filter(Boolean).map(g => toXZ(g.lat, g.lon));
const largo = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const centro = (p) => [p.reduce((s, q) => s + q[0], 0) / p.length, p.reduce((s, q) => s + q[1], 0) / p.length];
const kmh = (v) => { const n = parseInt(String(v || '').replace(/[^0-9]/g, ''), 10); return n > 0 && n < 130 ? n : 0; };

// ---------- hasta dónde llega esta tanda ----------
// Las Caletas (desde la rotonda de Los Mármoles) y Costa Teguise entera, hasta Los Ancones. Tahíche, Nazaret y
// Teguise pueblo se quedan fuera (otra tanda). El borde del oeste entra en el mapa de siempre: lo que ya está no se repite.
const ESTE = [[2450, -200], [2450, -2800], [1900, -3100], [1900, -7300], [8300, -7300], [8300, -200]];
const enPoligono = (P, x, z) => {
  let d = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [ax, az] = P[i], [bx, bz] = P[j];
    if ((az > z) !== (bz > z) && x < ax + (z - az) / (bz - az) * (bx - ax)) d = !d;
  }
  return d;
};
const dentro = ([x, z]) => enPoligono(ESTE, x, z);
/** los trozos de una línea que caen dentro (cada uno acaba justo en el borde) */
function recortar(p) {
  const d = p.map(dentro);
  if (d.every(Boolean)) return [p];
  if (!d.some(Boolean)) return [];
  const corte = (a, b) => {   // a dentro, b fuera: el último punto de dentro
    let lo = 0, hi = 1;
    for (let n = 0; n < 10; n++) {
      const m = (lo + hi) / 2;
      if (dentro([a[0] + (b[0] - a[0]) * m, a[1] + (b[1] - a[1]) * m])) lo = m; else hi = m;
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

// ---------- calles ----------
const clave = (p) => Math.round(p[0] / 2) + ',' + Math.round(p[1] / 2);
const yaEstan = new Set(viejo.roads.flatMap(r => [clave(r.p[0]) + '|' + clave(r.p.at(-1)), clave(r.p.at(-1)) + '|' + clave(r.p[0])]));
// puntos de las calles de siempre junto al borde, para no pintar dos veces el trozo que ya está
const CEL = 6;
const cerca = new Set();
for (const r of viejo.roads) {
  for (let i = 0; i < r.p.length - 1; i++) {
    const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
    if (Math.max(ax, bx) < 1700) continue;
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / 2));
    for (let k = 0; k <= n; k++) cerca.add(Math.round((ax + (bx - ax) * k / n) / CEL) + ',' + Math.round((az + (bz - az) * k / n) / CEL));
  }
}
const pisaVieja = ([x, z]) => {
  const cx = Math.round(x / CEL), cz = Math.round(z / CEL);
  for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) if (cerca.has((cx + dx) + ',' + (cz + dz))) return true;
  return false;
};

const roads = [], one = [], two = [], puentes = [], cuenta = { repetidas: 0, alEste: 0, recortadas: 0, fuera: 0, cortadas: 0 };
const vistas = new Set();
for (const el of lista('calles')) {
  if (el.type !== 'way' || vistas.has(el.id)) continue;
  vistas.add(el.id);
  const t = el.tags || {};
  let p = geo(el);
  if (p.length < 2) continue;
  if (yaEstan.has(clave(p[0]) + '|' + clave(p.at(-1)))) { cuenta.repetidas++; continue; }
  // una calle que entra en el mapa de siempre: se queda solo con lo que no pisa una calle que ya está
  if (p.some(q => enCajaVieja(q))) {
    const fuera = p.map(q => !(enCajaVieja(q, 60) && pisaVieja(q)));
    let a = fuera.indexOf(true), b = fuera.lastIndexOf(true);
    if (a < 0) { cuenta.repetidas++; continue; }
    // un punto más por cada lado, para que empalme con la calle que ya está
    a = Math.max(0, a - 1); b = Math.min(p.length - 1, b + 1);
    if (a > 0 || b < p.length - 1) { p = p.slice(a, b + 1); cuenta.recortadas++; }
    if (p.length < 2) continue;
  }
  const hw = t.highway, ped = hw === 'pedestrian';
  const trozos = recortar(p);
  if (!trozos.length) { cuenta.fuera++; continue; }
  if (trozos.length > 1 || trozos[0] !== p) cuenta.cortadas++;
  for (p of trozos) {
  // las carreteras de un solo sentido (cada calzada de una carretera partida, los ramales): más estrechas que la
  // de dos sentidos de su clase, que si no las dos calzadas se pisan. La LZ-2 se queda como en Playa Honda (13 m)
  const unSentido = (t.oneway === 'yes' || t.oneway === '1' || t.oneway === '-1') && t.junction !== 'roundabout';
  const estrecha = { primary: 7.5, secondary: 7, tertiary: 6.5, primary_link: 6.5, secondary_link: 6, tertiary_link: 6, trunk_link: 7 }[hw];
  const ancho = ped ? 5 : (unSentido && estrecha) ? estrecha : (ANCHO[hw] || 6.5);
  const rd = {
    w: ancho, major: /^(motorway|trunk|primary|secondary)/.test(hw) ? 1 : 0, ...(ped ? { ped: 1 } : {}),
    name: t.name || '', p, este: 1, hw,
  };
  if (t.ref) rd.ref = t.ref;
  if (Number(t.lanes) > 0) rd.lanes = Number(t.lanes);
  if (t.junction === 'roundabout' || t.junction === 'circular') rd.rb = 1;
  if (t.bridge && t.bridge !== 'no') rd.br = 1;
  if (t.tunnel && t.tunnel !== 'no') rd.tu = 1;
  if (t.layer && Number(t.layer)) rd.ly = Number(t.layer);
  if (t.sidewalk) rd.sw = t.sidewalk;
  if (t.lane_markings === 'no') rd.lm = 0;   // (Version 211) sin rayas pintadas
  if (t.surface && !/asphalt|paved|concrete/.test(t.surface)) rd.sf = t.surface;
  if (t.oneway === 'yes' || t.oneway === '1' || t.oneway === '-1') rd.ow1 = 1;
  roads.push(rd);
  if (rd.br || rd.tu) puentes.push({ tipo: rd.br ? 'puente' : 'tunel', capa: rd.ly || 0, hw, name: rd.name, ref: t.ref || '', w: rd.w, p });
  // sentidos (igual que tools/sentidos.mjs)
  if (!ped) {
    const plano = p.flat().map(v => Math.round(v * 10) / 10), ln = Number(t.lanes) || 0, v = kmh(t.maxspeed);
    const ow = t.oneway === 'yes' || t.oneway === '1' || t.oneway === 'true' || rd.rb || (hw === 'motorway' && t.oneway !== 'no');
    if (t.oneway === '-1' || t.oneway === 'reverse') {
      const q = [];
      for (let i = plano.length - 2; i >= 0; i -= 2) q.push(plano[i], plano[i + 1]);
      one.push([ln, v, ...q]);
    } else if (ow) one.push([ln, v, ...plano]);
    else two.push([ln, v, ...plano]);
  }
  }
}

// ---------- empalmes con las calles de siempre ----------
// el mapa de siempre se sacó recortando por un borde: sus calles se acaban ahí, en mitad de un tramo, y la calle nueva
// empieza en el siguiente punto de OpenStreetMap, unos metros más allá. Cada punta nueva que queda a menos de 30 m
// de una punta de calle vieja (y no encima) se alarga hasta ella: así la calzada no tiene hueco y el tráfico pasa.
{
  const puntasViejas = viejo.roads.filter(r => !r.ped).flatMap(r => [r.p[0], r.p.at(-1)]).filter(q => q[0] > 1700);
  const puntasNuevas = roads.flatMap(r => [r.p[0], r.p.at(-1)]);
  let empalmes = 0;
  for (const r of roads) {
    if (r.ped) continue;
    for (const fin of [0, 1]) {
      const e = fin ? r.p.at(-1) : r.p[0];
      let o = null, d = 30;
      for (const q of puntasViejas) { const dd = Math.hypot(q[0] - e[0], q[1] - e[1]); if (dd < d) { d = dd; o = q; } }
      if (!o || d < 0.6) continue;
      if (puntasNuevas.some(q => q !== e && Math.hypot(q[0] - o[0], q[1] - o[1]) < 0.6)) continue;   // ya llega otra
      // solo si la calle vieja sigue en la misma dirección (es su continuación, no una calle de al lado)
      const v = fin ? r.p.at(-2) : r.p[1], ux = e[0] - v[0], uz = e[1] - v[1], wx = o[0] - e[0], wz = o[1] - e[1];
      if ((ux * wx + uz * wz) / ((Math.hypot(ux, uz) * Math.hypot(wx, wz)) || 1) < 0.7) continue;
      if (fin) r.p.push([o[0], o[1]]); else r.p.unshift([o[0], o[1]]);
      empalmes++;
    }
  }
  console.log('empalmes con calles de siempre', empalmes);
}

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
    if (redonda) roundabouts.push([r2(cx), r2(cz), Math.round(rm * 10) / 10, w]);
  }
}

// ---------- edificios ----------
const buildings = [];
const clavesEd = new Set(viejo.buildings.map(b => clave(b.p[0]) + '|' + b.p.length));
const altura = (t, id) => {
  if (t.height && parseFloat(t.height) > 0) return parseFloat(t.height);
  if (t['building:levels'] && parseFloat(t['building:levels']) > 0) return parseFloat(t['building:levels']) * 3.1 + 0.4;
  const s = id % 100, b = t.building;
  if (/^(house|bungalow|detached|semidetached_house|terrace|cabin|garage|garages|shed|hut|roof)$/.test(b)) return /garage|shed|hut|roof/.test(b) ? 2.8 : 3.5 + (s % 3) * 0.6;
  if (b === 'hotel' || t.tourism === 'hotel') return 12.8 + (s % 4) * 3.1;
  if (b === 'apartments') return 6.6 + (s % 3) * 3.1;
  if (/commercial|retail|supermarket/.test(b)) return 5 + (s % 3);
  if (/industrial|warehouse/.test(b)) return 6 + (s % 4);
  if (b === 'church' || b === 'chapel') return 11;
  return 3.5 + (s % 4) * 1.05;   // «yes»: en el pueblo casi todo son casas y apartamentos de una o dos plantas
};
const tipo = (t) => (t.building === 'church' || t.building === 'chapel') ? 'church' : /industrial|warehouse/.test(t.building) ? 'industrial'
  : /apartments|residential|house|detached|terrace|bungalow|hotel/.test(t.building) ? 'res' : 'gen';
const meteEdificio = (p, t, id) => {
  if (p.length < 4) return;
  if (Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) > 0.05) p = [...p, p[0]];
  const [cx, cz] = centro(p);
  if (!dentro([cx, cz]) || clavesEd.has(clave(p[0]) + '|' + p.length)) return;
  const b = { h: Math.round(altura(t, id) * 10) / 10, k: tipo(t), p, este: 1 };
  if (t.name) b.n = t.name;
  if (t.tourism === 'hotel' || t.building === 'hotel') b.hotel = 1;
  if (t['building:levels']) b.pl = Number(t['building:levels']) || undefined;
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

// ---------- rótulos de los negocios con nombre: pegados a la pared más cercana ----------
const CAT = (t) => {
  const v = t.shop || t.amenity || t.tourism || '';
  if (/supermarket|convenience|greengrocer/.test(v)) return 'super';
  if (/restaurant|cafe|bar|pub|fast_food|ice_cream/.test(v)) return 'food';
  if (/pharmacy|clinic|doctors|dentist/.test(v)) return 'pharma';
  if (/bank|insurance/.test(v)) return 'bank';
  if (/electronics|mobile_phone|computer/.test(v)) return 'tech';
  if (/clothes|shoes|gift|jewelry|hotel|apartment|guest_house/.test(v)) return 'retail';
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

const signs = [], vistosN = new Set();
for (const el of lista('negocios')) {
  if (el.type !== 'node' || vistosN.has(el.id)) continue;
  vistosN.add(el.id);
  const t = el.tags || {}, pt = toXZ(el.lat, el.lon);
  if (!t.name || !dentro(pt) || FUERA.test(t.amenity || '') || FUERA.test(t.tourism || '')) continue;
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
    best = { x: r2(px), z: r2(pz), nx: Math.round(nx * 1000) / 1000, nz: Math.round(nz * 1000) / 1000, name: t.name, k: CAT(t), este: 1, b };
  }
  if (best) { best.b.s = 1; delete best.b; signs.push(best); }
}

// ---------- gasolineras, playas, zonas verdes, árboles, pasos y semáforos ----------
const fuel = [];
for (const el of lista('gasolineras')) {
  const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null) continue;
  const [x, z] = toXZ(lat, lon), t = el.tags || {};
  if (!dentro([x, z])) continue;
  fuel.push({ x, z, brand: t.brand || t.name || 'GASOLINA', a: 0, este: 1 });
}
const cerrado = (p) => p.length >= 4 && Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) < 0.5;
const beaches = lista('playas').map(geo).filter(p => cerrado(p) && dentro(centro(p)));
const ZONA = { park: 'park', garden: 'garden', playground: 'playground', pitch: 'pitch' };
const areas = [];
for (const el of lista('zonas')) {
  const t = el.tags || {}, p = geo(el), k = ZONA[t.leisure];
  if (!k || !cerrado(p) || !dentro(centro(p))) continue;
  areas.push({ k, p, n: t.name || '', ...(k === 'pitch' ? { sport: t.sport || '' } : {}), este: 1 });
}
const piscinas = lista('zonas').filter(el => el.tags?.leisure === 'swimming_pool').map(geo).filter(p => cerrado(p) && dentro(centro(p)));
const aparcamientos = lista('aparcamientos').map(geo).filter(p => cerrado(p) && dentro(centro(p)));
const trees = lista('arboles').filter(el => el.type === 'node').map(el => toXZ(el.lat, el.lon)).filter(q => dentro(q))
  .map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]);
const cross = [], luz = [];
for (const el of lista('rotondas_semaforos')) {
  if (el.type !== 'node') continue;
  const t = el.tags || {}, q = toXZ(el.lat, el.lon).map(v => Math.round(v * 10) / 10);
  if (!dentro(q)) continue;
  if (t.highway === 'traffic_signals' || t.crossing === 'traffic_signals') luz.push(q);
  if ((t.highway === 'crossing' || t.crossing) && t.crossing !== 'no') cross.push(q);
}

// ---------- señales y paradas (como tools/sentidos.mjs) ----------
const stop = [], ceda = [], paradas = [];
for (const el of lista('senales')) {
  if (el.type !== 'node') continue;
  const t = el.tags || {}, q = toXZ(el.lat, el.lon).map(v => Math.round(v * 10) / 10);
  if (!dentro(q)) continue;
  if (t.highway === 'stop') stop.push(q);
  if (t.highway === 'give_way') ceda.push(q);
  if (t.highway === 'bus_stop') paradas.push([...q, t.name || '', t.shelter === 'yes' ? 1 : 0, t.bench === 'yes' ? 1 : 0]);
}

// ---------- paradas de taxi (Version 211) ----------
const taxis = [];
for (const el of lista('taxis')) {
  const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null || lon == null) continue;
  const q = toXZ(lat, lon).map(v => Math.round(v * 10) / 10);
  if (!dentro(q)) continue;
  taxis.push(q);
}

// ---------- la costa: la línea de OpenStreetMap, encadenada desde donde se acaba la del mapa de siempre ----------
// arrecife.json trae el mar como un polígono cuya orilla se corta en Las Caletas (su último punto de costa) y de ahí
// cierra en diagonal. Aquí va la orilla que sigue: de ese punto hacia el nordeste, hasta salir de la malla del relieve.
const FIN_COSTA_VIEJA = [3326.3, -2079];
const LIMITE = { x1: 8650, z0: -7600 };   // hasta donde hay relieve (terreno-este.json)
const tramos = lista('costa').filter(el => el.type === 'way').map(geo).filter(p => p.length >= 2);
const islotes = tramos.filter(p => cerrado(p) && largo(p) > 60 && dentro(centro(p))).map(p => p.map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]));
const abiertos = tramos.filter(p => !cerrado(p));
const nodoC = (q) => Math.round(q[0]) + ',' + Math.round(q[1]);
let costa = [];
{
  // el tramo que pasa más cerca del final de la costa vieja, y desde ese punto hacia donde la costa se aleja al este
  let mejor = null;
  abiertos.forEach((p, k) => p.forEach((q, i) => {
    const d = Math.hypot(q[0] - FIN_COSTA_VIEJA[0], q[1] - FIN_COSTA_VIEJA[1]);
    if (!mejor || d < mejor.d) mejor = { d, k, i };
  }));
  const usados = new Set([mejor.k]);
  let p = abiertos[mejor.k];
  // en OpenStreetMap la tierra queda a la izquierda de la línea de costa: en esta costa (el mar al sureste) la
  // línea va hacia el nordeste... se comprueba y, si no, se da la vuelta
  let cadena = p.slice(mejor.i);
  if (cadena.length < 2 || cadena.at(-1)[0] < cadena[0][0]) cadena = p.slice(0, mejor.i + 1).reverse();
  for (let n = 0; n < 400; n++) {
    const fin = cadena.at(-1);
    if (fin[0] > LIMITE.x1 || fin[1] < LIMITE.z0) break;
    const k = abiertos.findIndex((q, i) => !usados.has(i) && (nodoC(q[0]) === nodoC(fin) || nodoC(q.at(-1)) === nodoC(fin)));
    if (k < 0) break;
    usados.add(k);
    const q = abiertos[k];
    cadena.push(...(nodoC(q[0]) === nodoC(fin) ? q.slice(1) : q.slice(0, -1).reverse()));
  }
  // se corta en cuanto sale de la malla
  const corte = cadena.findIndex(q => q[0] > LIMITE.x1 || q[1] < LIMITE.z0);
  costa = (corte > 0 ? cadena.slice(0, corte + 1) : cadena).map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]);
  console.log('costa: empalma a', mejor.d.toFixed(1), 'm del final de la vieja ·', costa.length, 'puntos ·', (largo(costa) / 1000).toFixed(1), 'km · acaba en', costa.at(-1), '· islotes', islotes.length);
}

// ---------- muelles y espigones, agua de tierra adentro, campo de golf y barcos hundidos ----------
const muelles = [];
for (const el of lista('muelles')) {
  const t = el.tags || {}, p = geo(el);
  if (p.length < 2 || !p.some(dentro)) continue;
  muelles.push({ k: t.man_made, n: t.name || '', cerrado: cerrado(p) ? 1 : 0, p: p.map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]) });
}
const agua = lista('agua').map(geo).filter(p => cerrado(p) && dentro(centro(p)) && largo(p) > 40)
  .map(p => p.map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]));
const golf = lista('zonas').filter(el => el.tags?.leisure === 'golf_course').map(geo).filter(p => cerrado(p))
  .map(p => p.map(q => [Math.round(q[0] * 10) / 10, Math.round(q[1] * 10) / 10]));
const pecios = [];
for (const el of lista('pecios')) {
  const lat = el.lat ?? el.center?.lat, lon = el.lon ?? el.center?.lon;
  if (lat == null) continue;
  const q = toXZ(lat, lon).map(v => Math.round(v * 10) / 10), t = el.tags || {};
  pecios.push({ x: q[0], z: q[1], n: t.name || '', tags: t });
}

// ---------- límites y salida ----------
const todos = [...roads.flatMap(r => r.p), ...buildings.flatMap(b => b.p)];
const bounds = {
  minX: Math.min(...todos.map(q => q[0])), maxX: Math.max(...todos.map(q => q[0])),
  minZ: Math.min(...todos.map(q => q[1])), maxZ: Math.max(...todos.map(q => q[1])),
};
const out = {
  meta: {
    zona: 'Las Caletas y Costa Teguise', fuente: 'OpenStreetMap (ODbL)',
    fecha: new Date().toISOString().slice(0, 10), bounds, roads: roads.length, buildings: buildings.length, signs: signs.length,
  },
  roads, buildings, signs, fuel, areas, trees, beaches, roundabouts, piscinas, aparcamientos, puentes, taxis,
  costa, islotes, muelles, agua, golf, pecios,
  sentidos: { one, two, cross, luz, stop, ceda, paradas },
};
writeFileSync(SALIDA, JSON.stringify(out));
const km = roads.reduce((s, r) => s + largo(r.p), 0) / 1000;
console.log(`Las Caletas y Costa Teguise: ${roads.length} calles (${km.toFixed(1)} km), ${buildings.length} edificios, ${signs.length} rótulos, ` +
  `${fuel.length} gasolineras, ${areas.length} zonas, ${beaches.length} playas, ${trees.length} árboles, ${roundabouts.length} rotondas redondas, ` +
  `${puentes.length} puentes/túneles, ${piscinas.length} piscinas, ${aparcamientos.length} aparcamientos`);
console.log('calles: repetidas', cuenta.repetidas, '· recortadas en el borde viejo', cuenta.recortadas, '· fuera de la zona', cuenta.fuera, '· cortadas en el borde de la zona', cuenta.cortadas);
console.log('sentido único', one.length, '· doble', two.length, '· pasos', cross.length, '· semáforos', luz.length);
console.log('sin acera', roads.filter(r => r.sa).length, '· autovía (trunk de un sentido)', roads.filter(r => /^trunk|^motorway/.test(r.hw) && r.ow1).length);
console.log('STOP', stop.length, '· ceda', ceda.length, '· paradas', paradas.length, '· muelles', muelles.length, '· agua', agua.length, '· golf', golf.length, '· barcos hundidos', pecios.map(p => p.n + ' ' + p.x + ',' + p.z).join(' | '));
console.log('paradas de taxi', taxis.length, '· calles sin rayas (lane_markings=no)', roads.filter(r => r.lm === 0).length);
console.log('límites', bounds);
