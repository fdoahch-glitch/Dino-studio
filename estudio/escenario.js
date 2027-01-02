'use strict';
/* El escenario: donde se ve la escena, se eligen las cosas y se arrastran. También lleva el reloj y la reproducción. */
(() => {
  const { h, lim, boton } = ED, VIVOS = ['actor', 'bicho', 'montura', 'mascota', 'jefe'];
  ED.esVivo = o => !!o && VIVOS.includes(o.tipo);
  ED.t = 0; ED.tocando = null; ED.modoTocar = 'escena';
  const E = {}; let lienzo, X, marco, capa, svg, sucio = true, tam = [0, 0], guias = null;
  ED.vista = E; ED.redibuja = () => { sucio = true };

  /* ---------- reloj ---------- */
  ED.vaA = (t, e) => { if (e && e.id !== ED.sel.escena) { ED.sel.escena = e.id; ED.sel.obj = ED.sel.clip = ED.sel.tipo = null; ED.avisa('seleccion'); ED.avisa('escena') } ED.t = lim(t, 0, ED.escena().dur); sucio = true; ED.avisa('tiempo') };
  let turno = 0;
  ED.para = () => { turno++; const T = ED.tocando; ED.tocando = null; if (T) { ED.audio.calla(T.nodos); ED.avisa('tocar'); sucio = true } };
  /* toca desde ED.t. o: {hasta, todo, alFin, salta (voz que se está grabando), mudo} */
  ED.toca = async (o = {}) => {
    ED.para(); const yo = ++turno, A = ED.audio, ctx = A.abre(), e = ED.escena(), todo = o.todo === undefined ? ED.modoTocar === 'todo' : o.todo;
    if (ED.t >= e.dur - .05 && !o.hasta) { if (todo && ED.doc.escenas[ED.doc.escenas.length - 1] !== e) ED.vaA(0, ED.doc.escenas[ED.doc.escenas.indexOf(e) + 1]); else ED.vaA(0, todo ? ED.doc.escenas[0] : e) }
    const esc = ED.escena(), T = { t0: ED.t, base: todo ? ED.inicioDe(esc.id) : 0, todo, hasta: o.hasta, alFin: o.alFin, nodos: [], ini: 0, vuelve: o.vuelve }; ED.tocando = T; ED.avisa('tocar');
    let L = []; if (!o.mudo) try { L = await A.lista(todo ? null : esc.id, { salta: o.salta }) } catch (err) { console.warn('sonido', err) } if (yo !== turno) return;
    T.ini = ctx.currentTime + .06; T.nodos = A.arma(ctx, A.sal, L, T.base + T.t0, T.ini, T.hasta ? T.base + T.hasta : 1e9); T.lista = true; o.alPartir && o.alPartir(T.ini); return T;
  };
  ED.prevista = (a, b, queda = b) => { ED.t = a; ED.toca({ hasta: b, todo: false, alFin: () => ED.vaA(queda) }) }; // muestra un pedacito
  const avanza = () => {
    const T = ED.tocando; if (!T || !T.lista) return; const s = Math.max(0, ED.audio.ctx.currentTime - T.ini - (ED.audio.ctx.outputLatency || 0)); let t = T.base + T.t0 + s, e = ED.escena();
    if (T.todo) { let q = 0, k = null; for (const x of ED.doc.escenas) { if (t < q + x.dur) { k = x; break } q += x.dur } if (!k) { ED.para(); ED.vaA(e.dur); T.alFin && T.alFin(); return } if (k !== e) { ED.sel.escena = k.id; ED.sel.obj = ED.sel.clip = ED.sel.tipo = null; ED.avisa('seleccion'); ED.avisa('escena') } ED.t = t - q }
    else { const fin = T.hasta || e.dur; if (t >= fin) { ED.para(); ED.t = Math.min(fin, e.dur); ED.avisa('tiempo'); T.alFin && T.alFin(); return } ED.t = t }
    sucio = true; ED.avisa('tiempo');
  };

  /* ---------- dibujar ---------- */
  const cuadro = () => {
    requestAnimationFrame(cuadro); if (!lienzo || !ED.doc) return; avanza(); if (!lienzo.isConnected) return; mide(); if (!sucio) return; sucio = false;
    const e = ED.escena(); ED.dibuja(X, e, ED.t, { q: tam[1] / 600, encuadre: E, qFondo: 1.6 }); marcas();
  };
  const mide = () => { const r = marco.getBoundingClientRect(), A = ED.anchoDe(ED.doc.formato), k = Math.min((r.width - 20) / A, (r.height - 20) / 600); if (k <= 0) return; const w = Math.round(A * k), a = Math.round(600 * k); if (E.px === k && E.wpx === w) return; E.px = k; E.wpx = w; const d = Math.min(2, devicePixelRatio || 1); lienzo.width = Math.round(w * d); lienzo.height = Math.round(a * d); tam = [lienzo.width, lienzo.height]; hoja.style.width = w + 'px'; hoja.style.height = a + 'px'; sucio = true };
  let hoja;

  /* caja en pantalla (en unidades del lienzo) de un objeto */
  const caja = (o, t = ED.t) => {
    const e = ED.escena();
    if (o.tipo === 'texto') { const est = o.estilo || 'titulo', A = E.A, n = (o.tam || 1) * ({ titulo: 72, cartel: 40, globo: 28, grito: 92, nota: 30, creditos: 34 }[est]) * Math.min(1, Math.max(.62, A / 900)), largo = (o.texto || 'Escribe aquí').length * n * .5, mx = est === 'globo' ? 330 : A * .86, w = Math.min(largo, mx) + 40, l = Math.ceil(largo / mx) * n * 1.15 + 20; return { x: A / 2 + o.x * A / 2 - w / 2, y: o.z - l / 2, w, h: l, ver: t >= (o.t0 || 0) && t <= (o.t0 || 0) + (o.d || 3) } }
    if (o.tipo === 'efecto') { const [x, y] = ED.aPantalla(E, o.plano, o.x, o.z + (o.y || 0)), k = E.z * o.s; return { x: x - 80 * k, y: y - 150 * k, w: 160 * k, h: 170 * k, ver: t >= (o.t0 || 0) && t <= (o.t0 || 0) + (o.d || 2) } }
    const r = ED.lugar(e, o, t), c = ED.capa(E, o.plano), cq = (o.plano || 'normal') === 'normal' ? ED.escalaZ(r.z) : 1, k = c.z * cq * r.es, est = o.tipo === 'cosa' ? ED.estadoObjeto(e, o, t) : { dx: 0, dy: 0 }, [x, y] = ED.aPantalla(E, o.plano, r.x + est.dx, r.z + r.y + est.dy), ac = o.tipo === 'actor', w = Math.max(34, ED.anchoObj(o) * k * (ac ? 1.5 : 1)), a = Math.max(34, ED.altoDe(o) * k * (ac ? 1.17 : 1.04));
    return { x: x - w / 2, y: y - a, w, h: a + 6, ver: r.ver && r.al > 0, r };
  };
  ED.cajaDe = caja;
  const busca = (px, py) => { // de adelante hacia atrás
    const ORD = { delante: 4, normal: 3, atras: 2, lejos: 1 }, L = ED.escena().obj.filter(o => !o.oculto && !o.fijo).map(o => ({ o, b: caja(o) })).filter(q => q.b.ver && px >= q.b.x && px <= q.b.x + q.b.w && py >= q.b.y && py <= q.b.y + q.b.h);
    const val = ({ o, b }) => (o.tipo === 'texto' ? 9e4 : (ORD[o.plano] || 3) * 1e4) + (b.r ? b.r.z : o.z) + (ED.esVivo(o) ? 40 : 0) - (o.tipo === 'efecto' ? 200 : 0); L.sort((a, b) => val(b) - val(a)); return L[0] && L[0].o;
  };
  const punto = e => { const r = lienzo.getBoundingClientRect(); return [(e.clientX - r.left) / E.px, (e.clientY - r.top) / E.px] };
  ED.puntoMundo = (cx, cy, plano) => { const [x, y] = punto({ clientX: cx, clientY: cy }); return ED.aMundo(E, plano, x, y) };

  /* ---------- marcas de selección ---------- */
  const S = (t, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); return e };
  const marcas = () => {
    const o = ED.objeto(); svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${E.A || 1067} 600`); capa.hidden = !o || !!ED.tocando; if (ED.tocando) return;
    if (guias) for (const l of guias) svg.append(S('line', { ...l, class: 'guia' }));
    if (!o) return; const b = caja(o); capa.classList.toggle('apagada', !b.ver); const k = E.px; Object.assign(capa.style, { left: b.x * k + 'px', top: b.y * k + 'px', width: b.w * k + 'px', height: b.h * k + 'px' }); capa.classList.toggle('abajo', b.y * k < 52);
    // camino de los movimientos
    if (ED.esVivo(o) || o.tipo === 'cosa') for (const c of o.clips) if (c.p === 'mov' && (c.x !== undefined)) {
      const a = ED.posicion(o, c.t), z = ED.posicion(o, c.t + c.d), [x0, y0] = ED.aPantalla(E, o.plano, a.x, a.z), [x1, y1] = ED.aPantalla(E, o.plano, z.x, z.z + (z.y || 0)), viva = c.id === ED.sel.clip;
      svg.append(S('path', { d: `M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.min(y0, y1) - 26} ${x1} ${y1}`, class: 'camino' + (viva ? ' viva' : '') }), S('circle', { cx: x0, cy: y0, r: 5, class: 'parte' })); const g = S('g', { class: 'meta' + (viva ? ' viva' : ''), transform: `translate(${x1} ${y1})`, 'data-clip': c.id }); g.append(S('circle', { r: 15 }), S('path', { d: 'M-5 7V-8l11 4-11 4' })); svg.append(g);
    }
  };

  /* ---------- mover ---------- */
  const ultimoMov = (o, t) => { let r = null; for (const c of o.clips) if (c.p === 'mov' && c.x !== undefined && c.t <= t + 1e-6) r = c; return r };
  ED.ponEn = (o, x, z, y) => { // cambia el lugar que se ve ahora: el de partida o el de llegada del último movimiento
    const c = ultimoMov(o, ED.t); if (c) { c.x = Math.round(x); c.z = Math.round(z) } else { o.x = Math.round(x); o.z = Math.round(z) } if (y !== undefined) o.y = Math.round(y);
  };
  const LIM = o => o.tipo === 'texto' ? [0, 600] : (o.plano || 'normal') === 'normal' ? [16, 236] : [-160, 240];
  const imanes = (o, x, z) => { // se pega a la altura y al centro de los demás
    guias = []; if (o.tipo === 'texto' || (o.plano || 'normal') !== 'normal') return [x, z];
    for (const q of ED.escena().obj) { if (q === o || !ED.esVivo(q) || q.oculto) continue; const p = ED.lugar(ED.escena(), q, ED.t); if (!p.ver) continue; if (Math.abs(p.z - z) < 7 / E.z) { z = p.z; const y = ED.aPantalla(E, 'normal', 0, z)[1]; guias.push({ x1: 0, x2: E.A, y1: y, y2: y }); break } }
    if (Math.abs(x - E.x) < 9 / E.z) { x = E.x; guias.push({ x1: E.A / 2, x2: E.A / 2, y1: 0, y2: 600 }) } return [x, z];
  };
  const abajo = e => {
    if (e.button || ED.tocando) { if (ED.tocando) ED.para(); return } const [px, py] = punto(e), meta = e.target.closest && e.target.closest('.meta');
    if (meta) { const o = ED.objeto(), c = o.clips.find(k => k.id === meta.dataset.clip); ED.elige({ escena: ED.sel.escena, obj: o.id, clip: c.id, tipo: 'obj' }); return arrastra(e, (dx, dy) => { const z = ED.capa(E, o.plano).z; return ED.haz('meta', () => { let [x, zz] = imanes(o, c.x0 + dx / z, lim(c.z0 + dy / z, ...LIM(o))); c.x = Math.round(x); c.z = Math.round(zz); ritmo(o, c) }) }, () => { c.x0 = c.x; c.z0 = c.z === undefined ? ED.posicion(o, c.t).z : c.z }, () => { delete c.x0; delete c.z0; ED.vaA(c.t + c.d) }) }
    let o = busca(px, py); if (o && o.id !== ED.sel.obj && ED.objeto() && e.altKey) o = ED.objeto(); if (!o) { ED.elige({ escena: ED.sel.escena }); return } if (o.id !== ED.sel.obj) ED.elige({ escena: ED.sel.escena, obj: o.id, tipo: 'obj' });
    const id = o.id; let ini; arrastra(e, (dx, dy, ev) => ED.haz('mover' + id, () => {
      const o = ED.objeto(id); if (o.tipo === 'texto') { o.x = +lim(ini.x + dx / (E.A / 2), -1, 1).toFixed(3); o.z = Math.round(lim(ini.z + dy, 20, 580)); if (Math.abs(o.x) < .03) o.x = 0; return } const k = ED.capa(E, o.plano).z;
      if (ev.shiftKey || ED.esAire(o)) return ED.ponEn(o, ini.x + dx / k, ini.z, ini.y + dy / k); const [x, z] = imanes(o, ini.x + dx / k, lim(ini.z + dy / k, ...LIM(o))); ED.ponEn(o, x, z);
    }), () => { const o = ED.objeto(id); ini = o.tipo === 'texto' || o.tipo === 'efecto' ? { x: o.x, z: o.z, y: o.y || 0 } : (() => { const c = ultimoMov(o, ED.t); return c ? { x: c.x, z: c.z === undefined ? o.z : c.z, y: o.y || 0 } : { x: o.x, z: o.z, y: o.y || 0 } })() });
  };
  const ritmo = (o, c) => { const m = ED.MOVES[c.a], a = ED.posicion(o, c.t), L = Math.hypot(c.x - a.x, (c.z || a.z) - a.z); if (m && m.v && !c.durFija) c.d = Math.round(lim(L / m.v / (o.s > 1 ? 1 : 1), .4, 30) * 20) / 20 }; ED.ritmo = ritmo;
  ED.esAire = o => { const D = ED.COSAS[o.ref]; return !!(D && D.aire && D.grupo === 'cielo') || o.plano === 'lejos' && o.tipo !== 'cosa' };
  const arrastra = (e, mueve, parte, fin) => { const [x0, y0] = punto(e); let ya = false; const m = v => { const [x, y] = punto(v); if (!ya) { if (Math.hypot(x - x0, y - y0) * E.px < 4) return; ya = true; document.body.classList.add('usando'); parte && parte() } mueve(x - x0, y - y0, v) }, s = () => { removeEventListener('pointermove', m); removeEventListener('pointerup', s); guias = null; sucio = true; document.body.classList.remove('usando'); if (ya && fin) fin(); if (ya) ED.avisa('cambio') }; addEventListener('pointermove', m); addEventListener('pointerup', s) };
  const agranda = e => { e.stopPropagation(); e.preventDefault(); const o = ED.objeto(), b = caja(o), cx = b.x + b.w / 2, cy = o.tipo === 'texto' ? b.y + b.h / 2 : b.y + b.h, [x0, y0] = punto(e), d0 = Math.max(20, Math.hypot(x0 - cx, y0 - cy)), c = o.tipo === 'texto' ? 'tam' : 's', v0 = o[c] || 1; arrastra(e, (dx, dy) => ED.haz('tamaño', () => { ED.objeto()[c] = Math.round(lim(v0 * Math.hypot(x0 + dx - cx, y0 + dy - cy) / d0, .2, 5) * 100) / 100 })) };

  /* ---------- acciones sobre el objeto elegido ---------- */
  ED.borraSel = () => {
    const e = ED.escena(), s = ED.sel; if (s.tipo === 'cam') { ED.haz('borrar', () => { e.cam = e.cam.filter(k => k.id !== s.clip) }); return ED.elige({ escena: e.id }) } if (s.tipo === 'voz') { ED.haz('borrar', () => { e.voces = e.voces.filter(k => k.id !== s.clip) }); return ED.elige({ escena: e.id }) } if (s.tipo === 'son') { ED.haz('borrar', () => { e.son = e.son.filter(k => k.id !== s.clip) }); return ED.elige({ escena: e.id }) }
    const o = ED.objeto(); if (!o) return; if (s.clip) { ED.haz('borrar', () => { o.clips = o.clips.filter(k => k.id !== s.clip) }); return ED.elige({ escena: e.id, obj: o.id, tipo: 'obj' }) }
    ED.haz('borrar', () => { e.obj = e.obj.filter(q => q !== o); e.voces = e.voces.filter(v => v.quien !== o.id); for (const q of e.obj) if (q.monta === o.id) delete q.monta; for (const c of e.cam) { if (c.quien === o.id) delete c.quien; if (c.quien2 === o.id) delete c.quien2 } }); ED.elige({ escena: e.id }); ED.dice('Lo quité. Ctrl+Z lo trae de vuelta.');
  };
  ED.duplica = () => { const o = ED.objeto(); if (!o) return; const c = ED.copia(o); c.id = ED.id('o'); for (const k of c.clips) k.id = ED.id('k'); if (c.tipo === 'texto') c.z = Math.min(570, c.z + 40); else { c.x += 90; for (const k of c.clips) if (k.x !== undefined) k.x += 90 } delete c.monta; ED.haz('duplicar', () => ED.escena().obj.push(c)); ED.elige({ escena: ED.sel.escena, obj: c.id, tipo: 'obj' }) };
  ED.voltea = () => { const o = ED.objeto(); if (o) ED.haz('voltear', () => { o.f = -(o.f || 1) }) };

  /* ordenar personajes */
  const actores = () => { const e = ED.escena(); return e.obj.filter(o => ED.esVivo(o) && !o.oculto && !o.monta && (o.plano || 'normal') === 'normal' && ED.posicion(o, ED.t).ver) };
  const sitio = o => ED.posicion(o, ED.t);
  ED.ordena = {
    altura() { const L = actores(); if (L.length < 2) return ED.dice('Pon al menos dos personajes.'); const s = ED.objeto(), z = Math.round(s && L.includes(s) ? sitio(s).z : L.reduce((a, o) => a + sitio(o).z, 0) / L.length); ED.haz('altura', () => L.forEach(o => ED.ponEn(o, sitio(o).x, z))) },
    centrar() { const s = ED.objeto(); if (s && s.tipo === 'texto') return ED.haz('centrar', () => { s.x = 0 }); const L = s && s.tipo !== 'efecto' ? [s] : actores(); if (!L.length) return ED.dice('Pon un personaje primero.'); const X0 = L.map(o => sitio(o).x), m = (Math.min(...X0) + Math.max(...X0)) / 2; ED.haz('centrar', () => L.forEach((o, i) => ED.ponEn(o, X0[i] - m + Math.round(E.x), sitio(o).z))) },
    repartir() { const L = actores().sort((a, b) => sitio(a).x - sitio(b).x); if (L.length < 2) return ED.dice('Pon al menos dos personajes.'); const w = Math.min(E.A / Math.max(1, E.z) - 150, (L.length - 1) * 230); ED.haz('repartir', () => L.forEach((o, i) => ED.ponEn(o, E.x - w / 2 + w * i / (L.length - 1), sitio(o).z))) },
    mirarse() { const L = actores(); if (L.length < 2) return ED.dice('Pon al menos dos personajes.'); const m = L.reduce((a, o) => a + sitio(o).x, 0) / L.length; ED.haz('mirarse', () => L.forEach(o => { const p = sitio(o), f = p.x <= m ? 1 : -1; if (p.f !== f) { if (ED.t < .05 || !o.clips.some(k => k.p === 'mov' && k.t <= ED.t)) o.f = f; else o.clips.push({ id: ED.id('k'), p: 'mov', a: 'mira', f, t: +ED.t.toFixed(2), d: .1 }) } })) },
  };

  /* ---------- agregar ---------- */
  const lugarLibre = o => { const L = ED.escena().obj.filter(q => ED.esVivo(q) === ED.esVivo(o) && q.tipo !== 'texto').map(q => ED.posicion(q, ED.t).x), c = Math.round(E.x || 0); for (const d of [0, -190, 190, -360, 360, -95, 95, -280, 280]) if (Math.abs(d) < (E.A || 1067) / 2 - 60 && !L.some(x => Math.abs(x - c - d) < 90)) return c + d; return c + Math.round((Math.random() - .5) * 300) };
  /* dato: lo que trae una ficha de la biblioteca. en: {x, z} del mundo o nada */
  ED.agrega = (d, en) => {
    if (d.ref && d.ref.startsWith('g:')) d = { ...d, ref: ED.misPersonajes.adopta(d.ref.slice(2)) };
    const e = ED.escena(), t = +ED.t.toFixed(2); let o;
    if (d.tipo === 'fondo') { ED.haz('fondo', () => { e.fondo.tema = d.ref }); return ED.elige({ escena: e.id }) }
    if (d.tipo === 'camara') return ED.ponCamara(d.ref, t);
    if (d.tipo === 'ruido') { const c = { id: ED.id('s'), k: d.ref, audio: d.audio, n: d.n, t, d: d.d || 1, vol: 1 }; ED.haz('sonido', () => e.son.push(c)); ED.elige({ escena: e.id, clip: c.id, tipo: 'son' }); return ED.dice('Sonido puesto en el segundo ' + t.toFixed(1)) }
    if (d.tipo === 'musica') { ED.haz('musica', () => { e.musica = d.ref || d.audio ? { k: d.ref, audio: d.audio, n: d.n, vol: e.musica ? e.musica.vol : 1 } : null }); return ED.dice(d.ref || d.audio ? 'Música de la escena: ' + d.n : 'Escena sin música') }
    if (d.tipo === 'texto') { o = ED.objetoNuevo('texto', 'tx:' + d.ref, 0, { titulo: 190, cartel: 130, globo: 150, grito: 220, nota: 480, creditos: 300 }[d.ref], { estilo: d.ref, texto: { titulo: ED.doc.nombre, cartel: 'Más tarde…', globo: '¡Hola!', grito: '¡PUM!', nota: 'Gorbea, Chile', creditos: 'Fin\n\n' + ED.doc.serie }[d.ref], t0: t, d: d.ref === 'creditos' ? 8 : 3 }); if (en) { const p = ED.aPantalla(E, 'normal', en.x, en.z); o.x = +lim(p[0] / E.A * 2 - 1, -1, 1).toFixed(2); o.z = Math.round(lim(p[1], 30, 570)) } }
    else if (d.tipo === 'efecto') { o = ED.objetoNuevo('efecto', d.ref, en ? en.x : E.x, en ? lim(en.z, 16, 236) : 130, { t0: t, d: ED.EFECTOS[d.ref].d }) }
    else { o = ED.objetoNuevo(d.tipo, d.ref, 0, 126, d.extra ? ED.copia(d.extra) : {}); const D = ED.COSAS[d.ref], aire = D && D.aire && D.grupo === 'cielo';
      if (d.tipo === 'cosa') { o.z = D.grupo === 'arboles' ? 40 : D.grupo === 'casas' ? 46 : 110; o.semilla = Math.floor(Math.random() * 99); if (aire) { o.z = 40; o.y = -190; o.plano = 'lejos' } }
      if (en) { o.x = Math.round(en.x); if (aire) o.y = Math.round(en.z - o.z); else o.z = Math.round(lim(en.z, 16, 236)) } else o.x = lugarLibre(o); if (ED.esVivo(o) && o.x > (E.x || 0) + 40) o.f = -1 }
    ED.haz('agregar', () => { e.obj.push(o); if (o.t0 !== undefined) ED.alargaEscena(e, o.t0 + Math.min(o.d, 4)) }); ED.elige({ escena: e.id, obj: o.id, tipo: 'obj' }); if (o.tipo === 'efecto') ED.prevista(o.t0, Math.min(e.dur, o.t0 + o.d), o.t0 + Math.min(.6, o.d * .4)); return o;
  };
  ED.ponCamara = (a, t = ED.t) => { const e = ED.escena(), T = ED.CAMARAS[a], s = ED.objeto(), o = s && ED.esVivo(s) ? s : e.obj.find(ED.esVivo); if (T.quien && !o) return ED.dice('Pon un personaje primero: esta toma lo mira a él.', 'mal'); const c = { id: ED.id('c'), a, t: +t.toFixed(2), d: T.d, paso: 'corte' }; if (T.quien) c.quien = o.id; if (!T.quien && !T.tiembla && !T.mano) c.x = Math.round(e.camX || 0); ED.haz('camara', () => { if (!T.tiembla && !T.mano) e.cam = e.cam.filter(k => Math.abs(k.t - c.t) > .05 || ED.CAMARAS[k.a].tiembla || ED.CAMARAS[k.a].mano); e.cam.push(c); e.cam.sort((x, y) => x.t - y.t); ED.alargaEscena(e, c.t + 1) }); ED.elige({ escena: e.id, clip: c.id, tipo: 'cam' }); ED.prevista(c.t, Math.min(e.dur, c.t + c.d), Math.min(e.dur, c.t + (T.desde || T.paseo || T.cielo ? c.d : .05))) };
  /* un personaje hace algo, desde el segundo en que está la escena */
  ED.hace = (p, a, extra = {}, o = ED.objeto()) => {
    if (!o) return ED.dice('Elige primero un personaje.'); const e = ED.escena(); let c;
    ED.haz('accion', () => {
      if (p === 'mov' && a === 'entra') { o.clips = o.clips.filter(k => !(k.p === 'mov' && k.a === 'entra')); const E1 = ED.ENTRADAS[extra.como]; const otros = o.clips.filter(k => k.p === 'mov').reduce((m, k) => Math.min(m, k.t), 1e9); let t = ED.t < .2 ? 0 : ED.t; if (t > otros) t = 0; c = ED.ponClip(o, 'mov', 'entra', t, { ...extra, d: E1.d }); if (c.t > t) { o.clips.forEach(k => { if (k !== c && k.p === 'mov') k.t += E1.d }); c.t = t; o.clips.sort((x, y) => x.t - y.t) } }
      else if (p === 'mov' && a === 'sale') { o.clips = o.clips.filter(k => !(k.p === 'mov' && k.a === 'sale')); c = ED.ponClip(o, 'mov', 'sale', Math.max(ED.t, ...o.clips.filter(k => k.p === 'mov').map(k => k.t + k.d), 0), { ...extra, d: ED.SALIDAS[extra.como].d }) }
      else if (p === 'mov' && a !== 'mira') { const m = ED.MOVES[a]; c = ED.ponClip(o, 'mov', a, ED.t, { d: 1.2 }); const q = ED.posicion(o, c.t), mitad = (E.A || 1067) / 2; let dir = q.f * (m.atras ? -1 : 1), dx = m.salto ? 200 : 300, x = q.x + dir * dx; if (Math.abs(x - E.x) > mitad - 50) x = E.x + dir * (mitad - 60); if ((x - q.x) * dir < 80) x = q.x - dir * dx; if (extra.x !== undefined) x = extra.x; c.x = Math.round(x); c.z = Math.round(extra.z === undefined ? q.z : extra.z); ritmo(o, c); if (m.salto) c.d = 1 }
      else c = ED.ponClip(o, p, a, ED.t, extra);
      ED.alargaEscena(e, c.t + c.d);
    });
    ED.elige({ escena: e.id, obj: o.id, clip: c.id, tipo: 'obj' }); ED.prevista(Math.max(0, c.t - .15), Math.min(e.dur, c.t + c.d + .1), Math.min(e.dur, c.t + c.d)); return c;
  };

  /* ---------- la pantalla ---------- */
  ED.armaEscenario = () => {
    lienzo = h('canvas.lienzo', { 'aria-label': 'Escena' }); X = lienzo.getContext('2d'); svg = S('svg', { class: 'marcas', preserveAspectRatio: 'none' });
    capa = h('div.eleccion', h('div.barrita', boton('voltea', '', () => ED.voltea(), '', { nota: 'Darlo vuelta' }), boton('copia', '', () => ED.duplica(), '', { nota: 'Hacer otro igual' }), boton('basura', '', () => { ED.sel.clip = null; ED.borraSel() }, 'rojo', { nota: 'Quitar' })), h('i.esquina', { onpointerdown: agranda, title: 'Arrastra para agrandar o achicar' }));
    capa.firstChild.addEventListener('pointerdown', e => e.stopPropagation()); hoja = h('div.hoja', lienzo, svg, capa); hoja.addEventListener('pointerdown', abajo); marco = h('div.marco', hoja);
    hoja.addEventListener('pointermove', e => { if (e.buttons || ED.tocando) return; const [x, y] = punto(e); hoja.style.cursor = busca(x, y) ? 'grab' : '' }); hoja.addEventListener('dblclick', e => { const o = ED.objeto(); if (o && o.tipo === 'texto') document.querySelector('.panel textarea')?.focus() });
    ED.destinos.push({ el: hoja, sobre: () => { hoja.classList.add('recibe') }, fuera: () => hoja.classList.remove('recibe'), suelta: (d, x, y) => { const D = ED.COSAS[d.ref], pl = D && D.aire && D.grupo === 'cielo' ? 'lejos' : 'normal', [mx, mz] = ED.puntoMundo(x, y, pl); if (d.tipo === 'accion') { const [a, b] = punto({ clientX: x, clientY: y }), o = busca(a, b); if (o) { ED.elige({ escena: ED.sel.escena, obj: o.id, tipo: 'obj' }); d.toca() } return } const vivo = ['actor', 'bicho', 'montura', 'mascota', 'jefe', 'cosa'].includes(d.tipo) && pl === 'normal'; ED.agrega(d, { x: mx, z: vivo ? mz + 30 : mz }) } });
    const play = boton('play', '', () => ED.tocando ? ED.para() : ED.toca(), 'redondo grande verde', { nota: 'Reproducir (barra espaciadora)' }), reloj = h('div.reloj', { title: 'Segundo actual y duración' });
    ED.cuando('tocar', () => { play.firstChild.replaceWith(ED.ico(ED.tocando ? 'pausa' : 'play')); document.body.classList.toggle('tocando', !!ED.tocando) }); const pone = () => { if (ED.doc) { reloj.replaceChildren(h('b', ED.reloj(ED.t)), ' / ' + ED.reloj(ED.escena().dur)) } }; ED.cuando('tiempo', pone); ED.cuando('cambio', pone); ED.cuando('seleccion', pone);
    const herr = (i, n, f) => boton(i, n, f, 'suave alto');
    const barra = h('div.mando', h('div.orden', herr('centrar', 'Centrar', () => ED.ordena.centrar()), herr('altura', 'Misma altura', () => ED.ordena.altura()), herr('repartir', 'Repartir', () => ED.ordena.repartir()), herr('mirarse', 'Mirarse', () => ED.ordena.mirarse())), h('div.toca', boton('inicio', '', () => { ED.para(); ED.vaA(0, ED.modoTocar === 'todo' ? ED.doc.escenas[0] : null) }, 'redondo', { nota: 'Al comienzo' }), play, reloj), h('div.modo', ED.opciones([['escena', 'Esta escena'], ['todo', 'Todo el capítulo']], 'escena', v => { ED.modoTocar = v }, 'chicas')));
    for (const q of ['cambio', 'seleccion', 'foto', 'audio']) ED.cuando(q, () => { sucio = true }); requestAnimationFrame(cuadro); return h('section.escenario', marco, barra);
  };
})();
