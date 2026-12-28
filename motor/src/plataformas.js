'use strict';
/* Escenarios que se mueven: cada etapa tiene un tramo sobre algo gigante que avanza, se inclina, se sumerge o se rompe,
   con el jefe asomándose por detrás para molestar. */
const PLAT={
 croc:{av:'¡Aguanta sobre el cocodrilo!',liq:'agua',gi:['sumerge','come','cola'],a:'#7aa04a',b:'#4c6e2f'},
 craneo:{av:'¡Aguanta en el cráneo!',liq:'agua',gi:['ladea','pez','cae'],a:'#efe3c4',b:'#b9a67c'},
 fosil:{av:'¡Aguanta sobre el fósil!',liq:null,gi:['bache','cola','ladea'],a:'#e8dcc0',b:'#a99a76'},
 ptero:{av:'¡Aguanta en el vuelo!',liq:'nubes',gi:['ladea','bache','ladea'],a:'#b06ac0',b:'#744080'},
 carreta:{av:'¡Carreta sin frenos!',liq:null,gi:['bache','barril','ladea'],a:'#b98a5a',b:'#7b5134'},
 ballena:{av:'¡Aguanta sobre la ballena!',liq:'agua',gi:['chorro','sumerge','cola'],a:'#5a86b8',b:'#3a5a86'},
 tempano:{av:'¡El témpano se achica!',liq:'hielo',gi:['quiebra','ladea','pez'],a:'#d8f0fa',b:'#8fc0dc'},
 tortuga:{av:'¡Aguanta sobre la tortuga!',liq:'lava',gi:['chorro','bache','ladea'],a:'#8a6a5a',b:'#5a4038'},
 libro:{av:'¡Aguanta en el Libro volador!',liq:'nubes',gi:['cola','ladea','bache'],a:'#fff3d2',b:'#d8c090'},
};
/* un tramo por etapa: [animal o cosa, escenario, nombre, clima, lo que cuenta el libro] */
const TRAMOS=[
 ['carreta','fiesta','La carreta de los completos','','La carreta de la fiesta partió cerro abajo. Los frenos venían en otra caja.'],
 ['carreta','torre','Catapulta con ruedas','v','Nadie le puso freno de mano a la torre de asalto. Nadie leyó el manual.'],
 ['fosil','guerra','El lomo del gran fósil','t','Un cuello largo de puro hueso despertó y salió a caminar, con todos encima.'],
 ['carreta','guerra','Persecución en carreta','tc','El Capitán Bostezo ronca tan fuerte que empuja las carretas.'],
 ['craneo','quebrada','Navegando en un cráneo','ac','No había bote. Había un cráneo. Cosas que pasan en el norte.'],
 ['croc','quebrada','El tronco que respiraba','c','Cruzaron el río por un tronco. El tronco tenía dientes.'],
 ['carreta','molino','Molino rodante','v','El molino se soltó y ahora es transporte público.'],
 ['croc','quebrada','Lomo de cocodrilo','tc','El cocodrilo gigante iba para el mismo lado. Cobra pasaje en enemigos.'],
 ['ballena','quebrada','La ballena perdida','n','Una ballena prehistórica se equivocó de río y no quiere preguntar el camino.'],
 ['fosil','altiplano','El fósil caminante','v','Los huesos más grandes de la pampa salieron a estirar las patas.'],
 ['fosil','cueva','Huesos en la cueva','','En lo oscuro algo camina. Por suerte, va con ustedes encima.'],
 ['ptero','flores','El vuelo del cerro','v','Subieron al pterosaurio equivocado. No tiene cinturón de seguridad.'],
 ['carreta','boda','La carroza nupcial','','La carroza partió sin novios. Los invitados siguen adentro.'],
 ['carreta','flores','Choque de carretas','v','Hay taco en el camino de las flores y nadie quiere ceder el paso.'],
 ['tortuga','lava','La tortuga de lava','','Una tortuga cruza la lava muy tranquila. Lleva cien años atrasada.'],
 ['fosil','huesos','El rey de los huesos','nl','El fósil más grande de todos solo quería que le rascaran la espalda.'],
 ['fosil','huesos','Desfile de costillas','n','La fortaleza tenía patas. Eso no salía en el mapa.'],
 ['tortuga','lava','Río de fuego','','El volcán ronca y la tortuga ni se despeina.'],
 ['tortuga','fabrica','La olla caminante','','En la fábrica hasta la tortuga marca tarjeta.'],
 ['ballena','muelle','La ballena del muelle','lT','La marea subió y el muelle se fue nadando.'],
 ['ballena','barco','Tormenta sobre la ballena','lT','Los piratas abordaron una isla. La isla estornudó.'],
 ['fosil','bosque','El lagarto del bosque','vl','Setenta metros de huesos y ningún paraguas.'],
 ['ptero','nave','Escapando de la nave','ny','Los marcianos perdieron las llaves y el pterosaurio perdió la paciencia.'],
 ['ptero','bosquen','Vuelo entre meteoritos','nT','Pidan un deseo rápido, que las estrellas vienen cayendo cerca.'],
 ['fosil','arena','El gigante de la duna','v','Donde pisa este fósil nace una playa.'],
 ['ptero','techo','Sobre los techos','nl','Desde arriba se ve todo el bosque y también quién lanza las piedras.'],
 ['croc','humedal','El cocodrilo del humedal','ab','El cocodrilo madruga porque a esta hora hay menos fila.'],
 ['croc','humedal','Islas con dientes','bl','Entre la neblina una isla abrió los ojos.'],
 ['craneo','templo','El cráneo del templo','','El templo se inundó. Por suerte alguien dejó un cráneo flotando.'],
 ['croc','templo','La mascota de la serpiente','','La Titanoboa dejó suelta a su mascota. Mide veinte metros.'],
 ['tempano','luna','Témpano a la deriva','nw','Se suben al hielo y el hielo se va. Qué mal educado.'],
 ['ballena','nieve','La ballena del hielo','aw','Ella solo quería dormir la siesta bajo la nieve.'],
 ['tempano','hielo','El último témpano','','El Rey de Hielo sopla y el témpano se hace cada vez más chico.'],
 ['libro','fomenoche','El Libro despierta','nw','Una página del Libro quiere ayudar y ofrece su lomo.'],
 ['craneo','fome','El cráneo aburrido','n','Este cráneo ya escuchó todos los chistes del Brujo. No se rio de ninguno.'],
 ['libro','fomenoche','Capítulo final volador','nw','El Libro vuela directo a la torre. El Brujo cerró la ventana, pero no la puerta.'],
];
TRAMOS.forEach(([k,th,n,cl,nar],i)=>PARTES[i].splice(PARTES[i].length-1,0,[th,n,cl,'Z',nar,k].join('|')));
/* partidas guardadas antes de estos tramos: la última parte de cada etapa ahora tiene un número más */
function mudaPartida(s){if(s.tramos)return;s.tramos=1;for(const i in s.lib||{}){const u=PARTES[i].length-2,L=s.lib[i],N={};for(const k in L){const[p,a]=k.split('.');N[(+p>=u?+p+1:p)+'.'+a]=L[k]}s.lib[i]=N}for(const h in s.chars||{}){const k=s.chars[h]&&s.chars[h].ck;if(k&&PARTES[k.i]&&k.n>=PARTES[k.i].length-2)k.n++}}
/* burlas del jefe cuando se asoma */
const MOFA=['¡Los estoy mirando!','¡Uy, casi!','¡Eso no se pisa!','¡Bájense de ahí!','¡Ya van a ver más allá!','¡Yo llegué primero!'];
const MOFA_B=['¡Yo les aplaudo! Bueno, casi…','¡No me salen los brazos!','¡Les cuento un cuento fome!'];
function iniPlat(k){const id=g.S0.boss||jefeDe(g.S.i);g.plat={k,P:PLAT[k],t:0,y:0,r:0,yo:0,ro:0,n:g.parte+g.S.i,sig:4,gen:null,sp:1.2,boc:0,jefe:{id,y:1,ir:1,t:9,x:.55}};g.raft=1;g.auto='raft';g.zr=[48,172];g.dur=g.dur0=50;g.maxX=W-(['croc','craneo','ballena','tortuga','fosil','ptero'].includes(k)?180:20)}
const cae1=(e,tx)=>{const p=g.ps[0];gx('splash');nubes(e.x,e.z,-10,9,g.plat.P.liq=='lava'?'#ff9a3a':'#d8f6ff',300,14);if(tx&&rnd()<.5)fxText(e.x,e.z,-150,pick(['¡Aaaah!','¡No sé nadar!','¡Chao!']),'#fff',1);e.hp=Math.min(e.hp,1);hurtF(e,99,{src:p,vy:-300,kb:260,hv:1,x:g.cam+g.maxX/2})};
/* lo que salta por los aires: sirve para los chorros, los baches y los géiseres */
function chorro(x,z,c0,o={}){g.shake=Math.max(g.shake,7);gx('splash');const R=o.r||62;g.eff.push({z:z+1,t:0,life:.7,dib:'chorro',dv:{x,z,c0,R}});nubes(x,z,-30,8,c0,320,16);
  const p=g.ps[0];for(const e of g.foes)if(e.hp>0&&!e.boss&&!e.hid&&Math.abs(e.x-x)<R+e.w0*.5&&Math.abs(e.z-z)<34)hurtF(e,p.s.dmg*3.2,{src:p,vy:-900,kb:90,hv:1,x});for(const q of g.ps)if(q.st!='dead'&&Math.abs(q.x-x)<R*.85&&Math.abs(q.z-z)<26&&q.y>-60)hurtP(q,(4+g.S.i*.7),{x,vy:-640,kb:80})}
const LIQ={agua:['#8fd8f5','#e8fbff'],lava:['#ff8a2a','#ffe07a'],nubes:['#fff','#dff3ff'],hielo:['#bfe8fa','#fff']};
const GIRO={
 *ladea(P){const s=g.ps[0].x>g.cam+W/2?1:rnd()<.5?1:-1;aviso(s>0?'¡Se inclina para allá!':'¡Se inclina para acá!');yield*pausa(.7);P.ro=s*.05;gx('madera');let t=0;while(t<2.7){const d=yield;t+=d;for(const p of g.ps)if(p.y==0&&p.st!='dead')p.x+=s*150*d;for(const e of g.foes)if(e.hp>0&&!e.boss&&e.y>-20){e.x+=s*300*d;if((s>0?e.x>g.cam+g.maxX-24:e.x<g.cam+24)&&t>.4)cae1(e,1)}}P.ro=0},
 *sumerge(P){aviso('¡Se sumerge! ¡Salta!');gx('plop');let t=0;while(t<1.15){const d=yield;t+=d;P.yo=Math.sin(t*22)*4;if(rnd()<.5)g.fx.push({k:'puff',x:g.cam+rnd(W),z:200,y:0,vx:0,vy:-rnd(40,140),l:.5,m:.5,r:rnd(6,14),c:LIQ.agua[1]})}P.yo=54;gx('splash');yield*pausa(.16);t=0;const ya=new Set();while(t<.62){const d=yield;t+=d;for(const e of g.foes)if(e.hp>0&&!e.boss&&e.y>-30&&!ya.has(e)){ya.add(e);hurtF(e,g.ps[0].s.dmg*3,{src:g.ps[0],vy:-520,kb:240,hv:1,x:e.x+10});nubes(e.x,e.z,-10,4,LIQ.agua,260,12)}for(const p of g.ps)if(!ya.has(p)&&p.y>-20&&p.st!='dead'){ya.add(p);if(hurtP(p,3+g.S.i*.6,{x:p.x+20,vy:-560,kb:120}))fxText(p.x,p.z,-210,pick(['¡Tragué agua!','¡Está helada!']),'#bfeeff',1.1)}}P.yo=0},
 *come(P){const e=g.foes.filter(e=>e.hp>0&&!e.boss&&!e.hid&&e.x<g.cam+W-60).sort((a,b)=>b.x-a.x)[0];if(!e)return;fxText(g.cam+W-190,60,-150,'¡Tengo hambre!','#c8f08a',1.2);P.boc=1;yield*pausa(.8);if(e.hp>0&&!e.gone){gx('swing2');const x=e.x,z=e.z;g.eff.push({z:z+30,t:0,life:.55,dib:'mordisco',dv:{x,z}});yield*pausa(.27);gx('hit');fxText(x,z,-170,'¡ÑAM!','#fff',1);e.gone=1;e.hp=Math.min(e.hp,1);hurtF(e,99,{src:g.ps[0],x});e.hid=1;yield*pausa(.5);gx('eructo');fxText(g.cam+W-190,60,-150,'¡Provecho!','#c8f08a',1.2)}P.boc=0},
 *cola(P){const h=P.k=='libro',s=rnd()<.5?1:-1;aviso(h?'¡Da vuelta la hoja! ¡Salta!':'¡Coletazo! ¡Salta!');yield*pausa(.9);gx('swing2');const o={z:900,t:0,life:9,x:s>0?g.cam-60:g.cam+g.maxX+60,dib:'coletazo',dv:{s,P}};g.eff.push(o);const ya=new Set();let t=0;while(t<2&&(s>0?o.x<g.cam+g.maxX+90:o.x>g.cam-90)){const d=yield;t+=d;o.x+=s*650*d;for(const e of g.foes)if(!ya.has(e)&&e.hp>0&&!e.boss&&!e.hid&&e.y>-60&&Math.abs(e.x-o.x)<40){ya.add(e);hurtF(e,g.ps[0].s.dmg*2.6,{src:g.ps[0],vy:-620,kb:300,hv:1,x:o.x-s*30})}for(const p of g.ps)if(!ya.has(p)&&p.st!='dead'&&p.y>-46&&Math.abs(p.x-o.x)<30){ya.add(p);hurtP(p,4+g.S.i*.7,{x:o.x-s*20,vy:-480,kb:200})}}o.life=0},
 *bache(P){const T={carreta:'¡Lomo de toro!',ptero:'¡Turbulencia!',libro:'¡Turbulencia!'}[P.k]||'¡Pisada gigante!';aviso(T);yield*pausa(.7);for(let i=0;i<3;i++){P.y=i%2?-14:20;g.shake=15;gx('boom');for(const e of g.foes)if(e.hp>0&&!e.boss&&!e.fly&&e.y==0)hurtF(e,g.ps[0].s.dmg*.7,{src:g.ps[0],vy:-560,kb:60,pet:1,x:e.x+rnd(-9,9)});for(const p of g.ps)if(p.y==0&&p.st=='free'){p.y=-1;p.vy=-560;p.dj=1}if(!i)gx('resorte');yield*pausa(.8)}},
 *chorro(P){aviso(P.P.liq=='lava'?'¡Viene lava!':'¡Va a estornudar!');const c0=LIQ[P.P.liq]||LIQ.agua;yield*pausa(.5);for(let r=0;r<3;r++){const L=[];const F=g.foes.filter(e=>e.hp>0&&!e.boss&&e.x<g.cam+g.maxX);for(let i=0;i<2;i++)if(F[i])L.push([F[i].x,F[i].z]);L.push([g.ps[0].x+rnd(-30,30),g.ps[0].z],[g.cam+rnd(80,g.maxX-60),rz()]);for(const[x,z]of L)mark(clamp(x,g.cam+60,g.cam+g.maxX-40),zc(z),60,.85,(x,z)=>chorro(x,z,c0),c0[0]);yield*pausa(1.25)}},
 *pez(P){aviso('¡Peces voladores!');for(let i=0;i<6;i++){g.shots.push({k:'pez',own:'f',src:null,x:g.cam+W+60,z:zc(i%2?g.ps[0].z:rz()),y:-10,vx:-520,vz:0,vy:-520,gr:900,r:32,d:4+g.S.i*.7,life:5,ob:1,vyk:-260,bnc:1});gx('plop');yield*pausa(.55)}},
 *barril(P){aviso('¡Se soltó la carga!');for(let i=0;i<6;i++){g.shots.push({k:'barril',own:'f',src:null,x:g.cam+W+60,z:zc(i%2?g.ps[0].z:rz()),y:0,vx:-560,vz:0,vy:0,gr:0,r:32,d:4+g.S.i*.7,life:5,ob:1,vyk:-260,bnc:1});yield*pausa(.6)}},
 *cae(P){aviso('¡Cuidado arriba!');for(let i=0;i<7;i++){const f=pick(g.foes.filter(e=>e.hp>0&&!e.boss)),x=clamp(i%2&&f?f.x:g.ps[0].x+rnd(-60,60),g.cam+60,g.cam+g.maxX-40),z=zc(i%2&&f?f.z:g.ps[0].z);mark(x,z,56,.75,(x,z)=>{g.shake=7;gx('boom');fxDust(x,z,7,260);area(null,x,z,54,30,4+g.S.i*.7,{vy:-360,hy:90});for(const e of g.foes)if(e.hp>0&&!e.boss&&Math.abs(e.x-x)<62&&Math.abs(e.z-z)<34)hurtF(e,g.ps[0].s.dmg*2.4,{src:g.ps[0],x,vy:-420,hv:1})});g.later(.42,()=>g.shots.push({k:'piedra',own:'x',x,z,y:-460,vx:0,vz:0,vy:1300,gr:0,fall:1,r:24,life:.36,d:0}));yield*pausa(.5)}},
 *quiebra(P){const w=Math.max(W*.6,g.maxX-W*.12);if(w>g.maxX-20){yield*GIRO.ladea(P);return}aviso('¡Se quiebra el hielo!');const x1=g.cam+g.maxX,x0=g.cam+w;g.eff.push({z:-880,t:0,life:1.6,dib:'quiebre',dv:{x0,x1}});let t=0;while(t<1.6){const d=yield;t+=d;g.shake=3+t*3}gx('ice');gx('boom');g.shake=16;const m0=g.maxX;g.maxX=w;for(const e of g.foes)if(e.hp>0&&!e.boss&&e.x>x0&&e.y>-60)cae1(e,1);for(let i=0;i<14;i++)g.fx.push({k:'bit',x:rnd(x0,x1),z:rnd(40,190),y:-rnd(30),vx:rnd(-60,200),vy:-rnd(100,460),l:.9,m:.9,r:rnd(12,26),c:'#d8f4ff'});P.tz={x:w,w:m0-w,t:0};yield*pausa(.4)},
};
const aviso=t=>{fxText(g.cam+W/2,30,-150,t,'#ffe95a',1.5);gx('ooh')};
function stepPlat(dt){const P=g.plat;if(!P)return;P.t+=dt;P.y=lerp(P.y,P.yo,1-Math.exp(-dt*9));P.r=lerp(P.r,P.ro,1-Math.exp(-dt*4));if(P.tz)P.tz.t+=dt;if(!g.auto||g.dur<=0){P.ro=P.yo=0;P.boc=0;const J=P.jefe;J.y=lerp(J.y,1,1-Math.exp(-dt*3));for(const e of g.foes)if(P.k=='tempano'&&e.x>g.cam+g.maxX&&!e.fly&&e.hp>0)e.x=g.cam+g.maxX-10;return}
  g.dur-=dt;g.cfT=W*(1-g.dur/g.dur0);
  if(P.gen){if(P.gen.next(dt).done){P.gen=null;P.sig=rnd(2.2,3.4)}}else if((P.sig-=dt)<=0&&g.dur>4){P.gen=GIRO[P.P.gi[P.n++%P.P.gi.length]](P);P.gen.next()}
  if((P.sp-=dt)<=0&&g.dur>5){P.sp=5.6;if(vivos()<tam()+1)for(const[i,t]of mezcla(Math.min(5,3+(g.S.i/10|0))).entries()){const e=mkFoe(t,g.cam+rnd(120,g.maxX-60),rz());if(!e.fly){e.y=-540-i*60;e.vy=80;e.st='air'}}if(rnd()<.6)drop(g.cam+rnd(100,g.maxX-80),rz(),rnd()<.35?pick(['sopaipilla','empanada','fruta']):'oro',3+(g.S.i/5|0))}
  // el jefe se asoma, molesta y se esconde
  const J=P.jefe;J.t-=dt;if(J.t<=0){if(J.ir){J.ir=0;J.t=4.2;J.x=rnd(.3,.68);J.tx=pick(J.id=='brujo'?MOFA_B:MOFA);gx('roar');for(let i=0;i<3;i++)g.later(1.2+i*.7,()=>{if(!g.plat)return;const q=g.ps[0],f=g.foes.find(e=>e.hp>0&&!e.boss),x=clamp(i==1&&f?f.x:q.x+rnd(-50,50),g.cam+60,g.cam+g.maxX-40),z=zc(i==1&&f?f.z:q.z);g.shots.push({k:'bomba',own:'x',x:g.cam+W*J.x,z:20,y:-230,vx:(x-g.cam-W*J.x)/.8,vz:(z-20)/.8,vy:-200,gr:1070,r:20,life:.8,d:0});mark(x,z,64,.8,(x,z)=>{boomFx(x,z,-20);g.shake=8;area(null,x,z,62,32,5+g.S.i*.8,{vy:-380,hy:90});for(const e of g.foes)if(e.hp>0&&!e.boss&&Math.abs(e.x-x)<80&&Math.abs(e.z-z)<40)hurtF(e,q.s.dmg*2.6,{src:q,x,vy:-460,hv:1})})})}else{J.ir=1;J.t=rnd(7,10)}}J.y=lerp(J.y,J.ir?1:0,1-Math.exp(-dt*5))}
/* ---------- dibujo ---------- */
function drawLiquido(X,k){const C0=LIQ[k],b={agua:'#3a9ac8',lava:'#c9421f',nubes:'#a8d8f0',hielo:'#4a9ad0',queso:'#f0ae30'}[k];X.fillStyle=b;X.fillRect(0,GY-14,W,H-GY+20);if(FX&&(k=='agua'||k=='hielo')&&bgT.am)reflejo(X,time,.5,1,bgT.am);X.lineCap='round';const v={agua:200,lava:90,nubes:320,hielo:120,queso:110}[k];X.fillStyle=C0[0];if(k=='nubes'){for(let r=0;r<4;r++)for(let i=0;i<5;i++){const x=((i*330+r*170-time*v*(.6+r*.25))%(W+400)+W+400)%(W+400)-200,y=GY+r*70;X.beginPath();X.ellipse(x,y,120,28,0,0,7);X.ellipse(x+70,y+10,90,24,0,0,7);X.fill()}return}
  X.globalAlpha=.75;for(let r=0;r<6;r++)for(let i=0;i<5;i++){const x=((i*290+r*133-time*v*(.6+r*.16))%(W+300)+W+300)%(W+300)-150,y=GY+4+r*44+Math.sin(time*3+i+r)*3;X.beginPath();X.ellipse(x,y,56+r*5,4+r*.5,0,0,7);X.fill()}X.globalAlpha=1}
const DECK=(x0,x1,a,b,f)=>part(sm([[x0,70],[x0+26,26],[x0+90,20],[x1-90,20],[x1-26,26],[x1,70],[x1-6,150],[x1-50,196],[x0+50,196],[x0+6,150]]),a,b,f,0,-10);
const DIBP={
 croc(w,a,b){for(let x=60;x<w-50;x+=62)part(poly([x-26,30],[x,-12-(x/62|0)%2*8],[x+26,30]),b,'#33491f');DECK(0,w,a,b,()=>{c.fillStyle='#8fb85a';for(let r=0;r<4;r++)for(let x=40+(r%2)*34;x<w-30;x+=68){c.beginPath();c.roundRect(x,46+r*34,46,20,9);c.fill()}});for(const x of[90,w-120])part(limb([[x,186],[x-20,222],[x+20,232]],[20,15,11]),a,b)},
 craneo(w,a,b){DECK(0,w,a,b,()=>{c.strokeStyle='#cbb88e';c.lineWidth=5;for(let i=0;i<9;i++){const x=60+i*w/9;c.beginPath();c.moveTo(x,34+i%3*20);c.lineTo(x+26,64+i%2*26);c.lineTo(x+10,96+i%3*18);c.stroke()}c.fillStyle='#5a4a3a';for(const x of[w*.3,w*.7]){c.beginPath();c.ellipse(x,186,60,13,0,0,7);c.fill()}});for(let x=50;x<w-40;x+=46)part(poly([x-15,190],[x,226],[x+15,190]),'#fff8e6','#cbb88e')},
 fosil(w,a,b){for(let x=70;x<w-60;x+=84){part(sm([[x-22,34],[x-12,-30],[x+12,-30],[x+22,34]]),a,b)}DECK(0,w,a,b,()=>{c.fillStyle=b;for(let x=112;x<w-60;x+=84)c.fillRect(x-4,24,8,170);c.fillStyle='#fff6e0';for(let x=70;x<w-50;x+=84)c.fillRect(x-28,34,14,150)});for(let x=60;x<w-40;x+=84)part(limb([[x,186],[x+8,220],[x-14,256]],[14,12,7]),a,b)},
 ptero(w,a,b){part(sm([[w*.18,40],[w*.1,-60],[-40,-120,1],[w*.3,-70],[w*.52,24]]),a,b);part(sm([[w*.5,40],[w*.62,-80],[w*.5,-130,1],[w*.78,-90],[w*.86,24]]),a,b);DECK(0,w,a,b,()=>{c.fillStyle='#c98ad8';for(let i=0;i<22;i++){c.beginPath();c.ellipse(40+i*53%w,50+i*37%130,20,9,.2,0,7);c.fill()}});part(sm([[w*.2,186],[w*.12,262],[w*.4,236],[w*.6,266],[w*.8,186]]),a,b)},
 carreta(w,a,b){DECK(0,w,a,b,()=>{for(let r=0;r<6;r++){c.fillStyle=r%2?'#c99a68':'#a97b4a';c.fillRect(0,20+r*30,w,26)}c.fillStyle='#6d4b2a';for(let x=60;x<w;x+=170)c.fillRect(x,20,9,180)});for(let x=50;x<w-20;x+=110)part(limb([[x,34],[x,-26]],[8,7]),C.le,C.ld);part(limb([[20,-14],[w-20,-14]],[8,8]),a,b);for(let x=100;x<w;x+=120)part(poly([x-22,-12],[x+22,-12],[x,24]),pick0(['#d8403a','#ffe95a','#3b74d8'],x/120|0),'#5a3a2a',null,0,0,3)},
 ballena(w,a,b){DECK(0,w,a,b,()=>{c.fillStyle='#7aa8d4';for(let i=0;i<18;i++){c.beginPath();c.ellipse(50+i*71%w,50+i*43%120,24,8,0,0,7);c.fill()}c.fillStyle='#24405f';c.beginPath();c.ellipse(w*.45,70,26,10,0,0,7);c.fill();c.fillStyle='#e8f0f5';c.fillRect(0,182,w,20)});part(sm([[w*.6,180],[w*.5,240],[w*.62,246],[w*.72,186]]),a,b)},
 tempano(w,a,b){part(poly([0,60],[40,24],[90,-30],[150,20],[w-160,22],[w-110,-16],[w-60,24],[w,64],[w-20,150],[w-60,196],[w*.7,230],[w*.5,198],[w*.3,236],[60,196],[8,150]),a,b,()=>{c.strokeStyle='#fff';c.lineWidth=7;for(let i=0;i<9;i++){const x=70+i*w/9;c.beginPath();c.moveTo(x,60+i%3*30);c.lineTo(x+44,50+i%3*30);c.stroke()}},0,-10)},
 tortuga(w,a,b){DECK(0,w,a,b,()=>{for(let r=0;r<3;r++)for(let x=(r%2)*60;x<w;x+=120){c.fillStyle='#a8826e';c.fill(poly([x+14,60+r*50],[x+36,38+r*50],[x+84,38+r*50],[x+106,60+r*50],[x+84,82+r*50],[x+36,82+r*50]));c.strokeStyle='#ff9a3a';c.lineWidth=5;c.stroke(poly([x+8,60+r*50],[x+34,33+r*50],[x+86,33+r*50],[x+112,60+r*50]))}});for(const x of[110,w-150])part(limb([[x,186],[x-10,226]],[30,24]),'#9a8a6a','#6a5a42')},
 libro(w,a,b){part(sm([[-14,60,1],[10,14],[w-10,14],[w+14,60,1],[w+6,212,1],[-6,212,1]]),'#8a3a9a','#5a2068');DECK(0,w,a,b,()=>{c.fillStyle='#e6cf98';c.fillRect(w/2-10,0,20,220);c.fillStyle='#c9b083';for(let r=0;r<6;r++)for(const x of[60,w/2+50])c.fillRect(x,48+r*24,w/2-120-(r%3)*40,6)});part(limb([[w/2,190],[w/2-10,240]],[10,8]),'#d8403a','#962430')},
};
function platCabeza(X,k,m){const f=CABP[k];if(!f)return;pinta(X,estampa('pc'+k+m,-130,-200,420,330,PX,X=>duo(X,13,()=>f(m,PLAT[k].a,PLAT[k].b))))}
const dientes=(x0,x1,y,d,n)=>{for(let i=0;i<n;i++){const x=lerp(x0,x1,(i+.5)/n);part(poly([x-9,y],[x,y+d*20],[x+9,y]),'#fff8e6','#cbb88e',null,0,0,3)}};
const CABP={
 croc(m,a,b){const o=m*22;part(sm([[-60,10],[10,18+o*.4],[120,22+o],[204,20+o*1.3],[200,46+o*1.3],[90,56+o],[-50,64]]),a,b);dientes(60,196,22+o*1.1,-1,6);part(sm([[-90,20],[-70,-40],[-10,-52],[40,-34],[130,-14-o*.6],[206,-10-o],[216,8-o],[196,22-o],[60,20-o*.3],[-60,40]]),a,b,()=>{c.fillStyle='#8fb85a';for(let i=0;i<5;i++){c.beginPath();c.roundRect(20+i*34,-18-o*.5,22,12,5);c.fill()}});dientes(66,200,18-o*.8,1,6);if(ps)dot(200,-8-o,5,INK);part(ell(-14,-50,30,28),a,b);ojoB(-8,-54,17,'s');part(ell(28,-44,24,22),a,b);ojoB(33,-46,13,'s')},
 craneo(m,a,b){part(sm([[-70,-20],[-40,-92],[40,-96],[120,-52],[206,-34],[218,10],[190,34],[40,40],[-60,40]]),a,b,()=>{c.fillStyle='#4a3a30';c.beginPath();c.ellipse(20,-46,26,24,0,0,7);c.fill();c.beginPath();c.ellipse(180,-14,12,8,.3,0,7);c.fill();c.fillStyle='#ffb84a';c.beginPath();c.arc(24,-44,m?10:7,0,7);c.fill()});dientes(50,200,30,1,7)},
 fosil(m,a,b){const s=m*8;part(limb([[-80,60],[0,20],[50,-60+s],[80,-120+s]],[34,28,22,20]),a,b,()=>{c.fillStyle=b;for(let i=0;i<9;i++)c.fillRect(-70+i*18,40-i*20,7,60)});part(sm([[56,-124+s],[80,-168+s],[130,-166+s],[186,-138+s],[190,-114+s],[120,-98+s]]),a,b,()=>{c.fillStyle='#4a3a30';c.beginPath();c.ellipse(106,-142+s,15,13,0,0,7);c.fill();c.fillStyle='#8fe04a';c.beginPath();c.arc(108,-141+s,5,0,7);c.fill()});dientes(126,184,-112+s,1,4)},
 ptero(m,a,b){part(limb([[-70,50],[10,10],[50,-30]],[34,28,24]),a,b);part(sm([[30,-60],[-60,-140,1],[70,-92]]),'#ffb84a','#b9681f');part(ell(56,-50,40,34),a,b);part(sm([[80,-70,1],[236,-34+m*4],[84,-28,1]]),'#ffcf5a','#c98a2a');part(sm([[80,-34,1],[190,-14+m*16],[70,-16,1]]),'#ffcf5a','#c98a2a');ojoB(60,-58,16,m?'a':'s');part(sm([[26,-64],[64,-86],[92,-66],[94,-58],[28,-54]]),'#8a5231','#5b3820',null,0,0,3)},
 ballena(m,a,b){part(sm([[-110,-20],[-20,-52],[90,-40],[170,10],[164,60],[60,84],[-100,80]]),a,b,()=>{c.fillStyle='#e8f0f5';c.beginPath();c.ellipse(70,86,140,36,-.1,0,7);c.fill();c.strokeStyle='#9ab4c8';c.lineWidth=4;for(let i=0;i<6;i++){c.beginPath();c.moveTo(10+i*24,56);c.lineTo(4+i*24,92);c.stroke()}});ojoB(84,4,16,m?'a':'s');if(ps){c.lineWidth=7;c.strokeStyle=INK;c.beginPath();c.moveTo(166,44);c.quadraticCurveTo(110,58,60,44);c.stroke()}part(sm([[-20,-46],[-6,-84,1],[24,-48]]),b,b,null,0,0,3)},
 tortuga(m,a,b){part(limb([[-80,50],[0,30],[50,-6]],[40,34,30]),'#b0a070','#786a48');part(sm([[20,-30],[60,-62],[120,-54],[160,-16],[150,18],[80,28],[30,16]]),'#b0a070','#786a48');ojoB(88,-28,16,m?'a':'m'=='m'?'s':'s');if(ps){c.lineWidth=6;c.strokeStyle=INK;c.beginPath();c.moveTo(152,2);c.quadraticCurveTo(120,18,90,8);c.stroke()}part(sm([[104,30],[112,70],[132,60],[140,24]]),'#fff','#cfd8dc',null,0,0,3)},
};
function platCola(X,x,s,P){X.save();X.translate(x,0);X.scale(s,1);const L=P.k=='libro';fijo2(X,'cola'+P.k,-150,-120,240,360,()=>{if(L)part(sm([[-110,20,1],[-60,-70],[30,-60],[60,20,1],[40,200,1],[-60,190],[-120,196,1]]),'#fff8e0','#d8c090',()=>{c.fillStyle='#c9b083';for(let i=0;i<6;i++)c.fillRect(-90,30+i*26,120,6)});else part(limb([[-120,230],[-30,170],[14,80],[30,0],[10,-70]],[44,38,30,22,8]),P.P.a,P.P.b)});X.restore()}
function drawPlat(X){const P=g.plat,w=Math.max(300,Math.round((g.maxX+(CABP[P.k]?20:0))-10)),J=P.jefe;X.save();X.translate(camR(),0);
  if(J.y<.97){X.save();X.translate(W*J.x,42+J.y*300+Math.sin(time*4)*8);pinta(X,estampa('pj'+J.id,-300,-420,600,460,PX,X=>{const n=g.fx.length;miniJefe(X,J.id,225);g.fx.length=n}));X.restore()}
  if(P.tz&&P.tz.t<1.6){X.save();X.translate(P.tz.x+P.tz.t*60,P.tz.t*P.tz.t*150);X.rotate(P.tz.t*.25);X.globalAlpha=1-P.tz.t/1.6;fijo2(X,'tz'+(P.tz.w|0),-20,0,P.tz.w+40,240,()=>part(poly([0,24],[P.tz.w,40],[P.tz.w-20,190],[10,198]),'#d8f0fa','#8fc0dc'));X.restore()}
  if(P.k=='carreta')for(const x of[.16,.5,.84]){X.save();X.translate(W*x,212);X.rotate(time*9);fijo2(X,'rueda',-70,-70,140,140,()=>wheel(0,0,56,0));X.restore()}
  /* en trozos de 700: el recorte automático mide hasta 800 de ancho */
  for(let i=0,x=-50;x<w+50;i++,x+=700)pinta(X,estampa('pd'+P.k+w+'.'+i,x,-150,Math.min(704,w+60-x),430,PX,X=>duo(X,15,()=>{c.save();c.translate(10,0);DIBP[P.k](w,P.P.a,P.P.b);c.restore()})));
  if(CABP[P.k]){X.save();X.translate(g.maxX+22,62+Math.sin(time*2.4)*7);platCabeza(X,P.k,P.boc?2:time%2.6<.5?1:0);X.restore()}
  X.restore()}
/* dibujos de los efectos de este archivo: van aparte y por nombre para que también se vean en los otros aparatos de la sala */
DIB.chorro=(X,q,{x,z,c0,R})=>{const k=Math.sin(Math.min(1,q.t/.7)*PI),h=330*Math.pow(k,.6),w=R*.62;X.translate(x,z);X.fillStyle=INK;X.beginPath();X.roundRect(-w-6,-h-6,w*2+12,h+16,w);X.fill();X.fillStyle=c0[0];X.beginPath();X.roundRect(-w,-h,w*2,h+6,w*.9);X.fill();X.fillStyle=c0[1];X.beginPath();X.roundRect(-w*.55,-h+14,w*.7,h-12,w*.3);X.fill()};
DIB.mordisco=(X,o,{x,z})=>{const k=Math.sin(o.t/.55*PI);X.translate(x+130-k*70,z-10);X.scale(-1,1);const m=o.t<.26?2:0;platCabeza(X,'croc',m)};
DIB.coletazo=(X,o,{s,P})=>{platCola(X,o.x,s,P)};
DIB.quiebre=(X,o,{x0,x1})=>{X.globalAlpha=.35+.3*Math.sin(o.t*20);X.fillStyle='#4a8ad8';X.fillRect(x0,30,x1-x0,160)};
