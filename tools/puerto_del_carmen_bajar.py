"""Baja de OpenStreetMap las calles, edificios y negocios de Puerto del Carmen (Tias) y de la
franja que lo une con Playa Honda (aeropuerto, Matagorda, Los Pocillos).
Uso (desde la carpeta del juego):  python tools/puerto_del_carmen_bajar.py
Deja el resultado en ../data/puerto_del_carmen_raw.json (fuera del repositorio, como los demas)."""
import json, pathlib, time, urllib.parse, urllib.request

# sur, oeste, norte, este. El este es el borde actual del mapa del juego (x = -5315).
BB = "(28.9100,-13.7050,28.9625,-13.6046)"
SERVERS = ["https://overpass-api.de/api/interpreter", "https://lz4.overpass-api.de/api/interpreter",
           "https://overpass.kumi.systems/api/interpreter"]
VIAS = "motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link|pedestrian"
QUERIES = {
    "calles": 'way["highway"~"^(%s)$"]%s;out geom;' % (VIAS, BB),
    "edificios": 'way["building"]%s;out geom;' % BB,
    "edificios_rel": 'relation["building"]%s;out geom;' % BB,
    "negocios": '(node["amenity"]["name"]%s;node["shop"]["name"]%s;node["tourism"]["name"]%s;);out;' % (BB, BB, BB),
    "gasolineras": 'nwr["amenity"="fuel"]%s;out center;' % BB,
    "costa": 'way["natural"="coastline"]%s;out geom;' % BB,
    "playas": 'way["natural"="beach"]%s;out geom;' % BB,
    "zonas": 'way["leisure"~"^(park|pitch|playground|garden|swimming_pool|golf_course)$"]%s;out geom;' % BB,
    "aparcamientos": 'way["amenity"="parking"]%s;out geom;' % BB,
    "rotondas_semaforos": '(node["highway"="traffic_signals"]%s;node["highway"="crossing"]%s;);out;' % (BB, BB),
    "arboles": 'node["natural"="tree"]%s;out;' % BB,
    "aeropuerto": 'way["aeroway"]%s;out geom;' % BB,
    "senales": '(node["highway"="stop"]%s;node["highway"="give_way"]%s;node["highway"="bus_stop"]%s;);out;' % (BB, BB, BB),
    "paseos": 'way["highway"~"^(footway|cycleway|path)$"]%s;out geom;' % BB,
    # (Version 211) las paradas de taxi (casi todas sin nombre: la consulta de negocios no las trae)
    "taxis": 'nwr["amenity"="taxi"]%s;out center tags;' % BB,
}
# cada consulta se guarda aparte: si se corta o se anade una consulta, solo se baja lo que falta
CACHE = pathlib.Path(__file__).resolve().parent.parent.parent / "data" / "pdc_osm"
CACHE.mkdir(parents=True, exist_ok=True)
out = {}
for nombre, q in QUERIES.items():
    guardado = CACHE / (nombre + ".json")
    if guardado.exists():
        out[nombre] = json.loads(guardado.read_text(encoding="utf8"))
        print("ya estaba", nombre, len(out[nombre]), flush=True)
        continue
    q = "[out:json][timeout:120];" + q
    for intento in range(9):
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
            time.sleep(6)
    else:
        raise SystemExit("fallo: " + nombre)
    time.sleep(2)
dest = pathlib.Path(__file__).resolve().parent.parent.parent / "data" / "puerto_del_carmen_raw.json"
dest.parent.mkdir(exist_ok=True)
dest.write_text(json.dumps(out), encoding="utf8")
print("guardado", dest, sum(len(v) for v in out.values()))
