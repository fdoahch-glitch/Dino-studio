'use strict';
/* Aspecto de todos los personajes. */
const skin=(sk,sd,st,cr='#ffe9bf',cd='#dcb981',st2)=>({sk,sd,st,cr,cd,st2});
const SK={
 verde:skin('#7dbb4b','#4e8a3a','#35652f'),azul:skin('#8fa6bd','#64809b','#a1552f'),arena:skin('#d8b27a','#a87f4e','#7c5636'),naranja:skin('#e39a2d','#b56a1f','#8f2b33','#ffe2a0','#d6a45a','#5d1922'),
 lila:skin('#9db2e6','#6d83c4','#2f5f8c'),rojo:skin('#e8703a','#b54430','#93302f'),morado:skin('#9a6bb8','#6b4590','#543474'),gris:skin('#98a19c','#6a746f','#4b5450'),cafe:skin('#a9764a','#7b5134','#573725','#e8caa0','#bf9767'),
 teal:skin('#4fa39a','#2f7278','#255c66'),hueso:skin('#f3e6c4','#cbb58a','#a88f64','#f3e6c4','#cbb58a'),lava:skin('#4a3a40','#2f242b','#241a20','#ff8a2a','#d8431f'),ambar:skin('#f2a72e','#c06f16','#8a4a10','#ffd97a','#e39a2d'),hielo:skin('#bfe6f7','#83bbdc','#5c93bd','#f2fbff','#c4e2f0'),
 oliva:skin('#8c9a4a','#646f33','#474f24'),rosa:skin('#f08fb4','#c25d88','#93406a'),noche:skin('#4b4f86','#33355f','#242645','#b9bdf0','#8b8fc6'),trex:skin('#6fae3f','#467c2f','#2f5a28','#f3e6a8','#c9b56c'),piel:skin('#f3c79b','#d59a6b','#b97c50'),
};
const HEROES=[
 {id:'chile',n:'Chilesaurus',el:'veneno',look:{...SK.verde,head:'chile',cloth:['#58a83a','#33702a'],hat:'helm',wear:'plate',shield:['#58a83a','#33702a'],emblem:'hoja',tail:'smooth'},w:'delgada',d:'El raro de la familia: cabeza de herbívoro y pinta de carnívoro.'},
 {id:'arackar',n:'Arackar',el:'electricidad',look:{...SK.azul,head:'sauro',neck:16,spots:1,cloth:['#d8403a','#962430'],hat:'helm',wear:'plate',shield:['#d8403a','#962430'],emblem:'rayo',tail:'smooth'},w:'maza',d:'Titanosaurio de Atacama. Cuello largo, mecha corta.'},
 {id:'ataca',n:'Atacamatitán',el:'hielo',look:{...SK.arena,head:'sauro',neck:22,cloth:['#3b74d8','#26489c'],hat:'helm',wear:'plate',shield:['#3b74d8','#26489c'],emblem:'hielo',tail:'smooth'},w:'envainada',d:'Viene del desierto más seco del mundo y pelea con hielo. Nadie le pregunta.'},
 {id:'stego',n:'Stegouros',el:'fuego',look:{...SK.naranja,head:'anky',cloth:['#f08a24','#b3551a'],hat:'helm',wear:'plate',shield:['#f08a24','#b3551a'],emblem:'fuego',tail:'club'},w:'hacha',d:'Su cola parece un garrote. Porque es un garrote.'},
 {id:'gonko',n:'Gonkoken',el:'flechas',look:{...SK.lila,head:'duck',cloth:['#8d97a6','#5b6473'],hat:'helm',wear:'plate',shield:['#8d97a6','#5b6473'],emblem:'huella',tail:'spike'},w:'flaca',d:'Pico de pato, puntería de campeón. Se suma al vencer al Capitán Bostezo.',un:'Vence al Capitán Bostezo'},
];
for(const h of HEROES)Object.assign(h.look,{eye:'kid',nino:1});
const w=(s,a,b)=>({s,a,b});
const LOOKS={
 raptor:{...SK.oliva,head:'raptor',cloth:['#8a5231','#5b3222'],hat:'olla',wear:'vest',weap:w('club','#9c6a41','#6d4329'),tail:'smooth'},
 arquero:{...SK.cafe,head:'raptor',cloth:['#5d7a3a','#3c5226'],hat:'bandana',wear:'vest',weap:w('bow','#9c6a41','#6d4329'),tail:'smooth'},
 bruto:{...SK.gris,head:'anky',cloth:['#8a5231','#5b3222'],hat:'casco',wear:'vest',weap:null,tail:'club',fat:1.25},
 ladron:{...SK.teal,head:'raptor',cloth:['#3a3545','#211d2a'],hat:'bandana',wear:'vest',weap:w('thin'),ws:.6,tail:'smooth',bag:1},
 compi:{...SK.verde,head:'raptor',wear:'none',tail:'smooth',eye:'wide',hs:1.15,weap:w('stick','#9c6a41','#6d4329'),ws:.7},
 milodon:{...SK.cafe,head:'sloth',wear:'none',skirt:1,cloth:['#c9402f','#8f2627'],tail:'short',fat:1.2,weap:w('claw','#fff3d2','#d8bd8c'),ws:.7,paint:'#c9402f'},
 pteri:{...SK.morado,head:'ptero',wear:'none',tail:'short',wings:['#c08fd6','#6b4590'],eye:'wide',flap:16},
 invitado:{...SK.rosa,head:'pachy',cloth:['#3a3545','#211d2a'],wear:'suit',weap:w('saber','#ff6fb0','#ff6fb0'),ws:.8,tail:'smooth',dome:'#ffd9b0'},
 apicultor:{...SK.arena,head:'duck',cloth:['#fff6e0','#d3c5a4'],wear:'shirt',hat:'abeja',weap:w('club','#9c6a41','#6d4329'),tail:'smooth'},
 lavita:{...SK.lava,head:'golem',wear:'rock',glow:'#ff8a2a',eye:'glow',tail:'none',weap:w('claw','#ff8a2a','#d8431f'),ws:.7},
 fosil:{...SK.hueso,head:'raptor',wear:'bones',eye:'socket',glow:'#7ef0ff',cloth:['#6b6f86','#44475c'],weap:w('bone','#fff3d2','#d8bd8c'),tail:'spike'},
 esgrima:{...SK.gris,head:'raptor',cloth:['#33507a','#223654'],hat:'casco',metal:['#cfd8e2','#8593a8'],wear:'vest',weap:w('thin'),tail:'smooth',mustache:'#4b3324'},
 obrero:{...SK.naranja,head:'anky',cloth:['#4a6a9a','#2f4668'],hat:'hard',wear:'vest',weap:w('hammer','#8593a8','#5c6980'),tail:'club'},
 ninja:{...SK.teal,head:'raptor',cloth:['#2b2733','#17141d'],hat:'ninja',wear:'shirt',shirt:['#2b2733','#17141d'],weap:w('claw','#cfd8e2','#8593a8'),ws:.7,tail:'smooth'},
 pirata:{...SK.oliva,head:'spino',cloth:['#c9402f','#8f2627'],hat:'pirata',wear:'shirt',stripe:'#c9402f',weap:w('curve'),tail:'smooth'},
 nortino:{...SK.arena,head:'raptor',cloth:['#f2ead2','#c9b98c'],hat:'turban',wear:'poncho',stripe:'#38c7b6',weap:w('curve','#ffe07a','#c08a2a'),tail:'smooth'},
 guardia:{...SK.arena,head:'tri',cloth:['#7a3b9a','#4d2468'],metal:['#f6bf3c','#b9781f'],wear:'plate',weap:w('spear','#ffe07a','#c08a2a'),tail:'smooth',shield:['#7a3b9a','#4d2468']},
 alien:{...SK.noche,head:'golem',wear:'rock',glow:'#9be26a',eye:'glow',tail:'none',weap:w('saber','#9be26a','#9be26a'),ws:.6,moss:'#9be26a'},
 culebra:{...SK.verde,head:'snake',cloth:['#c9a03a','#8a6a1f'],wear:'vest',weap:w('spear','#cfd8e2','#8593a8'),tail:'smooth'},
 estufa:{...SK.gris,head:'golem',cloth:['#4a4650','#2c2932'],hat:'estufa',wear:'shirt',shirt:['#6b4a3a','#43302a'],weap:w('broad'),tail:'none'},
 esquimal:{...SK.cafe,head:'mammoth',cloth:['#c9402f','#8f2627'],wear:'poncho',weap:w('spear','#bfe6f7','#83bbdc'),tail:'short',hs:.85},
 cultista:{...SK.noche,head:'raptor',cloth:['#5a3a8a','#38235c'],hat:'hood',wear:'robe',weap:w('saber','#c06bff','#c06bff'),ws:.8,tail:'smooth',eye:'sleep'},
 // jefes humanoides
 canonero:{...SK.gris,head:'tri',cloth:['#c9402f','#8f2627'],wear:'vest',tail:'smooth',weap:w('stick','#9c6a41','#6d4329')},
 bostezo:{...SK.cafe,head:'anky',cloth:['#c9402f','#8f2627'],hat:'casco',metal:['#6d7684','#474f5c'],wear:'plate',shield:['#6d7684','#474f5c'],weap:w('mace','#6d7684','#474f5c'),tail:'club',fat:1.2,eye:'sleep',mustache:'#e8a23a'},
 veloci:{...SK.teal,head:'raptor',cloth:['#f6bf3c','#b9781f'],hat:'chupalla',wear:'poncho',weap:w('curve'),tail:'smooth',bag:1},
 megaterio:{...SK.cafe,head:'sloth',cloth:['#c9402f','#8f2627'],wear:'poncho',weap:w('stick','#8a5231','#5b3222'),tail:'short',fat:1.25,paint:'#fff3d2'},
 pterodactilo:{...SK.morado,head:'ptero',wear:'none',tail:'short',wings:['#c08fd6','#6b4590'],flap:6},
 novio:{...SK.rosa,head:'pachy',cloth:['#2b2733','#17141d'],hat:'copa',wear:'suit',weap:w('guitar','#e3a24a','#a8682a'),tail:'smooth',dome:'#ffd9b0'},
 carnotauro:{...SK.rojo,head:'rex',cloth:['#5d7a3a','#3c5226'],hat:'casco',wear:'vest',weap:w('axe'),tail:'spike',arm:.7},
 golemfuego:{...SK.lava,head:'golem',wear:'rock',glow:'#ff8a2a',eye:'glow',tail:'none',weap:w('club','#ff8a2a','#d8431f'),fat:1.25},
 giga:{...SK.arena,head:'rex',cloth:['#7a3b2a','#4f241b'],wear:'vest',patch:1,weap:w('jag'),tail:'spike',paul:1,scar:1,fat:1.15},
 espino:{...SK.rojo,head:'spino',cloth:['#7a3b9a','#4d2468'],wear:'vest',tail:'plates',weap:null,fat:1.15},
 golemambar:{...SK.ambar,head:'golem',wear:'rock',glow:'#fff3b0',eye:'glow',tail:'none',weap:w('hammer','#8593a8','#5c6980'),fat:1.3,moss:'#ffd97a'},
 mamut:{...SK.hielo,head:'mammoth',cloth:['#3b74d8','#26489c'],hat:'crown',wear:'robe',weap:w('axe','#bfe6f7','#83bbdc'),tail:'short',cape:['#26489c','#1a3270'],fat:1.2},
 pintor:{...SK.teal,head:'archeo',cloth:['#d8403a','#962430'],hat:'pintor',wear:'apron',weap:w('spoon','#ff6fb0','#c25d88'),tail:'short',wings:['#5fc0d8','#2f7278'],flap:7,mustache:'#2b2733'},
 trifosil:{...SK.hueso,head:'tri',wear:'bones',eye:'socket',glow:'#c06bff',cloth:['#5a3a8a','#38235c'],skirt:1,weap:w('axe','#f3e6c4','#a88f64'),tail:'spike'},
 plesio:{...SK.noche,head:'sauro',neck:52,cloth:['#2b2733','#17141d'],wear:'robe',hat:'hood',weap:w('curve','#c06bff','#5a3a8a'),tail:'smooth',eye:'angry'},
 brujo:{...SK.trex,head:'rex',cloth:['#7a3b9a','#4d2468'],hat:'mago',wear:'robe',stars:1,weap:w('stick','#8a5231','#5b3222'),ws:.75,tail:'spike',arm:.45,cape:['#4d2468','#2f1542'],scar:1},
 // humanos
 alan:{...SK.piel,head:'human',tail:'none',cloth:['#c9302f','#8f1f27'],wear:'robe',hat:'crown',boots:['#5b3222','#3a1f15'],sleeve:['#c9302f','#8f1f27'],cape:['#c9302f','#8f1f27'],hair:['#8a5a35','#5b3a22'],beard:[[-16,-36,1],[4,-24],[30,-30],[46,-28,1],[40,2],[16,18],[-8,4]]},
 marite:{...SK.piel,head:'human',tail:'none',cloth:['#38a08a','#22695c'],wear:'apron',boots:['#7b2323','#4f1717'],sleeve:['#38a08a','#22695c'],hair:['#5b2f22','#3a1c14'],hairBack:[[-30,-86],[-62,-96],[-74,-66],[-52,-50],[-44,-10],[-20,0],[-20,-60]],hairTop:[[-44,-46,1],[-46,-86],[-6,-108],[34,-92],[46,-68,1],[16,-78],[-16,-70]]},
 fernando:{...SK.piel,head:'human',tail:'none',cloth:['#e3a24a','#a8682a'],wear:'poncho',hat:'chupalla',boots:['#5b3222','#3a1f15'],sleeve:['#fff6e0','#d3c5a4'],pants:['#4a4650','#2c2932'],hair:['#3a2a22','#231813'],weap:w('guitar','#e3a24a','#a8682a'),beard:[[14,-34,1],[30,-36],[52,-32,1],[46,-26],[30,-28]]},
};
