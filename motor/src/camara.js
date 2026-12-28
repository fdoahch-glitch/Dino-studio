'use strict';
/* Con botones táctiles, la vista se corre hacia la derecha para que la pelea quede al centro y no debajo de los botones.
   Es solo de dibujo y propia de cada pantalla: la pelea, sus orillas y la sala Wi-Fi siguen usando g.cam. */
let VX=0,vxM=0;
/* orilla izquierda real de la pelea mientras se dibuja, para lo que va pegado a la zona (carreta, balsa, grietas) */
let VXd=0;const camR=()=>g.cam-VXd;
const anchoDe=o=>o.pl?44:Math.max(38,Math.min(170,o.w0*1.25)),aLaVista=o=>o.pl?o.st!='dead':o.hp>0&&!o.hid&&!o.gone&&o.x>g.cam-30&&o.x<g.cam+W+30;
function corre(){
  let q=0;const p=yo(),B=TB();
  if(showTouch()&&p&&!g.ent&&!g.won){const libre=B.J[0]-B.J[2]-10;let a=1e9,b=-1e9;const J=g.foes.some(e=>e.boss&&aLaVista(e));
    for(const L of[g.ps,g.foes])for(const o of L)if(aLaVista(o)){const w=anchoDe(o);if(o.pl||o.boss||!J)a=Math.min(a,o.x-w);b=Math.max(b,o.x+w)}
    // nunca tanto como para esconder a alguien por la izquierda (con un jefe, mandan él y los dinos)
    q=clamp(Math.min(b-g.cam-libre,Math.min(a,p.x-90)-g.cam-24),0,W-libre+20)}
  if(!q||Math.abs(q-vxM)>26)vxM=q;
  VX=lerp(VX,vxM,1-Math.exp(-DT*(g.ent?6:2.6)));if(VX<.3&&!vxM)VX=0}
function drawWorld(X){corre();if(!VX){pintaMundo(X);return}const c0=g.cam;g.cam+=VXd=VX;try{pintaMundo(X)}finally{g.cam=c0;VXd=0}}
/* ¿hay alguien debajo de este botón? lo aclara de a poco y lo vuelve a poner firme */
const CLARO={};
function claro(k,x,y,r){let s=0;for(const L of[g.ps,g.foes]){if(s)break;for(const o of L)if(aLaVista(o)){const w=o.pl?34:o.w0,h=o.pl?150:o.h||150,X0=o.x-g.cam-VX,y1=GY+o.z+(o.y||0);if(X0+w>x-r&&X0-w<x+r&&y1>y-r&&y1-h<y+r){s=1;break}}}
  const a=CLARO[k]===undefined?1:CLARO[k];return CLARO[k]=lerp(a,s?.42:1,1-Math.exp(-DT*9))}
