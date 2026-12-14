import json, math
T = [
 ("Playa Honda este: curva y diagonal de Los Charcos", "paseo", 6.5, True,
  "Paseo pegado al muro blanco de mar; en la esquina SE rodea una manzana de casas. Continua hacia el este (seccion D) por la diagonal hasta (-3340,1173).",
  [(-3380,1211),(-3387,1219),(-3395,1226),(-3399,1236),(-3402,1242.5),(-3410,1247.5),(-3420,1252),(-3430,1255),(-3450,1257),(-3467,1256),(-3480,1247),(-3500,1235),(-3511,1227),(-3518,1213),(-3531,1202),(-3544,1197),(-3560,1190)]),
 ("Playa Honda: paseo norte de la bahia", "paseo", 8.0, True,
  "Franja ancha de pavimento/arena compactada entre las fachadas (con arboles) y el muro de mar. Varias calles perpendiculares desembocan en el paseo sin cortarlo. Barcas varadas en la arena al sur.",
  [(-3560,1190),(-3579,1184),(-3593,1185),(-3615,1188),(-3640,1192),(-3667,1197),(-3682,1201),(-3700,1203),(-3720,1209),(-3740,1215),(-3760,1222),(-3782,1227),(-3804,1229),(-3842,1226),(-3871,1228),(-3900,1230),(-3918,1234),(-3927,1243)]),
 ("Playa Honda: lateral este de la playa grande", "paseo", 6.0, True,
  "Pavimento estrecho entre un borde de casas con arboles y el muro; baja hacia el sur y gira al oeste (calle de entrada al paseo en (-3945,1236)).",
  [(-3927,1243),(-3928,1252),(-3928,1263),(-3930,1283),(-3934,1301),(-3938,1319),(-3941,1334),(-3949,1340),(-3971,1342),(-4000,1340),(-4022,1338),(-4044,1337),(-4080,1340),(-4093,1344),(-4104,1353),(-4116,1360),(-4129,1369)]),
 ("Playa Honda: acera junto a las casas", "acera-costera", 4.5, True,
  "Acera estrecha pegada a las ultimas casas; el muro blanco separa de la arena.",
  [(-4129,1369),(-4144,1372),(-4167,1375),(-4189,1380),(-4191,1384),(-4213,1387)]),
 ("Playa Honda: arco del entrante", "acera-costera", 4.0, True,
  "Arco (curva cerrada) alrededor de un entrante de arena; en la pierna oeste hay una calle asfaltada pegada al muro (x -4290..-4284). Pavimento fino, casi solo el borde.",
  [(-4213,1387),(-4221,1382),(-4224,1371),(-4227,1360),(-4236,1349),(-4247,1346),(-4260,1348),(-4271,1356),(-4278,1364),(-4284,1378),(-4284,1391),(-4291,1402)]),
 ("Playa Honda: paseo oeste con plaza", "paseo", 7.0, True,
  "Paseo ancho con arboles y sombra de muro; zona de arena compactada/pavimento entre casas y muro. Kink en (-4429,1432).",
  [(-4291,1402),(-4300,1406),(-4324,1409),(-4347,1413),(-4369,1416),(-4391,1419),(-4413,1427),(-4429,1432),(-4458,1426),(-4476,1423),(-4498,1417),(-4520,1412),(-4536,1411),(-4549,1414),(-4560,1422),(-4571,1432),(-4580,1443),(-4591,1454),(-4600,1463)]),
 ("Avenida Playa Honda: final suroeste", "acera-costera", 5.0, True,
  "Acera/paseo estrecho con borde de muro blanco hacia el mar; el lado tierra tiene arboles y la rotonda/camino (junto a (-4610,1440)). Termina en (-4702,1561) donde la foto deja de mostrar muro.",
  [(-4600,1463),(-4609,1472),(-4619,1481),(-4630,1492),(-4640,1503),(-4652,1519),(-4658,1523),(-4678,1540),(-4690,1550),(-4701,1561)]),
]
def off(pts,w):
    n=len(pts); out=[]
    for i,(x,z) in enumerate(pts):
        ns=[]
        for a,b in ((i-1,i),(i,i+1)):
            if 0<=a and b<n:
                dx=pts[b][0]-pts[a][0]; dz=pts[b][1]-pts[a][1]; L=math.hypot(dx,dz) or 1
                ns.append((-dz/L,dx/L))
        nx=sum(v[0] for v in ns)/len(ns); nz=sum(v[1] for v in ns)/len(ns)
        L=math.hypot(nx,nz) or 1; nx/=L; nz/=L
        c=max(0.5,nx*ns[0][0]+nz*ns[0][1])
        k=w/c if c>0.5 else w*1.5
        k=min(k,w*1.6)
        out.append([round(x+nx*k,1),round(z+nz*k,1)])
    return out
def length(p): return sum(math.hypot(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]) for i in range(len(p)-1))
tr=[];tot=0
lin={}
for k,(nom,tipo,w,muro,notas,pts) in enumerate(T):
    mar=[[round(float(x),1),round(float(z),1)] for x,z in pts]
    tie=off(pts,w)
    tot+=length(mar)
    tr.append(dict(nombre=nom,tipo=tipo,borde_mar=mar,borde_tierra=tie,ancho_medio=w,muro=muro,notas=notas))
    lin[f"mar{k}"]=mar; lin[f"tierra{k}"]=tie
d=dict(seccion="E",tramos=tr,dudas=[
 "Ancho real del pavimento en el paseo norte (x -3560..-3930): la foto mezcla pavimento y arena compactada, se uso 8 m.",
 "Arco del entrante (x -4213..-4291): no esta claro si la linea blanca es muro o bordillo de la calle.",
 "Final oeste: el camino continua sin muro mas alla de (-4702,1561); no se traza."])
json.dump(d,open("E.json","w"),ensure_ascii=False,indent=1)
json.dump(lin,open("_vistas/E_lineas.json","w"))
print(round(tot),len(tr))
