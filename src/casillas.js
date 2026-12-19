/**
 * Número de una casilla de rejilla (columna i, fila j) para usarlo de clave en un Set o un Map. Sirve mientras i y j
 * queden entre -32768 y 32767 (con casillas de 3 m, casi 100 km a cada lado: el mapa mide unos 20).
 * (Version 235) Varias rejillas del arranque apuntaban cada casilla como texto («12,-40»): son millones de apuntes y
 * fabricar el texto de cada uno costaba más que todo lo demás. Con un número sale lo mismo y va varias veces más rápido.
 */
export const casilla = (i, j) => (i + 32768) * 65536 + (j + 32768);

/**
 * (Version 243) Casillas marcadas: responde lo mismo que un Set de `casilla(i, j)` (add / has), pero guarda un bit por
 * casilla en trozos de 256 × 256. Las rejillas de «¿aquí hay calzada?» del arranque apuntan millones de casillas y el
 * Set tenía que buscar cada número en su tabla. Lo que se sale de las casillas válidas (fuera de ±32768 o sin ser un
 * entero, p. ej. NaN) va a un Set normal, con el mismo número de siempre.
 */
const LADO_TROZO = 256;
// válida = entero entre -32768 y 32767 (NaN, decimales e infinitos no pasan: `x | 0` los cambia); va escrito en add y
// has para que no cueste una llamada en cada uno de los millones de apuntes
export class CasillasMarcadas {
  constructor() {
    this.trozos = new Map();
    this.raras = new Set();
    this.claveUlt = NaN;
    this.trozoUlt = null;
  }

  add(i, j) {
    if ((i | 0) !== i || (j | 0) !== j || i < -32768 || i > 32767 || j < -32768 || j > 32767) { this.raras.add(casilla(i, j)); return this; }
    const clave = (i >> 8) * 65536 + (j >> 8);
    let t = this.trozoUlt;
    if (clave !== this.claveUlt) {
      t = this.trozos.get(clave);
      if (!t) this.trozos.set(clave, (t = new Uint8Array((LADO_TROZO * LADO_TROZO) / 8)));
      this.claveUlt = clave;
      this.trozoUlt = t;
    }
    const b = ((i & 255) << 8) | (j & 255);
    t[b >> 3] |= 1 << (b & 7);
    return this;
  }

  has(i, j) {
    if ((i | 0) !== i || (j | 0) !== j || i < -32768 || i > 32767 || j < -32768 || j > 32767) return this.raras.has(casilla(i, j));
    const clave = (i >> 8) * 65536 + (j >> 8);
    let t = this.trozoUlt;
    if (clave !== this.claveUlt) {
      t = this.trozos.get(clave);
      if (!t) return false;
      this.claveUlt = clave;
      this.trozoUlt = t;
    }
    const b = ((i & 255) << 8) | (j & 255);
    return (t[b >> 3] & (1 << (b & 7))) !== 0;
  }
}
