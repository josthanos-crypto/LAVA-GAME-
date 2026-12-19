"""Baja de OpenStreetMap las calles, edificios y negocios de la subida de Arrecife a Tahiche (la LZ-1, pasada la
circunvalacion) y del pueblo de Tahiche, como tools/costa_teguise_bajar.py hizo con el este.
Uso (desde la carpeta del juego):  python tools/tahiche_bajar.py
Deja cada consulta en ../data/tahiche_osm/ y todo junto en ../data/tahiche_raw.json (fuera del repositorio)."""
import json, pathlib, time, urllib.parse, urllib.request

# sur, oeste, norte, este. Por el sur entra en el mapa de siempre (hasta la circunvalacion) y por el este en el de
# Costa Teguise (x = 1900); el conversor (tahiche_meter.mjs) quita lo que ya esta.
BB = "(28.9780,-13.5800,29.0320,-13.5290)"
# para buscar sitios por su nombre («cercado»), bastante mas alrededor
BB_NOMBRES = "(28.9500,-13.6300,29.0700,-13.4600)"
SERVERS = ["https://overpass-api.de/api/interpreter", "https://lz4.overpass-api.de/api/interpreter",
           "https://overpass.kumi.systems/api/interpreter"]
VIAS = "motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link|pedestrian"
QUERIES = {
    "calles": 'way["highway"~"^(%s)$"]%s;out geom;' % (VIAS, BB),
    "edificios": 'way["building"]%s;out geom;' % BB,
    "edificios_rel": 'relation["building"]%s;out geom;' % BB,
    "negocios": '(node["amenity"]["name"]%s;node["shop"]["name"]%s;node["tourism"]["name"]%s;node["office"]["name"]%s;node["craft"]["name"]%s;);out;' % (BB, BB, BB, BB, BB),
    # lo que tiene nombre y viene como recinto (la Fundacion Cesar Manrique, el centro penitenciario, colegios...)
    "sitios": '(way["amenity"]["name"]%s;way["tourism"]["name"]%s;way["shop"]["name"]%s;way["leisure"]["name"]%s;way["landuse"]["name"]%s;way["office"]["name"]%s;relation["amenity"]["name"]%s;relation["tourism"]["name"]%s;);out geom;' % (BB, BB, BB, BB, BB, BB, BB, BB),
    "gasolineras": 'nwr["amenity"="fuel"]%s;out geom;' % BB,
    "zonas": 'way["leisure"~"^(park|pitch|playground|garden|swimming_pool|sports_centre)$"]%s;out geom;' % BB,
    "aparcamientos": 'way["amenity"="parking"]%s;out geom;' % BB,
    "rotondas_semaforos": '(node["highway"="traffic_signals"]%s;node["highway"="crossing"]%s;);out;' % (BB, BB),
    "arboles": 'node["natural"="tree"]%s;out;' % BB,
    "senales": '(node["highway"="stop"]%s;node["highway"="give_way"]%s;node["highway"="bus_stop"]%s;);out;' % (BB, BB, BB),
    "paseos": 'way["highway"~"^(footway|cycleway|path|track|service)$"]%s;out geom;' % BB,
    "taxis": 'nwr["amenity"="taxi"]%s;out center tags;' % BB,
    "lugares": '(node["place"]%s;way["place"]%s;);out center tags;' % (BB, BB),
    "usos": 'way["landuse"]%s;out geom;' % BB,
    "agua": 'way["natural"="water"]%s;out geom;' % BB,
    # la duda de Jose Manuel: «todo cercado nuevo». Cualquier cosa con «cercado» o «mercado» en el nombre
    "cercado": 'nwr["name"~"[Cc]ercad|[Mm]ercad"]%s;out center tags;' % BB_NOMBRES,
}
# cada consulta se guarda aparte: si se corta o se anade una consulta, solo se baja lo que falta
CACHE = pathlib.Path(__file__).resolve().parent.parent.parent / "data" / "tahiche_osm"
CACHE.mkdir(parents=True, exist_ok=True)
out = {}
for nombre, q in QUERIES.items():
    guardado = CACHE / (nombre + ".json")
    if guardado.exists():
        out[nombre] = json.loads(guardado.read_text(encoding="utf8"))
        print("ya estaba", nombre, len(out[nombre]), flush=True)
        continue
    q = "[out:json][timeout:120];" + q
    for intento in range(12):
        srv = SERVERS[intento % len(SERVERS)]
        try:
            req = urllib.request.Request(srv + "?" + urllib.parse.urlencode({"data": q}),
                                         headers={"User-Agent": "mapa-juego-prototipo/1.0"})
            data = json.loads(urllib.request.urlopen(req, timeout=150).read())
            out[nombre] = data.get("elements", [])
            guardado.write_text(json.dumps(out[nombre]), encoding="utf8")
            print("ok", nombre, len(out[nombre]), flush=True)
            break
        except Exception as e:
            print("reintento", nombre, intento, str(e)[:80], flush=True)
            time.sleep(8)
    else:
        raise SystemExit("fallo: " + nombre)
    time.sleep(2)
dest = pathlib.Path(__file__).resolve().parent.parent.parent / "data" / "tahiche_raw.json"
dest.parent.mkdir(exist_ok=True)
dest.write_text(json.dumps(out), encoding="utf8")
print("guardado", dest, sum(len(v) for v in out.values()))
