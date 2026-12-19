// (Version 215) CERCADO NUEVO: la urbanización de casas al oeste de la LZ-1, a la altura de las dos gasolineras Moeve
// del km 2 (subiendo de Arrecife a Tahíche, a la izquierda). Es la parte de abajo del barrio de calles con nombre de
// escritores y pintores (Garcilaso de la Vega, Emiliano Zapata, Horacio Quiroga, Pedro de Cornelius, Dante…), en el
// término de Teguise (código postal 35507, Tahíche).
//
// Lo llama tools/tahiche_meter.mjs cuando ya tiene sus calles y edificios, y lo que pone va dentro de
// public/map/tahiche.json con `tahiche: 1` y `cercado: 1` (así el barrio de Tahíche lo trata como suyo: aceras, casas
// blancas, suelo fino, tráfico). Dos cosas:
//  - las calles de OpenStreetMap del barrio que no estaban ni en el mapa de siempre (las del norte de Arrecife,
//    public/extras/arrecife-norte-datos.js) ni en Tahíche: se quedaban fuera por caer al sur del corte de z = -3003.
//    Se quita lo que pisa una calle que ya está y cada trozo acaba en el punto de OpenStreetMap donde la toca.
//  - las casas del Catastro (servicios INSPIRE; las baja tools/cercado_catastro.py a ../data/cercado_catastro.json)
//    que no estaban ya: OpenStreetMap solo trae unas pocas. Su contorno es el del Catastro y su altura, la de sus
//    plantas (la más alta que ocupe al menos un cuarto de la casa, x 3 m + 0,4 de peto, como en el resto de Tahíche).
import { readFileSync, existsSync } from 'fs';

// el barrio entero, del Catastro: de la calle Dante (z = -3440) a la punta de abajo de Garcilaso de la Vega
// (z = -2660), entre el malpaís del oeste (x = 100) y la LZ-1. Por debajo de z = -3003 no pasa de x = 430 (al este
// de Garcilaso de la Vega solo hay campo hasta la carretera)
export const CERCADO_NUEVO = [[100, -3440], [560, -3440], [560, -3003], [430, -3003], [430, -2660], [100, -2660]];
const Z_CORTE = -3003.4;
const PISA = 2.5, MIN_CALLE = 10, MIN_CASA = 8;

const enPoligono = (P, x, z) => {
  let d = false;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
    const [ax, az] = P[i], [bx, bz] = P[j];
    if ((az > z) !== (bz > z) && x < ax + (z - az) / (bz - az) * (bx - ax)) d = !d;
  }
  return d;
};
const distTramo = (x, z, ax, az, bx, bz) => {
  const dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
  return Math.hypot(x - ax - dx * t, z - az - dz * t);
};
const largo = (p) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
/** centro y superficie de un anillo cerrado */
const centroide = (p) => {
  let a = 0, cx = 0, cz = 0;
  for (let i = 0; i < p.length - 1; i++) {
    const [x0, z0] = p[i], [x1, z1] = p[i + 1], c = x0 * z1 - x1 * z0;
    a += c; cx += (x0 + x1) * c; cz += (z0 + z1) * c;
  }
  return Math.abs(a) < 1e-6 ? [p[0][0], p[0][1], 0] : [cx / (3 * a), cz / (3 * a), Math.abs(a) / 2];
};
const enBarrio = ([x, z]) => enPoligono(CERCADO_NUEVO, x, z);

/**
 * Mete las calles y casas que faltan de Cercado Nuevo en `roads` y `buildings` (los de tahiche.json, aún sin
 * escribir). `vias`: las vías de OpenStreetMap ya filtradas; `trozosDeVia`: la que las parte en los cruces;
 * `callesViejas` / `casasViejas`: las del mapa de siempre, su norte y el este; `aqui`: la carpeta del juego;
 * `one` / `two`: las listas de sentidos de tahiche.json. Se llama con los edificios de OpenStreetMap ya puestos.
 */
export function meterCercado({ vias, trozosDeVia, roads, buildings, callesViejas, casasViejas, aqui, ANCHO, one, two }) {
  const cuenta = { calles: 0, metros: 0, nombres: new Set(), casas: 0, yaEstaban: 0, sinPlantas: 0, porPlantas: {} };

  // ---------- calles ----------
  // las que ya hay (de siempre y de Tahíche), en tramos: una calle nueva no puede ir por encima de ninguna
  const tramos = [];
  for (const r of [...callesViejas, ...roads]) {
    if (r.dirt || !r.p || r.p.length < 2) continue;
    for (let i = 0; i < r.p.length - 1; i++) {
      const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
      if (Math.max(ax, bx) < 50 || Math.min(ax, bx) > 650 || Math.max(az, bz) < -3500 || Math.min(az, bz) > -2600) continue;
      tramos.push([ax, az, bx, bz]);
    }
  }
  const pisa = ([x, z]) => tramos.some(([ax, az, bx, bz]) => distTramo(x, z, ax, az, bx, bz) < PISA);
  for (const el of vias) {
    const t = el.tags || {};
    if (t.highway === 'pedestrian') continue;
    for (const p of trozosDeVia(el)) {
      // solo lo de debajo del corte (lo de arriba ya lo ha puesto el conversor de Tahíche)
      if (p.length < 2 || !p.some(q => enBarrio(q) && q[1] > Z_CORTE)) continue;
      // cada tramo entre dos puntos es nuevo si por su cuarto, su mitad y sus tres cuartos no pasa ninguna calle y
      // cae en el barrio; los nuevos seguidos forman una calle, que empieza y acaba en el punto de OpenStreetMap
      // donde toca la que ya está (en las esquinas las calles de OpenStreetMap comparten ese punto)
      const nuevo = p.slice(0, -1).map((a, i) => {
        const b = p[i + 1], en = (f) => [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
        return enBarrio(en(0.5)) && ![0.25, 0.5, 0.75].some(f => pisa(en(f)));
      });
      for (let i = 0; i < nuevo.length; i++) {
        if (!nuevo[i]) continue;
        let j = i;
        while (j + 1 < nuevo.length && nuevo[j + 1]) j++;
        // si el tramo de antes (o el de después) es corto y es el que se mete en la calle que ya está, también entra:
        // así la calle nueva llega hasta el punto de la esquina y no se queda a unos metros
        const corto = (k) => k >= 0 && k < nuevo.length && Math.hypot(p[k + 1][0] - p[k][0], p[k + 1][1] - p[k][1]) < 15;
        const tramo = p.slice(corto(i - 1) ? i - 1 : i, corto(j + 1) ? j + 3 : j + 2).map(q => [q[0], q[1]]);
        i = j;
        if (largo(tramo) < MIN_CALLE) continue;
        const hw = t.highway;
        const rd = { w: ANCHO[hw] || 6.5, major: 0, name: t.name || '', p: tramo, tahiche: 1, cercado: 1, hw };
        if (t.surface && !/asphalt|paved|concrete/.test(t.surface)) rd.sf = t.surface;
        if (t.oneway === 'yes' || t.oneway === '1') rd.ow1 = 1;
        roads.push(rd);
        // su sentido (como tools/sentidos.mjs): todas son de doble sentido salvo que OpenStreetMap diga otra cosa
        (rd.ow1 ? one : two).push([Number(t.lanes) || 0, 0, ...tramo.flat().map(v => Math.round(v * 10) / 10)]);
        cuenta.calles++;
        cuenta.metros += largo(tramo);
        if (rd.name) cuenta.nombres.add(rd.name);
      }
    }
  }

  // ---------- casas del Catastro ----------
  const ruta = new URL('../data/cercado_catastro.json', aqui);
  if (!existsSync(ruta)) {
    console.log('Cercado Nuevo: falta ../data/cercado_catastro.json (python tools/cercado_catastro.py): sin casas del Catastro');
    return cuenta;
  }
  const cat = JSON.parse(readFileSync(ruta, 'utf8'));
  const cerca = [...casasViejas, ...buildings].filter(b => b.p?.length > 2 && b.p.some(q => q[0] > 0 && q[0] < 700 && q[1] > -3550 && q[1] < -2550));
  const centrosCerca = cerca.map(b => centroide(b.p));
  const partesDe = new Map();
  for (const pa of cat.partes || []) {
    if (!partesDe.has(pa.ref)) partesDe.set(pa.ref, []);
    partesDe.get(pa.ref).push(pa);
  }
  for (const e of cat.edificios || []) {
    for (const anillo of e.p) {
      if (anillo.length < 4) continue;
      const p = anillo.map(q => [q[0], q[1]]);
      if (Math.hypot(p[0][0] - p.at(-1)[0], p[0][1] - p.at(-1)[1]) > 0.05) p.push([...p[0]]);
      const [cx, cz, m2] = centroide(p);
      if (m2 < MIN_CASA || !enBarrio([cx, cz])) continue;
      // ¿ya está? (su centro cae en una casa que ya hay, o el centro de una de ellas cae en esta)
      if (cerca.some(b => enPoligono(b.p, cx, cz)) || centrosCerca.some(([bx, bz]) => enPoligono(p, bx, bz))) { cuenta.yaEstaban++; continue; }
      // sus plantas: las partes de esta casa (misma referencia catastral) que caen dentro de este contorno
      const porPl = new Map();
      let total = 0;
      for (const pa of partesDe.get(e.ref) || []) {
        for (const r of pa.p) {
          const [px, pz, pm2] = centroide(r.length > 2 && Math.hypot(r[0][0] - r.at(-1)[0], r[0][1] - r.at(-1)[1]) < 0.05 ? r : [...r, r[0]]);
          if (!enPoligono(p, px, pz) || pa.pl == null) continue;
          porPl.set(pa.pl, (porPl.get(pa.pl) || 0) + pm2);
          total += pm2;
        }
      }
      const arriba = [...porPl].filter(([pl]) => pl > 0).sort((u, v) => v[0] - u[0]);
      // sin ninguna planta sobre rasante (un sótano, un aljibe, una pérgola): no se levanta
      if (!arriba.length) { cuenta.sinPlantas++; continue; }
      const principal = (arriba.find(([, a]) => a >= total * 0.25) || [...arriba].sort((u, v) => v[1] - u[1])[0])[0];
      const uso = e.uso || '';
      buildings.push({
        h: Math.round((principal * 3 + 0.4) * 10) / 10, k: /industrial/.test(uso) ? 'industrial' : 'gen',
        p: p.map(q => [Math.round(q[0] * 100) / 100, Math.round(q[1] * 100) / 100]),
        tahiche: 1, cercado: 1, pl: principal, cat: 1,
      });
      cuenta.casas++;
      cuenta.porPlantas[principal] = (cuenta.porPlantas[principal] || 0) + 1;
    }
  }
  return cuenta;
}
