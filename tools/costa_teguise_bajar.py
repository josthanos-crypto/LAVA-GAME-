"""Baja de OpenStreetMap las calles, edificios y negocios de Las Caletas y Costa Teguise (el este de Arrecife,
pasada la rotonda de Los Marmoles), como tools/puerto_del_carmen_bajar.py hizo con el oeste.
Uso (desde la carpeta del juego):  python tools/costa_teguise_bajar.py
Deja cada consulta en ../data/este_osm/ y todo junto en ../data/costa_teguise_raw.json (fuera del repositorio)."""
import json, pathlib, time, urllib.parse, urllib.request

# sur, oeste, norte, este. Por el oeste entra 1,5 km en el mapa de siempre (x = 1900) para coger el norte de
# Costa Teguise; el conversor (costa_teguise_meter.mjs) quita lo que ya esta.
BB = "(28.9620,-13.5310,29.0290,-13.4640)"
# la linea de costa, con mas margen: tiene que salir de la malla del relieve por el norte o por el este
BB_COSTA = "(28.9550,-13.5310,29.0500,-13.4350)"
SERVERS = ["https://overpass-api.de/api/interpreter", "https://lz4.overpass-api.de/api/interpreter",
           "https://overpass.kumi.systems/api/interpreter"]
VIAS = "motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link|pedestrian"
QUERIES = {
    "calles": 'way["highway"~"^(%s)$"]%s;out geom;' % (VIAS, BB),
    "edificios": 'way["building"]%s;out geom;' % BB,
    "edificios_rel": 'relation["building"]%s;out geom;' % BB,
    "negocios": '(node["amenity"]["name"]%s;node["shop"]["name"]%s;node["tourism"]["name"]%s;);out;' % (BB, BB, BB),
    "gasolineras": 'nwr["amenity"="fuel"]%s;out center;' % BB,
    "costa": 'way["natural"="coastline"]%s;out geom;' % BB_COSTA,
    "playas": 'way["natural"="beach"]%s;out geom;' % BB,
    "zonas": 'way["leisure"~"^(park|pitch|playground|garden|swimming_pool|golf_course|water_park)$"]%s;out geom;' % BB,
    "aparcamientos": 'way["amenity"="parking"]%s;out geom;' % BB,
    "rotondas_semaforos": '(node["highway"="traffic_signals"]%s;node["highway"="crossing"]%s;);out;' % (BB, BB),
    "arboles": 'node["natural"="tree"]%s;out;' % BB,
    "senales": '(node["highway"="stop"]%s;node["highway"="give_way"]%s;node["highway"="bus_stop"]%s;);out;' % (BB, BB, BB),
    "paseos": 'way["highway"~"^(footway|cycleway|path)$"]%s;out geom;' % BB,
    "taxis": 'nwr["amenity"="taxi"]%s;out center tags;' % BB,
    # muelles, espigones y diques (el de Los Marmoles, los de las playas de Costa Teguise)
    "muelles": 'way["man_made"~"^(pier|breakwater|groyne)$"]%s;out geom;' % BB_COSTA,
    # barcos hundidos (el Telamon)
    "pecios": 'nwr["historic"="wreck"]%s;out center tags;' % BB_COSTA,
    # agua de tierra adentro (lagos del campo de golf, salinas)
    "agua": 'way["natural"="water"]%s;out geom;' % BB,
}
# cada consulta se guarda aparte: si se corta o se anade una consulta, solo se baja lo que falta
CACHE = pathlib.Path(__file__).resolve().parent.parent.parent / "data" / "este_osm"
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
dest = pathlib.Path(__file__).resolve().parent.parent.parent / "data" / "costa_teguise_raw.json"
dest.parent.mkdir(exist_ok=True)
dest.write_text(json.dumps(out), encoding="utf8")
print("guardado", dest, sum(len(v) for v in out.values()))
