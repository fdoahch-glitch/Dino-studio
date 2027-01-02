'use strict';
/* El proyecto: capítulos hechos de escenas; cada escena tiene cosas, cámara, voces y sonidos.
   Todo cambio pasa por ED.haz, que guarda para poder deshacer. */
(() => {
  const { id, lim, mez, suave } = ED;
  ED.VERSION_DOC = 1; ED.LEJOS_Z = 16;
  ED.proyectoNuevo = (nombre = 'Capítulo 1', formato = '16:9') => {
    const d = { v: ED.VERSION_DOC, id: id('p'), serie: 'Huellas', nombre, formato, fps: 30, escenas: [], elenco: {}, piezas: {}, imagenes: {}, audios: {}, subtitulos: { ver: true, estilo: 'cuento' }, estilo: '', creado: new Date().toISOString() };
    d.escenas.push(ED.escenaNueva('bosque'));
    return d;
  };
  ED.escenaNueva = (tema = 'bosque', o = {}) => ({
    id: id('e'), nombre: o.nombre || 'Escena', dur: o.dur || 8, fondo: { tema, clima: '', viento: 1, nubes: 1, ...(o.fondo || {}) },
    obj: [], cam: [], voces: [], son: [], musica: null, trans: { k: 'corte', d: .6 },
  });
  ED.objetoNuevo = (tipo, ref, x = 0, z = 126, o = {}) => ({ id: id('o'), tipo, ref, x: Math.round(x), z: Math.round(z), y: 0, s: 1, f: 1, plano: 'normal', clips: [], ...o });

  /* ---------- deshacer y rehacer ---------- */
  const H = ED.historia = { atras: [], adelante: [] };
  const TOPE = 80;
  let ultimo = '', ultimoT = 0;
  ED.haz = (que, f) => { // que: nombre del cambio. Los repetidos y seguidos (arrastrar) cuentan como uno solo
    const ahora = Date.now(), junta = que && que === ultimo && ahora - ultimoT < 900;
    if (!junta) { H.atras.push(JSON.stringify(ED.doc)); if (H.atras.length > TOPE) H.atras.shift(); }
    H.adelante.length = 0; ultimo = que; ultimoT = ahora;
    const r = f(ED.doc); ED.tocado(); return r;
  };
  ED.tocado = () => { ED.serie = (ED.serie || 0) + 1; ED.sucio = true; ED.avisa('cambio') };
  const vuelve = (de, a) => { if (!de.length) return false; a.push(JSON.stringify(ED.doc)); ED.doc = JSON.parse(de.pop()); ultimo = ''; ED.revisaSeleccion(); ED.tocado(); return true };
  ED.deshacer = () => vuelve(H.atras, H.adelante);
  ED.rehacer = () => vuelve(H.adelante, H.atras);

  /* ---------- qué está elegido ---------- */
  ED.sel = { escena: null, obj: null, clip: null, tipo: null };
  ED.escena = () => ED.doc.escenas.find(e => e.id === ED.sel.escena) || ED.doc.escenas[0];
  ED.objeto = (oid = ED.sel.obj, e = ED.escena()) => e && e.obj.find(o => o.id === oid) || null;
  ED.elige = (q = {}) => { Object.assign(ED.sel, { obj: null, clip: null, tipo: null }, q); ED.avisa('seleccion') };
  ED.revisaSeleccion = () => { const e = ED.escena(); ED.sel.escena = e.id; if (!ED.objeto()) { ED.sel.obj = null; if (ED.sel.tipo === 'obj') { ED.sel.clip = null; ED.sel.tipo = null } } ED.avisa('seleccion') };
  ED.pon = (doc, ruta = null) => { ED.doc = ED.repara(doc); ED.ruta = ruta; H.atras.length = H.adelante.length = 0; ED.sel = { escena: ED.doc.escenas[0].id, obj: null, clip: null, tipo: null }; ED.t = 0; ED.serie = (ED.serie || 0) + 1; ED.sucio = false; ED.avisa('proyecto'); ED.avisa('cambio'); ED.avisa('seleccion') };
  /* completa lo que falte en proyectos viejos o a medias */
  ED.repara = d => {
    const b = ED.proyectoNuevo(); for (const k in b) if (d[k] === undefined) d[k] = b[k];
    if (!d.escenas.length) d.escenas = b.escenas;
    for (const e of d.escenas) { const n = ED.escenaNueva(); for (const k in n) if (e[k] === undefined) e[k] = n[k]; for (const o of e.obj) { if (!o.clips) o.clips = []; if (o.s === undefined) o.s = 1; if (!o.plano) o.plano = 'normal' } }
    return d;
  };
  ED.durTotal = (d = ED.doc) => d.escenas.reduce((s, e) => s + e.dur, 0);
  ED.inicioDe = (eid, d = ED.doc) => { let s = 0; for (const e of d.escenas) { if (e.id === eid) return s; s += e.dur } return s };

  /* ---------- clips ---------- */
  ED.PISTAS = { mov: 'Moverse', ges: 'Gestos', cara: 'Cara', comp: 'Qué le pasa', vista: 'Vista' };
  ED.ponClip = (o, p, a, t, extra = {}) => { // busca un hueco libre en la pista desde t
    const L = o.clips.filter(k => k.p === p).sort((a, b) => a.t - b.t);
    const base = { mov: ED.MOVES, ges: o.tipo === 'actor' ? ED.GESTOS : ED.GESTOS_ANIMAL, comp: ED.SUCESOS, cara: ED.CARAS, vista: ED.VISTAS_NAT }[p][a] || {};
    const d = extra.d || base.d || 1.5;
    t = Math.max(0, Math.round(t * 20) / 20);
    for (const k of L) if (t < k.t + k.d - .01 && t + d > k.t + .01) t = k.t + k.d;
    const c = { id: id('k'), p, a, t, d, ...extra }; o.clips.push(c); o.clips.sort((a, b) => a.t - b.t);
    return c;
  };
  ED.alargaEscena = (e, hasta) => { if (hasta > e.dur) e.dur = Math.ceil(hasta * 2) / 2 };

  /* ---------- dónde está cada cosa en el segundo t ---------- */
  const medio = () => ED.anchoDe(ED.doc.formato) / 2;
  const fuera = () => ED.fuera_ || medio() + 190; // las miniaturas tienen su propia orilla
  ED.posicion = (o, t) => { // solo cuentas, sin dibujar
    const r = { x: o.x, z: o.z, y: o.y || 0, f: o.f, ver: true, al: 1, es: 1, mov: null, w: 0, u: 0, tt: 0, giro: 0 };
    const M = o.clips.filter(k => k.p === 'mov');
    const pri = M[0]; if (pri && pri.a === 'entra' && t < pri.t) r.ver = false;
    for (const k of M) {
      if (k.t > t) break;
      const u = lim((t - k.t) / k.d, 0, 1), tt = t - k.t, fin = tt >= k.d;
      r.mov = null;
      if (k.a === 'entra') {
        const E = ED.ENTRADAS[k.como] || ED.ENTRADAS.izq; r.ver = true;
        if (E.lado) { const m = ED.MOVES[E.m], x1 = r.x, dx = -E.lado * fuera(), q = m.ritmo(u); r.f = -E.lado; if (!fin) { r.x = x1 - dx * (1 - q); r.mov = m; r.w = fuera() * q; r.u = u; r.tt = tt } }
        else if (!fin) {
          if (E.cae) { const c = Math.min(1, tt / (k.d * .55)); r.y -= 720 * (1 - c * c); r.pose = c < 1 ? 'cae' : 'aterriza'; r.u = c < 1 ? c : (u - .55) / .45 }
          if (E.flota) { r.y -= 620 * (1 - suave(u)); r.x += Math.sin(tt * 2.4) * 36 * (1 - u); r.pose = 'flota' }
          if (E.asoma) r.hunde = 1 - suave(u * 1.1);
          if (E.brinco) { const c = ED.altoSalto(u, 190); r.x -= r.f * fuera() * (1 - u); r.y -= c; r.pose = 'salto'; r.u = u }
          if (E.humo) r.al = u > .25 ? 1 : 0;
          if (E.fundido) r.al = u;
          if (E.crece) r.es = 1 - Math.exp(-u * 6) * Math.cos(u * 14);
          if (E.hondo) { const q = ED.MOVES[E.m].ritmo(u); r.es = mez(.16, 1, q * q); r.z = mez(ED.LEJOS_Z, r.z, q * q); r.al = Math.min(1, u * 8); r.mov = ED.MOVES[E.m]; r.w = 560 * q; r.u = u; r.tt = tt }
        }
        continue;
      }
      if (k.a === 'sale') {
        const E = ED.SALIDAS[k.como] || ED.SALIDAS.der;
        if (E.lado) { const m = ED.MOVES[E.m], q = m.ritmo(u); r.f = E.lado; r.x += E.lado * fuera() * q; r.mov = fin ? null : m; r.w = fuera() * q; r.u = u; r.tt = tt }
        if (E.hondo) { const q = ED.MOVES[E.m].ritmo(u), s = 1 - (1 - q) * (1 - q); r.es = mez(1, .16, s); r.z = mez(r.z, ED.LEJOS_Z, s); r.al = Math.min(1, (1 - u) * 8); r.mov = fin ? null : ED.MOVES[E.m]; r.w = 560 * q; r.u = u; r.tt = tt }
        if (E.vuela) { r.y -= 900 * u * u; r.x += r.f * 500 * u * u; r.pose = 'cae' }
        if (E.asoma) r.hunde = suave(u); if (E.humo) r.al = u < .3 ? 1 : 0; if (E.fundido) r.al = 1 - u; if (E.crece) r.es = 1 - suave(u);
        if (fin) r.ver = false;
        continue;
      }
      if (k.a === 'mira') { r.f = k.f || -r.f; continue }
      const m = ED.MOVES[k.a]; if (!m) continue;
      const x0 = r.x, z0 = r.z, y0 = r.y, x1 = k.x === undefined ? x0 : k.x, z1 = k.z === undefined ? z0 : k.z, y1 = k.y === undefined ? y0 : k.y, q = m.ritmo(u), L = Math.hypot(x1 - x0, z1 - z0);
      r.x = mez(x0, x1, q); r.z = mez(z0, z1, q); r.y = mez(y0, y1, q);
      if (Math.abs(x1 - x0) > 4) r.f = (x1 > x0) === !m.atras ? 1 : -1;
      if (!fin) { r.mov = m; r.w = L * q; r.u = u; r.tt = tt; if (m.salto) r.y -= ED.altoSalto(u, k.alto || m.salto); if (m.alto) r.y -= m.alto(r.w, tt, u) }
    }
    return r;
  };
  ED.finDe = o => o.clips.reduce((s, k) => Math.max(s, k.t + k.d), 0);

  /* ---------- reacciones: el árbol se cae cuando alguien pasa cerca ---------- */
  /* se calcula una vez por cada cambio del proyecto, recorriendo la escena de a poquitos */
  const guardadas = new Map(); let serieR = -1;
  ED.reaccion = (e, o) => {
    if (!o.reac || !o.reac.que) return null;
    if (serieR !== ED.serie) { guardadas.clear(); serieR = ED.serie }
    const k = e.id + o.id; if (guardadas.has(k)) return guardadas.get(k);
    const vivos = e.obj.filter(q => q !== o && ['actor', 'bicho', 'montura', 'mascota', 'jefe', 'piezas'].includes(q.tipo));
    let r = null; const cerca = (p, d) => p.ver && Math.abs(p.x - o.x) < d && Math.abs(p.z - o.z) < 115;
    if (o.reac.cuando === 'golpe') {
      for (const q of vivos) for (const c of q.clips) if (c.p === 'ges' && (ED.GESTOS[c.a] || {}).atk || c.a === 'ataque' || c.a === 'empujar') { const t = c.t + c.d * .35, p = ED.posicion(q, t); if (cerca(p, 190) && (o.x - p.x) * p.f > -40 && (!r || t < r.t)) r = { t, lado: p.f } }
    } else if (o.reac.cuando === 'salto') {
      for (const q of vivos) for (const c of q.clips) if (c.p === 'mov' && (c.a === 'saltar' || c.a === 'entra' && ['cielo', 'brinco'].includes(c.como))) { const t = c.t + c.d * (c.como === 'cielo' ? .55 : .88), p = ED.posicion(q, t + .01); if (cerca(p, 260) && (!r || t < r.t)) r = { t, lado: Math.sign(o.x - p.x) || 1 } }
    } else {
      const antes = new Map();
      for (let t = 0; t <= e.dur && !r; t += .05) for (const q of vivos) { const p = ED.posicion(q, t), c = cerca(p, 80); if (c && antes.get(q) === false) { r = { t, lado: p.f }; break } antes.set(q, c) }
    }
    guardadas.set(k, r); return r;
  };
})();
