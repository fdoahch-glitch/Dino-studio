'use strict';
/* El clima de Chile, de Arica a la Antártica. Cada parte de una etapa dice su hora y su clima (letras en capitulos.js).
   Llega de a poco mientras se avanza y es solo ambiente: lo único que afecta la pelea sigue siendo el viento (v) y el hielo (h). */
const TECHADO=new Set(['fiesta','cueva','fabrica','nave','arena','templo','hielo','fome']);
const ARENOSO=new Set(['desierto','noche','guerra','torre','techo','tamarugal','molino','quebrada','salar','altiplano','pampa','arena']);
/* tono que pone cada clima sobre la pantalla, y cuánto */
const TINTE={a:['#ff9ac8',.13],t:['#ff7a2a',.17],n:['#1a1a6a',.22],b:['#e8eef4',.16],k:['#efe6d6',.2],y:['#4a6a8a',.12],l:['#2a4a7a',.2],T:['#1c2c58',.32],w:['#dce8f8',.12],c:['#ffb040',.09]};
const CLI={id:'',cl:'',ant:'',t:0,th:'',ra:0,rx:0,rs:null,so:0,sg:5};
/* avance de la parte: por dónde va el grupo, o cuánto lleva si es de aguantar */
const avanza=()=>g.auto&&g.dur>0?1-g.dur/(g.plat?g.dur0:62):g.auto?1:clamp(g.cam/Math.max(1,g.len-W),0,1);
function miraClima(){const S0=''+(g.S.cu||g.S.i),id=S0+'.'+g.parte,C=CLI;if(C.id!=id){const sig=C.id.split('.')[0]==S0&&!TECHADO.has(C.th);C.ant=sig?C.cl:'';C.id=id;C.cl=g.cl||'';C.th=g.S.th;C.t=0;C.ra=0;C.sg=rnd(3,7)}C.t+=DT}
/* fuerza de un clima ahora mismo, de 0 a 1 */
function fuerza(k){const C=CLI,si=C.cl.includes(k),an=C.ant.includes(k);if(!si&&!an||g.S.arena)return 0;if(TECHADO.has(g.S.th)&&!'atnbve'.includes(k))return 0;
  const p=Math.max(avanza()*1.7,C.t/40);return si?an?1:clamp(.3+p,0,1):clamp(1-C.t/9,0,1)}
/* cuánto sol pasa para los rayos de luz */
const solClima=()=>{const C=g.cl||'';if(TECHADO.has(g.S.th))return/[bn]/.test(C)?.45:1;let s=1-Math.max(fuerza('l'),fuerza('T'),fuerza('k'),fuerza('y')*.8,fuerza('w')*.7);if(/[bn]/.test(C))s*=.45;return s<.04?0:s*(C.includes('c')?1.25:1)};
const llueve=()=>g&&g.S&&!g.S.arena?Math.max(fuerza('l'),fuerza('T'),fuerza('y')*.6):0;
/* ---------- lo que va en el suelo, debajo de los personajes ---------- */
let TELA=null;
function climaSuelo(X){miraClima();const ll=Math.max(fuerza('l'),fuerza('T')),ni=fuerza('w'),ca=fuerza('c'),cam=g.cam+g.scroll,agua=bgT.g.t=='water'||g.raft;
  if(ca>0&&FX)ondula(X,ca);
  // charcos que se van formando
  if(ll>.35&&!agua){const f=clamp((ll-.35)*1.6,0,1);for(let i=0;i<7;i++){const x=((i*337+i*i*41-cam)%(W+420)+W+420)%(W+420)-210,y=GY+50+(i*83)%150,r=(46+i*29%50)*f;X.globalAlpha=.5*f;X.fillStyle='#3a5a78';X.beginPath();X.ellipse(x,y,r,r*.2,0,0,7);X.fill();X.fillStyle='#bfe2f4';X.beginPath();X.ellipse(x-r*.12,y-r*.03,r*.72,r*.11,0,0,7);X.fill();
      if(FX){const u=(time*1.3+i*.37)%1;X.globalAlpha=.6*(1-u)*f;X.strokeStyle='#eaf8ff';X.lineWidth=2;X.beginPath();X.ellipse(x+Math.sin(i*9+Math.floor(time*1.3+i*.37)*5)*r*.4,y,u*22,u*5,0,0,7);X.stroke()}}X.globalAlpha=1}
  // nieve que se junta
  if(ni>.3&&!agua){const f=clamp((ni-.3)*1.5,0,1);X.fillStyle='#f6faff';for(let i=0;i<9;i++){const x=((i*271+i*i*37-cam)%(W+480)+W+480)%(W+480)-240,y=GY+22+(i*71)%190,r=(70+i*41%70)*f;X.globalAlpha=.62*f;X.beginPath();X.ellipse(x,y,r,r*.13,0,0,7);X.ellipse(x+r*.3,y-r*.06,r*.5,r*.1,0,0,7);X.fill()}X.globalAlpha=1}}
/* el aire caliente hace temblar el horizonte: se copia esa franja una vez y se devuelve en tiras corridas */
function ondula(X,f){const m=X.getTransform();if(m.b||m.c||!f)return;const y0=GY-96,al=108,w=Math.round(W*m.a),h=Math.round(al*m.d);if(!TELA||TELA.width!=w||TELA.height!=h)TELA=lienzo(w,h);const c=TELA.getContext('2d'),X0=Math.round(m.e),Y0=Math.round(m.f+y0*m.d);c.globalCompositeOperation='copy';c.drawImage(X.canvas,X0,Y0,w,h,0,0,w,h);
  X.save();X.setTransform(1,0,0,1,0,0);const n=FX>1?24:12;for(let i=0;i<n;i++){const a=Math.round(i*h/n),b=Math.round((i+1)*h/n),q=Math.sin(i/n*PI)*f,o=Math.sin(time*5+i*24/n*.9)*2.6*q*m.a;X.drawImage(TELA,0,a,w,b-a,X0+o,Y0+a,w,b-a)}X.restore()}
/* ---------- lo que va delante de todo ---------- */
function banco(X,col,n,a,v,cam){X.globalAlpha=a;const q=halo(col);for(let i=0;i<n;i++){const x=((i*311+time*(v+i*4)-cam*.4)%(W+900)+W+900)%(W+900)-450,y=GY-70+(i*97%250);X.drawImage(q,x-330,y-85,660,170)}X.globalAlpha=1}
function gotas(X,n,f,v,l,a){X.strokeStyle='#d8f0ff';X.lineWidth=2;X.globalAlpha=a;X.beginPath();const cam=g.cam*.6,inc=v?.62:.27;for(let i=0;i<n*f;i++){const y=(i*.7548%1*(H+60)+time*(1000+i%5*70))%(H+60)-30,x=((i*.6181%1*(W+80)-y*inc-cam)%(W+80)+W+80)%(W+80)-40;X.moveTo(x,y);X.lineTo(x-l*inc,y+l)}X.stroke();X.globalAlpha=1}
function copos(X,n,f,v){const cam=g.cam*.8;X.fillStyle='#fff';for(let c0=0;c0<3;c0++){X.globalAlpha=[.6,.8,.95][c0];X.beginPath();for(let i=c0;i<n*f;i+=3){const r=1.9+c0*1.5,y=(i*.7548%1*(H+40)+time*(70+c0*45+(v?90:0)))%(H+40)-20,x=((i*.6181%1*(W+60)+Math.sin(time*1.1+i)*24-time*(v?430:26)*(1+c0*.3)-cam)%(W+60)+W+60)%(W+60)-30;X.moveTo(x+r,y);X.arc(x,y,r,0,7)}X.fill()}X.globalAlpha=1}
/* relámpago suave detrás del cerro, y el trueno un poco después */
function rayoCielo(X,f){const C=CLI;C.sg-=DT*f;if(C.sg<=0){C.sg=rnd(6,12);C.ra=.55;C.rx=rnd(W*.15,W*.85);C.rs=Array.from({length:7},(_,i)=>[C.rx+rnd(-34,34)*(i?1:0),i*GY*.1]);C.so=rnd(.35,.9)}
  if(C.so>0){C.so-=DT;if(C.so<=0&&RED.rol!='invitado')gx('lejos')}
  if(C.ra<=0)return;C.ra-=DT;const k=clamp(C.ra/.55,0,1);X.globalAlpha=k*.22;X.fillStyle='#dfe8ff';X.fillRect(-20,-20,W+40,H+40);X.globalAlpha=k;X.lineJoin='round';for(const[w,co]of[[11,'#8ab4ff'],[4,'#fffbe0']]){X.lineWidth=w;X.strokeStyle=co;X.globalAlpha=k*(w>9?.4:.95);X.beginPath();for(const q of C.rs)X.lineTo(...q);X.stroke()}X.globalAlpha=1}
function drawClima(X){let r=0,v=0,b=0,A=0;
  // todos los tonos se juntan en uno solo, para cubrir la pantalla una vez
  for(const k in TINTE){const a=TINTE[k][1]*fuerza(k);if(a<=0)continue;const n=parseInt(TINTE[k][0].slice(1),16),t=A+a*(1-A),c=[n>>16,n>>8&255,n&255];r=(r*A*(1-a)+c[0]*a)/t;v=(v*A*(1-a)+c[1]*a)/t;b=(b*A*(1-a)+c[2]*a)/t;A=t}
  if(A>0){X.fillStyle=`rgba(${r|0},${v|0},${b|0},${A.toFixed(3)})`;X.fillRect(-20,-20,W+40,H+40)}
  const vi=fuerza('v'),ll=fuerza('l'),to=fuerza('T'),yo_=fuerza('y'),ni=fuerza('w'),k0=fuerza('k'),b0=fuerza('b'),agua=Math.max(ll,to),q=[.35,.6,1][FX];
  if(k0>0){banco(X,'#f1eadc',[5,8,12][FX],.5*k0,26,g.cam)}if(b0>0)banco(X,'#eef4f8',[4,6,9][FX],.4*b0,15,g.cam);
  if(yo_>0)gotas(X,90*q,yo_*.9,vi,13,.42);
  if(agua>0){gotas(X,(to>0?210:160)*q,agua,vi||to>.5,26,.55);if(FX>1&&agua>.4)salpica(X)}
  if(to>0)rayoCielo(X,to);
  if(ni>0)copos(X,(vi?230:150)*q,ni,vi);
  if(vi>0){const ar=ARENOSO.has(g.S.th)&&!agua&&!ni;if(ar)banco(X,'#e2b272',[4,6,9][FX],.42*vi,-520,g.cam);X.strokeStyle=ar?'#f6dca8':'#fff';X.lineWidth=3;X.globalAlpha=.4*vi;X.beginPath();for(let i=0;i<14;i++){const x=((i*191-time*620)%(W+300)+W+300)%(W+300)-150,y=(i*83)%H;X.moveTo(x,y);X.quadraticCurveTo(x+60,y-9,x+130,y+4)}X.stroke();X.globalAlpha=1}}
/* ---------- los aldeanos también lo sienten: el paraguas va detrás, para no tapar la cara ---------- */
const PARAG=['#d8403a','#f6bf3c','#3b74d8','#ff8a3a','#c25d88'];
function climaAld(X,q,s,at){if(q.enj||!g||Game.mode!='play'||q.tira>0)return;const i=Math.abs((q.x|0))%5;
  if(llueve()>.3){if(!at)return;X.save();X.translate(q.x-(q.f||1)*14*s,q.z+q.y-186*s);X.scale(s,s);X.rotate(Math.sin(time*2+i)*.05);duo(X,10,()=>{part(limb([[0,110],[0,-30]],[4,4]),'#8a5231','#5b3222');part(sm([[-84,-22,1],[-66,-58],[0,-84],[66,-58],[84,-22,1],[56,-32],[28,-22,1],[0,-33],[-28,-22,1],[-56,-32]]),PARAG[i],'#0003')});X.restore();return}
  if(at)return;const u=(time*.9+i*.21)%1;if(fuerza('c')>.5&&i%2){X.globalAlpha=1-u;X.fillStyle='#8ad8f4';for(const d of[-1,1]){X.beginPath();X.ellipse(q.x+d*(30+u*16)*s,q.z+q.y-(150-u*30)*s,3.4,5.6,0,0,7);X.fill()}X.globalAlpha=1}
  else if(fuerza('w')>.3){X.globalAlpha=.55*(1-u);X.fillStyle='#fff';X.beginPath();X.arc(q.x+(q.f||1)*(44+u*26)*s,q.z+q.y-(118+u*14)*s,5+u*9,0,7);X.fill();X.globalAlpha=1}}
