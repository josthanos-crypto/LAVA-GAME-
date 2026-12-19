import { aceras } from '../altavista/kitCalles.js';
import ACERAS_V194 from './fachadasCasaV194.js';
import ACERAS_V197 from './fachadasCasaV197.js';
import ACERAS_V198 from './fachadasCasaV198.js';
import ACERAS_V205 from './fachadasCasaV205.js';
import ACERAS_V206 from './fachadasCasaV206.js';
import ACERAS_V207 from './fachadasCasaV207.js';
import ACERAS_V208 from './fachadasCasaV208.js';
import ACERAS_V214 from './fachadasCasaV214.js';
import ACERAS_V220 from './fachadasCasaV220.js';
import ACERAS_V224 from './fachadasCasaV224.js';
import ACERAS_V225 from './fachadasCasaV225.js';
import ACERAS_V226 from './fachadasCasaV226.js';
import ACERAS_V228 from './fachadasV228/index.js';
import ACERAS_V229 from './fachadasV229/index.js';
import ACERAS_V230 from './fachadasV230/index.js';
import ACERAS_V239 from './fachadasCasaV239.js';
import ROTULOS_V208 from './rotulosV208.js';
import ROTULOS_V214 from './rotulosV214.js';
import ROTULOS_V220 from './rotulosV220.js';
import ROTULOS_V224 from './rotulosV224.js';
import ROTULOS_V231 from './rotulosV231.js';
import ROTULOS_V232 from './rotulosV232.js';

/**
 * (Version 180) Las fachadas que seguían genéricas en Altavista, Argana Alta y Titerroy (y los tramos vecinos de
 * Maneje, San Francisco Javier y el borde norte del centro, por donde siguen esas calles), con la segunda
 * pasada de capturas de Look Around del PC de casa (carpeta «Downloads\Lava Game\recursos lava game 2026-11-25 web
 * casa fachadas», barrios altavista, argana_alta y titerroy: por cada paso, una foto de frente, otra a la izquierda y
 * otra a la derecha, con la coordenada y el rumbo en el CSV de cada barrio). Solo se miran; no van dentro del juego.
 * Cómo se hizo: cada paso se proyecta sobre su calle del mapa y se lanza un rayo a cada lado; si da a un bloque
 * genérico (no hecho a mano), la foto de ese lado dice qué hay: color, plantas, si es tienda o si es solar. Cada tramo
 * es una tirada de pasos seguidos que dan al mismo bloque: el kit de aceras recorta el bloque y levanta las casas en
 * el orden de las fotos. La coordenada de cada paso baila unos metros, así que el sitio de cada casa a lo largo de la
 * calle es aproximado, y los anchos salen de repartir el tramo entre los pasos. Alto 0 = solar. Casas de a hacia b.
 * Va al final de todo (compartido): así no pisa nada de lo que cada barrio ya hizo a mano.
 * (Version 181) Los rótulos de los negocios que se leen en esas fotos, confirmados por José Manuel el 26-11-2026
 * (`ROTULOS`): solo el nombre, en el punto de fachada del paso donde se ve. Si el mapa ya trae ese nombre cerca, no
 * se repite.
 * (Version 191) Lo que la cola de capturas trajo despues de la Version 190 (fotos de Altavista, Alfonso XIII y El Lomo):
 * seccion final de ACERAS y tres naves de El Lomo al final de BLOQUES.
 * (Version 194) Titerroy entero (la cola lo repitio el 29-11-2026) y lo capturado despues de la 191 en Argana Alta,
 * Argana Baja, Valterra y El Lomo: en fachadasCasaV194.js, que se junta al final de ACERAS.
 * (Version 197) Lo capturado despues de la 194 (Rambla Medular en El Lomo y El Charco): en fachadasCasaV197.js.
 * (Version 198) Lo capturado despues de la 197 (El Charco y Playa Honda, 30-11-2026 hasta las 15:32): en fachadasCasaV198.js.
 * (Version 205) Lo capturado despues de la 198 (Playa Honda y Altavista, 30-11-2026 15:32 a 01-12-2026 11:44): en fachadasCasaV205.js.
 * (Version 206) Lo capturado despues de la 205 en altavista (01-12-2026 de 11:44 a 14:40): en fachadasCasaV206.js.
 * (Version 207) Un tramo generico de Avenida Temisa visto en la cola de altavista (hojas, sin PNG): en fachadasCasaV207.js.
 * (Version 208) El centro de Arrecife (capturas de centro, 02/12/2026): 414 tramos, en fachadasCasaV208.js.
 * (Version 210) Los rótulos que se leen enteros en esas fotos del centro: en rotulosV208.js, al final de ROTULOS.
 * (Version 214) Lo que seguía genérico en todo Arrecife, con las fotos punto a punto de «lo que falta» (04/12/2026): en
 * fachadasCasaV214.js (ver tools/fachadas_faltan.md).
 */

const B = '#f1eee7';

const ACERAS = [
  // ===== ALTAVISTA (carpeta altavista) =====
  // de Almería, acera sur, pasos 8-9
  { a: [-29.7, -1200.5], b: [-52.7, -1190.4], fondo: 9, casas: [
    [12.7, 4.0, '#f1eee7'], [12.4, 4.0, '#f1eee7']] },
  // Chimia, acera este, pasos 2-5
  { a: [-11.7, -1396.6], b: [-3.7, -1439.5], fondo: 9, casas: [
    [7.3, 6.6, '#efe6c8'], [7.3, 6.6, '#efe6c8'], [8.1, 4.0, '#f1eee7'], [10.1, 4.0, '#a9abad'], [10.8, 6.6, '#f1eee7']] },
  // Chimia, acera este, paso 1
  { a: [-11.7, -1396.6], b: [-9.6, -1408.1], fondo: 9, casas: [
    [11.7, 6.6, '#f1eee7']] },
  // de Granada, acera este, paso 3
  { a: [86.9, -1312.2], b: [88.8, -1322.4], fondo: 9, casas: [
    [10.4, 6.6, '#f1eee7', { tienda: true }]] },
  // de la Peña del Espino, acera este, pasos 2-4
  { a: [275.3, -1779.8], b: [280.6, -1809.3], fondo: 9, casas: [
    [13.5, 4.0, '#f1eee7'], [12, 4.0, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // de la Peña del Espino, acera este, pasos 7-10
  { a: [284.5, -1830.0], b: [292.6, -1874.9], fondo: 9, casas: [
    [7, 6.6, '#f1eee7'], [11.1, 6.6, '#f1eee7'], [13.3, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7']] },
  // de la Peña del Espino, acera este, paso 1
  { a: [272.5, -1763.6], b: [275.5, -1780.4], fondo: 9, casas: [
    [8.5, 6.6, '#f1eee7'], [8.5, 6.6, '#f1eee7']] },
  // Mosta, acera sur, pasos 1-2
  { a: [207.0, -1752.8], b: [174.6, -1759.3], fondo: 9, casas: [
    [11.1, 6.6, '#f1eee7'], [11.1, 6.6, '#f1eee7'], [10.9, 6.6, '#f1eee7']] },
  // Mosta, acera norte, pasos 14-16
  { a: [49.1, -1802.1], b: [10.7, -1808.8], fondo: 9, casas: [
    [10.3, 6.6, '#f1eee7'], [13.1, 4.0, '#f1eee7'], [7.8, 6.6, '#f1eee7'], [7.8, 6.6, '#f1eee7']] },
  // Mosta, acera sur, paso 17
  { a: [19.2, -1796.1], b: [9.5, -1797.8], fondo: 9, casas: [
    [9.9, 6.6, '#f1eee7']] },
  // Mosta, acera norte, paso 23
  { a: [272.5, -1763.5], b: [282.8, -1761.9], fondo: 9, casas: [
    [10.4, 0, B, { fondo: 16 }]] },
  // Mosta, acera norte, paso 33
  { a: [409.7, -1737.5], b: [416.0, -1738.4], fondo: 9, casas: [
    [6.4, 6.6, '#f1eee7']] },
  // Mosta, acera sur, pasos 15-16
  { a: [47.8, -1791.0], b: [9.5, -1797.7], fondo: 9, casas: [
    [8, 6.6, '#efe6c8'], [8, 6.6, '#efe6c8'], [8, 6.6, '#efe6c8'], [7.4, 4.0, '#ece8e0'], [7.4, 4.0, '#ece8e0']] },
  // Mosta, acera norte, paso 17
  { a: [21.2, -1807.3], b: [10.7, -1809.1], fondo: 9, casas: [
    [10.6, 6.6, '#f1eee7']] },
  // Mosta, acera sur, pasos 18-20
  { a: [188.9, -1755.2], b: [206.8, -1751.7], fondo: 9, casas: [
    [13.4, 6.6, '#f1eee7'], [12, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // Blasco Ibáñez, acera este, paso 25
  { a: [153.8, -1076.6], b: [156.0, -1071.4], fondo: 9, casas: [
    [5.6, 6.6, '#f1eee7']] },
  // Blasco Ibáñez, acera este, pasos 34-37
  { a: [188.8, -996.0], b: [201.8, -966.8], fondo: 9, casas: [
    [9.4, 4.0, '#9d9890'], [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // Blasco Ibáñez, acera este, pasos 38-43
  { a: [216.1, -940.9], b: [230.8, -910.1], fondo: 9, casas: [
    [2.2, 9.4, '#f1eee7'], [2.2, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#ece8e0', { tienda: true }], [10, 6.6, '#f0dd96'], [10, 4.0, '#b9b2a4', { tienda: true }], [6.5, 4.0, '#efe6c8', { tienda: true }]] },
  // Blasco Ibáñez, acera este, pasos 45-49
  { a: [240.6, -884.2], b: [250.0, -863.4], fondo: 9, casas: [
    [6.1, 4.0, '#f1eee7'], [9.9, 4.0, '#efe6c8'], [10, 4.0, '#efe6c8'], [10, 6.6, '#f1eee7'], [4.5, 0, B, { fondo: 16 }]] },
  // Blasco Ibáñez, acera oeste, paso 5
  { a: [48.1, -1274.8], b: [55.3, -1257.4], fondo: 9, casas: [
    [9.4, 6.6, '#f1eee7'], [9.4, 6.6, '#f1eee7']] },
  // Blasco Ibáñez, acera oeste, paso 26
  { a: [147.4, -1064.3], b: [155.0, -1048.7], fondo: 9, casas: [
    [8.7, 6.6, '#ece8e0', { tienda: true }], [8.7, 6.6, '#ece8e0', { tienda: true }]] },
  // Blasco Ibáñez, acera oeste, paso 31
  { a: [169.4, -1017.0], b: [171.7, -1011.9], fondo: 9, casas: [
    [5.7, 6.6, '#e6d3b8']] },
  // Blasco Ibáñez, acera oeste, pasos 32-35
  { a: [172.4, -1012.2], b: [186.3, -979.3], fondo: 9, casas: [
    [10.8, 6.6, '#e6d3b8'], [10, 6.6, '#f1eee7'], [10, 6.6, '#efe6c8'], [5.1, 6.6, '#efe6c8']] },
  // Blasco Ibáñez, acera oeste, pasos 37-39
  { a: [191.2, -969.3], b: [206.5, -936.5], fondo: 9, casas: [
    [14, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [12.1, 4.0, '#f1eee7']] },
  // Blasco Ibáñez, acera oeste, pasos 41-44
  { a: [210.2, -925.4], b: [226.4, -891.7], fondo: 9, casas: [
    [6.2, 4.0, '#efe6c8'], [10, 4.0, '#efe6c8'], [10, 4.0, '#f1eee7'], [11.2, 4.0, '#f1eee7']] },
  // Blasco Ibáñez, acera oeste, paso 45
  { a: [231.6, -883.2], b: [236.7, -871.3], fondo: 9, casas: [
    [13, 4.0, '#f1eee7']] },
  // Blasco Ibáñez, acera oeste, pasos 47-49
  { a: [241.0, -862.2], b: [250.1, -842.5], fondo: 9, casas: [
    [5.9, 4.0, '#f1eee7', { tienda: true }], [9.9, 4.0, '#f1eee7'], [5.8, 6.6, '#f1eee7']] },
  // Blasco Ibáñez, acera oeste, paso 51
  { a: [253.5, -833.1], b: [262.2, -815.4], fondo: 9, casas: [
    [9.9, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7']] },
  // ===== ARGANA ALTA (carpeta argana_alta) =====
  // de Luján Pérez, acera norte, pasos 1-6
  { a: [-2269.4, -1905.9], b: [-2239.3, -1915.8], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 0, B, { fondo: 16 }], [10, 0, B, { fondo: 16 }], [11, 0, B, { fondo: 16 }]] },
  // de Luján Pérez, acera norte, pasos 9-15
  { a: [-2218.7, -1921.9], b: [-2153.5, -1943.2], fondo: 9, casas: [
    [7.6, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#e9c3a4'], [11, 6.6, '#e9c3a4']] },
  // de Luján Pérez, acera norte, pasos 21-24
  { a: [-2103.6, -1959.0], b: [-2073.0, -1969.1], fondo: 9, casas: [
    [6.7, 4.0, '#e4cfc9'], [10, 4.0, '#e4cfc9'], [10, 4.0, '#f1eee7'], [5.6, 4.0, '#f1eee7']] },
  // de Luján Pérez, acera norte, paso 27
  { a: [-2052.6, -1976.5], b: [-2040.0, -1980.9], fondo: 9, casas: [
    [13.4, 4.0, '#f1eee7']] },
  // de Luján Pérez, acera sur, paso 29
  { a: [-2008.9, -1976.0], b: [-2020.9, -1970.3], fondo: 9, casas: [
    [13.3, 6.6, '#f1eee7', { tienda: true }]] },
  // de Luján Pérez, acera norte, pasos 30-34
  { a: [-2029.4, -1985.6], b: [-1972.7, -2004.9], fondo: 9, casas: [
    [8.9, 6.6, '#f1eee7', { tienda: true }], [8.9, 6.6, '#f1eee7', { tienda: true }], [10, 6.6, '#f1eee7'], [10, 6.6, '#e6d3b8'], [10, 6.6, '#f1eee7'], [12.2, 4.0, '#f1eee7']] },
  // de Luján Pérez, acera norte, pasos 36-45
  { a: [-1949.0, -2013.1], b: [-1910.3, -2026.5], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7', { tienda: true }], [10, 0, B, { fondo: 16 }], [10, 6.6, '#f0dd96'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#efe6c8'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // de Luján Pérez, acera norte, pasos 47-50
  { a: [-1858.9, -2045.2], b: [-1824.3, -2057.1], fondo: 9, casas: [
    [7.1, 4.0, '#9d9890'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7']] },
  // de Luján Pérez, acera norte, pasos 52-56
  { a: [-1813.6, -2059.9], b: [-1767.3, -2075.9], fondo: 9, casas: [
    [9.6, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [9.5, 4.0, '#9d9890']] },
  // de Luján Pérez, acera norte, pasos 61-78
  { a: [-1731.1, -2088.9], b: [-1560.8, -2149.3], fondo: 9, casas: [
    [12, 6.6, '#e6d3b8'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#efe6c8'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#e2c079'], [10, 4.0, '#f1eee7', { tienda: true }], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7', { tienda: true }], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#e9b99c', { tienda: true }], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [8.7, 6.6, '#f1eee7']] },
  // de Luján Pérez, acera sur, pasos 14-17
  { a: [-2152.6, -1933.7], b: [-2146.9, -1935.6], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [5, 6.6, '#f0dd96'], [5, 0, B, { fondo: 16 }], [2.2, 0, B, { fondo: 16 }], [2.2, 6.6, '#f0dd96']] },
  // de Luján Pérez, acera sur, pasos 35-59
  { a: [-1933.0, -2007.6], b: [-1741.4, -2073.8], fondo: 9, casas: [
    [4.5, 6.6, '#e6d3b8'], [10, 6.6, '#e6d3b8'], [10, 4.0, '#e6d3b8'], [10, 0, B, { fondo: 16 }], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#e6d3b8'], [10, 6.6, '#e6d3b8'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#d9b996'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8', { tienda: true }], [4.5, 6.6, '#efe6c8', { tienda: true }]] },
  // Malagueña, acera norte, paso 29
  { a: [-1778.1, -1757.2], b: [-1770.0, -1761.1], fondo: 9, casas: [
    [9, 6.6, '#efe6c8']] },
  // Malagueña, acera norte, paso 32
  { a: [-1744.9, -1776.6], b: [-1733.0, -1782.6], fondo: 9, casas: [
    [13.3, 4.0, '#f1eee7']] },
  // Malagueña, acera norte, pasos 36-46
  { a: [-1692.5, -1790.4], b: [-1607.2, -1833.2], fondo: 9, casas: [
    [4.5, 0, B, { fondo: 16 }], [10, 6.6, '#f1eee7'], [10, 4.0, '#5f8f5a'], [10, 6.6, '#f1eee7', { tienda: true }], [10, 4.0, '#dd7d70'], [10, 6.6, '#d9b996'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [6.1, 6.6, '#f1eee7']] },
  // Malagueña, acera norte, paso 49
  { a: [-1585.6, -1854.0], b: [-1580.1, -1856.8], fondo: 9, casas: [
    [6.2, 6.6, '#f1eee7']] },
  // Malagueña, acera sur, paso 29
  { a: [-1766.6, -1732.8], b: [-1758.3, -1736.7], fondo: 9, casas: [
    [9.2, 6.6, '#e2c079']] },
  // de los Aires de Lima, acera norte, pasos 10-24
  { a: [-1860.3, -1603.1], b: [-1724.8, -1666.8], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7', { tienda: true }], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#e6d3b8'], [10, 6.6, '#f0dd96'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [12.6, 4.0, '#f1eee7']] },
  // de los Aires de Lima, acera norte, paso 28
  { a: [-1703.6, -1690.8], b: [-1688.5, -1698.2], fondo: 9, casas: [
    [8.4, 6.6, '#f1eee7', { tienda: true }], [8.4, 6.6, '#f1eee7', { tienda: true }]] },
  // de los Aires de Lima, acera norte, pasos 30-42
  { a: [-1668.7, -1696.8], b: [-1586.5, -1737.2], fondo: 9, casas: [
    [4.5, 0, B, { fondo: 16 }], [10, 0, B, { fondo: 16 }], [10, 4.0, '#f1eee7'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#efe6c8'], [10, 4.0, '#efe6c8'], [5, 0, B, { fondo: 16 }], [5, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // de los Aires de Lima, acera norte, paso 59
  { a: [-1430.5, -1824.4], b: [-1417.4, -1831.0], fondo: 9, casas: [
    [7.3, 6.6, '#e9c3a4'], [7.3, 6.6, '#e9c3a4']] },
  // de los Aires de Lima, acera sur, pasos 27-39
  { a: [-1658.3, -1690.1], b: [-1637.8, -1700.2], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 0, B, { fondo: 16 }], [10, 4.0, '#efe6c8'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 0, B, { fondo: 16 }], [10, 0, B, { fondo: 16 }], [10, 0, B, { fondo: 16 }], [4.5, 4.0, '#efe6c8']] },
  // del León Felipe, acera este, pasos 27-28
  { a: [-2363.6, -1975.6], b: [-2355.5, -1964.1], fondo: 9, casas: [
    [5.7, 6.6, '#e6d3b8'], [8.4, 6.6, '#e6d3b8']] },
  // del León Felipe, acera este, pasos 35-37
  { a: [-2315.0, -1906.1], b: [-2307.2, -1895.1], fondo: 9, casas: [
    [4.5, 4.0, '#efe6c8'], [10, 6.6, '#efe6c8'], [4.5, 6.6, '#efe6c8']] },
  // del León Felipe, acera este, pasos 47-49
  { a: [-2245.4, -1807.6], b: [-2241.6, -1802.1], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7', { tienda: true }], [10, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // Polca, acera oeste, pasos 11-13
  { a: [-1841.5, -1539.5], b: [-1856.3, -1569.1], fondo: 9, casas: [
    [12.4, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10.7, 6.6, '#f1eee7']] },
  // Polca, acera oeste, pasos 14-15
  { a: [-1856.3, -1569.3], b: [-1862.7, -1582.1], fondo: 9, casas: [
    [9.1, 6.6, '#f1eee7'], [5.2, 6.6, '#f1eee7']] },
  // Polca, acera oeste, paso 30
  { a: [-1944.2, -1730.8], b: [-1947.0, -1736.6], fondo: 9, casas: [
    [6.4, 6.6, '#e9c3a4', { tienda: true }]] },
  // Polca, acera este, pasos 10-12
  { a: [-1829.0, -1542.4], b: [-1840.1, -1564.6], fondo: 9, casas: [
    [5.4, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [9.5, 6.6, '#f1eee7']] },
  // Polca, acera este, pasos 17-19
  { a: [-1860.7, -1602.9], b: [-1872.0, -1627.8], fondo: 9, casas: [
    [6.9, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10.4, 6.6, '#efe6c8']] },
  // Polca, acera este, pasos 30-32
  { a: [-1924.3, -1737.5], b: [-1936.2, -1761.7], fondo: 9, casas: [
    [8.2, 6.6, '#e9c3a4', { tienda: true }], [10, 6.6, '#e9c3a4', { tienda: true }], [8.8, 6.6, '#e9c3a4', { tienda: true }]] },
  // Tajaraste, acera sur, paso 38
  { a: [-2012.1, -1826.1], b: [-2027.0, -1821.7], fondo: 9, casas: [
    [7.8, 6.6, '#efe6c8'], [7.8, 6.6, '#efe6c8']] },
  // Tajaraste, acera norte, pasos 66-70
  { a: [-1826.0, -1928.5], b: [-1777.7, -1949.0], fondo: 9, casas: [
    [13.6, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [8.9, 6.6, '#efe6c8']] },
  // Tajaraste, acera norte, pasos 12-16
  { a: [-1777.7, -1949.1], b: [-1825.8, -1928.0], fondo: 9, casas: [
    [10.1, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [12.4, 6.6, '#f1eee7']] },
  // Tajaraste, acera sur, pasos 41-43
  { a: [-2045.7, -1822.8], b: [-2026.1, -1822.0], fondo: 9, casas: [
    [7.8, 6.6, '#e9c3a4', { tienda: true }], [10.5, 6.6, '#e9c3a4'], [4.5, 6.6, '#e9c3a4']] },
  // de Felo Monzón, acera norte, paso 1
  { a: [-1981.0, -1752.4], b: [-1959.4, -1761.8], fondo: 9, casas: [
    [7.8, 6.6, '#e9c3a4', { tienda: true }], [7.8, 6.6, '#e9c3a4', { tienda: true }], [7.8, 6.6, '#e9c3a4', { tienda: true }]] },
  // de Felo Monzón, acera norte, paso 5
  { a: [-1935.8, -1781.2], b: [-1929.1, -1784.5], fondo: 9, casas: [
    [7.5, 6.6, '#e9c3a4', { tienda: true }]] },
  // de Felo Monzón, acera norte, pasos 21-40
  { a: [-1732.2, -1870.7], b: [-1613.3, -1929.8], fondo: 9, casas: [
    [4.5, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [8.6, 6.6, '#efe6c8']] },
  // de Felo Monzón, acera sur, paso 1
  { a: [-1977.3, -1742.5], b: [-1954.6, -1752.4], fondo: 9, casas: [
    [8.3, 6.6, '#e9c3a4', { tienda: true }], [8.3, 6.6, '#e9c3a4', { tienda: true }], [8.3, 6.6, '#e9c3a4', { tienda: true }]] },
  // de Felo Monzón, acera sur, pasos 4-12
  { a: [-1936.0, -1761.8], b: [-1856.4, -1800.3], fondo: 9, casas: [
    [5.1, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [13.3, 6.6, '#e9c3a4']] },
  // de Felo Monzón, acera sur, pasos 14-19
  { a: [-1849.7, -1803.0], b: [-1792.7, -1830.5], fondo: 9, casas: [
    [9.5, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [13.8, 6.6, '#f1eee7']] },
  // de Felo Monzón, acera sur, pasos 32-40
  { a: [-1683.7, -1883.4], b: [-1605.2, -1921.9], fondo: 9, casas: [
    [5.1, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [12.3, 6.6, '#f0dd96']] },
  // Mazurca, acera este, paso 4
  { a: [-1803.3, -1875.9], b: [-1799.3, -1867.8], fondo: 9, casas: [
    [8.9, 6.6, '#e6d3b8']] },
  // Mazurca, acera este, paso 6
  { a: [-1792.9, -1855.7], b: [-1787.6, -1845.6], fondo: 9, casas: [
    [11.4, 6.6, '#e6d3b8']] },
  // Mazurca, acera este, paso 11
  { a: [-1773.1, -1814.7], b: [-1767.7, -1803.5], fondo: 9, casas: [
    [12.4, 6.6, '#f0dd96']] },
  // Mazurca, acera este, pasos 26-30
  { a: [-1698.7, -1659.5], b: [-1680.1, -1624.9], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7']] },
  // Mazurca, acera oeste, pasos 8-9
  { a: [-1792.6, -1830.5], b: [-1787.1, -1818.9], fondo: 9, casas: [
    [6, 6.6, '#efe6c8'], [6.9, 6.6, '#efe6c8']] },
  // Mazurca, acera oeste, paso 32
  { a: [-1687.7, -1607.9], b: [-1683.0, -1598.8], fondo: 9, casas: [
    [10.3, 6.6, '#f1eee7']] },
  // Mazurca, acera oeste, pasos 35-36
  { a: [-1675.4, -1584.4], b: [-1663.6, -1561.5], fondo: 9, casas: [
    [13.1, 4.0, '#f1eee7', { tienda: true }], [12.6, 4.0, '#f1eee7', { tienda: true }]] },
  // de Santiago Amón, acera sur, pasos 4-17
  { a: [-1734.4, -1998.8], b: [-1838.3, -1952.9], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [11.1, 6.6, '#f1eee7']] },
  // de Santiago Amón, acera norte, pasos 3-17
  { a: [-1701.1, -2022.6], b: [-1805.3, -1976.6], fondo: 9, casas: [
    [12.5, 6.6, '#f0dd96'], [5, 6.6, '#f0dd96'], [5, 6.6, '#f1eee7'], [5, 6.6, '#f1eee7'], [5, 6.6, '#f0dd96'], [5, 6.6, '#efe6c8'], [5, 6.6, '#f0dd96'], [9.9, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [10, 6.6, '#f0dd96'], [5, 6.6, '#f1eee7'], [5, 6.6, '#f0dd96'], [5, 6.6, '#f0dd96'], [5, 6.6, '#f1eee7'], [5, 6.6, '#f0dd96'], [5, 6.6, '#f1eee7'], [2.2, 6.6, '#f0dd96'], [2.2, 6.6, '#f1eee7']] },
  // de Agustina Ayala, acera norte, pasos 7-14
  { a: [-1786.8, -2007.6], b: [-1714.8, -2039.9], fondo: 9, casas: [
    [4.5, 6.6, '#e2c079'], [6.2, 6.6, '#f0dd96'], [6.2, 6.6, '#f1eee7'], [8.2, 6.6, '#f0dd96'], [8.2, 6.6, '#f0dd96'], [8.2, 6.6, '#f0dd96'], [13.1, 6.6, '#f1eee7'], [13.1, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96'], [9.3, 6.6, '#f0dd96'], [9.3, 6.6, '#f1eee7'], [7.9, 6.6, '#f0dd96'], [7.9, 6.6, '#f0dd96'], [7.9, 6.6, '#f0dd96'], [9.7, 6.6, '#f1eee7'], [9.7, 6.6, '#f1eee7']] },
  // de Agustina Ayala, acera sur, pasos 7-14
  { a: [-1849.6, -1970.1], b: [-1780.4, -2001.2], fondo: 9, casas: [
    [7.9, 6.6, '#f0dd96'], [12.3, 6.6, '#f0dd96'], [8.2, 6.6, '#f0dd96'], [8.2, 6.6, '#f0dd96'], [8.2, 6.6, '#f0dd96'], [8.7, 6.6, '#f0dd96'], [8.7, 6.6, '#f0dd96'], [8.7, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96'], [9.3, 6.6, '#f0dd96'], [9.3, 6.6, '#f0dd96'], [7.9, 6.6, '#f0dd96'], [7.9, 6.6, '#f0dd96'], [7.9, 6.6, '#f0dd96'], [4.5, 6.6, '#f1eee7']] },
  // Zaranda, acera norte, pasos 7-11
  { a: [-2122.1, -1916.4], b: [-2157.9, -1904.4], fondo: 9, casas: [
    [6.5, 4.0, '#ece8e0'], [10, 4.0, '#9d9890'], [10, 4.0, '#9d9890'], [10, 4.0, '#f1eee7'], [4.5, 0, B, { fondo: 16 }]] },
  // De Claudio Toledo Cabrera, acera norte, pasos 1-11
  { a: [-1680.3, -1624.9], b: [-1572.7, -1682.3], fondo: 9, casas: [
    [9.2, 6.6, '#f1eee7'], [9.2, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [13.6, 4.0, '#f1eee7']] },
  // De Claudio Toledo Cabrera, acera norte, pasos 12-19
  { a: [-1572.7, -1682.3], b: [-1508.2, -1717.2], fondo: 9, casas: [
    [6.4, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 0, B, { fondo: 16 }], [10, 6.6, '#f1eee7'], [10, 0, B, { fondo: 16 }], [5, 0, B, { fondo: 16 }], [5, 6.6, '#f1eee7'], [7, 6.6, '#f1eee7']] },
  // De Claudio Toledo Cabrera, acera sur, paso 8
  { a: [-1605.7, -1650.1], b: [-1600.6, -1652.8], fondo: 9, casas: [
    [5.8, 6.6, '#e2c079']] },
  // De Claudio Toledo Cabrera, acera sur, paso 10
  { a: [-1587.8, -1659.9], b: [-1582.5, -1662.7], fondo: 9, casas: [
    [6, 6.6, '#e2c079']] },
  // De Claudio Toledo Cabrera, acera sur, paso 12
  { a: [-1569.8, -1669.7], b: [-1564.3, -1672.7], fondo: 9, casas: [
    [6.3, 6.6, '#e2c079']] },
  // De Claudio Toledo Cabrera, acera sur, paso 18
  { a: [-1510.5, -1693.2], b: [-1505.1, -1696.1], fondo: 9, casas: [
    [6.1, 6.6, '#e2c079']] },
  // De Claudio Toledo Cabrera, acera sur, paso 20
  { a: [-1492.1, -1702.8], b: [-1487.0, -1705.6], fondo: 9, casas: [
    [5.8, 6.6, '#e2c079']] },
  // de Miguel Hernández, acera sur, paso 3
  { a: [-2070.8, -1881.2], b: [-2081.6, -1877.4], fondo: 9, casas: [
    [11.5, 6.6, '#f1eee7']] },
  // Torriani, acera norte, paso 1
  { a: [-1538.4, -1509.0], b: [-1523.4, -1517.0], fondo: 9, casas: [
    [8.5, 6.6, '#f1eee7'], [8.5, 6.6, '#f1eee7']] },
  // Torriani, acera norte, pasos 3-4
  { a: [-1491.6, -1534.5], b: [-1471.7, -1545.2], fondo: 9, casas: [
    [7.9, 6.6, '#f1eee7'], [7.9, 6.6, '#f1eee7'], [6.8, 6.6, '#f1eee7']] },
  // Torriani, acera norte, paso 5
  { a: [-1465.0, -1548.7], b: [-1455.8, -1553.6], fondo: 9, casas: [
    [10.5, 6.6, '#f1eee7']] },
  // Torriani, acera norte, paso 7
  { a: [-1446.0, -1560.1], b: [-1429.5, -1569.2], fondo: 9, casas: [
    [9.4, 6.6, '#f1eee7'], [9.4, 6.6, '#f1eee7']] },
  // Torriani, acera norte, paso 12
  { a: [-1370.5, -1601.5], b: [-1362.2, -1606.1], fondo: 9, casas: [
    [9.4, 6.6, '#f1eee7']] },
  // de Alonso Quesada, acera este, pasos 1-2
  { a: [-1972.4, -2037.3], b: [-1963.8, -2008.6], fondo: 9, casas: [
    [9.9, 4.0, '#f1eee7', { tienda: true }], [9.9, 4.0, '#f1eee7', { tienda: true }], [10.1, 4.0, '#f1eee7']] },
  // de Alonso Quesada, acera oeste, paso 3
  { a: [-1966.1, -1989.2], b: [-1970.9, -1995.4], fondo: 9, casas: [
    [7.8, 4.0, '#dd7d70']] },
  // de Alonso Quesada, acera oeste, pasos 1-2
  { a: [-1978.9, -2025.0], b: [-1972.8, -2004.7], fondo: 9, casas: [
    [10, 4.0, '#f1eee7'], [11.2, 4.0, '#f1eee7']] },
  // de Gabriel Celaya, acera este, paso 1
  { a: [-2258.8, -2081.8], b: [-2254.8, -2063.5], fondo: 9, casas: [
    [9.4, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96']] },
  // de Gabriel Celaya, acera oeste, paso 1
  { a: [-2269.7, -2082.0], b: [-2265.2, -2061.2], fondo: 9, casas: [
    [10.6, 6.6, '#f0dd96'], [10.6, 6.6, '#f0dd96']] },
  // de Palacio Valdés, acera oeste, pasos 2-3
  { a: [-1818.5, -1428.8], b: [-1830.2, -1442.1], fondo: 9, casas: [
    [9, 6.6, '#efe6c8'], [8.7, 4.0, '#f1eee7']] },
  // de Palacio Valdés, acera oeste, pasos 4-5
  { a: [-1831.3, -1443.7], b: [-1848.9, -1463.9], fondo: 9, casas: [
    [12.6, 6.6, '#f1eee7'], [7.1, 6.6, '#efe6c8'], [7.1, 6.6, '#efe6c8']] },
  // de Palacio Valdés, acera sur, pasos 6-8
  { a: [-1860.7, -1478.9], b: [-1885.1, -1497.0], fondo: 9, casas: [
    [9.2, 6.6, '#efe6c8'], [7.3, 4.0, '#9d9890'], [7.3, 4.0, '#9d9890'], [6.6, 4.0, '#f1eee7']] },
  // el Fausto, acera oeste, pasos 1-2
  { a: [-2080.9, -1358.6], b: [-2063.1, -1397.5], fondo: 9, casas: [
    [8.2, 6.6, '#f1eee7'], [8.2, 6.6, '#f1eee7'], [8.2, 6.6, '#f1eee7'], [9.1, 6.6, '#f1eee7'], [9.1, 6.6, '#f1eee7']] },
  // el Fausto, acera este, paso 3
  { a: [-2046.7, -1406.1], b: [-2051.7, -1395.2], fondo: 9, casas: [
    [12, 6.6, '#f1eee7']] },
  // el Fausto, acera oeste, pasos 4-6
  { a: [-2050.9, -1424.8], b: [-2032.3, -1465.3], fondo: 9, casas: [
    [11.1, 6.6, '#f1eee7'], [12.4, 6.6, '#f1eee7'], [10.5, 6.6, '#f1eee7'], [10.5, 6.6, '#f1eee7']] },
  // el Fausto, acera este, pasos 1-2
  { a: [-2065.2, -1366.8], b: [-2053.2, -1393.0], fondo: 9, casas: [
    [10.7, 6.6, '#f1eee7'], [9.1, 6.6, '#f1eee7'], [9.1, 6.6, '#f1eee7']] },
  // el Fausto, acera oeste, paso 3
  { a: [-2057.1, -1410.9], b: [-2062.1, -1400.0], fondo: 9, casas: [
    [12, 6.6, '#f1eee7']] },
  // el Fausto, acera este, pasos 4-6
  { a: [-2040.1, -1419.9], b: [-2022.8, -1457.7], fondo: 9, casas: [
    [11.1, 6.6, '#f1eee7'], [12.4, 6.6, '#f1eee7'], [9, 6.6, '#f1eee7'], [9, 6.6, '#f1eee7']] },
  // Sirinoque, acera oeste, paso 5
  { a: [-1592.2, -1799.5], b: [-1598.9, -1813.6], fondo: 9, casas: [
    [7.8, 4.0, '#e2c079'], [7.8, 4.0, '#e2c079']] },
  // de la Gloria Fuertes, acera este, paso 4
  { a: [-2107.7, -1971.5], b: [-2103.6, -1959.5], fondo: 9, casas: [
    [12.7, 6.6, '#e4cfc9']] },
  // de la Gloria Fuertes, acera este, pasos 2-3
  { a: [-2118.5, -2004.3], b: [-2107.0, -1970.4], fondo: 9, casas: [
    [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [9, 4.0, '#f1eee7'], [9, 4.0, '#f1eee7']] },
  // Seguidilla, acera sur, pasos 1-3
  { a: [-1464.3, -1940.7], b: [-1511.9, -1917.1], fondo: 9, casas: [
    [8.2, 6.6, '#e9c3a4'], [8.2, 6.6, '#e9c3a4'], [8.2, 6.6, '#e9c3a4'], [9.5, 6.6, '#a9abad'], [9.5, 6.6, '#a9abad'], [9.5, 6.6, '#a9abad']] },
  // Seguidilla, acera sur, paso 8
  { a: [-1548.0, -1899.6], b: [-1554.5, -1896.4], fondo: 9, casas: [
    [7.3, 4.0, '#e2c079']] },
  // Seguidilla, acera norte, pasos 13-14
  { a: [-1615.1, -1876.9], b: [-1643.1, -1863.1], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7']] },
  // Seguidilla, acera norte, pasos 18-20
  { a: [-1675.3, -1848.1], b: [-1714.0, -1829.2], fondo: 9, casas: [
    [10, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [11.1, 6.6, '#e9c3a4'], [12, 6.6, '#e9c3a4']] },
  // Seguidilla, acera norte, pasos 10-12
  { a: [-1583.3, -1892.1], b: [-1617.4, -1875.1], fondo: 9, casas: [
    [7.2, 6.6, '#f0dd96'], [7.3, 6.6, '#f0dd96'], [7.3, 6.6, '#f0dd96'], [8.1, 6.6, '#f0dd96'], [8.1, 6.6, '#f0dd96']] },
  // Seguidilla, acera norte, pasos 15-16
  { a: [-1637.7, -1866.0], b: [-1670.9, -1849.7], fondo: 9, casas: [
    [9.6, 6.6, '#f0dd96'], [9.6, 6.6, '#f0dd96'], [8.9, 6.6, '#f0dd96'], [8.9, 6.6, '#f0dd96']] },
  // Seguidilla, acera norte, paso 17
  { a: [-1675.3, -1848.0], b: [-1682.8, -1844.3], fondo: 9, casas: [
    [8.4, 6.6, '#f0dd96']] },
  // de Camilo José Cela, acera norte, paso 5
  { a: [-2298.0, -1942.6], b: [-2310.7, -1939.9], fondo: 9, casas: [
    [13, 6.6, '#f1eee7', { tienda: true }]] },
  // Folias, acera sur, pasos 4-11
  { a: [-1697.6, -1928.5], b: [-1790.4, -1881.9], fondo: 9, casas: [
    [4.5, 6.6, '#efe6c8'], [12.8, 6.6, '#efe6c8'], [12.7, 6.6, '#efe6c8'], [9.1, 6.6, '#efe6c8'], [9.1, 6.6, '#efe6c8'], [10.4, 6.6, '#efe6c8'], [10.4, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [9.3, 6.6, '#efe6c8'], [9.3, 6.6, '#efe6c8']] },
  // Folias, acera sur, pasos 13-21
  { a: [-1820.9, -1867.4], b: [-1939.4, -1811.7], fondo: 9, casas: [
    [7.9, 6.6, '#d9b996'], [13.3, 6.6, '#d9b996'], [8.3, 6.6, '#d9b996'], [8.3, 6.6, '#d9b996'], [8.5, 6.6, '#d9b996'], [8.5, 6.6, '#d9b996'], [8.8, 6.6, '#d9b996'], [8.8, 6.6, '#d9b996'], [10.1, 6.6, '#d9b996'], [10.1, 6.6, '#d9b996'], [10, 6.6, '#d9b996'], [10, 6.6, '#d9b996'], [9.3, 6.6, '#d9b996'], [9.3, 6.6, '#d9b996']] },
  // de María Morales Topham, acera norte, pasos 2-4
  { a: [-1599.8, -1911.0], b: [-1620.5, -1900.5], fondo: 9, casas: [
    [5.3, 6.6, '#f0dd96'], [9.1, 6.6, '#f0dd96'], [8.8, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera sur, pasos 5-6
  { a: [-1616.1, -1890.6], b: [-1632.9, -1882.1], fondo: 9, casas: [
    [9.4, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera norte, pasos 7-8
  { a: [-1642.0, -1890.1], b: [-1654.1, -1884.0], fondo: 9, casas: [
    [6.8, 6.6, '#f0dd96'], [6.8, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera sur, pasos 9-10
  { a: [-1652.5, -1873.2], b: [-1676.5, -1861.1], fondo: 9, casas: [
    [7.3, 6.6, '#f0dd96'], [7.3, 6.6, '#f0dd96'], [12.2, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera sur, pasos 11-16
  { a: [-1680.7, -1859.2], b: [-1773.2, -1814.9], fondo: 9, casas: [
    [8.1, 6.6, '#f0dd96'], [7.5, 6.6, '#f0dd96'], [7.5, 6.6, '#f0dd96'], [8.9, 6.6, '#f0dd96'], [8.9, 6.6, '#f0dd96'], [8.5, 6.6, '#f0dd96'], [8.5, 6.6, '#f0dd96'], [10.2, 6.6, '#f0dd96'], [10.2, 6.6, '#f0dd96'], [8.1, 6.6, '#f0dd96'], [8.1, 6.6, '#f0dd96'], [8.1, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera sur, pasos 2-4
  { a: [-1589.0, -1903.9], b: [-1615.4, -1890.5], fondo: 9, casas: [
    [11.7, 6.6, '#f0dd96'], [9.1, 6.6, '#f0dd96'], [8.8, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera norte, pasos 5-6
  { a: [-1621.1, -1900.5], b: [-1637.9, -1892.0], fondo: 9, casas: [
    [9.4, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera sur, pasos 7-8
  { a: [-1637.0, -1880.4], b: [-1649.1, -1874.3], fondo: 9, casas: [
    [6.8, 6.6, '#f0dd96'], [6.8, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera norte, pasos 9-10
  { a: [-1657.3, -1882.7], b: [-1678.2, -1872.1], fondo: 9, casas: [
    [7.3, 6.6, '#f0dd96'], [7.3, 6.6, '#f0dd96'], [8.8, 6.6, '#f0dd96']] },
  // de María Morales Topham, acera sur, paso 17
  { a: [-1773.1, -1814.7], b: [-1763.7, -1819.3], fondo: 9, casas: [
    [10.5, 6.6, '#f0dd96']] },
  // de Agustín Millares Sall, acera oeste, paso 1
  { a: [-2153.6, -1943.6], b: [-2160.5, -1964.0], fondo: 9, casas: [
    [10.8, 6.6, '#e9c3a4'], [10.8, 6.6, '#e9c3a4']] },
  // de Agustín Millares Sall, acera este, paso 2
  { a: [-2155.0, -1978.4], b: [-2151.2, -1967.0], fondo: 9, casas: [
    [12, 6.6, '#e9c3a4']] },
  // de Agustín Millares Sall, acera oeste, pasos 3-4
  { a: [-2158.5, -1958.4], b: [-2170.1, -1992.8], fondo: 9, casas: [
    [10.9, 6.6, '#e9c3a4'], [10.9, 6.6, '#e9c3a4'], [7.2, 6.6, '#e9c3a4'], [7.2, 6.6, '#e9c3a4']] },
  // de Agustín Millares Sall, acera este, paso 1
  { a: [-2147.2, -1954.8], b: [-2151.4, -1967.1], fondo: 9, casas: [
    [12.9, 6.6, '#e9c3a4']] },
  // de Agustín Millares Sall, acera oeste, paso 2
  { a: [-2164.2, -1975.3], b: [-2160.4, -1963.9], fondo: 9, casas: [
    [12, 6.6, '#e9c3a4']] },
  // de Agustín Millares Sall, acera este, pasos 3-4
  { a: [-2147.1, -1954.9], b: [-2162.1, -1999.4], fondo: 9, casas: [
    [9.6, 6.6, '#e9c3a4'], [9.6, 6.6, '#e9c3a4'], [9.6, 6.6, '#e9c3a4'], [9.1, 6.6, '#e9c3a4'], [9.1, 6.6, '#e9c3a4']] },
  // de Campoamor, acera oeste, pasos 21-22
  { a: [-2050.6, -1902.1], b: [-2046.9, -1922.3], fondo: 9, casas: [
    [10.2, 4.0, '#f1eee7', { tienda: true }], [10.3, 6.6, '#f1eee7']] },
  // de Campoamor, acera oeste, paso 26
  { a: [-2050.5, -1957.7], b: [-2049.2, -1964.3], fondo: 9, casas: [
    [6.7, 4.0, '#f1eee7']] },
  // de Campoamor, acera oeste, paso 29
  { a: [-2040.1, -1980.3], b: [-2041.6, -1988.8], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7']] },
  // de Campoamor, acera oeste, pasos 39-41
  { a: [-2057.6, -2085.1], b: [-2064.8, -2115.9], fondo: 9, casas: [
    [11.6, 4.0, '#f1eee7'], [10, 4.0, '#f0dd96'], [10, 6.6, '#f1eee7']] },
  // de Campoamor, acera este, pasos 30-32
  { a: [-2029.5, -1986.3], b: [-2035.1, -2017.8], fondo: 9, casas: [
    [7.1, 6.6, '#f1eee7'], [7.1, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7', { tienda: true }], [7.9, 6.6, '#f1eee7', { tienda: true }]] },
  // de Campoamor, acera este, pasos 34-36
  { a: [-2037.8, -2026.3], b: [-2043.2, -2060.4], fondo: 9, casas: [
    [13.2, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [11.2, 4.0, '#f1eee7', { tienda: true }]] },
  // de Campoamor, acera este, pasos 38-39
  { a: [-2043.6, -2072.9], b: [-2050.1, -2103.3], fondo: 9, casas: [
    [11.6, 0, B, { fondo: 16 }], [9.8, 4.0, '#f1eee7'], [9.8, 4.0, '#f1eee7']] },
  // de Campoamor, acera este, paso 41
  { a: [-2052.2, -2111.4], b: [-2054.0, -2119.4], fondo: 9, casas: [
    [8.2, 6.6, '#f1eee7']] },
  // ===== TITERROY (carpeta titerroy) =====
  // de Blas Cabrera Topham, acera oeste, pasos 1-2
  { a: [-759.2, -327.1], b: [-740.9, -291.2], fondo: 9, casas: [
    [9.4, 9.4, '#efe6c8', { tienda: true }], [9.4, 9.4, '#efe6c8', { tienda: true }], [10.7, 9.4, '#efe6c8', { tienda: true }], [10.7, 9.4, '#efe6c8', { tienda: true }]] },
  // la Fermina, acera este, paso 3
  { a: [-543.0, -1087.8], b: [-538.8, -1082.2], fondo: 9, casas: [
    [6.9, 6.6, '#e6d3b8']] },
  // la Fermina, acera este, paso 6
  { a: [-517.9, -1054.2], b: [-507.5, -1039.7], fondo: 9, casas: [
    [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7']] },
  // la Fermina, acera oeste, paso 1
  { a: [-574.6, -1112.2], b: [-562.1, -1095.1], fondo: 9, casas: [
    [10.6, 4.0, '#f1eee7'], [10.6, 4.0, '#f1eee7']] },
  // la Fermina, acera oeste, paso 3
  { a: [-557.2, -1088.6], b: [-548.2, -1076.7], fondo: 9, casas: [
    [7.5, 4.0, '#9d9890'], [7.5, 4.0, '#9d9890']] },
  // la Fermina, acera oeste, paso 6
  { a: [-525.0, -1045.2], b: [-516.2, -1032.9], fondo: 9, casas: [
    [7.5, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7']] },
  // del Doctor Severo Ochoa, acera sur, paso 2
  { a: [-692.6, -632.8], b: [-709.7, -618.6], fondo: 9, casas: [
    [11.1, 6.6, '#f1eee7'], [11.1, 6.6, '#f1eee7']] },
  // del Doctor Severo Ochoa, acera este, paso 8
  { a: [-758.2, -574.5], b: [-766.9, -564.1], fondo: 9, casas: [
    [13.6, 6.6, '#f1eee7', { tienda: true }]] },
  // del Doctor Severo Ochoa, acera este, paso 15
  { a: [-815.4, -506.4], b: [-825.8, -493.1], fondo: 9, casas: [
    [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // del Doctor Severo Ochoa, acera este, paso 17
  { a: [-844.7, -465.8], b: [-850.9, -458.5], fondo: 9, casas: [
    [9.6, 6.6, '#f1eee7']] },
  // del Doctor Severo Ochoa, acera oeste, pasos 7-8
  { a: [-754.6, -594.7], b: [-774.0, -571.6], fondo: 9, casas: [
    [10.1, 6.6, '#e6d3b8'], [10.1, 6.6, '#e6d3b8'], [9.9, 6.6, '#f1eee7', { tienda: true }]] },
  // del Doctor Severo Ochoa, acera oeste, pasos 14-15
  { a: [-812.9, -523.4], b: [-832.6, -498.4], fondo: 9, casas: [
    [9.1, 6.6, '#f1eee7', { tienda: true }], [9.1, 6.6, '#f1eee7', { tienda: true }], [13.7, 4.0, '#f1eee7']] },
  // la Carmen, acera sur, paso 8
  { a: [-831.7, -539.6], b: [-822.1, -531.2], fondo: 9, casas: [
    [12.7, 4.0, '#f1eee7']] },
  // el Rafael, acera norte, paso 1
  { a: [-808.0, -994.7], b: [-790.5, -1007.3], fondo: 9, casas: [
    [10.8, 4.0, '#f1eee7'], [10.8, 4.0, '#f1eee7']] },
  // el Rafael, acera norte, paso 6
  { a: [-763.2, -1015.2], b: [-743.1, -1025.0], fondo: 9, casas: [
    [11.1, 4.0, '#f1eee7'], [11.1, 4.0, '#f1eee7']] },
  // el Rafael, acera norte, paso 5
  { a: [-753.7, -1019.6], b: [-763.1, -1015.0], fondo: 9, casas: [
    [10.4, 6.6, '#f1eee7']] },
  // de José Pereyra Galviaty, acera este, paso 3
  { a: [-256.4, -548.2], b: [-267.9, -563.8], fondo: 9, casas: [
    [9.7, 6.6, '#f1eee7'], [9.7, 6.6, '#f1eee7']] },
  // Guadalajara, acera este, paso 3
  { a: [-764.0, -1303.5], b: [-753.6, -1289.4], fondo: 9, casas: [
    [8.8, 6.6, '#f1eee7', { tienda: true }], [8.8, 6.6, '#f1eee7', { tienda: true }]] },
  // Guadalajara, acera oeste, paso 3
  { a: [-767.3, -1289.0], b: [-758.2, -1276.5], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7']] },
  // de Toledo, acera este, pasos 1-3
  { a: [-994.9, -1546.1], b: [-963.8, -1504.2], fondo: 9, casas: [
    [10.8, 4.0, '#f1eee7'], [10.8, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.7, 6.6, '#f1eee7'], [7.7, 6.6, '#f1eee7']] },
  // de Toledo, acera este, paso 7
  { a: [-953.6, -1490.7], b: [-948.4, -1483.8], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7']] },
  // de Toledo, acera este, paso 9
  { a: [-937.5, -1468.4], b: [-933.8, -1463.4], fondo: 9, casas: [
    [6.3, 4.0, '#f1eee7']] },
  // de Toledo, acera este, pasos 13-14
  { a: [-910.4, -1432.1], b: [-895.2, -1411.5], fondo: 9, casas: [
    [13.7, 6.6, '#f1eee7'], [11.9, 4.0, '#f1eee7']] },
  // de Toledo, acera este, paso 21
  { a: [-829.7, -1322.4], b: [-824.6, -1315.6], fondo: 9, casas: [
    [8.5, 6.6, '#f1eee7']] },
  // de Colombia, acera este, pasos 3-8
  { a: [-816.8, -144.1], b: [-801.2, -108.4], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7', { tienda: true }], [7.9, 6.6, '#f1eee7', { tienda: true }], [7.9, 6.6, '#f1eee7', { tienda: true }], [11.8, 4.0, '#f1eee7'], [5.4, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8, 6.6, '#f1eee7']] },
  // de Colombia, acera oeste, pasos 9-12
  { a: [-805.0, -94.8], b: [-783.6, -46.4], fondo: 9, casas: [
    [11, 4.0, '#f1eee7'], [10.9, 6.6, '#e9c3a4'], [10.9, 4.0, '#f1eee7'], [10.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7']] },
  // de Colombia, acera oeste, pasos 2-8
  { a: [-839.9, -176.6], b: [-808.5, -104.9], fondo: 9, casas: [
    [7.3, 6.6, '#f1eee7', { tienda: true }], [7.3, 6.6, '#f1eee7', { tienda: true }], [13.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7', { tienda: true }], [7.9, 4.0, '#f1eee7', { tienda: true }], [11.8, 4.0, '#f1eee7'], [5.4, 4.0, '#f1eee7', { tienda: true }], [8.2, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7']] },
  // de Colombia, acera este, pasos 10-12
  { a: [-792.1, -87.2], b: [-778.9, -57.4], fondo: 9, casas: [
    [9.8, 4.0, '#e2c079'], [10.9, 6.6, '#f1eee7'], [12, 4.0, '#f1eee7']] },
  // de Teruel, acera este, pasos 1-2
  { a: [-948.6, -83.8], b: [-934.6, -117.3], fondo: 9, casas: [
    [10, 9.4, '#a9abad'], [10, 9.4, '#a9abad'], [8.1, 9.4, '#e9c3a4'], [8.1, 9.4, '#e9c3a4']] },
  // de Teruel, acera sur, paso 5
  { a: [-898.0, -150.7], b: [-886.1, -155.1], fondo: 9, casas: [
    [12.7, 9.4, '#e9c3a4']] },
  // de Teruel, acera sur, paso 6
  { a: [-876.5, -161.5], b: [-863.9, -166.4], fondo: 9, casas: [
    [13.5, 6.6, '#f1eee7', { tienda: true }]] },
  // de Teruel, acera sur, pasos 8-10
  { a: [-831.8, -178.2], b: [-804.7, -187.5], fondo: 9, casas: [
    [6.4, 6.6, '#e9c3a4'], [7, 6.6, '#e9c3a4'], [7.6, 6.6, '#e9c3a4'], [7.6, 6.6, '#e9c3a4']] },
  // Guanareme, acera este, pasos 2-5
  { a: [-698.8, -1738.8], b: [-697.3, -1694.7], fondo: 9, casas: [
    [12.6, 4.0, '#f1eee7'], [13.2, 6.6, '#f1eee7'], [11.1, 4.0, '#f1eee7', { tienda: true }], [7.2, 4.0, '#f1eee7']] },
  // Guanareme, acera este, pasos 6-9
  { a: [-697.3, -1694.7], b: [-695.2, -1634.7], fondo: 9, casas: [
    [9, 4.0, '#f1eee7'], [9, 4.0, '#f1eee7'], [7.6, 6.6, '#f1eee7'], [7.6, 6.6, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [11.7, 0, B, { fondo: 16 }]] },
  // Guanareme, acera este, paso 12
  { a: [-684.6, -1594.0], b: [-684.4, -1584.7], fondo: 9, casas: [
    [9.3, 4.0, '#f1eee7']] },
  // Guanareme, acera oeste, pasos 2-12
  { a: [-707.7, -1738.5], b: [-702.5, -1580.4], fondo: 9, casas: [
    [12.6, 4.0, '#f1eee7'], [6.6, 6.6, '#e2c079'], [6.6, 6.6, '#f1eee7'], [5.5, 6.6, '#f1eee7'], [5.5, 6.6, '#e2c079'], [10.1, 6.6, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [8.4, 6.6, '#e6d3b8'], [8.4, 6.6, '#e6d3b8'], [8.4, 6.6, '#e6d3b8'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [9.5, 6.6, '#f1eee7'], [10.9, 6.6, '#f1eee7']] },
  // Guanareme, acera oeste, paso 13
  { a: [-702.5, -1580.4], b: [-701.9, -1560.2], fondo: 9, casas: [
    [10.1, 4.0, '#dd7d70'], [10.1, 0, B, { fondo: 16 }]] },
  // del Doctor Gregorio Chil y Naranjo, acera oeste, pasos 1-2
  { a: [-566.2, -692.7], b: [-581.1, -714.0], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7']] },
  // del Doctor Gregorio Chil y Naranjo, acera oeste, pasos 6-7
  { a: [-592.0, -729.7], b: [-613.2, -758.7], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7'], [12.9, 6.6, '#efe6c8']] },
  // del Doctor Gregorio Chil y Naranjo, acera oeste, paso 8
  { a: [-619.0, -765.9], b: [-631.1, -782.1], fondo: 9, casas: [
    [10.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7']] },
  // del Doctor Gregorio Chil y Naranjo, acera oeste, paso 9
  { a: [-636.4, -789.7], b: [-640.7, -795.5], fondo: 9, casas: [
    [7.2, 6.6, '#f1eee7']] },
  // del Doctor Gregorio Chil y Naranjo, acera este, pasos 1-2
  { a: [-557.3, -698.9], b: [-571.9, -719.9], fondo: 9, casas: [
    [8.7, 6.6, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // del Doctor Gregorio Chil y Naranjo, acera este, paso 8
  { a: [-611.9, -774.2], b: [-622.3, -788.2], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7']] },
  // del Doctor Gregorio Chil y Naranjo, acera este, paso 9
  { a: [-627.0, -796.2], b: [-632.8, -804.0], fondo: 9, casas: [
    [9.7, 4.0, '#f1eee7']] },
  // Veracruz, acera este, paso 1
  { a: [-730.9, -1406.2], b: [-735.9, -1413.0], fondo: 9, casas: [
    [8.4, 6.6, '#f1eee7']] },
  // Veracruz, acera oeste, paso 3
  { a: [-763.0, -1416.7], b: [-753.2, -1403.5], fondo: 9, casas: [
    [16.4, 0, B, { fondo: 16 }]] },
  // de Maciot de Bethencourt, acera este, paso 8
  { a: [-645.2, -1617.1], b: [-644.8, -1604.7], fondo: 9, casas: [
    [12.4, 4.0, '#e6d3b8']] },
  // de Maciot de Bethencourt, acera este, pasos 10-13
  { a: [-646.0, -1635.3], b: [-647.3, -1670.1], fondo: 9, casas: [
    [11.6, 4.0, '#f1eee7'], [10.2, 4.0, '#f1eee7'], [10.2, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // de Maciot de Bethencourt, acera oeste, pasos 2-3
  { a: [-650.6, -1501.4], b: [-651.3, -1525.2], fondo: 9, casas: [
    [12.8, 6.6, '#f1eee7'], [11, 4.0, '#f1eee7']] },
  // de Guatemala, acera sur, paso 1
  { a: [-622.1, -184.9], b: [-634.8, -178.3], fondo: 9, casas: [
    [7.2, 4.0, '#d9b996'], [7.2, 4.0, '#d9b996']] },
  // de Guatemala, acera norte, pasos 2-3
  { a: [-655.7, -181.7], b: [-667.7, -175.4], fondo: 9, casas: [
    [6.9, 6.6, '#efe6c8'], [6.7, 4.0, '#f1eee7']] },
  // de Guatemala, acera norte, paso 1
  { a: [-631.0, -194.3], b: [-640.6, -189.4], fondo: 9, casas: [
    [10.7, 6.6, '#f1eee7']] },
  // de Guatemala, acera sur, pasos 2-3
  { a: [-650.3, -171.4], b: [-668.1, -162.2], fondo: 9, casas: [
    [6.9, 6.6, '#f1eee7'], [13.1, 4.0, '#f1eee7']] },
  // Timbayba, acera norte, paso 1
  { a: [-697.1, -745.0], b: [-686.0, -753.2], fondo: 9, casas: [
    [13.8, 4.0, '#f1eee7']] },
  // Timbayba, acera sur, pasos 2-3
  { a: [-680.1, -746.1], b: [-652.4, -766.3], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 6.6, '#e2c079'], [8.6, 6.6, '#e2c079']] },
  // Timbayba, acera norte, pasos 4-5
  { a: [-671.6, -763.9], b: [-638.0, -788.4], fondo: 9, casas: [
    [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [8.2, 6.6, '#e9c3a4'], [8.2, 6.6, '#e9c3a4'], [8.2, 6.6, '#e9c3a4']] },
  // Timbayba, acera sur, paso 6
  { a: [-631.1, -782.1], b: [-637.9, -777.1], fondo: 9, casas: [
    [8.4, 4.0, '#dd7d70']] },
  // Timbayba, acera sur, pasos 7-11
  { a: [-622.5, -788.5], b: [-574.4, -823.3], fondo: 9, casas: [
    [13.5, 4.0, '#f1eee7'], [11.3, 4.0, '#f1eee7'], [12.9, 4.0, '#f1eee7'], [12.2, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7']] },
  // Timbayba, acera sur, paso 1
  { a: [-692.1, -737.2], b: [-680.5, -745.7], fondo: 9, casas: [
    [7.2, 6.6, '#f1eee7'], [7.2, 6.6, '#f1eee7']] },
  // Timbayba, acera norte, pasos 2-3
  { a: [-685.5, -753.5], b: [-657.9, -773.7], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7']] },
  // Timbayba, acera sur, pasos 4-5
  { a: [-666.1, -756.4], b: [-632.6, -781.0], fondo: 9, casas: [
    [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [8.2, 6.6, '#f1eee7'], [8.2, 6.6, '#f1eee7'], [8.2, 6.6, '#f1eee7']] },
  // Timbayba, acera norte, paso 6
  { a: [-636.4, -789.7], b: [-643.4, -784.6], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7']] },
  // Timbayba, acera norte, pasos 8-12
  { a: [-615.9, -804.5], b: [-574.1, -834.7], fondo: 9, casas: [
    [10.1, 6.6, '#f1eee7'], [12.9, 4.0, '#f1eee7'], [12.2, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7']] },
  // de Carlos III, acera norte, pasos 3-5
  { a: [-385.2, -815.6], b: [-416.3, -792.3], fondo: 9, casas: [
    [11.4, 4.0, '#f1eee7'], [13, 4.0, '#9d9890'], [7.3, 6.6, '#e6d3b8'], [7.3, 6.6, '#e6d3b8']] },
  // de Carlos III, acera sur, paso 5
  { a: [-407.4, -785.0], b: [-401.1, -789.6], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7']] },
  // de Carlos III, acera norte, paso 6
  { a: [-415.0, -793.6], b: [-429.3, -782.9], fondo: 9, casas: [
    [8.9, 4.0, '#f1eee7', { tienda: true }], [8.9, 4.0, '#f1eee7', { tienda: true }]] },
  // de Carlos III, acera norte, pasos 9-10
  { a: [-459.2, -761.4], b: [-467.1, -755.4], fondo: 9, casas: [
    [4.5, 6.6, '#a9abad', { tienda: true }], [6.2, 4.0, '#f1eee7', { tienda: true }]] },
  // de Carlos III, acera norte, pasos 11-13
  { a: [-475.1, -746.6], b: [-513.9, -717.9], fondo: 9, casas: [
    [12.9, 4.0, '#f1eee7'], [9.6, 4.0, '#efe6c8'], [9.6, 4.0, '#efe6c8'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7']] },
  // de Carlos III, acera norte, pasos 14-16
  { a: [-521.9, -711.9], b: [-550.6, -690.4], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7'], [13.9, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7']] },
  // de Carlos III, acera norte, pasos 17-20
  { a: [-559.9, -684.3], b: [-595.4, -658.3], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7'], [4.6, 4.0, '#5f8f5a'], [4.6, 4.0, '#ece8e0'], [10, 4.0, '#5f8f5a'], [10.2, 4.0, '#f1eee7']] },
  // Alcalde Ginés de la Hoz, acera oeste, paso 2
  { a: [-631.7, -619.3], b: [-617.9, -600.2], fondo: 9, casas: [
    [7.8, 6.6, '#f1eee7'], [7.8, 6.6, '#f1eee7'], [7.8, 6.6, '#f1eee7']] },
  // la Pardela, acera sur, pasos 3-4
  { a: [-688.6, -1223.7], b: [-678.7, -1232.3], fondo: 9, casas: [
    [6.6, 0, B, { fondo: 16 }], [6.5, 4.0, '#f1eee7']] },
  // la Pardela, acera sur, pasos 8-11
  { a: [-629.9, -1280.2], b: [-570.1, -1321.3], fondo: 9, casas: [
    [11.2, 6.6, '#e6d3b8', { tienda: true }], [11.2, 6.6, '#e6d3b8', { tienda: true }], [10.4, 4.0, '#f1eee7'], [10.4, 4.0, '#f1eee7'], [10.4, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7']] },
  // Gaida, acera oeste, paso 3
  { a: [-995.8, -703.9], b: [-989.0, -712.1], fondo: 9, casas: [
    [10.7, 4.0, '#f1eee7']] },
  // Gaida, acera oeste, paso 4
  { a: [-981.0, -721.0], b: [-975.2, -727.9], fondo: 9, casas: [
    [9, 6.6, '#efe6c8']] },
  // Gaida, acera oeste, pasos 5-8
  { a: [-974.7, -727.5], b: [-954.6, -751.7], fondo: 9, casas: [
    [4.8, 6.6, '#f1eee7'], [7.7, 6.6, '#f1eee7'], [7.5, 6.6, '#f1eee7'], [11.5, 6.6, '#f1eee7']] },
  // Gaida, acera oeste, paso 9
  { a: [-954.5, -751.6], b: [-948.6, -758.6], fondo: 9, casas: [
    [9.2, 6.6, '#e9c3a4']] },
  // Gaida, acera este, pasos 10-12
  { a: [-934.5, -759.9], b: [-910.8, -787.5], fondo: 9, casas: [
    [8.3, 4.0, '#e6d3b8'], [9.9, 6.6, '#f1eee7'], [9.1, 6.6, '#e9c3a4'], [9.1, 6.6, '#e9c3a4']] },
  // Gaida, acera oeste, pasos 13-15
  { a: [-929.2, -781.6], b: [-892.6, -824.2], fondo: 9, casas: [
    [9, 6.6, '#f1eee7'], [9, 6.6, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [21.3, 0, B, { fondo: 16 }]] },
  // Gaida, acera este, paso 3
  { a: [-993.3, -690.7], b: [-980.6, -705.9], fondo: 9, casas: [
    [9.9, 4.0, '#efe6c8'], [9.9, 4.0, '#efe6c8']] },
  // Gaida, acera este, pasos 4-9
  { a: [-963.1, -726.3], b: [-941.6, -752.1], fondo: 9, casas: [
    [2.2, 6.6, '#efe6c8'], [2.2, 6.6, '#e9c3a4'], [8.8, 6.6, '#efe6c8'], [7.7, 6.6, '#efe6c8'], [7.5, 6.6, '#efe6c8'], [5, 6.6, '#f1eee7'], [5, 6.6, '#efe6c8'], [10.2, 4.0, '#f1eee7']] },
  // Gaida, acera oeste, pasos 10-12
  { a: [-941.7, -766.7], b: [-923.2, -788.3], fondo: 9, casas: [
    [7.8, 6.6, '#efe6c8'], [9.9, 6.6, '#efe6c8'], [10.7, 6.6, '#efe6c8']] },
  // Gaida, acera este, paso 15
  { a: [-896.5, -802.7], b: [-886.2, -814.7], fondo: 9, casas: [
    [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7']] },
  // de Vicente Guerra, acera sur, paso 1
  { a: [-323.7, -588.9], b: [-307.8, -599.6], fondo: 9, casas: [
    [19.1, 0, B, { fondo: 16 }]] },
  // de Vicente Guerra, acera norte, pasos 2-4
  { a: [-306.0, -614.6], b: [-288.8, -626.1], fondo: 9, casas: [
    [8.1, 0, B, { fondo: 16 }], [14.4, 0, B, { fondo: 16 }], [4.5, 6.6, '#e9c3a4']] },
  // Caracas, acera este, paso 2
  { a: [-846.7, -1632.0], b: [-839.6, -1622.3], fondo: 9, casas: [
    [12, 6.6, '#efe6c8']] },
  // Caracas, acera oeste, pasos 3-5
  { a: [-860.7, -1616.6], b: [-841.2, -1590.0], fondo: 9, casas: [
    [12.1, 6.6, '#f1eee7'], [13.2, 6.6, '#f1eee7'], [7.7, 4.0, '#f1eee7']] },
  // Caracas, acera oeste, paso 2
  { a: [-861.0, -1616.4], b: [-856.4, -1610.0], fondo: 9, casas: [
    [7.9, 4.0, '#f1eee7']] },
  // Caracas, acera este, pasos 3-5
  { a: [-846.2, -1630.8], b: [-819.9, -1595.0], fondo: 9, casas: [
    [11.1, 4.0, '#f1eee7'], [11.1, 4.0, '#f1eee7'], [11.1, 4.0, '#f1eee7'], [11.1, 4.0, '#f1eee7']] },
  // Tindaya, acera sur, paso 3
  { a: [-524.1, -1190.4], b: [-536.4, -1181.3], fondo: 9, casas: [
    [7.6, 6.6, '#f1eee7'], [7.6, 6.6, '#f1eee7']] },
  // Tindaya, acera sur, paso 5
  { a: [-553.0, -1169.2], b: [-562.1, -1162.5], fondo: 9, casas: [
    [11.3, 4.0, '#f1eee7']] },
  // Tindaya, acera norte, pasos 4-5
  { a: [-550.3, -1201.9], b: [-580.3, -1179.7], fondo: 9, casas: [
    [9.2, 9.4, '#f1eee7'], [9.2, 9.4, '#f1eee7'], [9.5, 9.4, '#f1eee7'], [9.5, 9.4, '#f1eee7']] },
  // Tindaya, acera sur, paso 7
  { a: [-580.5, -1148.9], b: [-570.2, -1156.5], fondo: 9, casas: [
    [12.8, 4.0, '#f1eee7']] },
  // del Fray Mendo de Viedma, acera norte, paso 1
  { a: [-842.2, -777.3], b: [-828.2, -787.6], fondo: 9, casas: [
    [8.7, 4.0, '#a9abad'], [8.7, 4.0, '#a9abad']] },
  // del Fray Mendo de Viedma, acera sur, pasos 2-9
  { a: [-824.6, -779.3], b: [-771.7, -818.1], fondo: 9, casas: [
    [8, 4.0, '#a9abad'], [8, 4.0, '#e9b99c'], [8, 4.0, '#e9b99c'], [8, 4.0, '#e4cfc9'], [8, 4.0, '#e9b99c'], [8, 4.0, '#e9b99c'], [8, 4.0, '#efe6c8'], [9.7, 4.0, '#d9b996']] },
  // del Fray Mendo de Viedma, acera sur, paso 1
  { a: [-836.1, -770.8], b: [-823.0, -780.5], fondo: 9, casas: [
    [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7']] },
  // del Fray Mendo de Viedma, acera norte, pasos 2-9
  { a: [-829.8, -786.4], b: [-777.3, -824.9], fondo: 9, casas: [
    [8, 4.0, '#7fa3c7'], [8, 4.0, '#e4cfc9'], [8, 4.0, '#a9abad'], [8, 4.0, '#a9abad'], [8, 4.0, '#e9b99c'], [8, 4.0, '#e4cfc9'], [8, 4.0, '#e4cfc9'], [9.1, 4.0, '#f1eee7']] },
  // de Francisco Acosta Espinosa, acera norte, paso 1
  { a: [-825.2, -756.0], b: [-811.5, -766.1], fondo: 9, casas: [
    [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7']] },
  // de Francisco Acosta Espinosa, acera sur, pasos 2-7
  { a: [-802.0, -760.7], b: [-755.5, -794.8], fondo: 9, casas: [
    [8.8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [12, 4.0, '#f1eee7'], [12, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7']] },
  // de Francisco Acosta Espinosa, acera sur, paso 1
  { a: [-818.7, -748.4], b: [-805.5, -758.0], fondo: 9, casas: [
    [8.2, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7']] },
  // de Francisco Acosta Espinosa, acera norte, pasos 2-7
  { a: [-807.9, -768.7], b: [-760.8, -803.3], fondo: 9, casas: [
    [8.8, 4.0, '#a9abad'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [12, 4.0, '#e6d3b8'], [12, 4.0, '#d9b996'], [9.6, 4.0, '#f1eee7']] },
  // la Niña, acera sur, paso 2
  { a: [-1039.6, -838.4], b: [-1029.8, -830.2], fondo: 9, casas: [
    [12.8, 4.0, '#f1eee7']] },
  // de Antonio María Manrique, acera sur, pasos 2-7
  { a: [-664.6, -828.2], b: [-716.4, -789.7], fondo: 9, casas: [
    [9.9, 4.0, '#e9b99c'], [9.9, 4.0, '#e9b99c'], [12.1, 4.0, '#f1eee7'], [8, 4.0, '#d9b996'], [7.6, 4.0, '#d9b996'], [8, 4.0, '#f1eee7'], [9.2, 4.0, '#e2c079']] },
  // de Antonio María Manrique, acera norte, paso 8
  { a: [-733.6, -789.2], b: [-720.1, -799.3], fondo: 9, casas: [
    [8.4, 4.0, '#a9abad'], [8.4, 4.0, '#a9abad']] },
  // de Antonio María Manrique, acera sur, paso 9
  { a: [-720.7, -786.7], b: [-727.8, -781.3], fondo: 9, casas: [
    [8.9, 4.0, '#f1eee7']] },
  // de Antonio María Manrique, acera norte, pasos 2-7
  { a: [-670.0, -836.2], b: [-722.1, -797.4], fondo: 9, casas: [
    [10.1, 4.0, '#d9b996'], [10.1, 4.0, '#d9b996'], [12.1, 4.0, '#d9b996'], [8, 4.0, '#f1eee7'], [7.6, 4.0, '#e6d3b8'], [8, 4.0, '#d9b996'], [9.2, 4.0, '#e9b99c']] },
  // de Antonio María Manrique, acera sur, paso 8
  { a: [-727.8, -781.2], b: [-714.2, -791.3], fondo: 9, casas: [
    [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7']] },
  // de Antonio María Manrique, acera norte, paso 9
  { a: [-726.6, -794.6], b: [-733.7, -789.3], fondo: 9, casas: [
    [8.9, 4.0, '#e4cfc9']] },
  // de Antonio María Manrique, acera sur, paso 10
  { a: [-727.8, -781.3], b: [-721.3, -786.2], fondo: 9, casas: [
    [8.1, 4.0, '#e4cfc9']] },
  // Tinamala, acera sur, pasos 4-8
  { a: [-636.3, -741.7], b: [-674.5, -714.0], fondo: 9, casas: [
    [5, 4.0, '#e9b99c'], [5, 6.6, '#9d9890'], [9.7, 6.6, '#9d9890'], [8.5, 4.0, '#f1eee7', { tienda: true }], [4.1, 4.0, '#a9abad'], [4.1, 4.0, '#d9b996'], [10.8, 4.0, '#e2c079']] },
  // Tinamala, acera norte, pasos 12-14
  { a: [-695.1, -711.6], b: [-714.8, -696.5], fondo: 9, casas: [
    [10.4, 4.0, '#e6d3b8', { tienda: true }], [8.4, 4.0, '#d9b996'], [6.1, 4.0, '#d9b996']] },
  // Tinamala, acera sur, paso 15
  { a: [-698.8, -694.4], b: [-715.0, -682.1], fondo: 9, casas: [
    [10.2, 4.0, '#d9b996'], [10.2, 4.0, '#d9b996']] },
  // Tinamala, acera norte, pasos 4-8
  { a: [-641.6, -749.0], b: [-680.3, -721.0], fondo: 9, casas: [
    [10, 4.0, '#f1eee7'], [9.7, 4.0, '#f1eee7'], [8.5, 4.0, '#b9b2a4'], [8.2, 4.0, '#d9b996'], [11.4, 4.0, '#d9b996']] },
  // Tinamala, acera sur, pasos 12-14
  { a: [-688.8, -702.2], b: [-715.0, -682.1], fondo: 9, casas: [
    [9.8, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7']] },
  // Tinamala, acera norte, paso 15
  { a: [-705.9, -703.7], b: [-715.0, -696.7], fondo: 9, casas: [
    [11.5, 4.0, '#f1eee7']] },
  // el Bartolo, acera norte, paso 1
  { a: [-831.2, -625.5], b: [-823.5, -619.0], fondo: 9, casas: [
    [10.1, 4.0, '#f1eee7']] },
  // de Navarra, acera sur, pasos 2-7
  { a: [-477.0, -1051.7], b: [-502.5, -1032.9], fondo: 9, casas: [
    [4.5, 6.6, '#e6d3b8'], [6, 4.0, '#f1eee7'], [6, 0, B, { fondo: 16 }], [15.9, 0, B, { fondo: 16 }], [12.1, 6.6, '#f1eee7'], [8, 4.0, '#f1eee7'], [6.8, 4.0, '#f1eee7']] },
  // de Navarra, acera norte, pasos 2-7
  { a: [-451.2, -1080.9], b: [-507.3, -1039.5], fondo: 9, casas: [
    [7.4, 4.0, '#efe6c8'], [7.4, 4.0, '#efe6c8'], [12, 6.6, '#f1eee7'], [8, 4.0, '#9d9890'], [8, 4.0, '#9d9890'], [12.1, 4.0, '#9d9890'], [8, 4.0, '#efe6c8'], [6.8, 4.0, '#efe6c8']] },
  // Lebrillo, acera norte, pasos 2-3
  { a: [-598.2, -325.1], b: [-564.4, -318.0], fondo: 9, casas: [
    [12.1, 6.6, '#f1eee7', { tienda: true }], [11.2, 4.0, '#f1eee7'], [11.2, 4.0, '#f1eee7']] },
  // Lebrillo, acera sur, pasos 1-3
  { a: [-607.8, -319.1], b: [-571.2, -311.4], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7'], [8.9, 4.0, '#efe6c8'], [8.9, 4.0, '#efe6c8'], [8.6, 6.6, '#f1eee7'], [8.6, 6.6, '#f1eee7']] },
  // Lebrillo, acera norte, pasos 4-5
  { a: [-540.8, -314.7], b: [-523.6, -311.2], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7']] },
  // de Aragón, acera sur, paso 11
  { a: [-932.1, -219.2], b: [-911.4, -217.3], fondo: 9, casas: [
    [10.4, 4.0, '#f1eee7'], [10.4, 4.0, '#f1eee7']] },
  // Aconcagua, acera sur, paso 1
  { a: [-830.6, -1558.1], b: [-844.9, -1547.5], fondo: 9, casas: [
    [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7']] },
  // Aconcagua, acera norte, paso 1
  { a: [-829.0, -1573.3], b: [-841.1, -1564.3], fondo: 9, casas: [
    [7.5, 6.6, '#f1eee7'], [7.5, 6.6, '#f1eee7']] },
  // Aconcagua, acera norte, paso 3
  { a: [-860.4, -1549.8], b: [-877.0, -1537.2], fondo: 9, casas: [
    [10.4, 4.0, '#f1eee7'], [10.4, 4.0, '#f1eee7']] },
  // Aconcagua, acera norte, paso 7
  { a: [-925.0, -1499.3], b: [-938.4, -1489.1], fondo: 9, casas: [
    [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // de Santa Teresa de Jesús, acera norte, paso 11
  { a: [-827.9, -259.1], b: [-821.7, -258.5], fondo: 9, casas: [
    [6.2, 4.0, '#f1eee7']] },
  // de Santa Teresa de Jesús, acera sur, pasos 2-4
  { a: [-927.5, -261.0], b: [-879.6, -255.9], fondo: 9, casas: [
    [7.8, 6.6, '#a9abad', { tienda: true }], [7.8, 6.6, '#a9abad', { tienda: true }], [7.8, 6.6, '#a9abad', { tienda: true }], [8.2, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7']] },
  // de Santa Teresa de Jesús, acera sur, pasos 7-11
  { a: [-846.8, -253.6], b: [-822.5, -251.1], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [12.3, 4.0, '#f1eee7'], [12.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [6.2, 4.0, '#f1eee7']] },
  // Copacabana, acera norte, paso 1
  { a: [-895.0, -1411.4], b: [-877.6, -1424.8], fondo: 9, casas: [
    [21.9, 0, B, { fondo: 16 }]] },
  // Copacabana, acera sur, paso 1
  { a: [-881.1, -1408.6], b: [-871.5, -1416.0], fondo: 9, casas: [
    [12.2, 4.0, '#e6d3b8']] },
  // la Santa María, acera este, pasos 2-3
  { a: [-709.0, -674.1], b: [-715.1, -682.3], fondo: 9, casas: [
    [4.7, 4.0, '#efe6c8'], [5.5, 6.6, '#f1eee7']] },
  // la Santa María, acera este, pasos 4-7
  { a: [-683.4, -638.1], b: [-660.6, -608.9], fondo: 9, casas: [
    [12.1, 4.0, '#e9b99c'], [13, 4.0, '#f1eee7'], [5.1, 4.0, '#f1eee7'], [6.8, 6.6, '#f1eee7']] },
  // la Santa María, acera oeste, pasos 4-7
  { a: [-692.4, -632.3], b: [-669.5, -603.0], fondo: 9, casas: [
    [13.1, 6.6, '#f1eee7'], [13, 4.0, '#f1eee7'], [5.1, 6.6, '#f1eee7'], [6, 4.0, '#f1eee7']] },
  // la Cristina, acera sur, pasos 1-2
  { a: [-161.0, -814.6], b: [-195.5, -791.3], fondo: 9, casas: [
    [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.3, 6.6, '#f1eee7', { tienda: true }], [8.3, 6.6, '#f1eee7', { tienda: true }], [8.3, 6.6, '#f1eee7', { tienda: true }]] },
  // de Felipe II, acera oeste, paso 23
  { a: [-1307.2, -73.6], b: [-1312.1, -88.8], fondo: 9, casas: [
    [8, 6.6, '#e2c079'], [8, 6.6, '#e2c079']] },
  // de Felipe II, acera oeste, paso 1
  { a: [-1380.9, -306.5], b: [-1377.9, -297.1], fondo: 9, casas: [
    [9.8, 6.6, '#e9c3a4']] },
  // de Felipe II, acera oeste, paso 24
  { a: [-1312.1, -88.8], b: [-1307.2, -73.6], fondo: 9, casas: [
    [8, 6.6, '#f1eee7'], [8, 6.6, '#f1eee7']] },
  // de la Princesa Yaiza, acera oeste, pasos 1-7
  { a: [-668.9, -1342.7], b: [-674.4, -1428.5], fondo: 9, casas: [
    [11.9, 6.6, '#f1eee7'], [12.8, 6.6, '#e9c3a4'], [12, 6.6, '#e9c3a4'], [10, 6.6, '#e9c3a4'], [10, 6.6, '#d9b996'], [7.1, 6.6, '#d9b996'], [7.1, 6.6, '#d9b996'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7']] },
  // de la Princesa Yaiza, acera este, pasos 8-9
  { a: [-655.7, -1428.2], b: [-657.4, -1455.0], fondo: 9, casas: [
    [9.9, 4.0, '#efe6c8'], [9.9, 4.0, '#efe6c8'], [7.2, 6.6, '#a9abad']] },
  // de la Princesa Yaiza, acera este, pasos 1-7
  { a: [-658.1, -1345.0], b: [-663.5, -1429.2], fondo: 9, casas: [
    [10.3, 4.0, '#f1eee7'], [12.8, 4.0, '#f1eee7'], [12, 6.6, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 6.6, '#a9abad'], [7.1, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7']] },
  // de la Princesa Yaiza, acera oeste, pasos 8-9
  { a: [-674.2, -1427.0], b: [-676.7, -1467.4], fondo: 9, casas: [
    [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [10.4, 4.0, '#f1eee7'], [10.4, 4.0, '#f1eee7']] },
  // Tebete, acera este, paso 3
  { a: [-626.7, -1180.5], b: [-613.0, -1160.4], fondo: 9, casas: [
    [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7']] },
  // Tebete, acera oeste, paso 3
  { a: [-631.6, -1167.8], b: [-621.3, -1152.8], fondo: 9, casas: [
    [9.1, 6.6, '#f1eee7'], [9.1, 6.6, '#f1eee7']] },
  // Managua, acera sur, paso 1
  { a: [-748.8, -1737.7], b: [-728.6, -1737.6], fondo: 9, casas: [
    [10.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7']] },
  // Managua, acera sur, pasos 3-6
  { a: [-698.8, -1739.6], b: [-658.7, -1740.0], fondo: 9, casas: [
    [11.4, 6.6, '#f1eee7'], [9.5, 6.6, '#f1eee7'], [8.4, 4.0, '#efe6c8', { tienda: true }], [10.7, 4.0, '#efe6c8', { tienda: true }]] },
  // Managua, acera sur, pasos 7-9
  { a: [-649.7, -1740.8], b: [-613.0, -1741.8], fondo: 9, casas: [
    [13.2, 6.6, '#f1eee7'], [13.2, 9.4, '#e9c3a4'], [10.4, 9.4, '#e9c3a4']] },
  // del Mar del Plata, acera sur, paso 1
  { a: [-747.2, -1394.7], b: [-759.3, -1385.9], fondo: 9, casas: [
    [7.5, 6.6, '#e9c3a4'], [7.5, 6.6, '#e9c3a4']] },
  // del Mar del Plata, acera norte, paso 1
  { a: [-753.0, -1403.5], b: [-762.9, -1396.4], fondo: 9, casas: [
    [12.2, 4.0, '#f1eee7']] },
  // del Mar del Plata, acera norte, pasos 2-3
  { a: [-785.0, -1384.8], b: [-798.9, -1374.6], fondo: 9, casas: [
    [13.6, 0, B, { fondo: 16 }], [4.5, 4.0, '#f1eee7']] },
  // del Castillo de las Coloradas, acera oeste, paso 1
  { a: [-625.4, -212.4], b: [-618.0, -228.1], fondo: 9, casas: [
    [8.7, 6.6, '#e2c079'], [8.7, 6.6, '#e2c079']] },
  // del Castillo de las Coloradas, acera este, paso 2
  { a: [-597.0, -244.7], b: [-600.8, -236.7], fondo: 9, casas: [
    [8.8, 6.6, '#a9abad', { tienda: true }]] },
  // del Castillo de las Coloradas, acera oeste, pasos 3-6
  { a: [-608.2, -242.9], b: [-591.1, -278.7], fondo: 9, casas: [
    [10.2, 6.6, '#a9abad', { tienda: true }], [13.1, 6.6, '#a9abad'], [8.9, 6.6, '#f1eee7', { tienda: true }], [7.5, 6.6, '#f1eee7', { tienda: true }]] },
  // del Castillo de las Coloradas, acera este, paso 1
  { a: [-615.8, -205.5], b: [-607.4, -223.1], fondo: 9, casas: [
    [9.7, 6.6, '#e2c079', { tienda: true }], [9.7, 6.6, '#e2c079', { tienda: true }]] },
  // del Castillo de las Coloradas, acera oeste, paso 2
  { a: [-605.2, -252.1], b: [-610.4, -241.3], fondo: 9, casas: [
    [12, 6.6, '#f1eee7', { tienda: true }]] },
  // del Castillo de las Coloradas, acera este, paso 3
  { a: [-601.8, -234.7], b: [-597.0, -244.7], fondo: 9, casas: [
    [11, 0, B, { fondo: 16 }]] },
  // del Castillo de las Coloradas, acera este, pasos 7-8
  { a: [-578.0, -283.5], b: [-558.6, -309.5], fondo: 9, casas: [
    [9.2, 6.6, '#b9b2a4'], [9.2, 6.6, '#b9b2a4'], [7, 4.0, '#e6d3b8'], [7, 4.0, '#e6d3b8']] },
  // Juan Luzardo, acera norte, pasos 3-5
  { a: [-1109.0, -434.8], b: [-1069.8, -401.5], fondo: 9, casas: [
    [9.2, 6.6, '#f1eee7'], [9.2, 6.6, '#f1eee7'], [9.3, 6.6, '#f1eee7'], [9.3, 6.6, '#f1eee7'], [7.2, 6.6, '#f1eee7'], [7.2, 6.6, '#f1eee7']] },
  // Maracaibo, acera este, pasos 2-9
  { a: [-801.9, -1622.0], b: [-806.5, -1628.8], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8, 6.6, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // Maracaibo, acera este, paso 1
  { a: [-776.0, -1583.9], b: [-787.2, -1600.4], fondo: 9, casas: [
    [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7']] },
  // Tenique, acera este, pasos 1-8
  { a: [-681.9, -1186.7], b: [-645.1, -1135.5], fondo: 9, casas: [
    [4.5, 6.6, '#efe6c8'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [11.9, 6.6, '#f1eee7'], [12, 4.0, '#f1eee7'], [8.1, 4.0, '#e6d3b8'], [8.3, 6.6, '#f1eee7'], [6.4, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // Tenique, acera oeste, pasos 1-8
  { a: [-686.9, -1178.8], b: [-652.2, -1130.6], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7'], [8.6, 4.0, '#d9b996'], [8.6, 4.0, '#d9b996'], [11.9, 4.0, '#a9abad'], [12, 6.6, '#a9abad'], [8.1, 4.0, '#a9abad'], [8.3, 4.0, '#f1eee7'], [6.4, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // Tingafa, acera oeste, paso 3
  { a: [-593.4, -861.3], b: [-600.7, -870.8], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // Tingafa, acera oeste, paso 2
  { a: [-603.3, -874.4], b: [-594.3, -862.6], fondo: 9, casas: [
    [7.4, 6.6, '#efe6c8'], [7.4, 6.6, '#efe6c8']] },
  // de Juan Brito, acera sur, pasos 2-5
  { a: [-646.9, -314.7], b: [-693.2, -314.0], fondo: 9, casas: [
    [7.1, 6.6, '#f1eee7', { tienda: true }], [7.1, 6.6, '#f1eee7', { tienda: true }], [11.8, 6.6, '#f1eee7', { tienda: true }], [9.7, 6.6, '#f1eee7', { tienda: true }], [10.6, 6.6, '#f1eee7', { tienda: true }]] },
  // Doctor Juan Negrìn, acera sur, paso 2
  { a: [-218.4, 48.4], b: [-228.7, 39.3], fondo: 9, casas: [
    [13.7, 6.6, '#f1eee7', { tienda: true }]] },
  // Doctor Juan Negrìn, acera norte, paso 6
  { a: [-251.0, -10.4], b: [-243.2, -3.8], fondo: 9, casas: [
    [10.3, 9.4, '#e6d3b8', { tienda: true }]] },
  // Doctor Juan Negrìn, acera sur, pasos 7-11
  { a: [-253.0, 6.4], b: [-304.7, -37.4], fondo: 9, casas: [
    [13.1, 9.4, '#e6d3b8', { tienda: true }], [8.6, 9.4, '#e6d3b8', { tienda: true }], [8.6, 9.4, '#e6d3b8', { tienda: true }], [11.9, 4.0, '#f1eee7'], [12.2, 4.0, '#f1eee7'], [13.3, 4.0, '#efe6c8']] },
  // Doctor Juan Negrìn, acera norte, pasos 12-13
  { a: [-300.0, -46.2], b: [-317.6, -61.1], fondo: 9, casas: [
    [11.5, 9.4, '#f1eee7', { tienda: true }], [11.5, 9.4, '#f1eee7', { tienda: true }]] },
  // Doctor Juan Negrìn, acera sur, paso 14
  { a: [-328.6, -42.0], b: [-334.3, -46.8], fondo: 9, casas: [
    [7.3, 9.4, '#f1eee7', { tienda: true }]] },
  // Doctor Juan Negrìn, acera sur, pasos 16-18
  { a: [-348.9, -74.8], b: [-381.3, -102.4], fondo: 9, casas: [
    [6.8, 4.0, '#e4cfc9'], [11.2, 4.0, '#efe6c8'], [11.2, 6.6, '#f1eee7', { tienda: true }], [13.4, 4.0, '#f1eee7']] },
  // Doctor Juan Negrìn, acera sur, paso 19
  { a: [-389.4, -107.2], b: [-401.3, -117.5], fondo: 9, casas: [
    [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7']] },
  // Doctor Juan Negrìn, acera sur, pasos 20-22
  { a: [-401.2, -117.5], b: [-453.0, -161.2], fondo: 9, casas: [
    [10.3, 6.6, '#f1eee7', { tienda: true }], [9, 6.6, '#f1eee7'], [9, 6.6, '#f1eee7'], [9, 6.6, '#f1eee7'], [10.2, 6.6, '#f1eee7', { tienda: true }], [10.2, 6.6, '#f1eee7', { tienda: true }], [10.2, 6.6, '#f1eee7', { tienda: true }]] },
  // Doctor Juan Negrìn, acera norte, pasos 1-4
  { a: [-184.2, 52.1], b: [-229.9, 12.3], fondo: 9, casas: [
    [8.2, 6.6, '#f1eee7', { tienda: true }], [8.2, 6.6, '#f1eee7', { tienda: true }], [8.2, 6.6, '#f1eee7', { tienda: true }], [9.7, 9.4, '#e9c3a4'], [9.7, 9.4, '#e9c3a4'], [7.5, 9.4, '#e9c3a4', { tienda: true }], [7.5, 9.4, '#e9c3a4', { tienda: true }], [4.5, 0, B, { fondo: 16 }]] },
  // Doctor Juan Negrìn, acera norte, pasos 8-11
  { a: [-266.8, -18.3], b: [-297.2, -44.1], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7', { tienda: true }], [11.9, 4.0, '#f1eee7'], [12.2, 4.0, '#9d9890'], [11.9, 4.0, '#efe6c8']] },
  // Doctor Juan Negrìn, acera sur, pasos 12-13
  { a: [-306.3, -38.8], b: [-323.4, -53.3], fondo: 9, casas: [
    [11.5, 9.4, '#d9b996', { tienda: true }], [10.9, 9.4, '#d9b996']] },
  // Doctor Juan Negrìn, acera norte, paso 14
  { a: [-314.7, -58.5], b: [-328.2, -70.0], fondo: 9, casas: [
    [8.9, 6.6, '#a9abad', { tienda: true }], [8.9, 6.6, '#a9abad', { tienda: true }]] },
  // Doctor Juan Negrìn, acera norte, paso 16
  { a: [-335.4, -76.7], b: [-344.5, -84.5], fondo: 9, casas: [
    [12, 6.6, '#a9abad', { tienda: true }]] },
  // Doctor Juan Negrìn, acera norte, pasos 17-20
  { a: [-353.4, -91.6], b: [-393.8, -125.8], fondo: 9, casas: [
    [7.5, 6.6, '#d9b996', { tienda: true }], [7.5, 6.6, '#d9b996', { tienda: true }], [9.2, 6.6, '#e6d3b8'], [9.2, 6.6, '#e6d3b8'], [7.7, 6.6, '#a9abad'], [7.7, 6.6, '#a9abad'], [4.5, 6.6, '#efe6c8', { tienda: true }]] },
  // Avenida de Eugenio Rijo Rocha, acera oeste, pasos 1-2
  { a: [-635.3, -628.1], b: [-658.2, -656.7], fondo: 9, casas: [
    [8.2, 6.6, '#efe6c8', { tienda: true }], [8.2, 6.6, '#efe6c8', { tienda: true }], [8.2, 6.6, '#efe6c8', { tienda: true }], [11.9, 4.0, '#f1eee7']] },
  // Avenida de Eugenio Rijo Rocha, acera oeste, paso 3
  { a: [-666.9, -672.5], b: [-670.8, -677.7], fondo: 9, casas: [
    [6.5, 6.6, '#f1eee7']] },
  // Avenida de Eugenio Rijo Rocha, acera este, paso 4
  { a: [-668.3, -705.3], b: [-661.1, -695.7], fondo: 9, casas: [
    [12, 6.6, '#e6d3b8', { tienda: true }]] },
  // Avenida de Eugenio Rijo Rocha, acera este, pasos 1-2
  { a: [-620.2, -640.0], b: [-643.0, -668.4], fondo: 9, casas: [
    [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [11.5, 4.0, '#f1eee7']] },
  // Avenida de Eugenio Rijo Rocha, acera oeste, paso 4
  { a: [-688.6, -701.8], b: [-675.8, -684.7], fondo: 9, casas: [
    [10.7, 6.6, '#efe6c8', { tienda: true }], [10.7, 6.6, '#efe6c8', { tienda: true }]] },
  // Paraná, acera norte, paso 1
  { a: [-880.1, -1223.4], b: [-855.7, -1241.1], fondo: 9, casas: [
    [10.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7']] },
  // Paraná, acera norte, paso 2
  { a: [-855.8, -1241.3], b: [-862.7, -1236.2], fondo: 9, casas: [
    [8.5, 6.6, '#f1eee7']] },
  // de Zaragoza, acera oeste, pasos 3-6
  { a: [-655.4, -115.7], b: [-671.4, -146.3], fondo: 9, casas: [
    [9.8, 0, B, { fondo: 16 }], [9.6, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [7.7, 6.6, '#f1eee7']] },
  // de Zaragoza, acera este, paso 1
  { a: [-633.7, -94.5], b: [-637.6, -101.8], fondo: 9, casas: [
    [8.3, 6.6, '#a9abad']] },
  // de Zaragoza, acera este, pasos 2-7
  { a: [-637.7, -101.8], b: [-669.3, -161.9], fondo: 9, casas: [
    [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 6.6, '#f1eee7'], [7.6, 6.6, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [7.4, 6.6, '#efe6c8'], [9.9, 6.6, '#efe6c8', { tienda: true }], [10.7, 4.0, '#f1eee7']] },
  // de Luis de Guadarfia, acera norte, pasos 2-3
  { a: [-722.8, -902.5], b: [-731.9, -895.8], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // el Peral, acera norte, paso 7
  { a: [-896.9, -915.4], b: [-911.9, -905.4], fondo: 9, casas: [
    [9, 4.0, '#dd7d70', { tienda: true }], [9, 4.0, '#dd7d70', { tienda: true }]] },
  // el Antonio, acera sur, paso 1
  { a: [-408.2, -583.1], b: [-401.4, -587.8], fondo: 9, casas: [
    [8.2, 4.0, '#f1eee7']] },
  // de Cuenca, acera norte, pasos 1-4
  { a: [-288.7, -822.9], b: [-299.8, -815.1], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [15.2, 0, B, { fondo: 16 }], [9.7, 6.6, '#f1eee7'], [9.7, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // el Faustino, acera norte, paso 4
  { a: [-443.5, -845.7], b: [-435.0, -851.8], fondo: 9, casas: [
    [10.4, 6.6, '#f1eee7']] },
  // el Faustino, acera norte, paso 2
  { a: [-435.0, -851.8], b: [-444.6, -844.8], fondo: 9, casas: [
    [11.9, 4.0, '#f1eee7', { tienda: true }]] },
  // Gusa, acera este, paso 1
  { a: [-814.6, -541.2], b: [-796.3, -564.1], fondo: 9, casas: [
    [9.8, 6.6, '#9d9890'], [9.8, 6.6, '#9d9890'], [9.8, 6.6, '#9d9890']] },
  // de Santander, acera oeste, paso 2
  { a: [-605.3, -336.4], b: [-599.5, -342.9], fondo: 9, casas: [
    [8.6, 0, B, { fondo: 16 }]] },
  // de Santander, acera este, pasos 3-4
  { a: [-582.6, -346.1], b: [-573.4, -356.1], fondo: 9, casas: [
    [4.2, 6.6, '#9d9890'], [4.2, 4.0, '#f1eee7'], [5.2, 4.0, '#f1eee7']] },
  // de Santander, acera oeste, pasos 5-6
  { a: [-595.6, -346.9], b: [-579.1, -364.9], fondo: 9, casas: [
    [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7']] },
  // de Santander, acera este, paso 1
  { a: [-605.9, -306.6], b: [-596.3, -317.4], fondo: 9, casas: [
    [7.2, 9.4, '#f1eee7'], [7.2, 9.4, '#f1eee7']] },
  // de Santander, acera este, paso 2
  { a: [-596.9, -329.2], b: [-591.2, -335.5], fondo: 9, casas: [
    [8.5, 4.0, '#f1eee7', { tienda: true }]] },
  // de Santander, acera oeste, pasos 3-4
  { a: [-590.0, -353.0], b: [-579.1, -364.9], fondo: 9, casas: [
    [8.4, 6.6, '#e6d3b8'], [7.8, 4.0, '#e6d3b8', { tienda: true }]] },
  // de Santander, acera este, paso 5
  { a: [-586.3, -341.5], b: [-573.1, -355.8], fondo: 9, casas: [
    [9.7, 4.0, '#f1eee7', { tienda: true }], [9.7, 4.0, '#f1eee7', { tienda: true }]] },
  // Yagabo, acera sur, pasos 9-11
  { a: [-946.4, 114.0], b: [-1004.7, 93.0], fondo: 9, casas: [
    [10.1, 9.4, '#efe6c8'], [10.1, 9.4, '#efe6c8'], [10.3, 9.4, '#efe6c8'], [10.3, 9.4, '#efe6c8'], [10.6, 9.4, '#efe6c8'], [10.6, 9.4, '#efe6c8']] },
  // Yagabo, acera norte, paso 2
  { a: [-795.4, 154.0], b: [-801.2, 151.9], fondo: 9, casas: [
    [6.2, 9.4, '#efe6c8']] },
  // Yagabo, acera norte, paso 4
  { a: [-838.2, 137.2], b: [-844.0, 135.1], fondo: 9, casas: [
    [6.2, 9.4, '#efe6c8']] },
  // Yagabo, acera norte, pasos 6-7
  { a: [-887.3, 120.4], b: [-920.0, 108.4], fondo: 9, casas: [
    [12.9, 6.6, '#efe6c8', { tienda: true }], [11, 6.6, '#efe6c8', { tienda: true }], [11, 6.6, '#efe6c8', { tienda: true }]] },
  // Yagabo, acera norte, paso 11
  { a: [-975.3, 82.5], b: [-997.6, 74.4], fondo: 9, casas: [
    [7.9, 4.0, '#f0dd96'], [7.9, 4.0, '#f0dd96'], [7.9, 4.0, '#f0dd96']] },
  // de Juan Ramón Jiménez, acera oeste, pasos 1-2
  { a: [-846.9, -818.0], b: [-855.9, -844.6], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // de Juan Ramón Jiménez, acera oeste, paso 3
  { a: [-852.5, -845.0], b: [-850.9, -835.0], fondo: 9, casas: [
    [10.2, 4.0, '#f1eee7']] },
  // de Juan Ramón Jiménez, acera oeste, paso 4
  { a: [-864.6, -868.8], b: [-863.0, -859.5], fondo: 9, casas: [
    [9.4, 4.0, '#f1eee7']] },
  // los Andes, acera este, paso 4
  { a: [-879.6, -1223.4], b: [-890.1, -1236.5], fondo: 9, casas: [
    [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // los Andes, acera este, paso 7
  { a: [-879.6, -1223.4], b: [-890.1, -1236.5], fondo: 9, casas: [
    [16.7, 0, B, { fondo: 16 }]] },
  // de Bolivia, acera oeste, paso 1
  { a: [-676.6, -170.3], b: [-685.5, -188.3], fondo: 9, casas: [
    [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8']] },
  // de Bolivia, acera este, pasos 2-4
  { a: [-674.4, -187.4], b: [-694.6, -228.3], fondo: 9, casas: [
    [8.4, 6.6, '#efe6c8'], [8.4, 6.6, '#efe6c8'], [14, 6.6, '#e6d3b8'], [7.4, 4.0, '#f1eee7', { tienda: true }], [7.4, 4.0, '#f1eee7', { tienda: true }]] },
  // de Bolivia, acera oeste, paso 5
  { a: [-696.2, -210.8], b: [-704.9, -228.4], fondo: 9, casas: [
    [9.9, 4.0, '#f1eee7', { tienda: true }], [9.9, 4.0, '#f1eee7', { tienda: true }]] },
  // de Bolivia, acera este, paso 1
  { a: [-668.0, -175.4], b: [-676.6, -192.8], fondo: 9, casas: [
    [9.7, 6.6, '#e9c3a4', { tienda: true }], [9.7, 6.6, '#e9c3a4', { tienda: true }]] },
  // de Bolivia, acera oeste, pasos 2-4
  { a: [-682.6, -183.4], b: [-704.9, -228.4], fondo: 9, casas: [
    [8.4, 6.6, '#e9c3a4'], [8.4, 6.6, '#e9c3a4'], [14, 6.6, '#e9c3a4', { tienda: true }], [9.7, 6.6, '#e6d3b8'], [9.7, 6.6, '#e6d3b8']] },
  // de Bolivia, acera este, paso 5
  { a: [-688.0, -214.9], b: [-694.6, -228.3], fondo: 9, casas: [
    [7.5, 4.0, '#e6d3b8', { tienda: true }], [7.5, 4.0, '#e6d3b8', { tienda: true }]] },
  // de la Isla Margarita, acera norte, paso 1
  { a: [-755.9, -1597.6], b: [-775.6, -1583.4], fondo: 9, casas: [
    [8.1, 6.6, '#efe6c8'], [8.1, 6.6, '#efe6c8'], [8.1, 6.6, '#efe6c8']] },
  // de Antonio Nieves Santos Taxista, acera este, pasos 2-4
  { a: [-771.7, -313.2], b: [-784.4, -289.7], fondo: 9, casas: [
    [10.2, 6.6, '#efe6c8', { tienda: true }], [9.7, 6.6, '#efe6c8'], [6.9, 6.6, '#efe6c8']] },
  // Agustín Espinosa, acera norte, paso 2
  { a: [-1364.0, -38.9], b: [-1383.3, -35.8], fondo: 9, casas: [
    [9.8, 6.6, '#f1eee7'], [9.8, 6.6, '#f1eee7']] },
  // de Antonio Bermúdez, acera este, paso 2
  { a: [-1312.9, 32.4], b: [-1314.8, 25.8], fondo: 9, casas: [
    [6.8, 6.6, '#a9abad']] },
  // Avenida de Hernández Pacheco, acera oeste, paso 1
  { a: [-908.5, -566.1], b: [-897.2, -579.5], fondo: 9, casas: [
    [8.8, 4.0, '#f1eee7', { tienda: true }], [8.8, 4.0, '#f1eee7', { tienda: true }]] },
  // Avenida de Hernández Pacheco, acera este, paso 1
  { a: [-900.6, -557.2], b: [-888.1, -571.9], fondo: 9, casas: [
    [9.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7']] },
  // el Vicente, acera sur, paso 1
  { a: [-597.1, -1008.9], b: [-591.5, -1012.9], fondo: 9, casas: [
    [6.9, 6.6, '#f1eee7']] },
  // de Álvarez Rixo, acera este, paso 1
  { a: [-534.9, -747.0], b: [-523.9, -731.5], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7']] },
  // de Álvarez Rixo, acera oeste, paso 1
  { a: [-543.1, -741.0], b: [-532.1, -725.6], fondo: 9, casas: [
    [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7']] },
  // Timple, acera oeste, paso 1
  { a: [-1216.8, -201.7], b: [-1214.2, -188.1], fondo: 9, casas: [
    [13.8, 6.6, '#f1eee7']] },
  // Timple, acera oeste, paso 2
  { a: [-1213.4, -181.8], b: [-1210.8, -168.2], fondo: 9, casas: [
    [13.8, 6.6, '#f1eee7']] },
  // Timple, acera oeste, pasos 3-4
  { a: [-1209.3, -162.6], b: [-1206.7, -149.0], fondo: 9, casas: [
    [6.8, 6.6, '#f1eee7'], [7, 6.6, '#f1eee7']] },
  // Timple, acera oeste, pasos 5-6
  { a: [-1205.5, -141.3], b: [-1202.9, -127.7], fondo: 9, casas: [
    [5.6, 6.6, '#f1eee7'], [8.2, 6.6, '#f1eee7']] },
  // Timple, acera oeste, pasos 7-8
  { a: [-1201.8, -122.5], b: [-1199.2, -108.9], fondo: 9, casas: [
    [6.5, 6.6, '#f1eee7'], [7.3, 6.6, '#f1eee7']] },
  // Timple, acera oeste, pasos 9-10
  { a: [-1198.0, -102.8], b: [-1195.4, -89.2], fondo: 9, casas: [
    [6.5, 6.6, '#f1eee7'], [7.3, 6.6, '#f1eee7']] },
  // Timple, acera oeste, pasos 11-12
  { a: [-1194.3, -83.1], b: [-1191.7, -69.5], fondo: 9, casas: [
    [6.6, 6.6, '#f1eee7'], [7.3, 6.6, '#f1eee7']] },
  // Timple, acera oeste, paso 13
  { a: [-1189.1, -58.1], b: [-1186.7, -44.4], fondo: 9, casas: [
    [13.9, 6.6, '#f1eee7']] },
  // de Manuel José Álvarez, acera oeste, paso 1
  { a: [-475.4, -746.4], b: [-487.9, -764.1], fondo: 9, casas: [
    [10.9, 4.0, '#f1eee7'], [10.9, 4.0, '#f1eee7']] },
  // de Manuel José Álvarez, acera este, paso 1
  { a: [-467.4, -755.4], b: [-478.3, -770.9], fondo: 9, casas: [
    [9.5, 6.6, '#a9abad'], [9.5, 6.6, '#a9abad']] },
  // del Alcalde Lorenzo Cabrera, acera norte, pasos 1-2
  { a: [-693.2, -652.6], b: [-666.9, -672.6], fondo: 9, casas: [
    [10.4, 9.4, '#e9c3a4', { tienda: true }], [10.4, 9.4, '#e9c3a4', { tienda: true }], [12.3, 6.6, '#f1eee7']] },
  // Bernegal, acera este, paso 1
  { a: [-534.3, -267.3], b: [-546.1, -254.2], fondo: 9, casas: [
    [8.8, 9.4, '#f1eee7', { tienda: true }], [8.8, 9.4, '#f1eee7', { tienda: true }]] },
  // la Pinta, acera este, pasos 2-3
  { a: [-698.3, -603.2], b: [-703.5, -610.1], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // el Forito, acera norte, paso 2
  { a: [-1296.1, -242.6], b: [-1278.8, -248.0], fondo: 9, casas: [
    [9, 4.0, '#f1eee7'], [9, 4.0, '#f1eee7']] },
  // el Forito, acera sur, paso 2
  { a: [-1292.0, -232.6], b: [-1274.0, -238.2], fondo: 9, casas: [
    [9.4, 6.6, '#efe6c8'], [9.4, 6.6, '#efe6c8']] },
  // el Forito, acera norte, paso 3
  { a: [-1278.8, -247.9], b: [-1284.9, -246.0], fondo: 9, casas: [
    [6.4, 4.0, '#f1eee7']] },
  // Tampico, acera norte, pasos 1-6
  { a: [-782.4, -285.5], b: [-738.9, -274.0], fondo: 9, casas: [
    [4.5, 9.4, '#efe6c8'], [4.5, 9.4, '#efe6c8'], [8.1, 9.4, '#efe6c8'], [9.7, 6.6, '#a9abad'], [9.9, 9.4, '#efe6c8'], [13.7, 9.4, '#efe6c8', { tienda: true }]] },
  // Tampico, acera sur, paso 1
  { a: [-782.2, -274.7], b: [-775.2, -272.8], fondo: 9, casas: [
    [7.3, 9.4, '#efe6c8']] },
  // Tampico, acera sur, paso 2
  { a: [-789.2, -276.6], b: [-782.2, -274.8], fondo: 9, casas: [
    [7.3, 6.6, '#f1eee7']] },
  // Tampico, acera sur, paso 3
  { a: [-782.2, -274.7], b: [-775.2, -272.8], fondo: 9, casas: [
    [7.3, 6.6, '#f1eee7']] },
  // Tampico, acera sur, paso 4
  { a: [-775.2, -272.8], b: [-765.5, -270.3], fondo: 9, casas: [
    [10, 6.6, '#f1eee7']] },
  // Tampico, acera sur, pasos 5-7
  { a: [-763.6, -269.7], b: [-732.1, -261.4], fondo: 9, casas: [
    [9.1, 6.6, '#efe6c8'], [11.2, 6.6, '#efe6c8', { tienda: true }], [12.3, 6.6, '#a9abad']] },
  // de Venezuela, acera este, pasos 6-8
  { a: [-812.5, -249.0], b: [-813.8, -238.8], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7', { tienda: true }], [6, 6.6, '#f1eee7', { tienda: true }]] },
  // de Venezuela, acera oeste, paso 1
  { a: [-821.9, -242.6], b: [-827.5, -220.2], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7']] },
  // de Venezuela, acera este, pasos 3-9
  { a: [-814.7, -227.9], b: [-812.1, -249.0], fondo: 9, casas: [
    [11.4, 6.6, '#f1eee7', { tienda: true }], [4.5, 6.6, '#f1eee7', { tienda: true }], [4.5, 6.6, '#f1eee7', { tienda: true }], [9.8, 6.6, '#f1eee7', { tienda: true }]] },
  // de Pamplona, acera norte, paso 6
  { a: [-531.6, -1129.9], b: [-514.3, -1142.5], fondo: 9, casas: [
    [10.7, 6.6, '#efe6c8'], [10.7, 6.6, '#efe6c8']] },
  // de Pamplona, acera norte, pasos 2-3
  { a: [-470.6, -1164.2], b: [-482.0, -1155.4], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7'], [6.5, 4.0, '#f1eee7']] },
  // Paseo Ana Suárez, acera norte, paso 1
  { a: [-610.7, -964.2], b: [-600.2, -958.4], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // Paseo Ana Suárez, acera norte, paso 2
  { a: [-588.9, -952.0], b: [-600.2, -958.2], fondo: 9, casas: [
    [12.9, 6.6, '#f1eee7']] },
  // de Carlos V, acera norte, pasos 6-8
  { a: [-1699.6, -264.7], b: [-1679.6, -268.1], fondo: 9, casas: [
    [7.7, 6.6, '#efe6c8'], [7.8, 4.0, '#f1eee7'], [4.8, 4.0, '#f1eee7']] },
  // de Carlos V, acera sur, pasos 2-3
  { a: [-1747.4, -237.8], b: [-1727.6, -241.2], fondo: 9, casas: [
    [11.6, 6.6, '#efe6c8'], [8.4, 4.0, '#f1eee7']] },
  // de Carlos V, acera norte, pasos 13-15
  { a: [-1653.2, -272.7], b: [-1624.6, -277.4], fondo: 9, casas: [
    [11.6, 6.6, '#f1eee7', { tienda: true }], [9.4, 4.0, '#e2c079', { tienda: true }], [8, 4.0, '#f1eee7']] },
  // Lope de Vega, acera este, pasos 1-3
  { a: [-753.9, -885.9], b: [-754.9, -894.9], fondo: 9, casas: [
    [8.9, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7']] },
  // Lope de Vega, acera este, paso 5
  { a: [-748.7, -888.4], b: [-756.9, -899.3], fondo: 9, casas: [
    [13.6, 6.6, '#f1eee7']] },
  // de Madrid, acera este, paso 1
  { a: [-715.7, -1017.4], b: [-720.0, -1025.1], fondo: 9, casas: [
    [8.8, 4.0, '#f1eee7']] },
  // el Valbanera, acera oeste, pasos 2-3
  { a: [-896.6, -748.6], b: [-903.5, -737.7], fondo: 9, casas: [
    [6.8, 4.0, '#f1eee7'], [6.1, 4.0, '#f1eee7']] },
  // el Valbanera, acera oeste, paso 1
  { a: [-878.6, -777.2], b: [-886.3, -765.0], fondo: 9, casas: [
    [7.2, 4.0, '#9d9890'], [7.2, 4.0, '#9d9890']] },
  // Monseñor Óscar Romero, acera oeste, pasos 2-3
  { a: [-507.1, -689.6], b: [-488.4, -664.8], fondo: 9, casas: [
    [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7']] },
  // Monseñor Óscar Romero, acera este, paso 4
  { a: [-475.0, -660.2], b: [-480.5, -667.2], fondo: 9, casas: [
    [8.9, 4.0, '#f1eee7']] },
  // de Tinguafaya, acera este, paso 1
  { a: [-728.1, -1302.4], b: [-726.1, -1282.7], fondo: 9, casas: [
    [9.9, 6.6, '#efe6c8'], [9.9, 6.6, '#efe6c8']] },
  // de Tinguafaya, acera oeste, paso 1
  { a: [-747.8, -1300.6], b: [-747.0, -1293.7], fondo: 9, casas: [
    [7, 6.6, '#f1eee7', { tienda: true }]] },
  // ===== TITERROY, repaso (Version 182): la otra copia de la carpeta, la de Downloads sin «Lava Game», =====
  // ===== que tiene 157 pasos que no estaban en la primera. Van despues: recortan sobre lo ya puesto arriba =====
  // del Doctor Severo Ochoa, acera oeste, paso 19
  { a: [-846.6, -484.9], b: [-854.1, -476.0], fondo: 9, casas: [
    [11.6, 4.0, '#f1eee7']] },
  // México, acera oeste, pasos 18-24
  { a: [-651.0, 112.7], b: [-669.3, 77.7], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7'], [12.1, 6.6, '#f1eee7'], [10.4, 6.6, '#f1eee7'], [7, 6.6, '#f1eee7'], [7, 6.6, '#f1eee7'], [13.7, 6.6, '#f1eee7'], [9.7, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7', { tienda: true }]] },
  // México, acera este, pasos 17-24
  { a: [-622.5, 144.7], b: [-650.6, 91.1], fondo: 9, casas: [
    [7.6, 4.0, '#f1eee7', { tienda: true }], [13.5, 4.0, '#f1eee7', { tienda: true }], [12.1, 4.0, '#f1eee7'], [10.4, 4.0, '#f1eee7', { tienda: true }], [7, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7'], [13.7, 4.0, '#d9b996'], [9.7, 4.0, '#e6d3b8'], [4.5, 4.0, '#f1eee7']] },
  // de Toledo, acera este, paso 7
  { a: [-963.6, -1504.3], b: [-953.6, -1490.8], fondo: 9, casas: [
    [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // la Pardela, acera sur, paso 10
  { a: [-598.8, -1305.8], b: [-592.4, -1311.9], fondo: 9, casas: [
    [8.8, 4.0, '#f1eee7']] },
  // de Vicente Guerra, acera norte, pasos 8-10
  { a: [-231.9, -663.2], b: [-183.3, -694.4], fondo: 9, casas: [
    [8.9, 6.6, '#f1eee7'], [8.9, 6.6, '#f1eee7'], [8.9, 6.6, '#f1eee7'], [11.2, 4.0, '#f1eee7'], [11.2, 4.0, '#f1eee7'], [4.3, 4.0, '#f1eee7'], [4.3, 0, B, { fondo: 16 }]] },
  // de Vicente Guerra, acera sur, pasos 8-10
  { a: [-232.8, -649.6], b: [-169.2, -690.6], fondo: 9, casas: [
    [8.7, 6.6, '#f1eee7'], [8.7, 6.6, '#f1eee7'], [8.7, 6.6, '#f1eee7'], [8.7, 6.6, '#f1eee7'], [11.2, 6.6, '#f1eee7'], [11.2, 6.6, '#f1eee7'], [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7']] },
  // del Fray Mendo de Viedma, acera sur, pasos 9-16
  { a: [-760.4, -825.6], b: [-704.3, -867.0], fondo: 9, casas: [
    [6.4, 4.0, '#e6d3b8'], [8.5, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#a9abad'], [8, 4.0, '#f1eee7'], [8, 4.0, '#a9abad'], [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7']] },
  // del Fray Mendo de Viedma, acera norte, paso 17
  { a: [-717.4, -869.8], b: [-710.3, -875.0], fondo: 9, casas: [
    [8.8, 4.0, '#efe6c8']] },
  // del Fray Mendo de Viedma, acera norte, pasos 11-16
  { a: [-756.3, -841.0], b: [-710.3, -875.0], fondo: 9, casas: [
    [10.5, 4.0, '#d9b996'], [8, 6.6, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#a9abad'], [7.4, 4.0, '#a9abad'], [7.4, 4.0, '#a9abad']] },
  // del Fray Mendo de Viedma, acera sur, paso 17
  { a: [-711.2, -861.5], b: [-704.1, -866.8], fondo: 9, casas: [
    [8.9, 4.0, '#a9abad']] },
  // Tinamala, acera norte, paso 7
  { a: [-591.6, -789.2], b: [-582.0, -796.4], fondo: 9, casas: [
    [12, 4.0, '#efe6c8']] },
  // Tinamala, acera norte, paso 4
  { a: [-536.9, -828.5], b: [-546.1, -821.8], fondo: 9, casas: [
    [11.4, 4.0, '#f1eee7']] },
  // Tinamala, acera norte, paso 5
  { a: [-564.3, -809.5], b: [-572.6, -803.4], fondo: 9, casas: [
    [10.3, 4.0, '#e4cfc9']] },
  // Tinamala, acera sur, pasos 7-8
  { a: [-576.1, -786.5], b: [-598.8, -769.4], fondo: 9, casas: [
    [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [12.4, 4.0, '#f1eee7']] },
  // Lebrillo, acera norte, pasos 9-11
  { a: [-523.5, -311.6], b: [-472.3, -301.3], fondo: 9, casas: [
    [9.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // Lebrillo, acera sur, pasos 9-11
  { a: [-510.8, -299.1], b: [-474.2, -291.8], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7', { tienda: true }], [8.1, 6.6, '#f1eee7', { tienda: true }], [8.4, 6.6, '#efe6c8'], [8.4, 6.6, '#efe6c8']] },
  // de Santa Teresa de Jesús, acera norte, paso 12
  { a: [-811.9, -257.6], b: [-794.4, -255.9], fondo: 9, casas: [
    [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7']] },
  // de Santa Teresa de Jesús, acera norte, paso 14
  { a: [-777.5, -254.0], b: [-768.0, -253.1], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7']] },
  // de Santa Teresa de Jesús, acera sur, pasos 12-14
  { a: [-803.2, -247.8], b: [-771.3, -244.5], fondo: 9, casas: [
    [7.1, 6.6, '#f1eee7', { tienda: true }], [7.1, 6.6, '#f1eee7', { tienda: true }], [11.3, 6.6, '#f1eee7'], [6.8, 4.0, '#f1eee7']] },
  // Gaire, acera este, paso 5
  { a: [-867.4, -670.1], b: [-863.1, -675.3], fondo: 9, casas: [
    [6.8, 4.0, '#f1eee7']] },
  // Sorondongo, acera norte, paso 5
  { a: [-1265.9, 46.8], b: [-1280.6, 49.8], fondo: 9, casas: [
    [7.5, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7']] },
  // Tingafa, acera este, paso 5
  { a: [-579.3, -854.5], b: [-567.6, -839.8], fondo: 9, casas: [
    [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7']] },
  // Tingafa, acera este, paso 7
  { a: [-556.6, -836.4], b: [-546.2, -821.8], fondo: 9, casas: [
    [18, 0, B, { fondo: 16 }]] },
  // de la Princesa Artiaga, acera oeste, pasos 3-5
  { a: [-801.0, -1672.2], b: [-782.2, -1645.2], fondo: 9, casas: [
    [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [9, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7']] },
  // de la Princesa Artiaga, acera sur, paso 7
  { a: [-771.9, -1624.4], b: [-763.4, -1617.1], fondo: 9, casas: [
    [11.2, 6.6, '#f1eee7']] },
  // Agustín Espinosa, acera sur, paso 19
  { a: [-1572.9, 19.0], b: [-1583.2, 20.6], fondo: 9, casas: [
    [10.5, 6.6, '#f1eee7']] },
  // Agustín Espinosa, acera norte, paso 3
  { a: [-1383.9, -38.9], b: [-1397.0, -36.8], fondo: 9, casas: [
    [13.3, 6.6, '#f1eee7']] },
  // Agustín Espinosa, acera norte, paso 23
  { a: [-1656.2, 10.3], b: [-1666.5, 11.9], fondo: 9, casas: [
    [10.4, 0, B, { fondo: 16 }]] },
  // Tampico, acera sur, paso 1
  { a: [-805.4, -280.6], b: [-789.2, -276.7], fondo: 9, casas: [
    [8.3, 6.6, '#f1eee7'], [8.3, 6.6, '#f1eee7']] },
  // Tampico, acera sur, paso 7
  { a: [-732.0, -260.9], b: [-723.4, -257.7], fondo: 9, casas: [
    [9.1, 6.6, '#f1eee7', { tienda: true }]] },
  // ===== ARGANA BAJA (carpeta argana_baja), Version 186: la copia de Downloads sin «Lava Game» =====
  // de Isaac Viera, acera este, pasos 1-6
  { a: [-1820.9, -901.3], b: [-1761.6, -986.8], fondo: 9, casas: [
    [7.7, 6.6, '#9d9890'], [7.7, 6.6, '#9d9890'], [7.7, 6.6, '#9d9890'], [7.5, 6.6, '#9d9890'], [7.5, 6.6, '#9d9890'], [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8.1, 6.6, '#f1eee7', { tienda: true }], [8.1, 6.6, '#f1eee7', { tienda: true }], [7, 4.0, '#f1eee7']] },
  // de Alfonso XII, acera norte, paso 2
  { a: [-1655.4, -801.6], b: [-1650.0, -804.3], fondo: 9, casas: [
    [6, 6.6, '#dd7d70']] },
  // de Alfonso XII, acera norte, paso 6
  { a: [-1589.1, -825.2], b: [-1578.6, -831.0], fondo: 9, casas: [
    [12, 4.0, '#e6d3b8']] },
  // de Alfonso XII, acera norte, paso 12
  { a: [-1529.4, -856.9], b: [-1519.0, -862.6], fondo: 9, casas: [
    [11.8, 4.0, '#f1eee7']] },
  // de Juana de Arco, acera sur, paso 5
  { a: [-1458.8, -84.2], b: [-1451.9, -86.4], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7', { tienda: true }]] },
  // de Juana de Arco, acera sur, paso 6
  { a: [-1462.2, -73.5], b: [-1456.0, -75.5], fondo: 9, casas: [
    [6.5, 4.0, '#f1eee7']] },
  // el Rápido, acera oeste, paso 2
  { a: [-2002.8, -1286.9], b: [-1985.2, -1305.9], fondo: 9, casas: [
    [8.6, 6.6, '#f1eee7'], [8.6, 6.6, '#f1eee7'], [8.6, 6.6, '#f1eee7']] },
  // el Rápido, acera este, paso 2
  { a: [-1989.5, -1285.5], b: [-1980.2, -1295.5], fondo: 9, casas: [
    [13.6, 4.0, '#f1eee7']] },
  // de Luisa Linares, acera sur, paso 1
  { a: [-1577.2, -834.1], b: [-1592.2, -843.1], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7']] },
  // Liria, acera norte, paso 1
  { a: [-1648.4, -798.4], b: [-1670.0, -811.1], fondo: 9, casas: [
    [8.4, 4.0, '#efe6c8'], [8.4, 4.0, '#efe6c8'], [8.4, 4.0, '#efe6c8']] },
  // Liria, acera norte, paso 10
  { a: [-1766.3, -868.4], b: [-1777.1, -874.7], fondo: 9, casas: [
    [12.6, 6.6, '#f1eee7']] },
  // Mararía, acera sur, paso 5
  { a: [-1716.3, -785.8], b: [-1708.2, -781.4], fondo: 9, casas: [
    [9.2, 6.6, '#f1eee7']] },
  // el Islote de Fermina, acera oeste, paso 1
  { a: [-1626.1, -286.3], b: [-1629.0, -305.7], fondo: 9, casas: [
    [9.8, 6.6, '#efe6c8'], [9.8, 6.6, '#efe6c8']] },
  // el Islote de Fermina, acera oeste, paso 2
  { a: [-1628.4, -305.7], b: [-1630.0, -316.4], fondo: 9, casas: [
    [10.8, 4.0, '#f1eee7']] },
  // el Islote de Fermina, acera este, paso 1
  { a: [-1614.5, -289.0], b: [-1616.0, -299.6], fondo: 9, casas: [
    [10.7, 4.0, '#f1eee7']] },
  // el Islote de Fermina, acera oeste, paso 3
  { a: [-1630.0, -316.4], b: [-1628.4, -305.7], fondo: 9, casas: [
    [10.8, 0, B, { fondo: 16 }]] },
  // de Juan II, acera este, paso 8
  { a: [-1657.1, -301.8], b: [-1656.0, -294.0], fondo: 9, casas: [
    [7.9, 6.6, '#f0dd96']] },
  // de Jesús Soto Morales, acera sur, paso 11
  { a: [-1631.2, -913.5], b: [-1637.2, -917.9], fondo: 9, casas: [
    [7.4, 0, B, { fondo: 16 }]] },
  // de Jesús Soto Morales, acera sur, paso 12
  { a: [-1608.8, -902.5], b: [-1623.4, -913.1], fondo: 9, casas: [
    [9, 6.6, '#e6d3b8'], [9, 6.6, '#e6d3b8']] },
  // los Ancones, acera norte, paso 2
  { a: [-1895.3, -970.0], b: [-1883.4, -971.7], fondo: 9, casas: [
    [12, 6.6, '#f1eee7']] },
  // Salazones, acera sur, pasos 2-3
  { a: [-1935.1, -1072.0], b: [-1907.6, -1070.5], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7']] },
  // Salazones, acera sur, pasos 6-7
  { a: [-1855.5, -1068.3], b: [-1849.4, -1068.0], fondo: 9, casas: [
    [5.7, 6.6, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // Salazones, acera sur, pasos 4-5
  { a: [-1911.9, -1071.0], b: [-1875.8, -1069.0], fondo: 9, casas: [
    [9, 6.6, '#e6d3b8'], [9, 6.6, '#e6d3b8'], [9, 6.6, '#e6d3b8'], [9, 6.6, '#e6d3b8']] },
  // Taro, acera oeste, pasos 16-17
  { a: [-1645.3, -696.2], b: [-1658.1, -714.2], fondo: 9, casas: [
    [9.5, 6.6, '#f1eee7', { tienda: true }], [12.5, 6.6, '#f1eee7']] },
  // Taro, acera oeste, pasos 19-20
  { a: [-1663.2, -723.0], b: [-1687.9, -761.8], fondo: 9, casas: [
    [10.3, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7']] },
  // Islote del Quemado, acera oeste, paso 1
  { a: [-1691.9, 53.6], b: [-1693.9, 39.5], fondo: 9, casas: [
    [7.1, 6.6, '#efe6c8'], [7.1, 6.6, '#efe6c8']] },
  // Islote del Quemado, acera este, paso 1
  { a: [-1681.1, 51.2], b: [-1683.3, 36.5], fondo: 9, casas: [
    [7.4, 6.6, '#e6d3b8'], [7.4, 6.6, '#e6d3b8']] },
  // Islote del Quemado, acera este, paso 3
  { a: [-1687.0, 14.5], b: [-1689.9, -2.8], fondo: 9, casas: [
    [8.8, 6.6, '#efe6c8'], [8.8, 6.6, '#efe6c8']] },
  // de Eduardo Martinón Tresguerras, acera norte, paso 3
  { a: [-1859.3, -1021.3], b: [-1849.0, -1020.7], fondo: 9, casas: [
    [10.3, 4.0, '#f1eee7']] },
  // de Eduardo Martinón Tresguerras, acera sur, pasos 2-4
  { a: [-1871.5, -1011.5], b: [-1859.5, -1010.8], fondo: 9, casas: [
    [12.7, 4.0, '#e2c079'], [4.5, 4.0, '#e2c079'], [4.5, 4.0, '#e2c079']] },
  // Berruguete, acera oeste, paso 1
  { a: [-1560.2, -890.3], b: [-1552.7, -902.7], fondo: 9, casas: [
    [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7']] },
  // de Hernán Cortés, acera este, paso 3
  { a: [-1769.6, 19.8], b: [-1769.9, 7.0], fondo: 9, casas: [
    [12.8, 6.6, '#d9b996']] },
  // ===== VALTERRA (carpeta valterra), Version 186: la copia de Downloads sin «Lava Game» =====
  // la Añaza, acera sur, pasos 1-3
  { a: [657.0, -25.4], b: [631.3, -46.3], fondo: 9, casas: [
    [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7']] },
  // la Añaza, acera sur, paso 5
  { a: [623.3, -53.9], b: [611.9, -63.4], fondo: 9, casas: [
    [7.4, 6.6, '#f1eee7'], [7.4, 6.6, '#f1eee7']] },
  // la Añaza, acera norte, paso 6
  { a: [610.2, -78.1], b: [625.4, -65.4], fondo: 9, casas: [
    [9.9, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7']] },
  // la Añaza, acera norte, paso 5
  { a: [625.4, -65.3], b: [618.4, -71.1], fondo: 9, casas: [
    [9.1, 4.0, '#f1eee7']] },
  // la Añaza, acera sur, paso 6
  { a: [603.6, -70.2], b: [612.8, -62.5], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // del Conde de Niebla, acera sur, paso 1
  { a: [-27.4, -182.7], b: [-42.8, -194.1], fondo: 9, casas: [
    [9.6, 6.6, '#e9c3a4'], [9.6, 6.6, '#e9c3a4']] },
  // la Sotileza, acera este, pasos 1-2
  { a: [237.7, -371.8], b: [229.6, -334.3], fondo: 9, casas: [
    [11.6, 6.6, '#e9c3a4'], [11.6, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7']] },
  // la Sotileza, acera este, pasos 6-10
  { a: [205.4, -251.6], b: [172.8, -143.2], fondo: 9, casas: [
    [9, 4.0, '#f1eee7'], [9, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [5.9, 4.0, '#f1eee7'], [5.9, 6.6, '#e6d3b8'], [8.6, 6.6, '#e6d3b8'], [8.6, 6.6, '#e6d3b8']] },
  // la Sotileza, acera oeste, pasos 5-7
  { a: [197.6, -258.3], b: [187.2, -223.9], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7'], [13.5, 4.0, '#f1eee7'], [13.8, 0, B, { fondo: 16 }]] },
  // la Sotileza, acera oeste, pasos 8-10
  { a: [174.4, -180.1], b: [165.3, -150.0], fondo: 9, casas: [
    [6.7, 6.6, '#f1eee7'], [11.9, 4.0, '#f1eee7'], [13, 6.6, '#f1eee7']] },
  // de Tarragona, acera oeste, paso 1
  { a: [328.3, -240.6], b: [323.9, -251.7], fondo: 9, casas: [
    [12, 6.6, '#f1eee7', { tienda: true }]] },
  // de Tarragona, acera oeste, pasos 5-6
  { a: [287.3, -343.4], b: [280.6, -360.3], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [7.7, 6.6, '#d9b996', { tienda: true }], [7.7, 6.6, '#d9b996', { tienda: true }]] },
  // de Tarragona, acera oeste, pasos 9-11
  { a: [248.5, -447.3], b: [244.6, -457.4], fondo: 9, casas: [
    [4.5, 4.0, '#a9abad'], [23.6, 0, B, { fondo: 16 }], [4.5, 4.0, '#f1eee7', { tienda: true }]] },
  // de Tarragona, acera este, pasos 2-5
  { a: [320.8, -284.4], b: [294.1, -353.2], fondo: 9, casas: [
    [13.6, 6.6, '#f1eee7'], [8.7, 6.6, '#f1eee7', { tienda: true }], [8.7, 6.6, '#f1eee7', { tienda: true }], [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7', { tienda: true }], [8, 4.0, '#f1eee7', { tienda: true }], [8, 4.0, '#f1eee7', { tienda: true }]] },
  // de Tarragona, acera este, pasos 9-10
  { a: [265.6, -427.6], b: [248.0, -472.7], fondo: 9, casas: [
    [10.6, 4.0, '#f1eee7', { tienda: true }], [10.6, 4.0, '#f1eee7', { tienda: true }], [9.1, 4.0, '#f1eee7', { tienda: true }], [9.1, 4.0, '#f1eee7', { tienda: true }], [9.1, 4.0, '#f1eee7', { tienda: true }]] },
  // la Rosa, acera este, pasos 2-5
  { a: [367.6, -323.9], b: [331.1, -277.8], fondo: 9, casas: [
    [18.8, 0, B, { fondo: 16 }], [11.1, 4.0, '#f1eee7', { tienda: true }], [10.7, 6.6, '#e2c079', { tienda: true }], [9.1, 6.6, '#e2c079'], [9.1, 6.6, '#e2c079']] },
  // la Rosa, acera este, pasos 7-10
  { a: [318.1, -261.4], b: [284.7, -217.7], fondo: 9, casas: [
    [4.5, 6.6, '#a9abad', { tienda: true }], [12.1, 6.6, '#a9abad'], [9.5, 6.6, '#e9c3a4'], [9.5, 6.6, '#e9c3a4'], [10.9, 6.6, '#e9c3a4', { tienda: true }], [10.9, 6.6, '#e9c3a4', { tienda: true }]] },
  // la Rosa, acera oeste, pasos 2-5
  { a: [356.1, -323.0], b: [324.7, -283.4], fondo: 9, casas: [
    [10.9, 6.6, '#f1eee7', { tienda: true }], [11.1, 4.0, '#f1eee7'], [10.7, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7']] },
  // la Rosa, acera oeste, pasos 7-9
  { a: [316.6, -273.5], b: [294.4, -244.5], fondo: 9, casas: [
    [10.7, 6.6, '#e2c079'], [12.1, 4.0, '#f1eee7'], [13.8, 0, B, { fondo: 16 }]] },
  // Velázquez, acera sur, paso 1
  { a: [437.8, -411.2], b: [425.2, -415.2], fondo: 9, casas: [
    [13.2, 6.6, '#f1eee7', { tienda: true }]] },
  // Velázquez, acera norte, paso 2
  { a: [411.4, -431.4], b: [418.0, -429.3], fondo: 9, casas: [
    [6.9, 4.0, '#f1eee7']] },
  // Velázquez, acera sur, paso 3
  { a: [402.0, -424.0], b: [392.0, -427.2], fondo: 9, casas: [
    [10.5, 4.0, '#f1eee7']] },
  // Velázquez, acera sur, pasos 5-6
  { a: [381.7, -430.4], b: [344.5, -442.9], fondo: 9, casas: [
    [7.5, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7'], [8.1, 4.0, '#efe6c8'], [8.1, 4.0, '#efe6c8'], [8.1, 4.0, '#efe6c8']] },
  // Velázquez, acera sur, pasos 8-14
  { a: [334.0, -446.1], b: [262.4, -471.1], fondo: 9, casas: [
    [10.2, 6.6, '#e4cfc9', { tienda: true }], [11.5, 6.6, '#f1eee7', { tienda: true }], [11.7, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7', { tienda: true }], [7.1, 4.0, '#f1eee7', { tienda: true }], [7.2, 4.0, '#a9abad', { tienda: true }], [7.2, 4.0, '#a9abad', { tienda: true }], [13.7, 6.6, '#f1eee7', { tienda: true }]] },
  // Velázquez, acera sur, paso 9
  { a: [321.2, -450.6], b: [334.0, -446.1], fondo: 9, casas: [
    [13.6, 4.0, '#9d9890']] },
  // Velázquez, acera sur, paso 15
  { a: [251.9, -474.2], b: [257.0, -472.6], fondo: 9, casas: [
    [5.3, 4.0, '#9d9890']] },
  // Velázquez, acera sur, paso 16
  { a: [231.4, -478.6], b: [238.2, -476.5], fondo: 9, casas: [
    [7.1, 4.0, '#9d9890']] },
  // Lérida, acera norte, pasos 1-2
  { a: [203.6, -394.6], b: [214.4, -391.5], fondo: 9, casas: [
    [5.6, 6.6, '#d9b996', { tienda: true }], [5.6, 6.6, '#d9b996']] },
  // Lérida, acera sur, paso 3
  { a: [214.3, -380.7], b: [202.8, -384.0], fondo: 9, casas: [
    [6, 6.6, '#d9b996'], [6, 4.0, '#f1eee7']] },
  // Lérida, acera sur, pasos 1-2
  { a: [200.7, -384.6], b: [211.5, -381.5], fondo: 9, casas: [
    [5.6, 9.4, '#e9b99c', { tienda: true }], [5.6, 9.4, '#e9b99c', { tienda: true }]] },
  // Lérida, acera norte, pasos 3-4
  { a: [202.6, -394.3], b: [243.5, -382.5], fondo: 9, casas: [
    [10.6, 9.4, '#e9b99c', { tienda: true }], [10.6, 9.4, '#e9b99c', { tienda: true }], [10.6, 9.4, '#e9b99c', { tienda: true }], [10.6, 9.4, '#e9b99c', { tienda: true }]] },
  // el Indio, acera oeste, pasos 2-5
  { a: [201.1, -157.1], b: [226.2, -190.2], fondo: 9, casas: [
    [12.7, 4.0, '#f1eee7'], [9.8, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7']] },
  // el Indio, acera este, pasos 2-8
  { a: [209.2, -150.4], b: [264.3, -223.0], fondo: 9, casas: [
    [13.1, 4.0, '#efe6c8'], [9.8, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [9.7, 4.0, '#f1eee7'], [13.2, 4.0, '#f1eee7']] },
  // el Indio, acera oeste, paso 10
  { a: [268.1, -252.4], b: [262.2, -244.6], fondo: 9, casas: [
    [9.9, 0, B, { fondo: 16 }]] },
  // el Malacabado, acera oeste, pasos 1-5
  { a: [539.0, -251.8], b: [583.6, -331.1], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [9.7, 4.0, '#f1eee7'], [9.7, 4.0, '#f1eee7'], [10.5, 4.0, '#f1eee7'], [10.5, 4.0, '#f1eee7'], [11.3, 4.0, '#f1eee7']] },
  // el Malacabado, acera este, pasos 4-5
  { a: [579.7, -304.7], b: [591.7, -326.2], fondo: 9, casas: [
    [13.6, 6.6, '#f1eee7'], [11.1, 4.0, '#f1eee7']] },
  // de Córdoba, acera norte, pasos 4-5
  { a: [98.4, -567.3], b: [72.4, -557.0], fondo: 9, casas: [
    [6, 4.0, '#f1eee7'], [6, 4.0, '#9d9890'], [8, 4.0, '#dd7d70'], [8, 6.6, '#d9b996']] },
  // de Córdoba, acera norte, paso 10
  { a: [9.4, -534.8], b: [-7.0, -529.0], fondo: 9, casas: [
    [8.7, 6.6, '#efe6c8'], [8.7, 4.0, '#f1eee7']] },
  // de Vicente Vilas González, acera sur, paso 1
  { a: [197.6, -257.9], b: [178.1, -267.6], fondo: 9, casas: [
    [10.9, 4.0, '#efe6c8'], [10.9, 4.0, '#efe6c8']] },
  // de Vicente Vilas González, acera sur, paso 2
  { a: [148.1, -281.2], b: [134.5, -284.9], fondo: 9, casas: [
    [7.1, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7']] },
  // de Vicente Vilas González, acera norte, paso 5
  { a: [94.4, -305.7], b: [99.9, -304.1], fondo: 9, casas: [
    [5.7, 4.0, '#f1eee7']] },
  // de Vicente Vilas González, acera norte, paso 2
  { a: [151.5, -290.8], b: [136.5, -294.9], fondo: 9, casas: [
    [7.8, 6.6, '#e9c3a4', { tienda: true }], [7.8, 6.6, '#e9c3a4', { tienda: true }]] },
  // de Vicente Vilas González, acera norte, pasos 3-4
  { a: [127.9, -295.5], b: [109.6, -300.2], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7']] },
  // de Vicente Vilas González, acera sur, paso 5
  { a: [87.6, -297.0], b: [104.0, -292.3], fondo: 9, casas: [
    [8.5, 6.6, '#e6d3b8'], [8.5, 6.6, '#e6d3b8']] },
  // de Vicente Vilas González, acera norte, paso 6
  { a: [81.7, -314.5], b: [76.7, -317.8], fondo: 9, casas: [
    [6.1, 0, B, { fondo: 16 }]] },
  // de la Costa Rica, acera oeste, paso 3
  { a: [-146.7, -374.2], b: [-138.5, -387.9], fondo: 9, casas: [
    [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7']] },
  // de la Costa Rica, acera este, paso 4
  { a: [-194.0, -277.7], b: [-203.9, -261.4], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7']] },
  // de la Costa Rica, acera este, paso 3
  { a: [-138.0, -369.0], b: [-128.7, -384.5], fondo: 9, casas: [
    [9.1, 6.6, '#f1eee7'], [9.1, 6.6, '#f1eee7']] },
  // de la Costa Rica, acera oeste, paso 4
  { a: [-203.1, -283.2], b: [-211.7, -268.9], fondo: 9, casas: [
    [8.3, 6.6, '#f1eee7'], [8.3, 6.6, '#f1eee7']] },
  // del Ingeniero Paz Peraza, acera sur, pasos 1-2
  { a: [322.3, -197.5], b: [376.6, -172.5], fondo: 9, casas: [
    [8.8, 6.6, '#f1eee7', { tienda: true }], [8.8, 6.6, '#f1eee7', { tienda: true }], [8.8, 6.6, '#f1eee7', { tienda: true }], [8.8, 6.6, '#f1eee7', { tienda: true }], [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7']] },
  // de Oviedo, acera oeste, paso 5
  { a: [460.2, -201.6], b: [469.3, -217.7], fondo: 9, casas: [
    [18.5, 0, B, { fondo: 16 }]] },
  // de Oviedo, acera oeste, pasos 1-4
  { a: [469.7, -217.4], b: [477.6, -231.6], fondo: 9, casas: [
    [11.2, 6.6, '#f1eee7'], [11.2, 6.6, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7'], [4.5, 4.0, '#b9b2a4']] },
  // de Oviedo, acera este, paso 5
  { a: [469.0, -197.3], b: [476.1, -209.8], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7']] },
  // del Marqués de Comillas, acera oeste, paso 1
  { a: [350.1, -111.7], b: [353.0, -118.3], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7']] },
  // del Marqués de Comillas, acera este, paso 2
  { a: [364.1, -122.3], b: [357.9, -108.1], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7']] },
  // del Marqués de Comillas, acera oeste, paso 3
  { a: [361.7, -137.8], b: [365.9, -147.9], fondo: 9, casas: [
    [10.9, 4.0, '#f1eee7']] },
  // del Marqués de Comillas, acera este, paso 1
  { a: [357.8, -108.1], b: [360.8, -114.9], fondo: 9, casas: [
    [7.4, 4.0, '#9d9890']] },
  // del Marqués de Comillas, acera oeste, paso 2
  { a: [359.6, -134.0], b: [349.9, -111.8], fondo: 9, casas: [
    [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7']] },
  // del Marqués de Comillas, acera este, paso 3
  { a: [369.3, -133.4], b: [374.0, -144.5], fondo: 9, casas: [
    [12, 6.6, '#e6d3b8']] },
  // de Extremadura, acera norte, paso 1
  { a: [699.1, -141.9], b: [721.5, -140.0], fondo: 9, casas: [
    [11.2, 9.4, '#f1eee7'], [11.2, 9.4, '#f1eee7']] },
  // de Extremadura, acera sur, pasos 7-8
  { a: [604.1, -198.4], b: [592.7, -205.0], fondo: 9, casas: [
    [7.8, 6.6, '#f1eee7', { tienda: true }], [5.4, 9.4, '#f1eee7', { tienda: true }]] },
  // de Extremadura, acera sur, paso 10
  { a: [535.2, -235.9], b: [519.7, -244.7], fondo: 9, casas: [
    [8.9, 6.6, '#f1eee7'], [8.9, 6.6, '#f1eee7']] },
  // de Extremadura, acera norte, paso 2
  { a: [750.3, -144.2], b: [739.1, -143.0], fondo: 9, casas: [
    [11.2, 6.6, '#f1eee7', { tienda: true }]] },
  // de Extremadura, acera sur, paso 3
  { a: [726.7, -119.5], b: [738.1, -120.7], fondo: 9, casas: [
    [11.4, 9.4, '#f1eee7']] },
  // de Extremadura, acera norte, paso 5
  { a: [704.6, -139.3], b: [697.9, -144.8], fondo: 9, casas: [
    [8.7, 6.6, '#f1eee7']] },
  // de Extremadura, acera norte, paso 7
  { a: [617.8, -206.3], b: [599.7, -216.9], fondo: 9, casas: [
    [10.5, 6.6, '#f1eee7'], [10.5, 6.6, '#f1eee7']] },
  // de Extremadura, acera norte, paso 10
  { a: [538.5, -252.2], b: [527.7, -258.3], fondo: 9, casas: [
    [12.4, 4.0, '#f1eee7']] },
  // de Adolfo Topham Martinón, acera oeste, pasos 1-4
  { a: [520.3, -262.4], b: [563.4, -338.9], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7']] },
  // de Adolfo Topham Martinón, acera oeste, pasos 5-8
  { a: [576.3, -359.7], b: [619.9, -437.1], fondo: 9, casas: [
    [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [11.1, 4.0, '#f1eee7']] },
  // de Adolfo Topham Martinón, acera este, pasos 1-4
  { a: [527.9, -258.4], b: [570.8, -334.7], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7'], [9.5, 4.0, '#f1eee7'], [9.4, 6.6, '#f1eee7'], [9.4, 6.6, '#f1eee7'], [7.3, 6.6, '#f1eee7'], [7.3, 6.6, '#f1eee7'], [8.6, 6.6, '#f1eee7'], [8.6, 6.6, '#f1eee7'], [8.6, 6.6, '#f1eee7']] },
  // de Adolfo Topham Martinón, acera este, pasos 5-8
  { a: [582.6, -354.7], b: [627.0, -433.4], fondo: 9, casas: [
    [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7'], [11.4, 6.6, '#f1eee7']] },
  // de Badajoz, acera oeste, paso 1
  { a: [354.5, -349.2], b: [360.0, -365.8], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7']] },
  // de Badajoz, acera este, paso 1
  { a: [362.2, -345.5], b: [368.7, -364.5], fondo: 9, casas: [
    [10.1, 4.0, '#f1eee7', { tienda: true }], [10.1, 4.0, '#f1eee7', { tienda: true }]] },
  // de Barcelona, acera oeste, pasos 2-3
  { a: [334.2, -446.1], b: [326.9, -424.0], fondo: 9, casas: [
    [13.9, 6.6, '#f1eee7', { tienda: true }], [9.4, 4.0, '#f1eee7']] },
  // de Barcelona, acera este, paso 3
  { a: [336.4, -419.4], b: [340.2, -430.8], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // el Júpiter, acera este, paso 1
  { a: [129.2, -264.6], b: [125.7, -253.1], fondo: 9, casas: [
    [12, 6.6, '#f1eee7']] },
  // el Júpiter, acera oeste, paso 1
  { a: [121.4, -267.1], b: [117.9, -255.5], fondo: 9, casas: [
    [12.1, 6.6, '#f1eee7']] },
  // Neptuno, acera norte, pasos 1-2
  { a: [101.8, -385.0], b: [147.1, -370.8], fondo: 9, casas: [
    [10.5, 9.4, '#e9b99c', { tienda: true }], [10.5, 9.4, '#e9b99c', { tienda: true }], [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7']] },
  // Neptuno, acera norte, paso 3
  { a: [156.5, -368.6], b: [171.5, -364.0], fondo: 9, casas: [
    [7.8, 6.6, '#f1eee7'], [7.8, 6.6, '#f1eee7']] },
  // Neptuno, acera sur, paso 4
  { a: [169.1, -355.3], b: [154.3, -359.9], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7', { tienda: true }], [7.7, 4.0, '#f1eee7', { tienda: true }]] },
  // Neptuno, acera sur, paso 1
  { a: [94.4, -377.8], b: [118.0, -370.0], fondo: 9, casas: [
    [8.3, 9.4, '#f1eee7'], [8.3, 9.4, '#f1eee7'], [8.3, 9.4, '#f1eee7']] },
  // Neptuno, acera sur, paso 2
  { a: [127.0, -367.5], b: [135.2, -365.3], fondo: 9, casas: [
    [8.5, 9.4, '#f1eee7']] },
  // Neptuno, acera sur, paso 3
  { a: [154.3, -359.9], b: [169.1, -355.3], fondo: 9, casas: [
    [7.7, 6.6, '#f1eee7', { tienda: true }], [7.7, 6.6, '#f1eee7', { tienda: true }]] },
  // Neptuno, acera norte, paso 4
  { a: [171.5, -364.0], b: [156.5, -368.6], fondo: 9, casas: [
    [7.8, 6.6, '#f1eee7', { tienda: true }], [7.8, 6.6, '#f1eee7', { tienda: true }]] },
  // la Mercedes, acera oeste, pasos 2-3
  { a: [665.9, -264.5], b: [652.5, -248.0], fondo: 9, casas: [
    [10.6, 4.0, '#f1eee7'], [10.6, 4.0, '#f1eee7']] },
  // Gerona, acera norte, paso 1
  { a: [305.6, -339.3], b: [299.2, -338.8], fondo: 9, casas: [
    [6.4, 9.4, '#f1eee7', { tienda: true }]] },
  // de Colón, acera sur, paso 1
  { a: [303.2, -191.4], b: [287.4, -204.2], fondo: 9, casas: [
    [10.2, 4.0, '#f1eee7'], [10.2, 4.0, '#f1eee7']] },
  // de Colón, acera norte, paso 1
  { a: [308.5, -199.4], b: [296.6, -209.0], fondo: 9, casas: [
    [7.6, 6.6, '#e6d3b8'], [7.6, 6.6, '#e6d3b8']] },
  // Artemisa, acera oeste, pasos 1-2
  { a: [42.2, -213.4], b: [61.3, -253.6], fondo: 9, casas: [
    [9.5, 6.6, '#f1eee7'], [9.5, 6.6, '#f1eee7'], [9.5, 6.6, '#f1eee7'], [8, 9.4, '#e6d3b8'], [8, 9.4, '#e6d3b8']] },
  // Artemisa, acera este, paso 1
  { a: [57.6, -213.0], b: [63.8, -226.1], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7']] },
  // de Víctor Fernández, acera norte, paso 1
  { a: [425.8, -345.1], b: [437.9, -338.4], fondo: 9, casas: [
    [13.9, 6.6, '#f1eee7']] },
  // de Víctor Fernández, acera sur, paso 1
  { a: [416.2, -340.3], b: [433.6, -330.7], fondo: 9, casas: [
    [9.9, 4.0, '#f1eee7', { tienda: true }], [9.9, 4.0, '#f1eee7', { tienda: true }]] },
  // de Jerez, acera oeste, paso 3
  { a: [-140.3, -740.6], b: [-147.9, -757.3], fondo: 9, casas: [
    [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7']] },
  // de Jerez, acera este, paso 4
  { a: [-129.2, -745.1], b: [-125.9, -737.8], fondo: 9, casas: [
    [8.1, 0, B, { fondo: 16 }]] },
  // de Jerez, acera oeste, paso 2
  { a: [-147.9, -757.3], b: [-145.1, -751.1], fondo: 9, casas: [
    [6.8, 4.0, '#9d9890']] },
  // de Jerez, acera este, paso 3
  { a: [-132.0, -750.8], b: [-136.5, -760.8], fondo: 9, casas: [
    [11, 4.0, '#9d9890']] },
  // de Jerez, acera oeste, paso 5
  { a: [-120.9, -700.8], b: [-117.6, -693.3], fondo: 9, casas: [
    [8.2, 0, B, { fondo: 16 }]] },
  // de la Ronda, acera oeste, paso 1
  { a: [1.3, -591.0], b: [-2.1, -600.9], fondo: 9, casas: [
    [10.5, 4.0, '#f1eee7']] },
  // de la Ronda, acera este, paso 1
  { a: [9.2, -594.4], b: [5.9, -604.3], fondo: 9, casas: [
    [10.5, 4.0, '#a9abad']] },
  // Apolo, acera sur, paso 2
  { a: [91.6, -240.5], b: [73.2, -246.0], fondo: 9, casas: [
    [9.6, 6.6, '#f1eee7'], [9.6, 6.6, '#f1eee7']] },
  // Apolo, acera sur, paso 5
  { a: [52.7, -259.2], b: [42.5, -265.6], fondo: 9, casas: [
    [12, 6.6, '#a9abad']] },
  // Apolo, acera norte, pasos 1-2
  { a: [115.1, -245.6], b: [86.7, -254.0], fondo: 9, casas: [
    [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [13.5, 4.0, '#f1eee7']] },
  // Apolo, acera sur, paso 3
  { a: [73.1, -245.8], b: [85.0, -242.2], fondo: 9, casas: [
    [12.5, 4.0, '#f1eee7']] },
  // Apolo, acera norte, paso 4
  { a: [94.9, -251.6], b: [86.7, -254.0], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7']] },
  // del Puerto Rico, acera norte, paso 1
  { a: [-256.8, -417.4], b: [-244.1, -405.6], fondo: 9, casas: [
    [8.7, 9.4, '#d9b996', { tienda: true }], [8.7, 9.4, '#d9b996', { tienda: true }]] },
  // del Puerto Rico, acera sur, paso 3
  { a: [-239.4, -380.6], b: [-254.5, -389.5], fondo: 9, casas: [
    [8.8, 6.6, '#e6d3b8', { tienda: true }], [8.8, 6.6, '#e6d3b8', { tienda: true }]] },
  // del Puerto Rico, acera norte, paso 2
  { a: [-226.4, -400.7], b: [-231.6, -403.8], fondo: 9, casas: [
    [6, 6.6, '#f1eee7', { tienda: true }]] },
  // de Clavijo y Fajardo, acera oeste, paso 1
  { a: [441.7, -307.2], b: [449.5, -321.4], fondo: 9, casas: [
    [8.1, 9.4, '#f1eee7', { tienda: true }], [8.1, 9.4, '#f1eee7', { tienda: true }]] },
  // de Clavijo y Fajardo, acera oeste, paso 5
  { a: [501.3, -416.7], b: [509.0, -431.2], fondo: 9, casas: [
    [8.2, 9.4, '#d9b996'], [8.2, 9.4, '#d9b996']] },
  // de Clavijo y Fajardo, acera este, paso 1
  { a: [452.2, -301.6], b: [462.1, -319.7], fondo: 9, casas: [
    [10.4, 6.6, '#f1eee7'], [10.4, 6.6, '#f1eee7']] },
  // de Clavijo y Fajardo, acera este, pasos 4-5
  { a: [507.4, -398.4], b: [522.6, -425.3], fondo: 9, casas: [
    [8.3, 6.6, '#f1eee7'], [8.3, 6.6, '#f1eee7'], [7.2, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7']] },
  // de Francisco Fernández Bethencourt, acera oeste, pasos 1-4
  { a: [501.3, -272.8], b: [530.9, -326.0], fondo: 9, casas: [
    [11.2, 4.0, '#f1eee7'], [11.2, 4.0, '#f1eee7'], [12.1, 4.0, '#f1eee7'], [12.4, 4.0, '#f1eee7'], [14, 4.0, '#f1eee7']] },
  // de Francisco Fernández Bethencourt, acera oeste, pasos 7-10
  { a: [557.0, -370.1], b: [600.8, -448.4], fondo: 9, casas: [
    [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [13.3, 4.0, '#f1eee7', { tienda: true }], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7']] },
  // de Francisco Fernández Bethencourt, acera este, pasos 1-4
  { a: [509.2, -268.9], b: [538.6, -321.7], fondo: 9, casas: [
    [11, 6.6, '#f1eee7'], [11, 6.6, '#f1eee7'], [12.1, 4.0, '#f1eee7'], [12.4, 6.6, '#f1eee7'], [14, 6.6, '#f1eee7']] },
  // de Francisco Fernández Bethencourt, acera este, pasos 6-10
  { a: [563.9, -366.7], b: [607.5, -444.6], fondo: 9, casas: [
    [7, 6.6, '#f1eee7'], [7.5, 4.0, '#f1eee7'], [13.3, 6.6, '#f1eee7'], [8, 6.6, '#f1eee7'], [8, 6.6, '#f1eee7'], [8, 6.6, '#f1eee7'], [8, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7']] },
  // de Benito Pérez Armas, acera oeste, pasos 1-4
  { a: [468.2, -301.1], b: [508.2, -374.2], fondo: 9, casas: [
    [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [9.8, 4.0, '#f1eee7'], [9.8, 4.0, '#f1eee7'], [11.9, 4.0, '#f1eee7']] },
  // de Benito Pérez Armas, acera este, pasos 1-4
  { a: [471.8, -290.5], b: [514.5, -368.7], fondo: 9, casas: [
    [10.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7'], [10.1, 6.6, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [9.8, 4.0, '#f1eee7'], [9.8, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7']] },
  // ===== EL CHARCO (carpeta el_charco), Version 186: la copia de Downloads sin «Lava Game» =====
  // de Jacinto Borges Díaz, acera norte, pasos 16-17
  { a: [293.2, -3.5], b: [336.9, -8.4], fondo: 9, casas: [
    [10.9, 6.6, '#f1eee7'], [10.9, 6.6, '#f1eee7'], [11.1, 4.0, '#f1eee7'], [11.1, 4.0, '#f1eee7']] },
  // de Jacinto Borges Díaz, acera norte, paso 19
  { a: [345.4, -8.8], b: [360.0, -10.2], fondo: 9, casas: [
    [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7']] },
  // la Palma, acera sur, paso 1
  { a: [476.6, -111.1], b: [448.6, -102.8], fondo: 9, casas: [
    [9.7, 6.6, '#f1eee7'], [9.7, 6.6, '#f1eee7'], [9.7, 6.6, '#f1eee7']] },
  // la Palma, acera norte, paso 2
  { a: [451.4, -113.5], b: [465.6, -117.7], fondo: 9, casas: [
    [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7']] },
  // la Palma, acera sur, pasos 4-5
  { a: [440.9, -100.2], b: [413.1, -93.0], fondo: 9, casas: [
    [9.1, 4.0, '#f1eee7'], [9.9, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7']] },
  // la Palma, acera norte, pasos 6-8
  { a: [403.9, -98.2], b: [366.9, -87.1], fondo: 9, casas: [
    [12.6, 0, B, { fondo: 16 }], [7.5, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7'], [11, 4.0, '#f1eee7']] },
  // la Palma, acera sur, pasos 9-10
  { a: [382.7, -77.8], b: [352.9, -69.3], fondo: 9, casas: [
    [8.3, 4.0, '#efe6c8'], [8.3, 4.0, '#efe6c8'], [8.3, 4.0, '#efe6c8'], [6.2, 0, B, { fondo: 16 }]] },
  // la Palma, acera norte, paso 11
  { a: [316.0, -72.2], b: [336.7, -78.6], fondo: 9, casas: [
    [10.8, 4.0, '#a9abad', { tienda: true }], [10.8, 4.0, '#a9abad', { tienda: true }]] },
  // la Palma, acera sur, pasos 12-13
  { a: [329.8, -67.4], b: [304.9, -59.8], fondo: 9, casas: [
    [12, 4.0, '#a9abad'], [7.1, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7']] },
  // la Palma, acera norte, paso 1
  { a: [465.8, -117.7], b: [454.3, -114.3], fondo: 9, casas: [
    [11.9, 4.0, '#f1eee7']] },
  // la Palma, acera sur, paso 2
  { a: [448.6, -102.9], b: [465.6, -107.9], fondo: 9, casas: [
    [8.8, 4.0, '#f1eee7'], [8.8, 4.0, '#f1eee7']] },
  // la Palma, acera sur, paso 3
  { a: [431.4, -97.8], b: [440.9, -100.2], fondo: 9, casas: [
    [9.8, 4.0, '#efe6c8']] },
  // la Palma, acera norte, pasos 4-5
  { a: [441.4, -110.5], b: [414.1, -103.4], fondo: 9, casas: [
    [12.1, 4.0, '#efe6c8'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7']] },
  // la Palma, acera sur, paso 7
  { a: [387.1, -84.3], b: [395.0, -86.7], fondo: 9, casas: [
    [8.2, 4.0, '#a9abad']] },
  // la Palma, acera sur, paso 8
  { a: [362.4, -77.1], b: [381.7, -82.6], fondo: 9, casas: [
    [10.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7']] },
  // la Palma, acera norte, paso 9
  { a: [373.2, -89.9], b: [365.7, -87.6], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7']] },
  // la Palma, acera sur, paso 11
  { a: [318.9, -62.9], b: [335.5, -68.0], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7']] },
  // la Palma, acera norte, pasos 12-13
  { a: [336.7, -78.6], b: [292.0, -64.8], fondo: 9, casas: [
    [10.9, 4.0, '#f1eee7'], [10.9, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7']] },
  // de Pérez Galdós, acera norte, pasos 1-2
  { a: [90.0, -23.4], b: [112.6, -36.4], fondo: 9, casas: [
    [9, 4.0, '#f1eee7', { tienda: true }], [8.5, 4.0, '#f1eee7', { tienda: true }], [8.5, 4.0, '#f1eee7', { tienda: true }]] },
  // de Pérez Galdós, acera sur, paso 3
  { a: [137.0, -37.3], b: [126.7, -31.2], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // de Pérez Galdós, acera norte, pasos 4-11
  { a: [121.9, -40.3], b: [184.7, -77.2], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [10.2, 4.0, '#f1eee7'], [10.2, 4.0, '#f1eee7'], [10.7, 4.0, '#f1eee7'], [10.7, 4.0, '#f1eee7'], [10.5, 6.6, '#f1eee7', { tienda: true }], [7.3, 6.6, '#f1eee7', { tienda: true }], [8.1, 6.6, '#e6d3b8', { tienda: true }], [4.5, 6.6, '#e6d3b8', { tienda: true }]] },
  // de Pérez Galdós, acera sur, paso 13
  { a: [237.3, -99.3], b: [227.1, -92.9], fondo: 9, casas: [
    [12, 6.6, '#f1eee7', { tienda: true }]] },
  // de Pérez Galdós, acera norte, pasos 14-19
  { a: [227.1, -101.6], b: [271.1, -143.5], fondo: 9, casas: [
    [10.4, 6.6, '#f1eee7', { tienda: true }], [7.2, 6.6, '#f1eee7', { tienda: true }], [5.7, 4.0, '#e6d3b8'], [13.7, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [9, 4.0, '#f1eee7']] },
  // de Pérez Galdós, acera sur, paso 2
  { a: [104.0, -17.2], b: [113.3, -22.7], fondo: 9, casas: [
    [10.8, 6.6, '#a9abad', { tienda: true }]] },
  // de Pérez Galdós, acera norte, paso 3
  { a: [131.1, -47.3], b: [121.7, -41.7], fondo: 9, casas: [
    [11, 4.0, '#e6d3b8']] },
  // de Pérez Galdós, acera sur, pasos 4-5
  { a: [134.2, -36.0], b: [148.3, -44.4], fondo: 9, casas: [
    [7, 4.0, '#f1eee7', { tienda: true }], [9.4, 4.0, '#f1eee7', { tienda: true }]] },
  // de Pérez Galdós, acera sur, pasos 7-10
  { a: [175.3, -62.7], b: [202.0, -78.3], fondo: 9, casas: [
    [9.4, 4.0, '#f1eee7'], [10.5, 4.0, '#f1eee7'], [7.3, 0, B, { fondo: 16 }], [4.5, 0, B, { fondo: 16 }]] },
  // de Pérez Galdós, acera sur, pasos 11-12
  { a: [209.4, -81.8], b: [221.4, -89.4], fondo: 9, casas: [
    [5.3, 4.0, '#f1eee7'], [8.9, 4.0, '#dd7d70', { tienda: true }]] },
  // de Pérez Galdós, acera norte, paso 13
  { a: [232.6, -106.8], b: [222.6, -100.5], fondo: 9, casas: [
    [11.7, 4.0, '#dd7d70', { tienda: true }]] },
  // de Pérez Galdós, acera sur, pasos 14-16
  { a: [232.3, -96.3], b: [248.9, -106.8], fondo: 9, casas: [
    [8.8, 6.6, '#f1eee7', { tienda: true }], [7.3, 6.6, '#a9abad', { tienda: true }], [4.5, 4.0, '#a9abad', { tienda: true }]] },
  // de Pérez Galdós, acera este, pasos 18-21
  { a: [263.2, -119.6], b: [307.9, -180.1], fondo: 9, casas: [
    [7.4, 6.6, '#a9abad', { tienda: true }], [7.4, 6.6, '#a9abad', { tienda: true }], [7.8, 6.6, '#a9abad', { tienda: true }], [7.8, 6.6, '#a9abad', { tienda: true }], [10.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [24.7, 0, B, { fondo: 16 }]] },
  // el Sarambeque, acera este, pasos 1-2
  { a: [405.0, -152.9], b: [409.2, -125.7], fondo: 9, casas: [
    [11.7, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7']] },
  // el Sarambeque, acera oeste, paso 3
  { a: [401.4, -111.7], b: [399.6, -123.5], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // el Sarambeque, acera este, paso 4
  { a: [411.1, -119.6], b: [413.6, -103.2], fondo: 9, casas: [
    [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7']] },
  // el Sarambeque, acera este, paso 6
  { a: [413.4, -93.2], b: [413.7, -79.3], fondo: 9, casas: [
    [13.8, 4.0, '#f1eee7']] },
  // el Sarambeque, acera oeste, paso 7
  { a: [396.9, -70.1], b: [396.6, -85.5], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7']] },
  // el Sarambeque, acera este, pasos 10-11
  { a: [413.3, -45.6], b: [415.3, -29.2], fondo: 9, casas: [
    [4.7, 0, B, { fondo: 16 }], [11.9, 4.0, '#f1eee7']] },
  // el Sarambeque, acera oeste, pasos 1-2
  { a: [394.5, -155.6], b: [399.4, -124.2], fondo: 9, casas: [
    [7.9, 6.6, '#f1eee7'], [7.9, 6.6, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7']] },
  // el Sarambeque, acera este, paso 3
  { a: [412.0, -113.3], b: [410.2, -125.2], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // el Sarambeque, acera oeste, paso 4
  { a: [400.5, -117.9], b: [403.6, -97.8], fondo: 9, casas: [
    [10.2, 4.0, '#f1eee7'], [10.2, 4.0, '#f1eee7']] },
  // el Sarambeque, acera este, pasos 7-8
  { a: [413.8, -78.6], b: [414.1, -64.3], fondo: 9, casas: [
    [6.6, 0, B, { fondo: 16 }], [7.7, 6.6, '#f1eee7']] },
  // el Sarambeque, acera oeste, pasos 9-10
  { a: [405.4, -65.8], b: [402.5, -44.7], fondo: 9, casas: [
    [9.7, 4.0, '#a9abad'], [11.5, 0, B, { fondo: 16 }]] },
  // el Sarambeque, acera oeste, paso 11
  { a: [405.3, -34.4], b: [406.5, -27.5], fondo: 9, casas: [
    [7, 4.0, '#f1eee7']] },
  // el Carenero, acera oeste, pasos 3-4
  { a: [535.8, 37.2], b: [527.0, 26.2], fondo: 9, casas: [
    [10, 0, B, { fondo: 16 }], [4.5, 4.0, '#f1eee7']] },
  // el Carenero, acera oeste, paso 7
  { a: [523.2, 18.0], b: [515.7, 9.0], fondo: 9, casas: [
    [11.7, 4.0, '#f1eee7']] },
  // el Carenero, acera este, paso 1
  { a: [569.7, 58.5], b: [564.8, 53.3], fondo: 9, casas: [
    [7.1, 0, B, { fondo: 16 }]] },
  // el Carenero, acera este, pasos 3-4
  { a: [541.1, 25.8], b: [533.1, 15.7], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [8.6, 6.6, '#f1eee7']] },
  // el Carenero, acera oeste, paso 5
  { a: [529.1, 24.8], b: [537.7, 35.6], fondo: 9, casas: [
    [13.8, 6.6, '#a9abad']] },
  // el Carenero, acera este, pasos 6-7
  { a: [541.4, 25.6], b: [522.9, 3.5], fondo: 9, casas: [
    [8.8, 6.6, '#f1eee7'], [8.8, 6.6, '#f1eee7'], [11.2, 6.6, '#efe6c8']] },
  // Fuerteventura, acera este, paso 1
  { a: [261.3, -106.6], b: [263.3, -94.4], fondo: 9, casas: [
    [6.2, 4.0, '#f1eee7'], [6.2, 0, B, { fondo: 16 }]] },
  // Fuerteventura, acera este, paso 2
  { a: [264.4, -82.8], b: [268.5, -57.8], fondo: 9, casas: [
    [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7']] },
  // Fuerteventura, acera oeste, paso 4
  { a: [262.5, -33.2], b: [262.1, -42.0], fondo: 9, casas: [
    [8.8, 4.0, '#f1eee7']] },
  // Fuerteventura, acera este, paso 5
  { a: [271.0, -50.3], b: [272.9, -40.5], fondo: 9, casas: [
    [10, 4.0, '#f1eee7']] },
  // Fuerteventura, acera oeste, pasos 1-2
  { a: [251.3, -105.4], b: [258.7, -60.5], fondo: 9, casas: [
    [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [10.8, 4.0, '#efe6c8'], [10.8, 4.0, '#efe6c8']] },
  // Fuerteventura, acera este, paso 4
  { a: [272.1, -28.6], b: [271.6, -39.3], fondo: 9, casas: [
    [10.7, 4.0, '#f1eee7']] },
  // Fuerteventura, acera oeste, paso 5
  { a: [260.6, -50.3], b: [263.7, -34.5], fondo: 9, casas: [
    [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7']] },
  // del Ingeniero Paz Peraza, acera oeste, paso 1
  { a: [503.0, -72.6], b: [499.0, -77.8], fondo: 9, casas: [
    [6.6, 9.4, '#f1eee7', { tienda: true }]] },
  // del Ingeniero Paz Peraza, acera este, paso 1
  { a: [513.6, -83.6], b: [507.7, -91.3], fondo: 9, casas: [
    [9.8, 9.4, '#e6d3b8', { tienda: true }]] },
  // el Salto, acera este, paso 1
  { a: [173.8, -60.7], b: [174.9, -54.1], fondo: 9, casas: [
    [6.7, 4.0, '#f1eee7']] },
  // el Salto, acera oeste, paso 1
  { a: [143.9, -71.5], b: [146.5, -55.2], fondo: 9, casas: [
    [8.2, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7']] },
  // la Andoriña, acera oeste, pasos 1-2
  { a: [467.9, -31.9], b: [460.4, -51.5], fondo: 9, casas: [
    [8.1, 4.0, '#efe6c8'], [8.1, 4.0, '#efe6c8'], [4.7, 4.0, '#f1eee7']] },
  // la Andoriña, acera oeste, pasos 3-4
  { a: [451.5, -73.8], b: [440.4, -100.3], fondo: 9, casas: [
    [7.7, 6.6, '#d9b996'], [10.5, 6.6, '#d9b996'], [10.5, 6.6, '#d9b996']] },
  // la Andoriña, acera este, pasos 1-2
  { a: [476.1, -35.3], b: [468.8, -54.7], fondo: 9, casas: [
    [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [4.7, 4.0, '#f1eee7']] },
  // la Andoriña, acera este, pasos 3-4
  { a: [459.4, -77.1], b: [448.5, -102.9], fondo: 9, casas: [
    [7.7, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7']] },
  // de Cataluña, acera norte, paso 1
  { a: [124.4, -121.3], b: [133.5, -122.8], fondo: 9, casas: [
    [9.2, 4.0, '#f1eee7']] },
  // de Cataluña, acera sur, paso 2
  { a: [159.0, -110.1], b: [147.2, -108.2], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // de Cataluña, acera norte, paso 3
  { a: [134.6, -116.7], b: [157.2, -120.4], fondo: 9, casas: [
    [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7']] },
  // de Cataluña, acera sur, paso 4
  { a: [159.0, -110.1], b: [147.2, -108.2], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // de Cataluña, acera sur, paso 1
  { a: [124.2, -105.1], b: [136.1, -107.0], fondo: 9, casas: [
    [12, 6.6, '#f1eee7']] },
  // de Cataluña, acera norte, paso 2
  { a: [157.2, -120.4], b: [145.5, -118.5], fondo: 9, casas: [
    [11.8, 4.0, '#f1eee7', { tienda: true }]] },
  // de Cataluña, acera sur, paso 3
  { a: [144.0, -107.8], b: [155.9, -109.7], fondo: 9, casas: [
    [12, 6.6, '#f1eee7']] },
  // de Cataluña, acera norte, paso 4
  { a: [157.2, -120.4], b: [145.5, -118.5], fondo: 9, casas: [
    [11.8, 6.6, '#f1eee7']] },
  // de Cataluña, acera sur, pasos 5-9
  { a: [166.5, -110.9], b: [206.1, -117.2], fondo: 9, casas: [
    [8.3, 4.0, '#f1eee7'], [5.9, 6.6, '#efe6c8'], [5.9, 4.0, '#f1eee7'], [6.7, 6.6, '#efe6c8'], [4.5, 6.6, '#efe6c8'], [9.1, 4.0, '#f1eee7', { tienda: true }]] },
  // Timanfaya, acera oeste, paso 1
  { a: [337.1, -9.4], b: [337.3, -30.4], fondo: 9, casas: [
    [10.5, 4.0, '#efe6c8'], [10.5, 4.0, '#efe6c8']] },
  // Timanfaya, acera este, pasos 2-4
  { a: [345.6, -35.2], b: [345.0, -62.4], fondo: 9, casas: [
    [9, 4.0, '#f1eee7'], [10.8, 4.0, '#f1eee7'], [7.5, 6.6, '#f1eee7']] },
  // Timanfaya, acera este, paso 1
  { a: [344.7, -8.9], b: [344.9, -30.3], fondo: 9, casas: [
    [10.7, 6.6, '#f1eee7'], [10.7, 6.6, '#f1eee7']] },
  // Timanfaya, acera oeste, pasos 2-4
  { a: [339.1, -35.2], b: [338.4, -67.5], fondo: 9, casas: [
    [9.1, 0, B, { fondo: 16 }], [10.6, 6.6, '#f1eee7'], [12.7, 4.0, '#f1eee7']] },
  // de Asturias, acera este, pasos 1-5
  { a: [588.9, -69.0], b: [557.1, -29.9], fondo: 9, casas: [
    [6.3, 6.6, '#f1eee7'], [8.9, 6.6, '#f1eee7'], [13.3, 6.6, '#f1eee7'], [9.6, 6.6, '#f1eee7'], [12.4, 6.6, '#f1eee7']] },
  // de Asturias, acera oeste, pasos 1-4
  { a: [587.1, -83.4], b: [550.8, -38.8], fondo: 9, casas: [
    [8.1, 6.6, '#f1eee7'], [8.1, 6.6, '#f1eee7'], [8.9, 6.6, '#f1eee7'], [13.3, 6.6, '#f1eee7', { tienda: true }], [9.5, 6.6, '#f1eee7', { tienda: true }], [9.5, 6.6, '#f1eee7', { tienda: true }]] },
  // Guanapay, acera oeste, paso 1
  { a: [110.3, -45.5], b: [106.7, -63.4], fondo: 9, casas: [
    [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7']] },
  // Guanapay, acera este, paso 1
  { a: [120.7, -41.8], b: [116.4, -63.3], fondo: 9, casas: [
    [11, 4.0, '#f1eee7'], [11, 4.0, '#f1eee7']] },
  // Zonzamas, acera oeste, pasos 2-4
  { a: [293.7, -53.3], b: [287.0, -26.2], fondo: 9, casas: [
    [6, 6.6, '#e6d3b8'], [10.6, 4.0, '#f1eee7'], [11.3, 4.0, '#f1eee7']] },
  // Zonzamas, acera este, paso 5
  { a: [295.4, -21.3], b: [291.4, -5.0], fondo: 9, casas: [
    [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // Zonzamas, acera oeste, paso 1
  { a: [298.4, -71.5], b: [295.4, -64.9], fondo: 9, casas: [
    [7.3, 4.0, '#f1eee7']] },
  // Zonzamas, acera este, pasos 2-4
  { a: [305.5, -60.9], b: [296.3, -23.9], fondo: 9, casas: [
    [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [10.6, 4.0, '#f1eee7'], [11.3, 4.0, '#f1eee7']] },
  // Zonzamas, acera oeste, paso 5
  { a: [286.8, -23.4], b: [283.9, -11.8], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // el Requinto, acera sur, pasos 1-3
  { a: [529.1, 25.3], b: [480.9, 54.4], fondo: 9, casas: [
    [10.9, 4.0, '#f1eee7'], [10.9, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7']] },
  // el Requinto, acera norte, pasos 1-3
  { a: [523.7, 18.9], b: [474.8, 48.3], fondo: 9, casas: [
    [10.3, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [11, 6.6, '#f1eee7'], [11, 6.6, '#f1eee7']] },
  // Gomera, acera este, paso 1
  { a: [231.7, -39.8], b: [223.1, -56.2], fondo: 9, casas: [
    [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7']] },
  // la Coruña, acera norte, pasos 2-6
  { a: [485.1, 62.4], b: [524.8, 51.4], fondo: 9, casas: [
    [9.6, 4.0, '#f1eee7'], [9.6, 4.0, '#f1eee7'], [9.6, 6.6, '#f1eee7'], [4.5, 4.0, '#f1eee7'], [11, 4.0, '#f1eee7'], [4, 4.0, '#f1eee7'], [4, 0, B, { fondo: 16 }]] },
  // Orense, acera este, paso 2
  { a: [459.7, 26.3], b: [463.6, 32.4], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7']] },
  // Trinidad de León Perdomo, acera este, paso 1
  { a: [218.9, -113.2], b: [221.8, -101.8], fondo: 9, casas: [
    [11.8, 6.6, '#efe6c8', { tienda: true }]] },
  // Trinidad de León Perdomo, acera oeste, paso 1
  { a: [206.3, -116.6], b: [210.2, -101.5], fondo: 9, casas: [
    [7.8, 6.6, '#efe6c8', { tienda: true }], [7.8, 6.6, '#efe6c8', { tienda: true }]] },
  // del Norte, acera sur, pasos 1-4
  { a: [183.1, -84.3], b: [143.4, -72.8], fondo: 9, casas: [
    [4.5, 6.6, '#e6d3b8'], [8.3, 4.0, '#a9abad'], [8.3, 4.0, '#a9abad'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [7.8, 4.0, '#e6d3b8'], [7.8, 4.0, '#e6d3b8']] },
  // del Norte, acera norte, paso 5
  { a: [131.2, -80.9], b: [143.0, -83.5], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // del Norte, acera sur, paso 6
  { a: [133.4, -67.9], b: [116.6, -64.1], fondo: 9, casas: [
    [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7']] },
  // del Norte, acera norte, pasos 1-4
  { a: [210.1, -101.9], b: [140.8, -82.0], fondo: 9, casas: [
    [8, 6.6, '#f0dd96'], [8, 6.6, '#f0dd96'], [8, 6.6, '#f0dd96'], [8.3, 4.0, '#a9abad'], [8.3, 4.0, '#a9abad'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7', { tienda: true }], [7.8, 4.0, '#f1eee7', { tienda: true }]] },
  // del Norte, acera sur, paso 5
  { a: [133.9, -69.1], b: [145.6, -71.7], fondo: 9, casas: [
    [12, 4.0, '#f1eee7', { tienda: true }]] },
  // del Norte, acera norte, paso 6
  { a: [130.6, -80.3], b: [112.8, -76.3], fondo: 9, casas: [
    [9.1, 4.0, '#f1eee7'], [9.1, 4.0, '#f1eee7']] },
  // de Albacete, acera este, paso 1
  { a: [57.7, -70.6], b: [58.4, -64.2], fondo: 9, casas: [
    [6.5, 4.0, '#f1eee7']] },
  // ===== EL LOMO (carpeta lomo), Version 186: la copia de Downloads sin «Lava Game» =====
  // de Palencia, acera norte, paso 7
  { a: [446.6, -764.8], b: [453.9, -762.8], fondo: 9, casas: [
    [7.6, 9.4, '#efe6c8']] },
  // de Palencia, acera norte, paso 11
  { a: [489.0, -749.9], b: [497.5, -746.0], fondo: 9, casas: [
    [9.4, 6.6, '#f1eee7', { tienda: true }]] },
  // de Palencia, acera sur, paso 12
  { a: [503.1, -728.7], b: [490.7, -734.5], fondo: 9, casas: [
    [6.8, 4.0, '#dd7d70'], [6.8, 4.0, '#f1eee7']] },
  // de Palencia, acera norte, paso 13
  { a: [489.0, -749.9], b: [497.5, -746.0], fondo: 9, casas: [
    [9.4, 4.0, '#f1eee7']] },
  // de Palencia, acera norte, paso 15
  { a: [543.3, -722.9], b: [560.8, -715.2], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7', { tienda: true }], [9.5, 4.0, '#f1eee7', { tienda: true }]] },
  // de Palencia, acera norte, paso 16
  { a: [582.9, -709.5], b: [590.3, -706.1], fondo: 9, casas: [
    [8, 6.6, '#efe6c8']] },
  // de Palencia, acera sur, paso 17
  { a: [596.8, -684.9], b: [584.1, -690.7], fondo: 9, casas: [
    [14, 6.6, '#efe6c8']] },
  // de Palencia, acera sur, pasos 2-4
  { a: [323.7, -786.8], b: [332.5, -784.3], fondo: 9, casas: [
    [4.5, 6.6, '#a9abad', { tienda: true }], [4.5, 6.6, '#a9abad', { tienda: true }], [10.7, 6.6, '#a9abad', { tienda: true }]] },
  // de Palencia, acera sur, pasos 5-6
  { a: [391.2, -766.6], b: [401.8, -762.9], fondo: 9, casas: [
    [6.4, 9.4, '#efe6c8'], [4.9, 9.4, '#efe6c8']] },
  // de Palencia, acera sur, paso 7
  { a: [438.7, -752.5], b: [458.7, -747.0], fondo: 9, casas: [
    [10.4, 9.4, '#efe6c8'], [10.4, 9.4, '#efe6c8']] },
  // de Palencia, acera norte, pasos 8-9
  { a: [458.8, -761.2], b: [479.0, -755.6], fondo: 9, casas: [
    [9.8, 9.4, '#efe6c8'], [11.2, 9.4, '#efe6c8']] },
  // de Palencia, acera sur, pasos 10-11
  { a: [473.9, -742.2], b: [491.2, -734.3], fondo: 9, casas: [
    [8.7, 9.4, '#efe6c8'], [10.3, 9.4, '#efe6c8']] },
  // de Palencia, acera norte, paso 12
  { a: [507.0, -741.2], b: [488.8, -749.5], fondo: 9, casas: [
    [10, 9.4, '#efe6c8'], [10, 9.4, '#efe6c8']] },
  // de Palencia, acera sur, paso 13
  { a: [474.0, -742.2], b: [492.0, -733.9], fondo: 9, casas: [
    [9.9, 9.4, '#efe6c8'], [9.9, 9.4, '#efe6c8']] },
  // de Palencia, acera sur, paso 14
  { a: [521.4, -719.9], b: [538.8, -711.9], fondo: 9, casas: [
    [9.6, 9.4, '#efe6c8'], [9.6, 9.4, '#efe6c8']] },
  // de Palencia, acera sur, pasos 15-16
  { a: [546.4, -709.0], b: [590.3, -689.4], fondo: 9, casas: [
    [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7']] },
  // de Palencia, acera norte, paso 17
  { a: [601.6, -699.6], b: [582.3, -708.4], fondo: 9, casas: [
    [10.6, 6.6, '#f1eee7'], [10.6, 6.6, '#f1eee7']] },
  // de Cáceres, acera sur, pasos 1-4
  { a: [682.1, -401.7], b: [645.9, -422.4], fondo: 9, casas: [
    [5.4, 6.6, '#e6d3b8'], [8.8, 6.6, '#e6d3b8'], [8.8, 6.6, '#e6d3b8'], [9.3, 6.6, '#e6d3b8'], [9.3, 6.6, '#e6d3b8']] },
  // de Cáceres, acera sur, paso 6
  { a: [639.1, -426.3], b: [627.4, -433.1], fondo: 9, casas: [
    [13.5, 4.0, '#f1eee7']] },
  // de Cáceres, acera sur, paso 8
  { a: [620.0, -437.2], b: [608.6, -443.7], fondo: 9, casas: [
    [13.2, 4.0, '#f1eee7']] },
  // de Cáceres, acera sur, paso 10
  { a: [600.8, -448.3], b: [589.9, -454.6], fondo: 9, casas: [
    [12.6, 4.0, '#f1eee7']] },
  // Carretera de los Marmoles, acera sur, pasos 16-20
  { a: [1441.4, -1251.6], b: [1391.1, -1207.2], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [10.8, 4.0, '#f1eee7'], [10.8, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7']] },
  // Carretera de los Marmoles, acera norte, paso 43
  { a: [916.0, -998.2], b: [907.4, -994.1], fondo: 9, casas: [
    [9.5, 6.6, '#f1eee7']] },
  // de Salamanca, acera oeste, paso 1
  { a: [434.7, -767.2], b: [443.1, -783.9], fondo: 9, casas: [
    [9.4, 6.6, '#f1eee7'], [9.4, 6.6, '#f1eee7']] },
  // de Salamanca, acera este, paso 2
  { a: [463.7, -800.4], b: [458.3, -789.7], fondo: 9, casas: [
    [6, 6.6, '#f1eee7'], [6, 6.6, '#e9c3a4']] },
  // de Salamanca, acera oeste, pasos 3-5
  { a: [454.0, -805.1], b: [457.4, -811.8], fondo: 9, casas: [
    [2.2, 6.6, '#e9c3a4'], [2.2, 6.6, '#d9b996'], [5.5, 6.6, '#d9b996'], [5.5, 0, B, { fondo: 16 }], [2.2, 6.6, '#e6d3b8'], [2.2, 4.0, '#e4cfc9']] },
  // de Salamanca, acera oeste, pasos 6-13
  { a: [469.9, -832.9], b: [491.9, -876.6], fondo: 9, casas: [
    [4.5, 4.0, '#9d9890'], [3.4, 4.0, '#e9c3a4'], [3.4, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7'], [11.5, 4.0, '#f1eee7'], [8.1, 0, B, { fondo: 16 }], [8.1, 4.0, '#d9b996'], [5.3, 4.0, '#d9b996'], [5.3, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // de Salamanca, acera este, paso 1
  { a: [445.6, -765.4], b: [452.6, -779.2], fondo: 9, casas: [
    [7.7, 6.6, '#efe6c8'], [7.7, 6.6, '#efe6c8']] },
  // de Salamanca, acera oeste, paso 2
  { a: [453.9, -805.1], b: [448.6, -794.6], fondo: 9, casas: [
    [11.8, 6.6, '#efe6c8']] },
  // de Salamanca, acera este, pasos 3-11
  { a: [459.1, -791.5], b: [501.5, -875.4], fondo: 9, casas: [
    [9.1, 4.0, '#f1eee7'], [11.1, 4.0, '#e2c079'], [7.3, 4.0, '#efe6c8'], [7.3, 4.0, '#efe6c8'], [10.7, 4.0, '#f1eee7'], [6.7, 4.0, '#dd7d70'], [5, 4.0, '#e6d3b8'], [5, 4.0, '#dd7d70'], [7, 4.0, '#e6d3b8'], [7, 4.0, '#e6d3b8'], [11.5, 4.0, '#f1eee7'], [6.2, 0, B, { fondo: 16 }]] },
  // de Salamanca, acera este, pasos 12-13
  { a: [508.4, -889.6], b: [513.5, -899.8], fondo: 9, casas: [
    [4.6, 6.6, '#f1eee7'], [6.8, 6.6, '#e6d3b8']] },
  // de Zamora, acera este, pasos 2-6
  { a: [555.0, -878.3], b: [529.6, -829.3], fondo: 9, casas: [
    [12.8, 9.4, '#efe6c8'], [11.8, 9.4, '#efe6c8'], [9.9, 9.4, '#efe6c8'], [10.1, 9.4, '#efe6c8'], [10.6, 9.4, '#efe6c8']] },
  // de Zamora, acera este, pasos 7-8
  { a: [505.4, -782.5], b: [495.1, -762.6], fondo: 9, casas: [
    [11.2, 9.4, '#efe6c8'], [11.2, 4.0, '#f1eee7']] },
  // de Zamora, acera oeste, paso 2
  { a: [544.9, -883.5], b: [539.9, -873.7], fondo: 9, casas: [
    [10.9, 4.0, '#e9c3a4', { tienda: true }]] },
  // de Zamora, acera oeste, pasos 4-8
  { a: [532.5, -859.3], b: [483.5, -764.8], fondo: 9, casas: [
    [7.3, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [9.4, 4.0, '#f1eee7'], [7.3, 6.6, '#efe6c8'], [7.3, 6.6, '#efe6c8']] },
  // de José Alonso, acera oeste, pasos 1-2
  { a: [533.0, -740.0], b: [536.2, -747.4], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // de José Alonso, acera este, pasos 1-2
  { a: [540.6, -726.0], b: [547.3, -741.9], fondo: 9, casas: [
    [13.6, 6.6, '#e6d3b8'], [4.5, 6.6, '#efe6c8']] },
  // del León, acera este, pasos 4-9
  { a: [630.1, -792.4], b: [593.7, -728.5], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [12, 9.4, '#efe6c8'], [10.5, 9.4, '#efe6c8'], [11.3, 9.4, '#efe6c8'], [11.6, 9.4, '#efe6c8'], [12.5, 9.4, '#efe6c8']] },
  // del León, acera oeste, paso 10
  { a: [589.2, -739.1], b: [595.1, -749.6], fondo: 9, casas: [
    [12, 9.4, '#efe6c8']] },
  // del León, acera oeste, pasos 2-9
  { a: [631.3, -812.2], b: [586.2, -732.8], fondo: 9, casas: [
    [6.3, 0, B, { fondo: 16 }], [11.5, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [12, 4.0, '#f1eee7'], [10.5, 4.0, '#f1eee7'], [11.3, 4.0, '#f1eee7'], [11.6, 4.0, '#f1eee7'], [12.5, 4.0, '#f1eee7', { tienda: true }]] },
  // del León, acera este, paso 10
  { a: [597.3, -734.5], b: [603.2, -745.0], fondo: 9, casas: [
    [12, 6.6, '#e9c3a4']] },
  // del León, acera oeste, paso 11
  { a: [575.1, -716.4], b: [571.9, -708.2], fondo: 9, casas: [
    [8.8, 6.6, '#a9abad']] },
  // Puerto Naos, acera norte, paso 3
  { a: [853.6, -284.0], b: [862.6, -292.0], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // Puerto Naos, acera sur, paso 3
  { a: [855.6, -272.7], b: [869.1, -284.7], fondo: 9, casas: [
    [18, 0, B, { fondo: 16 }]] },
  // de Agustín de la Hoz Betancort, acera sur, paso 1
  { a: [873.0, -236.2], b: [882.8, -244.3], fondo: 9, casas: [
    [12.8, 4.0, '#f1eee7', { tienda: true }]] },
  // el Claudiano, acera oeste, paso 1
  { a: [578.0, -229.4], b: [588.2, -247.4], fondo: 9, casas: [
    [10.3, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7']] },
  // el Claudiano, acera este, pasos 2-3
  { a: [598.9, -244.1], b: [608.7, -261.4], fondo: 9, casas: [
    [10, 4.0, '#f1eee7'], [10, 4.0, '#d9b996']] },
  // ===== ALTAVISTA, tercera tanda (Version 190): la carpeta altavista como estaba el 28-11-2026 a las 22:39 =====
  // (medidas con las calles ya ensanchadas de la Version 189)
  // de Bilbao, acera norte, pasos 2-3
  { a: [1073.7, -1601.6], b: [1041.4, -1606.6], fondo: 9, casas: [
    [12.5, 4.0, '#e6d3b8'], [10.1, 4.0, '#e6d3b8', { tienda: true }], [10.1, 4.0, '#e6d3b8', { tienda: true }]] },
  // de Andalucía, acera sur, pasos 1-10
  { a: [245.8, -828.3], b: [149.7, -783.8], fondo: 9, casas: [
    [9.9, 6.6, '#f1eee7'], [9.9, 6.6, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [7.7, 6.6, '#efe6c8'], [7.2, 6.6, '#efe6c8'], [7.2, 6.6, '#efe6c8'], [10.6, 6.6, '#efe6c8'], [10.6, 6.6, '#efe6c8'], [7.5, 6.6, '#f0dd96'], [7.5, 6.6, '#f0dd96'], [7, 6.6, '#f0dd96'], [7.1, 6.6, '#f0dd96'], [6.6, 6.6, '#f0dd96'], [4.5, 6.6, '#f0dd96']] },
  // de Andalucía, acera sur, pasos 11-13
  { a: [131.2, -775.2], b: [108.7, -764.8], fondo: 9, casas: [
    [4.5, 4.0, '#e9b99c'], [6.7, 4.0, '#e9b99c'], [7.4, 4.0, '#e9b99c'], [7.4, 4.0, '#e9b99c']] },
  // de Andalucía, acera sur, paso 15
  { a: [102.6, -762.0], b: [90.9, -756.5], fondo: 9, casas: [
    [12.9, 4.0, '#f1eee7']] },
  // de Andalucía, acera sur, pasos 31-33
  { a: [-70.5, -681.5], b: [-95.7, -669.7], fondo: 9, casas: [
    [12.5, 4.0, '#f1eee7'], [6.6, 4.0, '#f1eee7', { tienda: true }], [8.7, 4.0, '#f1eee7']] },
  // de Andalucía, acera norte, pasos 1-5
  { a: [241.9, -838.6], b: [167.8, -804.3], fondo: 9, casas: [
    [10.3, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [7.7, 4.0, '#f1eee7'], [7.2, 4.0, '#9d9890'], [7.2, 4.0, '#9d9890'], [11.2, 4.0, '#9d9890'], [11.2, 4.0, '#9d9890']] },
  // de Andalucía, acera norte, pasos 6-15
  { a: [163.6, -801.7], b: [84.7, -765.1], fondo: 9, casas: [
    [8.9, 0, B, { fondo: 16 }], [7, 4.0, '#f0dd96'], [7.1, 4.0, '#f0dd96'], [6.6, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7'], [6.7, 4.0, '#f1eee7'], [9.7, 4.0, '#f1eee7'], [13.2, 4.0, '#f1eee7'], [13.5, 4.0, '#9d9890']] },
  // de Andalucía, acera norte, paso 32
  { a: [-81.5, -687.8], b: [-99.4, -679.4], fondo: 9, casas: [
    [9.9, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7']] },
  // de Andalucía, acera norte, pasos 34-36
  { a: [-109.3, -674.2], b: [-132.2, -660.4], fondo: 9, casas: [
    [5.5, 6.6, '#f1eee7'], [13.6, 6.6, '#f1eee7', { tienda: true }], [7.6, 6.6, '#e6d3b8']] },
  // de Andalucía, acera norte, pasos 37-40
  { a: [-145.3, -653.4], b: [-208.4, -616.1], fondo: 9, casas: [
    [10.3, 9.4, '#f1eee7'], [7.9, 9.4, '#f1eee7'], [7.9, 9.4, '#f1eee7'], [10, 9.4, '#f1eee7'], [10, 9.4, '#f1eee7'], [9.1, 9.4, '#f1eee7'], [9.1, 9.4, '#f1eee7'], [9.1, 9.4, '#f1eee7']] },
  // Chafaris, acera oeste, paso 4
  { a: [92.8, -697.8], b: [88.8, -707.0], fondo: 9, casas: [
    [10, 6.6, '#f1eee7', { tienda: true }]] },
  // el Salvador, acera sur, pasos 1-4
  { a: [300.8, -916.6], b: [241.6, -887.7], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7', { tienda: true }], [9, 4.0, '#f1eee7', { tienda: true }], [9, 4.0, '#f1eee7', { tienda: true }], [12.6, 4.0, '#f1eee7'], [12.6, 4.0, '#e2c079'], [11.1, 4.0, '#f1eee7'], [11.1, 4.0, '#f1eee7']] },
  // el Salvador, acera norte, paso 3
  { a: [279.9, -918.6], b: [263.5, -910.5], fondo: 9, casas: [
    [9.1, 6.6, '#f1eee7', { tienda: true }], [9.1, 6.6, '#f1eee7', { tienda: true }]] },
  // del Arcipreste de Hita, acera este, pasos 1-3
  { a: [283.5, -1592.5], b: [273.2, -1537.9], fondo: 9, casas: [
    [7.9, 4.0, '#efe6c8'], [7.9, 4.0, '#efe6c8'], [7.9, 4.0, '#efe6c8'], [9.1, 4.0, '#d9b996'], [9.1, 4.0, '#f1eee7'], [13.5, 4.0, '#9d9890']] },
  // del Arcipreste de Hita, acera oeste, paso 1
  { a: [270.2, -1586.9], b: [267.3, -1571.6], fondo: 9, casas: [
    [7.8, 6.6, '#e6d3b8'], [7.8, 6.6, '#f1eee7']] },
  // del Arcipreste de Hita, acera oeste, pasos 2-5
  { a: [266.4, -1559.0], b: [258.0, -1512.6], fondo: 9, casas: [
    [5.9, 4.0, '#f1eee7'], [9.8, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7']] },
  // Telesforo Bravo, acera este, pasos 2-6
  { a: [356.7, -1578.9], b: [347.7, -1522.3], fondo: 9, casas: [
    [7.3, 4.0, '#f1eee7'], [7.3, 4.0, '#f1eee7'], [10.7, 4.0, '#f1eee7'], [11, 4.0, '#f1eee7'], [5.4, 4.0, '#f1eee7'], [5.4, 4.0, '#d9b996'], [5.1, 4.0, '#f1eee7'], [5.1, 4.0, '#efe6c8']] },
  // Telesforo Bravo, acera este, pasos 12-20
  { a: [337.4, -1459.4], b: [325.0, -1384.8], fondo: 9, casas: [
    [4.5, 0, B, { fondo: 16, solar: 'coches' }], [12.3, 4.0, '#f1eee7'], [13, 4.0, '#e6d3b8'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7'], [7.5, 4.0, '#f1eee7'], [11.6, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7'], [20.1, 0, B, { fondo: 16, solar: 'coches' }], [4.5, 4.0, '#e4cfc9']] },
  // Telesforo Bravo, acera oeste, paso 2
  { a: [346.9, -1573.1], b: [345.6, -1565.4], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7']] },
  // Telesforo Bravo, acera oeste, paso 3
  { a: [345.6, -1565.4], b: [344.4, -1557.9], fondo: 9, casas: [
    [7.6, 4.0, '#f1eee7']] },
  // Telesforo Bravo, acera oeste, pasos 4-7
  { a: [344.3, -1557.9], b: [337.6, -1516.0], fondo: 9, casas: [
    [13.6, 4.0, '#f1eee7'], [10.9, 4.0, '#f1eee7'], [10.7, 4.0, '#efe6c8'], [7.2, 4.0, '#f1eee7']] },
  // Telesforo Bravo, acera oeste, pasos 17-21
  { a: [319.0, -1400.4], b: [306.7, -1326.9], fondo: 9, casas: [
    [2.5, 4.0, '#f1eee7'], [2.5, 0, B, { fondo: 16 }], [8.2, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [8.1, 6.6, '#e2c079'], [8.1, 6.6, '#e2c079'], [8.5, 6.6, '#f1eee7'], [8.5, 6.6, '#f1eee7']] },
  // de Calderón de la Barca, acera sur, paso 1
  { a: [-108.9, -699.8], b: [-90.8, -708.1], fondo: 9, casas: [
    [10, 4.0, '#e2c079'], [10, 4.0, '#f1eee7']] },
  // de Calderón de la Barca, acera sur, paso 2
  { a: [-79.3, -713.3], b: [-72.5, -716.5], fondo: 9, casas: [
    [7.5, 6.6, '#f1eee7']] },
  // de Calderón de la Barca, acera sur, paso 4
  { a: [-47.8, -718.4], b: [-36.9, -723.4], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // Menéndez y Pelayo, acera norte, pasos 9-18
  { a: [40.7, -859.6], b: [167.5, -918.5], fondo: 9, casas: [
    [9, 4.0, '#f1eee7'], [9, 4.0, '#d9b996'], [8.1, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [13.9, 4.0, '#efe6c8'], [12.5, 4.0, '#efe6c8'], [7.4, 4.0, '#efe6c8'], [7.4, 4.0, '#efe6c8'], [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [21.6, 0, B, { fondo: 16 }]] },
  // Menéndez y Pelayo, acera sur, paso 2
  { a: [-104.0, -776.1], b: [-97.0, -779.4], fondo: 9, casas: [
    [7.8, 4.0, '#9d9890']] },
  // Menéndez y Pelayo, acera sur, pasos 9-18
  { a: [46.2, -850.1], b: [122.8, -885.7], fondo: 9, casas: [
    [8.5, 6.6, '#f1eee7'], [8.5, 6.6, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [9.9, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [4, 4.0, '#9d9890'], [4, 4.0, '#f1eee7'], [13.9, 4.0, '#9d9890'], [12.5, 6.6, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [12.7, 4.0, '#d9b996'], [12.7, 0, B, { fondo: 16 }], [4.5, 4.0, '#f1eee7']] },
  // del Doctor Ramón y Cajal, acera sur, pasos 1-16
  { a: [114.4, -935.3], b: [23.0, -891.3], fondo: 9, casas: [
    [4.5, 6.6, '#f1eee7'], [13.9, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [13.6, 4.0, '#e6d3b8'], [10.3, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [3.5, 4.0, '#f1eee7'], [3.5, 4.0, '#e2c079'], [3.6, 4.0, '#e2c079'], [3.6, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7'], [5.2, 4.0, '#f1eee7'], [5.2, 4.0, '#a9abad'], [9.8, 4.0, '#f1eee7'], [7, 6.6, '#f1eee7'], [8.4, 6.6, '#d9b996'], [8.4, 6.6, '#d9b996'], [18.9, 0, B, { fondo: 16 }]] },
  // del Doctor Ramón y Cajal, acera norte, pasos 1-16
  { a: [160.4, -966.7], b: [21.0, -899.5], fondo: 9, casas: [
    [4.5, 4.0, '#f0dd96'], [13.9, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7'], [10, 4.0, '#f1eee7'], [13.6, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [10.1, 4.0, '#f1eee7'], [5.1, 0, B, { fondo: 16 }], [5.1, 4.0, '#e6d3b8'], [7.1, 4.0, '#f1eee7'], [7.1, 4.0, '#f1eee7'], [7.2, 4.0, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [9.8, 4.0, '#9d9890'], [7, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.4, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7'], [8.6, 4.0, '#f1eee7']] },
  // de Huelva, acera norte, paso 1
  { a: [-88.2, -653.7], b: [-63.0, -665.5], fondo: 9, casas: [
    [9.3, 4.0, '#f1eee7'], [9.3, 4.0, '#f1eee7'], [9.3, 4.0, '#f1eee7']] },
  // de Huelva, acera norte, paso 2
  { a: [-63.0, -665.5], b: [-52.1, -670.6], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // de Huelva, acera sur, paso 4
  { a: [-16.4, -675.4], b: [-8.1, -679.2], fondo: 9, casas: [
    [9.2, 6.6, '#a9abad']] },
  // de Néstor de la Torre, acera norte, paso 2
  { a: [545.6, -1789.7], b: [557.5, -1787.9], fondo: 9, casas: [
    [12, 4.0, '#e6d3b8']] },
  // de Néstor de la Torre, acera norte, paso 4
  { a: [607.8, -1779.7], b: [620.6, -1777.6], fondo: 9, casas: [
    [12.9, 4.0, '#f1eee7', { tienda: true }]] },
  // de Néstor de la Torre, acera sur, pasos 2-4
  { a: [540.7, -1778.1], b: [621.7, -1765.3], fondo: 9, casas: [
    [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8.3, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [12.5, 4.0, '#f1eee7'], [12.5, 4.0, '#e6d3b8']] },
  // Fasnia, acera sur, paso 8
  { a: [252.8, -1589.7], b: [270.1, -1587.4], fondo: 9, casas: [
    [8.7, 4.0, '#e6d3b8'], [8.7, 4.0, '#e6d3b8']] },
  // Fasnia, acera sur, paso 10
  { a: [356.8, -1579.0], b: [375.4, -1575.7], fondo: 9, casas: [
    [9.4, 6.6, '#f0dd96'], [9.4, 6.6, '#f0dd96']] },
  // Tornajo, acera este, pasos 1-5
  { a: [375.4, -2034.1], b: [366.3, -1982.3], fondo: 9, casas: [
    [10.4, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [11.4, 4.0, '#f1eee7'], [5, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7']] },
  // Tornajo, acera este, paso 6
  { a: [363.3, -1977.7], b: [360.9, -1964.4], fondo: 9, casas: [
    [13.5, 4.0, '#f1eee7']] },
  // Tornajo, acera oeste, pasos 1-6
  { a: [360.4, -2035.1], b: [348.5, -1967.8], fondo: 9, casas: [
    [8.7, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [5.7, 4.0, '#d9b996'], [5.7, 4.0, '#f1eee7'], [5, 4.0, '#f1eee7'], [12, 6.6, '#f1eee7'], [13.4, 4.0, '#f1eee7']] },
  // las Quemadas, acera oeste, pasos 1-2
  { a: [364.0, -1747.2], b: [371.0, -1785.5], fondo: 9, casas: [
    [10.5, 6.6, '#f1eee7', { tienda: true }], [10.5, 6.6, '#f1eee7', { tienda: true }], [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7']] },
  // las Quemadas, acera oeste, paso 13
  { a: [403.6, -1956.4], b: [406.3, -1970.0], fondo: 9, casas: [
    [13.9, 4.0, '#f1eee7']] },
  // las Quemadas, acera oeste, pasos 14-17
  { a: [407.4, -1975.3], b: [417.4, -2025.4], fondo: 9, casas: [
    [13.8, 6.6, '#f1eee7'], [9.2, 6.6, '#f1eee7'], [9.2, 6.6, '#f1eee7'], [10.3, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7']] },
  // las Quemadas, acera este, pasos 1-2
  { a: [385.7, -1751.8], b: [391.7, -1784.7], fondo: 9, casas: [
    [12.6, 6.6, '#f1eee7'], [10.4, 4.0, '#9d9890'], [10.4, 4.0, '#9d9890']] },
  // las Quemadas, acera este, pasos 4-6
  { a: [396.0, -1823.6], b: [400.4, -1847.4], fondo: 9, casas: [
    [9, 6.6, '#f1eee7'], [9.2, 6.6, '#f1eee7'], [6, 6.6, '#f1eee7']] },
  // Vizcaya, acera sur, pasos 1-13
  { a: [612.4, -1061.2], b: [499.8, -1164.7], fondo: 9, casas: [
    [9.1, 6.6, '#efe6c8'], [9.1, 6.6, '#efe6c8'], [9.1, 6.6, '#efe6c8'], [8.7, 6.6, '#efe6c8'], [8.7, 6.6, '#efe6c8'], [9.3, 6.6, '#efe6c8'], [9.7, 6.6, '#efe6c8'], [5.6, 6.6, '#efe6c8'], [6.9, 6.6, '#efe6c8'], [9.6, 6.6, '#efe6c8'], [5.9, 6.6, '#efe6c8'], [4.5, 6.6, '#efe6c8'], [4.5, 6.6, '#efe6c8'], [4.5, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [10, 6.6, '#efe6c8'], [8.9, 4.0, '#9d9890'], [8.9, 4.0, '#9d9890'], [8.9, 4.0, '#9d9890']] },
  // Vizcaya, acera sur, pasos 15-16
  { a: [461.1, -1199.9], b: [475.0, -1187.1], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7', { tienda: true }], [9.4, 0, B, { fondo: 16 }]] },
  // Vizcaya, acera sur, pasos 17-19
  { a: [428.7, -1230.2], b: [409.5, -1248.3], fondo: 9, casas: [
    [8.2, 6.6, '#f1eee7'], [12.1, 4.0, '#f1eee7', { tienda: true }], [6.2, 4.0, '#f1eee7', { tienda: true }]] },
  // Vizcaya, acera norte, paso 1
  { a: [620.2, -1069.3], b: [607.9, -1080.6], fondo: 9, casas: [
    [8.3, 6.6, '#f1eee7'], [8.3, 6.6, '#f1eee7']] },
  // Vizcaya, acera norte, pasos 2-7
  { a: [590.1, -1095.4], b: [560.8, -1122.2], fondo: 9, casas: [
    [2.6, 6.6, '#e6d3b8'], [2.6, 0, B, { fondo: 16 }], [9.3, 4.0, '#e9b99c'], [9.7, 6.6, '#efe6c8'], [2.8, 6.6, '#f1eee7'], [2.8, 6.6, '#e9b99c'], [6.9, 4.0, '#f1eee7'], [4.5, 4.0, '#9d9890']] },
  // Vizcaya, acera norte, pasos 8-12
  { a: [553.6, -1128.9], b: [541.3, -1140.1], fondo: 9, casas: [
    [4.5, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7'], [4.5, 6.6, '#f1eee7'], [4.5, 6.6, '#f1eee7'], [9.6, 0, B, { fondo: 16, solar: 'coches' }]] },
  // Vizcaya, acera norte, pasos 13-14
  { a: [518.5, -1162.7], b: [501.8, -1178.1], fondo: 9, casas: [
    [8.2, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7'], [6.4, 0, B, { fondo: 16, solar: 'coches' }]] },
  // Vizcaya, acera norte, pasos 17-18
  { a: [439.3, -1234.7], b: [419.8, -1253.0], fondo: 9, casas: [
    [12.7, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7']] },
  // la Majada, acera este, pasos 2-5
  { a: [263.5, -2028.1], b: [255.9, -1985.1], fondo: 9, casas: [
    [9.2, 6.6, '#f1eee7'], [9.2, 6.6, '#f1eee7'], [11.3, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [5.1, 4.0, '#f1eee7']] },
  // la Majada, acera oeste, paso 1
  { a: [250.8, -2037.2], b: [249.0, -2027.3], fondo: 9, casas: [
    [10, 4.0, '#f1eee7']] },
  // la Majada, acera oeste, pasos 2-5
  { a: [248.3, -2018.0], b: [242.6, -1985.3], fondo: 9, casas: [
    [5.7, 6.6, '#f1eee7'], [11.3, 6.6, '#f1eee7'], [8.9, 6.6, '#f1eee7'], [7.2, 6.6, '#f1eee7']] },
  // del Coronel Capaz, acera sur, pasos 2-3
  { a: [-92.4, -1015.8], b: [-70.2, -1024.7], fondo: 9, casas: [
    [9.9, 4.0, '#f1eee7'], [14, 4.0, '#f1eee7']] },
  // De Ángel Ganivet, acera sur, paso 1
  { a: [139.7, -1059.9], b: [118.5, -1051.4], fondo: 9, casas: [
    [7.6, 4.0, '#f1eee7', { tienda: true }], [7.6, 4.0, '#f1eee7', { tienda: true }], [7.6, 4.0, '#f1eee7', { tienda: true }]] },
  // De Ángel Ganivet, acera sur, pasos 2-10
  { a: [118.4, -1051.7], b: [27.6, -1015.2], fondo: 9, casas: [
    [8.7, 4.0, '#efe6c8', { tienda: true }], [7.9, 6.6, '#efe6c8'], [7.9, 6.6, '#efe6c8'], [12.3, 4.0, '#e2c079', { tienda: true }], [9.5, 4.0, '#f1eee7'], [12.6, 4.0, '#e6d3b8'], [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [11.6, 4.0, '#f1eee7'], [9.3, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // De Ángel Ganivet, acera sur, paso 12
  { a: [-42.9, -987.9], b: [-56.7, -982.2], fondo: 9, casas: [
    [7.5, 6.6, '#f1eee7', { tienda: true }], [7.5, 6.6, '#f1eee7', { tienda: true }]] },
  // De Ángel Ganivet, acera norte, pasos 1-4
  { a: [133.9, -1070.3], b: [87.7, -1051.7], fondo: 9, casas: [
    [6.9, 4.0, '#a9abad'], [6.9, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7'], [4.5, 6.6, '#f1eee7', { tienda: true }]] },
  // De Ángel Ganivet, acera norte, pasos 6-11
  { a: [81.1, -1049.3], b: [14.5, -1022.5], fondo: 9, casas: [
    [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [7.8, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [11.6, 6.6, '#d9b996'], [9.3, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [8.1, 4.0, '#f1eee7'], [4.5, 6.6, '#f1eee7', { tienda: true }]] },
  // de Honduras, acera norte, paso 3
  { a: [-94.3, -1140.2], b: [-77.5, -1147.5], fondo: 9, casas: [
    [9.2, 4.0, '#f1eee7'], [9.2, 4.0, '#f1eee7']] },
  // de Honduras, acera norte, paso 5
  { a: [-70.5, -1149.9], b: [-63.9, -1152.8], fondo: 9, casas: [
    [7.2, 4.0, '#f1eee7']] },
  // de Juan Sebastián el Cano, acera norte, paso 11
  { a: [-32.0, -929.6], b: [-26.0, -932.5], fondo: 9, casas: [
    [6.7, 4.0, '#f1eee7']] },
  // de Juan Sebastián el Cano, acera sur, paso 11
  { a: [-27.8, -919.1], b: [-21.1, -922.3], fondo: 9, casas: [
    [3.7, 4.0, '#f1eee7'], [3.7, 4.0, '#e6d3b8']] },
  // Garcilaso de la Vega, acera oeste, pasos 2-3
  { a: [212.1, -970.4], b: [215.7, -991.8], fondo: 9, casas: [
    [13.8, 4.0, '#e6d3b8'], [7.9, 0, B, { fondo: 16, solar: 'coches' }]] },
  // Garcilaso de la Vega, acera oeste, pasos 4-8
  { a: [219.4, -1015.6], b: [227.9, -1069.1], fondo: 9, casas: [
    [7.3, 0, B, { fondo: 16, solar: 'coches' }], [9.1, 4.0, '#f1eee7'], [9.1, 4.0, '#f1eee7'], [6, 4.0, '#efe6c8'], [6, 4.0, '#a9abad'], [4.5, 4.0, '#9d9890'], [7.1, 4.0, '#9d9890'], [7.1, 4.0, '#f1eee7']] },
  // Garcilaso de la Vega, acera oeste, pasos 9-13
  { a: [228.0, -1069.6], b: [234.1, -1110.5], fondo: 9, casas: [
    [11.8, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [4.8, 4.0, '#9d9890']] },
  // Garcilaso de la Vega, acera oeste, paso 14
  { a: [234.8, -1111.0], b: [236.4, -1121.6], fondo: 9, casas: [
    [10.7, 4.0, '#f1eee7']] },
  // Garcilaso de la Vega, acera este, paso 1
  { a: [218.1, -942.8], b: [222.4, -969.1], fondo: 9, casas: [
    [13.3, 6.6, '#f1eee7'], [13.3, 4.0, '#f1eee7']] },
  // Garcilaso de la Vega, acera este, pasos 2-3
  { a: [223.9, -977.6], b: [226.0, -990.5], fondo: 9, casas: [
    [2.4, 4.0, '#f1eee7'], [2.4, 0, B, { fondo: 16 }], [8.3, 4.0, '#f1eee7']] },
  // Garcilaso de la Vega, acera este, pasos 4-5
  { a: [230.0, -1015.4], b: [233.0, -1033.4], fondo: 9, casas: [
    [5.8, 4.0, '#f1eee7'], [12.5, 4.0, '#f1eee7']] },
  // Garcilaso de la Vega, acera este, pasos 6-14
  { a: [234.5, -1041.9], b: [245.7, -1117.1], fondo: 9, casas: [
    [9.2, 6.6, '#efe6c8'], [4.5, 4.0, '#efe6c8'], [6.6, 4.0, '#9d9890'], [6.6, 4.0, '#efe6c8'], [13.4, 4.0, '#f1eee7'], [8.7, 4.0, '#f1eee7'], [8.2, 4.0, '#f1eee7'], [8, 4.0, '#f1eee7'], [8.5, 4.0, '#f1eee7'], [4.5, 4.0, '#f1eee7']] },
  // de Cádiz, acera oeste, paso 9
  { a: [368.9, -951.0], b: [372.1, -971.4], fondo: 9, casas: [
    [10.3, 4.0, '#a9abad', { tienda: true }], [10.3, 4.0, '#a9abad', { tienda: true }]] },
  // de Valladolid, acera este, pasos 1-2
  { a: [479.4, -911.5], b: [467.7, -888.8], fondo: 9, casas: [
    [8.3, 4.0, '#9d9890'], [8.3, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7']] },
  // de Valladolid, acera este, paso 3
  { a: [461.0, -875.9], b: [458.7, -871.4], fondo: 9, casas: [
    [5.1, 4.0, '#a9abad']] },
  // de Valladolid, acera este, pasos 4-6
  { a: [458.5, -871.5], b: [445.3, -845.7], fondo: 9, casas: [
    [7.5, 4.0, '#f1eee7'], [7.4, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7'], [7, 4.0, '#f1eee7']] },
  // de Valladolid, acera este, pasos 8-9
  { a: [430.8, -816.9], b: [425.3, -806.3], fondo: 9, casas: [
    [6.1, 6.6, '#efe6c8'], [5.8, 6.6, '#efe6c8']] },
  // de Valladolid, acera este, paso 10
  { a: [425.2, -806.3], b: [419.8, -795.7], fondo: 9, casas: [
    [11.9, 6.6, '#efe6c8']] },
  // de Valladolid, acera este, paso 11
  { a: [419.8, -795.7], b: [411.2, -779.0], fondo: 9, casas: [
    [9.4, 6.6, '#efe6c8'], [9.4, 6.6, '#efe6c8']] },
  // de Valladolid, acera oeste, pasos 1-2
  { a: [464.3, -921.5], b: [452.7, -898.8], fondo: 9, casas: [
    [9.3, 4.0, '#f1eee7'], [9.3, 4.0, '#f1eee7'], [6.9, 4.0, '#f1eee7']] },
  // de Valladolid, acera oeste, pasos 4-8
  { a: [448.1, -874.7], b: [420.4, -820.8], fondo: 9, casas: [
    [5.7, 4.0, '#f1eee7'], [7.4, 4.0, '#e6d3b8'], [10.7, 4.0, '#e6d3b8'], [11, 6.6, '#f1eee7'], [11, 6.6, '#f1eee7'], [15, 0, B, { fondo: 16 }]] },
  // de Valladolid, acera oeste, paso 12
  { a: [426.2, -832.7], b: [420.1, -820.9], fondo: 9, casas: [
    [13.3, 0, B, { fondo: 16 }]] },
  // Pablo Picasso, acera sur, paso 1
  { a: [256.0, -1114.6], b: [247.0, -1117.8], fondo: 9, casas: [
    [9.5, 4.0, '#f1eee7']] },
  // Pablo Picasso, acera sur, paso 3
  { a: [225.1, -1125.0], b: [213.6, -1128.6], fondo: 9, casas: [
    [12, 4.0, '#f1eee7']] },
  // de San Juan de la Cruz, acera este, pasos 2-6
  { a: [194.2, -1213.7], b: [207.6, -1289.6], fondo: 9, casas: [
    [10.8, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [7.6, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#f1eee7'], [8.9, 4.0, '#9d9890'], [8.9, 4.0, '#9d9890'], [7.9, 4.0, '#f1eee7'], [7.9, 4.0, '#f1eee7']] },
  // Cervantes, acera norte, paso 1
  { a: [403.9, -1503.5], b: [390.8, -1505.7], fondo: 9, casas: [
    [13.3, 4.0, '#f1eee7']] },
  // de Francisco Matallana Cabrera, acera sur, paso 1
  { a: [146.6, -1978.8], b: [141.6, -1974.5], fondo: 9, casas: [
    [6.7, 6.6, '#f1eee7', { tienda: true }]] },
  // Guigua, acera norte, paso 2
  { a: [-13.9, -1551.4], b: [-4.9, -1549.8], fondo: 9, casas: [
    [9.2, 6.6, '#f1eee7']] },
  // Guatisea, acera sur, paso 2
  { a: [101.4, -1615.9], b: [88.6, -1618.2], fondo: 9, casas: [
    [13, 4.0, '#9d9890']] },
  // Guatisea, acera norte, paso 6
  { a: [64.0, -1645.8], b: [42.1, -1650.1], fondo: 9, casas: [
    [11.1, 6.6, '#efe6c8'], [11.1, 6.6, '#efe6c8']] },
  // ===== FOTOS NUEVAS (Version 191): la carpeta como estaba el 29-11-2026 a las 13:20, solo los pasos capturados =====
  // ===== despues de la Version 190 (Altavista: Temisa, Blasco Ibanez, Cervantes, Filipinas, Guasia, Guigua, Leopoldo =====
  // ===== Von Buch, Mosta, Pablo Picasso, Padre Claret, Pena del Espino, Regulo; Argana Baja: Alfonso XIII). Titerroy no =====
  // ===== (la cola lo esta repitiendo ahora) =====
  // Temisa, acera este, pasos 14-15 (altavista, intento 2)
  { a: [-50.9, -1415.2], b: [-37.5, -1412.8], fondo: 9, casas: [
    [6.5, 4, '#f1eee7'], [7.2, 6.6, '#efe3c4']] },
  // Temisa, acera este, paso 26 (altavista, intento 2)
  { a: [-17.8, -1594.6], b: [-19.6, -1584.7], fondo: 9, casas: [
    [4, 6.6, '#efe3c4'], [6, 6.6, '#f1eee7']] },
  // Temisa, acera oeste, paso 27 (altavista, intento 1)
  { a: [-46.8, -1406.3], b: [-52.5, -1407.4], fondo: 9, casas: [
    [5.8, 0, '#f1eee7', { solar: 'abierto' }]] },
  // Temisa, acera este, pasos 43-48 (altavista, intento 2)
  { a: [12.4, -1818], b: [25, -1885.6], fondo: 9, casas: [
    [10, 4.4, '#efe3c4', { tienda: true }], [10, 4.4, '#efe3c4', { tienda: true }], [14, 4.4, '#f1eee7'], [9, 0, '#f1eee7', { solar: 'tapia' }], [7.5, 6.6, '#f1eee7'], [7.5, 6.6, '#f1eee7'], [8.8, 0, '#f1eee7', { solar: 'abierto' }]] },
  // Temisa, acera este, paso 49 (altavista, intento 2)
  { a: [34.2, -1883], b: [32.5, -1873.1], fondo: 9, casas: [
    [5, 6.6, '#dcb98c'], [5, 6.6, '#dcb98c']] },
  // Temisa, acera norte, paso 50 (altavista, intento 2)
  { a: [36.5, -1896.3], b: [30.4, -1890.5], fondo: 9, casas: [
    [8.5, 0, '#f1eee7', { solar: 'abierto' }]] },
  // Temisa, acera este, pasos 6-8 (altavista, intento 1)
  { a: [7.9, -1788.8], b: [-0.3, -1742.1], fondo: 9, casas: [
    [12, 4, '#f1eee7'], [7.3, 6.6, '#dcb98c'], [7.3, 6.6, '#dcb98c'], [7.3, 6.6, '#dcb98c'], [13.5, 4, '#f1eee7']] },
  // Temisa, acera este, paso 9 (altavista, intento 1)
  { a: [8.7, -1735.8], b: [6.9, -1725.9], fondo: 9, casas: [
    [10, 4, '#f1eee7']] },
  // Temisa, acera este, pasos 11-13 (altavista, intento 1)
  { a: [-5.4, -1720.3], b: [-14.5, -1671.3], fondo: 9, casas: [
    [14, 4, '#f1eee7'], [10, 6.6, '#f1eee7'], [10, 4, '#f1eee7'], [15.8, 6.6, '#efe3c4', { tienda: true }]] },
  // Temisa, acera este, paso 20 (altavista, intento 1)
  { a: [-23.8, -1561.6], b: [-25.3, -1553.5], fondo: 9, casas: [
    [8.2, 0, '#f1eee7', { solar: 'tapia' }]] },
  // Temisa, acera este, paso 24 (altavista, intento 1)
  { a: [-41.8, -1463.7], b: [-43.3, -1455.8], fondo: 9, casas: [
    [4, 6.6, '#c9ccd0'], [4, 6.6, '#f1eee7']] },
  // Temisa, acera este, paso 26 (altavista, intento 1)
  { a: [-40.7, -1410.9], b: [-41.8, -1405.4], fondo: 9, casas: [
    [5.6, 4, '#efe3c4']] },
  // Blasco Ibañez, acera oeste, paso 15 (altavista, intento 1)
  { a: [108.8, -1131.3], b: [112.1, -1123.5], fondo: 9, casas: [
    [4.2, 4, '#bfbcb3'], [4.2, 6.6, '#e3a35c']] },
  // Blasco Ibañez, acera sur, paso 27 (altavista, intento 1)
  { a: [173.7, -986.1], b: [177.6, -976.9], fondo: 9, casas: [
    [10, 4, '#f1eee7']] },
  // Blasco Ibañez, acera sur, paso 37 (altavista, intento 1)
  { a: [224.6, -876.6], b: [228.4, -867.7], fondo: 9, casas: [
    [9.7, 4, '#f1eee7']] },
  // Blasco Ibañez, acera este, paso 23 (altavista, intento 1)
  { a: [185.2, -1021.1], b: [190.8, -1020.2], fondo: 9, casas: [
    [5.7, 4, '#c99a6e', { tienda: true }]] },
  // Blasco Ibañez, acera este, paso 36 (altavista, intento 1)
  { a: [246.5, -910.3], b: [245.3, -903.1], fondo: 7, casas: [
    [7.3, 6.6, '#a9abad']] },
  // Blasco Ibañez, acera este, paso 41 (altavista, intento 1)
  { a: [260.4, -861.9], b: [270.1, -859.7], fondo: 9, casas: [
    [5, 6.6, '#f1eee7'], [5, 4, '#f1eee7']] },
  // Cervantes, acera norte, paso 9 (altavista, intento 1)
  { a: [325.3, -1518], b: [317.6, -1519.3], fondo: 9, casas: [
    [7.8, 4, '#f1eee7']] },
  // Cervantes, acera sur, paso 13 (altavista, intento 1)
  { a: [288.3, -1507.7], b: [279.2, -1509.5], fondo: 9, casas: [
    [9.3, 4, '#f1eee7']] },
  // Filipinas, acera norte, paso 2 (altavista, intento 1)
  { a: [-31.8, -1063], b: [-35.8, -1072], fondo: 9, casas: [
    [9.8, 0, '#f1eee7', { solar: 'tapia' }]] },
  // Guasia, acera norte, paso 8 (altavista, intento 2)
  { a: [55.8, -1384.3], b: [46.4, -1386.1], fondo: 9, casas: [
    [9.6, 4, '#f1eee7', { tienda: true }]] },
  // Guasia, acera este, paso 15 (altavista, intento 2)
  { a: [92.3, -1351.1], b: [93.6, -1357.7], fondo: 9, casas: [
    [3.4, 0, '#f1eee7', { solar: 'abierto' }], [3.3, 4, '#f1eee7']] },
  // Guigua, acera sur, paso 2 (altavista, intento 1)
  { a: [-28.6, -1525.3], b: [-26.8, -1534.6], fondo: 9, casas: [
    [9.4, 6.6, '#f1eee7']] },
  // Leopoldo Von Buch, acera este, paso 9 (altavista, intento 1)
  { a: [382.4, -1439], b: [383.9, -1448.9], fondo: 9, casas: [
    [10, 4, '#f1eee7']] },
  // Leopoldo Von Buch, acera este, paso 11 (altavista, intento 1)
  { a: [390.3, -1466.9], b: [391.8, -1476.8], fondo: 9, casas: [
    [10, 4, '#f1eee7', { tienda: true }]] },
  // Leopoldo Von Buch, acera oeste, paso 2 (altavista, intento 1)
  { a: [340.1, -1339.5], b: [332.8, -1340.6], fondo: 9, casas: [
    [7.3, 0, '#f1eee7', { solar: 'coches' }]] },
  // Leopoldo Von Buch, acera este, pasos 6-8 (altavista, intento 2)
  { a: [386.6, -1466.8], b: [393.6, -1465.7], fondo: 9, casas: [
    [7, 4, '#f1eee7']] },
  // Mosta, acera sur, paso 14 (altavista, intento 2)
  { a: [215, -1750.6], b: [206.9, -1752.1], fondo: 9, casas: [
    [8.3, 9.4, '#f1eee7']] },
  // Mosta, acera norte, paso 6 (altavista, intento 2)
  { a: [84.7, -1804.8], b: [90.7, -1803.7], fondo: 9, casas: [
    [6.1, 4, '#e6d3b8']] },
  // Mosta, acera norte, paso 8 (altavista, intento 2)
  { a: [108.2, -1765.3], b: [118, -1763.5], fondo: 9, casas: [
    [10, 4, '#f1eee7']] },
  // Nicolas Estevanez, acera norte, paso 1 (altavista, intento 1)
  { a: [1047.9, -1874.1], b: [1057.3, -1877.4], fondo: 9, casas: [
    [10, 4, '#f1eee7']] },
  // Pablo Picasso, acera sur, paso 9 (altavista, intento 1)
  { a: [145.8, -1132.5], b: [139.1, -1133.3], fondo: 9, casas: [
    [6.7, 6.6, '#f1eee7']] },
  // Padre Claret, acera sur, pasos 3-7 (altavista, intento 2)
  { a: [154.3, -1335.3], b: [153.1, -1327.9], fondo: 9, casas: [
    [7.4, 4, '#f1eee7']] },
  // Padre Claret, acera sur, paso 11 (altavista, intento 2)
  { a: [260.4, -1336.5], b: [251.5, -1337.9], fondo: 9, casas: [
    [3, 4, '#f1eee7', { tienda: true }], [6, 0, '#f1eee7', { solar: 'coches' }]] },
  // Padre Claret, acera sur, paso 12 (altavista, intento 2)
  { a: [257.6, -1321.8], b: [251.9, -1322.7], fondo: 9, casas: [
    [5.7, 4, '#f1eee7', { tienda: true }]] },
  // Padre Claret, acera sur, paso 15 (altavista, intento 2)
  { a: [296, -1328.6], b: [286.2, -1330.3], fondo: 9, casas: [
    [9.9, 0, '#f1eee7', { solar: 'abierto' }]] },
  // Padre Claret, acera norte, paso 2 (altavista, intento 2)
  { a: [147.2, -1367.2], b: [137.4, -1369.5], fondo: 9, casas: [
    [4, 4, '#dcb98c'], [6, 4, '#f1eee7']] },
  // Padre Claret, acera norte, pasos 3-5 (altavista, intento 2)
  { a: [147.7, -1346.7], b: [154.7, -1345.5], fondo: 9, casas: [
    [3.5, 4, '#f1eee7'], [3.6, 4, '#f1eee7']] },
  // Padre Claret, acera norte, paso 6 (altavista, intento 2)
  { a: [192.3, -1357], b: [182.6, -1359.2], fondo: 9, casas: [
    [5, 6.6, '#efe3c4', { tienda: true }], [5, 6.6, '#f1eee7']] },
  // Padre Claret, acera norte, pasos 11-12 (altavista, intento 2)
  { a: [263.1, -1352.6], b: [260.4, -1336.5], fondo: 9, casas: [
    [5.5, 6.6, '#f1eee7'], [10.9, 4, '#f1eee7']] },
  // Peña Del Espino, acera este, paso 2 (altavista, intento 2)
  { a: [307.6, -2040.3], b: [308.9, -2049.1], fondo: 9, casas: [
    [9, 6.6, '#f1eee7']] },
  // Peña Del Espino, acera oeste, pasos 8-11 (altavista, intento 1)
  { a: [263, -1830.3], b: [269.6, -1867], fondo: 9, casas: [
    [7.46, 6.6, '#f1eee7'], [7.46, 6.6, '#f1eee7'], [7.46, 6.6, '#f1eee7'], [7.46, 6.6, '#f1eee7'], [7.46, 6.6, '#f1eee7']] },
  // Regulo, acera sur, paso 4 (altavista, intento 1)
  { a: [204.7, -1884.9], b: [214.6, -1883.2], fondo: 9, casas: [
    [5, 6.6, '#f1eee7'], [5, 4, '#cfcbc2']] },
  // Regulo, acera norte, paso 9 (altavista, intento 2)
  { a: [322.6, -1893.2], b: [332.4, -1891.5], fondo: 9, casas: [
    [10, 6.6, '#f1eee7']] },
  // Regulo, acera norte, paso 24 (altavista, intento 1)
  { a: [429.1, -1851.4], b: [435.1, -1850.4], fondo: 9, casas: [
    [6.1, 0, '#f1eee7', { solar: 'abierto' }]] },
  // Regulo, acera sur, paso 10 (altavista, intento 2)
  { a: [317.2, -1871.2], b: [322.3, -1870.3], fondo: 9, casas: [
    [5.2, 0, '#f1eee7', { solar: 'murete' }]] },
  // Regulo, acera sur, pasos 24-25 (altavista, intento 1)
  { a: [422.3, -1828.8], b: [426.5, -1851.9], fondo: 9, casas: [
    [8, 6.6, '#f1eee7'], [8, 6.6, '#f1eee7'], [7.5, 4, '#f1eee7']] },
  // Alfonso XIII, acera oeste, paso 2 (argana_baja, intento 1)
  { a: [-1528.8, -426.5], b: [-1530.1, -431.3], fondo: 9, casas: [
    [5, 0, '#f1eee7', { solar: 'tapia' }]] },
  // Alfonso XIII, acera oeste, paso 4 (argana_baja, intento 1)
  { a: [-1509.8, -390.1], b: [-1511.1, -395.1], fondo: 9, casas: [
    [2.5, 4, '#e6d3b8'], [2.6, 4, '#f1eee7']] },
  // Alfonso XIII, acera oeste, paso 16 (argana_baja, intento 1)
  { a: [-1462.8, -250.1], b: [-1460.8, -240.6], fondo: 9, casas: [
    [9.7, 6.6, '#efe3c4']] },
  // Alfonso XIII, acera oeste, paso 27 (argana_baja, intento 1)
  { a: [-1408.6, 11.7], b: [-1398.8, 10.2], fondo: 9, casas: [
    [10, 0, '#f1eee7', { solar: 'murete' }]] },
  // Alfonso XIII, acera este, paso 13 (argana_baja, intento 1)
  { a: [-1446.3, -265], b: [-1443.8, -255.3], fondo: 9, casas: [
    [10, 9.4, '#e6c79c']] },
  // ===== FOTOS NUEVAS (Version 194): Titerroy entero y lo capturado despues del 29-11-2026 13:20 (fachadasCasaV194.js) =====
  ...ACERAS_V194,
  // ===== FOTOS NUEVAS (Version 197): Rambla Medular y El Charco, capturado despues del 30-11-2026 09:40 (fachadasCasaV197.js) =====
  ...ACERAS_V197,
  // ===== FOTOS NUEVAS (Version 198): El Charco y Playa Honda, capturado del 30-11-2026 11:42 a 15:32 (fachadasCasaV198.js) =====
  ...ACERAS_V198,
  // ===== FOTOS NUEVAS (Version 205): Playa Honda y Altavista, capturado del 30-11-2026 15:32 al 01-12-2026 11:44 (fachadasCasaV205.js) =====
  ...ACERAS_V205,
  // ===== FOTOS NUEVAS (Version 206): Altavista, capturado el 01-12-2026 de 11:44 a 14:40 (fachadasCasaV206.js) =====
  ...ACERAS_V206,
  // ===== FOTOS NUEVAS (Version 207): Avenida Temisa, de las hojas de la cola de altavista (fachadasCasaV207.js) =====
  ...ACERAS_V207,
  // ===== FOTOS NUEVAS (Version 208): el centro de Arrecife, de las capturas de Look Around de centro (fachadasCasaV208.js) =====
  ...ACERAS_V208,
  ...ACERAS_V214,
  // (Version 220) los tramos del centro descritos en la 208 que se quedaron fuera por la posicion de la camara (fachadasCasaV220.js)
  ...ACERAS_V220,
  // (Version 224) los tramos del centro que se quedaron fuera en la 222, situados con portales oficiales o la camara (fachadasCasaV224.js)
  ...ACERAS_V224,
  // (Version 225) fotos otra vez de las calles de Arrecife que seguian sin foto (fachadasCasaV225.js)
  ...ACERAS_V225,
  // (Version 226) las fotos de la 225 que no habian entrado, colocadas con la medida del juego, y Las Caletas (fachadasCasaV226.js)
  ...ACERAS_V226,
  // (Version 228) Playa Honda, Tahiche y Costa Teguise con las fotos de lo que faltaba (carpeta fachadasV228, partida por zonas: ver su INDICE.md)
  ...ACERAS_V228,
  // (Version 229) Arrecife con fotos de Apple y de Street View (carpeta fachadasV229, partida por zonas: ver su INDICE.md)
  ...ACERAS_V229,
  // (Version 230) Puerto del Carmen (carpeta fachadasV230, partida por zonas: ver su INDICE.md)
  ...ACERAS_V230,
  // (Version 239) Las Caletas con Street View: Residencial Las Caletas, Calle El Timple y sueltos (fachadasCasaV239.js)
  ...ACERAS_V239,
];

// (Version 186) naves y bloques que son un solo edificio (Naos, el polígono, Crispín Corujo): se pinta entero, sin
// partirlo. [punto de dentro (x, z), color de fachada, alto]
const BLOQUES = [
  [-1790.1, -1420.5, '#f1eee7', 6.6],  // Argana Baja: de Crispín Corujo
  [-1813.7, -1393.5, '#f1eee7', 6.6],  // Argana Baja: de Crispín Corujo
  [-1851.7, -1385.1, '#f1eee7', 6.6],  // Argana Baja: de Crispín Corujo
  [-1816.6, -1416.5, '#f1eee7', 6.6],  // Argana Baja: de Crispín Corujo
  [802.2, -134.1, '#f1eee7', 6.6],  // El Lomo: Avenida de Naos
  [807.8, -111.9, '#f1eee7', 6.6],  // El Lomo: Avenida de Naos
  [1481.2, -1372.6, '#2d4ea0', 6.6],  // El Lomo: Oceano Glaciar Artico
  [1506.4, -1370.4, '#e6d3b8', 6.6],  // El Lomo: Oceano Glaciar Artico
  [1258.4, -1259.9, '#a9abad', 6.6],  // El Lomo: Océano Índico
  [1429.9, -1412.5, '#a9abad', 9.4],  // El Lomo: Océano Índico
  [1249.7, -1278.4, '#a9abad', 6.6],  // El Lomo: Océano Índico
  [1142.9, -1136.3, '#a9abad', 6.6],  // El Lomo: Océano Atlantico
  [1058.8, -1094.7, '#a9abad', 6.6],  // El Lomo: Océano Atlantico
  [952.9, -444.1, '#a9abad', 6.6],  // El Lomo: Escotilla
  [897.9, -530.5, '#f1eee7', 6.6],  // El Lomo: Escotilla
  [863.9, -547.9, '#f1eee7', 6.6],  // El Lomo: Escotilla
  [1521.8, -1286.5, '#f1eee7', 6.6],  // El Lomo: de Pedro Naveran
  [1564.2, -1197.9, '#f1eee7', 6.6],  // El Lomo: de Pedro Naveran
  [1505.7, -1278.7, '#f1eee7', 6.6],  // El Lomo: de Pedro Naveran
  [899.3, -656.2, '#f1eee7', 6.6],  // El Lomo: Trinquete
  [864.4, -657.3, '#f1eee7', 6.6],  // El Lomo: Trinquete
  [1619.2, -1408.9, '#f1eee7', 6.6],  // El Lomo: Carretera de los Marmoles
  [1354.5, -1186.1, '#a9abad', 6.6],  // El Lomo: Carretera de los Marmoles
  [686.8, -724.8, '#f1eee7', 6.6],  // El Lomo: Velacho
  [664.5, -713.1, '#f1eee7', 6.6],  // El Lomo: Velacho
  [889.8, -271.4, '#f1eee7', 6.6],  // El Lomo: de Agustín de la Hoz Betancort
  [597.0, -235.5, '#f1eee7', 6.6],  // El Lomo: el Claudiano
  [589.5, -255.1, '#f1eee7', 6.6],  // El Lomo: el Claudiano
  [1622.0, -1229.9, '#ece6d2', 6.6],  // El Lomo: Hermanos Aguilar Sanchez (Version 191)
  [1575.5, -1294.4, '#eee9d8', 6.6],  // El Lomo: Hermanos Aguilar Sanchez (Version 191)
  [1624.9, -1383.8, '#f1eee7', 6.5],  // El Lomo: de los Marmoles (Version 191)
];

function dentroDe(p, x, z) {
  let d = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [x1, z1] = p[i], [x2, z2] = p[j];
    if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) d = !d;
  }
  return d;
}

// rótulos: [nombre, x, z, normal hacia la calle (x, z), tipo]
const ROTULOS = [
  ['Superservicio Altavista', 241.4, -861.4, 0.906, -0.424, 'super'],  // Blasco Ibáñez, paso 47
  ['Locutorio Amistad', -1960.6, -2009.1, 0.327, 0.945, 'tech'],  // de Luján Pérez, paso 36
  ['Las Cristinas', -1592.5, -2138.1, 0.334, 0.942, 'retail'],  // de Luján Pérez, paso 75
  ['Winners Salón Argana', -1749.2, -2071.1, -0.332, -0.943, 'gen'],  // de Luján Pérez, paso 58
  ['Codere', -1739.8, -2074.4, -0.332, -0.943, 'gen'],  // de Luján Pérez, paso 59
  ['Casiano', -2248.1, -1811.5, -0.824, 0.567, 'food'],  // del León Felipe, paso 47
  ['Chacón', -1944.3, -1731.2, 0.896, -0.444, 'retail'],  // Polca, paso 30
  ['Toldos Lanzarote', -1700.8, -1663.4, -0.881, 0.473, 'gen'],  // Mazurca, paso 26
  ['Carpintería de Aluminio Willy', -1686.7, -1637.1, -0.881, 0.473, 'gen'],  // Mazurca, paso 29
  ['Spar', -1671.7, -1577.1, 0.890, -0.456, 'super'],  // Mazurca, paso 35
  ['Suma', -2034.6, -2015.0, -0.985, 0.175, 'super'],  // de Campoamor, paso 32
  ['Calzados Suárez', -765.7, -565.5, -0.767, -0.642, 'retail'],  // del Doctor Severo Ochoa, paso 8
  ['Mercería Kevais', -818.3, -516.6, 0.785, 0.619, 'retail'],  // del Doctor Severo Ochoa, paso 14
  ['Anabel Pets', -818.2, -147.4, -0.915, 0.403, 'retail'],  // de Colombia, paso 4
  ['Dolphinland', -825.7, -144.2, 0.915, -0.403, 'gen'],  // de Colombia, paso 4
  ['Dulcita', -460.7, -760.3, 0.601, 0.799, 'food'],  // de Carlos III, paso 9
  ['Keidea Muebles', -592.4, -276.1, 0.903, 0.429, 'retail'],  // del Castillo de las Coloradas, paso 6
  ['TravelsAir', -607.8, -246.7, 0.903, 0.429, 'gen'],  // del Castillo de las Coloradas, paso 2
  ['Parrilla', -610.0, -217.7, -0.903, -0.429, 'retail'],  // del Castillo de las Coloradas, paso 1
  ['Glassdrive', -668.2, -314.4, -0.015, -1.000, 'gen'],  // de Juan Brito, paso 3
  ['New Electric', -687.6, -314.1, -0.015, -1.000, 'tech'],  // de Juan Brito, paso 5
  ['Jasmine de Lanzarote', -195.8, 42.0, -0.618, 0.786, 'retail'],  // Doctor Juan Negrìn, paso 1
  ['Itahisa Supermercado', -247.5, -2.7, -0.647, 0.763, 'super'],  // Doctor Juan Negrìn, paso 7
  ['Generali', -319.3, -62.4, -0.647, 0.763, 'bank'],  // Doctor Juan Negrìn, paso 14
  ['ICSE', -304.4, -49.9, -0.647, 0.763, 'gen'],  // Doctor Juan Negrìn, paso 12
  ['Di Casa', -333.2, -45.9, 0.647, -0.763, 'retail'],  // Doctor Juan Negrìn, paso 14
  ['Studio MK', -397.6, -129.0, -0.648, 0.762, 'retail'],  // Doctor Juan Negrìn, paso 20
  ['Correos Express', -581.5, -362.2, 0.736, 0.677, 'gen'],  // de Santander, paso 4
  ['Proyecto ARO', -582.2, -346.0, -0.736, -0.677, 'gen'],  // de Santander, paso 5
  ['Quirónprevención', -813.3, -239.2, -0.992, -0.123, 'gen'],  // de Venezuela, paso 7
  ['Gimnasio Pabellón Municipal de Titerroy', -502.2, -683.1, 0.827, -0.563, 'gen'],  // Monseñor Óscar Romero, paso 2
  // (Version 188) los negocios que se leen en las fotos de Argana Baja, Valterra, El Charco, El Lomo y Playa Honda
  // (las de las Versiones 186 y 187). José Manuel dijo «luego los rótulos» el 28-11-2026
  ['Mecánico Pepe', -1845.5, -976.6, 0.144, 0.990, 'gen'],  // los Ancones, paso 4
  ['Bar Cafetería Pool Tigoten', -1647.9, -699.8, 0.815, -0.579, 'food'],  // Taro, paso 16
  ['Talleres Prado', -1833.8, -1399.3, 0.707, 0.707, 'gen'],  // de Crispín Corujo, paso 5
  ['Ca’Mario', 326.1, -246.2, 0.929, -0.370, 'food'],  // de Tarragona, paso 1
  ['Fisiovital', 282.2, -356.2, 0.930, -0.367, 'gen'],  // de Tarragona, paso 6
  ['Cafetería El Papeo', 237.2, -476.7, 0.932, -0.363, 'food'],  // de Tarragona, paso 11
  ['Luxury Beauty', 313.3, -303.8, -0.936, 0.353, 'gen'],  // de Tarragona, paso 3
  ['Vehículos de Ocasión Km.0', 302.1, -386.0, -0.932, 0.363, 'gen'],  // de Tarragona, paso 7
  ['Vargas Servicios Gráficos', 336.9, -190.8, 0.419, -0.908, 'gen'],  // del Ingeniero Paz Peraza, paso 1
  ['Clínica Dental M. Dolores Jordán Sales', 71.5, -321.3, -0.553, 0.834, 'gen'],  // de Vicente Vilas González, paso 7
  ['Mi Niño', 331.3, -437.4, 0.949, 0.316, 'retail'],  // de Barcelona, paso 2
  ['Colchones Dakota', -249.7, -410.8, -0.679, 0.734, 'retail'],  // del Puerto Rico, paso 1
  ['AHL Informática', -249.3, -386.5, 0.507, -0.862, 'tech'],  // del Puerto Rico, paso 3
  ['Minimarket Dulcería Yensi', 566.8, -387.6, 0.873, 0.488, 'super'],  // de Francisco Fernández Bethencourt, paso 8
  ['Flora', 321.8, -74.0, 0.294, 0.956, 'retail'],  // la Palma, paso 11
  ['Confecciones Santiago', 93.9, -25.6, 0.408, 0.913, 'retail'],  // de Pérez Galdós, paso 1
  ['Allianz', 198.1, -84.9, 0.509, 0.861, 'bank'],  // de Pérez Galdós, paso 10
  ['Inmobiliaria Arrecife', 205.6, -89.5, 0.509, 0.861, 'gen'],  // de Pérez Galdós, paso 11
  ['Movistar', 231.0, -105.3, 0.532, 0.847, 'tech'],  // de Pérez Galdós, paso 14
  ['Galdós Bar', 137.2, -37.8, -0.509, -0.861, 'food'],  // de Pérez Galdós, paso 4
  // (Version 199) movido a la fachada donde se ve en la foto: Trinidad de León Perdomo, paso 4, tramo v198_034
  // (antes en 217.7, -87.0, de Pérez Galdós, paso 12)
  ['Siemens Maquinaria', 221.9, -114.0, 0.251, 0.968, 'gen'],
  ['Floristería Los Veroles', 235.4, -98.3, -0.532, -0.847, 'retail'],  // de Pérez Galdós, paso 14
  ['Efímera', 269.2, -127.8, -0.802, -0.597, 'retail'],  // de Pérez Galdós, paso 18
  ['Frutería El Lomo', 151.4, -119.4, 0.160, 0.987, 'food'],  // de Cataluña, paso 2
  ['Timanfaya Food', 201.9, -116.6, -0.165, -0.986, 'food'],  // de Cataluña, paso 9
  ['Escuela Insular de Piragüismo', 489.6, 61.2, -0.107, 0.994, 'gen'],  // la Coruña, paso 2
  ['Duque Hermanos', 869.8, -204.7, 0.798, 0.603, 'gen'],  // Avenida de Naos, paso 14
  ['IFPP Marítimo Pesquero de Canarias', 806.3, -113.9, -0.610, -0.792, 'gen'],  // Avenida de Naos, paso 7
  ['Flex', 1504.6, -1368.7, -0.735, 0.678, 'retail'],  // Oceano Glaciar Artico, paso 2
  ['Quimiventura', 1431.6, -1410.7, 0.678, 0.735, 'gen'],  // Océano Índico, paso 2
  ['STV Servicio Técnico', 1415.9, -1394.7, 0.678, 0.735, 'gen'],  // Océano Índico, paso 4
  ['Sothys', 1349.4, -1186.5, -0.453, -0.891, 'retail'],  // Océano Atlantico, paso 13
  ['Luckia', 555.3, -717.6, -0.404, 0.915, 'gen'],  // de Palencia, paso 15
  ['Tribike', 315.0, -789.2, 0.271, -0.962, 'retail'],  // de Palencia, paso 3
  ['Cash Unide', 1194.7, -1162.6, 0.899, -0.439, 'super'],  // Océano Pacifico, paso 1
  ['Hacker Cocinas', 1214.8, -1190.0, -0.908, 0.418, 'retail'],  // Océano Pacifico, paso 2
  ['Persianas Lanzarote', 1485.4, -1281.1, -0.690, -0.724, 'gen'],  // Carretera de los Marmoles, paso 14
  ['Würth', 1489.0, -1284.5, -0.690, -0.724, 'retail'],  // Carretera de los Marmoles, paso 14
  ['Lágrima Malvasía', 1353.4, -1188.4, -0.434, -0.901, 'food'],  // Carretera de los Marmoles, paso 22
  ['BigMat', 1317.4, -1212.1, 0.434, 0.901, 'retail'],  // Carretera de los Marmoles, paso 23
  ['Nortysur Hogar', 1261.0, -1186.2, 0.429, 0.903, 'retail'],  // Carretera de los Marmoles, paso 26
  ['Cash Unide', 1191.0, -1154.6, 0.429, 0.903, 'super'],  // Carretera de los Marmoles, paso 30
  ['Keidea', 1173.5, -1146.9, 0.429, 0.903, 'retail'],  // Carretera de los Marmoles, paso 31
  ['Bazar Dulcería Como Tú', 542.2, -878.3, 0.888, 0.460, 'retail'],  // de Zamora, paso 2
  ['Murga Los Desahuciados', 595.6, -749.3, 0.869, 0.494, 'gen'],  // del León, paso 8
  ['Sinduarte', 891.8, -269.8, 0.775, 0.632, 'gen'],  // de Agustín de la Hoz Betancort, paso 2
  ['M Sails', 585.3, -242.2, 0.869, 0.495, 'gen'],  // el Claudiano, paso 1
  ['Congelados San Ginés', 1582.7, -1248.5, 0.557, 0.830, 'food'],  // de los Hermanos Aguilar Sánchez, paso 2
  ['Focan', -4593.8, 1217.5, 1.000, -0.015, 'gen'],  // Mástil, paso 1
  ['Guacimeta Pizza', -4570.7, 1226.0, -1.000, 0.018, 'food'],  // Mástil, paso 5
  ['San Borondón Café', -3969.8, 1014.4, -0.118, -0.993, 'food'],  // de San Borondon, paso 3
  ['Piko Riko', -3989.2, 1015.8, -0.118, -0.993, 'food'],  // de San Borondon, paso 4
  ['Farmacia Playa Honda', -4027.1, 1023.2, -0.144, -0.990, 'pharma'],  // de San Borondon, paso 6
  ['Restaurante Chino Singapur', -4111.7, 1035.5, -0.126, -0.992, 'food'],  // de San Borondon, paso 32
  ['Orvecame', -4464.6, 572.8, 0.999, 0.034, 'retail'],  // Pared del Canto, paso 1
  ['Roca', -4451.3, 551.0, -1.000, -0.028, 'retail'],  // Pared del Canto, paso 2
  ['Comercial Fuelanza', -4449.9, 511.1, -1.000, -0.028, 'retail'],  // Pared del Canto, paso 4
  ['Herbania', -3914.0, 322.8, 0.992, -0.128, 'gen'],  // el Caidero, paso 4
  ['Lidl', -4048.3, 337.4, -0.895, -0.446, 'super'],  // de la Hoya, paso 9
  ['Mercadona', -4113.3, 349.3, 0.896, 0.444, 'super'],  // de la Hoya, paso 11
  // (Version 190) los que se leen en las fotos nuevas de Altavista
  ['Centro de Formación Educo', 133.3, -1057.3, -0.373, -0.928, 'gen'],  // De Ángel Ganivet, paso 1
  ['Decoraciones Sigut', 117.6, -1051.4, -0.373, -0.928, 'retail'],  // De Ángel Ganivet, paso 2
  ['Suelos y Saunas Lanzarote', 369.9, -957.4, 0.988, 0.155, 'retail'],  // de Cádiz, paso 9
  ['Logar', 434.0, -847.3, 0.890, 0.456, 'gen'],  // de Valladolid, paso 7
  // (Version 191) confirmados por José Manuel el 29-11-2026
  ['Clean and Detail', 185.91, -1021.01, -0.951, 0.309, 'gen'],  // Blasco Ibáñez, paso 23
  ['La Despensa', 256.87, -1321.93, 0.139, -0.99, 'super'],  // Padre Claret, paso 12
  // (Version 210) los que se leen enteros en las fotos del centro (Version 208): José Manuel dijo el 03/12/2026 que se
  // pusieran todos; si hay que quitar alguno, se quita de rotulosV208.js
  ...ROTULOS_V208,
  // (Version 214) los leidos en las fotos de lo que faltaba: José Manuel dijo el 04/12/2026 que se pusieran todos
  ...ROTULOS_V214,
  // (Version 220) los de los tramos del centro de la 220 (rotulosV220.js)
  ...ROTULOS_V220,
  // (Version 224) rotulos con su sitio comprobado por direccion publica o por la foto (rotulosV224.js)
  ...ROTULOS_V224,
  // (Version 231) los leidos en las fotos de la 225, confirmados por Jose el 14/12/2026 (rotulosV231.js)
  ...ROTULOS_V231,
  // (Version 232) los leidos en las fotos de la 226 y de la 228 a la 230, con el visto bueno de Jose del 14/12/2026 (rotulosV232.js)
  ...ROTULOS_V232,
];

const llano = s => String(s == null ? '' : s).normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

/**
 * (Version 189) Las aceras de esta lista se midieron con las calles como estaban. En las calles que ajusteCalles.js
 * ensancha para que quepan los coches aparcados (`r.ensanchada`), la fila de casas se echa hacia dentro de la manzana
 * lo que le falte para dejar la calzada y 2,2 m de acera (2,5 m como mucho). Lo movido se apunta en
 * `map.acerasMovidas` para que las fachadas dibujadas (fachadasDibujadas/index.js) encuentren sus casas.
 */
// (Version 241) los tramos de las calles anchas, en casillas: cada punto de una acera solo mira los que tiene a menos de
// RETRANQUEO_LEJOS m (antes, los 11.000 tramos de acera contra todas las calles anchas: 2 s al abrir en un móvil lento).
// Cada casilla guarda sus tramos en el orden de las calles, así que sale lo mismo que mirándolos todos
const RETRANQUEO_LEJOS = 12, RETRANQUEO_CASILLA = 32;
function tramosAnchos(anchas) {
  const casillas = new Map(), C = RETRANQUEO_CASILLA, M = RETRANQUEO_LEJOS;
  for (const r of anchas) {
    for (let i = 1; i < r.p.length; i++) {
      const [px, pz] = r.p[i - 1], [qx, qz] = r.p[i];
      const ex = qx - px, ez = qz - pz, t = { px, pz, ex, ez, E: Math.hypot(ex, ez), w: r.w };
      const x0 = Math.floor((Math.min(px, qx) - M) / C), x1 = Math.floor((Math.max(px, qx) + M) / C);
      const z0 = Math.floor((Math.min(pz, qz) - M) / C), z1 = Math.floor((Math.max(pz, qz) + M) / C);
      for (let cx = x0; cx <= x1; cx++) {
        for (let cz = z0; cz <= z1; cz++) {
          const k = cx + ',' + cz;
          let l = casillas.get(k);
          if (!l) casillas.set(k, l = []);
          l.push(t);
        }
      }
    }
  }
  return (x, z) => casillas.get(Math.floor(x / C) + ',' + Math.floor(z / C)) || [];
}

function retranquear(map, lista) {
  const anchas = (map.roads ? map.roads : []).filter(r => r.ensanchada && Array.isArray(r.p) && r.p.length > 1);
  if (!anchas.length) return lista;
  if (!Array.isArray(map.acerasMovidas)) map.acerasMovidas = [];
  const cerca = tramosAnchos(anchas);
  return lista.map(ac => {
    const [a, b] = [ac.a, ac.b];
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (!(L > 1)) return ac;
    const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
    let falta = 0, hacia = null;
    for (const f of [0.2, 0.5, 0.8]) {
      const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
      for (const { px, pz, ex, ez, E, w } of cerca(x, z)) {
        if (E < 0.5 || Math.abs((ex * u[0] + ez * u[1]) / E) < 0.8) continue;      // solo la calle paralela a la acera
        const s = Math.max(0, Math.min(1, ((x - px) * ex + (z - pz) * ez) / (E * E)));
        const cx = px + ex * s, cz = pz + ez * s, d = Math.hypot(x - cx, z - cz);
        const le = w / 2 + 2.2 - d;
        if (d > 0.5 && d < RETRANQUEO_LEJOS && le > falta) { falta = le; hacia = [(x - cx) / d, (z - cz) / d]; }
      }
    }
    if (!(falta > 0.1) || !hacia) return ac;
    falta = Math.min(2.5, falta);
    let nx = -u[1], nz = u[0];
    if (nx * hacia[0] + nz * hacia[1] < 0) { nx = -nx; nz = -nz; }
    const d = [+(nx * falta).toFixed(2), +(nz * falta).toFixed(2)];
    map.acerasMovidas.push({ a, b, d });
    return { ...ac, a: [a[0] + d[0], a[1] + d[1]], b: [b[0] + d[0], b[1] + d[1]] };
  });
}

export function tuneFachadasCasa(map) {
  let naves = 0;
  for (const [x, z, color, alto] of BLOQUES) {
    const b = (map.buildings ? map.buildings : []).find(q => Array.isArray(q.p) && !q.skip && !q.edificioReal && !q.ownFront && !q.ownRoof && !q.zone && dentroDe(q.p, x, z));
    if (!b) continue;
    b.f = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16));
    b.h = alto;
    naves++;
  }
  map.navesCasa = naves;
  aceras(map, retranquear(map, ACERAS));
  map.fachadasCasa = ACERAS.length;
  if (!Array.isArray(map.signs)) map.signs = [];
  let puestos = 0;
  for (const [name, x, z, nx, nz, k] of ROTULOS) {
    const n = llano(name);
    const repe = map.signs.some(s => Math.hypot(s.x - x, s.z - z) < 150 && (() => {
      const m = llano(s.name);
      if (m.length <= 3) return false;
      return m.includes(n) ? true : n.includes(m);
    })());
    if (repe) continue;
    map.signs.push({ x, z, nx, nz, name, k });
    puestos++;
  }
  map.rotulosCasa = puestos;
}
