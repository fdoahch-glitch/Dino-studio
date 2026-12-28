'use strict';
/* Lo que cambia entre la página web, la app de Android y el programa de Windows: versión, actualizar, pantalla y salir. */
const PC=window.MochaPC||null,DROID=window.MochaAndroid||null,APP=PC?'pc':DROID?'android':null;
/* dónde están la última versión y su version.json; la misma dirección va en Juego.java y en pc/principal.js */
const BAJADAS='https://raw.githubusercontent.com/fdoahch-glitch/dino-crasher/HEAD/descargas/';
const VERSION=PC?PC.version.replace(/\.0$/,''):DROID?DROID.version():'';
/* ---------- actualizar ---------- */
/* Se actualiza solo al abrir: busca, baja y abre la versión nueva desde la portada. El botón hace lo mismo a pedido.
   e: quieto, busca, aldia, baja, lista, falla o hay (falta tocar el botón: es la app completa y Android pide confirmar) */
const ACT={e:'quieto',v:'',p:0,app:false};
const masNueva=(a,b)=>{const n=s=>(s||'').replace(/^v/,'').split('.').map(Number),x=n(a),y=n(b);for(let i=0;i<3;i++)if((x[i]||0)!=(y[i]||0))return(x[i]||0)>(y[i]||0);return false};
const nomAct=()=>({quieto:'Actualizar',busca:'Buscando…',aldia:'Tienes la última',hay:'Actualizar',baja:'Bajando '+ACT.p+' %',lista:ACT.app?'Instalar':'Abrir la nueva',falla:'Reintentar'})[ACT.e];
const espera=ms=>new Promise(r=>setTimeout(r,ms));
/* en Android basta con los archivos del juego, salvo que la app misma haya quedado antigua */
const soloJuego=d=>!!(DROID&&DROID.nucleo&&d.juego&&d.firma&&DROID.nucleo()>=d.nucleo);
/* la app de Android baja por su cuenta y el juego le pregunta cómo va */
async function bajaDroid(d){soloJuego(d)?DROID.bajaJuego(String(d.juego),String(d.pesoJuego),String(d.shaJuego),String(d.firma)):DROID.baja(String(d.apk),String(d.pesoApk),String(d.shaApk));
  for(;;){await espera(150);const[e,p]=DROID.bajada().split(' ');if(e=='lista')return;if(e!='baja')throw new Error(e);ACT.p=+p}}
const abreNueva=()=>{store();if(PC)PC.instala();else ACT.app?DROID.instala():DROID.recarga()};
/* nunca se corta una pelea, una sala ni un menú: la versión nueva se abre en la portada, o la próxima vez que se abra el juego */
const enPortada=()=>Game.mode!='play'&&Game.mode!='mini'&&UI.scr=='title'&&!RED.rol&&!document.hidden;
const probada=v=>{try{if(v)localStorage.setItem('mocha-intento',v);return localStorage.getItem('mocha-intento')}catch(e){return''}};
async function actualiza(sola){
  if(ACT.e=='busca'||ACT.e=='baja')return;
  if(ACT.e=='lista'){if(!sola)abreNueva();return}
  const falla=(a,b)=>{ACT.e=sola?'quieto':'falla';if(!sola)toast(a,b)},internet='Revisa tu internet y prueba otra vez';
  ACT.e='busca';let d;
  try{const r=PC?await PC.busca():await fetch(BAJADAS+'version.json',{cache:'no-store'}).then(async r=>({ok:r.ok,d:r.ok?await r.json():null}));
    if(!r.ok)throw new Error('sin versión');d=r.d;
  }catch(e){return falla('No se pudo buscar',internet)}
  if(!masNueva(d.version,VERSION)){if(sola){ACT.e='quieto';return}ACT.e='aldia';toast('Estás al día','Tienes la versión '+VERSION);setTimeout(()=>{if(ACT.e=='aldia')ACT.e='quieto'},6000);return}
  ACT.v=d.version;ACT.app=!!DROID&&!soloJuego(d);
  if(sola&&ACT.app){ACT.e='hay';toast('Hay una versión nueva','Toca Actualizar en la portada');return}
  // si ya se intentó sola con esta versión y no resultó, no insiste: queda el botón
  if(sola&&(DROID&&DROID.mala()==d.version||probada()==d.version)){ACT.e='hay';return}
  ACT.e='baja';ACT.p=0;
  try{await(PC?PC.baja(p=>ACT.p=p):bajaDroid(d));ACT.e='lista'}catch(e){return falla('No se pudo bajar',internet)}
  if(!enPortada()){if(!sola)toast('Versión '+ACT.v+' lista',ACT.app?'Toca Instalar cuando quieras':'Se abrirá cuando vuelvas a la portada');if(ACT.app)return}
  while(!enPortada())await espera(700);
  toast('Abriendo la versión '+ACT.v,'Tu partida se conserva');await espera(900);if(sola)probada(ACT.v);if(ACT.app||enPortada())abreNueva()}
/* al abrir: avisa que abrió bien, cuenta si cambió de versión y busca otra */
if(APP){let malos=0;addEventListener('error',()=>malos++);
  const parte=setInterval(()=>{if(time<1.5||document.hidden)return;clearInterval(parte);if(!malos&&DROID&&DROID.listo)DROID.listo();
    try{const v=localStorage.getItem('mocha-version');if(v&&v!=VERSION)toast('Juego actualizado','Ya tienes la versión '+VERSION);localStorage.setItem('mocha-version',VERSION)}catch(e){}
    actualiza(true)},500);
  // si el juego quedó abierto de fondo mucho rato, al volver busca otra vez
  let fui=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)fui=Date.now();else if(fui&&Date.now()-fui>18e5)actualiza(true)})}
/* ---------- pantalla completa ---------- */
const puedeLlena=()=>APP!='android'&&(PC||document.documentElement.requestFullscreen);
function pantallaLlena(){if(PC){PC.pantalla();return}const e=document.documentElement;document.fullscreenElement?document.exitFullscreen():e.requestFullscreen().then(()=>screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})).catch(()=>toast('No se pudo','Tu navegador no lo permite aquí'))}
