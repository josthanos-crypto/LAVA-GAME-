/**
 * (Version 216) Rótulos de la entrada a Las Caletas que faltaban en el mapa.
 *
 * José Manuel (03/12/2026): «justo donde está Excavaciones Tiagua, de frente que está la rotonda, pues sigues para
 * allá». La rotonda es la del final de la circunvalación (x 2385 · z -1668), donde empieza la carretera de Las Caletas
 * (Avenida Los Corales). La parcela de su esquina del noroeste viene en OpenStreetMap como «Grupo Tiagua»
 * (way 1381270034: landuse = industrial, company = construction, Carretera los Mármoles 3), y Transportes y
 * Excavaciones Tiagua S.L. es la empresa principal de ese grupo (Registro Mercantil: «Cr Circunvalación Arrecife 3»;
 * La Voz de Lanzarote). El rótulo lleva el nombre que trae OpenStreetMap, «Grupo Tiagua»: el letrero de verdad no se
 * ha podido leer en ninguna foto. Va en la fachada que da a la carretera del edificio de oficinas de la parcela (el de
 * tejado rojizo de la foto aérea PNOA, x 2285…2312 · z -1698…-1684).
 */

// nombre, x, z, hacia dónde mira (nx, nz) y tipo
const ROTULOS = [
  ['Grupo Tiagua', 2298.5, -1683.45, 0.037, 0.999, 'gen'],
];

/** antes de levantar la ciudad */
export function tuneRotulosCaletas(map) {
  if (!Array.isArray(map.signs)) map.signs = [];
  let puestos = 0;
  for (const [name, x, z, nx, nz, k] of ROTULOS) {
    if (map.signs.some(s => s.name === name && Math.hypot(s.x - x, s.z - z) < 60)) continue;
    map.signs.push({ x, z, nx, nz, name, k });
    puestos++;
  }
  return puestos;
}
