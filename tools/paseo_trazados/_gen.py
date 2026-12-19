import json,math
t=[
{"nombre":"Punta del Reducto (explanada del espigón)","tipo":"explanada",
 "borde_mar":[[-1000,638],[-982.5,647.5],[-960,652.5],[-937.5,654],[-921,658],[-917,670],[-916,678],[-920,687],[-928,692],[-960,695.5],[-1000,699]],
 "borde_tierra":[[-1010,640],[-1010,670],[-1010,696]],
 "ancho_medio":16,"muro":True,
 "notas":"Explanada pavimentada en forma de lengua con aparcamiento marcado dentro. borde_mar recorre norte->punta este->sur (contorno exterior); borde_tierra es el lado oeste (franja de acceso x≈-1010..-1000). Muro de piedra en el lado norte (sombra de muro) y en la punta."},
{"nombre":"Paseo curva Playa del Reducto","tipo":"paseo",
 "borde_mar":[[-1000,637.5],[-1012.5,629],[-1027.5,616],[-1038.8,605],[-1047.5,592.5],[-1056,575],[-1058.5,555],[-1056,538],[-1053.5,528],[-1050.5,519],[-1045,511],[-1040,505],[-1030,497.5],[-1019,488.5],[-1000,483.8]],
 "borde_tierra":[[-1010,640],[-1022,632],[-1036,621],[-1047,607],[-1056,592],[-1064,575],[-1068,555],[-1067,540],[-1065,528],[-1060,518],[-1052,508],[-1044,500],[-1034,492],[-1024,484],[-1010,481],[-1000,478]],
 "ancho_medio":9,"muro":True,
 "notas":"Recorrido de sur (punta) a norte. Pavimento claro con muro bajo oscuro contra la arena de la playa (borde_mar = lado playa). Al norte (z<520) se estrecha a acera de ~4 m junto a la calzada y la rotonda pequeña (-1070,495); sigue hacia el NE fuera del tramo. Este lado da a arena, no a agua directa."},
{"nombre":"Paseo marítimo sur (borde del Parque Islas Canarias)","tipo":"paseo",
 "borde_mar":[[-1000,699],[-1050,704],[-1100,709.5],[-1130,712.4],[-1200,719.4],[-1260,722],[-1300,724.2],[-1320,728.5]],
 "borde_tierra":[[-1010,696],[-1050,698],[-1100,704.4],[-1160,710],[-1200,711],[-1260,713.6],[-1300,717],[-1320,721]],
 "ancho_medio":8.5,"muro":True,
 "notas":"Cinta gris clara continua pegada al agua, bordeando el parque por el sur. Dos accesos peatonales en abanico desde el parque en x≈-1225 y x≈-1150 (ensanchamientos de ~12 m, no cortan el paseo). Borde duro recto contra el agua."},
{"nombre":"Acera costera hacia Playa del Reducto / Fred Olsen (curva SO)","tipo":"acera-costera",
 "borde_mar":[[-1320,728.5],[-1340,738],[-1360,751],[-1380,761],[-1400,777],[-1420,798],[-1440,817],[-1460,833],[-1480,851]],
 "borde_tierra":[[-1320,721],[-1340,727],[-1360,739],[-1380,753],[-1400,767],[-1420,786],[-1440,805],[-1460,825],[-1480,840]],
 "ancho_medio":7.5,"muro":True,
 "notas":"Cinta junto al agua que gira al SO, con calzada/aparcamiento de asfalto al lado norte-oeste (zona del Parque/Cabildo). Pequeño ensanche cuadrado en (-1430,790). Continúa fuera de la ventana por (-1480,851) hacia el oeste."}]
def L(p): return sum(math.dist(a,b) for a,b in zip(p,p[1:]))
json.dump({"seccion":"A","tramos":t,"dudas":["Rotonda del Cabildo real queda en torno a (-1290,590), no en (-1281,504); trazo la orilla real.","Al norte de z=484 el paseo continua por la Avenida hacia el NE (fuera del tramo).","Anchos del tramo curva (9 m) incluyen franja adoquinada junto al muro; la parte gris asfaltada es ~6 m.","Punta: borde_tierra es el lado oeste de la lengua, no una acera independiente."]},open("A.json","w",encoding="utf8"),ensure_ascii=False,indent=1)
json.dump({f"{i}_{k}":x[k] for i,x in enumerate(t) for k in("borde_mar","borde_tierra")},open("_vistas/A_final.json","w"))
print(len(t),sum(L(x["borde_mar"]) for x in t))
