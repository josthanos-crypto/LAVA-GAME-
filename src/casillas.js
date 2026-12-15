/**
 * Número de una casilla de rejilla (columna i, fila j) para usarlo de clave en un Set o un Map. Sirve mientras i y j
 * queden entre -32768 y 32767 (con casillas de 3 m, casi 100 km a cada lado: el mapa mide unos 20).
 * (Version 235) Varias rejillas del arranque apuntaban cada casilla como texto («12,-40»): son millones de apuntes y
 * fabricar el texto de cada uno costaba más que todo lo demás. Con un número sale lo mismo y va varias veces más rápido.
 */
export const casilla = (i, j) => (i + 32768) * 65536 + (j + 32768);
