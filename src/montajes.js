/**
 * (Version 234) Lo que se monta cuando el juego ya existe, antes del primer fotograma.
 *
 * Varias piezas (los puentes de la circunvalación, los añadidos de Arrecife, las fachadas dibujadas) esperan a que
 * exista `window.__game` y se montan entonces. Antes eso pasaba con el juego ya pintando: la tarjeta gráfica
 * preparaba todos sus programas, los puentes cambiaban los materiales y añadían dos focos, y había que prepararlos
 * todos otra vez. Era la mitad de la espera de «Preparando la ciudad…».
 *
 * Cada pieza se apunta aquí (`montajePendiente`) y avisa cuando termina; main.js espera a todas (`montajesHechos`)
 * antes de pintar por primera vez.
 */
const pendientes = new Set();

/** cada cuánto mira una pieza si ya existe el juego (ms): poco, para no hacer esperar al primer fotograma */
export const ESPERA_JUEGO = 50;

/** apunta un montaje y devuelve la función con la que avisa de que ha terminado (bien o mal) */
export function montajePendiente() {
  let avisar;
  const promesa = new Promise(ok => { avisar = ok; });
  pendientes.add(promesa);
  return () => { pendientes.delete(promesa); avisar(); };
}

/** espera a los montajes apuntados; si alguno no avisa, sigue al cabo de `tope` ms */
export function montajesHechos(tope = 5000) {
  if (!pendientes.size) return Promise.resolve();
  return Promise.race([Promise.all([...pendientes]), new Promise(ok => setTimeout(ok, tope))]);
}
