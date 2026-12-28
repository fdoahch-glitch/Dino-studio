'use strict';
/* Calidad de imagen, cuadros por segundo y luces. El contenido y los dibujos son los mismos en todos los niveles:
   cambia la nitidez (px, puntos por unidad del juego) y la cantidad de efectos (fx). */
const CALI=[{n:'Baja',px:1,fx:0},{n:'Media',px:1.6,fx:1},{n:'Alta',px:2.4,fx:2},{n:'Ultra 4K',px:3.6,fx:2}];
const FPS=[{n:'Auto',v:-1},{n:'60',v:60},{n:'90',v:90},{n:'120',v:120},{n:'144',v:144},{n:'Sin límite',v:0}];
let nivel=1,FX=1;
/* nitidez que corresponde a esta pantalla: nunca más puntos de los que tiene */
const nitidez=()=>{const o=save.opt;if(o.cal<0){if(o.av===undefined)o.av=mideEquipo();nivel=clamp(o.av,0,3)}else nivel=clamp(o.cal,0,3);FX=CALI[nivel].fx;return Math.min(CALI[nivel].px,scl*(devicePixelRatio||1))};
const nomCal=()=>save.opt.cal<0?'Auto ('+CALI[nivel].n+')':CALI[save.opt.cal].n;
/* pinta capas del tamaño del juego durante un instante y ve qué nivel aguanta el equipo con holgura */
function mideEquipo(){
  try{const w=1280,h=720,a=document.createElement('canvas'),b=document.createElement('canvas');a.width=b.width=w;a.height=b.height=h;const x=a.getContext('2d',{alpha:false}),y=b.getContext('2d');y.fillStyle='#8fd05288';y.fillRect(0,0,w,h);
    const vuelta=n=>{const t=performance.now();for(let i=0;i<n;i++)x.drawImage(b,i%7,0);x.getImageData(0,0,1,1);return performance.now()-t};vuelta(8);let n=24,t=vuelta(n);if(t<12){n=240;t=vuelta(n)}
    const porPunto=t/(n*w*h),pide=k=>1067*600*k*k*11*porPunto,cel=matchMedia('(pointer:coarse)').matches,mem=navigator.deviceMemory||8,nuc=navigator.hardwareConcurrency||4;
    if(pide(1.6)>40)return 0;if(mem<4||nuc<4)return 1;if(pide(3.6)<5&&!cel&&mem>=8)return 3;return pide(2.4)<5?2:1}catch(e){return 1}}
/* ---------- cuadros por segundo ---------- */
/* El mundo avanza siempre a 60 pasos por segundo, así que la velocidad del juego no cambia nunca.
   Con más cuadros, los que sobran se dibujan entre un paso y el siguiente. */
let HZ=60,lento=0;const dHz=[];
function mideHz(d){if(d<=0||d>.05)return;dHz.push(d);if(dHz.length>=90){dHz.sort((a,b)=>a-b);HZ=1/dHz[30];dHz.length=0}}
const tope=()=>{const v=FPS[save.opt.fps]?FPS[save.opt.fps].v:-1;return v<0?(HZ>75&&!lento?0:60):v};
const fluido=()=>Game.mode=='play'&&!Game.paused&&tope()!=60;
const nomFps=()=>{const f=FPS[save.opt.fps]||FPS[0];return f.v<0?'Auto ('+(HZ>75&&!lento?Math.round(HZ):60)+')':f.n};
let sello=0;const FIJOS=['x','y','z','t'];
function cadaCosa(f){for(const p of g.ps){f(p);p.pet&&f(p.pet);p.don&&f(p.don)}for(const L of[g.foes,g.shots,g.pick,g.fx,g.props,g.eff])for(const o of L)f(o);g.aliado&&f(g.aliado)}
/* recuerda dónde estaba todo antes del último paso */
function recuerda(){sello++;cadaCosa(o=>{const q=o.an_||(o.an_=[0,0,0,0,0]);q[0]=o.x;q[1]=o.y;q[2]=o.z;q[3]=o.t;q[4]=sello;if(o.pl&&o.p)o.po_=soloNum(o.p,o.po_)});
  g.an_=[g.cam,g.scroll,g.plat?g.plat.y:0,g.plat?g.plat.r:0,g.ent?g.ent.z:0]}
const soloNum=(p,q)=>{q=q||{};for(const k in p)if(typeof p[k]=='number')q[k]=p[k];return q};
/* dibuja el mundo a k (de 0 a 1) del camino entre el paso anterior y el actual, y deja todo como estaba */
function entreMedio(k,dib){
  if(k>=.995||!g.an_){dib();return}const V=[],pon=(o,c,a,lim)=>{const b=o[c];if(typeof a!='number'||typeof b!='number'||a===b||Math.abs(a-b)>lim)return;V.push(o,c,b);o[c]=a+(b-a)*k};
  cadaCosa(o=>{const q=o.an_;if(!q||q[4]!=sello)return;for(let i=0;i<3;i++)pon(o,FIJOS[i],q[i],140);if(o.own)pon(o,'t',q[3],.1);if(o.pl&&o.p&&o.po_)for(const c in o.po_)pon(o.p,c,o.po_[c],60)});
  const q=g.an_;pon(g,'cam',q[0],200);pon(g,'scroll',q[1],200);if(g.plat){pon(g.plat,'y',q[2],60);pon(g.plat,'r',q[3],1)}if(g.ent)pon(g.ent,'z',q[4],1);
  try{dib()}finally{for(let i=V.length-3;i>=0;i-=3)V[i][V[i+1]]=V[i+2]}}
/* ---------- luces y sombras ---------- */
let SOMBRA=null;const HALO=new Map();
function sombraSuave(){const c=lienzo(128,128),x=c.getContext('2d'),q=x.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(40,18,30,.44)');q.addColorStop(.55,'rgba(40,18,30,.36)');q.addColorStop(.8,'rgba(40,18,30,.15)');q.addColorStop(1,'rgba(40,18,30,0)');x.fillStyle=q;x.fillRect(0,0,128,128);return SOMBRA=foto(c)}
function halo(col){let h=HALO.get(col);if(!h){const c=lienzo(96,96),x=c.getContext('2d'),q=x.createRadialGradient(48,48,0,48,48,48);x.fillStyle=col;x.fillRect(0,0,96,96);x.globalCompositeOperation='destination-in';q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(.35,'rgba(0,0,0,.5)');q.addColorStop(.7,'rgba(0,0,0,.13)');q.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=q;x.fillRect(0,0,96,96);HALO.set(col,h=foto(c))}return h}
/* resplandor que suma luz: a es la fuerza, ry aplasta para que parezca luz en el suelo */
function brillo(X,x,y,r,col,a=.6,ry=r){if(!FX)return;const o=X.globalCompositeOperation,b=X.globalAlpha;X.globalCompositeOperation='lighter';X.globalAlpha=b*a;X.drawImage(halo(col),x-r,y-ry,r*2,ry*2);X.globalCompositeOperation=o;X.globalAlpha=b}
const LUZ={bola:s=>s.c?s.c[0]:'#ff9a3a',fuego:()=>'#ff8a2a',rayoalien:()=>'#9bff5a',busca:s=>s.c&&s.c[0],burbuja:s=>s.c&&s.c[0],nieve:()=>'#8ad0ff',meteorito:()=>'#a070ff',zzz:()=>'#7a86ff',tornado:s=>s.c&&s.c[0],hachav:s=>s.c&&s.c[0]};
function luzTiro(X,s){const f=FX&&LUZ[s.k],col=f&&f(s);if(!col)return;const v=1+Math.sin(time*22+s.x*.02)*.08;brillo(X,s.x,s.z+s.y,s.r*2.7*v,col,.55);if(FX>1)brillo(X,s.x,s.z+4,s.r*3.2,col,.3,s.r*.9)}
function luzFx(X,b,f){if(b.k=='star')brillo(X,0,b.y,b.r*2.3,b.c,.5*f);else if(b.k=='ring')brillo(X,0,-10,b.r*1.15,b.c,.32*f,b.r*.55);else if(b.k=='bolt'&&FX>1){brillo(X,0,-10,190,b.c,.6*f,70);brillo(X,0,-230,150,b.c,.35*f,330)}}
/* la magia que se está cargando ilumina al dino */
function luzMagia(X,p){if(!FX)return;if(p.mT>.1)brillo(X,p.x,p.z+p.y-90,120+Math.sin(time*18)*10,p.el.c[0],.45);if(FX>1&&p.pw>=100&&p.st!='dead')brillo(X,p.x,p.z+p.y-80,120,'#ffd24a',.16+Math.sin(time*5)*.06)}
/* hojas y tierra que levantan los dinos al correr y al caer; solo adorno */
const HOJA={hojas:['#8fc94f','#6aa83f'],hojasR:['#f0903a','#d8602a'],petalos:['#ff9ec0','#ffd0e0'],nieve:['#ffffff','#d8ecf6'],viento:['#f3d9a6','#e0b878'],brasas:['#ff9a3a','#ffd24a'],ceniza:['#ffd0a0','#a88a88']};
function levanta(dt){if(FX<2||g.fx.length>150)return;const C0=HOJA[bgT&&bgT.part];for(const p of g.ps){const cayo=p.yA_<-20&&p.y==0;p.yA_=p.y;if(p.st=='dead')continue;p.lv_=(p.lv_||0)-dt;const corre=p.y==0&&Math.abs(p.vx)>330;if(!cayo&&!(corre&&p.lv_<=0))continue;p.lv_=.09;const n=cayo?7:1;
    for(let i=0;i<n;i++){g.fx.push({k:'puff',x:p.x-p.f*20+rnd(-16,16),z:p.z-1,y:-3,vx:-p.vx*.12+rnd(-90,90)*(cayo?1:.3),vy:-rnd(10,50),l:.4,m:.5,r:rnd(5,11),c:g.S.wat||g.raft?'#d8f6ff':bgT.part=='nieve'?'#fff':'#f3d9a6'});if(C0&&(cayo||rnd()<.5))g.fx.push({k:'hoja',x:p.x+rnd(-26,26),z:p.z+1,y:-4,vx:rnd(-130,130)-p.vx*.1,vy:-rnd(90,230),l:.9,m:.9,r:rnd(6,10),c:pick(C0),g0:rnd(6)})}}}
/* gotas que revientan en el suelo con lluvia */
function salpica(X){X.strokeStyle='#e4f4ff';X.lineWidth=2;for(let i=0;i<22;i++){const u=time*2.1+i*.37,k=u%1,n=Math.floor(u),x=((i*173+n*317-g.cam)%(W+60)+W+60)%(W+60)-30,y=GY+26+(i*61+n*97)%(H-GY-40);X.globalAlpha=.5*(1-k);X.beginPath();X.ellipse(x,y,3+k*13,1+k*4,0,0,7);X.stroke()}X.globalAlpha=1}
/* motas grandes y desenfocadas muy cerca de la cámara, y un borde apenas más oscuro que da profundidad */
let BORDE=null;
function cerquita(X,cam,t,col){for(let i=0;i<7;i++){const x=((i*263-cam*1.35+Math.sin(t*.5+i)*40+t*9)%(W+240)+W+240)%(W+240)-120,y=(i*137+Math.sin(t*.35+i*2)*50)%H;brillo(X,x,y,34+i%3*16,col,.12)}
  const am=bgT.am;if(!BORDE||BORDE.am!=am){const c=lienzo(160,90),x=c.getContext('2d'),q=x.createRadialGradient(80,45,34,80,45,98);q.addColorStop(0,'rgba(20,8,40,0)');q.addColorStop(1,'rgba(20,8,40,.34)');x.fillStyle=q;x.fillRect(0,0,160,90);
    if(am){const sx=160*am.x,z=x.createLinearGradient(sx,am.ab?90:0,160-sx,am.ab?0:90);z.addColorStop(0,am.a+'30');z.addColorStop(.42,am.a+'00');z.addColorStop(.6,am.b+'00');z.addColorStop(1,am.b+'3c');x.fillStyle=z;x.fillRect(0,0,160,90)}BORDE={c:foto(c),am}}X.drawImage(BORDE.c,-20,-20,W+40,H+40)}
/* contador, para quien quiera ver el rendimiento */
let cuFps=0,tFps=0,vFps=0;
function verFps(X){cuFps++;const t=performance.now();if(t-tFps>500){vFps=Math.round(cuFps*1000/(t-tFps));tFps=t;cuFps=0}if(save.opt.vfps)txt(X,vFps+' FPS · '+cv.width+'×'+cv.height,W/2,H-12,15,'#d8ffb0','center',{b:1,lw:4})}
