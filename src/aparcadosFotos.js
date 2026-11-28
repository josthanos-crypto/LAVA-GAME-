/**
 * (Version 188) Los coches aparcados en línea de las calles, como en las fotos de frente de las capturas de fachadas
 * del PC de casa (carpeta «recursos lava game 2026-11-25 web casa fachadas»: argana_baja, valterra, el_charco, lomo,
 * playa_honda y altavista; se miró una foto de frente por calle, la del paso de en medio: 223 calles). Solo se miran.
 * En casi todas hay coches aparcados junto al bordillo, a un lado o a los dos; el juego solo aparcaba en las calles
 * de 7,6 m o más, así que las calles de casas (5,5 a 7,5 m) salían vacías.
 * `tuneAparcadosFotos(map)` apunta en cada calle de la lista `r.aparca` (1 = un lado, 2 = los dos) y parked.js lo
 * usa: en las estrechas aparca solo si la calle es de sentido único (el tráfico va por el centro y cabe) y mide al
 * menos 5,6 m; los dos lados, solo si mide 7,4 m o más. Donde hay foto los coches van más juntos.
 * A ojo: de qué lado aparcan en las de un lado (lo decide el juego) y cuántos coches hay.
 * Visto y NO hecho: los contenedores en la calzada, las rayas amarillas de bordillo, las aceras de loseta roja de
 * Valterra y del polígono, el seto de la mediana de Mástil y el aparcamiento en batería de Océano Pacífico y Chalana.
 */

// nombre de la calle (sin «Calle» ni «de») : lados con coches
const CALLES = {
  // Argana Baja
  'Don Rodrigo': 1, 'Isaac Viera': 2, 'Princesa Ico': 1, 'Isabel la Católica': 1, 'Cardenal Cisneros': 1, 'Cid Campeador': 2,
  'Jaime I': 1, 'Enrique IV': 1, 'Alfonso XII': 1, 'Juana de Arco': 1, 'Rápido': 2, 'Tomás Morales': 1,
  'José Hernández Almeida': 1, 'Luisa Linares': 1, 'Pizarro': 2, 'Alfonso X el Sabio': 1, 'Rivera': 1, 'Liria': 1,
  'Gregorio Medina Armas': 1, 'Alfonso XIII': 1, 'Islote de Fermina': 2, 'Juan II': 1, 'Jesús Soto Morales': 1, 'Salazones': 2,
  'Islote del Quemado': 1, 'Afé': 1, 'Francisca Cabrera Sastre': 1, 'Hernán Cortés': 2, 'Safantía': 1, 'Viriato': 1,
  // Valterra
  'Añaza': 1, 'Sotileza': 2, 'Tarragona': 2, 'Rosa': 1, 'Velázquez': 2, 'Lérida': 2, 'Indio': 1, 'Malacabado': 1, 'Córdoba': 1,
  'Sevilla': 2, 'Jaén': 1, 'Costa Rica': 1, 'Ingeniero Paz Peraza': 1, 'Oviedo': 1, 'Extremadura': 2, 'Adolfo Topham Martinón': 1,
  'Barcelona': 2, 'Neptuno': 1, 'Jerez': 2, 'Apolo': 1, 'Puerto Rico': 1, 'Clavijo y Fajardo': 2,
  'Francisco Fernández Bethencourt': 1, 'Benito Pérez Armas': 2,
  // El Charco
  'Jacinto Borges Díaz': 1, 'Pérez Galdós': 1, 'Sarambeque': 2, 'Fuerteventura': 1, 'Guardilama': 2, 'Cataluña': 2, 'Mesana': 2,
  'Timanfaya': 1, 'Asturias': 1, 'Requinto': 1, 'Orense': 1, 'Trinidad de León Perdomo': 1,
  // El Lomo y el polígono
  'Oceano Glaciar Artico': 2, 'Océano Índico': 1, 'Océano Atlantico': 1, 'Escotilla': 2, 'Palencia': 1, 'Pedro Naveran': 2,
  'Océano Pacifico': 2, 'Trinquete': 1, 'Cáceres': 2, 'Hipólito Frias': 1, 'Salamanca': 1, 'Zamora': 2, 'León': 1, 'Velacho': 1,
  'Hermanos Aguilar Sánchez': 1, 'Botavara': 1, 'Timón': 2, 'Agustín de la Hoz Betancort': 1, 'Claudiano': 2, 'Foque': 2,
  // Playa Honda
  'Manuel de Falla': 1, 'Pleamar': 1, 'Cuaderna': 2, 'Guanarame': 2, 'Mástil': 1, 'Boya': 1, 'Isaac Albéniz': 1, 'Nasa': 1,
  'Botalón': 2, 'Diama': 2, 'Majadas': 2, 'Guaticea': 1, 'Grumete': 2, 'Roques': 2, 'Bajamar': 2, 'Velamen': 2, 'Fragata': 2,
  'Antonio Soler': 1, 'Mirafondo': 2, 'Chinchorro': 1, 'Cordel': 2, 'Chimidas': 2, 'Popa': 2, 'Piedras Negras': 1, 'Siroco': 1,
  'Velero': 2, 'Sentina': 2, 'Gueldera': 1, 'Patrón': 2, 'Corralitos': 1, 'Caidero': 1, 'Alisios': 1, 'Merlín': 2,
  'Cuesta Matadero': 1, 'Leandro Perdomo': 2, 'Corbeta': 2, 'Remo': 1, 'Antonia Cabrera Matallana': 1, 'Tamia': 1, 'Carabela': 1,
  'Bergantín': 1, 'Tinasoria': 1, 'Capa': 1, 'Brújula': 2, 'Bocaina': 1, 'Tajamar': 2, 'San Borondon': 1, 'Estribor': 1,
  'Babor': 1, 'Roda': 2, 'Carretera de las Playas': 2, 'Tomás Bretón': 1, 'Enrique Granados': 1, 'Chalana': 2, 'Cubierta': 2,
  'Fernando Díaz Cutilla': 2, 'Pescante': 2, 'Tanza': 2, 'Bote': 2, 'Quilla': 2,
  // Altavista
  'Bilbao': 2, 'Muyay': 1, 'Andalucía': 1, 'Chafaris': 1, 'Salvador': 1, 'Arcipreste de Hita': 1, 'Marqués de Santillana': 1,
  'Telesforo Bravo': 1, 'Calderón de la Barca': 1, 'Menéndez y Pelayo': 1, 'Doctor Ramón y Cajal': 1, 'Huelva': 1,
  'Néstor de la Torre': 1, 'Fasnia': 1, 'Tornajo': 1, 'Vizcaya': 2, 'Majada': 2, 'Leopoldo Von Buch': 1, 'Coronel Capaz': 1,
  'Ángel Ganivet': 1, 'Honduras': 1, 'Régulo': 1, 'Juan Sebastián el Cano': 2, 'Garcilaso de la Vega': 1, 'Cádiz': 1,
  'Valladolid': 1, 'Málaga': 1, 'Pablo Picasso': 1,
};

/** el nombre pelado: sin acentos, sin «calle», «avenida», «de», «del», «la», «el», «los», «las» */
const pelado = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/\b(calle|avenida|de|del|la|el|los|las)\b/g, '').replace(/[^a-z0-9]/g, '');

export function tuneAparcadosFotos(map) {
  const lados = new Map(Object.entries(CALLES).map(([k, v]) => [pelado(k), v]));
  let tramos = 0;
  const vistas = new Set();
  for (const r of map.roads || []) {
    const k = r.name ? pelado(r.name) : '';
    if (!k || !lados.has(k) || r.ped || r.major || r.noParking) continue;
    r.aparca = lados.get(k);
    tramos++;
    vistas.add(k);
  }
  map.aparcadosFotos = { calles: vistas.size, tramos, sinEncontrar: [...lados.keys()].filter(k => !vistas.has(k)) };
}
