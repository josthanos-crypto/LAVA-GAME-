/**
 * Fotos de prueba de la subida a Tahíche y del pueblo (Version 215). Con el servidor de desarrollo y el juego en marcha
 * (pulsar «Conducir»), desde las herramientas del navegador:
 *
 *   const T = await import('/pruebas/tahiche.js');
 *   await T.ft('nombre', x, z, h, lx, lz, lh, fov, px, pz, hora);   // una foto con la cámara fija, guardada en .shots/nombre.jpeg
 *   await T.tanda(0, 12);   // las fotos del recorrido número 0, 1, 2… de día (12) o de noche (23)
 *   await T.fs('nombre', …);   // lo mismo que ft cuando ft sale negra (navegador sin ventana): ver fs más abajo
 *   T.revisar();            // comprobaciones sin fotos (empalmes, escalones del relieve, gasolineras, rótulos)
 *
 * La cámara es la de pruebas/puentes.js (foto). La foto se manda al servidor de desarrollo (/__shot de vite.config.js),
 * que la deja en la carpeta .shots (no se sube). En una pestaña de fondo el navegador no pinta: hay que traerla al
 * frente o servir el juego con un requestAnimationFrame de temporizador.
 */
const juego = () => window.__game;
const esperar = (ms) => new Promise((r) => setTimeout(r, ms));

export async function ft(n, x, z, h, lx, lz, lh = 0, fov = 60, px, pz, hora) {
  const g = juego(), P = await import('/pruebas/puentes.js');
  await P.foto(x, z, h, lx, lz, lh, fov, px, pz, hora);
  // a que la cámara llegue y se pinten unos fotogramas más (texturas, sombras)
  const f0 = window.__fotogramas ?? null;
  for (let k = 0; k < 60; k++) {
    await esperar(250);
    const c = g.camera.position;
    if (Math.hypot(c.x - x, c.z - z) < 1.5 && (f0 === null ? k >= 6 : window.__fotogramas - f0 >= 8)) break;
  }
  const url = await new Promise((res) => requestAnimationFrame(() => { try { res(g.renderer.domElement.toDataURL('image/jpeg', 0.85)); } catch (e) { res('err ' + e.message); } }));
  if (url.startsWith('err')) return url;
  const r = await fetch('/__shot/' + n, { method: 'POST', body: url });
  const c = g.camera.position;
  return `${n} ${Math.round(url.length / 1366)} KB ${await r.text()} cam ${c.x.toFixed(0)},${c.z.toFixed(0)}`;
}

/**
 * Como `ft`, pero la foto se saca en el mismo instante en que se pinta (un `g.step` y, sin soltar, la imagen). Hace
 * falta cuando el navegador sí presenta cada fotograma (un Chromium sin ventana, `--headless=new`, con `?reloj=1`):
 * entre el pintado y la foto de `ft` el lienzo ya se ha vaciado y la foto sale negra. Tras un salto largo de sitio el
 * juego tarda en ponerse al día: si sale negra o a medias, se repite.
 */
export async function fs(n, x, z, h, lx, lz, lh = 0, fov = 60, px, pz, hora) {
  const g = juego(), P = await import('/pruebas/puentes.js');
  await P.foto(x, z, h, lx, lz, lh, fov, px, pz, hora);
  await esperar(2500);
  let url = '';
  for (let k = 0; k < 3; k++) {
    g.step(0.033, { throttle: 0, steer: 0, handbrake: true });
    url = g.renderer.domElement.toDataURL('image/jpeg', 0.85);
    if (url.length > 30000) break;
    await esperar(1500);
  }
  const r = await fetch('/__shot/' + n, { method: 'POST', body: url });
  return `${n} ${Math.round(url.length / 1366)} KB ${await r.text()}`;
}

// [nombre, x, z, h, lx, lz, lh, fov, px, pz]: cámara en (x, z) a h m mirando a (lx, lz) a lh m; el jugador, en (px, pz)
export const RECORRIDO = [
  ['empalme_arrecife', 640, -2940, 9, 636, -3080, 0, 65, 660, -2960],
  ['empalme_arrecife_aire', 640, -2850, 120, 640, -3060, 0, 60, 661, -2905],
  ['gasolinera_este', 668, -2846, 5, 700, -2868, 2, 65, 683, -2850],
  ['gasolinera_oeste', 622, -2790, 5, 595, -2806, 2, 65, 611, -2800],
  ['gasolineras_aire', 650, -2700, 90, 650, -2840, 0, 60, 661, -2905],
  ['lz1_subida', 628, -3240, 5, 600, -3360, 2, 60, 640, -3200],
  ['rotonda_primera_aire', 606, -3250, 90, 606, -3372, 0, 60, 640, -3200],
  ['lz1_medio', 565, -3800, 5, 540, -4000, 2, 60, 575, -3760],
  ['rotonda_fundacion', 545, -4290, 7, 523, -4356, 5, 60, 560, -4250],
  ['rotonda_fundacion_aire', 523, -4250, 80, 523, -4356, 0, 60, 560, -4250],
  ['fundacion_cartel', 380, -4385, 4, 300, -4420, 1, 60, 420, -4372],
  ['penitenciario_aire', 1760, -3900, 110, 1760, -4150, 0, 60, 1700, -3950],
  ['penitenciario_muro', 1700, -4290, 20, 1815, -4196, 0, 60, 1740, -4296],
  ['tahiche_sur_aire', 480, -4750, 110, 480, -4940, 0, 60, 480, -4800],
  ['pueblo_aire', 800, -6150, 150, 780, -5860, 0, 60, 800, -5912],
  ['pueblo_aire_oeste', 100, -5300, 160, 500, -5500, 0, 60, 300, -5400],
  ['plaza_calle', 800, -5940, 3, 770, -5865, 1.5, 65, 800, -5912],
  ['rotonda_tahiche', 420, -5660, 8, 440, -5745, 0, 65, 430, -5640],
  ['rotonda_norte_aire', 1050, -6150, 90, 1045, -6290, 0, 60, 1000, -6200],
  ['empalme_este', 1790, -6850, 10, 1960, -6960, 0, 60, 1800, -6860],
  ['empalme_este_aire', 1900, -6750, 130, 1900, -6920, 0, 60, 1800, -6860],
  ['empalme_este_golf', 1800, -5126, 8, 2000, -5126, 0, 60, 1810, -5126],
  ['montana_desde_lz1', 470, -5200, 6, 1300, -5500, 250, 60, 470, -5230],
];

/** las fotos de la `k`-ésima tanda de 3 del recorrido (cada llamada cabe en el tiempo de una orden del navegador) */
export async function tanda(k, hora = 12, sufijo = hora >= 20 || hora < 7 ? '_noche' : '_dia') {
  const out = [];
  for (const [n, ...v] of RECORRIDO.slice(k * 3, k * 3 + 3)) out.push(await ft(n + sufijo, ...v.slice(0, 9), hora));
  return out;
}

/** una foto de cada cartel de sitio (tahicheSitios.js), desde la calle */
export async function carteles(hora = 12) {
  const out = [];
  for (const c of juego().map.sitiosTahiche?.donde || []) {
    const n = 'cartel_' + c.n.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '_').slice(0, 30);
    out.push(await ft(n, c.x + c.nx * 11, c.z + c.nz * 11, 2.6, c.x, c.z, 1.2, 55, c.x + c.nx * 9, c.z + c.nz * 9, hora));
  }
  return out;
}

/** comprobaciones sin fotos */
export function revisar() {
  const g = juego(), map = g.map, fallos = [], datos = {};
  const calles = map.roads.filter(r => r.tahiche), casas = map.buildings.filter(b => b.tahiche);
  datos.calles = calles.length; datos.casas = casas.length;
  datos.rotulos = map.signs.filter(s => s.tahiche).length;
  datos.gasolineras = (map.fuel || []).filter(f => f.tahiche).map(f => `${f.brand} ${f.x.toFixed(0)},${f.z.toFixed(0)}`);
  // empalmes: cada punta nueva del borde tiene que caer encima (al metro) de la punta de otra calle
  const clave = (q) => Math.round(q[0]) + ',' + Math.round(q[1]);
  const puntas = new Map();
  for (const r of map.roads) if (!r.ped && !r.dirt && r.p?.length > 1) for (const q of [r.p[0], r.p.at(-1)]) puntas.set(clave(q), (puntas.get(clave(q)) || 0) + 1);
  const enMedio = new Set(map.roads.filter(r => !r.ped && r.p?.length > 2).flatMap(r => r.p.slice(1, -1).map(clave)));   // las que dan a mitad de otra calle
  const sueltas = [];
  for (const r of calles) {
    if (r.ped) continue;
    for (const q of [r.p[0], r.p.at(-1)]) {
      const borde = q[0] > 1895 || q[1] > -3010;
      if (borde && puntas.get(clave(q)) < 2 && !enMedio.has(clave(q))) sueltas.push(`${r.name || r.hw} ${q[0].toFixed(0)},${q[1].toFixed(0)}`);
    }
  }
  datos.puntasSueltasEnElBorde = sueltas;
  // escalones del relieve en las costuras: la mayor diferencia de altura vista entre dos puntos a 10 m, a caballo de cada borde
  const salto = (puntos) => Math.max(...puntos.map(([ax, az, bx, bz]) => Math.abs(g.terrainY(ax, az) - g.terrainY(bx, bz))));
  const linea = (f, a, b, paso = 25) => { const o = []; for (let t = a; t <= b; t += paso) o.push(f(t)); return o; };
  datos.saltoCosturaSur = salto(linea(x => [x, -3626, x, -3636], -1000, 1900)).toFixed(2);
  datos.saltoCosturaEste = salto(linea(z => [1969, z, 1979, z], -7300, -3650)).toFixed(2);
  datos.saltoDentro = salto(linea(z => [1469, z, 1479, z], -7300, -3650)).toFixed(2);   // para comparar: una línea cualquiera de dentro
  datos.saltoCosturaOeste = salto(linea(z => [-2530, z, -2520, z], -7300, -3650)).toFixed(2);
  // pasos de peatones puestos en la autovía (no debería haber)
  const pasos = map.roads._pasos || [];
  datos.pasosEnAutovia = pasos.filter(c => c.road?.tahiche && c.road.autovia && !c.real).length;   // los de verdad (OpenStreetMap) sí valen
  datos.pasos = pasos.filter(c => c.road?.tahiche).length;
  datos.desniveles = (map.desnivelesTahiche || []).map(d => `${d.nombre}: ${d.cambiadas} celdas, -${d.maxBaja?.toFixed(1)} +${d.maxSube?.toFixed(1)} m`);
  datos.sitios = map.sitiosTahiche;
  datos.callesOsm = map.tahicheCalles;
  if (sueltas.length) fallos.push('puntas sueltas en el borde');
  if (datos.pasosEnAutovia) fallos.push('pasos de peatones en la autovía');
  return { fallos, datos };
}
