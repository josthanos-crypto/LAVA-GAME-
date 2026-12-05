import * as THREE from 'three';
import { Calzada } from './sentidos.js';

/**
 * (Version 215) ENTRADAS Y VÍAS DE SERVICIO de la subida a Tahíche y del pueblo: la entrada del centro penitenciario,
 * las de la Fundación César Manrique, los accesos a aparcamientos y naves y un par de calles cortas que OpenStreetMap
 * trae como vía de servicio (`highway = service`). Vienen en `servicio` de public/map/tahiche.json (las escoge
 * tools/tahiche_meter.mjs: solo las seguras; las largas del campo sin dato del firme no entran).
 *
 * No son calles del juego: no llevan tráfico, aceras, pasos ni nombre en el mapa. Aquí se pintan como una franja de
 * asfalto (o de tierra, si OpenStreetMap dice que no están asfaltadas), un poco por debajo de la calzada de las
 * calles. Siguen el relieve (van partidas en trozos de 4 m). Donde pisan la calzada de una calle (el empalme, que en
 * OpenStreetMap llega hasta el eje, o un cruce) se cortan en el borde: si no, en las cuestas asomaban por encima del
 * asfalto de la calle.
 * El muro del centro penitenciario deja su hueco donde lo cruza una (tahicheSitios.js) y el suelo va fino debajo
 * (tahicheSuelo.js).
 */

const Y = 0.1;            // la calzada de las calles va a 0,14; los aparcamientos pintados, a 0,06
const PASO = 4;
const ASFALTO = 0x393c41, TIERRA = 0x716658;
const FINO = 0.5;         // metros entre los puntos al buscar el borde de la calzada de una calle

/** un punto cada PASO metros */
function partir(p) {
  const out = [p[0]];
  for (let i = 0; i + 1 < p.length; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / PASO));
    for (let k = 1; k <= n; k++) out.push([ax + (bx - ax) * k / n, az + (bz - az) * k / n]);
  }
  return out;
}

/** los trozos de una vía que no pisan la calzada de ninguna calle (cada uno acaba en el borde, un palmo por dentro) */
function fueraDeLasCalles(p, calz) {
  const trozos = [];
  let run = [];
  const cierra = () => { if (run.length > 1) trozos.push(run); run = []; };
  for (let i = 0; i + 1 < p.length; i++) {
    const [ax, az] = p[i], [bx, bz] = p[i + 1], n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / FINO));
    for (let k = i ? 1 : 0; k <= n; k++) {
      const q = [ax + (bx - ax) * k / n, az + (bz - az) * k / n];
      if (calz.roadAt(q[0], q[1], -0.25)) { cierra(); continue; }
      // de los puntos de dentro de un tramo recto solo hacen falta el primero y el último de cada trozo
      if (run.length > 1 && k > 1 && k < n) run[run.length - 1] = q; else run.push(q);
    }
  }
  cierra();
  return trozos;
}

/** la franja de una vía: dos filas de puntos a los lados del eje, con las esquinas a inglete */
function franja(p, w, pos) {
  const q = partir(p), n = q.length, h = w / 2;
  const cerrada = n > 3 && Math.hypot(q[0][0] - q[n - 1][0], q[0][1] - q[n - 1][1]) < 0.5;
  const dir = (a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [dx / l, dz / l]; };
  const lados = [];
  for (let i = 0; i < n; i++) {
    const antes = i > 0 ? dir(q[i - 1], q[i]) : cerrada ? dir(q[n - 2], q[n - 1]) : null;
    const despues = i < n - 1 ? dir(q[i], q[i + 1]) : cerrada ? dir(q[0], q[1]) : null;
    const a = antes || despues, b = despues || antes;
    // la normal de la esquina: la media de las de los dos tramos, alargada para que el ancho no se estreche (con tope)
    let nx = -(a[1] + b[1]), nz = a[0] + b[0];
    const l = Math.hypot(nx, nz) || 1;
    nx /= l; nz /= l;
    const k = Math.min(2, 1 / Math.max(0.3, nx * -a[1] + nz * a[0]));
    lados.push([q[i][0] + nx * h * k, q[i][1] + nz * h * k, q[i][0] - nx * h * k, q[i][1] - nz * h * k]);
  }
  for (let i = 0; i + 1 < n; i++) {
    const [ax, az, bx, bz] = lados[i], [cx, cz, dx, dz] = lados[i + 1];
    // dos triángulos, mirando hacia arriba
    pos.push(ax, Y, az, cx, Y, cz, bx, Y, bz, bx, Y, bz, cx, Y, cz, dx, Y, dz);
  }
}

/** pinta las vías de servicio. Devuelve cuántas y cuántos metros */
export function buildServicioTahiche(scene, map) {
  const vias = map.tahiche?.servicio || [];
  if (!vias.length) return null;
  const grupo = new THREE.Group();
  grupo.name = 'servicioTahiche';
  let metros = 0;
  const calz = new Calzada(map.roads);
  const hacer = (lista, color, nombre) => {
    const pos = [];
    for (const v of lista) {
      if (!v.p || v.p.length < 2) continue;
      for (const t of fueraDeLasCalles(v.p, calz)) {
        franja(t, v.w || 4.5, pos);
        for (let i = 0; i + 1 < t.length; i++) metros += Math.hypot(t[i + 1][0] - t[i][0], t[i + 1][1] - t[i][1]);
      }
    }
    if (!pos.length) return;
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    // por si alguna esquina cerrada deja un triángulo del revés: todos con la cara hacia arriba
    const a = g.getAttribute('position');
    for (let i = 0; i < a.count; i += 3) {
      const ux = a.getX(i + 1) - a.getX(i), uz = a.getZ(i + 1) - a.getZ(i), vx = a.getX(i + 2) - a.getX(i), vz = a.getZ(i + 2) - a.getZ(i);
      if (uz * vx - ux * vz < 0) {
        const x = a.getX(i + 1), z = a.getZ(i + 1);
        a.setXYZ(i + 1, a.getX(i + 2), Y, a.getZ(i + 2));
        a.setXYZ(i + 2, x, Y, z);
      }
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.96, metalness: 0 }));
    m.name = nombre;
    m.receiveShadow = true;
    grupo.add(m);
  };
  hacer(vias.filter(v => !v.tierra), ASFALTO, 'servicioAsfalto');
  hacer(vias.filter(v => v.tierra), TIERRA, 'servicioTierra');
  scene.add(grupo);
  map.tahicheServicio = { vias: vias.length, metros: Math.round(metros), tierra: vias.filter(v => v.tierra).length };
  return grupo;
}
