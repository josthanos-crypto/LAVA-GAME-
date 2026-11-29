import * as THREE from 'three';
import { buildHuman } from './humanModel.js';
import { store } from './save.js';
import { andar, reposo } from './andares.js';
import { terrainY } from './terrain.js';
import { orillaLista, aguaDeVerdad, ladoDelAgua, sobreTablero, muroCerca, enPlaya } from './coast.js';

// Los protagonistas: los cuatro rubios de siempre, cada uno con su rollo
export const CHARACTERS = {
  noah: {
    name: 'Noah',
    skin: 0xd9a47a,        // bronceado de surfero
    hair: 0xe8c66a,        // rubio playa
    torso: 0x18c5b8,       // camiseta turquesa estrafalaria
    torso2: 0xff7a45,      // mangas/estampado coral
    legsCol: 0xffa63d,     // bermudas naranjas
    shoes: 0xf4f1ea,
    shoeStyle: 'sneaker',
    shorts: true,
    shades: true,          // gafas de sol siempre
    hairStyle: 'surf',
    build: 0.96,           // delgado, de surfero (Version 133)
    shoeAccent: 0xff7a45,  // franja coral en las zapatillas, a juego con las mangas
  },
  michael: {
    name: 'Michael',
    skin: 0xe2b896,
    hair: 0xd9b45e,
    torso: 0xf2f2f2,       // camiseta blanca clásica
    torso2: 0xf2f2f2,
    legsCol: 0x34465c,     // vaqueros
    shoes: 0x2a2c30,
    shoeStyle: 'sneaker',
    shorts: false,
    shades: false,
    hairStyle: 'short',
    build: 1.08,           // ancho de hombros (Version 133)
    belt: 0x2a1f16,        // cinturón de cuero oscuro
  },
  jose: {
    name: 'José',
    skin: 0xf1cdb0,        // piel clara
    hair: 0xd6b468,        // rubio, despeinado (como en su dibujo, Version 185)
    torso: 0x4c78b4,       // sudadera azul con capucha
    torso2: 0x4c78b4,
    topStyle: 'hoodie',
    legsCol: 0xd8c394,     // pantalón beis
    shoes: 0x2a2c30,
    shoeStyle: 'sneaker',
    shorts: false,
    shades: false,
    hairStyle: 'short',
    build: 1.12,           // sudadera holgada
    belt: 0x6a4a30,
    stubble: true,         // barba corta rubia (sale del color del pelo)
  },
  iria: {
    name: 'Iria',
    sex: 'f',
    skin: 0xe8bf98,
    hair: 0xe2bf6e,        // rubia
    torso: 0xff7a8a,       // top coral de tirantes
    torso2: 0xff7a8a,
    topStyle: 'tank',
    legsCol: 0x5a7fb0,     // shorts vaqueros
    shoes: 0xf4f1ea,
    shoeStyle: 'sneaker',
    shorts: true,
    shades: false,
    hairStyle: 'ponytail',
    height: 1.66,
    shoeAccent: 0xff7a8a,  // franja coral en las zapatillas, a juego con el top (Version 133)
  },
};

/** aspecto por defecto de cada protagonista, en el formato de buildHuman */
export function defaultLook(key) {
  const c = CHARACTERS[key] || CHARACTERS.noah;
  return {
    skin: c.skin, hair: c.hair, top: c.torso, sleeves: c.torso2, bottom: c.legsCol,
    shoes: c.shoes, shoeStyle: c.shoeStyle, shorts: c.shorts, shades: c.shades, hairStyle: c.hairStyle, height: c.height || 1.8,
    beard: false, cap: false, capColor: 0x1c2a44, topStyle: c.topStyle || 'tshirt', build: c.build || 1, sex: c.sex || 'm',
    aviator: !!c.aviator,
    cara: CHARACTERS[key] ? key : 'noah',   // cada protagonista, su cara (rasgos.js)
    belt: c.belt ?? null, shoeAccent: c.shoeAccent ?? null, stubble: c.stubble,
  };
}

/** aspecto actual: el de fábrica más lo que hayas personalizado (guardado en el navegador) */
export function getLook(key) {
  let saved = {};
  try { saved = JSON.parse(store.get('gtac.look.' + key) || '{}'); } catch { /* guardado roto: el de fábrica */ }
  return { ...defaultLook(key), ...saved };
}

export function setLook(key, look) {
  store.set('gtac.look.' + key, JSON.stringify(look));
}

export function resetLook(key) {
  store.remove('gtac.look.' + key);
}

export function buildCharacter(key, look = getLook(key)) {
  // el protagonista lleva todo el detalle: dedos, cordones, bolsillos, reloj...
  const parts = buildHuman({ ...look, detail: 2 });
  CHARACTERS[key]?.dress?.(parts);
  return parts;
}

const WALK_SPEED = 4.4;
const TURN_SPEED = 3.2;
const RADIUS = 0.42;
const FOOT_Y = 0.2;  // entre la calzada (0,14) y la acera (0,24)
// (Version 170) saltar (Espacio) y agacharse (Mayúsculas, mientras se mantiene)
const SALTO_V = 5.3, SALTO_G = 15;   // sube unos 0,95 m y está en el aire 0,7 s
const MUSLO = 0.43, ESPINILLA = 0.5; // humanModel.js: HIP − KNEE y KNEE
const AGACHADO = 0.45;               // agachado se anda a menos de la mitad
// (Version 192) nadar a crol y salir del agua. El agua está a 0,15 m; el personaje se mide desde los pies
const NADO_V = 1.5, NADO_ATRAS = 0.5;   // crol tranquilo y para atrás, m/s
const IMPULSO_V = 2.7;                  // Saltar en el agua: una patada fuerte
const HIP_H = 0.93;                     // humanModel.js: HIP (la altura de la cadera, de pie)
const CADERA_CROL = 0.05;              // a crol, la cadera a ras del agua: asoman la espalda y la nuca
const CADERA_FLOTAR = -0.48;            // parado, casi de pie y pedaleando: los hombros a ras del agua
const TUMBADO = 1.47, ERGUIDO = 0.28;   // inclinación del cuerpo a crol y flotando (rad)
const MURO_H = 0.99;                    // coast.js: el muro del paseo con su albardilla
const MURO_T = 0.42;
const cl01 = (v) => Math.max(0, Math.min(1, v));
const suave = (v) => { const t = cl01(v); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;

export class OnFoot {
  constructor(scene) {
    this.scene = scene;
    this.charKey = 'noah';   // con 1–4 se cambia a los otros
    this.parts = buildCharacter(this.charKey);
    this.mesh = this.parts.group;
    this.mesh.visible = false;
    scene.add(this.mesh);
    this.pos = new THREE.Vector2(0, 0);
    this.heading = 0;
    this.speed = 0;
    this.phase = 0;
    // compatibilidad con tráfico/peatones (los coches lo apartan, sin daño)
    this.vel = new THREE.Vector2(0, 0);
    this.crashPulse = 0;
    // sentado en una silla de un local (locales.js): { x, z, heading, y, eat }
    this.sitting = null;
    // nadar: waterAt lo engancha main.js (terrain.js); swim pasa de 0 (a pie) a 1 (nadando)
    this.waterAt = null;
    this.swim = 0;
    this.brazada = 0;      // fase del crol (2π por ciclo de los dos brazos)
    this.crol = 0;         // 0 flotando parado … 1 nadando a crol
    this.impulso = 0;
    this.contraMuro = 0;   // tiempo empujando contra el borde (al rato trepa solo)
    this.salida = null;    // saliendo del agua (trepando al muelle o al paseo)
    // salto y agachado: jumpY = altura sobre el suelo (m), crouch y vuelo de 0 a 1, golpe = flexión al caer
    this.jumpY = 0;
    this.jumpV = 0;
    this.jumpHeld = false;
    this.crouch = 0;
    this.vuelo = 0;
    this.golpe = 0;
  }

  get enElAire() { return this.jumpY > 0 || this.jumpV > 0; }

  /** vuelve a montar el personaje (tras cambiarle el aspecto) */
  rebuild(look) {
    const visible = this.mesh.visible;
    this.scene.remove(this.mesh);
    this.parts = buildCharacter(this.charKey, look);
    this.mesh = this.parts.group;
    this.mesh.visible = visible;
    this.mesh.position.set(this.pos.x, FOOT_Y, this.pos.y);
    this.mesh.rotation.y = this.heading;
    this.scene.add(this.mesh);
  }

  setCharacter(key) {
    if (key === this.charKey) return;
    const visible = this.mesh.visible;
    const posY = this.mesh.position.y;
    this.scene.remove(this.mesh);
    this.charKey = key;
    this.parts = buildCharacter(key);
    this.mesh = this.parts.group;
    this.mesh.visible = visible;
    this.mesh.position.set(this.pos.x, posY, this.pos.y);
    this.mesh.rotation.y = this.heading;
    this.scene.add(this.mesh);
  }

  placeAt(x, z, heading) {
    this.pos.set(x, z);
    this.heading = heading;
    this.mesh.position.set(x, FOOT_Y, z);
    this.mesh.rotation.y = heading;
  }

  forward() { return new THREE.Vector2(Math.sin(this.heading), Math.cos(this.heading)); }

  /** ¿se nada en (x, z)? El mar o el Charco de verdad, sin la arena ni los puentes encima */
  enAgua(x, z) {
    if (orillaLista()) return aguaDeVerdad(x, z);
    return this.waterAt ? !!this.waterAt(x, z) : false;
  }

  update(dt, input, colliders) {
    if (this.sitting) { this.jumpY = this.jumpV = this.crouch = this.vuelo = this.golpe = 0; reposo(this.parts); this.sitPose(dt); return; }
    // primero el giro (rumbo) y luego la inclinación sobre el propio cuerpo: antes la inclinación iba sobre el eje
    // este-oeste del mundo y, según hacia dónde nadara, el muñeco iba tumbado de lado
    this.mesh.rotation.order = 'YXZ';
    if (this.salida) { this.salir(dt); return; }
    // en el agua se nada a crol; parado, flota casi de pie pedaleando; en la orilla se sale andando o trepando
    const inWater = this.enAgua(this.pos.x, this.pos.y) ? 1 : 0;
    this.swim += (inWater - this.swim) * Math.min(1, dt * 4);
    const sw = this.swim;
    this.heading -= input.steer * -TURN_SPEED * (1 - 0.4 * sw) * dt;
    let target = Math.max(0, input.throttle) * WALK_SPEED - Math.max(0, -input.throttle) * 2;
    const nado = Math.max(0, input.throttle) * NADO_V - Math.max(0, -input.throttle) * NADO_ATRAS;
    target = lerp(target, nado + this.impulso * (IMPULSO_V - NADO_V), sw);
    this.impulso = Math.max(0, this.impulso - dt * 1.3);
    // saltar: una vez por pulsación, con los pies en el suelo; en el agua, sale si hay orilla delante o da una patada fuerte
    const pideSalto = !!input.jump, enTierra = sw < 0.3, pulsa = pideSalto && !this.jumpHeld;
    this.jumpHeld = pideSalto;
    if (pulsa && inWater && sw > 0.5) {
      if (this.intentaSalir(colliders, true)) return;
      this.impulso = 1;
    }
    if (pulsa && !this.enElAire && enTierra) { this.jumpV = SALTO_V; this.crouch *= 0.3; }
    if (this.enElAire) {
      this.jumpY += this.jumpV * dt;
      this.jumpV -= SALTO_G * dt;
      if (this.jumpY > 0.3) this.saltoAlto = true;
      if (this.jumpY <= 0) {
        this.golpe = Math.min(1, -this.jumpV / SALTO_V);   // al caer se flexionan las rodillas
        this.jumpY = 0; this.jumpV = 0;
      }
    }
    // agacharse: mientras se mantiene la tecla, con los pies en el suelo
    const quiere = input.crouch && !this.enElAire && enTierra ? 1 : 0;
    this.crouch += (quiere - this.crouch) * Math.min(1, dt * 9);
    this.vuelo += ((this.enElAire ? 1 : 0) - this.vuelo) * Math.min(1, dt * 14);
    this.golpe = Math.max(0, this.golpe - dt * 3.2);
    target *= 1 - (1 - AGACHADO) * this.crouch;
    // en el aire no se frena ni se acelera de golpe: se lleva el impulso; en el agua cuesta arrancar y frenar
    this.speed += (target - this.speed) * Math.min(1, dt * (this.enElAire ? 1.5 : lerp(8, 1.6, sw)));

    const f = this.forward();
    this.pos.addScaledVector(f, this.speed * dt);
    this.choques(dt, input, colliders, inWater);
    if (this.salida) return;
    // el salto que va al agua sigue pasando la orilla aunque caiga encima del muro; se acaba al tocar agua o suelo libre
    this.enSuelo = this.enElAire ? 0 : (this.enSuelo || 0) + dt;
    if (inWater || (!this.enElAire && (!this.tocaOrilla || this.enSuelo > 0.35))) this.saltoAlto = false;

    this.phase += Math.abs(this.speed) * dt * 3.4;
    const amt = Math.min(1, Math.abs(this.speed) / 3);
    // en tierra, paso natural (andares.js): anda despacio y corre a partir de unos 2,5 m/s
    const v = Math.abs(this.speed);
    if (sw < 0.98) {
      andar(this.parts, this.phase, { zancada: amt * (this.speed < 0 ? 0.6 : 1), correr: Math.max(0, Math.min(1, (v - 2.2) / 1.6)), peso: 1 - sw });
    } else reposo(this.parts);
    // a crol a partir de medio metro por segundo; más despacio, flotando y pedaleando
    this.crol += (cl01((v - 0.25) / 0.9) - this.crol) * Math.min(1, dt * 2.2);
    this.brazada += dt * Math.PI * 2 * lerp(0.5, 0.78 + 0.2 * this.impulso, this.crol);
    const incl = sw * lerp(ERGUIDO, TUMBADO, this.crol);
    if (sw > 0.01) { this.posturaNado(sw); this._mojado = true; }
    else if (this._mojado) { this.parts.legL.rotation.z = this.parts.legR.rotation.z = 0; this._mojado = false; }

    this.posturaExtra();

    // nadando, el cuerpo gira sobre la cadera (que va a ras del agua), no sobre los pies
    const hip = HIP_H * this.mesh.scale.y;
    const cadera = lerp(CADERA_FLOTAR, CADERA_CROL, this.crol) + Math.sin(this.brazada * 2) * lerp(0.035, 0.02, this.crol);
    const enPie = FOOT_Y + Math.abs(Math.sin(this.phase)) * 0.03 * amt;
    const atras = -hip * Math.sin(incl), mx = this.pos.x + f.x * atras, mz = this.pos.y + f.y * atras;
    // en el agua la altura es la del mar: se descuenta lo que el relieve sube el dibujo junto a la orilla (terrain.js)
    const agua = sw > 0.01 ? cadera - hip * Math.cos(incl) - terrainY(mx, mz) : 0;
    this.mesh.position.set(mx, lerp(enPie, agua, sw) + this.jumpY, mz);
    this.mesh.rotation.x = incl;
    this.mesh.rotation.y = this.heading;
    // (Version 185) se inclina hacia dentro en las curvas y se echa atrás al frenar (como en GTA)
    const giro = ((this.heading - (this._hPrev ?? this.heading) + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    this._hPrev = this.heading;
    const vel = Math.abs(this.speed);
    const lean = Math.max(-0.22, Math.min(0.22, -(giro / Math.max(dt, 1e-3)) * vel * 0.035)) * (1 - sw);
    this._lean = (this._lean ?? 0) + (lean - (this._lean ?? 0)) * Math.min(1, dt * 6);
    this.mesh.rotation.z = this._lean;
    const acel = (this.speed - (this._vPrev ?? this.speed)) / Math.max(dt, 1e-3);
    this._vPrev = this.speed;
    this._pitch = (this._pitch ?? 0) + (Math.max(-0.12, Math.min(0.1, acel * 0.012)) - (this._pitch ?? 0)) * Math.min(1, dt * 5);
    if (sw < 0.5 && !this.sitting) this.parts.spine.rotation.x += this._pitch;
  }

  /**
   * Los choques, con la orilla aparte (en colliders va marcada 'coast'): a pie no se cruza, salvo de la arena al agua
   * o de un salto; nadando se sale andando donde la tierra está a ras del agua, y donde hay muro del paseo se trepa
   * (con Saltar, o al empujar un momento contra él). Debajo de un puente no se sale.
   */
  choques(dt, input, colliders, inWater) {
    for (const c of colliders.circleContacts(this.pos.x, this.pos.y, RADIUS, 'coast')) {
      this.pos.x += c.nx * c.depth;
      this.pos.y += c.nz * c.depth;
    }
    const orilla = colliders.circleContacts(this.pos.x, this.pos.y, RADIUS, (d) => d !== 'coast');
    this.tocaOrilla = orilla.length > 0;
    if (!orilla.length) { this.contraMuro = 0; return; }
    const x = this.pos.x, z = this.pos.y;
    const tablero = !inWater && ladoDelAgua(x, z) && sobreTablero(x, z);
    let empuja = false;
    const fw = this.forward(), haciaAgua = (c) => -(fw.x * c.nx + fw.y * c.nz) > 0.3;
    for (const c of orilla) {
      // el otro lado de la orilla, un metro más allá de la línea
      const linea = RADIUS - c.depth, ox = x - c.nx * (linea + 1.0), oz = z - c.nz * (linea + 1.0);
      let pasa;
      // nadando se sale andando solo donde la tierra está a ras del agua (playa, rampa); si no, hay que trepar
      if (inWater) pasa = !ladoDelAgua(ox, oz) && !muroCerca(x - c.nx * linea, z - c.nz * linea, 0.6) && terrainY(ox, oz) < 0.35;
      else if (tablero) pasa = this.jumpY > 0.45 && this.enAgua(ox, oz);
      // de la arena se entra andando; del muelle o del paseo, de un salto (si ha subido lo bastante, pasa el muro)
      else pasa = this.enAgua(ox, oz) && (this.saltoAlto && haciaAgua(c) || enPlaya(x, z) || enPlaya(x + c.nx * 1.5, z + c.nz * 1.5));
      if (pasa) continue;
      this.pos.x += c.nx * c.depth;
      this.pos.y += c.nz * c.depth;
      const f = this.forward();
      if (inWater && input.throttle > 0.3 && f.x * c.nx + f.y * c.nz < -0.45) empuja = true;
    }
    // nadando contra el muro del paseo (o un borde): al medio segundo se agarra y trepa
    this.contraMuro = empuja ? this.contraMuro + dt : 0;
    if (this.contraMuro > 0.5) this.intentaSalir(colliders, false);
  }

  /**
   * Nadando junto a la orilla: busca dónde salir delante (o a los lados) y empieza a trepar. `salto` = con Saltar
   * (alcanza algo más lejos). Devuelve true si sale.
   */
  intentaSalir(colliders, salto) {
    const x = this.pos.x, z = this.pos.y, alcance = RADIUS + (salto ? 1.1 : 0.25);
    let mejor = null;
    const f = this.forward();
    for (const c of colliders.circleContacts(x, z, alcance, (d) => d !== 'coast')) {
      const dOrilla = alcance - c.depth;               // distancia a la línea de la orilla
      const frente = -(f.x * c.nx + f.y * c.nz);       // 1 = la orilla está justo delante
      if (frente < (salto ? 0.2 : 0.45)) continue;
      const ex = x - c.nx * dOrilla, ez = z - c.nz * dOrilla;
      const muro = muroCerca(ex, ez, 0.6);
      const dentro = muro ? MURO_T + 0.75 : 0.85;      // dónde se queda de pie en tierra
      const tx = ex - c.nx * dentro, tz = ez - c.nz * dentro;
      if (ladoDelAgua(tx, tz) || this.enAgua(tx, tz)) continue;
      if (colliders.circleContacts(tx, tz, RADIUS, 'coast').length) continue;
      // la altura del borde sobre el mar (el muro, o el suelo del muelle): más de 2,4 m no se sube a pulso
      const borde = (muro ? MURO_H : FOOT_Y) + terrainY(ex - c.nx * 0.25, ez - c.nz * 0.25);
      if (borde > 2.4) continue;
      if (!mejor || frente > mejor.frente) mejor = { frente, ex, ez, tx, tz, muro, borde, nx: c.nx, nz: c.nz };
    }
    if (!mejor) return false;
    const m = mejor, T = 0.8 + 0.4 * Math.min(1.5, m.borde);
    const dentroBorde = m.muro ? MURO_T / 2 + 0.05 : 0.25;
    this.salida = {
      t: 0, T, muro: m.muro,
      x0: this.mesh.position.x, z0: this.mesh.position.z, i0: this.mesh.rotation.x,
      // alturas sobre el mar (el dibujo las baja luego lo que suba el relieve donde esté el cuerpo)
      y0: this.mesh.position.y + terrainY(this.mesh.position.x, this.mesh.position.z),
      px: this.pos.x, pz: this.pos.y,
      // la cadera pegada al borde, luego encima del borde (o del muro) y al final de pie en tierra
      ax: m.ex + m.nx * 0.32, az: m.ez + m.nz * 0.32,
      bx: m.ex - m.nx * dentroBorde, bz: m.ez - m.nz * dentroBorde,
      tx: m.tx, tz: m.tz, h0: this.heading, h1: Math.atan2(-m.nx, -m.nz),
      borde: m.borde, suelo: FOOT_Y + terrainY(m.tx, m.tz),
    };
    this.speed = 0; this.impulso = 0; this.contraMuro = 0;
    return true;
  }

  /**
   * Saliendo del agua: se agarra al borde con los brazos por encima, se impulsa con los brazos estirados, sube una
   * rodilla, se pone de pie (encima del muro, si lo hay, y baja al paseo) y da un paso. Las alturas son las de los pies.
   */
  salir(dt) {
    const S = this.salida, P = this.parts;
    S.t += dt;
    const k = Math.min(1, S.t / S.T);
    const hip = HIP_H * this.mesh.scale.y;
    // el rumbo hacia tierra
    const dh = ((S.h1 - S.h0 + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    this.heading = S.h0 + dh * suave(k / 0.25);
    reposo(P);
    for (const b of [P.legL, P.legR, P.armL, P.armR, P.hips, P.head]) b.rotation.set(0, 0, 0);
    P.spine.rotation.set(P._and?.spineX ?? 0, 0, 0);
    P.hips.position.y = P._and?.hipY ?? HIP_H;
    let x, z, y;
    const a = cl01(k / 0.45), b = cl01((k - 0.45) / 0.3), c = cl01((k - 0.75) / 0.25);
    const alto = S.borde + 0.06 - hip;   // los pies cuando la cadera está a la altura del borde
    if (k < 0.45) {
      // de la brazada al borde: el cuerpo se pone vertical y sube a pulso
      const e = suave(a);
      x = lerp(S.x0, S.ax, suave(a * 2)); z = lerp(S.z0, S.az, suave(a * 2));
      y = lerp(lerp(S.y0, CADERA_FLOTAR - hip, suave(a * 2.5)), alto, suave((a - 0.35) / 0.65));
      P.armL.rotation.x = P.armR.rotation.x = lerp(-2.85, -0.55, suave((a - 0.3) / 0.7));
      P.armL.rotation.z = -0.32; P.armR.rotation.z = 0.32;
      P.elbowL.rotation.x = P.elbowR.rotation.x = -1.6 * Math.sin(Math.PI * suave((a - 0.25) / 0.75));
      P.legL.rotation.x = 0.28 * Math.sin(S.t * 13) * (1 - e); P.legR.rotation.x = -P.legL.rotation.x;
      P.kneeL.rotation.x = P.kneeR.rotation.x = 0.3;
      // al final, con los brazos estirados sobre el borde, el tronco se echa encima
      P.spine.rotation.x += 0.15 * Math.sin(Math.PI * a) + 0.35 * suave((a - 0.6) / 0.4);
      P.head.rotation.x = -0.25 * (1 - a) - 0.2 * suave((a - 0.6) / 0.4);
      this.mesh.rotation.x = S.i0 * (1 - suave(a * 3));
    } else if (k < 0.75) {
      // una rodilla al borde y de pie encima
      const u = Math.sin(Math.PI * b);
      x = lerp(S.ax, S.bx, suave(b)); z = lerp(S.az, S.bz, suave(b));
      y = lerp(alto, S.borde, suave(b * 1.4));
      P.armL.rotation.x = P.armR.rotation.x = lerp(-0.55, 0, suave(b));
      P.armL.rotation.z = -0.32 * (1 - b); P.armR.rotation.z = 0.32 * (1 - b);
      P.elbowL.rotation.x = P.elbowR.rotation.x = -0.2 * u;
      P.legL.rotation.x = -1.65 * u; P.kneeL.rotation.x = 2.0 * u + 0.05;
      P.legR.rotation.x = 0.35 * u; P.kneeR.rotation.x = 0.55 * u + 0.05;
      P.hips.position.y -= 0.3 * u;
      P.spine.rotation.x += 0.35 * (1 - b) + 0.45 * u;
      P.head.rotation.x = -0.35 * u;
      this.mesh.rotation.x = 0;
    } else {
      // un paso adelante (desde el muro, bajando al paseo)
      x = lerp(S.bx, S.tx, suave(c)); z = lerp(S.bz, S.tz, suave(c));
      y = lerp(S.borde, S.suelo, suave(c * 1.3)) + (S.muro ? Math.sin(Math.PI * cl01(c * 1.3)) * 0.12 : 0);
      this.phase += dt * 6;
      andar(P, this.phase, { zancada: 0.55 * (1 - c * 0.5) });
      if (S.muro) { const g = Math.sin(Math.PI * cl01((c - 0.55) / 0.45)); P.kneeL.rotation.x += 0.5 * g; P.kneeR.rotation.x += 0.5 * g; P.hips.position.y -= 0.12 * g; }
      this.mesh.rotation.x = 0;
    }
    this.mesh.position.set(x, y - terrainY(x, z), z);
    this.mesh.rotation.y = this.heading;
    this.mesh.rotation.z = 0;
    // la cámara y los demás siguen al cuerpo (al principio, desde donde estaba la cadera)
    const w = suave(a * 2);
    this.pos.set(lerp(lerp(S.px, S.ax, w), x, k < 0.45 ? 0 : 1), lerp(lerp(S.pz, S.az, w), z, k < 0.45 ? 0 : 1));
    if (k >= 1) {
      this.salida = null;
      this.pos.set(S.tx, S.tz);
      this.swim = 0; this.crol = 0; this.speed = 0.8; this._lean = 0;
      this._mojado = true;
    }
  }

  /**
   * (Version 192) El crol, mezclado con lo que haya (`sw` = cuánto está en el agua): los brazos dan la vuelta entera
   * (entran delante, tiran por debajo hasta la cadera y vuelven por fuera del agua con el codo alto), el cuerpo rueda
   * hacia el brazo que tira, la cabeza gira para respirar cada ciclo y las piernas baten tres veces por brazada.
   * Parado se flota casi de pie: los brazos abiertos remando y las piernas pedaleando.
   */
  posturaNado(sw) {
    const P = this.parts, m = this.crol, fi = this.brazada;
    const u0 = ((fi / (Math.PI * 2)) % 1 + 1) % 1;
    const brazo = (u) => {
      if (u < 0.62) { const a = u / 0.62; return [-Math.PI + a * Math.PI, -0.75 * Math.sin(Math.PI * a), 0.08]; }
      const a = (u - 0.62) / 0.38;
      return [a * Math.PI, -1.55 * Math.sin(Math.PI * a), 0.5 * Math.sin(Math.PI * a)];
    };
    const [lx, le, lz] = brazo(u0), [rx, re, rz] = brazo((u0 + 0.5) % 1);
    // flotando: brazos abiertos a los lados remando delante y atrás, y las piernas pedaleando
    const s1 = Math.sin(fi), c1 = Math.cos(fi);
    const T = {
      armLx: -0.45 + 0.4 * s1, armRx: -0.45 - 0.4 * s1, armLz: -0.95, armRz: 0.95, elbL: -0.85, elbR: -0.85,
      legLx: -0.8 + 0.28 * s1, legRx: -0.8 - 0.28 * s1, kneeL: 1.25 + 0.35 * c1, kneeR: 1.25 - 0.35 * c1, legLz: -0.32, legRz: 0.32,
      headX: -ERGUIDO * 0.85, headY: 0.25 * Math.sin(fi * 0.23), roll: 0,
    };
    // a crol
    const pat = fi * 3;
    const roll = 0.5 * Math.cos(Math.PI * 2 * (u0 - 0.81));
    const resp = Math.sin(Math.PI * cl01((u0 - 0.6) / 0.34));
    const C = {
      armLx: lx, armRx: rx, armLz: -lz, armRz: rz, elbL: le, elbR: re,
      // las piernas, juntas y algo hundidas; la patada sale de la cadera y la rodilla apenas se dobla
      legLx: -0.1 + 0.16 * Math.sin(pat), legRx: -0.1 - 0.16 * Math.sin(pat),
      kneeL: 0.05 + 0.18 * Math.max(0, Math.sin(pat + 1.2)), kneeR: 0.05 + 0.18 * Math.max(0, -Math.sin(pat + 1.2)),
      legLz: -0.04, legRz: 0.04, headX: -0.5, headY: -1.05 * resp, roll,
    };
    const v = (k) => lerp(T[k], C[k], m);
    const mx = (cur, val) => lerp(cur, val, sw);
    P.armL.rotation.x = mx(P.armL.rotation.x, v('armLx'));
    P.armR.rotation.x = mx(P.armR.rotation.x, v('armRx'));
    P.armL.rotation.z = mx(P.armL.rotation.z, v('armLz'));
    P.armR.rotation.z = mx(P.armR.rotation.z, v('armRz'));
    P.elbowL.rotation.x = mx(P.elbowL.rotation.x, v('elbL'));
    P.elbowR.rotation.x = mx(P.elbowR.rotation.x, v('elbR'));
    P.legL.rotation.x = mx(P.legL.rotation.x, v('legLx'));
    P.legR.rotation.x = mx(P.legR.rotation.x, v('legRx'));
    P.kneeL.rotation.x = mx(P.kneeL.rotation.x, v('kneeL'));
    P.kneeR.rotation.x = mx(P.kneeR.rotation.x, v('kneeR'));
    P.legL.rotation.z = v('legLz') * sw;
    P.legR.rotation.z = v('legRz') * sw;
    P.head.rotation.x = mx(P.head.rotation.x, v('headX'));
    P.head.rotation.y = mx(P.head.rotation.y, v('headY'));
    P.hips.rotation.y = mx(P.hips.rotation.y, v('roll') * 0.6);
    P.spine.rotation.y = mx(P.spine.rotation.y, v('roll') * 0.45);
    P.spine.rotation.x = mx(P.spine.rotation.x, 0.02);
  }

  /**
   * (Version 170) encima del paso de andares.js: agachado (en cuclillas, el tronco echado adelante), en el aire
   * (una pierna delante y otra atrás, los brazos arriba) y la flexión al caer. Se llama cada fotograma después de
   * `andar`, que deja cada hueso en su sitio: aquí no se acumula nada.
   */
  posturaExtra() {
    const P = this.parts;
    const c = Math.min(1, Math.max(this.crouch, this.golpe * 0.55)) * (1 - this.swim), j = this.vuelo;
    if (c < 0.004 && j < 0.004) return;
    const lerp = (a, b, t) => a + (b - a) * t;
    if (c >= 0.004) {
      // el muslo va hacia delante y la rodilla se dobla lo justo para que el pie quede debajo de la cadera
      const a = 0.95 * c, d = Math.asin(Math.min(1, MUSLO / ESPINILLA * Math.sin(a)));
      const baja = MUSLO + ESPINILLA - (MUSLO * Math.cos(a) + ESPINILLA * Math.cos(d));
      const paso = 1 - 0.55 * c;   // agachado, la zancada es más corta
      for (const [leg, knee] of [[P.legL, P.kneeL], [P.legR, P.kneeR]]) {
        leg.rotation.x = leg.rotation.x * paso - a;
        knee.rotation.x = knee.rotation.x * paso + a + d;
      }
      P.hips.position.y -= baja;
      P.spine.rotation.x += 0.42 * c;
      P.head.rotation.x -= 0.3 * c;
      P.armL.rotation.x = lerp(P.armL.rotation.x, -0.35, 0.6 * c);
      P.armR.rotation.x = lerp(P.armR.rotation.x, -0.35, 0.6 * c);
      P.elbowL.rotation.x = lerp(P.elbowL.rotation.x, -0.9, 0.6 * c);
      P.elbowR.rotation.x = lerp(P.elbowR.rotation.x, -0.9, 0.6 * c);
    }
    if (j >= 0.004) {
      // subiendo, las rodillas arriba; bajando, las piernas se estiran para caer
      const sube = Math.max(0, Math.min(1, 0.5 + this.jumpV / (2 * SALTO_V)));
      P.legL.rotation.x = lerp(P.legL.rotation.x, -0.85 * sube - 0.15, j);
      P.legR.rotation.x = lerp(P.legR.rotation.x, 0.3 * sube - 0.1, j);
      P.kneeL.rotation.x = lerp(P.kneeL.rotation.x, 1.25 * sube + 0.15, j);
      P.kneeR.rotation.x = lerp(P.kneeR.rotation.x, 0.9 * sube + 0.2, j);
      P.armL.rotation.x = lerp(P.armL.rotation.x, -1.5 * sube + 0.35, j);
      P.armR.rotation.x = lerp(P.armR.rotation.x, -1.9 * sube + 0.35, j);
      P.elbowL.rotation.x = lerp(P.elbowL.rotation.x, -0.7, j);
      P.elbowR.rotation.x = lerp(P.elbowR.rotation.x, -0.5, j);
      P.spine.rotation.x += 0.1 * j;
    }
  }

  /** sentado: la cadera en el asiento, las piernas dobladas y, si come, el tenedor del plato a la boca */
  sitPose(dt) {
    const s = this.sitting, p = this.parts;
    this.speed = 0;
    this.pos.set(s.x, s.z);
    this.heading = s.heading;
    p.legL.rotation.x = -1.5; p.legR.rotation.x = -1.45;
    p.kneeL.rotation.x = 1.5; p.kneeR.rotation.x = 1.45;
    p.spine.rotation.x = 0.1;
    if (s.eat) {
      s.t = (s.t || 0) + dt;
      const k = Math.max(0, Math.sin(s.t * 2.4));          // sube el tenedor, se lo come y baja
      p.armR.rotation.x = -0.95 - k * 1.05; p.armR.rotation.z = 0.22 + k * 0.2;
      p.armL.rotation.x = -0.8; p.armL.rotation.z = -0.12;
      p.spine.rotation.x = 0.18 - k * 0.08;
    } else {
      p.armL.rotation.x = -0.75; p.armR.rotation.x = -0.8;
      p.armL.rotation.z = -0.06; p.armR.rotation.z = 0.06;
    }
    this.mesh.position.set(s.x, FOOT_Y + s.y, s.z);
    this.mesh.rotation.y = s.heading;
  }

  /** se baja de la moto o del quad: vuelve a la postura de andar */
  unride() {
    const p = this.parts;
    for (const k of ['legL', 'legR', 'kneeL', 'kneeR', 'armL', 'armR', 'elbowL', 'elbowR', 'spine']) p[k]?.rotation.set(0, 0, 0);
  }

  /** se levanta de la silla y se queda de pie en (x, z) */
  standUp(x, z) {
    const p = this.parts;
    this.sitting = null;
    p.kneeL.rotation.x = 0; p.kneeR.rotation.x = 0; p.spine.rotation.x = 0;
    p.armL.rotation.z = 0; p.armR.rotation.z = 0;
    this.placeAt(x, z, this.heading);
  }
}
