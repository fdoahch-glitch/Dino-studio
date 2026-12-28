'use strict';
/* Los cuentos de Fernando: se abren al terminar el juego, se leen en un minuto y se juegan enteros.
   Mientras juegas, Fernando sigue contando y cada frase cambia algo. g.cu es el narrador de la parte:
   L giros por contar, q en espera, now el que se está contando, ini a qué hora empezó cada suceso.
   g.tw es la locura que puso Fernando (la misma de Cuento Loco) y Game.cineB los segundos de película antigua.
   Es de este equipo: no se juega en sala. */
const CUE_ID=Object.keys(CUENTOS),cuentosAbre=()=>top0('pr')>=36;
const cuentoDe=id=>(save.cue||{})[id]||{n:0,v:0};
function cuentoS(id){const C=CUENTOS[id],Q=C.p[0];return{i:C.i,w:C.w,n:C.n,th:Q.th,mix:Q.mix,boss:C.boss,cu:id,sec:[],npc:[],ob:null}}
function cuentoJuega(id,cero){const C=cuentoDe(id);Game.ins=false;Game.go(cuentoS(id),false,cero?0:Math.min(C.n||0,CUENTOS[id].p.length-1))}
function cuentoGuarda(n){const id=g.S0.cu;save.cue={...save.cue,[id]:{...cuentoDe(id),n}};store()}
function cuentoSale(){Game.mode='menu';Game.banner=Game.vs=Game.pag=null;Game.paused=false;Snd.music('menu');UI.cu=g.S0.cu;store();go2('cuento')}
/* 'suceso.segundos|texto>efecto:dato|texto' */
const giroLee=s=>{const[a,...L]=s.split('|'),[e,t]=a.split('.');return{e:e=='J'?'J':+e,t:+t,L:L.map(q=>{const[x,f]=q.split('>');return{t:x,f:f||null}})}};
function cuentoParte(Q){SUELO=Q.su?THEMES[Q.su].g:null;scBg=null;g.tw=null;g.cineB=0;g.cu={L:Q.g.map(giroLee),q:[],now:null,ini:{},t:0,sil:0}}
/* el jefe también puede hacer hablar a Fernando */
function narra(t){const K=g.cu;if(!K)return;if(K.now&&K.now.j)K.now.L.push({t});else K.now={j:1,L:[{t}],i:0,t:0}}
/* una frase que corrige a la anterior la deja tachada */
const corrige=t=>/^(…no|No,|¿O sí|Tampoco|En realidad|Perdón|Era un calcetín|Falsa)/.test(t);
const V_LEE=36,dura=t=>t.length/V_LEE+2.2+t.length*.045;
function stepCuento(dt){const K=g.cu;if(!K||g.won||g.over||g.sale){if(K&&(g.won||g.over))K.now=null;return}K.t+=dt;if(g.tw&&(pasoLocura(g.tw,dt),(g.tw.fin-=dt)<=0)){g.tw=null}if(g.cineB>0)g.cineB-=dt;
  if(!g.nEv)K.ini[0]=0;else for(let i=0;i<g.w;i++)if(K.ini[i]===undefined)K.ini[i]=K.t;if(g.boss&&!g.ent&&K.ini.J===undefined)K.ini.J=K.t;
  K.L=K.L.filter(G=>{const a=K.ini[G.e];if(a===undefined||K.t-a<G.t)return true;K.q.push(G);return false});
  if(g.cut>0||g.ent||Game.vs)return;const N=K.now;
  if(!N){if(K.sil>0){K.sil-=dt;return}if(K.q.length&&!Game.banner&&g.lat.length<40){K.now={...K.q.shift(),i:0,t:0};gx('pagina')}return}
  const l=N.L[N.i];N.t+=dt/(g.slow>0?.35:1);const x=N.i&&corrige(l.t)?.75:0;
  if(!l.ya&&N.t>=x+l.t.length/V_LEE*.8){l.ya=1;if(l.f)giro(l.f)}
  if(N.t>x+dura(l.t)){if(N.i<N.L.length-1){N.i++;N.t=0}else{K.now=null;K.sil=1}}}
const giro=s=>{const[k,d='']=s.split(/:(.*)/),A=d.split(/[,:]/);const f=GIRO_F[k];if(f)f(...A)};
const vivosN=()=>g.foes.filter(e=>e.hp>0&&!e.hid&&!e.boss&&!(e.cau>0)&&e.st!='dying');
const giroD=()=>g.ps[0].s.dmg;
/* cambia a un enemigo por otro en el mismo lugar */
function transforma(e,t,mini){const v=e.hp/e.max,n=mini?mkMini(t,mini,e.x,e.z,.8):mkFoe(t,e.x,e.z);n.hp=n.max*Math.max(mini?.5:.3,v);n.f=e.f;n.stn=.6;if(mini&&t=='quesito'){n.sc=.62;n.w0=22;n.h=84}e.gone=1;g.foes=g.foes.filter(q=>q!==e);if(g.ac&&g.ac.jefe===e)g.ac.jefe=n;nubes(e.x,e.z,-70,mini?14:6,['#d8b0ff','#fff','#ffe95a'],260,mini?24:15);return n}
const cEst=(k,s)=>{if(g.est){if(!g.est.fin){g.est.fin=.01;saleEst()}g.props=g.props.filter(q=>q.k!='farol'&&q.k!='cascote')}g.est={k,a:k,t:0,sp:2,cal:0,fin:0,x:W/2,L:[],n:0,w:0,loco:1,has:+s||14};entraEst(k);g.est.sp=1.6};
const GIRO_F={
 cl(k=''){const C=CLI;C.ant=C.cl;C.cl=k;C.t=0;C.ra=0;g.cl=k;if(g.est&&g.est.h0!==undefined)g.est.h0=k.includes('h')?1:0;else g.hielo=k.includes('h')?1:0;if(g.est&&g.est.g0!==undefined)g.est.g0=k.includes('e')?.55:1;else g.grav=k.includes('e')?.55:1;gx('magic');fxRing(g.cam+W/2,110,420,'#d8b0ff')},
 lugar(s){const[t,su]=s.split('/');gx('pagina');for(const p of g.ps)p.inv=Math.max(p.inv,1.3);g.eff.push({z:9000,t:0,life:.95,dib:'hojaPasa',dv:{}});g.later(.42,()=>{SUELO=su?THEMES[su].g:null;scBg=null;g.S.th=t;buildBg(t);g.shake=8;for(const e of vivosN()){e.stn=1.1;if(e.y==0&&!e.fly){e.y=-1;e.vy=-300}}})},
 tw(k,s){g.tw={tw:k,bt:.6,fin:+s};gx('magic');if(['gigante','enano','apuro','disfraz'].includes(k))for(const e of vivosN()){const v=e.hp/e.max;locoFoe(e,k);e.max=e.hp;e.hp*=v;nubes(e.x,e.z,-60,5,['#d8b0ff','#fff'],200,14)}fxRing(g.ps[0].x,g.ps[0].z,360,'#d8b0ff')},
 est(k,s){cEst(k,s);g.shake=10;gx('boom')},
 finest(){if(g.est&&!g.est.fin){g.est.has=g.est.t;gx('ok')}},
 mas(t,n){n=Math.min(+n,10-vivos());if(n>0)entra(Array(n).fill(t));gx('grito')},
 mini(t,n){const e=mkMini(t,n,g.cam+W+90,126,.6);g.cu.m=e;gx('roar');e.narr=1},
 muda(t,n){let e=g.cu.m;if(!e||e.hp<=0||e.gone)e=vivosN().find(q=>q.mini)||vivosN()[0];if(!e){GIRO_F.mini(t,n);return}g.cu.m=transforma(e,t,n);gx('magic');gx('plop');fxText(e.x,e.z,-230,'¡PLOP!','#d8b0ff',1.2)},
 todos(t){g.S.mix=[t,t,g.S.mix[0]];preparar();gx('magic');for(const e of vivosN())if(!e.mini&&!e.llave)transforma(e,t)},
 copia(){gx('magic');const L=vivosN().filter(e=>!e.mini&&!e.llave).slice(0,4);for(const e of L){const n=mkFoe(e.type,clamp(e.x+90*(e.x>g.cam+W/2?-1:1),g.cam+40,g.cam+W-40),zc(e.z+rnd(-30,30)));n.stn=.5;nubes(n.x,n.z,-60,6,['#9af0ff','#fff'],200,15)}if(!L.length)entra(mezcla(3))},
 borra(){gx('ooh');const s=g.ps[0].x>g.cam+W/2?-1:1,o={z:8000,t:0,life:1.5,hs:new Set(),dib:'goma',dv:{s},upd(o){const x=g.cam+W/2+s*(o.t/1.5*2-1)*(W/2+170);for(const e of vivosN())if(!o.hs.has(e)&&Math.abs(e.x-x)<130){o.hs.add(e);hurtF(e,e.max*(e.mini?.25:.8),{src:g.ps[0],hv:1,vy:-420,kb:300,x:x-s*60})}if(rnd()<.6)fxDust(x,rnd(40,210),1,160)}};g.eff.push(o)},
 dedo(){const L=vivosN(),e=L.sort((a,b)=>cercaN(b)-cercaN(a))[0],x=clamp(e?e.x:g.cam+W*.6,g.cam+160,g.cam+W-160),z=e?e.z:120;gx('ooh');g.eff.push({z:z+6,t:0,life:1.9,dib:'dedote',dv:{x,z}});g.later(.85,()=>{g.shake=26;gx('boom');fxRing(x,z,230,'#ffe0a0');fxDust(x,z,16,420);cerca(x,z,190,90,q=>{if(!q.boss)hurtF(q,giroD()*7,{src:g.ps[0],hv:1,vy:-640,kb:180,x})})})},
 regalo(...L){gx('yupi');L.forEach((k,i)=>g.later(i*.25,()=>{const p=g.ps[i%g.ps.length];g.pick.push({k,x:clamp(p.x+rnd(-120,160),g.cam+80,g.cam+W-120),z:zc(p.z+rnd(-30,30)),y:-560,vy:0,vx:0,t:0})}))},
 oro(){gx('yupi');const x=clamp(g.ps[0].x+150,g.cam+100,g.cam+W-100);for(let i=0;i<16;i++)g.later(i*.05,()=>drop(x+rnd(-90,90),rz(),'oro',3+(g.S.i/4|0)))},
 montura(m){g.props.push(montura(m,g.cam+W*.7,120))},
 duerme(s){slowmo(+s);gx('risa');for(let i=0;i<4;i++)g.later(i*.22,()=>fxText(g.cam+W*(.3+rnd(.5)),60+rnd(100),-150-rnd(80),'Zzz','#c8d8ff',1.4))},
 desmaya(){for(const e of vivosN()){e.stn=e.mini?1.2:2.8;fxText(e.x,e.z,e.y-e.h-26,pick(['¡Puaj!','¡Uf!','Zzz','¡Ay, mamita!']),'#c8f08a',1.1)}gx('peo')},
 tos(){g.shake=24;gx('boom');for(const e of vivosN())if(e.y==0)hurtF(e,Math.min(e.hp*.12,giroD()),{src:null,vy:-560,kb:40,x:e.x+rnd(-9,9)});for(let i=0;i<9;i++)g.fx.push({k:'puff',x:g.cam+rnd(W),z:rz(),y:-rnd(20,60),vx:rnd(-80,80),vy:-rnd(80,200),l:.7,m:.7,r:rnd(8,20),c:'#e8d8b0'})},
 crece(){const p=pick(g.ps.filter(p=>p.st!='dead'));p.big=Math.max(p.big||0,14);gx('lvl');fxRing(p.x,p.z,300,'#8fe04a')},
 cine(s){g.cineB=+s;gx('pagina')},
 musica(k){Snd.music(k)},
 lluvia(k,n){for(let i=0;i<+n;i++)g.later(.2+i*.62,()=>{const p=pick(g.ps),z=zc(i%2?p.z:rz());gx('madera');g.shots.push({k,own:'f',src:null,x:g.cam+W+70,z,y:0,vx:-470,vz:0,vy:0,gr:0,r:32,d:(5+g.S.i)*.9,life:5,ob:1,vyk:-260,bnc:0})})},
 micro(){pasaMicro(pick(g.ps).z,rnd()<.5?1:-1,(5+g.S.i)*1.1)},
};
const cercaN=e=>g.foes.filter(q=>q.hp>0&&Math.abs(q.x-e.x)<190&&Math.abs(q.z-e.z)<90).length;
Object.assign(DIB,{
 /* la hoja que cruza la pantalla cuando Fernando se cambia de página */
 hojaPasa(X,o){const e=v=>v*v*(3-2*v),t=o.t,a=e(clamp(t/.4,0,1)),b=e(clamp((t-.5)/.4,0,1)),x0=g.cam+W*(1-a)-60*a,x1=g.cam+W*(1-b)+60-120*b;if(x1<=x0)return;X.save();X.translate(0,-GY);const p=poly([x0+50,-20],[x1+50,-20],[x1,H+20],[x0,H+20]);X.fillStyle='#fff6da';X.fill(p);X.clip(p);X.fillStyle='#d8c79a';for(let y=70;y<H;y+=38)X.fillRect(x0+50,y,Math.max(0,x1-x0-60)*(y%76?.9:.7),5);X.fillStyle='#e6cf98';X.fillRect(x0-10,-20,46,H+40);X.restore();X.lineWidth=7;X.strokeStyle=INK;X.save();X.translate(0,-GY);X.stroke(p);X.restore()},
 /* goma de borrar gigante */
 goma(X,o,{s}){const k=o.t/o.life,x=camR()+W/2+s*(k*2-1)*(W/2+170),y=20+Math.sin(o.t*26)*70;X.save();X.translate(x,y);X.rotate(-.35*s+Math.sin(o.t*26)*.08);fijo2(X,'goma',-150,-130,300,260,()=>{part(rec(-120,-62,240,124,20),'#ff9ac8','#d8609a',()=>{c.fillStyle='#fff6';c.fillRect(-120,-50,240,16)});part(rec(-46,-68,172,136,8),'#5a8ad8','#34549a',()=>{c.fillStyle='#fff';c.fillRect(-46,-22,172,12);c.fillRect(-46,8,172,12)})});X.restore()},
 /* el dedo de Fernando aplasta una miga */
 dedote(X,o,{x,z}){const t=o.t,y=t<.6?-620+Math.sin(t*9)*14:t<.85?-620*(1-Math.pow((t-.6)/.25,2)):t<1.25?0:-700*Math.pow((t-1.25)/.6,2);X.globalAlpha=.3;X.fillStyle='#000';X.beginPath();X.ellipse(x,z,60+Math.max(0,y+620)*.14,22+Math.max(0,y+620)*.04,0,0,7);X.fill();X.globalAlpha=1;X.save();X.translate(x,z+y);fijo2(X,'dedote',-190,-760,420,780,()=>{const p=LOOKS.fernando.skin||LOOKS.fernando.sk||['#e8b088','#b87a54'];
   part(sm([[60,-380,1],[70,-760,1],[220,-760,1],[190,-400,1]]),'#fff6e0','#d3c5a4',null,-6,0,6);part(sm([[-70,-430],[-96,-330],[-70,-250],[40,-232],[150,-260],[196,-350],[170,-430],[60,-470]]),p[0],p[1],null,-8,-8,7);
   for(const[a,b]of[[60,-250],[112,-262],[156,-290]])part(sm([[a-30,b-60],[a-34,b],[a-8,b+32],[a+20,b+10],[a+24,b-56]]),p[0],p[1],null,-6,-4,6);
   part(sm([[-84,-320,1],[-62,-120],[-50,-18],[-16,2],[22,-16],[30,-120],[36,-300,1]]),p[0],p[1],()=>{c.fillStyle='#ffe6d4';c.fill(sm([[-34,-64],[-30,-14],[-12,-6],[8,-16],[12,-64],[-10,-74]]));c.lineWidth=5;c.strokeStyle=p[1];for(const y of[-190,-176,-300]){c.beginPath();c.moveTo(-46,y);c.quadraticCurveTo(-14,y+12,18,y);c.stroke()}},-8,0,7)});X.restore()},
});
/* ---------- en la pantalla ---------- */
function cuentoHud(X){const K=g.cu,Q=g.S0;
  if(g.cineB>0){const k=Math.min(1,g.cineB,K.t);X.save();X.globalCompositeOperation='saturation';X.globalAlpha=k;X.fillStyle='#808080';X.fillRect(0,0,W,H);X.globalCompositeOperation='multiply';X.fillStyle='#f0dcb8';X.fillRect(0,0,W,H);X.globalCompositeOperation='source-over';X.fillStyle='#fff';X.globalAlpha=k*.35;for(let i=0;i<3;i++){const f=(time*12|0)*7+i*31;X.fillRect(f*137%W,0,2,H)}X.fillStyle='#120c08';X.globalAlpha=k;X.fillRect(0,0,W,16);X.fillRect(0,H-16,W,16);X.restore()}
  if(g.ps.length==1)txt(X,'Capítulo '+(g.parte+1)+' de '+partesDe(Q),14,120,17,'#fff','left',{b:1,lw:4});
  const N=K.now;if(!N||g.ent||Game.vs||g.cut>0||g.won)return;let l=N.L[N.i],pre=N.i?N.L[N.i-1].t:'',cor=N.i&&corrige(l.t),ta=0,s=l.t,n=N.t*V_LEE;
  if(cor){if(N.t<.75){s=pre;ta=clamp(N.t/.45,0,1);n=999}else n=(N.t-.75)*V_LEE}
  const fin=N.i==N.L.length-1?clamp((dura(l.t)+(cor?.75:0)-N.t)/.25,0,1):1,ent=N.i?1:clamp(N.t/.22,0,1),v=Math.min(fin,ent),w=clamp(W-560,460,760),x=g.ps.length>1?W/2-w/2:Math.max(W/2+20-w/2,358),y=116-(1-v)*30;
  X.save();X.globalAlpha=v;X.translate(x,y);X.fillStyle='#0003';X.fill(poly([6,10],[w+4,6],[w+10,70],[2,74]));const p=poly([0,3],[w*.3,0],[w*.62,4],[w,0],[w+5,30],[w,66],[w*.7,63],[w*.35,67],[4,64],[-4,34]);X.fillStyle='#fff6da';X.fill(p);X.lineWidth=5;X.strokeStyle=INK;X.stroke(p);
  const hab=n<s.length,b=hab?Math.abs(Math.sin(time*13))*5:0;X.drawImage(portrait('h_fernando',LOOKS.fernando),-44,-18-b,92,92);
  const t=s.slice(0,Math.ceil(n));let f=27;X.font=FT(f,'');const m=X.measureText(s).width;const mx=w-76;if(m>mx)f=Math.max(20,f*mx/m);txt(X,t,60,34,f,'#5b2a16','left',{b:1,flat:1,max:mx});
  if(ta>0){X.font=FT(f);const lw=Math.min(mx,m*f/27);X.lineWidth=6;X.lineCap='round';X.strokeStyle='#e8413a';X.beginPath();X.moveTo(56,37);const L=lw*ta;for(let q=0;q<=8;q++)X.lineTo(56+L*q/8,35+(q%2?4:-4));X.stroke()}X.restore()}
/* ---------- el final del cuento ---------- */
function cuentoFin(){const id=g.S0.cu,Q=CUENTOS[id],o=cuentoDe(id),nv=!o.v,oro=nv?1500:500;Game.mode='menu';Game.banner=Game.vs=null;Snd.music('menu');save.cue={...save.cue,[id]:{...o,n:0,v:(o.v||0)+1}};if(nv){save.weaps[Q.arma]=1;save.nw={...save.nw,[Q.arma]:1}}for(const p of g.ps)p.cd.oro+=oro;UI.fin={id,nv,oro,ps:g.ps.map(p=>({xp:p.xpG|0,o:p.goldG|0}))};if(CUE_ID.every(k=>cuentoDe(k).v))award('cuentos');store();go2('cuentofin')}
SCR.cuentofin=X=>{const F=UI.fin;if(!F){go2('cuentos');return}const Q=CUENTOS[F.id],h=HERO[Game.hid];scene(Q.p[0].th);drawBg(X,300,time);dim(X,.4);title(X,'Colorín, colorado');
  X.save();X.translate(0,GY);dino(X,h.look,W*.17,130,1.05*(h.look.scale||1),{p:{sx:-10,sy:-140+Math.sin(time*6)*6,sa:-50,jaw:26,hy:-Math.abs(Math.sin(time*6))*10}});X.restore();
  const x=W*.33,w=W-x-26;plank(X,x,88,w,382,'#fff6da','#d8bd84',20);X.save();X.beginPath();X.rect(x+8,96,190,366);X.clip();X.translate(x+100,452);X.scale(.98,.98);rig(X,{...LOOKS.fernando,weap:null},pose({jaw:8+Math.abs(Math.sin(time*9))*12,fx:54,fy:-96+Math.sin(time*5)*8,hy:Math.sin(time*3)*2}),time);X.restore();
  const tx=x+206+(w-226)/2,tw=w-240;let y=118;for(const[i,s]of Q.fin.entries()){X.globalAlpha=clamp(UI.t*1.4-i*1.1,0,1);const n=para(X,s,tx,y,25,tw,'#5b2a16','center',{b:1,flat:1});y+=n+12}X.globalAlpha=1;
  y=Math.max(y+8,300);if(F.nv){weapIcon(X,Q.arma,tx-tw*.5+44,y+52,.72);txt(X,'Fernando te regaló',tx+34,y+22,21,'#c0701f','center',{b:1,flat:1});txt(X,WEAPONS[Q.arma].n,tx+34,y+52,29,'#c0392b','center',{flat:1,max:tw-100});txt(X,'Está en Mi Perfil, en Armas',tx+34,y+80,18,'#7b4a34','center',{b:1,flat:1})}else txt(X,'Otra vez, otra vez, otra vez',tx,y+44,24,'#c0701f','center',{b:1,flat:1,max:tw});
  txt(X,'+'+F.oro+' de oro · +'+F.ps[0].xp+' de experiencia',tx,440,21,'#7b4a34','center',{b:1,flat:1,max:tw+20});UI.def='ok';if(btn(X,'ok',W/2-170,490,340,78,'Volver a los cuentos',{c:'v',n:31})||UI.back){UI.fin=null;go2('cuentos')}};
/* ---------- los libros ---------- */
/* la tapa se dibuja una vez con el lugar, un personaje y el dino */
const TAPA={},tapaVer={queso:[['quesero',250,120,1],['quesito',318,150,.62]],micro:[['pasajero',250,120,1],['alien',330,150,.8]],sueno:[['oveja',250,120,1],['calcetin',326,150,.8]]};
function tapaCuento(id){const k=id+(save.hid||'');if(TAPA[k])return TAPA[k];if(TAPA.f==time)return null;TAPA.f=time;const s=lienzo(520,400),Y=s.getContext('2d'),a=SUELO,Q=CUENTOS[id].p[0];SUELO=null;buildBg(Q.th);SUELO=a;scBg=null;Y.save();Y.scale(.72,.72);Y.translate(-40,-40);drawBg(Y,240,0);Y.translate(0,GY);
  dino(Y,HERO[save.hid||'chile'].look,190,150,1.02,{p:{sx:-10,sy:-140,sa:-60,jaw:24}});for(const[t,x,z,e]of tapaVer[id])dino(Y,LOOKS[FOES[t].look||t],x*1.72,z,e*1.05,{f:-1,p:{jaw:20,sx:-30,sy:-110,sa:-120}});Y.restore();return TAPA[k]=s}
const candado=(X,x,y,s=1)=>{X.save();X.translate(x,y);X.scale(s,s);duo(X,9,()=>{part(limb([[-20,-6],[-21,-34],[0,-52],[21,-34],[20,-6]],[7,7,7,7,7]),'#cfd8e2','#8593a8');part(rec(-34,-14,68,54,10),'#ffcf4a','#c98a1f',()=>{c.fillStyle=INK;c.beginPath();c.arc(0,8,8,0,7);c.fill();c.fillRect(-4,8,8,20)})});X.restore()};
function pestanas(X,cu){const w=300,y=80;if(btn(X,'pe',W/2-w-6,y,w,50,'Escenas',{c:cu?'g':'a',n:26})&&cu){go2('hist');return 1}if(btn(X,'pc',W/2+6,y,w,50,'Cuentos de Fernando',{c:cu?'a':'g',n:26})&&!cu){go2('cuentos');return 1}
  if(!cu&&cuentosAbre()&&!save.cue)punto(X,W/2+w,y+6);return 0}
SCR.cuentos=X=>{scene('fome');drawBg(X,300,time);dim(X,.4);title(X,'Historia');if(backBtn(X,'title'))return;const ab=cuentosAbre(),nv=CUE_ID.filter(k=>cuentoDe(k).v).length;txt(X,nv+' de 3 leídos',W-30,46,28,'#fff','right');if(pestanas(X,1))return;
  const gw=18,w=Math.min(380,(W-60-gw*2)/3),h=380,x0=W/2-(w*3+gw*2)/2;UI.def='q'+CUE_ID[0];
  for(const[i,id]of CUE_ID.entries()){const Q=CUENTOS[id],C=cuentoDe(id),T=tapaCuento(id);
    if(btn(X,'q'+id,x0+i*(w+gw),146,w,h,'',{c:'m',r:14,draw(X,w,h){X.save();X.beginPath();X.roundRect(-w/2+4,-h/2+4,w-8,h-12,10);X.clip();X.fillStyle=Q.col[1];X.fillRect(-w/2,-h/2,w,h);X.fillStyle=Q.col[0];X.fillRect(-w/2+26,-h/2,w,h);X.fillStyle='#0002';X.fillRect(-w/2+26,-h/2,7,h);
        const ax=-w/2+48,aw=w-68,ah=h*.5;X.save();X.beginPath();X.roundRect(ax,-h/2+22,aw,ah,12);X.clip();if(T){const k=Math.max(aw/520,ah/400)*1.02;X.drawImage(T,ax+aw/2-260*k,-h/2+22+ah-400*k+8,520*k,400*k)}if(!ab){X.fillStyle='#1b1030b0';X.fillRect(-w/2,-h/2,w,h)}X.restore();X.lineWidth=6;X.strokeStyle=INK;X.beginPath();X.roundRect(ax,-h/2+22,aw,ah,12);X.stroke();X.restore();
        const cx=11;if(!ab)candado(X,cx,-h/2+22+ah/2+8,1.25);para(X,Q.n,cx,h*.5-h*.36,30,w-74,'#fff','center',{});txt(X,ab?C.v?C.n?'Vas en el capítulo '+(C.n+1):'Leído · Se puede repetir':C.n?'Vas en el capítulo '+(C.n+1)+' de '+Q.p.length:'Nuevo':'Termina el juego',cx,h/2-34,20,ab?'#ffe95a':'#fff','center',{b:1,lw:5,max:w-60})}})){
      if(!ab){toast('Fernando lo tiene guardado','Termina las 36 etapas para abrirlo');gx('no');return}UI.cu=id;gx('pagina');go2('cuento');return}}
  txt(X,ab?'Elige un cuento. Fernando lo inventa mientras juegas.':'Fernando los contará cuando derrotes al Brujo Fome.',W/2,562,22,'#ffe3a0','center',{b:1})};
SCR.cuento=X=>{const id=UI.cu;if(!id||!cuentosAbre()){go2('cuentos');return}const Q=CUENTOS[id],C=cuentoDe(id),T=tapaCuento(id);scene('fome');drawBg(X,300,time);dim(X,.45);if(backBtn(X,'cuentos'))return;
  const x=176,w=W-206,y=22,h=H-44;plank(X,x-14,y-6,w+28,h+12,Q.col[1],'#3a2412',22);hojaPapel(X,x,y+6,w/2-6,h-12);hojaPapel(X,x+w/2+6,y+6,w/2-6,h-12);X.fillStyle='#0002';X.fillRect(x+w/2-8,y+6,16,h-12);
  const lw=w/2-60,lh=h-190,lx=x+27;X.save();X.beginPath();X.roundRect(lx,y+34,lw,lh,14);X.clip();X.fillStyle=Q.col[0];X.fillRect(lx,y+34,lw,lh);if(T){const k=Math.max(lw/520,lh/400);X.drawImage(T,lx+lw/2-260*k,y+34+lh-400*k,520*k,400*k)}X.restore();X.lineWidth=6;X.strokeStyle=INK;X.beginPath();X.roundRect(lx,y+34,lw,lh,14);X.stroke();
  const cx=lx+lw/2;para(X,Q.n,cx,y+lh+68,33,lw,'#c0392b','center',{flat:1});txt(X,Q.p.length+' capítulos y un jefe',cx,y+h-34,20,'#8a5a34','center',{b:1,flat:1});
  const rx=x+w/2+6+(w/2-6)/2,rw=w/2-70;let ty=y+62;for(const[i,s]of Q.lee.entries()){X.globalAlpha=clamp(UI.t*2-i*.8,0,1);const n=para(X,s,rx,ty,W>1150?29:26,rw,INK,'center',{b:1,flat:1});ty+=n+16}X.globalAlpha=1;
  const bw=Math.min(rw,340),bx=rx-bw/2,by=y+h-(C.n?174:112);UI.def='ok';if(btn(X,'ok',bx,by,bw,76,C.n?'Seguir':C.v?'Jugar otra vez':'Jugar',{c:'v',n:36,sub:C.n?'Capítulo '+(C.n+1)+' de '+Q.p.length:undefined,dy:C.n?-9:0})){cuentoJuega(id);return}
  if(C.n&&btn(X,'cero',bx,by+86,bw,56,'Desde el principio',{c:'g',n:25}))cuentoJuega(id,1)};
