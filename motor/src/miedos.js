'use strict';
/* Cada jefe le tiene miedo (o debilidad) a algo ridículo. En plena pelea aparece esa cosa, la tomas y se la lanzas.
   ru: rumores, solo en Fácil y nunca dicen qué hacer; ay: lo que grita el jefe; co: comentario final; v: cuánto se mueve solo */
const MIEDO_J={
 canonero:{o:'raton',v:90,ru:['Dicen que los cuernos más grandes le temen a los bigotes más chicos…','Anoche el Cañonero durmió arriba de una mesa. Raro.'],ay:'¡UN RATÓN! ¡SÚBANME A ALGO!',co:'¿Ya se fue?'},
 bostezo:{o:'reloj',v:0,ru:['Lo único que odia más que pelear es el lunes a las siete…','El Capitán tiró algo por la ventana. Todavía suena.'],ay:'¡NOOO! ¡CINCO MINUTITOS!',co:'Lo quebré. ¿Qué hora es?'},
 veloci:{o:'platano',v:0,ru:['Corre tanto que nunca mira dónde pisa…','A ese cuatrero la fruta no le cae bien. Él le cae a la fruta.'],ay:'¡GUAAAA, ME RESBALOOO!',co:'Eso no lo vio nadie'},
 mosasaurio:{o:'peineta',v:0,ru:['Esa melena no conoce un peine hace cien años…','La peluquera del río se jubiló por su culpa.'],ay:'¡AY, AY, LOS TIRONES!',co:'Quedé con partidura al lado'},
 megaterio:{o:'almohada',v:0,ru:['Los perezosos de antes bailaban para no quedarse dormidos…','Hay cosas blanditas que ni un chamán resiste.'],ay:'Qué suavec… zzzZZZ',co:'¿Quién apagó la fiesta?'},
 pterodactilo:{o:'gatito',v:120,ru:['En ese nido nadie pronuncia la palabra «miau»…','Pepe revisa debajo de la cama antes de dormir.'],ay:'¡SÁQUENMELO DE ENCIMA!',co:'Estuvo cerca, muy cerca'},
 novio:{o:'ramo',v:0,ru:['Hay aromas que le recuerdan justo ese día…','En su casa hasta las macetas están vacías.'],ay:'¡BUAAA! ¡ERAN SUS FAVORITAS!',co:'Se me metió un pétalo en el ojo'},
 carnotauro:{o:'parte',v:0,ru:['Le tiembla la mandíbula cuando ve un papelito en el parabrisas…','Maneja mal, pero corre más rápido cuando ve a un inspector.'],ay:'¡OTRO PARTE! ¡NO TENGO SENCILLO!',co:'Voy a reclamar'},
 golemfuego:{o:'balde',v:0,ru:['Nunca lo invitan a la playa. Él dice que no quiere ir…','En los días de lluvia no sale ni a la esquina.'],ay:'¡PSSSSS! ¡ESTÁ HELADA!',co:'Me voy a resfriar'},
 giga:{o:'cucaracha',v:170,ru:['El más grande de todos duerme con la luz prendida. Es por algo de seis patas…','Una vez el Tuerto se subió a una silla. La silla no lo contó.'],ay:'¡AAAH! ¡TIENE PATITAS! ¡TIENE PATITAS!',co:'¿Está en mi espalda? ¡Díganme!'},
 volcan:{o:'leche',v:0,ru:['Hace mil años que anda con acidez…','Su abuelita cordillera siempre le daba algo blanco antes de dormir.'],ay:'¡PRRRRT! Aaah, qué alivio',co:'Perdón, fue el pebre'},
 espino:{o:'calcetin',v:0,ru:['Titirín era feliz hasta que conoció a otro como él…','Uno de los dos perdió a su pareja en la lavadora.'],ay:'Titirín: ¡¿QUIÉN ES ESE?!',co:'Titirín: ¡Me cambiaste!'},
 golemambar:{o:'taza',v:0,ru:['Las máquinas y la hora de once no se llevan bien…','Hay un letrero en la fábrica: «Prohibido tomar tecito cerca del jefe».'],ay:'BZZZT… ERROR… CON DOS DE AZÚCAR',co:'MANCHA DETECTADA'},
 nodriza:{o:'iman',v:0,ru:['Todo lo de metal tiene un amor imposible…','En esa nave no hay ni un adorno en el refrigerador.'],ay:'¡*BIP*! ¡ME ATRAE! ¡ME ATRAE!',co:'*bup* Quedé marcando el norte'},
 amonite:{o:'timbre',v:0,ru:['Vive encerrado porque no soporta las visitas…','Los niños del humedal tienen un juego: tocar y salir corriendo.'],ay:'¡RIIING! ¡NO COMPRO NADA!',co:'¡Dejen la boleta debajo!'},
 titanoboa:{o:'espejo',v:0,ru:['Se cree la más linda de todas. Nadie se atrevió a mostrarle…','En su guarida no hay nada que brille.'],ay:'¡¿ESSSA SSSOY YO?!',co:'Era la iluminación'},
 mamut:{o:'aji',v:0,ru:['Se vino a vivir al hielo después de un pebre muy malo…','El Rey de Hielo prueba la comida con la puntita de la lengua.'],ay:'¡PICA! ¡PICA! ¡AGUAAA!',co:'No siento la trompa'},
 pintor:{o:'goma',v:0,ru:['Nada le duele más que perder la firma…','Sus cuadros no los borra el tiempo. Los borra otra cosa.'],ay:'¡MI OBRA! ¡MI COLA! ¡ME BORRO!',co:'Quedé en borrador'},
 trifosil:{o:'perrito',v:130,ru:['Cuando uno es puro hueso, hay ladridos que asustan…','Le falta una costilla. Dicen que está enterrada en un patio.'],ay:'¡SUELTA! ¡ESE FÉMUR ES MÍO!',co:'Cuéntenme los huesos, porfa'},
 plesio:{o:'gallo',v:80,ru:['De noche es muy valiente. Hasta que alguien canta…','Nunca ha visto un amanecer y no piensa empezar ahora.'],ay:'¡YA AMANECIÓ! ¡MI PIEL, MI PIEL!',co:'¿Falsa alarma?'},
 brujo:{o:'pluma',v:0,ru:['El Brujo jura que nada en el mundo le da risa…','Hay un lugar que el Brujo nunca se ha podido rascar.'],ay:'¡JAJAJA! ¡NO, AHÍ NO! ¡JAJA!',co:'No me reí. Fue un hipo'},
};
const enFacil=()=>g.dif==0;
/* indicaciones de la pelea: en Fácil dan una idea al vuelo; en el resto, nada */
const soplo=s=>enFacil()?s:'';
const jefeVivo=()=>g.foes.find(e=>e.boss&&e.id in MIEDO_J&&e.hp>0&&!e.dying);
function iniMiedo(e){e.mdT=enFacil()?9:13;e.mdN=0}
/* el jefe deja todo lo que hacía. Devuelve true mientras le dura el susto */
function stepSusto(e,dt){if(e.mdT===undefined)return false;
  if(!(e.susto>0)){const hay=g.props.some(q=>q.k=='miedo')||g.ps.some(p=>p.lleva)||g.shots.some(s=>s.md);if(!hay&&!e.hid&&!e.ent&&!g.over&&(e.mdT-=dt)<=0)sueltaMiedo(e);return false}
  const M=MIEDO_J[e.id];e.susto-=dt;e.vx=e.vz=0;e.tk=(e.tk||0)-dt;if(!e.hover&&e.y<0)e.vy=Math.max(e.vy,0);
  if(e.tk<=0){e.tk=.28;const o=M.o;if(['almohada'].includes(o)){fxText(e.x+rnd(-30,30),e.z,e.y-e.h-30,'Z','#c8d0ff',.8)}else if(o=='pluma'){gx('risa');fxText(e.x+rnd(-70,70),e.z,e.y-e.h*.8,'¡JA!','#ffe95a',.6)}else if(o=='ramo')for(const s of[-1,1])g.fx.push({k:'puff',x:e.x+s*30,z:e.z+1,y:e.y-e.h*.75,vx:s*rnd(80,200),vy:-60,l:.6,m:.6,r:8,c:'#8fd8ff'});else if(o=='aji'||o=='leche')for(let i=0;i<3;i++)g.fx.push({k:'puff',x:e.x+e.f*70,z:e.z+1,y:e.y-e.h*.7,vx:e.f*rnd(200,420),vy:-rnd(60),l:.5,m:.5,r:rnd(9,18),c:pick(['#ff8a2a','#ffe07a'])});else fxSpark(e.x+rnd(-50,50),e.z,e.y-e.h*rnd(.4,1),'#fff3b0',3)}
  if(e.susto<=0){e.susto=0;const G=e.g0;if(G&&G.fz===e.fz){e.inv=G.inv;e.only=G.only;e.spin=G.spin;e.box=G.box;e.roll=G.roll;e.vx=G.vx;e.vz=G.vz}e.g0=null;e.mdT=enFacil()?15:21;setPo(e,'idle');sayB(e,M.co,1.8);return false}return true}
function sueltaMiedo(e){const M=MIEDO_J[e.id],p=g.ps[0],x=clamp(p.x+(p.x<g.cam+(g.maxX||W)/2?210:-210),g.cam+80,g.cam+(g.maxX||W)-80);e.mdT=8;g.props.push({k:'miedo',o:M.o,id:e.id,x,z:zc(p.z>126?80:165),y:M.v?0:-520,vy:0,t:0,f:1,vx:M.v,ph:0});gx('ooh');if(enFacil())fxBanner('','«'+M.ru[e.mdN%M.ru.length]+'»');e.mdN++}
function stepMiedo(q,dt){q.t+=dt;if(q.y<0||q.vy<0){q.vy+=1500*dt;q.y+=q.vy*dt;if(q.y>=0){q.y=0;q.vy=q.vy>260?-q.vy*.35:0;gx('plop')}}
  if(q.vx&&q.y==0){const v=q.vx*(.5+.5*Math.sin(q.t*2.3));q.x+=q.f*Math.max(0,v)*dt;q.ph+=Math.max(0,v)*dt*.12;if(q.x<g.cam+70)q.f=1;if(q.x>g.cam+(g.maxX||W)-70)q.f=-1;q.z=zc(q.z+Math.sin(q.t*3)*24*dt)}
  if(!jefeVivo()||q.t>16){q.fuera=1;nubes(q.x,q.z,-20,5,'#fff',120,12);return}if(q.t<.35||g.ent)return;
  for(const p of g.ps)if(!p.lleva&&!q.fuera&&p.st=='free'&&Math.abs(p.x-q.x)<50&&Math.abs(p.z-q.z)<30&&p.y>-90){q.fuera=1;p.lleva={o:q.o,id:q.id,t:14};p.atk=null;p.buf=null;gx('item');fxRing(p.x,p.z,80,'#ffe95a');if(enFacil())fxText(p.x,p.z,p.y-280,'¿Y si se lo presento al jefe?','#ffe95a',1.7)}}
/* con algo en las manos, Golpe o Fuerte lo lanzan */
function lanza(p){const m=p.lleva,e=jefeVivo();p.lleva=null;const tx=e?e.x-p.x:p.f*400;p.f=sgn(tx)||p.f;atkStart(p,p.y<0?'air':'l1');const T=clamp(Math.abs(tx)/900,.28,.75),dz=e?e.z-p.z:0,y0=p.y-190,y1=e?e.y-e.h*.55:0,gr=1100;gx('swing2');g.shots.push({k:'cosa',o:m.o,md:m.id,own:'x',src:p,x:p.x+p.f*30,z:p.z,y:y0,vx:tx/T,vz:dz/T,vy:(y1-y0)/T-gr*T/2,gr,r:30,d:0,life:T,gi:0,upd(s,dt){s.gi+=(dt||1/60)*9;const q=jefeVivo();if(q&&!q.hid&&!s.ya&&Math.abs(s.x-q.x)<q.w0+44&&Math.abs(s.z-q.z)<90&&s.life<T*.45){s.ya=1;s.life=0;asustaJefe(q,s.src)}else if(s.life<.03&&!s.ya){s.ya=1;nubes(s.x,s.z,-30,6,'#fff',160,14);if(q)q.mdT=Math.min(q.mdT,5)}}})}
function asustaJefe(e,p){const M=MIEDO_J[e.id];if(!M||e.susto>0||e.hp<=0)return;e.g0={inv:e.inv,only:e.only,spin:e.spin,box:e.box,roll:e.roll,vx:e.vx,vz:e.vz,fz:e.fz};e.inv=0;e.only=null;e.spin=e.box=e.roll=0;e.warn=0;e.susto=enFacil()?5.2:3.8;e.tk=0;setPo(e,'up');sayB(e,M.ay,2.6);g.shake=18;g.stop=.12;gx('grito');gx({raton:'quejido',reloj:'gong',gatito:'miau',gallo:'cacareo',perrito:'ladrido',balde:'splash',timbre:'gong',leche:'eructo',aji:'fire',platano:'resorte',pluma:'risa'}[M.o]||'yupi');fxRing(e.x,e.z,260,'#ffe95a');for(let i=0;i<20;i++)colorGota(e.x,e.z,e.y-e.h*.6);
  if(!e.cnt){const d=Math.min(e.hp-1,e.max*.06);if(d>0){e.hp-=d;fxNum(e.x,e.z,e.y-e.h-20,Math.round(d),'#ffe95a',1.7)}}
  for(const q of g.foes)if(!q.boss&&q.hp>0&&!q.fly&&q.y==0){q.lol=2.4;q.st='walk'}for(const o of g.props)if(o.ald){o.hum='fiesta';if(!o.dice)dice(o,pick(['¡Jajaja!','¡Tan grandote que era!','¡Yo también le tengo miedo!']),1.8)}
  g.fiesta=Math.max(g.fiesta||0,1.6);if(p)addPw(p,20);save.miedos=save.miedos||{};if(!save.miedos[e.id]){save.miedos[e.id]=1;RED.marca('miedos',e.id);const n=Object.keys(save.miedos).length,T=Object.keys(MIEDO_J).length;toast('Miedo descubierto ('+n+' de '+T+')',e.n);if(n%7==0){for(const r of g.ps)r.cd.pts++;toast('¡Conoces sus secretos!','Ganaste un punto para repartir')}store()}}
/* en Fácil los aldeanos cuentan chismes del jefe que viene */
function rumorVecino(q){if(!enFacil()||q.chis||q.dice||g.boss||vivos()||q.eno>0)return;if(Math.abs(g.ps[0].x-q.x)<190){q.chis=1;dice(q,pick(MIEDO_J[g.S.cu?g.S0.boss:jefeDe(g.S.i)].ru),4.6)}}
/* ---------- dibujo de las cosas ---------- */
const COSA={
 raton(u){part(limb([[-22,-12],[-44,-8+u*4],[-54,-22]],[4,3,2]),'#f0a8b0','#c2707a',null,0,0,3);part(sm([[-26,-4],[-22,-24],[2,-30],[30,-12],[22,-2]]),'#b8b0b8','#7d7580');for(const x of[2,14])part(ell(x,-31,10,10),'#f0a8b0','#c2707a',null,0,0,3);ojoB(16,-16,5,'s');dot(31,-11,4,INK)},
 reloj(u){for(const s of[-1,1]){part(limb([[s*16,-6],[s*22,4]],[5,5]),C.go,C.gd,null,0,0,3);part(ell(s*20+u*2,-62,13,10),C.go,C.gd,null,0,0,3)}part(ell(0,-32,30,30),'#d8483a','#8f2627',()=>{c.fillStyle='#fff6e0';c.beginPath();c.arc(0,-32,21,0,7);c.fill()});if(ps){c.lineWidth=5;c.strokeStyle=INK;c.beginPath();c.moveTo(0,-46);c.lineTo(0,-32);c.lineTo(-9,-24);c.stroke()}},
 platano(){for(const p of[[[-6,-26],[-34,-14],[-44,4]],[[0,-26],[2,-8],[0,8]],[[6,-26],[34,-14],[44,4]]])part(limb(p,[11,10,3]),'#ffe04a','#d8a82a');part(limb([[0,-24],[2,-52]],[11,5]),'#ffe04a','#d8a82a');dot(2,-56,5,INK)},
 peineta(){part(sm([[-44,-44,1],[-40,-58],[40,-58],[44,-44,1],[42,-34,1],[-42,-34,1]]),'#ff7ab0','#c2406e');for(let x=-38;x<42;x+=11)part(limb([[x,-36],[x,-4]],[4,3]),'#ff7ab0','#c2406e',null,0,0,3)},
 almohada(){part(sm([[-52,-4,1],[-42,-28],[-54,-54,1],[0,-46],[54,-54,1],[42,-28],[52,-4,1],[0,-10]]),'#fff','#c8d4e8',()=>{c.fillStyle='#9ad0ff';for(const[x,y]of[[-26,-34],[0,-22],[26,-36]]){c.beginPath();c.arc(x,y,5,0,7);c.fill()}})},
 gatito(u){c.save();c.scale(.75,.75);BARTE.gato('w',u*2,0);c.restore()},perrito(u){c.save();c.scale(.75,.75);BARTE.perro('w',u*2,0);c.restore()},gallo(u){c.save();c.scale(.95,.95);BARTE.gallina(u>0?'s':'a',0,0);c.restore()},
 ramo(){part(poly([-20,-30],[20,-30],[4,6],[-6,6]),'#fff6e0','#d3c5a4');for(const[x,y,a]of[[-20,-40,'#ff5a7a'],[0,-54,'#ffe95a'],[20,-40,'#ff9ad0'],[-8,-36,'#fff'],[10,-34,'#d85a5a']]){part(ell(x,y,13,13),a,'#a83a5a',null,0,0,3);dot(x,y,4,'#f6bf3c')}},
 parte(){part(poly([-28,0],[-32,-64],[26,-68],[32,-6]),'#fffbe8','#d8cfa8',()=>{c.fillStyle='#d8403a';c.fillRect(-26,-60,50,12);c.fillStyle='#8a8272';for(let i=0;i<4;i++)c.fillRect(-20,-40+i*9,40-i*5,4)})},
 balde(){part(limb([[-30,-48],[0,-74],[30,-48]],[4,4,4]),'#8593a8','#5c6980',null,0,0,3);part(sm([[-34,-48,1],[-24,2,1],[24,2,1],[34,-48,1]]),'#5aa8ff','#2f6ab8');part(ell(0,-48,34,10),'#bfeaff','#7fc4ea')},
 cucaracha(u){if(ps){c.lineWidth=5;c.strokeStyle=INK;c.beginPath();for(let i=0;i<3;i++)for(const s of[-1,1]){const x=-14+i*13;c.moveTo(x,-14);c.lineTo(x+s*9+(i%2?1:-1)*u*6,9)}c.moveTo(26,-20);c.quadraticCurveTo(44,-46,58,-36+u*5);c.moveTo(26,-20);c.quadraticCurveTo(38,-54,48,-58+u*5);c.stroke()}part(sm([[-36,-12],[-26,-30],[4,-34],[24,-24],[20,-8],[-20,-6]]),'#a85a2a','#6d3318',()=>{c.strokeStyle='#6d3318';c.lineWidth=4;c.beginPath();c.moveTo(-34,-18);c.lineTo(16,-22);c.stroke()});part(ell(26,-20,14,12),'#c9803a','#8f5020');ojoB(23,-25,6,'s');ojoB(35,-25,6,'s')},
 leche(){part(sm([[-20,4,1],[-22,-44],[-10,-60],[-10,-76,1],[10,-76,1],[10,-60],[22,-44],[20,4,1]]),'#fff','#c8d4e0',()=>{c.fillStyle='#5aa8ff';c.fillRect(-24,-36,48,20)});part(poly([-13,-74],[-11,-86],[11,-86],[13,-74]),'#d8403a','#962430',null,0,0,3)},
 calcetin(u){part(sm([[-20,2,1],[-18,-52],[-30,-66+u*3],[30,-74],[38,-56],[14,-44],[18,2,1]]),'#8fd0f5','#4a8ab8',()=>{c.fillStyle='#fff';for(let y=-40;y<4;y+=16)c.fillRect(-30,y,60,7)});ojoB(-2,-70,8,'s');ojoB(15,-72,8,'s');part(sm([[20,-58],[42,-60],[40,-50],[20,-50]]),'#d8403a','#962430',null,0,0,3)},
 taza(u){part(limb([[24,-34],[44,-30],[38,-12],[22,-12]],[5,5,5,5]),'#fff','#c8c0b0',null,0,0,3);part(sm([[-28,-42,1],[-22,0],[22,0],[28,-42,1]]),'#fff','#c8c0b0',()=>{c.fillStyle='#d8403a';c.fillRect(-30,-26,60,8)});part(ell(0,-42,28,8),'#a8622a','#6d3a18');if(ps){c.lineWidth=5;c.strokeStyle='#fffc';c.beginPath();for(const x of[-10,8]){c.moveTo(x,-54);c.quadraticCurveTo(x+9*u,-66,x,-80)}c.stroke()}},
 iman(){part(limb([[-24,-6],[-26,-44],[0,-64],[26,-44],[24,-6]],[12,12,12,12,12]),'#e8403a','#9a2420');for(const x of[-24,24])part(poly([x-13,-14],[x+13,-14],[x+12,6],[x-12,6]),'#e8eef4','#9aa8b8',null,0,0,3)},
 timbre(u){part(sm([[-34,-8,1],[-30,-34],[0,-52],[30,-34],[34,-8,1]]),C.go,C.gd);part(sm([[-42,4,1],[-40,-10,1],[40,-10,1],[42,4,1]]),C.le,C.ld);part(limb([[0,-50],[0,-62+Math.abs(u)*7]],[7,8]),'#d8403a','#962430',null,0,0,3)},
 espejo(){part(limb([[0,-26],[0,6]],[7,8]),C.go,C.gd);part(ell(0,-52,31,34),C.go,C.gd);part(ell(0,-52,22,25),'#d8f4ff','#9ac8e8',()=>{c.strokeStyle='#fff';c.lineWidth=6;c.beginPath();c.moveTo(-12,-46);c.lineTo(6,-68);c.stroke()})},
 aji(){part(limb([[-6,-50],[12,-34],[10,-12],[-18,4]],[15,14,10,3]),'#e8302a','#9a1a18');part(sm([[-22,-52],[-6,-66],[10,-54],[-4,-46]]),'#58a83a','#33702a',null,0,0,3);part(limb([[-6,-60],[-14,-76]],[4,4]),'#58a83a','#33702a',null,0,0,3)},
 goma(){part(poly([-36,-2],[-26,-40],[38,-40],[30,-2]),'#ff9ac8','#c2608e');part(poly([0,-2],[8,-40],[38,-40],[30,-2]),'#5aa8ff','#2f6ab8',null,0,0,3)},
 pluma(u){part(limb([[-22,6],[-6,-26]],[4,4]),'#fff6e0','#c8b890',null,0,0,3);part(sm([[-14,-14,1],[-22,-46],[8,-84+u*3],[30,-92,1],[26,-52],[4,-22]]),'#ff7ab0','#c2406e',()=>{c.strokeStyle='#ffd0e4';c.lineWidth=4;c.beginPath();c.moveTo(-10,-20);c.lineTo(24,-84);c.stroke()})},
};
const cosaImg=(X,o,i=0)=>pinta(X,estampa('co'+o+i,-90,-130,190,160,PX,X=>duo(X,11,()=>COSA[o]([0,1,0,-1][i]))));
PROPX.miedo=(X,q)=>{shadow(X,q.x,q.z,34,q.y);if(q.t>13&&time*8%2<1)return;X.save();X.translate(q.x,q.z);X.globalAlpha=.55+.25*Math.sin(time*7);X.strokeStyle='#ffe95a';X.lineWidth=6;X.beginPath();X.ellipse(0,0,50+Math.sin(time*7)*5,17,0,0,7);X.stroke();X.globalAlpha=1;X.translate(0,q.y);X.scale(q.f,1);cosaImg(X,q.o,(time*9|0)%4);X.restore()};
SHOT.cosa=s=>{c.save();c.rotate(s.gi);c.translate(0,34);COSA[s.o](0);c.restore()};
function drawLleva(X,p){X.save();X.translate(p.x+p.f*6,p.z+p.y-(p.mon?MONT[p.mon.k].seat:0)-226*p.sc*(p.big>0?1.65:1)+Math.sin(time*10)*4);X.scale(p.f,1);cosaImg(X,p.lleva.o,(time*9|0)%4);X.restore()}
const llevando=q=>({...q,sx:18,sy:-150,sa:-90,fx:34,fy:-150,jaw:18,an:0});
