/**
 * (Version 212) Lo que se hace con las calles de un trozo del mapa sacado de OpenStreetMap (Puerto del Carmen, Las
 * Caletas y Costa Teguise) antes de levantar la ciudad. Salió del prepararMapa de Puerto del Carmen (Versiones 209 y
 * 211) para que los dos trozos hagan lo mismo:
 *  - autovía (trunk o motorway de un sentido): sin aceras y con sus rayas de carriles (circunvalacion.js);
 *  - aceras como dice la calle en OpenStreetMap (a los dos lados, a uno o ninguna) y, donde no dice nada, sin acera
 *    las carreteras y caminos sin casas al lado (`r.sa`, del conversor);
 *  - raya de borde y arcén en las carreteras (`r.borde`, world.js);
 *  - por dónde pasan las guaguas: toda calle que tiene alguna parada (`r.guagua`, traffic.js).
 *
 * @param {object} map
 * @param {(r: object) => boolean} es  si la calle es de este trozo (r.pdc, r.este)
 * @param {Array} paradas  las paradas de guagua del trozo: [x, z, ...]
 */
export function prepararCallesOsm(map, es, paradas = []) {
  let autovia = 0, sinAcera = 0, unaAcera = 0, conBorde = 0;
  for (const r of map.roads) {
    if (!es(r) || r.ped) continue;
    // la LZ-2 y sus ramales: autovía (sin aceras, con sus rayas de carriles; circunvalacion.js)
    if (/^(trunk|motorway)/.test(r.hw) && r.ow1 && !r.rb) {
      r.autovia = 1;
      r.lanes = r.lanes || (/_link$/.test(r.hw) ? 1 : 2);
      r.aceraL = 0; r.aceraR = 0;
      autovia++;
    } else if (!r.rb) {
      // (Version 211) las aceras, como dice OpenStreetMap en la calle (sidewalk: both, left, right, no); donde no dice
      // nada, sin acera las carreteras, ramales y caminos que no tienen casas al lado (r.sa, del conversor).
      // La derecha de la calle (de su primer punto al último) es el lado + de world.js
      const sw = r.sw;
      if (sw === 'no' || sw === 'none' || (r.sa && sw !== 'both' && sw !== 'yes' && sw !== 'left' && sw !== 'right')) {
        r.sinAcera = 1;
        sinAcera++;
      } else if (sw === 'left' || sw === 'right') {
        if (sw === 'left') r.sinAceraD = 1; else r.sinAceraI = 1;
        unaAcera++;
      }
      if (r.sinAcera) r.noParking = 1;
      // las carreteras (sin acera en algún lado): raya blanca de borde y arcén (world.js)
      if (r.sinAcera || r.sinAceraD || r.sinAceraI) { r.borde = 1; conBorde++; }
    }
  }
  // por dónde pasan las guaguas: toda calle del pueblo que tiene alguna parada de OpenStreetMap (por su nombre); sin
  // esto no entraban en la Avenida de las Playas, que es estrecha y de un solo sentido (traffic.js: r.guagua)
  const conParada = new Set();
  let callesGuagua = 0;
  for (const [x, z] of paradas) {
    let best = null, bd = 18;
    for (const r of map.roads) {
      if (!es(r) || r.ped || r.rb) continue;
      for (let i = 0; i + 1 < r.p.length; i++) {
        const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1], dx = bx - ax, dz = bz - az, l2 = dx * dx + dz * dz || 1;
        const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / l2));
        const d = Math.hypot(x - ax - dx * t, z - az - dz * t);
        if (d < bd) { bd = d; best = r; }
      }
    }
    if (!best) continue;
    best.guagua = 1;
    if (best.name) conParada.add(best.name);
  }
  for (const r of map.roads) if (es(r) && !r.ped && (r.guagua || conParada.has(r.name))) { r.guagua = 1; callesGuagua++; }
  return { autovia, sinAcera, unaAcera, conBorde, callesGuagua, calles: [...conParada] };
}
