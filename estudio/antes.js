'use strict';
/* El juego escucha el teclado, el mouse y el cambio de tamaño de la ventana. En el estudio eso estorba al escribir
   o arrastrar, así que mientras se carga el motor esos pedidos no se conectan. El motor no se toca. */
(() => {
  const original = EventTarget.prototype.addEventListener;
  const sobran = new Set(['keydown', 'keyup', 'blur', 'mousedown', 'mouseup', 'wheel', 'resize', 'visibilitychange',
    'pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'contextmenu', 'gamepadconnected', 'gamepaddisconnected', 'error']);
  window.DEVUELVE_EVENTOS = () => { EventTarget.prototype.addEventListener = original; delete window.DEVUELVE_EVENTOS };
  EventTarget.prototype.addEventListener = function (tipo, ...resto) {
    const quien = this || window; // el juego lo llama suelto, sin decir de quién
    if (sobran.has(tipo) && (quien === window || quien === document || quien.id === 'juego')) return;
    return original.call(quien, tipo, ...resto);
  };
})();
