'use strict';
/* Motor de partes: arma cada parte de una etapa, sus sucesos, las jaulas, el color que vuelve y los puntos de control. */
const parteDe=(S,n)=>{if(S.cu)return CUENTOS[S.cu].p[n];const[th,n2,cl,ev,nar,pl]=PARTES[S.i][n].split('|');return{th,n:n2,cl,ev,nar,pl}};
const nPartes=i=>PARTES[i].length;
/* partes de lo que se está jugando: una etapa o un cuento del Libro */
const partesDe=S=>S.cu?CUENTOS[S.cu].p.length:nPartes(S.i);
const jaulasDe=i=>PARTES[i].reduce((s,l)=>s+(l.split('|')[3].match(/j/g)||[]).length,0);
const TOTAL_ALD=PARTES.reduce((s,_,i)=>s+jaulasDe(i),0);
const libresDe=i=>Object.keys((save.lib||{})[i]||{}).length;
const libresTot=()=>Object.keys(save.lib||{}).reduce((s,i)=>s+libresDe(i),0);
/* ---------- armar una parte ---------- */
function cargaParte(n){const S=g.S0,Q=parteDe(S,n),N=partesDe(S),ult=n==N-1,R=rng(S.i*131+n*37+7);
  g.parte=n;g.Q=Q;const sp=/^[RBJZ]$/.test(Q.ev)?Q.ev:null;
  if(S.cu)cuentoParte(Q);
  g.S={...S,th:Q.th,mix:Q.mix||S.mix,mode:sp=='R'?'run':sp=='B'||sp=='Z'?'raft':sp=='J'?'arena':null,ob:sp=='R'?S.ob||['tronco','barril'][n%2]:sp=='B'?'roca':null,boss:null,boss2:null,wat:S.wat&&Q.th=='templo'?1:0};
  if(S.i==23&&sp=='R')g.S.ob='meteorito';if(Q.ob&&sp)g.S.ob=Q.ob;
  const jefes=ult?[S.boss,S.boss2].filter(Boolean):[];
  Object.assign(g,{foes:[],shots:[],eff:[],pick:[],props:[],lat:[],cam:0,scroll:0,minCam:0,lock:null,boss:null,b1:0,auto:null,raft:0,zr:[30,222],dur:0,res:null,ac:null,w:0,ev:[],bosses:jefes,won:0,maxX:0,haz:null,cl:Q.cl,hielo:Q.cl.includes('h')?1:0,grav:Q.cl.includes('e')?.55:1,slow:0,dark:0,cf:-60,cfT:-60,gang:7,sale:0,aliado:null,plat:null,fzT:g.fzT===undefined?undefined:Math.max(6,g.fzT),embN:0,est:null});
  buildBg(Q.th);preparar();
  g.ps.forEach((p,i)=>{p.x=190-i*46;p.z=110+i*24;p.y=0;p.vx=p.vy=p.vz=0;p.f=1;p.atk=p.roll=p.fest=p.grab=null;if(p.pet){p.pet.x=p.x-60;p.pet.go=null}if(p.st=='dead'||p.st=='down'||p.st=='fly')p.st='free';p.hp=n&&n!=g.parte0?Math.min(p.s.hp,Math.max(p.hp,0)+p.s.hp*.35):Math.max(p.hp,p.s.hp);p.t=0});
  for(const p of g.ps){p.lleva=p.car=p.vol=p.bala=null;p.cau=p.cae=0;if(sp)p.mon=null}
  if(sp=='Z'){g.len=W;iniPlat(Q.pl);for(const p of g.ps)p.x=g.cam+240-p.i*46}
  else if(sp){g.len=W;g.auto=sp=='R'?'run':'raft';g.dur=sp=='J'?0:62;if(sp=='J')g.auto='raft';if(sp!='R'){g.raft=1;g.zr=[46,200]}g.ob=2.4;g.sp=5}
  else{let x=W*.62;[...Q.ev].forEach((k,i)=>{if(i)x+=k=='x'?620:640+R()*260;g.ev.push({k,x,i});if(k=='x')x+=1500});g.len=x+W*(jefes.length?1.05:.8);
    const ver=['fiesta','torre','cueva','huesos','lava','fabrica','muelle','barco','nave','arena','techo','templo','hielo','fome','fomenoche'].includes(Q.th)?'cofre':'arbusto';
    const sec=(S.sec||[]).filter((v,i)=>i%N==n%Math.max(1,Math.min(N,S.sec.length))&&!(v.startsWith('pet:')?save.pets[v.slice(4)]:0));const L=[...sec,null,null,null];
    L.forEach((v,i)=>{const px=430+(g.len-900)*(i+.5)/L.length+R()*140,k=v?[ver,'roca','x'][(i+n+S.i)%3]:[ver,'cofre'][i%2];g.props.push({k,x:px,z:k=='x'?70+R()*110:28,hp:k=='x'?3:2,v,hit:1})});
    const V=S.npc||[];if(V.length){const id=V[n%V.length],M=NPCS[id];if(n<V.length||n%2==0)g.props.push({k:M.look||M.prop!='cartel'?'npc':'cartel',id,N:M,x:330+R()*(g.len-900),z:22,y:0,vy:0,ouch:0,hit:M.look||M.prop=='moai'?1:0,s:pick(SIGNS)})}
    if(R()<.5)g.props.push({k:'cartel',x:350+R()*60,z:20,s:(S.cu?CUENTOS[S.cu].sig:SIGNS)[(S.i+n)%(S.cu?CUENTOS[S.cu].sig:SIGNS).length]});
    for(let i=0;i<2;i++)g.props.push(aldeano(R,300+(g.len-600)*(i+R())/2,22,1));ponerVida(rng(S.i*131+n*17+5));ponerMomentos(rng(S.i*77+n*29+3))}
  g.nEv=g.ev.length;Snd.music(Q.mu||(ult&&S.i>=33?'final':[S.i>=33?'misterio':['cueca','cueca','batalla','cumbia','misterio','cueca','misterio','hielo','final'][S.w-1],'batalla',['cumbia','andino','sirilla','playa'][S.w%4],'cueca',['andino','playa','tormenta'][S.w%3],'tormenta'][n%6]));
  ponDif();if(S.cu)cuentoGuarda(n);else if(RED.rol)RED.punto(n);else{g.ps[0].cd.ck={i:S.i,n,t:g.ins?1:0,d:g.dmin};store()}
  if(S.tut&&!n&&!g.ins)g.tips=showTouch()?[[1.2,'Palanca suave: caminar. A fondo: correr'],[7,'Golpe, Golpe, Golpe. ¡Y Golpe, Fuerte levanta!'],[15,'Escudo en movimiento es una voltereta'],[24,'Botón ★ lleno: poder especial']]:[[1.2,'Muévete. Doble toque para correr'],[7,`Golpe (${nomBoton('L')}) ×3 es combo. Golpe y Fuerte (${nomBoton('H')}) levanta`],[15,`Voltereta (${nomBoton('R')}) para esquivar justo a tiempo`],[24,`Con el humor lleno, usa tu poder (${nomBoton('E')})`]]}
/* siguiente parte: se da vuelta la página del Libro */
function finParte(){if(g.sale)return;g.sale=1;for(const p of g.ps){fest(p,pick(['brazo','baile']),1.5);p.pad.q.length=0}gx('ok');g.cfT=g.len;g.later(1.1,()=>pagina(g.parte+1))}
function pagina(n){gx('pagina');Game.pag={t:0,n,Q:parteDe(g.S0,n),N:partesDe(g.S0),S:g.S0,done:0}}
/* mientras se lee la página del Libro se preparan las poses de los enemigos que vienen */
const PREP=['id0','id1','id2','id3','wk0','wk1','wk2','wk3','wk4','wk5','wk6','wk7','rn0','rn1','rn2','rn3','rn4','rn5','rn6','rn7','wi','st0','st1','rc','hu0','ai0','ai1','ai2','ai3','dn','pr','ho','lp0','lp1','fl0','fl1','fl2','fl3','fl4','fl5','fl6','fl7'];
let porHacer=[];
function preparar(){porHacer=[];const T=[...new Set(g.S.mix.length?g.S.mix:['ladron','compi','pteri','arquero'])];for(const k of PREP)for(const t of T)porHacer.push([t,k])}
function adelanta(ms){const f=performance.now()+ms;while(porHacer.length&&performance.now()<f){const[t,k]=porHacer.shift(),T=FOES[t],s=T.s*.83,n=+k.slice(2)||0,o={x:0,y:0,vx:0,vz:0,vy:0,ph:0,t:0,T,look:LOOKS[T.look||t],st:'walk'};
  if(T.ai=='fly'?/^(id|wk|rn|ho|lp)/.test(k):k[0]=='f'&&k[1]=='l')continue;if(k[0]=='l'){o.st='leap';o.vy=n?9:-9}if(k[0]=='f'){o.fly=1;o.ph=(((n+.5-time*16)%8+8)%8)/3}
  if(k[0]=='w'&&k[1]=='k'||k[0]=='r'&&k[1]=='n'){o.vx=k[0]=='r'?300:100;o.ph=(n+.5)/8*2*PI}else if(k.startsWith('id'))o.ph=((n-time*6)%4+4)%4+.01;else if(k[0]!='l'&&k[0]!='f')o.st={wi:'wind',st:'str',rc:'rec',hu:'hurt',ai:'air',dn:'down',pr:'pre',ho:'hop'}[k.slice(0,2)];
  if(k=='st0')o.t=.2;if(k[0]=='a')o.vy=n*250-499;if(T.ai=='ranged'){if(k=='wi'||k=='rc')o.sh=1}
  const[q,po,tt]=foePose(o);sprite(t,o.look,q,po,tt,s)}}
function drawPagina(X){const P=Game.pag;if(!P)return;P.t+=DT;if(P.done)adelanta(5);P.dur=P.dur||1e6;if(P.t>=.5&&!P.done){P.done=1;if(RED.rol!='invitado'){RED.antes();cargaParte(P.n);RED.despues()}}
  /* la página espera: nadie la da vuelta hasta que alguien toca Seguir. Lo que se aprieta antes de que el botón aparezca no cuenta */
  const quieta=P.t<P.dur-.46;if(quieta&&ptr.up&&!ptr.moved&&P.t>.9)P.rap=1;const letras=P.rap?999:Math.max(0,(P.t-.6)*34);if(letras>=P.Q.nar.length&&P.t>.9)P.ok=(P.ok||0)+DT;const lista=quieta&&P.ok>.5,sigue=()=>{gx('ui');if(RED.rol=='invitado'){RED.di(-1,{t:'in',x:0,y:0,b:0,q:'L'});P.ok=.1}else P.dur=P.t+.45};
  {const T=[...pads,...(g?g.ps.map(p=>p.pad):[])].filter(Boolean),ap=T.some(p=>p.q.some(k=>'LHJE'.includes(k)));T.forEach(p=>p.q.length=0);if(lista&&ap)sigue()}
  if(P.t>=P.dur){Game.pag=null;pads.forEach(p=>p.q.length=0);return}
  const a=clamp(P.t/.5,0,1),b=clamp((P.t-(P.dur-.45))/.45,0,1),e=v=>v*v*(3-2*v),x0=W*(1-e(a))-20,x1=W*(1-e(b))+20;X.save();const R=poly([x0+Math.sin(a*PI)*90,-10],[x1+Math.sin(b*PI)*120+30,-10],[x1+30,H+10],[x0,H+10]);X.save();X.clip(R);
  X.fillStyle='#f6e6bd';X.fillRect(0,0,W,H);X.fillStyle='#e6cf98';X.fillRect(W/2-14,0,28,H);X.fillStyle='#fff6da';X.fillRect(26,22,W/2-46,H-44);X.fillRect(W/2+20,22,W/2-46,H-44);X.lineWidth=3;X.strokeStyle='#d8bd84';X.strokeRect(38,34,W/2-70,H-68);X.strokeRect(W/2+32,34,W/2-70,H-68);
  const cx=W/4+2,dx=W*3/4-2;txt(X,P.S.cu?P.S.n:'Etapa '+(P.S.i+1)+' · Región '+REG_DE(P.S.i),cx,70,21,'#8a5a34','center',{b:1,flat:1,max:W/2-90});txt(X,'Parte '+(P.n+1)+' de '+P.N,cx,104,25,'#c0701f','center',{flat:1});
  X.save();X.beginPath();X.roundRect(56,130,W/2-106,H-196,14);X.clip();X.fillStyle='#fff';X.fillRect(0,0,W,H);if(P.done){X.save();X.translate(40,96);X.scale(.72,.72);const w0=W;drawBg(X,240,time);X.translate(0,GY);dino(X,yo().look,300,150,.95,{p:{sx:-10,sy:-140,sa:-60,jaw:22,hy:-Math.abs(Math.sin(time*6))*8}});X.restore()}X.restore();X.lineWidth=6;X.strokeStyle=INK;X.beginPath();X.roundRect(56,130,W/2-106,H-196,14);X.stroke();
  para(X,P.Q.n,dx,120,42,W/2-120,'#c0392b','center',{flat:1});const k=clamp(letras,0,999);para(X,P.Q.nar.slice(0,Math.ceil(k)),dx,240,27,W/2-130,INK,'center',{b:1,flat:1});
  const fx0=dx+Math.min(150,W*.11);
  X.save();X.beginPath();X.rect(fx0-110,H-250,220,213);X.clip();X.save();X.translate(fx0,H-20);X.scale(.78,.78);rig(X,{...LOOKS.fernando,weap:null},pose({jaw:k<P.Q.nar.length?6+Math.abs(Math.sin(time*12))*18:5,fx:54,fy:-96+Math.sin(time*5)*8,hy:Math.sin(time*3)*2}),time);X.restore();X.restore();
  if(lista){const p=Math.min(1,(P.ok-.5)*5),bw=Math.min(250,W*.2),q=1+Math.sin(time*5)*.02;X.save();X.globalAlpha*=p;const cx0=W/2+54+bw/2,cy0=H-104;X.translate(cx0,cy0);X.scale(q,q);X.translate(-cx0,-cy0);if(btn(X,'sigue',W/2+54,H-144,bw,80,'Seguir',{c:'v',n:38,sub:showTouch()?undefined:'Botón '+nomBoton('L'),dy:showTouch()?0:-9}))sigue();X.restore()}
  X.restore();X.lineWidth=7;X.strokeStyle=INK;X.stroke(R);X.restore()}
const REG_DE=i=>({Metropolitana:'Metropolitana','La Araucanía':'de La Araucanía',"O'Higgins":"de O'Higgins",'Los Ríos':'de Los Ríos','Los Lagos':'de Los Lagos','Biobío':'del Biobío','Maule':'del Maule','Antártica':'de la Antártica'})[REGION[i]]||'de '+REGION[i];
/* ---------- sucesos ---------- */
const mezcla=(n,w=0)=>{const S=g.S,l=[],M=S.mix.length?S.mix:['ladron','compi','pteri','arquero'];for(let i=0;i<n;i++){let t=pick(M);if(t=='bruto'&&l.includes('bruto'))t=M[0];l.push(t)}return l};
const tam=()=>5+(g.S.i>3)+(g.S.i>14)+(g.S.i>26)+(g.ps.length-1);
function entra(L){L.forEach((t,i)=>{const s=i%3==1?-1:1,e=mkFoe(t,s>0?g.cam+W+50+i*30:g.cam-50-i*30,rz());if(i%4==3&&!e.fly){e.x=g.cam+rnd(200,W-200);e.y=-520;e.vy=100;e.st='air'}else embosca(e,i)});g.ac&&(g.ac.sal=(g.ac.sal||0)+L.length)}
const vivos=()=>g.foes.filter(e=>e.hp>0&&!e.boss&&!e.free).length;
const EV={
 o:{ini(a){a.q=[mezcla(Math.ceil(tam()*.6)),mezcla(Math.ceil(tam()*.6))];a.tot=a.q[0].length+a.q[1].length}},
 O:{t:'¡Vienen hartos!',ini(a){const n=Math.ceil(tam()*.75);a.q=[mezcla(n),mezcla(n),mezcla(n)];a.tot=n*3}},
 j:{t:'Libera a los aldeanos',ini(a){a.q=[mezcla(tam()-1),mezcla(2)];a.tot=tam()+1;const R=rng(g.S.i*77+g.parte*13+a.i);a.cage={k:'jaula',x:g.lock+W*.6+R()*120,z:66+R()*70,hp:5,hit:1,al:[aldeano(R,0,0),aldeano(R,0,0)].slice(0,1+(R()<.6)),golpe:golpeJaula,a};g.props.push(a.cage)},
  fin(a){return a.cage.abierta},pista:a=>vivos()?'Libera a los aldeanos':'¡Rompe la jaula!'},
 m:{ini(a){const M=g.S0.cu?CUENTOS[g.S0.cu].minis:MINIS[g.S0.w],[n,t]=M[(g.S.i+g.parte)%M.length];a.q=[];a.tot=1;a.jefe=mkMini(t,n,g.cam+W+90,126);entra(mezcla(2));a.tot=3;fxBanner(n,'¡Minijefe!');gx('roar')},pista:a=>'Vence a '+a.jefe.n},
 t:{ini(a){a.q=[mezcla(3)];a.T=[];for(let i=0;i<3;i++){const q={k:'totem',x:g.lock+W*(.3+i*.24),z:[60,170,90][i],hp:7+(g.S.i/6|0),mx:7+(g.S.i/6|0),hit:1,t:i*1.4,golpe:golpeTotem};a.T.push(q);g.props.push(q)}a.tot=6;a.sp=3},step(a,dt){const v=a.T.filter(q=>!q.broken);for(const q of v){q.t+=dt;if(q.t>4.2){q.t=0;bostezo(q)}}a.sp-=dt;if(v.length&&a.sp<=0&&vivos()<3+(g.S.i>12)){a.sp=3.2;entra(mezcla(2))}a.pr=(3-v.length)/3},fin:a=>a.T.every(q=>q.broken),pista:a=>'Rompe los tótems del bostezo: '+a.T.filter(q=>q.broken).length+' de 3'},
 D:{t:'¡Cuida la olla de Marite!',ini(a){a.q=[];a.tm=32;a.dur=32;a.sp=0;const h=150+g.S.i*38;g.aliado={ally:1,pl:0,st:'free',x:g.lock+W/2,z:120,y:0,vx:0,vy:0,f:1,inv:0,hp:h,mx:h,pad:{x:0,y:0,q:[]}}},step(a,dt){const A=g.aliado;if(!A)return;a.tm-=dt;a.sp-=dt;A.inv=Math.max(0,A.inv-dt);if(a.sp<=0&&vivos()<tam()&&a.tm>4){a.sp=2.4;entra(mezcla(2))}a.pr=1-Math.max(0,a.tm)/a.dur;if(A.hp<=0){g.aliado=null;a.tm=0;a.mal=1;gx('madera');boomFx(A.x,A.z,-60);fxText(A.x,A.z,-160,'¡Mis sopaipillas!','#ff9a8a',1.6)}},fin(a){if(a.tm>0)return false;if(!a.mal&&!a.pago){a.pago=1;const A=g.aliado;for(let i=0;i<4;i++)drop(A.x+rnd(-60,60),A.z,'sopaipilla');for(let i=0;i<8;i++)drop(A.x,A.z,'oro',2+(g.S.i/6|0));fxText(A.x,A.z,-210,'¡Se pasaron! Tomen, calentitas','#ffe95a',2);A.ok=time;g.later(6,()=>{if(g.aliado===A)g.aliado=null});g.props.push({k:'npc',N:{look:LOOKS.marite,say:['¡Se pasaron, mis niños!','¿Quién quiere pebre?'],hit:'¡Oiga!'},x:A.x-86,z:24,y:0,vy:0,ouch:0,hit:0});g.aliado=null}return true},pista:a=>'¡Cuida la olla! '+Math.max(0,Math.ceil(a.tm))},
 H:{ini(a){a.tot=16+Math.min(12,g.S.i/2|0);a.k0=0;a.q=[];a.sp=0;fxBanner('¡Estampida!','Derrota a '+a.tot)},step(a,dt){a.sp-=dt;const v=vivos();if((a.sal||0)<a.tot&&v<7&&a.sp<=0){a.sp=.5;const n=Math.min(3,a.tot-(a.sal||0));const antes=g.foes.length;entra(Array.from({length:n},()=>rnd()<.35?'compi':mezcla(1)[0]));for(const e of g.foes.slice(antes)){e.hp=e.max=e.max*.5;e.dmg*=.75}}},fin:a=>(a.sal||0)>=a.tot,pista:a=>'Quedan '+Math.max(0,a.tot-(a.sal||0)+vivos())},
 P:{t:'¡Una piñata!',ini(a){a.q=[];a.tm=11;a.dur=11;a.p={k:'pinata',x:g.lock+W/2,z:120,hp:999,hit:1,n:0,sw:0,golpe(q,p,D0){q.n++;q.sw=1;q.sh=.2;gx('hit');gx('coin');for(let i=0;i<(D0.hv?4:2);i++)drop(q.x+rnd(-40,40),q.z,'oro',1+(g.S.i/7|0));if(q.n%6==0)drop(q.x,q.z,pick(['sopaipilla','fruta','empanada','bomba']))}};g.props.push(a.p)},step(a,dt){a.tm-=dt;a.p.sw*=Math.exp(-dt*2);a.pr=1-a.tm/a.dur;if(a.tm<=0&&!a.p.broken){a.p.broken=1;gx('boom');gx('yupi');for(let i=0;i<14;i++)drop(a.p.x+rnd(-50,50),a.p.z,'oro',2+(g.S.i/6|0));for(let i=0;i<20;i++)colorGota(a.p.x,a.p.z,-150);if(rnd()<.35)drop(a.p.x,a.p.z,pick(['pocion','bomba','completo']))}},fin:a=>a.tm<-1,pista:a=>'¡Dale a la piñata! '+Math.max(0,Math.ceil(a.tm))},
 k:{t:'¡Se llevó la llave!',ini(a){a.q=[mezcla(tam()-2),mezcla(2)];a.tot=tam()+1;const e=a.lad=mkFoe('ladron',g.cam+W*.7,126,{n:'Ladrón de la Llave',huye:1,llave:1});e.hp=e.max=e.max*3.2;e.sp*=1.35;e.al0=e.x;g.props.push(a.cof={k:'cofrex',x:g.lock+W*.5,z:34,hp:1,hit:1,golpe(q){if(q.open)return;if(!a.ll){gx('block');fxText(q.x,q.z,-120,'Falta la llave','#fff',.8);return}q.open=1;gx('lvl');gx('yupi');for(let i=0;i<14;i++)drop(q.x+rnd(-30,30),q.z+40,'oro',3+(g.S.i/4|0));drop(q.x,q.z+40,pick(['pocion','completo','bomba']))}})},fin:a=>a.cof.open,pista:a=>a.cof.open?'':a.ll?'¡Abre el cofre grande!':'Atrapa al ladrón de la llave'},
 i:{t:'Junta los ingredientes',ini(a){a.q=[];a.n=0;a.nec=8;a.sp=0;a.ing=1;a.pl=pick(['cazuela','pebre','curanto','pastel de choclo','charquicán'])},step(a,dt){a.sp-=dt;if(a.n<a.nec&&a.sp<=0&&vivos()<tam()-1){a.sp=1.7;entra(mezcla(2))}a.pr=a.n/a.nec},fin:a=>a.n>=a.nec,pista:a=>'Ingredientes para '+a.pl+': '+a.n+' de '+a.nec},
 x:{t:'¡Cuidado con las trampas!',libre:1,ini(a){a.q=[];a.x1=a.x+1500;a.sp=.2;a.fo=0;const T={rio:'pez',muelle:'barril',barco:'barril',fabrica:'barril',fiesta:'barril',torre:'barril',boda:'barril',flores:'barril',nave:'cae',lava:'cae',cueva:'cae',huesos:'cae',hielo:'cae',nieve:'nieve',fome:'cae',fomenoche:'cae',templo:'pez',humedal:'pez',noche:'cae',luna:'cae',desierto:'pelusa'};a.kt=g.Q.tr||T[g.S.th]||'tronco'},
  step(a,dt){const ld=Math.max(...g.ps.map(p=>p.x));a.sp-=dt;a.pr=clamp((ld-a.x)/1500,0,1);if(a.sp<=0&&!a.ya){a.sp=Math.max(.5,.95-g.S.i*.009);const z=rnd()<.55?g.ps[0].z+rnd(-24,24):rz(),d=(5+g.S.i)*1.1;if(a.kt=='cae'){const x=clamp(g.ps[0].x+g.ps[0].vx*.7+rnd(-80,160),g.cam+60,g.cam+W-60);mark(x,zc(z),58,.75,(x,z)=>{g.shake=6;gx('boom');fxDust(x,z,7,260);area(null,x,z,58,30,d,{vy:-360,hy:90});for(const e of g.foes)if(e.hp>0&&!e.boss&&Math.abs(e.x-x)<62&&Math.abs(e.z-z)<34)hurtF(e,d*2.5,{src:null,x,vy:-420,hv:1})});g.later(.42,()=>g.shots.push({k:g.S.th=='lava'?'fuego':g.S.th=='noche'||g.S.th=='bosquen'?'meteorito':'piedra',own:'x',x,z:zc(z),y:-460,vx:0,vz:0,vy:1300,gr:0,fall:1,r:24,life:.36,d:0}))}
    else{const k=a.kt;g.shots.push({k,own:'f',src:null,x:g.cam+W+60,z:zc(z),y:k=='pez'?-10:0,vx:k=='barril'?-520:k=='pez'?-420:-400,vz:0,vy:k=='pez'?-560:0,gr:k=='pez'?900:0,r:32,d,life:5,ob:1,vyk:-260,bnc:k=='pez'||k=='barril'?1:0})}}
   if(a.fo<3&&a.pr>.2+a.fo*.28){a.fo++;entra(mezcla(2))}if(a.pr>=1)a.ya=1},fin:a=>a.ya,pista:a=>'¡Corre y esquiva las trampas!'},
};
/* director de la parte: activa el suceso que toca, sigue su avance y devuelve el color */
function dirParte(dt){const lead=Math.max(...g.ps.filter(p=>p.st!='dead').map(p=>p.x),0),a=g.ac;
  if(a){const D0=EV[a.k];a.t+=dt;if(!a.ok){if(D0.step)D0.step(a,dt);if(a.q.length&&vivos()<=(a.t<1?0:1)&&a.t>.2){entra(a.q.shift())}
      const f=!a.q.length&&(!D0.fin||D0.fin(a)),v=vivos();const p=a.pr!==undefined&&a.k!='j'?a.pr:clamp(((a.sal||0)-v)/Math.max(1,a.tot||1),0,1);if(!D0.libre)g.cfT=Math.max(g.cfT,(g.lock||0)+W*(.22+p*.74));else g.cfT=Math.max(g.cfT,lead);
      if(f&&v==0&&a.t>.8){a.ok=1;a.t=0;finSuceso(a)}}
    else if(a.t>.35){g.ac=null}return}
  if(g.sale)return;
  const e=g.ev[g.w];if(e){if(lead>=e.x){g.w++;g.ac=Object.assign(e,{t:0});const D0=EV[e.k];if(!D0.libre){g.lock=clamp(e.x-W*.5,g.minCam||0,Math.max(0,g.len-W));g.minCam=Math.max(g.minCam||0,Math.min(g.lock,g.cam))}D0.ini(e);const t=typeof D0.t=='string'?D0.t:null;if(t){fxBanner('',t)}if(e.k=='m')0}return}
  if(g.boss&&g.lock!=null)g.cfT=Math.max(g.cfT,g.lock+W*(.3+.72*(1-clamp(g.boss.hp/g.boss.max,0,1))));
  if(vivos()>0||g.boss)return;
  if(g.bosses.length){if(!g.b1&&!g.auto&&lead<g.len-W*.7)return;g.b1=1;g.lock=g.len-W;if(g.cam<g.len-W-6)return;g.minCam=g.lock;spawnBoss(g.bosses.shift());return}
  if(g.b1){g.cfT=g.len;if(g.foes.some(f=>f.dying&&!f.gone))return}
  else if(!g.auto&&lead<g.len-170)return;
  if(g.parte<partesDe(g.S0)-1)finParte();else win()}
function finSuceso(a){g.lock=null;g.goT=2.2;g.cfT=Math.max(g.cfT,g.cam+W+30);gx('ok');for(let i=0;i<14;i++)colorGota(g.cam+rnd(W),rnd(30,210),-rnd(40,200));
  for(const p of g.ps){addPw(p,8);if(p.st=='free'&&!p.atk&&p.y==0&&rnd()<.7)fest(p,pick(['brazo','baile','risa']),.9)}g.fiesta=2.2;g.ps[0].cd.lv<99&&g.ps.forEach(p=>gainXP(p,6+g.S.i*3))}
/* ---------- jaulas y aldeanos ---------- */
const PIELES=['teal','morado','naranja','verde','cafe','azul','arena','rosa','oliva','rojo','lila'],CABEZAS=['duck','tri','pachy','anky','sauro','raptor','chile','archeo'],ROPAS=[['#c9402f','#8f2627'],['#3b74d8','#26489c'],['#f6bf3c','#b9781f'],['#58a83a','#33702a'],['#7a3b9a','#4d2468'],['#38c7b6','#1d7f78'],['#f08a24','#b3551a']],GORROS=['chupalla','chullo',null,null,'boina',null,'chupalla'];
function aldeano(R,x,z,mira){const P=a=>a[R()*a.length|0],nom=P(ALD_N);return{k:'npc',ald:1,N:{n:nom,look:{...SK[P(PIELES)],head:P(CABEZAS),cloth:P(ROPAS),hat:P(GORROS),wear:P(['poncho','shirt','vest','apron','robe']),stripe:P(ROPAS)[0],tail:'smooth',eye:'kid',weap:null,nino:1},say:[],hit:P(['¡Oye, soy de los buenos!','¡Auch! ¡Al otro lado!','¡A mí no!'])},x,z,y:0,vy:0,ouch:0,hit:1,mira,hb:rnd(2,8),sc:.62+R()*.14}}
function golpeJaula(q,p,D0){if(q.abierta)return;q.hp-=D0.hv?2:1;q.sh=.3;gx('jaula');fxSpark(q.x,q.z,-90,'#ffe0a0',7);if(q.hp>0)return;q.abierta=1;q.broken=1;gx('madera');gx('yupi');g.shake=9;for(let i=0;i<14;i++)g.fx.push({k:'bit',x:q.x+rnd(-60,60),z:q.z+2,y:-rnd(150),vx:rnd(-340,340),vy:-rnd(150,520),l:rnd(.5,1),m:1,r:rnd(7,14),c:pick(['#8a5231','#b98a5a','#5d6673'])});for(let i=0;i<22;i++)colorGota(q.x,q.z,-80);
  save.lib=save.lib||{};const L=g.S.cu?{}:save.lib[g.S.i]=save.lib[g.S.i]||{},id=g.parte+'.'+q.a.i,nuevo=!g.S.cu&&!L[id];L[id]=1;if(!g.S.cu)RED.marca('lib',g.S.i,id);g.lib=(g.lib||0)+q.al.length;
  q.al.forEach((v,i)=>{v.x=q.x+(i?50:-30);v.z=q.z+6;v.y=-1;v.vy=-420;v.mv=[q.x+(i?150:-150)+rnd(-40,40),24];v.salta=1;v.dice=[pick(ALD_G),3.6];v.fel=1;g.props.push(v)});
  const p0=p;for(let i=0;i<(nuevo?8:3);i++)drop(q.x,q.z,'oro',2+(g.S.i/5|0));if(gem(7))for(const r of g.ps)r.hp=Math.min(r.s.hp,r.hp+r.s.hp*.15);
  if(nuevo){const n=libresTot();if(n%5==0){for(const r of g.ps)r.cd.pts++;toast('¡'+n+' jaulas abiertas!','Ganaste un punto para repartir')}else if(n%3==0)drop(q.x,q.z,pick(['pocion','completo','bomba']));else drop(q.x,q.z,pick(['sopaipilla','empanada']));for(const r of g.ps)gainXP(r,14+g.S.i*7);store()}}
function golpeTotem(q,p,D0){if(q.broken)return;q.hp-=D0.hv?2:1;q.sh=.25;gx('block');fxSpark(q.x,q.z,-90,'#d8a0ff',6);if(q.hp<=0){q.broken=1;gx('boom');g.shake=10;boomFx(q.x,q.z,-70);for(let i=0;i<16;i++)colorGota(q.x,q.z,-80);for(let i=0;i<4;i++)drop(q.x,q.z,'oro',2+(g.S.i/6|0))}}
function bostezo(q){gx('ooh');fxText(q.x,q.z,-190,'Aaaaah…','#c8d0ff',1.1);g.eff.push({z:q.z-1,t:0,life:.9,upd(o){const r=40+o.t*250;for(const p of g.ps)if(!o['h'+p.i]&&p.st=='free'&&p.y>-40&&!p.roll){const d=Math.hypot(p.x-q.x,(p.z-q.z)*2);if(d<r&&d>r-60){o['h'+p.i]=1;if(!p.block&&p.inv<=0){setHurt(p,'stn',.9);p.inv=1.2;fxText(p.x,p.z,-200,'Qué sueeeño…','#c8d0ff')}}}},dib:'bostezo',dv:{q}})}
/* los aldeanos miran la pelea y reaccionan */
function stepAld(q,dt){if(q.dice&&(q.dice[1]-=dt)<=0)q.dice=null;if(q.mv){const dx=q.mv[0]-q.x,dz=q.mv[1]-q.z,l=Math.hypot(dx,dz);if(l<8)q.mv=null;else{const v=Math.min(l/dt,q.vel||230);q.x+=dx/l*v*dt;q.z+=dz/l*v*dt;q.f=sgn(dx);q.ph=(q.ph||0)+dt*13}}
  if(Math.abs(q.x-g.cam-W/2)>W*.6)return;const p=g.ps[0];if(!q.mv)q.f=sgn(p.x-q.x);
  q.hum=g.won||g.fiesta>0||g.ps.some(p=>p.fest&&Math.abs(p.x-q.x)<260)?'fiesta':g.ay>0?'susto':p.combo>6?'viva':vivos()>3&&g.foes.some(e=>Math.abs(e.x-q.x)<120)?'miedo':q.fel?'viva':'calma';
  if((q.hum=='fiesta'||q.hum=='viva')&&q.y==0&&rnd()<dt*2.2){q.y=-1;q.vy=-330}
  q.hb-=dt;if(q.hb<=0&&!q.dice&&!g.boss){q.hb=rnd(5,12);const L={fiesta:VIVA,viva:VIVA,susto:SUSTO,miedo:MIEDO}[q.hum];if(L)q.dice=[pick(L),1.6]}}
/* aliado: la olla de Marite */
function hurtAliado(A,d){if(A.inv>0)return false;A.inv=.25;A.hp-=d;gx('madera');fxNum(A.x,A.z,-120,Math.round(d),'#ff9a8a');fxSpark(A.x,A.z,-60,'#ffb0a0',5);return true}
/* ---------- color ---------- */
const ARCO=['#ff5a5a','#ffb03a','#ffe95a','#6fd04a','#4ab4ff','#a06be0','#ff7ab0'];
function colorGota(x,z,y){if(g.fx.length>150)return;g.fx.push({k:'puff',x,z,y,vx:rnd(-170,170),vy:-rnd(60,300),l:rnd(.35,.8),m:.8,r:rnd(5,12),c:pick(ARCO)})}
/* fondo a color a la izquierda de la frontera y sin color a la derecha. Las capas grises vienen preparadas desde buildBg:
   mezclar la pantalla entera en cada cuadro era de lo más pesado en el celular. */
function drawGris(X,cam){if(g.cu){drawBg(X,cam,time);return} /* en los cuentos nadie se robó el color */
  g.cf=lerp(g.cf,g.cfT,1-Math.exp(-DT*3.2));const x0=g.cf-camR(),x=x0-VXd*(1-clamp(x0/W,0,1));if(x>W+40){drawBg(X,cam,time);return}
  if(x<-60){drawBg(X,cam,time,1);return}
  const e=[];for(let y=0;y<=H;y+=30)e.push([Math.max(-30,x)+Math.sin(y*.02+time*2.2)*9+Math.sin(y*.05-time*3)*5,y]);
  // corte recto y alineado al píxel (uno curvo es carísimo): la cinta de colores ondea encima y lo tapa por completo
  const m=X.getTransform(),x1=Math.round(m.e+(x-18)*m.a),zona=(a,b,gr)=>{X.save();X.setTransform(1,0,0,1,0,0);X.beginPath();X.rect(a,-60,b-a,cv.height+120);X.clip();X.setTransform(m);drawBg(X,cam,time,gr,a,b);X.restore()};
  if(x1>0)zona(-60,x1,0);zona(Math.max(-60,x1),cv.width+60,1);
  if(x>-20){X.save();X.globalAlpha=.9;X.lineWidth=6.5;ARCO.forEach((c0,i)=>{X.strokeStyle=c0;X.beginPath();for(const[a,y]of e)X.lineTo(a-i*6,y);X.stroke()});X.restore()}}
/* ---------- dibujo de jaulas, tótems y demás ---------- */
/* cada aldeano baila o respira en un ciclo de poses guardadas */
function drawAld(X,q){const s=q.sc||.7,h=q.tira>0?'tira':q.llora>0?'llora':q.eno>0?'enojo':q.hum,viv=h=='fiesta'||h=='viva',w0=h=='fiesta'?4.5:viv?9:2.6,CF=h=='fiesta'?18:viv?12:12;const t0=time+(q.des===undefined?q.des=q.x*.013:q.des),cu=q.mv?((q.ph||0)/(2*PI)*14|0)%14:Math.floor(t0*w0/(2*PI)*CF)%CF,ph=q.mv?cu/14*2*PI:0,t=q.mv?ph/2.6:cu/CF*2*PI/w0,b=Math.sin(t*(viv?9:2.6));if(!q.enj)shadow(X,q.x,q.z,50*s,q.y);climaAld(X,q,s,1);X.save();X.translate(q.x,q.z+q.y);X.scale(s*(q.f||1),s);
  const P0=q.mv?{tr:14,lx:-4+Math.cos(ph)*36,rx:6-Math.cos(ph)*36,ly:-Math.max(0,-Math.sin(ph))*24,ry:-Math.max(0,Math.sin(ph))*24,sx:-30,sy:-130+b*10,fx:46,fy:-130-b*10,jaw:26}:h=='fiesta'?FEST.baile(t):h=='viva'?{sx:-16,sy:-140+b*14,sa:-90,fx:44,fy:-140-b*14,jaw:28,an:0}:h=='tira'?{sx:60,sy:-120,sa:-20,fx:-30,fy:-90,jaw:30,tr:16,an:0}:h=='llora'?{hy:6,sx:22,sy:-120,fx:34,fy:-120,jaw:34+b*8,tr:-6,hr:-16,an:0}:h=='enojo'?{hy:b*2,sx:-40,sy:-54,sa:-150,fx:52,fy:-128+b*10,jaw:26+b*8,tr:9,an:0}:h=='susto'?{sx:14,sy:-100,sa:-60,fx:36,fy:-104,jaw:34,tr:-10,hr:-8,an:0}:h=='miedo'?{hy:12,sq:.5,sx:16,sy:-96,fx:34,fy:-96,jaw:14+b*6,hx:b*2,an:0}:{hy:b*2,sy:-60+b*2,jaw:7+b*2,an:0};
  const oj=q.eno>0&&!(q.llora>0)?'angry':q.enj?'wide':viv?'happy':h=='susto'||h=='miedo'?'susto':'kid';pinta(X,posea(q,'ald'+idLook(q.N.look),{...q.N.look,eye:oj},(q.mv?'mv':h)+oj+cu,pose(P0),q.mv?t:t*w0/2.6,s));X.restore();climaAld(X,q,s)}
const PROPX={
 jaula(X,q){for(const[i,v]of q.al.entries()){v.x=q.x+(q.al.length>1?(i?34:-34):0);v.z=q.z-4;v.enj=1;v.hum='miedo';v.sc=.6;drawAld(X,v)}X.save();X.translate(q.x+(q.sh>0?Math.sin(q.sh*60)*6:0),q.z);X.globalAlpha=1;fijo(X,'jaula',X=>duo(X,12,()=>{part(sm([[-94,4,1],[-96,-10,1],[96,-10,1],[94,4,1]]),'#7b5134','#5b3222');for(let i=-3;i<4;i++)part(limb([[i*28,-6],[i*28+Math.sin(i)*2,-160]],[5,5]),C.bo,C.bs,null,-1,-1,3);part(sm([[-100,-156,1],[-86,-176],[0,-190],[86,-176],[100,-156,1]]),'#7b5134','#5b3222');part(ell(0,-88,17,19),C.go,C.gd,()=>{dot(0,-92,5,INK);c.fillRect(-2.5,-92,5,12)})}));X.restore();if(q.hp<5)bar(X,q.x-40,q.z-206,80,9,q.hp/5,'#ffcf5a')},
 totem(X,q){const b=q.t>3.3?Math.sin(time*30)*3:0,o=q.t>3.3?18:6;X.save();X.translate(q.x+b+(q.sh>0?Math.sin(q.sh*60)*6:0),q.z);shadow(X,0,0,48);duo(X,12,()=>{part(sm([[-40,4,1],[-44,-60],[-40,-128],[-24,-150,1],[24,-150,1],[40,-128],[44,-60],[40,4,1]]),'#8d86a8','#5f587c',()=>{c.fillStyle='#6fa04a';c.beginPath();c.ellipse(-20,-146,30,9,0,0,7);c.fill()});for(const x of[-16,16])strokeP([[x-9,-108],[x,-102],[x+9,-108]],5,INK);part(ell(0,-64,18,8+o),'#3a2a4a','#2a1a3a',null,0,0,4)});X.restore();bar(X,q.x-36,q.z-172,72,8,q.hp/q.mx,'#d8a0ff')},
 pinata(X,q){const a=Math.sin(time*2.2)*.12+Math.sin(time*18)*q.sw*.25;shadow(X,q.x,q.z,60);X.save();X.translate(q.x,q.z-330);X.strokeStyle=INK;X.lineWidth=5;X.beginPath();X.moveTo(0,-300);X.lineTo(0,0);X.stroke();X.rotate(a);X.beginPath();X.moveTo(0,0);X.lineTo(0,160);X.stroke();X.translate(0,240);duo(X,12,()=>{part(sm([[-70,-40],[-20,-62],[50,-54],[78,-20],[70,24],[10,40],[-60,30],[-84,-4]]),'#ff7ab0','#c2407a',()=>{for(let i=0;i<7;i++){c.fillStyle=ARCO[i];c.fillRect(-90+i*26,-80,13,140)}});part(sm([[56,-40,1],[70,-90],[104,-92],[118,-66],[90,-50],[78,-14,1]]),'#ffd24a','#e0901f',()=>dot(94,-76,5,INK));for(const x of[-46,-16,20,48])part(limb([[x,26],[x+Math.sin(time*6+x)*6,64]],[8,5]),'#5ad0ff','#2f8ab0',null,0,0,3)});X.restore()},
 cofrex(X,q){shadow(X,q.x,q.z,84);X.save();X.translate(q.x,q.z);X.scale(1.5,1.5);duo(X,10,()=>{part(sm([[-50,2,1],[-52,-44,1],[52,-44,1],[50,2,1]]),'#7a3b9a','#4d2468');c.save();if(q.open){c.translate(0,-30);c.rotate(-.5);c.translate(-10,10)}part(sm([[-54,-42,1],[-48,-72],[0,-82],[48,-72],[54,-42,1]]),'#a06be0','#6a3a9a');c.restore();for(const x of[-34,34])part(limb([[x,2],[x,-44]],[6,6]),C.go,C.gd);part(ell(0,-42,12,13),C.go,C.gd,()=>dot(1,-40,4,INK))});X.restore()},
};
function drawAliado(X,A){shadow(X,A.x,A.z,84);X.save();X.translate(A.x-86,A.z-2);X.scale(.78,.78);rig(X,LOOKS.marite,pose({jaw:20+Math.sin(time*9)*10,fx:58,fy:-96+Math.sin(time*10)*16,sx:20,sy:-120+Math.sin(time*10)*14,hy:Math.sin(time*6)*3}),time);X.restore();X.save();X.translate(A.x+(A.inv>0?Math.sin(time*70)*5:0),A.z);duo(X,12,()=>{for(const x of[-34,0,34])part(limb([[x,6],[x*.6,-22]],[8,8]),'#7b5134','#5b3222');part(sm([[-22,-20,1],[-16,-44-Math.sin(time*12)*8],[0,-26],[14,-50-Math.sin(time*15)*6],[24,-20,1]]),'#ff9a3a','#e0501f',null,0,0,3);part(sm([[-66,-88,1],[-58,-40],[-30,-26],[30,-26],[58,-40],[66,-88,1]]),'#5d6673','#3c434f');part(ell(0,-88,68,16),'#ffb84a','#d8801f',()=>{for(let i=0;i<5;i++){c.beginPath();c.ellipse(-44+i*22,-88+Math.sin(time*3+i)*4,13,6,0,0,7);c.fillStyle='#f0a83a';c.fill();c.lineWidth=2;c.strokeStyle='#a85a1a';c.stroke()}})});X.restore();bar(X,A.x-60,A.z-140,120,13,A.hp/A.mx,'#6fd04a')}
/* dibujos de los efectos de este archivo: van aparte y por nombre para que también se vean en los otros aparatos de la sala */
DIB.bostezo=(X,o,{q})=>{X.save();X.translate(q.x,q.z);X.scale(1,.5);X.globalAlpha=1-o.t/.9;X.lineWidth=14;X.strokeStyle='#c8d0ff';X.beginPath();X.arc(0,0,40+o.t*250,0,7);X.stroke();X.lineWidth=4;X.strokeStyle='#6a5a9a';X.stroke();X.restore()};
