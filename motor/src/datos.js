'use strict';
/* Contenido del juego: elementos, armas, mascotas, enemigos, etapas, tiendas, arenas, logros e historia. */
const EL={veneno:{n:'Veneno',c:['#8fe04a','#4f9a2a'],s:'psn',area:'nube',m:['Nube tóxica','Escupo venenoso','Salto venenoso']},
 electricidad:{n:'Electricidad',c:['#ffe95a','#e0a01f'],s:'stn',area:'rayos',m:['Tormenta','Chispazo','Salto eléctrico']},
 hielo:{n:'Hielo',c:['#bfeeff','#5aa8e0'],s:'frz',area:'puas',m:['Camanchaca helada','Témpano','Salto de escarcha']},
 fuego:{n:'Fuego',c:['#ffb84a','#e8501f'],s:'brn',area:'puas',m:['Fogata','Bola de fuego','Salto en llamas']},
 flechas:{n:'Sin elemento',c:['#fff3d2','#a97b4a'],s:'',area:'lluvia',m:['Lluvia de flechas','Abanico de flechas','Salto polvoriento']},
 batalla:{n:'Batalla',c:['#e8c08a','#8a5231'],s:'',area:'lluvia',m:['Lluvia de garrotes','Hacha voladora','Salto poderoso']},
 viento:{n:'Viento',c:['#e8fbff','#8ac0c8'],s:'',area:'nube',m:['Terral','Ráfaga','Salto de viento']},
 arena:{n:'Arena',c:['#ffd98a','#c08a3a'],s:'stn',area:'nube',m:['Remolino del desierto','Arenazo','Salto de duna']},
 oscuridad:{n:'Oscuridad',c:['#d8a0ff','#6a3a9a'],s:'',area:'puas',m:['Almohadas oscuras','Sombra','Salto tenebroso']},
 lava:{n:'Lava',c:['#ff8a2a','#a82a1a'],s:'brn',area:'puas',m:['Colchón de lava','Escupo de lava','Salto volcánico']},
 rayo:{n:'Rayo cósmico',c:['#b8ff7a','#4a9a3a'],s:'stn',area:'rayos',m:['Rayo ancho','Rayo','Salto espacial']},
 mecanico:{n:'Mecánico',c:['#e0e6ee','#7a8698'],s:'',area:'puas',m:['Sierras','Serrucho volador','Salto a vapor']},
 naturaleza:{n:'Naturaleza',c:['#a8dc62','#3f8a3a'],s:'psn',area:'puas',m:['Enredaderas','Piñón','Salto de copihue']},
 colmena:{n:'Colmena',c:['#ffd24a','#8a5a1a'],s:'psn',area:'nube',m:['Enjambre','Avispazo','Salto zumbón']},
 amor:{n:'Amor',c:['#ffb0d8','#e0509a'],s:'stn',area:'nube',m:['Arcoíris','Granada de cariño','Salto con corazón']},
 cuentos:{n:'Cuentos',c:['#fff0a0','#e0a83a'],s:'stn',area:'rayos',m:['Había una vez','Página voladora','Final feliz']}};
/* id, nombre, nivel, forma, color, sombra, Fuerza, Magia, Defensa, Agilidad, extra */
const WEAPONS=Object.fromEntries([
 ['delgada','Espada Flacuchenta',1,'thin','#e6edf4','#9fb0c6',0,0,0,1],['maza','Maza de Combarbalá',1,'mace','#8593a8','#5c6980',0,0,0,0],['envainada','Espada Envainada',1,'broad','#c9a06a','#8a5a34',0,1,0,0],['hacha','Hacha Ancha',1,'axe','#e6edf4','#9fb0c6',1,0,0,0],['flaca','Espada Sin Almuerzo',1,'thin','#d8dce8','#8f98ac',-1,0,1,1],
 ['garrote','Garrote del Raptor',1,'club','#9c6a41','#6d4329',0,-1,0,0],['horqueta','Horqueta',1,'fork','#b0a592','#7f7462',1,0,0,-1],['pala','Pala con Tierra',1,'spoon','#a8b0ba','#6d7684',2,0,0,-1],['ramita','Ramita',1,'stick','#9c6a41','#6d4329',0,2,-1,0],['ramahoja','Rama con Hojas',1,'leaf','#7cc04a','#3f8a3a',0,-1,-1,1],
 ['cucharon','Cuchara de Palo',1,'spoon','#c9a06a','#8a5a34',0,-1,0,2],['cania','Caña de Pescar',1,'stick','#d9bf8a','#94754c',-1,0,0,1],['zanahoria','Zanahoria',5,'curve','#f08a24','#b3551a',1,0,1,0],['media','Media Espada',5,'broad','#cfd8e2','#8593a8',0,-1,2,0],['cuatrera','Cuchilla de Cuatrero',5,'curve','#e6edf4','#9fb0c6',-1,0,0,3],
 ['merluza','Merluza Congelada',5,'fish','#9ab0c8','#62788f',0,-1,0,1,'frz'],['centolla','Pinza de Centolla',5,'claw','#e0503a','#9a2a22',-1,0,0,2],['nalca','Hoja de Nalca',5,'leaf','#5fb648','#2f8440',-1,3,0,0],['paraguas','Paraguas Sureño',5,'umbrella','#3a4a6a','#22304a',-1,0,3,0],['llave','Llave Inglesa',5,'hammer','#a8b0ba','#6d7684',1,-1,0,0],
 ['cazuela','Tuto de Pollo',5,'club','#d9904a','#a05c28',0,2,-1,1],['madera','Espada de Madera',5,'broad','#c98f5a','#8a5a34',1,0,0,1],['tijera','Tijera de Trasquilar',5,'fork','#cfd8e2','#8593a8',0,0,3,-1],['calabaza','Pelador de Zapallo',8,'jag','#f0a62e','#b0701c',3,-2,2,0],['zigzag','Espada Zigzag',8,'jag','#ffe07a','#c09a2a',0,3,1,-1],
 ['falchion','Corvo',8,'curve','#e6edf4','#8593a8',1,0,3,0],['florete','Florete',8,'thin','#f4f8ff','#a8b8d0',1,1,0,1],['pelapapas','Pelapapas',8,'claw','#cfd8e2','#8593a8',-1,1,3,0],['mazafina','Maza Fina',8,'mace','#ffe07a','#b9781f',1,0,1,1],['mazaza','Mazaza',10,'mace','#5d6673','#3c434f',5,0,0,-2],
 ['bate','Palo de Escoba',10,'club','#c9a06a','#8a5a34',2,0,1,0],['baston','Bastón del Cuentacuentos',10,'stick','#8a5231','#5b3222',0,5,-2,0],['laser','Tubo Fluorescente',10,'saber','#ff6fb0','#ff6fb0',0,1,0,2,'stn'],['longaniza','Longaniza de Chillán',10,'completo','#d8503a','#9e2a2a',1,1,0,0],['rayo','Rayo Embotellado',10,'jag','#fff07a','#e0a01f',0,3,0,0,'stn'],
 ['tabla','Tabla con Clavos',10,'club','#b98a5a','#6d4a2c',2,-1,2,0],['gruesa','Espada Gruesa',12,'broad','#9fb0c6','#62788f',2,-1,5,0],['gladio','Espada de Estufa',15,'broad','#ffb84a','#c05a1f',1,-1,3,0,'brn'],['carnicero','Cuchillo Carnicero',15,'axe','#e6edf4','#9fb0c6',5,-2,0,2],['dorada','Espada Dorada',15,'broad','#ffd24a','#c08a1f',0,4,1,0],
 ['fideos','Tenedor de Tallarines',15,'fork','#ffe3a0','#c9a45a',0,3,3,-1],['punzante','Espada Punzante',15,'thin','#cfd8e2','#5c6980',0,1,2,2],['masticada','Espada Mascada',15,'jag','#b8c4b0','#6f7f6a',0,-1,4,2],['curva','Curva de la Desgracia',15,'curve','#ffb84a','#b3551a',3,3,-1,0],['llavemag','Llave Maestra',15,'key','#ffd24a','#b9781f',-1,3,0,3],
 ['hueso','Hueso de Pierna',15,'bone','#fff3d2','#d8bd8c',-2,0,0,5],['arpon','Arpón',15,'spear','#bfe6f7','#5c93bd',5,2,0,-3],['lanza','Lanza',15,'spear','#e6edf4','#9fb0c6',4,0,2,-2],['cuerno','Cuerno de Camahueto',15,'spear','#fff0ff','#d8a0e0',-3,6,1,0],['vela','Candelabro',15,'fork','#ffe07a','#b9781f',-1,2,0,0,'brn'],
 ['martillo','Martillo de Guerra',15,'hammer','#8593a8','#5c6980',3,0,0,-1],['doblepunta','Doble Punta',20,'fork','#e6edf4','#8593a8',3,0,3,0],['garrotazo','Garrote de Milodón',20,'club','#7b5134','#573725',5,0,5,-3],['fea','Maza Fea',20,'mace','#7f8f4a','#4f5c2c',0,-2,6,0],['mazahueso','Maza de Huesos',20,'bone','#f3e6c4','#a88f64',-2,0,3,5],
 ['mazaboa','Maza de Titanoboa',20,'mace','#7dbb4b','#35652f',0,5,-2,3,'psn'],['reyal','Maza del Rey Alan',20,'mace','#f6bf3c','#b9781f',3,2,3,0],['sai','Garras de Ninja',20,'claw','#cfd8e2','#5c6980',0,0,-2,6],['asado','Costillar de Asado',20,'club','#c9604a','#8a2f2a',4,-2,0,4],['espadahielo','Espada de Hielo',20,'jag','#d8f4ff','#5aa8e0',0,2,0,0,'frz'],
 ['maligna','Espada del Nigromante',20,'broad','#c06bff','#5a3a8a',0,2,7,0],['fluor','Barra Fluorescente',20,'saber','#9be26a','#9be26a',-4,5,5,0],['brujeria','Espada del Brujo Fome',20,'jag','#a06be0','#4d2468',2,2,0,2,'brn'],['guitarra','Guitarra del Novio',20,'guitar','#e3a24a','#a8682a',2,0,2,2],['micro','Fierro de la Micro',25,'spear','#ffe07a','#b9781f',4,0,2,2],
 ['craneo','Maza Calavera',30,'mace','#fff3d2','#d8bd8c',5,1,1,0],['dorabacan','Espadón Bacán',32,'broad','#ffe95a','#e0a01f',5,5,0,-1],['motosierra','Motosierra',35,'saw','#cfd8e2','#5c6980',4,0,5,0],['completisimo','Completo Italiano Gigante',35,'completo','#8cc84b','#5a9636',5,2,2,2],['anguila','Anguila Eléctrica',30,'fish','#5a6ae0','#2f3a90',0,4,-1,2,'stn'],
].map(a=>[a[0],{id:a[0],n:a[1],lv:a[2],look:{s:a[3],a:a[4],b:a[5]},F:a[6],M:a[7],D:a[8],A:a[9],st:a[10]}]));
/* mascotas: nombre, efecto, texto, color, sombra, rasgo */
const PETS=Object.fromEntries([
 ['loica','Loica',{find:1},'Encuentra armas ocultas','#d8403a','#7b5134','ala'],['ojon','Ojón',{M:5},'Mucha magia','#a86be0','#5d3a8a','ojo'],['pudu','Pudú Furioso',{bite:9},'Embiste a los que están por caer','#a9764a','#7b5134','cuerno'],['pterito','Pterito',{bite:6},'Muerde cabezas','#9a6bb8','#6b4590','ala'],['milo','Milodoncito',{F:3},'Más fuerza','#a9764a','#573725','oreja'],
 ['gallina','Gallina Kollonka',{F:2,D:2,A:2},'Fuerza, defensa y agilidad','#fff3d2','#d8bd8c','ala'],['ranita','Ranita de Darwin',{magnet:1},'Recoge monedas y objetos','#7dbb4b','#35652f','ojo'],['guanaco','Guanaquito',{xp:1.15},'Subes de nivel más rápido','#d9a05a','#a06c34','oreja'],['cernicalo','Cernícalo',{bite:7},'Ataca a los caídos','#b0703a','#6d4329','ala'],['bolabum','Bola Bum',{boom:1},'Explota cerca de enemigos','#4a4650','#2c2932','ojo'],
 ['topito','Cururo',{dig:1},'Cava de un solo golpe','#5b4a44','#3a2e2a','oreja'],['colocolo','Colocolo',{A:3},'Agilidad','#c9a06a','#7b5134','oreja'],['monito','Monito del Monte',{luck:1},'Mejor suerte con objetos','#a88a70','#6d5544','oreja'],['chuncho','Chuncho',{food:1},'Encuentra comida','#8a6a4a','#5b4430','ala'],['quiltro','Quiltro Pirata',{treasure:1},'Encuentra tesoros','#c98f5a','#7b4a34','oreja'],
 ['chancho','Chanchito de Greda',{heal:2},'La comida cura el doble','#7b4a3a','#4a2a22','oreja'],['carnero','Huemulito',{knock:1},'Tus golpes empujan más','#b98a5a','#7b5134','cuerno'],['zorro','Zorro Chilla',{F:1,A:2},'Fuerza y agilidad','#d88a4a','#94552a','oreja'],['pinguino','Pingüino',{swim:1},'Más rápido en el agua','#3a4a6a','#1f2a40','ala'],['chinchilla','Chinchilla',{jump:1},'Salto más alto','#b0b4c4','#6f7488','oreja'],
 ['caracol','Caracol Chilote',{D:5,A:-1},'Más defensa, menos agilidad','#c9a06a','#7b5134','concha'],['jote','Jotecito',{F:2},'Fuerza','#3a3545','#211d2a','ala'],['gliptito','Gliptodontito',{D:3},'Defensa','#a89878','#6d6048','concha'],['trauquito','Trauquito',{regen:1.2},'Regenera vida','#6fae5f','#3f6e3a','cuerno'],['alpaca','Alpaca Abrigada',{warm:1},'Evita que te congelen','#fff6e8','#d3c5b0','oreja'],
 ['vicunia','Vicuñita',{food:1,A:1},'Encuentra comida','#e0b070','#a87a40','oreja'],['paco','Dino Bebé',{xp:1.1,M:1},'Un huevo del camino. Te quiere mucho','#8fd0a0','#4a8a5a','cuerno'],
].map(a=>[a[0],{id:a[0],n:a[1],fx:a[2],d:a[3],c:[a[4],a[5]],k:a[6]}]));
/* enemigos: nombre, vida, daño, velocidad, peso (0 liviano, 1 medio, 2 pesado), comportamiento */
const FO=(n,hp,dm,sp,w,ai,o)=>({n,hp,dm,sp,w,ai,s:.84,...o});
const FOES={
 raptor:FO('Raptor de Guerra',1,1,120,0,'melee'),arquero:FO('Raptor Arquero',.8,.8,110,0,'ranged',{shot:'flecha'}),bruto:FO('Grandulón',3.4,1.7,80,2,'beefy',{s:1.2}),
 ladron:FO('Raptor Cuatrero',.9,.9,185,0,'melee',{coin:2}),compi:FO('Compi',.35,.5,160,0,'melee',{s:.5}),milodon:FO('Milodón Bravo',1.9,1.4,95,1,'melee',{s:.98}),pteri:FO('Pterito Salvaje',.45,.7,150,0,'fly',{s:.5}),
 invitado:FO('Invitado Curadito',1.1,1,115,0,'melee'),apicultor:FO('Apicultor',1.1,.9,100,0,'ranged',{shot:'abeja'}),lavita:FO('Piedra Enojona',1.1,1.1,110,1,'melee',{s:.72,st:'brn'}),fosil:FO('Fósil Pendenciero',1.2,1.1,125,0,'melee',{undead:1}),
 esgrima:FO('Esgrimista con Bigote',1.5,1.2,150,0,'melee',{blk:.45}),obrero:FO('Obrero del Ámbar',1.7,1.3,105,1,'ranged',{shot:'llave',blk:.2}),ninja:FO('Raptor Ninja',1.2,1.1,215,0,'melee',{shot:'estrella',mixed:1}),pirata:FO('Pirata Espinudo',1.4,1.2,130,0,'melee'),
 nortino:FO('Raptor del Desierto',1.4,1.2,140,0,'melee'),guardia:FO('Guardia Dorado',2,1.4,110,1,'melee',{blk:.4,s:.92}),alien:FO('Meteorito Cabezón',.05,.7,150,0,'ranged',{shot:'rayoalien',s:.6}),culebra:FO('Lancero Culebra',1.5,1.3,140,0,'melee',{st:'psn'}),
 estufa:FO('Cara de Estufa',2.2,1.8,105,1,'melee',{s:.92,st:'brn'}),esquimal:FO('Mamutcito Abrigado',1.1,1.05,120,0,'ranged',{shot:'nieve',s:.8}),cultista:FO('Bostezador',1.6,1.4,125,0,'ranged',{shot:'zzz',mixed:1}),cuadro:FO('Cuadro Viviente',.6,1.1,130,0,'melee',{s:.7}),
};
FOES.cuadro.look='pintor';
/* 36 etapas. th: escenario, mix: enemigos, n: grupos, boss, modo, sec: secretos, npc: vecinos chistosos */
const ST=(w,n,th,mix,wv,o)=>({w,n,th,mix,wv,...o});
const STAGES=[
 ST(1,'La Fiesta del Rey','fiesta',['raptor'],5,{sec:['zanahoria','horqueta','pet:topito'],npc:['alan0','completo','micro'],tut:1}),
 ST(1,'La Torre del Castillo','torre',['raptor','raptor','arquero'],6,{sec:['garrote'],npc:['radio']}),
 ST(1,'Guerra de Garrotes','guerra',['raptor','raptor','arquero','bruto'],6,{boss:'canonero',sec:['pala'],npc:['telefono']}),
 ST(1,'El Capitán Bostezo','guerra',['raptor','bruto'],2,{boss:'bostezo',npc:['siesta']}),
 ST(2,'Entrada del Bosque','tamarugal',['ladron','ladron','arquero'],6,{sec:['cuatrera','nalca','pet:chuncho'],npc:['radio','telefono','tele']}),
 ST(2,'Bosque de los Cuatreros','tamarugal',['ladron','arquero','compi','bruto'],7,{boss:'veloci',sec:['ramita','ramahoja','pet:pinguino','pet:trauquito'],npc:['cartel']}),
 ST(2,'El Molino Abandonado','molino',['compi','ladron'],0,{mode:'run',sec:[],npc:[],ob:'tronco'}),
 ST(2,'Rápidos del Loa','quebrada',['ladron','compi','arquero'],0,{mode:'raft',ob:'roca'}),
 ST(2,'El Monstruo del Río','quebrada',[],0,{boss:'mosasaurio',mode:'arena'}),
 ST(3,'Pampa de Coirón','altiplano',['milodon','milodon','compi','arquero'],7,{boss:'megaterio',sec:['tijera','centolla','llave','paraguas','merluza','pet:cernicalo','pet:carnero','pet:milo'],npc:['guanaco','micro']}),
 ST(3,'Cueva de las Pinturas','cueva',['pteri','pteri','fosil','compi'],7,{boss:'pterodactilo',sec:['pet:pterito','cania'],npc:['tele']}),
 ST(4,'Campo Florido','flores',['invitado','apicultor','apicultor'],6,{sec:['mazafina','bate'],npc:['radio','alergia']}),
 ST(4,'La Boda Interrumpida','boda',['invitado','invitado','bruto'],5,{boss:'novio',sec:['pelapapas','laser'],npc:['suegra','completo']}),
 ST(4,'Persecución en Carreta','flores',['invitado','ladron'],0,{mode:'run',ob:'barril',boss:'carnotauro',sec:['pet:colocolo']}),
 ST(4,'Cueva del Tuerto','cueva',['invitado','lavita','pteri','bruto'],6,{boss:'golemfuego',npc:['siesta']}),
 ST(4,'La Puerta de Huesos','huesos',['fosil','invitado','arquero','bruto'],7,{sec:['hueso'],npc:['cartel']}),
 ST(4,'Fortaleza del Tuerto','huesos',['fosil','esgrima','bruto'],5,{boss:'giga',sec:['pet:jote','media'],npc:['telefono']}),
 ST(5,'Mundo de Lava','lava',['lavita','lavita','fosil','bruto'],6,{boss:'volcan',boss2:'espino',sec:['mazahueso'],npc:['asado']}),
 ST(5,'La Fábrica de Ámbar','fabrica',['esgrima','obrero','obrero','bruto'],8,{boss:'golemambar',sec:['zigzag','punzante','fea','pet:loica'],npc:['jefe']}),
 ST(5,'El Muelle de los Palafitos','muelle',['obrero','pirata','ladron'],6,{sec:['tabla','arpon'],npc:['micro','pescador']}),
 ST(6,'El Barco Pirata','barco',['pirata','ninja','ninja','bruto'],7,{sec:['sai','florete'],npc:['mareado']}),
 ST(6,'Bosque de Araucarias','bosque',['nortino','nortino','fosil','bruto'],7,{sec:['falchion','pet:guanaco'],npc:['sinagua','cartel']}),
 ST(6,'La Nave Meteorito','nave',['alien','alien','alien'],6,{boss:'nodriza',sec:['pet:bolabum','rayo'],npc:['tele']}),
 ST(6,'Persecución Nocturna','bosquen',['alien','nortino'],0,{mode:'run',ob:'meteorito',sec:['pet:vicunia','longaniza','calabaza']}),
 ST(6,'El Castillo de Arena','arena',['nortino','guardia','arquero','bruto'],7,{sec:['pet:zorro','gladio'],npc:['turista']}),
 ST(6,'El Techo del Castillo','techo',['guardia','nortino','guardia','bruto'],6,{sec:['curva'],npc:['volantin']}),
 ST(7,'Humedal del Maullín','humedal',['culebra','culebra','compi','pteri'],7,{sec:['martillo','vela','dorada','pet:ranita','pet:caracol'],npc:['zancudo','radio']}),
 ST(7,'El Amonite Gigante','humedal',['culebra'],2,{boss:'amonite',sec:['gruesa']}),
 ST(7,'El Templo Inundado','templo',['culebra','fosil','culebra','bruto'],7,{wat:1,sec:['pet:gallina','masticada'],npc:['moai']}),
 ST(7,'Guarida de la Titanoboa','templo',['culebra','bruto'],4,{wat:1,boss:'titanoboa',sec:['mazaboa','fideos'],npc:['estatua']}),
 ST(8,'Luna Llena','luna',['estufa','estufa','pteri','bruto'],7,{sec:['garrotazo','llavemag','pet:ojon','carnicero'],npc:['asado']}),
 ST(8,'Campos de Hielo','nieve',['esquimal','esquimal','milodon','bruto'],7,{sec:['cazuela','pet:alpaca','pet:pudu'],npc:['helado','telefono']}),
 ST(8,'El Castillo de Hielo','hielo',['esquimal','guardia','esquimal','bruto'],7,{boss:'mamut',sec:['asado','espadahielo'],npc:['estufita']}),
 ST(9,'Asalto al Castillo Fome','fomenoche',['cultista','esgrima','cultista','bruto'],6,{boss:'pintor',sec:['cuerno'],npc:['cartel']}),
 ST(9,'El Castillo Fome por Dentro','fome',['cultista','fosil','cultista','bruto'],6,{boss:'trifosil',boss2:'plesio',sec:['fluor','cucharon'],npc:['oficina','dormidos']}),
 ST(9,'La Batalla Final','fome',['cultista'],1,{boss:'brujo',npc:[]}),
];
STAGES.forEach((s,i)=>s.i=i);
const WORLDS=['','El Castillo','Bosque y Rápidos','Pampa y Cueva','Loma Koken','Volcán e Industria','Mar y Desierto','Humedal y Templo','Nieve y Hielo','Guarida Fome'];
const SHOPS=[ // después de qué etapa se abre
 {at:1,n:'Fonda del Castillo',it:{pocion:12},w:[['flaca',60],['cucharon',90]],p:[]},
 {at:5,n:'Puesto del Bosque',it:{pocion:14,bomba:15},w:[['ramita',120],['madera',220]],p:[]},
 {at:12,n:'Kiosco de la Boda',it:{pocion:14,bomba:16},w:[['baston',420],['florete',380]],p:[['monito',750]]},
 {at:17,n:'Picada del Volcán',it:{pocion:13,bomba:16},w:[['mazaza',600]],p:[['gliptito',680]]},
 {at:26,n:'Almacén del Humedal',it:{pocion:11,bomba:19},w:[['gruesa',700]],p:[['chancho',585],['chinchilla',620]]},
 {at:31,n:'Refugio de la Nieve',it:{pocion:18,bomba:19,completo:20},w:[['carnicero',800],['hueso',700],['lanza',900]],p:[['quiltro',750],['paco',400]]},
 {at:36,n:'Fonda Modo Terrible',it:{pocion:25,bomba:25,completo:25},w:[['reyal',1200],['craneo',1500],['dorabacan',2500],['motosierra',2200],['completisimo',3000],['anguila',1800],['micro',1400]],p:[]},
];
const ITEMS={pocion:{n:'Mote con Huesillo',d:'Recupera toda la vida',max:5},bomba:{n:'Bomba',d:'Daña y abre zonas ocultas',max:9},completo:{n:'Completo Gigante',d:'Te agranda y te da fuerza',max:9},arco:{n:'Arco',d:'Flechas sin fin. Mejora con Agilidad',max:1}};
/* personajes extra: quién es, elemento, arma, cómo se gana (a: arena, f: terminar con, e: etapa, t: etapa en Modo Terrible, o: oro) */
const EXTRAS=[
 ['raptor','Raptor Arrepentido','batalla','garrote',{a:0}],['ladron','Cuatrero','batalla','cuatrera',{a:1}],['invitado','Invitado Patudo','flechas','laser',{a:2}],['arquero','Raptor del Campo','flechas','horqueta',{a:3}],['esquimal','Mamutcito','hielo','arpon',{a:4}],['alien','Cabezón Espacial','rayo','rayo',{e:22}],
 ['guardia','Guardia Dorado','flechas','lanza',{f:'chile'}],['nortino','Raptor del Desierto','arena','falchion',{f:'guardia'}],['fosil','Fósil','oscuridad','mazahueso',{f:'arackar'}],['milodon','Milodón','viento','garrotazo',{f:'fosil'}],['obrero','Obrero','mecanico','llave',{f:'ataca'}],['esgrima','Esgrimista','mecanico','florete',{f:'obrero'}],
 ['lavita','Piedra Enojona','lava','rayo',{f:'stego'}],['ninja','Raptor Ninja','flechas','sai',{f:'lavita'}],['estufa','Cara de Estufa','flechas','gladio',{f:'gonko'}],['apicultor','Apicultor','colmena','bate',{f:'raptor'}],['culebra','Culebra','naturaleza','mazaboa',{f:'ladron'}],['pirata','Pirata','batalla','curva',{f:'arquero'}],
 ['bruto','Grandulón','naturaleza','doblepunta',{f:'esquimal'}],['gonko2','Gonkoken sin Casco','flechas','flaca',{t:8}],['alan','Rey Alan','cuentos','reyal',{t:10}],['plesio','Nigromante','oscuridad','maligna',{t:18}],['cultista','Bostezador','oscuridad','fluor',{t:32}],['novio','Novio Plantado','amor','guitarra',{f:'invitado'}],
 ['compi','Compi con Sueños','amor','ramita',{f:'compi0'}],['pintor','Pintor','cuentos','cucharon',{f:'plesio'}],
];
EXTRAS.find(e=>e[0]=='compi')[4]={o:1200};
LOOKS.gonko2={...HEROES[4].look,hat:'boina',cloth:['#8d97a6','#5b6473']};
const ROSTER=[...HEROES,...EXTRAS.map(([id,n,el,w,un])=>({id:'x_'+id,n,el,w,ex:un,look:{...LOOKS[id],scale:id=='compi'?.75:1},d:'Personaje para desbloquear.'}))];
const HERO=Object.fromEntries(ROSTER.map(h=>[h.id,h]));
const ARENAS=[
 {n:'Arena del Rey',at:4,th:'fiesta',w:[['raptor',4],['raptor',6],['arquero',4,'raptor',4],['bruto',2,'raptor',4]],r:'raptor',lv:4},
 {n:'Arena de Cuatreros',at:6,th:'bosque',w:[['ladron',5],['arquero',4,'ladron',4],['ladron',9],['bruto',3]],r:'ladron',lv:8},
 {n:'Arena del Volcán',at:18,th:'lava',w:[['lavita',6],['fosil',6],['lavita',6,'bruto',2],['fosil',5,'bruto',3]],r:'invitado',lv:18},
 {n:'Arena de Campesinos',at:20,th:'pampa',w:[['arquero',7],['milodon',5],['compi',14],['milodon',4,'bruto',3]],r:'arquero',lv:20},
 {n:'Arena de Hielo',at:32,th:'nieve',w:[['esquimal',6],['estufa',5],['esquimal',6,'bruto',2],['estufa',5,'bruto',4]],r:'esquimal',lv:30},
];
/* dificultad. hp: vida enemiga, dm: daño que recibes, cd: pausa entre ataques, at: atacantes a la vez, mn: mañas de 0 a 1 (reacción, esquivas, patotas), ag y agj: golpes que aguantan un malo común y un jefe, oro y xp: premio */
const DIFS=[
 {n:'Fácil',c:'v',hp:.7,dm:.5,cd:1.45,at:-1,mn:0,ag:0,agj:0,oro:1,xp:1,f:'Para jugar con una empanada en la mano',l:['Enemigos con menos vida','Los golpes duelen la mitad','Atacan de a poquitos']},
 {n:'Normal',c:'a',hp:1,dm:1.2,cd:.85,at:0,mn:.3,ag:4.4,agj:45,oro:1,xp:1,f:'Como lo cuenta el Libro',l:['La aventura original','Ni muy muy, ni tan tan']},
 {n:'Difícil',c:'m',hp:1.7,dm:4,cd:.4,at:3,mn:1,ag:10,agj:80,oro:1.5,xp:1.3,f:'Con harto ají y sin agua',l:['Aguantan muchos más golpes','Atacan en patota y sin descanso','50 % más oro y más experiencia']},
 {n:'Terrible',c:'r',hp:10,dm:4,cd:.6,at:2,mn:1,ag:12,agj:120,oro:1.5,xp:1,f:'El Brujo se enojó en serio',l:['10 veces más vida enemiga','Golpes 4 veces más fuertes','Tiene su propio avance']},
];
const ACH={
 mascotas:['Amigo de los Animales','Junta todas las mascotas'],pacifico:['Objetor de Conciencia','Llega hasta el Capitán Bostezo sin atacar en su etapa'],molino:['Esquiva Nivel Dios','Pasa El Molino Abandonado sin chocar'],traidor:['Autogol','Vence a un jefe con daño de sus propios secuaces o proyectiles'],
 historia:['Colorín Colorado','Termina la historia'],tesoros:['Huaquero Oficial','Desentierra 10 objetos'],combo:['Pinball Jurásico','Haz un combo de 50 golpes'],medico:['¡Una Ambulancia!','Revive a un compañero'],arenas:['Rey del Coliseo','Gana las 5 arenas'],capitulos:['Lector Empedernido','Recupera los 4 capítulos del Libro'],
 sinmagia:['A Puro Ñeque','Vence a un jefe sin usar magia'],atras:['Aguante Máximo','Aguanta 2:30 en ¡Atrás, Raptor!'],nivel99:['Dino Supremo','Llega a nivel 99'],dificil:['Cuero de Dinosaurio','Supera las 36 etapas en Difícil o Terrible'],terrible:['Terrible de Bueno','Termina el Modo Terrible'],loco:['Loco de Remate','Gana un Cuento Loco'],
 cuentos:['Oreja Abierta','Termina los tres cuentos de Fernando']
};
/* tips: chistes durante la carga y en los letreros */
const TIPS=['Rueda justo cuando te pegan para ralentizar el tiempo.','Golpe y Fuerte te sube con el enemigo. ¡Síguele pegando en el aire!','Si cubres justo a tiempo, aturdes a todos.','Cada golpe le devuelve un poco de color al mundo.','Una jaula abierta es un vecino que te hace barra.','El T-Rex no aplaude. No es que no le guste: no alcanza.','¿Por qué el Brujo Fome nunca paga la cuenta? No le llega la mano al bolsillo.','Si el Brujo Fome te da la mano, siéntete especial. Le costó.','Cuidado: micro atrasada desde el Cretácico.','El Brujo Fome no usa polera sin mangas. Usa mangas sin brazos.','Se arrienda cueva. Vista al meteorito.','El Brujo Fome quiso hacer flexiones. Sigue ahí.','Mantén el escudo arriba: los golpes duelen y los chistes también.','El hielo congela solo si estás en el suelo. ¡Salta!','El veneno sigue haciendo daño mientras tú te luces.','Los Grandulones agarran aunque tengas escudo. Mejor lejitos.','Un completo gigante soluciona casi todo. Un volcán, por ejemplo.','Dicen que el Brujo Fome se rasca la espalda con fe.','¿Un selfie con el Brujo Fome? Solo sale su nariz.'];
const STORY={
 intro:[['fiesta','alan','¡Que siga la fiesta! ¡Fernando, cuéntanos otro cuento!'],['fiesta','fernando','Había una vez un dino que no le tenía miedo a nada… salvo a los lunes.'],['fiesta','brujo','¡BASTA! ¡Yo también sé contar cuentos! Había una vez… y fin.'],['fiesta','marite','Oiga, qué cuento más fome.'],['fiesta','brujo','¿FOME? ¡Los convertiré a todos en piedra de aburrimiento!'],['fiesta','brujo','¡Y me llevo al cuentacuentos y el Libro de los Cuentos! …¿Alguien me lo pasa? No alcanzo.'],['fiesta','alan','¡Sin cuentos el reino pierde el color, la vida y la magia! ¡Dinos, tráiganlos de vuelta!']],
 4:[['guerra','gonko','¡Prrr! ¿Cuánto rato fui piedra? Me duele hasta el pico.'],['guerra','gonko','Yo voy con ustedes. Ese brujo me debe una siesta decente.'],['guerra','alan','¡Recuperaron el Capítulo de la Risa! Miren, volvió el color al castillo.']],
 9:[['quebrada','marite','¡Buen trabajo, mis niños! Les guardé sopaipillas. Bueno, quedaban. Quedaba una. Ya no queda.']],
 11:[['cueva','brujo','¿Vencieron a mi pterodáctilo? ¡Los aplaudiría de rabia! …Si pudiera.']],
 17:[['huesos','giga','Perdí… ¡Es que no veía por este lado!'],['huesos','alan','¡El Capítulo de la Valentía! ¡Ya van dos!']],
 19:[['fabrica','brujo','¡Mi fábrica de ámbar! ¡Me agarraría la cabeza! ¡PERO NO ALCANZO!']],
 26:[['techo','fernando','(una carta) Estoy bien. El Brujo me obliga a escuchar sus cuentos. Por favor, apúrense.']],
 30:[['templo','alan','¡El Capítulo del Cariño! Falta uno solo, mis valientes.'],['templo','brujo','¡Los abrazaría para estrujarlos! ¡Ay, estos bracitos!']],
 33:[['hielo','mamut','Me derrotaron… qué momento más helado.'],['hielo','alan','¡El Capítulo de la Magia! ¡Ahora, al Castillo Fome!']],
 35:[['fome','brujo','Así que llegaron. Prepárense para mi cuento más largo: "Había una vez… un silencio".']],
 fin:[['fome','brujo','No es justo… yo solo quería que alguien escuchara mis cuentos.'],['fome','fernando','¿Y si te enseño? Un buen cuento parte por reírse de uno mismo.'],['fome','brujo','¿De mí? Bueno… Había una vez un T-Rex que quiso abrazar a un amigo…'],['fome','brujo','…y como no alcanzaba, el amigo se acercó.'],['fiesta','marite','¡Ay, qué lindo! ¡Sopaipillas para todos!'],['fiesta','alan','¡El reino recuperó su color! ¡Beso de premio para los héroes!'],['fiesta','compi','¿Me llamaban? ¡Muac!'],['fiesta','fernando','Y colorín colorado… este cuento no se ha acabado. ¡Empieza el Modo Terrible!']],
};
const CHAPTERS={4:'Capítulo de la Risa',17:'Capítulo de la Valentía',30:'Capítulo del Cariño',33:'Capítulo de la Magia'};
const KEYIT={14:'Brújula',18:'Timón',19:'Catalejo',27:'Cuerno'};
/* vecinos chistosos */
const NPCS={
 radio:{look:{...SK.teal,head:'duck',cloth:['#c9402f','#8f2627'],wear:'poncho',tail:'smooth',eye:'happy'},prop:'radio',dance:1,say:['♪ ¡Tiquitiquití! ♪','¡Le cambié las piedras!','♪ Radio Cretácica ♪'],hit:'¡No me corte la cumbia!'},
 telefono:{look:{...SK.morado,head:'pachy',cloth:['#39465f','#232c42'],wear:'suit',tail:'smooth',eye:'wide'},prop:'fono',flip:1,say:['¿Aló? ¡Se corta, po!','Llámame tú, no tengo saldo','Pesa 40 kilos, ¡portátil!'],hit:'¡Oye, estoy hablando!'},
 tele:{look:{...SK.naranja,head:'tri',wear:'shirt',stripe:'#d8483a',tail:'smooth',eye:'sleep',weap:{s:'completo'},ws:.42},prop:'tele',say:['Había una vez… y fin.','¡Qué fome!','¿Y la teleserie, po?'],hit:'¡Cuidado con mi completo!',tv:1},
 completo:{look:{...SK.verde,head:'anky',wear:'shirt',shirt:['#f6bf3c','#b9781f'],tail:'club',eye:'happy',weap:{s:'completo'},ws:.5},say:['Con harta palta, por favor','La mayo es una verdura','¿Kétchup? ¡Hereje!'],hit:'¡La palta está cara!'},
 micro:{look:{...SK.gris,head:'duck',wear:'suit',cloth:['#6d4329','#43281a'],tail:'smooth',eye:'sleep'},prop:'paradero',say:['¿Pasó la micro?','Llevo 65 millones de años','Dijo "en dos minutos"'],hit:'¡Pierdo el puesto en la fila!'},
 alan0:{look:LOOKS.alan,say:['¡Protejan la torta!','¡Vayan, mis valientes!','¿Quién invitó a los raptores?'],hit:'¡Oiga, soy el rey!'},
 siesta:{look:{...SK.arena,head:'sauro',cloth:['#3b74d8','#26489c'],hat:'chullo',wear:'poncho',tail:'smooth',eye:'sleep'},say:['Zzz… cinco minutitos más','Zzz… no, mamá, es feriado'],hit:'¡¿Llegó el lunes?!'},
 cartel:{prop:'cartel',say:[]},
 guanaco:{look:{...SK.cafe,head:'sauro',neck:30,cloth:['#38a08a','#22695c'],wear:'poncho',tail:'short',eye:'wide'},say:['No me mires así, que escupo','Aquí corre viento, ¿ah?'],hit:'¡Ptuuu!'},
 alergia:{look:{...SK.rosa,head:'sauro',wear:'vest',cloth:['#8cc84b','#5a9636'],tail:'smooth',eye:'sleep'},say:['¡A… a… achú!','Amo la primavera. Ella no'],hit:'¡ACHÚ!'},
 suegra:{look:{...SK.morado,head:'duck',cloth:['#c25d88','#93406a'],wear:'robe',hat:'velo',tail:'smooth',eye:'angry'},say:['Yo siempre dije que no','¿Y ese es el novio?'],hit:'¡Mi peinado!'},
 asado:{look:{...SK.rojo,head:'rex',cloth:['#d8403a','#962430'],wear:'apron',hat:'chupalla',tail:'spike',eye:'happy',arm:.5,weap:{s:'fork'},ws:.6},say:['¿Me pasas la sal? No alcanzo','El asado se da vuelta UNA vez'],hit:'¡Se me quema la longaniza!'},
 jefe:{look:{...SK.gris,head:'anky',cloth:['#4a4650','#2c2932'],hat:'hard',wear:'suit',tail:'club'},say:['¡Menos cháchara, más ámbar!','El café no está pagado'],hit:'¡Eso va a tu hoja de vida!'},
 pescador:{look:{...SK.azul,head:'spino',cloth:['#f6bf3c','#b9781f'],wear:'vest',hat:'chullo',tail:'smooth',weap:{s:'fish',a:'#9ab0c8',b:'#62788f'},ws:.6},say:['¡Fresca la merluza!','La que se escapó era ASÍ de grande'],hit:'¡Se me fue el pique!'},
 mareado:{look:{...SK.verde,head:'raptor',wear:'shirt',stripe:'#3b74d8',tail:'smooth',eye:'sleep'},say:['No me hables de almuerzo…','¿Quién mueve el piso?'],hit:'¡Bluargh!'},
 sinagua:{look:{...SK.arena,head:'sauro',neck:20,wear:'shirt',tail:'smooth',eye:'wide',hat:'chupalla',cloth:['#38c7b6','#1d7f78']},say:['Aquí llovió una vez. Fue martes','¿Tienes agüita?'],hit:'¡Mi última gota!'},
 turista:{look:{...SK.rosa,head:'pachy',wear:'shirt',stripe:'#38c7b6',tail:'smooth',eye:'happy',hat:'chupalla',cloth:['#f0a62e','#b9781f']},say:['¿Este es el camino a la playa?','¡Dibújame otra vez, salí con los ojos cerrados!'],hit:'¡Mis vacaciones!'},
 volantin:{look:{...SK.naranja,head:'duck',cloth:['#3b74d8','#26489c'],wear:'poncho',tail:'smooth',eye:'happy'},prop:'volantin',say:['¡Dale hilo, dale hilo!','¡Se fue cortado!'],hit:'¡Mi volantín!'},
 zancudo:{look:{...SK.oliva,head:'raptor',wear:'vest',cloth:['#5a7a3a','#3c5226'],tail:'smooth',eye:'wide'},say:['¡Plaf! ¡Plaf! Me comen vivo','Traje repelente de brontosaurio'],hit:'¡Eso no era un zancudo!'},
 moai:{prop:'moai',say:['…','……','Bonito día.'],hit:'Eso me dolió en 1300.'},
 estatua:{look:{...SK.gris,sk:'#a9b3ae',sd:'#74807f',head:'raptor',wear:'vest',cloth:['#8f9a95','#66716e'],tail:'smooth',eye:'wide'},say:['La miré a los ojos. Error','Soy un adorno, sigue nomás'],hit:'¡Me saltaste la pintura!'},
 helado:{look:{...SK.hielo,head:'sauro',cloth:['#c9402f','#8f2627'],hat:'chullo',wear:'apron',tail:'smooth',eye:'happy'},say:['¡Heladooos! ¿Nadie?','Negocio redondo, me dijeron'],hit:'¡Se cayó el barquillo!'},
 estufita:{look:{...SK.cafe,head:'duck',cloth:['#c9402f','#8f2627'],hat:'chullo',wear:'poncho',tail:'smooth',eye:'wide'},prop:'estufa',say:['Cierra la puerta, ¡chiflón!','Pellet no hay hasta agosto'],hit:'¡Que se escapa el calorcito!'},
 oficina:{look:{...SK.gris,head:'duck',cloth:['#6a6773','#4a4753'],wear:'suit',tail:'smooth',eye:'sleep'},prop:'fono',say:['Falta el formulario 27-B','Vuelva mañana. O nunca'],hit:'¡Eso requiere timbre!'},
 dormidos:{look:{...SK.gris,head:'tri',cloth:['#6a6773','#4a4753'],wear:'robe',tail:'smooth',eye:'sleep'},say:['Zzz… y entonces… fin… zzz','Llevo tres cuentos despierto'],hit:'¡Gracias, estaba soñando fome!'},
};
const SIGNS=['Se arrienda cueva. Vista al meteorito','Prohibido aplaudir (decreto del Brujo)','Micro próxima: 65 millones de años','Cuidado: cuatreros. Lleve poca plata','Aquí no pasa nada. Atte., el Brujo','Se busca: abrazo. Preguntar por Brujo','Baño: detrás de ese árbol'];
