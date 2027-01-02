'use strict';
/* Piezas de la pantalla: etiquetas, dibujitos, ventanas, miniaturas vivas y arrastrar y soltar. */
(() => {
  /* h('button.boton.verde', {onclick}, 'Hola') */
  const h = ED.h = (que, at, ...hijos) => {
    const [t, ...cl] = que.split('.'), e = document.createElement(t || 'div'); if (cl.length) e.className = cl.join(' ');
    if (at && (at.nodeType || typeof at !== 'object' || Array.isArray(at))) { hijos.unshift(at); at = null }
    for (const k in at || {}) { const v = at[k]; if (k.startsWith('aria-') && typeof v === 'boolean') { e.setAttribute(k, v); continue } if (v === undefined || v === null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'style' && typeof v === 'object') Object.assign(e.style, v); else if (k === 'html') e.innerHTML = v; else if (k in e && k !== 'list' && typeof v !== 'string') e[k] = v; else e.setAttribute(k, v === true ? '' : v) }
    for (const x of hijos.flat(9)) if (x !== null && x !== undefined && x !== false) e.append(x.nodeType ? x : '' + x);
    return e;
  };

  /* ---------- dibujitos: trazo grueso, como el juego ---------- */
  const T = {
    huellas: '<ellipse cx="12" cy="16.5" rx="4.2" ry="4"/><path d="M10 9.500c-.5-3 .5-6 2-7.500 1.500 1.500 2.500 4.500 2 7.500-1 1-3 1-4 0zM6.800 13.500C4 12.500 2.300 10 2 7c2.800.3 5.400 2 6.600 4.500 0 1-.8 1.900-1.800 2zM17.200 13.500C20 12.500 21.700 10 22 7c-2.800.3-5.400 2-6.600 4.500 0 1 .8 1.900 1.800 2z"/>',
    lugares: '<path d="M2 20h20M3 20l6-10 4 6 3-4 5 8" /><circle cx="17" cy="6" r="2.5"/>', personajes: '<path d="M6 21v-5c0-3 2-4 4-4h1V9H8V5c0-1.5 1-2 2-2h6c2 0 3 1 3 3v1l-5 .5V9h1v3c2 0 3 2 3 4v5"/><circle cx="12" cy="5.7" r=".6" fill="currentColor"/>',
    animales: '<circle cx="7" cy="8" r="2"/><circle cx="12" cy="5.5" r="2"/><circle cx="17" cy="8" r="2"/><path d="M12 11c-3 0-5.5 3-5.5 5.5 0 3 3 2.5 5.5 2.500s5.5.5 5.5-2.500C17.5 14 15 11 12 11z"/>', natura: '<path d="M12 21v-8M12 13c-5 0-7-3-7-5 0-1.5 1-3 3-3 0-1.5 2-3 4-3s4 1.5 4 3c2 0 3 1.5 3 3 0 2-2 5-7 5z"/>',
    cosas: '<path d="M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8"/>', efectos: '<path d="M12 2l2.5 6.500L21 11l-6.5 2.500L12 20l-2.5-6.500L3 11l6.5-2.500zM19 3v4M17 5h4"/>', camara: '<rect x="2" y="7" width="13" height="11" rx="2"/><path d="M15 11l7-4v11l-7-4"/><circle cx="6" cy="4.5" r="2"/><circle cx="11.5" cy="4.5" r="2"/>',
    textos: '<path d="M3 4h18v12H10l-5 5v-5H3z"/><path d="M8 8.500h8M8 11.500h5"/>', sonidos: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>', mias: '<path d="M12 3a9 9 0 100 18c2 0 2-1.5 1.5-2.5-.6-1.3.2-2.5 1.5-2.500h2.500A3.5 3.5 0 0021 12c0-5-4-9-9-9z"/><circle cx="7.5" cy="11" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8.5" r="1"/>',
    play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', pausa: '<path d="M8 5v14M16 5v14" stroke-width="4"/>', inicio: '<path d="M5 5v14M19 5l-10 7 10 7z" fill="currentColor"/>', deshacer: '<path d="M8 5L3 10l5 5M3 10h11a6 6 0 010 12h-3" transform="translate(0 -2)"/>', rehacer: '<path d="M16 5l5 5-5 5M21 10H10a6 6 0 000 12h3" transform="translate(0 -2)"/>',
    basura: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>', copia: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M4 16V4c0-.6.4-1 1-1h11"/>', voltea: '<path d="M12 3v18M9 7l-6 10h6zM15 7l6 10h-6z"/>', frente: '<path d="M12 20V4M6 10l6-6 6 6"/>', atras: '<path d="M12 4v16M6 14l6 6 6-6"/>',
    ojo: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', ojono: '<path d="M3 3l18 18M6 6.500C3.5 8.5 2 12 2 12s4 7 10 7c2 0 3.5-.5 5-1.500M10 5.200C10.6 5 11.3 5 12 5c6 0 10 7 10 7s-.8 1.5-2.3 3.1"/>', mas: '<path d="M12 4v16M4 12h16" stroke-width="3"/>', cerrar: '<path d="M5 5l14 14M19 5L5 19" stroke-width="3"/>', lupa: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.500L21 21"/>',
    viento: '<path d="M2 9h12c4 0 4-6 .5-6-1.5 0-2.5 1-2.5 2.200M2 13h17c4 0 4 6 .5 6-1.5 0-2.5-1-2.5-2.200M2 17h9"/>', ayudaescena: '<path d="M3 9h18v12H3z"/>',
    menos: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21M7.5 10.5h6"/>',
    armar: '<path d="M3 9h18v12H3zM3 9l1-5 17 1v4M8 4.500L7 9M13 4.700L12 9M18 5l-1 4"/>', doblar: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4M8 22h8"/>', exportar: '<path d="M12 15V3M7 8l5-5 5 5M4 14v7h16v-7"/>', casa: '<path d="M3 11l9-8 9 8M5 10v11h14V10M10 21v-6h4v6"/>', guardar: '<path d="M4 3h13l4 4v14H4zM8 3v6h8V3M7 21v-7h11v7"/>',
    varita: '<path d="M4 20L15 9M17 7l2-2M14 3v2M20 9v2M19 14h2M11 5h1M18 3l1 1"/>', reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>', mover: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>', gesto: '<path d="M8 12V5a1.5 1.5 0 013 0v6V4a1.5 1.5 0 013 0v7V6a1.5 1.5 0 013 0v9c0 4-2 6-5 6s-4-1-6-4l-2-4c-1-2 1-3 2-2z"/>', cara: '<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 2.5 3 4 3s3-1 4-3M9 9v.5M15 9v.5"/>',
    vista: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', puerta: '<path d="M4 21h16M6 21V3h9v18M15 5l4 1v15M11.5 12v1"/>', ropa: '<path d="M8 3L3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c-1 2-7 2-8 0z"/>', ajustes: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>', rayo: '<path d="M13 2L5 14h6l-1 8 9-13h-6z"/>', clima: '<path d="M7 16a4 4 0 010-8 5.5 5.5 0 0110.5 1.500A3.5 3.5 0 0117 16zM9 19l-1 2M13 19l-1 2M17 19l-1 2"/>', musica: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    centrar: '<path d="M12 2v20M5 8h14M7 16h10" />', altura: '<path d="M2 20h20M6 20V8M12 20V5M18 20v-9"/>', repartir: '<path d="M3 4v16M21 4v16M9 9h6v6H9z"/>', mirarse: '<path d="M10 7H3M3 7l3-3M3 7l3 3M14 17h7M21 17l-3-3M21 17l-3 3"/>', micro: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4"/>', webcam: '<circle cx="12" cy="10" r="7.5"/><circle cx="12" cy="10" r="2.5"/><path d="M7 21h10"/>', grabar: '<circle cx="12" cy="12" r="7" fill="currentColor"/>', parar: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>', abajo: '<path d="M5 9l7 7 7-7"/>', carpeta: '<path d="M3 6h6l2 3h10v11H3z"/>', tijera: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.5 8L20 19M8.5 16L20 5"/>', volumen: '<path d="M4 9v6h4l5 5V4L8 9zM17 8a5 5 0 010 8M19.5 5a9 9 0 010 14"/>', sub: '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 15h6M15 15h3"/>', ayuda: '<circle cx="12" cy="12" r="9"/><path d="M9 9.500c0-4 6-3.5 6 0 0 2-3 2-3 4.500M12 17v.3"/>', vaso: '<path d="M4 4l3 17h10l3-17z"/>', listo: '<path d="M4 13l5 5L20 6" stroke-width="3"/>', piezas: '<path d="M4 8h5c-1-4 5-4 4 0h5v5c4-1 4 5 0 4v4H4z"/>', actor: '<circle cx="12" cy="6" r="4"/><path d="M4 21c0-6 3-9 8-9s8 3 8 9"/>', manos: '<path d="M4 12c0-4 3-7 8-7s8 3 8 7-3 7-8 7-8-3-8-7zM9 12h6"/>',
  };
  ED.ico = (k, cl = '') => { const s = document.createElement('span'); s.className = 'ico ' + cl; s.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (T[k] || T.cosas) + '</svg>'; return s };
  ED.boton = (icono, texto, f, cl = '', at = {}) => h('button.boton' + (cl ? '.' + cl.split(' ').join('.') : ''), { type: 'button', onclick: f, title: at.title || (texto ? undefined : at.nota), 'aria-label': texto || at.nota, ...at, nota: undefined }, icono && ED.ico(icono), texto && h('span', texto));

  /* ---------- avisos y ventanas ---------- */
  let avisos = null;
  ED.dice = (txt, tipo = '') => { if (!avisos) document.body.append(avisos = h('div.avisos', { role: 'status' })); const e = h('div.aviso' + (tipo ? '.' + tipo : ''), txt); avisos.append(e); while (avisos.children.length > 3) avisos.firstChild.remove(); setTimeout(() => { e.classList.add('sale'); setTimeout(() => e.remove(), 300) }, tipo === 'mal' ? 7000 : 3200) };
  const abiertas = [];
  ED.ventana = ({ titulo, cuerpo, pie, cl = '', alCerrar, fija }) => {
    const antes = document.activeElement, cierra = () => { if (!v.isConnected) return; abiertas.splice(abiertas.indexOf(cierra), 1); v.remove(); alCerrar && alCerrar(); antes && antes.focus && antes.focus() };
    const caja = h('div.ventana' + (cl ? '.' + cl : ''), { role: 'dialog', 'aria-modal': 'true', 'aria-label': titulo }, h('header', h('h2', titulo), !fija && ED.boton('cerrar', '', () => cierra(), 'redondo', { nota: 'Cerrar' })), h('div.cuerpo', cuerpo), pie && h('footer', pie));
    const v = h('div.velo', { onpointerdown: e => { if (e.target === v && !fija) cierra() } }, caja); document.body.append(v); abiertas.push(cierra); cierra.fija = fija; const f = caja.querySelector('[autofocus],input,textarea'); if (f) { f.focus(); f.select && f.select() } else caja.querySelector('button')?.focus();
    return { cierra, caja };
  };
  ED.hayVentana = () => abiertas.length > 0;
  addEventListener('keydown', e => { if (e.key === 'Escape' && abiertas.length) { const c = abiertas[abiertas.length - 1]; if (!c.fija) { e.stopPropagation(); c() } } }, true);
  ED.pide = (titulo, valor = '', o = {}) => new Promise(ok => { let r = null; const i = o.largo ? h('textarea.campo', { rows: 4, maxlength: o.max || 400 }) : h('input.campo', { maxlength: o.max || 60 }); i.value = valor; const f = h('form', { onsubmit: e => { e.preventDefault(); r = i.value.trim(); v.cierra() } }, i, o.nota && h('p.nota', o.nota)); const v = ED.ventana({ titulo, cuerpo: f, cl: 'chica', pie: [ED.boton('', 'Cancelar', () => v.cierra(), 'claro'), ED.boton('listo', o.si || 'Listo', () => { r = i.value.trim(); v.cierra() }, 'verde')], alCerrar: () => ok(r) }) });
  ED.confirma = (titulo, texto, si = 'Sí', cl = 'rojo') => new Promise(ok => { let r = false; const v = ED.ventana({ titulo, cuerpo: h('p', texto), cl: 'chica', pie: [ED.boton('', 'Cancelar', () => v.cierra(), 'claro'), ED.boton('', si, () => { r = true; v.cierra() }, cl)], alCerrar: () => ok(r) }) });

  /* ---------- controles ---------- */
  ED.deslizador = (nombre, valor, min, max, paso, f, muestra = v => v) => { const s = h('output', muestra(valor)), i = h('input', { type: 'range', min, max, step: paso, 'aria-label': nombre, oninput: () => { s.textContent = muestra(+i.value); f(+i.value) } }); i.value = valor; const pinta = () => i.style.setProperty('--p', ((i.value - min) / (max - min) * 100) + '%'); i.addEventListener('input', pinta); pinta(); return h('label.desliza', h('span', nombre), i, s) };
  ED.interruptor = (nombre, valor, f) => { const i = h('input', { type: 'checkbox', onchange: () => f(i.checked) }); i.checked = !!valor; return h('label.interruptor', i, h('i'), h('span', nombre)) };
  ED.opciones = (L, valor, f, cl = '') => { const c = h('div.opciones' + (cl ? '.' + cl : ''), { role: 'group' }); for (const [k, n, ic] of L) { const b = h('button', { type: 'button', 'aria-pressed': k === valor, onclick: () => { for (const x of c.children) x.setAttribute('aria-pressed', x === b); f(k) } }, ic && ED.ico(ic), h('span', n)); c.append(b) } return c };
  ED.menuLista = (nombre, L, valor, f) => { const s = h('select.campo', { 'aria-label': nombre, onchange: () => f(s.value) }, L.map(([k, n]) => h('option', { value: k }, n))); s.value = valor; return h('label.fila', h('span', nombre), s) };
  ED.colores = (nombre, valor, L, f) => { const c = h('div.colores'); const marca = v => { for (const b of c.children) b.setAttribute('aria-pressed', b.dataset.c === v) }; for (const v of L) c.append(h('button', { type: 'button', 'data-c': v, style: { background: v || 'repeating-linear-gradient(45deg,#fff 0 5px,#e8503a 5px 8px)' }, 'aria-label': v || 'Sin color', onclick: () => { marca(v); f(v) } })); const i = h('input', { type: 'color', title: 'Otro color', oninput: () => { marca(''); f(i.value) } }); i.value = /^#[0-9a-f]{6}$/i.test(valor || '') ? valor : '#ffb52e'; c.append(i); marca(valor); return h('div.fila.alta', h('span', nombre), c) };

  /* ---------- miniaturas: se dibujan de a poco y se mueven al pasar el ratón ---------- */
  const cola = []; let vivas = new Set(), corre = 0;
  const bucle = () => { corre = 0; const t0 = performance.now(); while (cola.length && performance.now() - t0 < 9) { const m = cola.shift(); m.enCola = 0; if (m.isConnected || m.suelta_) try { m.pinta(m.t0) } catch (e) { console.warn(e.message) } } for (const m of vivas) if (!m.isConnected) vivas.delete(m); else m.pinta((performance.now() - m.desde) / 1000 + (m.partida || 0)); if (cola.length || vivas.size) sigue() };
  const sigue = () => { if (!corre) corre = requestAnimationFrame(bucle) };
  const mira = new IntersectionObserver(L => { for (const e of L) if (e.isIntersecting) { mira.unobserve(e.target); encola(e.target) } }, { rootMargin: '200px' });
  const encola = m => { if (!m.enCola) { m.enCola = 1; cola.push(m); sigue() } };
  /* q: {o: objeto} o {tema} o {esc, t}. t0: segundo de la imagen quieta. vive: elemento que la despierta */
  ED.mini = (q, w, hh, { t0 = .6, dura = 0, partida = 0 } = {}) => {
    const dpr = Math.min(2, devicePixelRatio || 1), c = h('canvas.mini', { style: { width: w + 'px', height: hh + 'px' } }); c.width = Math.round(w * dpr); c.height = Math.round(hh * dpr); c.t0 = t0; c.partida = partida; const X = c.getContext('2d');
    c.pinta = t => { const f0 = ED.planoFijo; if (q.plano !== undefined) ED.planoFijo = q.plano; try { pinta(t) } finally { ED.planoFijo = f0 } };
    const pinta = t => {
      if (dura && t !== t0) t = t % dura;
      if (q.o) { const e = q.o; ED.dibujaSolo(X, e, t, { w, h: hh, dpr, voces: q.voces, z: q.z }) }
      else { const e = q.esc || { ...ED.escenaNueva(q.tema), id: 'mini' + q.tema }, A = 600 * w / hh; ED.dibuja(X, e, q.esc ? Math.min(t, e.dur) : t, { q: hh * dpr / 600, A, subtitulos: false, sinTransicion: true, cam: q.cam }) }
    };
    c.vive = () => { if (!vivas.has(c)) { c.desde = performance.now(); vivas.add(c); sigue() } }; c.duerme = () => { if (vivas.delete(c)) encola(c) };
    c.otra = () => encola(c); mira.observe(c); return c;
  };
  ED.ficha = (mini, nombre, o = {}) => { const b = h('button.ficha' + (o.cl ? '.' + o.cl : ''), { type: 'button', title: o.title || nombre }, mini, h('span', nombre)); if (mini && mini.vive) { b.addEventListener('pointerenter', mini.vive); b.addEventListener('pointerleave', mini.duerme); b.addEventListener('focus', mini.vive); b.addEventListener('blur', mini.duerme) } return b };

  /* ---------- arrastrar y soltar ---------- */
  /* destinos: {el, sobre(dato, x, y), fuera(), suelta(dato, x, y)}. Un toque corto cuenta como clic. */
  ED.destinos = [];
  ED.arrastrable = (el, dato, toca) => {
    el.addEventListener('pointerdown', e => {
      if (e.button) return; const x0 = e.clientX, y0 = e.clientY; let f = null, en = null, movio = false; const D = typeof dato === 'function' ? dato() : dato;
      const mueve = e => {
        if (!f) { if (Math.hypot(e.clientX - x0, e.clientY - y0) < 7) return; movio = true; const m = el.querySelector('canvas'), c = h('div.fantasma'); if (m) { const k = document.createElement('canvas'); k.width = m.width; k.height = m.height; k.style.cssText = m.style.cssText; k.getContext('2d').drawImage(m, 0, 0); c.append(k) } else c.append(h('b', D.n || '')); document.body.append(f = c); document.body.classList.add('arrastrando') }
        f.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; let q = null; for (const d of ED.destinos) { if (!d.el.isConnected) continue; const r = d.el.getBoundingClientRect(); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom) q = d }
        if (en && en !== q) en.fuera && en.fuera(); en = q; const ok = q && q.sobre ? q.sobre(D, e.clientX, e.clientY) !== false : !!q; f.classList.toggle('no', !ok);
      };
      const suelta = e => { removeEventListener('pointermove', mueve); removeEventListener('pointerup', suelta); removeEventListener('pointercancel', suelta); document.body.classList.remove('arrastrando'); if (f) { f.remove(); if (en) { en.fuera && en.fuera(); if (e.type === 'pointerup') en.suelta(D, e.clientX, e.clientY) } } };
      addEventListener('pointermove', mueve); addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
      const tapa = ev => { if (movio) { ev.stopImmediatePropagation(); ev.preventDefault() } }; el.addEventListener('click', tapa, { capture: true }); addEventListener('pointerup', () => setTimeout(() => el.removeEventListener('click', tapa, { capture: true })), { once: true });
    });
    if (toca) el.addEventListener('click', e => { e.preventDefault(); toca(typeof dato === 'function' ? dato() : dato) });
    return el;
  };
})();
