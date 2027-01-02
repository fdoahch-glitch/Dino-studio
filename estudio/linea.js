'use strict';
/* Abajo: la tira de escenas y la línea de tiempo. Cada barrita se arrastra, se estira por las orillas y se toca para cambiarla. */
(() => {
  const { h, lim, boton } = ED, red = v => Math.round(v * 20) / 20;
  let tira, zona, nombres, pistas, regla, aguja, pps = 0, ajusta = true, menuV = null;

  /* ---------- escenas ---------- */
  ED.nuevaEscena = () => ED.asistente();
  ED.meteEscena = (e, i = ED.doc.escenas.indexOf(ED.escena()) + 1) => { ED.haz('escena', d => d.escenas.splice(i, 0, e)); ED.para(); ED.t = 0; ED.elige({ escena: e.id }); ED.avisa('escena') };
  const nuevosId = e => { const m = {}; const id = (v, p) => m[v] = m[v] || ED.id(p); e.id = ED.id('e'); for (const o of e.obj) { o.id = id(o.id, 'o'); for (const k of o.clips) k.id = ED.id('k') } for (const o of e.obj) if (o.monta) o.monta = m[o.monta]; for (const c of e.cam) { c.id = ED.id('c'); if (c.quien) c.quien = m[c.quien]; if (c.quien2) c.quien2 = m[c.quien2] } for (const v of e.voces) { v.id = ED.id('v'); if (v.quien) v.quien = m[v.quien] } for (const s of e.son) s.id = ED.id('s'); return e };
  ED.duplicaEscena = (e = ED.escena()) => { const c = nuevosId(ED.copia(e)); c.nombre = e.nombre + ' (otra)'; ED.meteEscena(c, ED.doc.escenas.indexOf(e) + 1) };
  ED.quitaEscena = async (e = ED.escena()) => { if (ED.doc.escenas.length < 2) return ED.dice('Tiene que quedar al menos una escena.'); const i = ED.doc.escenas.indexOf(e); ED.para(); ED.haz('quitar escena', d => d.escenas.splice(i, 1)); ED.t = 0; ED.elige({ escena: ED.doc.escenas[Math.max(0, i - 1)].id }); ED.avisa('escena'); ED.dice('Quité la escena. Ctrl+Z la trae de vuelta.') };
  let firmaT = '', reMini = 0;
  const pintaTira = () => {
    const f = JSON.stringify(ED.doc.escenas.map(e => [e.id, e.nombre, e.dur, e.trans.k])) + ED.doc.formato; if (f !== firmaT) {
      firmaT = f; const an = Math.round(lim(52 * ED.FORMATOS[ED.doc.formato].a, 34, 92));
      tira.replaceChildren(...ED.doc.escenas.flatMap((e, i) => {
        const m = ED.mini({ esc: e }, an, 52, { t0: Math.min(2, e.dur * .4) }); const b = h('button.tarjeta', { type: 'button', 'data-e': e.id, title: e.nombre + '. Arrástrala para cambiar el orden.', onclick: () => { if (ED.sel.escena !== e.id) { ED.para(); ED.t = 0; ED.elige({ escena: e.id }); ED.avisa('escena') } else ED.elige({ escena: e.id }) } }, m, h('span', h('b', (i + 1) + '. ' + e.nombre), h('small', ED.reloj(e.dur))));
        ED.arrastrable(b, { tipo: 'escena', id: e.id, n: e.nombre }); ED.destinos = ED.destinos.filter(d => d.el.isConnected || d.fijo); ED.destinos.push({ el: b, sobre: (d, x) => { if (d.tipo !== 'escena') return false; const r = b.getBoundingClientRect(); b.dataset.va = x < r.left + r.width / 2 ? 'antes' : 'despues' }, fuera: () => delete b.dataset.va, suelta: (d, x) => { if (d.tipo !== 'escena' || d.id === e.id) return; const r = b.getBoundingClientRect(), D = ED.doc.escenas, q = D.find(z => z.id === d.id); ED.haz('orden', () => { D.splice(D.indexOf(q), 1); D.splice(D.indexOf(e) + (x < r.left + r.width / 2 ? 0 : 1), 0, q) }) } });
        return [i ? h('i.paso', { title: 'Paso: ' + ED.TRANSICIONES[e.trans.k], 'data-k': e.trans.k }) : null, b].filter(Boolean);
      }));
    }
    for (const b of tira.querySelectorAll('.tarjeta')) b.setAttribute('aria-pressed', b.dataset.e === ED.sel.escena);
  };
  const otraMini = () => { clearTimeout(reMini); reMini = setTimeout(() => { const e = ED.escena(), b = [...tira.querySelectorAll('.tarjeta')].find(q => q.dataset.e === e.id); if (b) { const v = b.querySelector('canvas'), n = ED.mini({ esc: e }, parseInt(v.style.width), 52, { t0: Math.min(2, e.dur * .4) }); n.pinta(n.t0); v.replaceWith(n) } }, 700) };

  /* ---------- línea de tiempo ---------- */
  const ancho = () => zona.clientWidth - 150;
  const COLOR = { mov: 'mov', ges: 'ges', cara: 'cara', comp: 'comp', vista: 'vista' };
  const barra = (c, o) => { // o: {txt, cl, sel, t, d, pone(t, d), elige, lo, hi, minimo, onda}
    const b = h('div.barra.' + o.cl, { style: { left: o.t * pps + 'px', width: Math.max(8, o.d * pps - 2) + 'px' }, title: o.txt + ' (' + o.t.toFixed(1) + ' s, dura ' + o.d.toFixed(1) + ')', 'aria-pressed': !!o.sel }, o.onda && onda(o.onda, o.d * pps - 2), h('span', o.txt), o.pone && h('i.ori.iz'), o.pone && h('i.ori.de'));
    b.addEventListener('pointerdown', ev => {
      if (ev.button) return; ev.stopPropagation(); ED.para(); const x0 = ev.clientX, lado = ev.target.classList.contains('iz') ? -1 : ev.target.classList.contains('de') ? 1 : 0, t0 = o.t, d0 = o.d; let ya = false; o.elige(); if (!o.pone) return;
      const lo = o.lo === undefined ? 0 : o.lo, hi = o.hi === undefined ? 1e4 : o.hi, iman = [ED.t, 0, ED.escena().dur, ...(o.imanes || [])], pega = v => { for (const m of iman) if (Math.abs(m - v) * pps < 6) return m; return red(v) };
      const m = e => { const dx = (e.clientX - x0) / pps; if (!ya) { if (Math.abs(e.clientX - x0) < 3) return; ya = true; document.body.classList.add('usando') } let t = t0, d = d0; if (!lado) { t = pega(t0 + dx); if (t === red(t0 + dx)) { const f = pega(t0 + dx + d0); if (f !== red(t0 + dx + d0)) t = f - d0 } t = lim(t, lo, Math.max(lo, hi - d0)) } else if (lado > 0) d = lim(pega(t0 + d0 + dx) - t0, .1, hi - t0); else { t = lim(pega(t0 + dx), lo, t0 + d0 - .1); d = t0 + d0 - t } ED.haz('barra' + c.id, () => o.pone(+t.toFixed(3), +d.toFixed(3), lado)) };
      const s = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', s); document.body.classList.remove('usando'); if (ya) ED.avisa('cambio') }; addEventListener('pointermove', m); addEventListener('pointerup', s);
    }); return b;
  };
  const onda = (v, w) => { const a = ED.voz.onda(v); if (!a || w < 6) return null; const c = document.createElement('canvas'); c.className = 'onda'; c.width = Math.min(1200, Math.round(w)); c.height = 24; const X = c.getContext('2d'); X.fillStyle = '#fffa'; for (let x = 0; x < c.width; x += 2) { const i = Math.floor(x / c.width * a.length), k = Math.max(1, a[i] * 22); X.fillRect(x, 12 - k / 2, 1.4, k) } return c };
  const vecinos = (L, c) => { let lo = 0, hi = 1e4; for (const k of L) if (k !== c) { if (k.t < c.t && k.t + k.d > lo) lo = Math.min(c.t, k.t + k.d); if (k.t >= c.t + .001 && k.t < hi) hi = k.t } return { lo, hi: Math.max(hi, c.t + c.d) } };
  const carriles = L => { const F = []; return L.map(q => { let i = F.findIndex(f => f <= q.t + .01); if (i < 0) i = F.push(0) - 1; F[i] = q.t + q.d; return i }) };
  const fila = (rotulo, alto, barras, o = {}) => { nombres.append(h('div.rotulo' + (o.sel ? '.puesta' : '') + (o.cl ? '.' + o.cl : ''), { style: { height: alto + 'px' }, onclick: o.toca }, rotulo)); pistas.append(h('div.pista' + (o.sel ? '.puesta' : '') + (o.cl ? '.' + o.cl : ''), { style: { height: alto + 'px' } }, barras)) };
  const pinta = () => {
    const e = ED.escena(), s = ED.sel; if (ajusta || !pps) pps = Math.max(12, (ancho() - 40) / e.dur); const w = Math.max(ancho(), e.dur * pps + 160), y = zona.scrollTop; nombres.replaceChildren(h('div.rotulo.cero', [['menos', 'Ver más tiempo', () => acerca(1 / 1.35)], ['mirarse', 'Ver la escena entera', () => { ajusta = true; pinta() }], ['lupa', 'Ver más de cerca', () => acerca(1.35)]].map(([i, n, f]) => h('button', { type: 'button', title: n, 'aria-label': n, onclick: f }, ED.ico(i))))); pistas.replaceChildren(); pistas.style.width = w + 'px';
    regla = h('div.regla', { onpointerdown: agarraAguja }); const paso = [.5, 1, 2, 5, 10, 20, 30, 60].find(p => p * pps >= 46) || 60; for (let t = 0; t <= w / pps; t += paso) regla.append(h('span', { style: { left: t * pps + 'px' } }, paso < 1 ? t.toFixed(1) : t + ' s')); pistas.append(regla);
    // cámara
    const C = [...e.cam].sort((a, b) => a.t - b.t); fila([ED.ico('camara'), h('b', 'Cámara')], 30, C.map(c => { const T = ED.CAMARAS[c.a]; return barra(c, { txt: T.n, cl: 'cam' + (T.tiembla || T.mano ? '.fx' : ''), t: c.t, d: c.d, sel: s.clip === c.id, elige: () => ED.elige({ escena: e.id, clip: c.id, tipo: 'cam' }), pone: (t, d) => { c.t = t; c.d = d } }) }), { toca: () => ED.abreSeccion('camara') });
    // personajes y objetos con acciones
    for (const o of e.obj) {
      if (o.tipo === 'texto' || o.tipo === 'efecto') continue; const sel = s.obj === o.id, vivo = ED.esVivo(o); if (!vivo && !sel && !o.clips.length) continue; const PI = vivo ? ['mov', 'ges', 'cara', ...(ED.conVistas(o) || ED.esNatural(o) || o.clips.some(k => k.p === 'vista') ? ['vista'] : [])] : ['mov', 'comp'], alto = sel ? 26 * PI.length + 6 : 34;
      const B = o.clips.map(k => { const lane = PI.indexOf(k.p), n = vecinos(o.clips.filter(q => q.p === k.p), k), b = barra(k, { txt: ED.nombreClip(o, k) || k.a, cl: COLOR[k.p] + (sel ? '' : '.mini_'), t: k.t, d: k.d, sel: s.clip === k.id, lo: n.lo, hi: n.hi, imanes: e.voces.flatMap(v => [v.t, v.t + v.d]), elige: () => ED.elige({ escena: e.id, obj: o.id, clip: k.id, tipo: 'obj' }), pone: (t, d, l) => { k.t = t; k.d = d; if (l) k.durFija = 1 } }); b.style.top = (sel ? 3 + lane * 26 : 3 + Math.min(1, lane) * 15) + 'px'; return b });
      const m = ED.mini({ o: { ...ED.copia(o), id: 'l' + o.id, x: 0, y: 0, z: 126, s: 1, f: 1, plano: 'normal', clips: [], monta: null, reac: null, oculto: false } }, 28, 28); fila([m, h('b', ED.nombreDe(o, ED.doc)), sel && h('em', { html: PI.map(p => `<i>${ED.PISTAS[p]}</i>`).join('') })], alto, B, { sel, cl: 'obj', toca: () => ED.elige({ escena: e.id, obj: o.id, tipo: 'obj' }) });
    }
    // textos y efectos
    const G = (nom, ico, L, cl, f, sec) => { if (!L.length) return; const K = carriles(L.map(q => ({ t: q.t0 !== undefined ? q.t0 : q.t, d: q.d || 1 }))), n = Math.max(0, ...K) + 1; fila([ED.ico(ico), h('b', nom)], n * 24 + 6, L.map((q, i) => { const b = f(q); b.style.top = 3 + K[i] * 24 + 'px'; return b }), { toca: () => sec && ED.abreSeccion(sec) }) };
    const T = e.obj.filter(o => o.tipo === 'texto' || o.tipo === 'efecto').sort((a, b) => a.t0 - b.t0);
    G('Textos y efectos', 'efectos', T, '', o => barra(o, { txt: o.tipo === 'texto' ? o.texto.split('\n')[0] : ED.EFECTOS[o.ref].n, cl: o.tipo === 'texto' ? 'txt' : 'efe', t: o.t0, d: o.d, sel: s.obj === o.id, elige: () => ED.elige({ escena: e.id, obj: o.id, tipo: 'obj' }), pone: (t, d) => { o.t0 = t; o.d = d } }));
    G('Voces', 'micro', [...e.voces].sort((a, b) => a.t - b.t), '', v => { const o = e.obj.find(q => q.id === v.quien); return barra(v, { txt: (o ? ED.nombreDe(o, ED.doc) : 'Narrador') + ': ' + (v.texto || '…'), cl: 'voz' + (v.audio ? '' : '.sin'), t: v.t, d: v.d, onda: v.audio && v, sel: s.clip === v.id, elige: () => ED.elige({ escena: e.id, clip: v.id, tipo: 'voz' }), pone: (t, d, l) => { if (v.audio) { const r = ED.doc.audios[v.audio.id], mx = r ? r.d : 99; if (l < 0) v.audio.ini = lim((v.audio.ini || 0) + t - v.t, 0, mx); d = Math.min(d, mx - (v.audio.ini || 0)) } v.t = t; v.d = d } }) });
    G('Sonidos', 'volumen', [...e.son].sort((a, b) => a.t - b.t), '', c => barra(c, { txt: c.n || 'Sonido', cl: 'son', t: c.t, d: c.d || 1, sel: s.clip === c.id, elige: () => ED.elige({ escena: e.id, clip: c.id, tipo: 'son' }), pone: (t, d) => { c.t = t; c.d = d } }), 'sonidos');
    if (e.musica) fila([ED.ico('musica'), h('b', 'Música')], 26, h('div.barra.mus', { style: { left: 0, width: e.dur * pps - 2 + 'px', top: '2px' }, onpointerdown: ev => { ev.stopPropagation(); ED.elige({ escena: e.id }) } }, h('span', e.musica.n || ED.CANCIONES[e.musica.k])), { toca: () => ED.abreSeccion('sonidos') });
    if (!e.obj.length) pistas.append(h('p.nota.vacia', 'Arrastra personajes y cosas desde la biblioteca al escenario.'));
    pistas.append(h('div.fin', { style: { left: e.dur * pps + 'px' }, title: 'Final de la escena. Arrástralo para alargarla.', onpointerdown: ev => { ev.stopPropagation(); const x0 = ev.clientX, d0 = e.dur, k = pps; ajusta = false; const m = q => ED.haz('fin', () => { e.dur = lim(Math.round((d0 + (q.clientX - x0) / k) * 10) / 10, 1, 600); if (ED.t > e.dur) ED.vaA(e.dur) }), z = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', z) }; addEventListener('pointermove', m); addEventListener('pointerup', z) } }), aguja = h('div.aguja', h('i', { onpointerdown: agarraAguja }))); ponAguja(); zona.scrollTop = y;
  };
  const ponAguja = () => { if (aguja) { aguja.style.transform = `translateX(${ED.t * pps}px)`; if (ED.tocando) { const x = ED.t * pps, a = zona.scrollLeft, w = ancho(); if (x > a + w - 60 || x < a) zona.scrollLeft = Math.max(0, x - 60) } } };
  const agarraAguja = ev => { ev.stopPropagation(); ED.para(); const m = e => { const r = pistas.getBoundingClientRect(); ED.vaA(Math.round((e.clientX - r.left) / pps * 20) / 20) }, s = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', s) }; m(ev); addEventListener('pointermove', m); addEventListener('pointerup', s) };
  const acerca = (k, cx) => { const c = cx === undefined ? ED.t * pps - zona.scrollLeft : cx, t = (zona.scrollLeft + c) / pps; ajusta = false; pps = lim(pps * k, 6, 320); pinta(); zona.scrollLeft = t * pps - c };
  ED.armaLinea = () => {
    tira = h('div.tira', { 'aria-label': 'Escenas' }); nombres = h('div.nombres'); pistas = h('div.pistas', { onpointerdown: ev => { if (ev.target.closest('.barra')) return; agarraAguja(ev) } }); zona = h('div.zona', nombres, pistas);
    zona.addEventListener('wheel', e => { if (e.ctrlKey) { e.preventDefault(); acerca(e.deltaY < 0 ? 1.2 : 1 / 1.2, e.clientX - zona.getBoundingClientRect().left - 150) } }, { passive: false });
    const herr = h('div.herr', boton('textos', 'Diálogo', async () => { const o = ED.objeto(), q = o && ED.esVivo(o) ? o : null; const t = await ED.pide(q ? '¿Qué dice ' + ED.nombreDe(q, ED.doc) + '?' : '¿Qué dice el narrador?', '', { largo: 1, si: 'Listo', nota: q ? '' : 'Para que hable un personaje, elígelo antes en el escenario.' }); if (t) ED.diceAlgo(q, t) }, 'suave alto'));
    ED.destinos.push({ el: zona, fijo: 1, sobre: (d, x) => { if (d.tipo === 'escena') return false; const r = pistas.getBoundingClientRect(); ED.vaA((x - r.left) / pps) }, suelta: d => { if (d.tipo === 'accion') d.toca(); else ED.agrega(d) } });
    let pend = 0; const pronto = () => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; if (!zona.isConnected) return; pintaTira(); pinta() }) }; ED.cuando('cambio', () => { pronto(); otraMini() }); ED.cuando('seleccion', pronto); ED.cuando('audio', pronto); ED.cuando('escena', () => { ajusta = true; pronto() }); ED.cuando('proyecto', () => { firmaT = ''; ajusta = true; pronto() }); ED.cuando('tiempo', ponAguja); addEventListener('resize', () => { if (ajusta) pronto() });
    return h('section.linea', h('div.cabeza', tira, boton('mas', 'Nueva escena', () => ED.nuevaEscena(), 'ambar nueva'), herr), zona);
  };
})();
