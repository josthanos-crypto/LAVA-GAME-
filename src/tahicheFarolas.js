import * as THREE from 'three';
import { Calzada } from './sentidos.js';
import { enTalud, bajoTablero, aCaballoZanja } from './rotondasCalzada.js';

/**
 * (Version 215) FAROLAS DE LA SUBIDA A TAHÍCHE. El reparto general (`buildStreetlights` de world.js) pone como mucho
 * 900 farolas por las carreteras de todo el mapa, en el orden del archivo, y se le acaban en Arrecife: la LZ-1 hacia
 * Tahíche (desde el cruce con la circunvalación), sus rotondas y las dos carreteras del pueblo (LZ-10 y LZ-34) se
 * quedaban a oscuras.
 *
 * Aquí se ponen las que faltan, con la MISMA farola: se cogen la forma y los materiales de las del reparto general,
 * así se encienden y se apagan a la vez (dayNight.js y main.js ya mueven esos materiales). Los charcos de luz del
 * suelo cuelgan del de las farolas generales para apagarse de día con él, y las posiciones se añaden a la lista de
 * la que el juego saca los focos de verdad más cercanos al coche (`lampPos`).
 *
 * Reglas: una cada 28 m; en las calzadas de un solo sentido (la autovía, las rotondas, las vías de servicio), siempre
 * a la derecha (por fuera, nunca en la mediana); en las de dos sentidos, alternando los lados. No se pone ninguna en
 * la calzada de otra calle, dentro de una casa, junto a una gasolinera ni pegada a otra farola.
 * OpenStreetMap no dice si la carretera de verdad está iluminada (no trae `lit` ni farolas): es la norma del juego.
 */

const PASO = 28;          // metros entre farolas (como el reparto general)
const HUECO = 18;         // ninguna a menos de esto de otra
const BANDA = 900;        // se agrupan por franjas de z para que no se dibujen las que quedan lejos y fuera de la vista
const HOLGURA_Y = 260;    // lo que el relieve puede subir o bajar una franja respecto a donde está el coche
const VIEJAS = { x0: 300, x1: 1000, z0: -3010, z1: -2400 };   // la LZ-1 de siempre, del cruce con la circunvalación al empalme
const GASOLINERA = 16;

const clave = (q) => Math.round(q[0] * 2) + ',' + Math.round(q[1] * 2);
const familia = (r) => (r.ref || '') + '|' + (r.name || '') + '|' + (r.hw || '') + '|' + (r.ow || 0);

function enPoligono(p, x, z) {
  let dentro = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [ax, az] = p[i], [bx, bz] = p[j];
    if ((az > z) !== (bz > z) && x < ax + (z - az) / (bz - az) * (bx - ax)) dentro = !dentro;
  }
  return dentro;
}

/** rejilla de puntos para preguntar «¿hay algo a menos de d?» */
class Cerca {
  constructor(celda) { this.celda = celda; this.m = new Map(); }
  k(x, z) { return Math.floor(x / this.celda) * 100003 + Math.floor(z / this.celda); }
  mete(x, z) { const k = this.k(x, z); if (!this.m.has(k)) this.m.set(k, []); this.m.get(k).push([x, z]); }
  hay(x, z, d) {
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      for (const [qx, qz] of this.m.get(this.k(x + i * this.celda, z + j * this.celda)) || []) if (Math.hypot(qx - x, qz - z) < d) return true;
    }
    return false;
  }
}

/** las calles que llevan farola aquí: las carreteras de Tahíche y la LZ-1 de siempre al norte de la circunvalación */
function calles(map) {
  return map.roads.filter((r) => {
    if (!r.major || r.ped || r.dirt || !r.p || r.p.length < 2) return false;
    if (r.tahiche) return true;
    return r.p.every(q => q[0] > VIEJAS.x0 && q[0] < VIEJAS.x1 && q[1] > VIEJAS.z0) && r.p.some(q => q[1] < VIEJAS.z1);
  });
}

/** las pone en fila: cada tramo detrás del que acaba donde él empieza (así el paso de 28 m no se rompe en cada cruce) */
function enFila(lista) {
  const porInicio = new Map();
  for (const r of lista) {
    const k = clave(r.p[0]) + '|' + familia(r);
    if (!porInicio.has(k)) porInicio.set(k, []);
    porInicio.get(k).push(r);
  }
  const finales = new Set(lista.map(r => clave(r.p.at(-1)) + '|' + familia(r)));
  const vistas = new Set(), filas = [];
  const sigue = (r) => {
    const fila = [];
    for (let c = r; c && !vistas.has(c); c = (porInicio.get(clave(c.p.at(-1)) + '|' + familia(c)) || []).find(o => !vistas.has(o))) {
      vistas.add(c);
      fila.push(c);
    }
    if (fila.length) filas.push(fila);
  };
  for (const r of lista) if (!finales.has(clave(r.p[0]) + '|' + familia(r))) sigue(r);   // primero las que empiezan fila
  for (const r of lista) sigue(r);                                                        // y las que quedan (anillos)
  return filas;
}

function sitios(map, generales) {
  const calz = new Calzada(map.roads);
  const puestas = new Cerca(HUECO);
  for (const s of generales) puestas.mete(s[0], s[1]);
  const casas = new Map(), CC = 40;
  for (const b of map.buildings) {
    if (!b.p || b.skip) continue;
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const [x, z] of b.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    if (z0 > VIEJAS.z1 + 100 || x1 < -1200 || x0 > 2100) continue;
    for (let i = Math.floor(x0 / CC); i <= Math.floor(x1 / CC); i++) for (let j = Math.floor(z0 / CC); j <= Math.floor(z1 / CC); j++) {
      const k = i * 100003 + j;
      if (!casas.has(k)) casas.set(k, []);
      casas.get(k).push(b.p);
    }
  }
  const enCasa = (x, z) => (casas.get(Math.floor(x / CC) * 100003 + Math.floor(z / CC)) || []).some(p => enPoligono(p, x, z));
  const enGasolinera = (x, z) => (map.fuel || []).some(f => Math.hypot(f.x - x, f.z - z) < GASOLINERA);

  const out = [];
  let quitadas = 0;
  for (const fila of enFila(calles(map))) {
    let acc = PASO / 2, lado = 1;
    for (const r of fila) {
      for (let i = 0; i < r.p.length - 1; i++) {
        const [ax, az] = r.p[i], [bx, bz] = r.p[i + 1];
        const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz) || 0.001;
        let d = PASO - acc;
        while (d < len) {
          const t = d / len, s = r.ow || lado;
          const off = (r.w / 2 + 1.1) * s;
          const x = ax + dx * t + (-dz / len) * off, z = az + dz * t + (dx / len) * off;
          d += PASO;
          if (!r.ow) lado = -lado;
          if (!r.tahiche && z > VIEJAS.z1) continue;
          if (calz.roadAt(x, z, 0.3, r) || bajoTablero(x, z) || enTalud(x, z, 0.5, true) || enCasa(x, z) || enGasolinera(x, z) || puestas.hay(x, z, HUECO)) { quitadas++; continue; }
          puestas.mete(x, z);
          out.push([x, z, Math.atan2(dx / len * s, dz / len * s)]);
        }
        acc = (acc + len) % PASO;
      }
    }
  }
  return { out, quitadas };
}

/**
 * Las farolas que el reparto general no llegó a poner entre Arrecife y Tahíche. Se llama después de `buildWorld`
 * (las farolas generales ya están en la escena). Devuelve cuántas ha puesto.
 */
export function buildFarolasTahiche(scene, map) {
  const general = scene.children.find(o => o.userData?.headMat && o.userData?.glowMat && Array.isArray(o.userData.spots));
  const moldes = general && {
    poste: general.children.find(c => c.isInstancedMesh && c.castShadow),
    cabeza: general.children.find(c => c.isInstancedMesh && c.material === general.userData.headMat),
    charco: general.children.find(c => c.isInstancedMesh && c.material === general.userData.glowMat),
  };
  if (!moldes?.poste || !moldes.cabeza || !moldes.charco) {
    map.tahicheFarolas = { n: 0, motivo: 'no se han encontrado las farolas generales' };
    return map.tahicheFarolas;
  }
  const { out: donde, quitadas } = sitios(map, general.userData.spots);
  const bandas = new Map();
  for (const s of donde) {
    const k = Math.floor(s[1] / BANDA);
    if (!bandas.has(k)) bandas.set(k, []);
    bandas.get(k).push(s);
  }
  const grupo = new THREE.Group();
  grupo.name = 'farolas-tahiche';
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), arriba = new THREE.Vector3(0, 1, 0), uno = new THREE.Vector3(1, 1, 1);
  const tumbado = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), -Math.PI / 2);
  for (const lista of bandas.values()) {
    const n = lista.length;
    const postes = new THREE.InstancedMesh(moldes.poste.geometry, moldes.poste.material, n);
    const cabezas = new THREE.InstancedMesh(moldes.cabeza.geometry, moldes.cabeza.material, n);
    const charcos = new THREE.InstancedMesh(moldes.charco.geometry, moldes.charco.material, n);
    const caja = new THREE.Box3();
    lista.forEach(([x, z, a], i) => {
      q.setFromAxisAngle(arriba, a);
      m.compose(new THREE.Vector3(x, 0, z), q, uno);
      postes.setMatrixAt(i, m);
      cabezas.setMatrixAt(i, m);
      const hx = x + Math.cos(a) * 1.45, hz = z - Math.sin(a) * 1.45;
      const k = aCaballoZanja(hx, hz, 4.2) ? 0 : 1;
      m.compose(new THREE.Vector3(hx, 0.21, hz), tumbado, new THREE.Vector3(k, k, k));
      charcos.setMatrixAt(i, m);
      caja.expandByPoint(new THREE.Vector3(x, 3, z));
      general.userData.lampPos?.push([hx, hz]);
    });
    // la esfera con la que el juego decide si se dibuja la franja: con holgura hacia arriba y hacia abajo, porque el
    // relieve la sube o la baja en la tarjeta gráfica respecto a donde está el coche
    const esfera = caja.getBoundingSphere(new THREE.Sphere());
    esfera.radius += HOLGURA_Y;
    for (const o of [postes, cabezas, charcos]) { o.boundingSphere = esfera.clone(); o.instanceMatrix.needsUpdate = true; }
    postes.castShadow = true;
    grupo.add(postes, cabezas);
    moldes.charco.add(charcos);   // se esconde de día con el de las farolas generales
  }
  scene.add(grupo);
  map.tahicheFarolas = { n: donde.length, quitadas, bandas: bandas.size, focos: !!general.userData.lampPos, donde };
  return map.tahicheFarolas;
}
