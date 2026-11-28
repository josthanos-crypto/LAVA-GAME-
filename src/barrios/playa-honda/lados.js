import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * (Version 187) Playa Honda con las fotos de lado de Look Around del PC de casa (carpeta «Downloads\recursos lava
 * game 2026-11-25 web casa fachadas\playa_honda»: por cada paso de cada calle, una foto a la izquierda y otra a la
 * derecha, con la coordenada y el rumbo en `playa_honda.csv`). Solo se miran; no van dentro del juego.
 * Se miraron las 741 fotos que dan a casas que no estaban hechas a mano (las repetidas de Mástil e Isaac Albéniz,
 * por encima). Casi todo son chalets y adosados blancos, como ya estaban; lo que las fotos añaden:
 *  - `CASAS`: la altura (una, dos o tres plantas; las naves del polígono, 6,5 m en vez de 3,4) y el color de las
 *    pocas que no son blancas. Cada línea: [punto de dentro del edificio (x, z), { f: color, h: alto }].
 *  - `MUROS`: el muro del jardín que casi todas tienen entre la casa y la acera, que el juego no ponía: blanco (B),
 *    de piedra volcánica con remate blanco (P) o gris de pizarra (G). Cada línea: [x1, z1, x2, z2, tipo, alto,
 *    sitio de la puerta a lo largo del muro (m) o null, color de la puerta]. Va al borde de la acera (a media
 *    calzada + 2,4 m del eje), delante del edificio al que da la foto y solo donde hay foto; se corta en los cruces
 *    y donde tocaría otro edificio. Chocan.
 * A ojo: la coordenada de cada paso baila unos metros, así que a qué casa exacta de la fila toca cada cosa es
 * aproximado; la altura de cada muro y el sitio y el color de cada puerta no salen de la foto.
 */

const CASAS = [
  [-2867.0, 936.7, { h: 3.4 }],  // ManuFalla D17; de 6.4 a 3.4 m
  [-2903.9, 919.8, { h: 6.4 }],  // ManuFalla D12, ManuFalla D14, ManuFalla I13; de 3.4 a 6.4 m
  [-4558.7, 664.6, { h: 6.4 }],  // Pescante D4; de 3.4 a 6.4 m
  [-4133.9, 997.3, { f: '#e6d3b8' }],  // San Borondon D33, San Borondon I21, San Borondon I34
  [-4135.3, 336.3, { f: '#a9abad' }],  // Hoya D11
  [-4600.5, 1287.8, { f: '#e2c079', h: 6.4 }],  // Mastil D9; de 3.4 a 6.4 m
  [-4597.1, 1299.9, { h: 6.4 }],  // Mastil D10, Mastil D20, Mastil D21; de 3.4 a 6.4 m
  [-4039.4, 368.3, { h: 6.5 }],  // Hoya I10, Hoya I9; nave, de 3.4 a 6.5 m
  [-3771.0, 454.3, { f: '#e6d3b8', h: 6.5 }],  // Corralitos I15, Corralitos I16; nave, de 3.4 a 6.5 m
  [-3056.4, 841.2, { f: '#e6d3b8' }],  // Isaac Albeniz D59, Isaac Albeniz I3, ManuFalla D1
  [-3260.5, 789.1, { h: 6.4 }],  // Fernando Diaz I3, Fernando Diaz I4; de 3.4 a 6.4 m
  [-3309.8, 756.1, { h: 6.4 }],  // Bergantin D13; de 4 a 6.4 m
  [-3275.5, 735.9, { h: 3.4 }],  // Leandro Perdo D4; de 6.4 a 3.4 m
  [-3259.0, 736.7, { h: 3.4 }],  // Leandro Perdo D3; de 6.4 a 3.4 m
  [-3265.6, 702.6, { h: 6.4 }],  // Leandro Perdo I3, Leandro Perdo I4; de 3.4 a 6.4 m
  [-3290.6, 682.0, { h: 6.4 }],  // Antonia Cabre I2; de 3.4 a 6.4 m
  [-3293.2, 649.3, { h: 3.4 }],  // Antonia Cabre D2; de 6.4 a 3.4 m
  [-3211.7, 627.3, { f: '#efe6c8' }],  // Tomas Breton I2
  [-3233.3, 628.9, { f: '#efe6c8' }],  // Tomas Breton I3
  [-3251.5, 628.0, { f: '#efe6c8' }],  // Tomas Breton I4
  [-3422.9, 994.1, { f: '#efe6c8', h: 3.4 }],  // Sentina D2; de 6.4 a 3.4 m
  [-3490.5, 1115.5, { h: 6.4 }],  // Siroco I1; de 9 a 6.4 m
  [-3476.3, 1026.8, { h: 3.4 }],  // Sentina D4; de 6.4 a 3.4 m
  [-3380.4, 825.3, { f: '#efe6c8' }],  // Alisios I3
  [-3460.3, 709.7, { h: 6.4 }],  // Grumete I18; de 9.4 a 6.4 m
  [-3455.7, 738.6, { h: 6.4 }],  // Grumete D16, Grumete D17; de 9.4 a 6.4 m
  [-3450.9, 764.5, { h: 6.4 }],  // Grumete D15; de 9.4 a 6.4 m
  [-3446.0, 794.8, { h: 6.4 }],  // Grumete D14; de 9.4 a 6.4 m
  [-3599.0, 787.6, { h: 6.4 }],  // Pleamar D7, Pleamar I8; de 4 a 6.4 m
  [-3363.4, 669.0, { f: '#e2c079' }],  // Bergantin D8, Chimidas D2, Chimidas D3
  [-3365.0, 652.8, { f: '#e6d3b8' }],  // Bergantin D7
  [-3366.5, 638.1, { f: '#e6d3b8' }],  // Bergantin D5
  [-3360.2, 619.8, { f: '#e6d3b8' }],  // Bergantin D4
  [-4031.1, 1092.5, { h: 6.4 }],  // Fragata I9; de 3.4 a 6.4 m
  [-4034.7, 1031.6, { f: '#e6d3b8' }],  // San Borondon D41
  [-3828.3, 802.7, { h: 6.4 }],  // Diama I5; de 3.4 a 6.4 m
  [-4038.6, 984.9, { f: '#e6d3b8' }],  // San Borondon D6
  [-4043.3, 793.8, { h: 6.4 }],  // Merlin I4; de 4 a 6.4 m
  [-4047.0, 753.7, { h: 6.4 }],  // Merlin I2, Merlin I3; de 3.4 a 6.4 m
  [-3814.6, 676.6, { h: 3.4 }],  // las Majadas I4; de 6.4 a 3.4 m
  [-3885.1, 633.5, { f: '#efe6c8' }],  // Guanarame I3
  [-3912.1, 638.4, { f: '#efe6c8' }],  // Guanarame D3, Guanarame I2
  [-4063.5, 1187.6, { h: 6.4 }],  // Remo I5; de 3.4 a 6.4 m
  [-4063.4, 1176.6, { h: 6.4 }],  // Remo I6; de 3.4 a 6.4 m
  [-4063.5, 1163.4, { h: 6.4 }],  // Remo I7; de 3.4 a 6.4 m
  [-4152.5, 848.8, { h: 6.4 }],  // Corbeta D2, Corbeta D3; de 3.4 a 6.4 m
  [-4169.8, 768.3, { h: 6.4 }],  // Corbeta D8; de 9 a 6.4 m
  [-4127.4, 1231.5, { h: 6.4 }],  // Velamen I2; de 3.4 a 6.4 m
  [-4320.7, 1329.8, { h: 3.4 }],  // las Playas D4; de 9 a 3.4 m
  [-4331.8, 1268.2, { h: 6.4 }],  // Velero I2; de 3.4 a 6.4 m
  [-4387.5, 1274.1, { h: 3.4 }],  // Botalon D1, Botalon D3; de 6.4 a 3.4 m
  [-4382.3, 1087.8, { f: '#efe6c8' }],  // Botalon D16
  [-4365.2, 1058.2, { f: '#e9c3a4' }],  // Quilla D1
  [-4518.8, 1262.8, { f: '#e6d3b8' }],  // Chalana I4
  [-4518.7, 1232.0, { h: 6.4 }],  // Chalana D4; de 9.4 a 6.4 m
  [-4506.1, 1229.9, { f: '#e2c079' }],  // Chalana D5
  [-4490.3, 1208.1, { h: 3.4 }],  // Brujula D3; de 6.4 a 3.4 m
  [-4565.9, 1213.5, { h: 9.4 }],  // Mastil D1, Mastil D3; de 6.4 a 9.4 m
  [-4491.8, 1180.2, { h: 6.4 }],  // Brujula I3; de 3.4 a 6.4 m
  [-4514.6, 767.6, { f: '#f0dd96' }],  // Boya D5
  [-4528.1, 773.7, { f: '#f0dd96', h: 6.4 }],  // Boya D4; de 3.4 a 6.4 m
  [-4555.8, 772.8, { f: '#efe6c8' }],  // Boya D2, Boya D3
  [-4574.5, 771.1, { f: '#efe6c8', h: 3.4 }],  // Boya I1; de 6.4 a 3.4 m
  [-4511.3, 812.3, { h: 6.4 }],  // Boya I5; de 3.4 a 6.4 m
  [-4542.7, 813.6, { f: '#efe6c8', h: 6.4 }],  // Boya I3; de 3.4 a 6.4 m
  [-4553.3, 814.5, { f: '#efe6c8', h: 6.4 }],  // Boya I2; de 3.4 a 6.4 m
  [-4855.4, 506.5, { h: 6.5 }],  // Pino Cuervo D4, Pino Cuervo D5, Pino Cuervo D6; nave, de 3.4 a 6.5 m
  [-3596.1, 397.8, { h: 6.5 }],  // Canto Jable I1, Canto Jable I2, Cuesta Matade D2; nave, de 3.4 a 6.5 m
  [-3619.9, 341.2, { h: 6.5 }],  // Canto Jable D2; nave, de 3.4 a 6.5 m
  [-3767.5, 351.7, { h: 6.5 }],  // Corralitos I10, Corralitos I11, Corralitos I12; nave, de 3.4 a 6.5 m
  [-3786.7, 272.1, { h: 6.5 }],  // Corralitos I7; nave, de 3.4 a 6.5 m
  [-3939.1, 307.7, { h: 6.5 }],  // Caidero D2, Caidero D3, Caidero D4; nave, de 3.4 a 6.5 m
  [-3830.0, 441.3, { h: 6.5 }],  // Corralitos D15; nave, de 3.4 a 6.5 m
  [-4382.6, 523.3, { h: 6.5 }],  // Hoya Grande D10, Hoya Grande D11, Hoya Grande D12; nave, de 3.4 a 6.5 m
  [-4540.3, 555.0, { h: 6.5 }],  // Piedras Negra D4, Piedras Negra I1, Piedras Negra I2; nave, de 3.4 a 6.5 m
];

const MUROS = [
  // el Ancla, acera derecha segun avanzan las fotos
  [-3742.0, 1198.7, -3743.5, 1189.8, 'B', 1.75, null, 1],
  // Antonia Cabrera Matallana, acera derecha segun avanzan las fotos
  [-3284.6, 660.8, -3293.1, 661.0, 'B', 1.45, null, 2],
  // Antonia Cabrera Matallana, acera izquierda segun avanzan las fotos
  [-3319.8, 661.7, -3311.8, 661.5, 'B', 1.45, null, 1],
  [-3282.7, 672.1, -3293.2, 672.3, 'B', 1.75, 7.4, 3],
  // Antonio Soler, acera derecha segun avanzan las fotos
  [-2959.3, 864.7, -2943.5, 862.1, 'P', 1.3, 6.8, 1],
  [-2938.6, 861.3, -2924.3, 858.9, 'G', 1.45, 7.5, 2],
  [-2913.1, 857.1, -2903.3, 855.4, 'B', 1.65, 5, 1],
  [-2867.3, 849.5, -2851.5, 846.9, 'B', 1.75, 10, 1],
  // Antonio Soler, acera izquierda segun avanzan las fotos
  [-2912.6, 845.5, -2903.7, 844.0, 'B', 1.85, 7.4, 2],
  [-2893.1, 842.3, -2879.3, 840.0, 'P', 1.3, 7.5, 3],
  [-2869.1, 838.3, -2856.3, 836.2, 'B', 1.45, 5, 0],
  // Bergantín, acera derecha segun avanzan las fotos
  [-3351.1, 598.1, -3350.1, 608.5, 'B', 1.25, 6, 1],
  [-3349.6, 612.9, -3348.3, 625.8, 'B', 1.75, 6.4, 2],
  [-3347.9, 630.0, -3346.8, 640.9, 'B', 1.55, 5.8, 3],
  [-3346.4, 644.6, -3345.3, 656.1, 'B', 1.35, 5.8, 0],
  [-3344.8, 660.4, -3343.9, 669.9, 'B', 1.85, 6.2, 1],
  [-3339.1, 705.2, -3337.9, 716.1, 'B', 1.75, 7.6, 2],
  [-3334.0, 757.4, -3333.0, 767.3, 'B', 1.65, 8, 3],
  [-3332.2, 776.2, -3331.4, 785.2, 'B', 1.85, null, 2],
  // Bergantín, acera izquierda segun avanzan las fotos
  [-3334.1, 755.6, -3335.4, 742.1, 'B', 1.45, 7.4, 0],
  [-3332.6, 771.8, -3333.9, 757.9, 'B', 1.65, 6.5, 3],
  [-3330.9, 789.5, -3332.2, 776.6, 'B', 1.85, 4, 2],
  // Borrasca, acera izquierda segun avanzan las fotos
  [-3492.9, 1193.0, -3494.7, 1181.7, 'B', 1.65, 5, 2],
  // Botalón, acera derecha segun avanzan las fotos
  [-4402.8, 1252.1, -4402.9, 1266.1, 'B', 1.45, 7.1, 2],
  [-4391.5, 1225.5, -4391.6, 1209.5, 'B', 1.35, 8.6, 0],
  [-4391.6, 1206.8, -4391.7, 1194.3, 'B', 1.25, null, 1],
  [-4391.7, 1194.0, -4391.7, 1178.0, 'B', 1.75, 10.9, 2],
  [-4391.7, 1177.0, -4391.8, 1165.5, 'B', 1.75, null, 2],
  [-4391.8, 1162.1, -4391.9, 1133.6, 'B', 1.65, 15.8, 3],
  [-4391.9, 1128.5, -4391.9, 1122.0, 'B', 1.85, 3.4, 2],
  [-4392.0, 1113.8, -4392.0, 1101.8, 'B', 1.35, 3.5, 1],
  [-4392.1, 1074.3, -4392.2, 1066.3, 'B', 1.45, null, 1],
  // Botalón, acera izquierda segun avanzan las fotos
  [-4403.0, 1277.8, -4402.9, 1269.8, 'B', 1.25, null, 3],
  // Bote, acera derecha segun avanzan las fotos
  [-4307.5, 984.2, -4323.5, 984.7, 'B', 1.55, null, 1],
  [-4339.9, 985.2, -4366.4, 986.1, 'B', 1.55, 5.7, 1],
  [-4370.2, 986.3, -4386.2, 986.8, 'B', 1.55, null, 1],
  // Bote, acera izquierda segun avanzan las fotos
  [-4307.1, 995.4, -4323.1, 996.0, 'B', 1.25, null, 0],
  [-4339.5, 996.5, -4366.0, 997.4, 'B', 1.25, null, 0],
  [-4371.8, 997.6, -4381.8, 998.0, 'B', 1.45, 5.1, 3],
  // Boya, acera derecha segun avanzan las fotos
  [-4538.2, 783.5, -4563.1, 785.0, 'B', 1.75, 12.5, 1],
  [-4522.1, 782.5, -4531.6, 783.1, 'B', 1.55, 4.9, 2],
  [-4508.6, 781.7, -4518.0, 782.3, 'P', 1.1, 4.8, 3],
  // Boya, acera izquierda segun avanzan las fotos
  [-4578.6, 785.9, -4568.1, 785.3, 'B', 1.25, 5.4, 0],
  [-4550.8, 795.6, -4557.8, 796.0, 'B', 1.55, 3.7, 1],
  [-4540.3, 795.0, -4547.3, 795.4, 'B', 1.35, 3.7, 2],
  [-4519.7, 793.7, -4526.7, 794.1, 'B', 1.65, 3.7, 0],
  [-4508.9, 793.1, -4515.9, 793.5, 'B', 1.45, 3.7, 1],
  // Brújula, acera derecha segun avanzan las fotos
  [-4485.4, 1190.4, -4496.4, 1190.6, 'B', 1.55, 5.6, 2],
  [-4525.6, 1202.4, -4515.1, 1202.2, 'B', 1.65, 5.4, 0],
  [-4540.7, 1202.6, -4530.7, 1202.5, 'B', 1.85, 5.2, 3],
  // Brújula, acera izquierda segun avanzan las fotos
  [-4496.5, 1190.6, -4485.5, 1190.4, 'B', 1.55, 5.6, 2],
  [-4530.3, 1202.4, -4540.3, 1202.6, 'B', 1.85, 5.2, 3],
  // Capa, acera derecha segun avanzan las fotos
  [-4296.2, 961.1, -4312.2, 961.2, 'B', 1.35, null, 2],
  // Carabela, acera derecha segun avanzan las fotos
  [-3431.9, 650.6, -3431.2, 659.5, 'B', 1.25, null, 3],
  [-3419.6, 663.3, -3420.4, 653.4, 'B', 1.85, 6.9, 2],
  // Carabela, acera izquierda segun avanzan las fotos
  [-3420.6, 649.7, -3420.0, 658.6, 'B', 1.85, 6.9, 2],
  [-3430.7, 666.2, -3431.6, 654.2, 'B', 1.25, 7.8, 3],
  // Carretera las Playas, acera derecha segun avanzan las fotos
  [-4486.5, 1330.1, -4473.0, 1329.5, 'B', 1.25, 6.9, 0],
  [-4377.2, 1320.8, -4367.8, 1319.3, 'B', 1.55, 2.8, 3],
  // Carretera las Playas, acera izquierda segun avanzan las fotos
  [-4291.8, 1307.0, -4307.6, 1309.6, 'B', 1.75, 7.8, 1],
  // Chalana, acera derecha segun avanzan las fotos
  [-4570.0, 1251.4, -4557.5, 1251.2, 'B', 1.45, 6.5, 0],
  [-4513.8, 1239.3, -4524.3, 1239.4, 'B', 1.55, 5.4, 0],
  [-4485.2, 1238.9, -4495.2, 1239.0, 'B', 1.25, 5.2, 2],
  [-4494.5, 1250.3, -4483.5, 1250.2, 'B', 1.35, 5.6, 0],
  [-4447.8, 1249.4, -4439.8, 1249.2, 'B', 1.85, 4.2, 0],
  [-4435.9, 1249.1, -4428.9, 1249.0, 'B', 1.65, 3.7, 1],
  // Chalana, acera izquierda segun avanzan las fotos
  [-4544.7, 1251.0, -4553.2, 1251.1, 'B', 1.25, 3.8, 1],
  [-4527.4, 1250.8, -4539.4, 1250.9, 'B', 1.75, 6.1, 2],
  [-4513.8, 1250.6, -4525.3, 1250.7, 'G', 1.55, 5.8, 3],
  [-4498.1, 1250.4, -4509.1, 1250.5, 'B', 1.25, 5.7, 0],
  [-4483.3, 1250.2, -4494.3, 1250.3, 'B', 1.35, 5.6, 0],
  [-4495.6, 1239.0, -4485.6, 1238.9, 'B', 1.25, 5.2, 2],
  // Chimidas, acera derecha segun avanzan las fotos
  [-3347.4, 677.1, -3359.9, 677.9, 'B', 1.85, null, 1],
  [-3361.8, 678.0, -3369.8, 678.6, 'B', 1.85, null, 1],
  [-3403.9, 680.6, -3412.4, 681.0, 'B', 1.65, 6.2, 3],
  [-3434.1, 682.3, -3445.6, 682.8, 'P', 1.4, 5.8, 0],
  [-3454.1, 683.4, -3463.1, 684.2, 'P', 1.4, 6.1, 1],
  // Chimidas, acera izquierda segun avanzan las fotos
  [-3395.8, 691.4, -3404.8, 691.9, 'B', 1.65, 2.8, 0],
  [-3412.5, 692.4, -3424.0, 693.0, 'B', 1.55, 4.6, 1],
  [-3439.9, 693.9, -3447.9, 694.2, 'B', 1.75, 6.4, 0],
  [-3553.4, 702.7, -3561.4, 703.3, 'B', 1.75, 4.1, 0],
  // Corbeta, acera derecha segun avanzan las fotos
  [-4128.3, 880.4, -4129.7, 871.1, 'B', 1.75, 2.2, 1],
  [-4145.7, 841.9, -4142.9, 859.7, 'B', 1.25, 9.1, 3],
  [-4149.1, 819.9, -4147.9, 827.3, 'B', 1.75, 3.9, 1],
  [-4152.7, 796.4, -4150.8, 808.8, 'B', 1.35, 9.3, 0],
  [-4156.0, 775.1, -4154.2, 786.9, 'B', 1.55, 9.3, 3],
  [-4158.0, 762.2, -4156.8, 770.1, 'B', 1.45, 4, 0],
  // Corbeta, acera izquierda segun avanzan las fotos
  [-4134.8, 838.0, -4133.0, 849.8, 'B', 1.45, 7.4, 3],
  [-4137.3, 822.3, -4136.0, 830.2, 'B', 1.65, null, 2],
  [-4153.2, 793.2, -4155.7, 777.4, 'B', 1.55, 9.1, 3],
  // Cordel, acera derecha segun avanzan las fotos
  [-3921.2, 1201.4, -3922.2, 1194.0, 'B', 1.55, null, 0],
  // los Corralitos, acera izquierda segun avanzan las fotos
  [-3848.6, 168.1, -3846.6, 176.9, 'B', 1.25, null, 3],
  [-3841.4, 200.8, -3839.5, 209.6, 'B', 1.35, 7, 3],
  [-3832.8, 232.9, -3827.7, 248.0, 'B', 1.35, 5.6, 2],
  // Cuaderna, acera derecha segun avanzan las fotos
  [-4495.9, 688.6, -4495.2, 703.6, 'B', 1.35, 8.6, 1],
  [-4494.8, 713.9, -4494.2, 725.4, 'B', 1.25, 2.6, 2],
  [-4481.3, 755.0, -4482.1, 740.0, 'B', 1.65, 7, 1],
  // Cuaderna, acera izquierda segun avanzan las fotos
  [-4484.7, 687.3, -4483.9, 703.3, 'B', 1.85, 8, 0],
  [-4483.5, 713.4, -4483.0, 723.9, 'B', 1.35, 2.4, 3],
  // Cubierta, acera derecha segun avanzan las fotos
  [-4467.9, 1297.0, -4457.9, 1296.8, 'B', 1.55, 5, 3],
  [-4495.1, 1297.6, -4491.1, 1297.5, 'B', 1.75, null, 2],
  // Cubierta, acera izquierda segun avanzan las fotos
  [-4413.9, 1295.9, -4424.4, 1296.1, 'B', 1.85, 5.3, 1],
  [-4427.4, 1296.2, -4438.9, 1296.4, 'B', 1.35, 6.3, 0],
  [-4499.3, 1297.7, -4509.3, 1297.9, 'B', 1.25, 5.1, 1],
  // Diama, acera derecha segun avanzan las fotos
  [-3840.0, 836.2, -3838.5, 847.0, 'B', 1.75, 7.7, 1],
  [-3830.1, 825.5, -3831.6, 814.6, 'B', 1.65, null, 0],
  [-3847.0, 703.5, -3848.5, 691.6, 'B', 1.45, 2.3, 3],
  [-3866.3, 641.2, -3865.1, 650.6, 'B', 1.45, 5.7, 0],
  // Diama, acera izquierda segun avanzan las fotos
  [-3831.6, 814.6, -3829.8, 827.9, 'P', 1.5, 11.3, 0],
  [-3833.6, 800.8, -3832.5, 808.8, 'B', 1.85, 4.2, 3],
  [-3836.4, 780.5, -3834.2, 796.4, 'B', 1.35, 9, 2],
  [-3839.4, 759.1, -3837.0, 775.9, 'B', 1.55, 8.7, 1],
  [-3862.4, 672.0, -3863.6, 662.6, 'B', 1.25, 6.1, 1],
  // Enrique Granados, acera izquierda segun avanzan las fotos
  [-2758.1, 817.7, -2756.8, 804.8, 'B', 1.35, 8.3, 0],
  [-2756.0, 795.9, -2754.1, 775.9, 'B', 1.55, null, 0],
  // Fernando Díaz Cutilla, acera izquierda segun avanzan las fotos
  [-3315.2, 764.8, -3305.2, 764.6, 'B', 1.85, 4.9, 0],
  [-3243.6, 774.8, -3273.6, 775.3, 'B', 1.75, null, 1],
  // Fragata, acera derecha segun avanzan las fotos
  [-4043.5, 1037.8, -4044.5, 1024.9, 'B', 1.75, 6.4, 1],
  [-4043.4, 1054.1, -4043.8, 1041.1, 'B', 1.55, 5.5, 2],
  // Fragata, acera izquierda segun avanzan las fotos
  [-4044.0, 1032.7, -4043.7, 1043.7, 'B', 1.65, null, 1],
  [-4043.8, 1041.0, -4043.4, 1056.0, 'B', 1.55, 7.6, 2],
  [-4043.3, 1060.0, -4042.9, 1074.0, 'B', 1.35, 9.5, 3],
  // Grumete, acera derecha segun avanzan las fotos
  [-3456.3, 832.8, -3453.8, 846.5, 'B', 1.35, 5.3, 0],
  [-3450.8, 800.0, -3452.5, 790.7, 'B', 1.25, 3.3, 0],
  [-3455.0, 777.5, -3457.3, 764.7, 'B', 1.55, 8.7, 2],
  [-3467.1, 712.1, -3468.9, 702.8, 'B', 1.25, null, 3],
  // Grumete, acera izquierda segun avanzan las fotos
  [-3439.1, 928.7, -3440.1, 922.8, 'B', 1.25, 3.2, 0],
  [-3441.8, 913.4, -3444.7, 897.6, 'B', 1.45, 6.9, 3],
  [-3453.8, 846.7, -3456.8, 829.5, 'B', 1.35, 8.9, 0],
  [-3461.9, 802.1, -3463.5, 793.2, 'B', 1.45, 4, 3],
  [-3468.9, 702.6, -3464.9, 724.2, 'B', 1.25, 13.5, 3],
  // Guanarame, acera derecha segun avanzan las fotos
  [-3906.0, 630.6, -3904.7, 641.6, 'B', 1.25, 4.4, 2],
  [-3904.2, 646.0, -3902.6, 659.9, 'B', 1.75, 6.9, 3],
  // Gueldera, acera derecha segun avanzan las fotos
  [-4256.4, 1161.3, -4256.5, 1171.3, 'B', 1.35, 5.1, 0],
  [-4256.1, 1235.7, -4255.9, 1248.2, 'B', 1.25, 6.6, 2],
  [-4255.3, 1275.3, -4255.1, 1287.8, 'B', 1.75, 4.5, 0],
  // Gueldera, acera izquierda segun avanzan las fotos
  [-4256.4, 1156.3, -4256.3, 1147.3, 'B', 1.55, 3.6, 3],
  [-4255.6, 1259.5, -4255.8, 1252.0, 'B', 1.35, 4, 2],
  // Isaac Albéniz, acera derecha segun avanzan las fotos
  [-3049.7, 806.3, -3058.1, 807.6, 'B', 1.65, 3.8, 1],
  // Isaac Albéniz, acera izquierda segun avanzan las fotos
  [-3049.9, 817.8, -3052.9, 818.3, 'B', 1.35, null, 0],
  [-3070.4, 808.9, -3062.4, 808.1, 'B', 1.45, 4.1, 2],
  // Leandro Perdomo, acera derecha segun avanzan las fotos
  [-3244.5, 715.5, -3255.0, 715.8, 'B', 1.35, 3.6, 0],
  [-3264.6, 727.4, -3254.1, 727.1, 'B', 1.25, 6, 0],
  [-3279.0, 727.8, -3272.0, 727.6, 'B', 1.75, 3.6, 1],
  [-3304.5, 717.3, -3312.5, 717.5, 'B', 1.45, 1.3, 3],
  // Leandro Perdomo, acera izquierda segun avanzan las fotos
  [-3274.8, 716.4, -3260.8, 716.0, 'B', 1.85, 7.1, 1],
  [-3306.3, 728.7, -3314.3, 728.9, 'B', 1.35, 4.2, 3],
  // las Majadas, acera derecha segun avanzan las fotos
  [-3836.3, 661.0, -3835.2, 669.4, 'B', 1.85, 4.3, 1],
  [-3834.7, 673.4, -3833.7, 681.3, 'B', 1.65, 4.1, 2],
  // las Majadas, acera izquierda segun avanzan las fotos
  [-3828.8, 630.0, -3828.2, 634.9, 'B', 1.25, 2.6, 0],
  [-3823.7, 670.2, -3822.1, 683.1, 'B', 1.55, 6.6, 2],
  // Manuel Falla, acera derecha segun avanzan las fotos
  [-3057.4, 826.1, -3044.8, 833.3, 'B', 1.35, 9.4, 0],
  [-3039.0, 836.6, -3025.8, 844.8, 'B', 1.85, 7.3, 1],
  [-3019.9, 849.2, -3008.8, 856.9, 'B', 1.65, 6.8, 2],
  [-3003.7, 860.5, -2994.2, 867.0, 'B', 1.45, 4.8, 3],
  [-2989.3, 870.9, -2977.5, 880.2, 'B', 1.25, 8.3, 0],
  [-2973.0, 884.4, -2963.5, 892.5, 'B', 1.75, 7, 1],
  [-2959.1, 893.5, -2950.0, 898.8, 'B', 1.55, 5.7, 2],
  [-2929.3, 900.3, -2921.8, 900.8, 'B', 1.65, null, 2],
  [-2905.6, 901.9, -2892.0, 905.4, 'B', 1.45, 6.9, 3],
  [-2881.4, 896.5, -2896.4, 892.6, 'B', 1.85, 6.5, 0],
  [-2882.1, 909.0, -2873.8, 913.8, 'B', 1.25, 3, 0],
  [-2863.6, 920.7, -2856.3, 925.9, 'B', 1.55, 6.8, 2],
  [-2813.9, 949.1, -2801.6, 953.2, 'B', 1.85, 7.2, 0],
  [-2792.1, 910.4, -2792.7, 926.4, 'B', 1.75, 6.1, 0],
  // Manuel Falla, acera izquierda segun avanzan las fotos
  [-3051.3, 816.6, -3045.6, 819.8, 'P', 1.4, null, 0],
  [-3049.8, 817.5, -3043.7, 820.9, 'P', 1.1, null, 0],
  [-3033.0, 827.0, -3019.4, 835.4, 'P', 1.5, 10.7, 3],
  [-3014.9, 838.8, -3002.2, 847.7, 'P', 1.3, 5.4, 0],
  [-2997.2, 851.2, -2987.3, 858.0, 'P', 1.2, 5.8, 3],
  [-2967.6, 874.1, -2956.6, 883.6, 'P', 1.3, null, 1],
  [-2936.6, 888.5, -2920.7, 889.5, 'G', 1.45, 6.9, 2],
  [-2911.4, 901.4, -2927.4, 900.4, 'G', 1.65, 8.6, 2],
  [-2896.7, 892.5, -2887.5, 894.9, 'B', 1.85, null, 0],
  [-2891.9, 905.5, -2901.6, 902.9, 'P', 1.3, 7.2, 3],
  [-2876.5, 899.2, -2865.2, 905.7, 'B', 1.35, 2.2, 3],
  [-2834.6, 927.1, -2825.5, 933.1, 'B', 1.55, null, 1],
  [-2813.2, 937.4, -2805.1, 940.1, 'B', 1.75, 2, 0],
  // Mascarón, acera derecha segun avanzan las fotos
  [-4214.6, 879.6, -4217.6, 864.9, 'B', 1.55, 4.7, 0],
  // Mascarón, acera izquierda segun avanzan las fotos
  [-4225.6, 881.8, -4228.9, 866.2, 'B', 1.35, 9, 2],
  // Mástil, acera derecha segun avanzan las fotos
  [-4591.6, 1189.1, -4591.5, 1198.6, 'B', 1.85, 2.4, 0],
  [-4591.2, 1202.9, -4591.0, 1214.4, 'B', 1.35, null, 3],
  [-4591.0, 1218.3, -4590.8, 1229.8, 'B', 1.35, null, 3],
  [-4590.3, 1253.4, -4590.2, 1261.4, 'B', 1.25, 4.2, 3],
  [-4590.1, 1265.8, -4589.8, 1278.8, 'B', 1.65, 6.6, 0],
  [-4589.5, 1296.0, -4589.3, 1304.5, 'B', 1.35, 4.3, 2],
  [-4588.4, 1320.9, -4586.7, 1334.8, 'P', 1.2, null, 2],
  [-4569.5, 1315.5, -4570.0, 1301.0, 'B', 1.55, 7.9, 0],
  // Mástil, acera izquierda segun avanzan las fotos
  [-4589.0, 1336.4, -4585.9, 1331.8, 'P', 1.2, null, 2],
  // Merlín, acera derecha segun avanzan las fotos
  [-4021.0, 799.7, -4021.5, 789.7, 'B', 1.55, 1.8, 1],
  [-4030.4, 837.7, -4029.7, 853.7, 'B', 1.65, 9.6, 1],
  [-4028.9, 868.4, -4028.1, 885.9, 'B', 1.45, 6.8, 2],
  // Merlín, acera izquierda segun avanzan las fotos
  [-4023.7, 745.7, -4022.9, 761.7, 'B', 1.25, 7.9, 3],
  [-4033.5, 775.7, -4033.9, 767.7, 'B', 1.75, null, 1],
  [-4034.0, 765.7, -4034.8, 749.7, 'B', 1.75, 6.7, 1],
  [-4032.3, 800.2, -4033.1, 784.2, 'B', 1.55, 8.2, 2],
  [-4017.6, 867.9, -4016.9, 883.9, 'B', 1.85, 8.4, 2],
  // Mirafondo, acera derecha segun avanzan las fotos
  [-4358.9, 836.1, -4360.0, 816.1, 'B', 1.45, 10, 3],
  [-4371.4, 815.6, -4370.9, 823.1, 'B', 1.75, 3.8, 0],
  // Mirafondo, acera izquierda segun avanzan las fotos
  [-4370.2, 835.8, -4370.7, 826.8, 'B', 1.55, 4.7, 1],
  [-4360.0, 816.1, -4359.3, 829.1, 'B', 1.45, 10, 3],
  // Patrón, acera derecha segun avanzan las fotos
  [-3438.9, 700.8, -3435.7, 718.0, 'B', 1.75, 7.7, 0],
  [-3435.3, 720.1, -3430.2, 747.6, 'B', 1.45, 14.2, 2],
  [-3428.8, 755.2, -3424.8, 776.9, 'B', 1.65, 8.5, 1],
  [-3424.2, 779.7, -3421.4, 794.9, 'B', 1.85, 9.4, 0],
  // Patrón, acera izquierda segun avanzan las fotos
  [-3427.7, 699.3, -3425.1, 713.0, 'B', 1.55, 7.1, 1],
  [-3423.8, 720.0, -3421.1, 734.7, 'B', 1.35, 7.7, 2],
  [-3420.5, 738.1, -3418.7, 747.4, 'B', 1.45, 7.9, 1],
  [-3416.6, 759.1, -3414.8, 768.4, 'B', 1.25, 7, 2],
  [-3412.9, 778.7, -3411.4, 787.1, 'B', 1.55, 4.3, 0],
  [-3420.8, 798.1, -3423.3, 784.8, 'B', 1.85, 9.4, 0],
  // Pescante, acera derecha segun avanzan las fotos
  [-4550.6, 676.7, -4560.5, 677.3, 'B', 1.35, 8.7, 1],
  [-4527.6, 675.4, -4534.1, 675.8, 'B', 1.85, 3.3, 3],
  [-4512.4, 674.4, -4522.8, 675.1, 'B', 1.65, 5.3, 3],
  // Pescante, acera izquierda segun avanzan las fotos
  [-4543.9, 687.7, -4553.9, 688.3, 'B', 1.55, null, 0],
  [-4527.3, 686.7, -4536.3, 687.2, 'B', 1.85, 6.1, 2],
  [-4512.5, 685.8, -4523.0, 686.4, 'B', 1.65, 6.1, 3],
  // Pleamar, acera derecha segun avanzan las fotos
  [-3628.2, 717.1, -3626.9, 724.5, 'B', 1.75, null, 3],
  [-3611.3, 755.7, -3614.6, 736.5, 'B', 1.35, 9.8, 1],
  [-3624.0, 741.1, -3621.7, 754.4, 'B', 1.25, null, 2],
  [-3606.6, 782.5, -3608.5, 771.7, 'B', 1.65, 5.6, 3],
  [-3604.6, 794.3, -3606.2, 785.0, 'B', 1.45, 4.9, 0],
  // Pleamar, acera izquierda segun avanzan las fotos
  [-3621.7, 754.7, -3625.7, 731.5, 'B', 1.25, 12.8, 2],
  [-3614.1, 739.4, -3611.4, 755.1, 'B', 1.35, 6.8, 1],
  [-3606.0, 786.3, -3604.6, 794.2, 'B', 1.45, 3.2, 0],
  [-3603.7, 799.2, -3602.4, 807.1, 'B', 1.45, 2.9, 3],
  [-3601.8, 810.1, -3600.1, 819.9, 'B', 1.25, 5, 0],
  // Princesa Ico, acera derecha segun avanzan las fotos
  [-3682.3, 680.3, -3680.3, 694.7, 'P', 1.3, 8.8, 3],
  // Quilla, acera derecha segun avanzan las fotos
  [-4356.1, 1054.5, -4356.0, 1064.5, 'B', 1.85, 4.2, 3],
  [-4355.5, 1122.6, -4355.4, 1142.6, 'B', 1.45, null, 0],
  [-4344.1, 1165.4, -4344.1, 1151.9, 'B', 1.45, 7.6, 1],
  // Quilla, acera izquierda segun avanzan las fotos
  [-4344.8, 1055.9, -4344.7, 1062.4, 'B', 1.75, 3.5, 3],
  [-4355.8, 1082.4, -4356.0, 1066.4, 'B', 1.45, 5.6, 1],
  [-4355.4, 1167.9, -4355.4, 1151.9, 'B', 1.45, null, 0],
  [-4355.4, 1149.9, -4355.4, 1133.9, 'B', 1.45, null, 0],
  // Remo, acera derecha segun avanzan las fotos
  [-4067.8, 1132.7, -4067.2, 1121.7, 'B', 1.65, null, 1],
  // Remo, acera izquierda segun avanzan las fotos
  [-4071.9, 1216.7, -4072.5, 1229.7, 'B', 1.35, 6.7, 2],
  [-4070.8, 1193.4, -4071.6, 1209.9, 'B', 1.55, 8.3, 1],
  [-4070.2, 1181.2, -4070.6, 1189.7, 'B', 1.75, 4.4, 0],
  [-4069.5, 1168.8, -4070.0, 1177.7, 'B', 1.25, 4.7, 3],
  [-4068.8, 1154.4, -4069.4, 1165.4, 'B', 1.45, 5.5, 2],
  // Roda, acera derecha segun avanzan las fotos
  [-4273.3, 1054.5, -4273.5, 1070.5, 'B', 1.45, null, 3],
  [-4273.8, 1095.5, -4274.1, 1117.0, 'B', 1.45, null, 3],
  [-4262.4, 1090.1, -4262.2, 1075.6, 'B', 1.55, 11.1, 2],
  [-4262.7, 1113.8, -4262.5, 1097.8, 'B', 1.85, 10, 0],
  // Roda, acera izquierda segun avanzan las fotos
  [-4262.0, 1054.7, -4262.1, 1065.2, 'B', 1.25, 5, 0],
  [-4262.5, 1095.6, -4262.7, 1114.6, 'B', 1.85, 8.2, 0],
  [-4274.0, 1113.7, -4273.8, 1097.7, 'B', 1.45, null, 3],
  [-4273.7, 1091.0, -4273.5, 1075.0, 'B', 1.45, 5.4, 3],
  // los Roques, acera derecha segun avanzan las fotos
  [-3471.2, 898.3, -3473.1, 886.9, 'B', 1.75, null, 2],
  // San Borondon, acera derecha segun avanzan las fotos
  [-4027.5, 1003.5, -4031.0, 1004.0, 'G', 1.35, null, 0],
  [-4034.9, 1004.6, -4037.4, 1005.0, 'G', 1.35, null, 0],
  [-4076.5, 1027.2, -4060.6, 1025.1, 'B', 1.25, 9.9, 1],
  [-4037.6, 1021.8, -4030.2, 1020.8, 'G', 1.75, null, 1],
  // Sentina, acera derecha segun avanzan las fotos
  [-3431.1, 1002.2, -3433.2, 987.9, 'B', 1.65, 2.2, 3],
  [-3440.3, 1017.6, -3439.2, 1025.1, 'B', 1.65, 3.8, 1],
  [-3436.0, 1047.3, -3433.8, 1063.1, 'B', 1.65, 9.3, 0],
  [-3425.2, 1043.6, -3426.9, 1031.2, 'B', 1.45, null, 0],
  [-3428.9, 1096.6, -3427.0, 1110.5, 'B', 1.75, 6.6, 3],
  // Sentina, acera izquierda segun avanzan las fotos
  [-3429.0, 1017.3, -3427.7, 1025.7, 'B', 1.45, null, 0],
  [-3424.7, 1046.6, -3422.6, 1061.4, 'B', 1.55, 12.7, 3],
  // Siroco, acera izquierda segun avanzan las fotos
  [-3481.9, 1121.6, -3483.8, 1108.7, 'B', 1.75, 2.9, 1],
  // Tajamar, acera derecha segun avanzan las fotos
  [-4130.2, 1104.1, -4130.3, 1093.6, 'B', 1.65, 3.8, 3],
  [-4130.3, 1090.7, -4130.4, 1082.2, 'B', 1.85, null, 2],
  [-4130.5, 1071.6, -4130.6, 1056.1, 'P', 1.1, 7.9, 1],
  [-4130.7, 1050.8, -4130.7, 1043.3, 'B', 1.55, null, 0],
  // Tajamar, acera izquierda segun avanzan las fotos
  [-4141.8, 1065.0, -4141.9, 1055.0, 'B', 1.75, 4, 2],
  [-4141.9, 1057.5, -4142.1, 1038.5, 'B', 1.25, 9.5, 1],
  // Tanza, acera derecha segun avanzan las fotos
  [-4308.2, 715.8, -4316.2, 716.2, 'B', 1.65, 4.2, 2],
  [-4330.8, 717.0, -4338.3, 717.4, 'B', 1.85, 4, 1],
  [-4395.5, 720.6, -4405.5, 721.2, 'B', 1.75, 5.1, 0],
  [-4408.7, 721.4, -4421.7, 722.1, 'B', 1.25, 6.5, 3],
  [-4440.9, 723.3, -4451.8, 723.9, 'B', 1.45, 5.5, 2],
  [-4436.4, 734.3, -4424.9, 733.6, 'B', 1.75, 5.9, 0],
  [-4451.1, 735.2, -4440.1, 734.5, 'B', 1.25, 5.6, 3],
  [-4464.1, 735.9, -4454.6, 735.4, 'B', 1.45, 3.6, 2],
  [-4470.3, 725.0, -4480.2, 725.6, 'B', 1.35, 5.2, 3],
  // Tanza, acera izquierda segun avanzan las fotos
  [-4300.0, 726.7, -4316.0, 727.5, 'B', 1.75, 8.7, 2],
  [-4338.7, 717.4, -4331.3, 717.0, 'B', 1.85, 4, 1],
  [-4398.7, 732.1, -4404.7, 732.4, 'B', 1.35, 3.1, 2],
  [-4439.9, 734.5, -4450.9, 735.2, 'B', 1.25, 5.6, 3],
  [-4437.4, 723.1, -4425.4, 722.3, 'B', 1.55, 6, 2],
  [-4451.9, 723.9, -4440.9, 723.3, 'B', 1.45, 5.5, 2],
  [-4464.8, 724.7, -4454.8, 724.1, 'P', 1.5, 4, 3],
  [-4469.8, 736.3, -4480.3, 736.9, 'B', 1.65, 5.5, 1],
  // Tinasoria, acera derecha segun avanzan las fotos
  [-4124.3, 1201.3, -4133.3, 1201.3, 'B', 1.75, null, 3],
  [-4202.3, 1201.2, -4209.8, 1201.2, 'B', 1.85, 3.8, 3],
  // Tinasoria, acera izquierda segun avanzan las fotos
  [-4124.3, 1211.4, -4134.8, 1211.4, 'B', 1.55, 3.7, 1],
  // Tomás Bretón, acera izquierda segun avanzan las fotos
  [-3323.4, 619.4, -3329.1, 625.0, 'B', 1.65, null, 0],
  [-3209.7, 616.8, -3220.2, 617.1, 'B', 1.85, 3.1, 0],
  [-3229.8, 617.3, -3239.8, 617.6, 'B', 1.35, 2.9, 3],
  [-3248.8, 617.9, -3259.8, 618.2, 'B', 1.55, 3.9, 2],
  [-3267.0, 618.4, -3280.0, 618.8, 'B', 1.75, 5.7, 1],
  [-3285.1, 619.0, -3297.1, 619.3, 'B', 1.25, 7.4, 0],
  // Velamen, acera derecha segun avanzan las fotos
  [-4110.2, 1255.8, -4109.1, 1240.4, 'B', 1.65, 7.4, 2],
  [-4108.4, 1230.3, -4107.9, 1224.4, 'B', 1.35, 3.1, 0],
  [-4118.4, 1212.9, -4118.9, 1219.4, 'B', 1.55, 3.4, 1],
  // Velamen, acera izquierda segun avanzan las fotos
  [-4119.9, 1233.7, -4119.3, 1224.7, 'B', 1.35, 2.4, 2],
  // Velero, acera izquierda segun avanzan las fotos
  [-4321.8, 1275.6, -4322.0, 1266.6, 'B', 1.45, 4.7, 2],
];

const BLANCO = '#f1efe8';
const PUERTAS = ['#5a3a26', '#1f6e4a', '#d9d8d4', '#2e2c2b'];
const GRUESO = 0.22;

function dentro(p, x, z) {
  let d = false;
  for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
    const [x1, z1] = p[i], [x2, z2] = p[j];
    if ((z1 > z) !== (z2 > z) && x < (x2 - x1) * (z - z1) / (z2 - z1) + x1) d = !d;
  }
  return d;
}

const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));

/** la altura y el color de las casas (antes de montar el mapa) */
export function tuneLadosHonda(map) {
  if (!Array.isArray(map?.buildings)) return;
  let hechas = 0;
  for (const [x, z, cambio] of CASAS) {
    const b = map.buildings.find(q => Array.isArray(q.p) && !q.skip && !q.ownFront && !q.ownRoof && !q.edificioReal && dentro(q.p, x, z));
    if (!b) continue;
    if (cambio.f) b.f = rgb(cambio.f);
    if (cambio.h) b.h = cambio.h;
    hechas++;
  }
  map.ladosHonda = { casas: hechas, muros: MUROS.length };
}

/** piedra volcánica: manchas oscuras con junta clara */
function texturaPiedra() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#8d877c';
  g.fillRect(0, 0, 128, 128);
  let s = 7;
  const azar = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 70; i++) {
    const x = azar() * 128, y = azar() * 128, rx = 7 + azar() * 9, ry = 5 + azar() * 7;
    const v = 40 + Math.floor(azar() * 38);
    g.fillStyle = `rgb(${v + 8},${v + 4},${v})`;
    for (const dx of [-128, 0, 128]) for (const dy of [-128, 0, 128]) {
      g.beginPath();
      g.ellipse(x + dx, y + dy, rx, ry, azar() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** una caja a lo largo del muro: del metro s0 al s1, de la altura y0 a la y1 */
function caja(m, s0, s1, y0, y1, grueso, porMetro) {
  const [x1, z1, x2, z2] = m;
  const L = Math.hypot(x2 - x1, z2 - z1), ux = (x2 - x1) / L, uz = (z2 - z1) / L;
  const largo = s1 - s0;
  const g = new THREE.BoxGeometry(largo, y1 - y0, grueso);
  if (porMetro) {
    // la piedra se repite por metros, no estirada a lo largo del muro
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * largo * porMetro, uv.getY(i) * (y1 - y0) * porMetro);
  }
  g.rotateY(-Math.atan2(uz, ux));
  const c = (s0 + s1) / 2;
  g.translate(x1 + ux * c, (y0 + y1) / 2, z1 + uz * c);
  return g;
}

/** los muros de los jardines */
export function buildMurosHonda(scene, colliders, map) {
  const grupo = new THREE.Group();
  grupo.name = 'murosHonda';
  const partes = { blanco: [], piedra: [], gris: [], puerta: PUERTAS.map(() => []) };
  let metros = 0;
  // (Version 189) las calles que ajusteCalles.js ensancha para los coches aparcados (r.ensanchada): el muro se echa
  // hacia la casa lo que haga falta para seguir al borde de la acera
  const anchas = (map?.roads || []).filter(r => r.ensanchada && Array.isArray(r.p) && r.p.length > 1);
  let movidos = 0;
  for (const m0 of MUROS) {
    let m = m0;
    {
      const [ax, az, bx, bz] = m0, L0 = Math.hypot(bx - ax, bz - az) || 1, ux = (bx - ax) / L0, uz = (bz - az) / L0;
      const x = (ax + bx) / 2, z = (az + bz) / 2;
      let falta = 0, hacia = null;
      for (const r of anchas) {
        for (let i = 1; i < r.p.length; i++) {
          const [px, pz] = r.p[i - 1], [qx, qz] = r.p[i], ex = qx - px, ez = qz - pz, E = Math.hypot(ex, ez);
          if (E < 0.5 || Math.abs((ex * ux + ez * uz) / E) < 0.8) continue;
          const s = Math.max(0, Math.min(1, ((x - px) * ex + (z - pz) * ez) / (E * E)));
          const cx = px + ex * s, cz = pz + ez * s, d = Math.hypot(x - cx, z - cz), le = r.w / 2 + 2.35 - d;
          if (d > 0.5 && d < 12 && le > falta) { falta = le; hacia = [(x - cx) / d, (z - cz) / d]; }
        }
      }
      if (falta > 0.1 && hacia) {
        const f = Math.min(2.5, falta);
        m = [ax + hacia[0] * f, az + hacia[1] * f, bx + hacia[0] * f, bz + hacia[1] * f, ...m0.slice(4)];
        movidos++;
      }
    }
    const [x1, z1, x2, z2, tipo, alto, puerta, color] = m;
    const L = Math.hypot(x2 - x1, z2 - z1);
    if (!(L > 1)) continue;
    metros += L;
    // el muro se parte en la puerta (1,1 m)
    const tramos = puerta == null ? [[0, L]] : [[0, puerta - 0.55], [puerta + 0.55, L]];
    for (const [s0, s1] of tramos) {
      if (s1 - s0 < 0.2) continue;
      if (tipo === 'B') partes.blanco.push(caja(m, s0, s1, 0, alto, GRUESO));
      else {
        (tipo === 'P' ? partes.piedra : partes.gris).push(caja(m, s0, s1, 0, alto - 0.08, GRUESO, tipo === 'P' ? 0.6 : 0));
        partes.blanco.push(caja(m, s0, s1, alto - 0.08, alto, GRUESO + 0.08));
      }
    }
    if (puerta != null) {
      partes.puerta[color % PUERTAS.length].push(caja(m, puerta - 0.55, puerta + 0.55, 0.05, Math.min(alto, 1.9) - 0.06, 0.07));
      // las dos pilastras de la puerta, un poco más altas
      for (const s of [puerta - 0.68, puerta + 0.68]) partes.blanco.push(caja(m, s - 0.14, s + 0.14, 0, alto + 0.18, GRUESO + 0.1));
    }
    colliders?.addSegment?.(x1, z1, x2, z2);
  }
  const poner = (lista, material) => {
    if (!lista.length) return;
    const malla = new THREE.Mesh(mergeGeometries(lista), material);
    malla.castShadow = malla.receiveShadow = true;
    grupo.add(malla);
    for (const g of lista) g.dispose();
  };
  poner(partes.blanco, new THREE.MeshStandardMaterial({ color: BLANCO, roughness: 0.92 }));
  poner(partes.piedra, new THREE.MeshStandardMaterial({ map: texturaPiedra(), roughness: 1 }));
  poner(partes.gris, new THREE.MeshStandardMaterial({ color: '#6f7174', roughness: 0.95 }));
  partes.puerta.forEach((lista, i) => poner(lista, new THREE.MeshStandardMaterial({ color: PUERTAS[i], roughness: 0.8 })));
  grupo.userData.cuenta = { movidos, muros: MUROS.length, metros: Math.round(metros), casas: map?.ladosHonda?.casas || 0 };
  scene.add(grupo);
  return grupo;
}
