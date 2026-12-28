'use strict';
/* Arranque, pantalla siempre horizontal y bucle principal. */
const cv=document.getElementById('juego'),CX=cv.getContext('2d',{alpha:false});let DT=1/60,nvPlay=null,scl=1,rot=false;
function resize(){const vw=innerWidth,vh=innerHeight;rot=vh>vw*1.02;const gw=rot?vh:vw,gh=rot?vw:vh;W=RED.W||Math.round(clamp(600*gw/gh,900,1440));scl=Math.min(gw/W,gh/H);PX=nitidez();const q=PX;cv.width=Math.round(W*q);cv.height=Math.round(H*q);cv.style.width=W*scl+'px';cv.style.height=H*scl+'px';cv.style.transform='translate(-50%,-50%)'+(rot?' rotate(90deg)':'');
 const r=()=>[innerWidth/2,innerHeight/2];toGame=(x,y)=>{const[a,b]=r(),dx=x-a,dy=y-b;return rot?[dy/scl+W/2,-dx/scl+H/2]:[dx/scl+W/2,dy/scl+H/2]};scBg=null;if(Game.mode=='play'&&g){SPR.clear();buildBg(g.S.th)}}
let tResize=0;addEventListener('resize',()=>{clearTimeout(tResize);tResize=setTimeout(resize,120)});
cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}pDown(e)});cv.addEventListener('pointermove',e=>{const y=ptr.y;pMove(e);ptr.dy=(ptr.dy||0)+(ptr.down?ptr.y-y:0)});for(const n of['pointerup','pointercancel'])cv.addEventListener(n,pUp);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('mousedown',mDown);addEventListener('mouseup',mUp);
addEventListener('wheel',e=>{mRueda();UI.wh=(UI.wh||0)+e.deltaY+e.deltaX},{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden){if(Game.mode=='play')Game.paused=true;store();Snd.ctx&&Snd.ctx.suspend&&Snd.ctx.suspend()}else Snd.ctx&&Snd.ctx.resume&&Snd.ctx.resume()});
/* n: pasos del mundo en este cuadro; k: en qué punto entre dos pasos se dibuja (1, en el último) */
function tick(dt,n=Game.speed,k=1){DT=dt;time+=dt;UI.t+=dt;UI.pads=readInput();RED.lee();nvPlay=nav;const X=CX;X.setTransform(PX,0,0,PX,0,0);X.lineJoin='round';X.lineCap='round';
 if(Game.mode=='play'){const ps=pads.some(p=>{const i=p.q.indexOf('P');if(i>=0){p.q.splice(i,1);return true}return false});if(ps&&!Game.paused&&!g.won&&!g.over){Game.paused=true;nav=null;pads.forEach(p=>p.q.length=0)}
  RED.pausa();if(RED.rol=='invitado')RED.cuadro(X,dt);
  else if(Game.pag&&!Game.paused){nav=null;uiBegin();UI.foc=null;if(Game.pag.t<.5||Game.pag.t>Game.pag.dur-.46)drawWorld(X);drawPagina(X)}
  else if(!Game.paused){nav=null;uiBegin();UI.foc=null;const paso=n>0;while(n-->0&&Game.mode=='play'){if(!n&&k<1)recuerda();RED.antes();stepWorld(1/60);RED.despues();levanta(1/60);sacude()}if(Game.mode=='play'){const nf=g.fx.length;entreMedio(k,()=>drawWorld(X));if(!paso)g.fx.length=Math.min(nf,g.fx.length);TXR=1;try{g.ent?drawEntrada(X):drawHud(X)}finally{TXR=0}drawBanner(X);drawCine(X)}}
  else{uiBegin();drawWorld(X);drawPause(X);for(const p of pads)p.q.length=0}}
 else if(Game.mode=='mini'){uiBegin();if(!MINI.end){UI.ok=null;UI.foc=null}MINI.frame(X,dt)}
 else{uiBegin();SCR[UI.scr](X);drawBanner(X);for(const p of pads)p.q.length=0}
 if(RED.rol){if(RED.rol=='jefe'&&Game.mode=='play')RED.emite();RED.solicitud(X)}
 verFps(X);uiEnd();ptr.dy=0;UI.wh=0}
let last=0,acc=0,junta=0,frames=0,lentos=0,vivo=0;
function loop(t){requestAnimationFrame(loop);if(Game.hold)return;const d=Math.min(.1,(t-last)/1000||0);last=t;mideHz(d);
 if(fluido()){ // tantos cuadros como se pidan; el mundo sigue a 60 pasos por segundo
  const f=tope();junta+=d;if(f&&junta<1/f-.0015)return;const D=junta;junta=0;acc+=D;let n=Math.floor(acc*60+1e-6);acc-=n/60;if(n>3)n=3;tick(D,n*Game.speed,clamp(acc*60,0,.99));vigila(D);return}
 junta=0;acc+=d;if(acc<1/60-.002)return;const n=Math.min(3,Math.max(1,Math.floor((acc+.002)*60)));acc=Math.max(-.003,Math.min(acc-n/60,.02));
 if(Game.mode=='play'&&!Game.paused)tick(1/60,n*Game.speed);else tick(n/60);vigila(d)}
/* si el equipo no alcanza: primero vuelve a 60 cuadros y después baja la calidad. Solo en automático; lo elegido a mano se respeta */
function vigila(d){if(Game.mode!='play'||document.hidden)return;frames++;if(d>.027)lentos++;vivo+=d;if(frames<150)return;
 if(fluido()&&save.opt.fps==0&&vivo/frames>1.45/HZ)lento=1;else if(lentos>95&&save.opt.cal<0&&save.opt.av>0){save.opt.av--;resize()}frames=lentos=vivo=0}
loadSave();armaTeclas();resize();
Promise.all([document.fonts.load('40px "Lilita One"'),document.fonts.load('700 20px "Baloo 2"')]).catch(()=>{}).then(()=>{const c0=document.getElementById('carga');if(c0)c0.remove();if(!Game.manual)requestAnimationFrame(loop)});
