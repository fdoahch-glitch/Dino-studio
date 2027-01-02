'use strict';
/* Dibuja una escena en el segundo t. No guarda nada entre cuadros: la misma escena y el mismo segundo dan siempre la misma imagen. */
(() => {
  const { lim, mez, suave } = ED, S = Math.sin;
  const RELOJ = 40; // el reloj del motor parte aquí, para que nada empiece en cero

  /* ---------- la pose de un personaje ---------- */
  const NUM = Object.keys(pose({}));
  const mezcla = (a, b, u) => { const o = {}; for (const k of NUM) { const x = a[k] === undefined ? 0 : a[k], y = b[k] === undefined ? 0 : b[k]; o[k] = mez(+x, +y, u) } return o };
  const ARRIBA = ['sx', 'sy', 'sa', 'fx', 'fy', 'fs', 'fa', 'jaw', 'hr'];
  const TRANSICION = .16;
  const RESTO = o => ({ ...pose({}), an: 0, ...o });

  const poseMov = (r, t) => { // pose que pide el movimiento, o null
    if (r.pose === 'cae') return { p: RESTO({ sx: -56, sy: -134, sa: -120, fx: 62, fy: -128, lx: -24 + S(t * 16) * 8, ly: -10, rx: 28 + S(t * 16) * 8, ry: -20, jaw: 34, tr: 6 }), eye: 'susto' };
    if (r.pose === 'aterriza') { const k = Math.max(0, 1 - r.u * 2.2); return { p: RESTO({ hy: 26 * k, sq: .9 * k, tr: 16 * k, sx: mez(-40, -60, k), fy: mez(-70, -40, k), sy: mez(-62, -30, k) }) } }
    if (r.pose === 'flota') return { p: RESTO({ sx: -10, sy: -150, sa: -90, fx: 30, fy: -150, lx: -10 + S(t * 3) * 8, rx: 16 + S(t * 3) * 8, ly: -6, jaw: 14 }), eye: 'happy' };
    if (r.pose === 'salto') return { p: ED.poseSalto(r.u) };
    if (!r.mov || r.mov.quieto) return null;
    if (r.mov.salto) return { p: ED.poseSalto(r.u) };
    return { p: RESTO(r.mov.pose(r.w / (r.escala || 1), r.tt, r.u)) };
  };
  const gestoEn = (o, t) => { let r = null; for (const k of o.clips) if (k.p === 'ges' && k.t <= t && (t < k.t + k.d || (ED.GESTOS[k.a] || {}).queda)) r = k; return r };
  const poseGesto = (k, t) => { const G = ED.GESTOS[k.a]; if (!G) return null; const tt = Math.min(t - k.t, k.d); let v = G.f(tt, lim(tt / k.d, 0, 1)); return { G, k, tt, u: lim(tt / k.d, 0, 1), p: RESTO(v), hy: v.hy } };

  /* junta caminar, gestos, cara y voz. Es una cuenta cerrada: la mezcla suave entre acciones sale de mirar la acción anterior */
  const cuerpo = (o, t, r, esc) => {
    const k = gestoEn(o, t), base = RESTO(ED.reposo(t + ED.azar(o.id) * 5)); if (o.actitud && ED.GESTOS[o.actitud]) { const G = ED.GESTOS[o.actitud], v = G.f(t, .5); Object.assign(base, RESTO(v)) }
    r.escala = o.s; const m = poseMov(r, t);
    let p = m ? m.p : base, G = null, eye = m && m.eye;
    if (m && r.mov) { const e = Math.min(r.tt, r.mov.salto ? 9 : r.d_ ? r.d_ - r.tt : 9); if (e < TRANSICION) p = mezcla(base, p, suave(e / TRANSICION)) }
    if (k) {
      const q = poseGesto(k, t);
      if (q) {
        const e = q.G.queda && q.tt >= k.d ? 1 : suave(Math.min(q.tt, q.G.queda ? 9 : k.d - q.tt) / TRANSICION);
        let d = q.p; if (m && (q.G.arriba || r.mov)) { d = { ...p }; for (const n of ARRIBA) d[n] = q.p[n]; d.tr = p.tr * .6 + q.p.tr * .6 }
        p = mezcla(p, d, e); G = { ...q, e }; if (e > .5 && q.G.eye) eye = q.G.eye;
      }
    }
    return { p, G, eye };
  };
  const caraEn = (o, t) => { let c = o.cara || null; for (const k of o.clips) if (k.p === 'cara' && k.t <= t && t < k.t + k.d) c = k.a; return c };
  ED.cuerpo = cuerpo;

  /* voz que está diciendo el personaje */
  ED.vozDe = (esc, o, t) => { let r = null; for (const v of esc.voces) if (v.quien === o.id && t >= v.t && t < v.t + v.d) r = v; return r };
  const bocaDeTexto = (v, t) => { // sin grabación todavía: la boca se mueve según el texto
    const n = Math.max(1, (v.texto || 'bla bla').length), s = (t - v.t) / v.d * n, c0 = (v.texto || 'bla bla')[Math.floor(s)] || ' ';
    if (/[\s.,;:!?¡¿…]/.test(c0)) return .08; return (/[aeiouáéíóú]/i.test(c0) ? .85 : .3) * (.75 + .25 * S(t * 31)) * Math.min(1, (v.t + v.d - t) * 8);
  };
  ED.boca = (v, t) => { if (ED.vivo && ED.vivo.id === v.id) return ED.vivo.nivel(); const a = v.audio && ED.voz ? ED.voz.boca(v, t) : null; return a === null || a === undefined ? bocaDeTexto(v, t) : a };

  /* ---------- actores ---------- */
  const MARCAS = { // agregados de los gestos que van sueltos en el aire
    corazones: (X, t) => { X.save(); X.translate(0, -100); ED.EFECTOS['ef:corazones'].dib(X, t % 2.4, 2.4, { id: 'cor' }); X.restore() },
    zzz: (X, t) => { for (let i = 0; i < 3; i++) { const u = (t * .4 + i / 3) % 1; X.globalAlpha = Math.min(1, (1 - u) * 3, u * 6); txt(X, 'Z', -130 - u * 40, -70 - u * 110, 20 + u * 22, '#fff', 'center') } X.globalAlpha = 1 },
    estrellas: (X, t) => { for (let i = 0; i < 4; i++) { const a = t * 5 + i * 1.57; txt(X, '★', Math.cos(a) * 50, -232 + S(a) * 12, 26, '#ffe95a', 'center') } },
    lagrimas: (X, t) => { for (let i = 0; i < 6; i++) { const u = (t * 1.6 + i / 6) % 1, l = i % 2 ? 1 : -1; X.fillStyle = '#9ae0ff'; X.strokeStyle = INK; X.lineWidth = 2.5; X.beginPath(); X.ellipse(30 + l * (14 + u * 44), -128 - S(u * PI) * 26 + u * 70, 5, 8, l * .5, 0, 7); X.fill(); X.stroke() } },
  };
  const lookDe = (o, P) => { const L = { ...P.look, ...(o.look || {}) }; if (!o.arma) L.weap = null; else if (typeof o.arma === 'string' && WEAPONS[o.arma]) { L.weap = WEAPONS[o.arma].look; L.ws = undefined } if (!o.escudo) L.shield = null; if (o.sinSombrero) L.hat = undefined;
    if (o.ropa) { L.wear = undefined; L.sleeve = L.paul = L.cape = undefined; if (o.ropa === 'polera') { const q = o.polera || {}, col = q.c || '#e8503a'; L.wear = 'shirt'; L.polera = 1; L.shirt = [col, ED.oscuro(col)]; L.raya = q.d === 'rayas' ? q.c2 || '#fff3d2' : null; L.estampa = q.d && q.d !== 'rayas' ? q.d : null; L.stripe = null } }
    return L };
  ED.lookDe = lookDe;

  const actor = (X, esc, o, r, t, E, solo) => {
    const P = ED.personaje(o.ref, ED.doc), k = P.esc * o.s * r.es, { p, G, eye } = cuerpo(o, t, r, esc);
    let L = lookDe(o, P), ojos = eye; const cara = caraEn(o, t);
    if (cara && cara !== 'kid') { const F = ED.CARAS[cara] || {}; ojos = F.eye || cara; if (F.hr) p.hr += F.hr } else if (cara === 'kid') ojos = 'kid';
    if (!ojos) ojos = P.look.eye || (L.head === 'human' ? undefined : 'kid');
    const v = ED.vozDe(esc, o, t);
    if (v) {
      const b = ED.boca(v, t), f = ED.caraWeb ? ED.caraWeb(v, t) : null;
      p.jaw = 3 + b * 40; if (!G) { p.hr += S(t * 5.3) * 2.6 - b * 4; p.tr += S(t * 2.9) * 1.8; if (o.manos !== false) { p.fx += S(t * 2.7) * 9; p.fy -= Math.max(0, S(t * 2.1)) * 22; p.sx += S(t * 1.9) * 5 } }
      if (f) { p.jaw = 3 + Math.max(b * .4, f.boca) * 42; p.hr += f.giro; p.tr += f.lado; if (f.ojo > .6) p.blink = 1; if (f.ceja > .55) ojos = 'wide'; else if (f.ceja < -.5) ojos = 'angry'; else if (f.risa > .5) ojos = 'happy' }
    }
    p.an = ojos === 'angry' ? 1 : 0;
    const h = ED.azar(o.id); if (!p.blink) p.blink = (t + h * 3.4) % 3.4 < .11 || (t + h * 3.4) % 9.1 < .1 ? 1 : 0; else p.blink = 1;
    const vel = r.mov ? .8 : 0; p.tl = -vel + S(t * 2.1 + h * 5) * .12; p.pl = vel;
    if (ojos) L = { ...L, eye: ojos, nino: L.nino === undefined ? 1 : L.nino };
    if (G && G.G.enMano && G.e > .4) L = { ...L, weap: WEAPONS[G.G.enMano].look };
    if (G && G.G.espada && !L.weap) L = { ...L, weap: P.look.weap || WEAPONS.delgada.look };
    if (G && G.G.arco) L = { ...L, weap: { s: 'bow', a: '#a97b4a', b: '#6d4329' } };
    let y = r.y; if (G && G.G.alto) y -= G.G.alto(G.tt, G.u) * k; let gx0 = G && G.G.giro ? G.G.giro(G.tt, G.u) || .02 : 1;
    const nat = P.natural; if (nat && cara) ojos = cara; else if (nat && G && /^(triste|llorar)$/.test(G.k.a)) ojos = 'triste';
    let vis = 'lado'; if (ED.tieneVistas(L) && !P.piezas) {
      const q = ED.vistaEn(o, t); vis = q.v; if (q.g < 1) gx0 *= 1 - .3 * S(q.g * PI);
      if (G && G.G.giro) { let a = ({ frente: 0, tres: 45, lado: 90, tras: 135, espalda: 180 }[vis] - G.u * 360) % 360; if (a < -180) a += 360; const b = Math.abs(a); vis = b < 23 ? 'frente' : b < 68 ? 'tres' : b < 113 ? 'lado' : b < 158 ? 'tras' : 'espalda'; gx0 = a < 0 ? -1 : 1 }
      if (G && G.k.a === 'no') p.yaw = S(G.tt * 15) * .55 * G.e; p.anda = !!(r.mov && !r.mov.quieto);
    }
    const frontal = vis === 'frente' || vis === 'tres', atras = vis === 'tras' || vis === 'espalda';
    let ang = null, cab = null; if (nat) { ang = ED.anguloEn(o, t); if (ED.enArriba) ang[1] = ED.enArriba; if (G && G.G.giro) { ang[0] += G.u * 360; gx0 = 1 } if (G && G.k.a === 'no') p.yaw = S(G.tt * 15) * .5 * G.e }
    if (!solo) shadow(X, r.x, r.z, (nat ? mez(52, 104, Math.abs(Math.cos(ang[0] * PI / 180))) : 58) * k * (G && G.G.suelo ? 1.3 : 1), y);
    X.save(); X.translate(r.x, r.z + y); if (o.rot) X.rotate(o.rot);
    X.scale(r.f * k * gx0, k);
    const cq = ED.escalaZ(r.z); X.scale(cq, cq);
    if (r.hunde) { X.beginPath(); X.rect(-400, -700, 800, 704); X.clip(); X.translate(0, r.hunde * 230) }
    if (nat) cab = ED.dibujaNatural(X, nat, p, RELOJ + t, { giro: ang[0], altura: ang[1], ojos, cierra: p.blink, echa: G && G.G.suelo && !/carcajada|sentarse/.test(G.k.a) || P.natural === 'chile' && G && G.k.a === 'sentarse' ? G.e : 0, sienta: G && G.k.a === 'sentarse' ? G.e : 0, duerme: G && G.k.a === 'dormir' ? G.e : 0, anda: r.mov && !r.mov.quieto });
    else if (P.piezas && ED.dibujaPiezas) ED.dibujaPiezas(X, P.piezas, p, t, { ojos, voz: v ? (p.jaw - 3) / 40 : 0, echa: G && G.G.suelo ? G.e : 0, vuela: r.mov && r.mov.id === 'volar' });
    else ED.dibujaCuerpo(X, L, p, RELOJ + t, vis);
    if (G && G.e > .5) { const cx = cab ? cab.cabeza : null; if (cx && G.G.libro) X.translate(cx[0] - 10, Math.min(0, cx[1] + 130)); for (const m in MARCAS) if (G.G[m]) { X.save(); if (cx) X.translate(...(m === 'zzz' ? [cx[0] + 120, cx[1] + 50] : m === 'estrellas' ? [cx[0], cab.alto[1] + 215] : m === 'lagrimas' ? [cx[0] - 30, cx[1] + 128] : [cx[0], cx[1] + 60])); if (m === 'zzz' && P.piezas && P.piezas.tipo === 'cuatro') X.translate(250, 0); MARCAS[m](X, G.tt); X.restore() } if (G.G.libro && !atras) { X.save(); X.translate(vis === 'frente' ? 20 : 48, -76); X.scale(.9, .9); duo(X, 10, () => part(poly([-34, -22], [0, -14], [34, -22], [34, 18], [0, 26], [-34, 18]), '#d8403a', '#8f2627', () => { c.fillStyle = '#fffdf2'; c.fill(poly([-28, -20], [0, -12], [28, -20], [28, 12], [0, 20], [-28, 12])) })); X.restore() } if (G.G.panuelo && !cx) { X.fillStyle = '#fff'; X.strokeStyle = INK; X.lineWidth = 4; const hx = -54 + S(G.tt * 13) * 8, hy = -116, q = sm([[hx, hy, 1], [hx - 20, hy - 34], [hx + 6 + S(t * 9) * 10, hy - 44], [hx + 14, hy - 12]]); X.stroke(q); X.fill(q) } }
    X.restore();
    polvoDe(X, o, t);
  };
  /* polvo al correr, caer o rodar: cuentas cerradas, sin guardar nada */
  const nubecita = (X, x, y, u, sem, col = '#f3d9a6', n = 7, fuerza = 60) => { for (let i = 0; i < n; i++) { const a = ED.azar(sem + i), b = ED.azar(sem + 'b' + i); X.globalAlpha = Math.max(0, 1 - u) * .9; X.fillStyle = col; X.beginPath(); X.arc(x + (a - .5) * fuerza * (1 + u * 2.2), y - b * 34 * u - 3, (9 + b * 12) * (.6 + u * .7), 0, 7); X.fill() } X.globalAlpha = 1 };
  const colorPolvo = () => bgT && (bgT.part === 'nieve' ? '#fff' : bgT.g.t === 'water' ? '#d8f6ff' : '#f3d9a6');
  const polvoDe = (X, o, t) => {
    if (ED.enArriba) return;
    for (const k of o.clips) {
      const tt = t - k.t; if (tt < 0 || tt > k.d + .7) continue;
      const E = k.a === 'entra' ? ED.ENTRADAS[k.como] : k.a === 'sale' ? ED.SALIDAS[k.como] : null, m = E ? ED.MOVES[E.m] : ED.MOVES[k.a], col = colorPolvo();
      if (k.p === 'mov' && m && m.polvo) for (let i = Math.max(0, Math.floor((tt - .5) / .11)); i * .11 <= Math.min(tt, k.d); i++) { const q = ED.posicion(o, k.t + i * .11), u = (tt - i * .11) / .5; if (u < 1) nubecita(X, q.x - q.f * 26 * o.s, q.z, u, k.id + i, col, 2, 24) }
      const cae = k.p === 'mov' && (m && m.salto ? .88 : E && E.cae ? .55 : E && E.brinco ? .88 : 0) * k.d || k.p === 'ges' && (ED.GESTOS[k.a] || {}).polvo;
      if (cae && tt > cae && tt < cae + .5) { const q = ED.posicion(o, k.t + cae + .01); nubecita(X, q.x, q.z, (tt - cae) / .5, k.id, col, 9, 110) }
      if (E && E.humo) { const c0 = k.d * (k.a === 'sale' ? .3 : .25), q = ED.posicion(o, k.t + k.d * .5); if (tt > c0 * .3) nubecita(X, q.x, q.z - 60 * o.s, Math.min(1, (tt - c0 * .3) / .7), k.id, '#fff', 20, 130) }
    }
  };

  /* ---------- animales, monturas, mascotas y gigantes ---------- */
  const animal = (X, esc, o, r, t) => {
    const A = ED.ANIMALES[o.ref]; if (!A) return; const id = o.ref.slice(3), k = gestoAnimal(o, t), h = ED.azar(o.id), v = ED.vozDe(esc, o, t), b = v ? ED.boca(v, t) : 0;
    const anda = r.mov && !r.mov.quieto, T = RELOJ + t; let m = anda ? 'w' : 's', dx = 0, dy = 0, rr = 0, sy = 1, G = null, tt = 0, u = 0;
    if (k) { G = ED.GESTOS_ANIMAL[k.a]; tt = Math.min(t - k.t, k.d); u = tt / k.d; if (G) { m = G.m; if (G.dy) dy = G.dy(tt, u); if (G.dx) dx = G.dx(tt, u); if (G.r) rr = G.r(tt, u); if (G.sy) sy = G.sy(tt, u) } }
    if (r.y < -8 && !k) m = 'a'; if (v && !k && !anda) { m = 's'; rr = -b * .06; dy = -b * 6 }
    const E = o.s * r.es, cq = ED.escalaZ(r.z), y = r.y + dy; shadow(X, r.x, r.z, (A.w || 50) * .8 * E, y);
    X.save(); X.translate(r.x + dx, r.z + y); X.rotate((o.rot || 0) + rr * r.f); X.scale(r.f * E * cq, E * cq * sy); if (r.hunde) { X.beginPath(); X.rect(-500, -900, 1000, 904); X.clip(); X.translate(0, r.hunde * (A.h + 60)) }
    if (o.tipo === 'bicho') { const ph = anda ? r.w * .09 : T * 4 + h * 9; duo(X, 10, () => BARTE[id](m === 'x' ? 'a' : m, m === 'a' || m === 'x' ? 0 : ph, 0)) }
    else if (o.tipo === 'montura') { const ph = anda ? r.w * .045 : S(T * 2 + h * 6) * .6; duo(X, 12, () => { MART[id](m === 'm' ? 's' : m, ph); if (o.silla) { c.save(); c.translate(id === 'pinguinote' ? -14 : -8, SILLA[id] || -98); montaS(); c.restore() } }) }
    else if (o.tipo === 'mascota') { X.scale(1.5, 1.5); X.translate(0, anda ? -Math.abs(S(r.w * .08)) * 12 : -Math.abs(S(T * 3 + h * 5)) * 2); duo(X, 9, () => petArt(id, T + h * 5, anda)) }
    else { // jefes gigantes: el cuerpo lo arma el motor
      const e = cuerpoJefe(id); e.f = 1; e.ph = anda ? r.w * .03 : 0; e.walk = anda ? 1 : 0; e.id = id; const g0 = g; g.t = T;
      const J = G && G.jefe; const w = e.ph, A1 = anda ? 1 : 0, bb = S(T * 2.6);
      e.p = pose({ an: 0, tr: 10 * A1, hy: bb * 2 - Math.abs(S(w)) * 8 * A1, sy: -64 + bb * 3, sa: -124 + bb * 3, lx: -10 + Math.cos(w) * 32 * A1 - 8 * (1 - A1), ly: -Math.max(0, -S(w)) * 20 * A1, rx: 10 - Math.cos(w) * 32 * A1 + 12 * (1 - A1), ry: -Math.max(0, S(w)) * 20 * A1, jaw: 5 + b * 38 });
      if (v) { e.sayT = 1; e.fire = b > .3 ? .2 : 0 }
      if (J === 'ataque') { const q = S(u * PI); e.fire = e.bite = e.whip = e.leg = .3 * q; e.p = mix(e.p, pose(PO.hit), q); X.translate(26 * q, 0) }
      if (J === 'rugir') { e.fire = .25; e.p = mix(e.p, pose(PO.roar), S(u * PI)); X.translate(S(T * 60) * 3, 0) }
      if (J === 'cae') { const q = lim((tt - .3) / .8, 0, 1); X.beginPath(); X.rect(-600, -900, 1200, 912); X.clip(); X.translate(S(tt * 50) * 6 * (1 - q), q * q * e.h * .5); X.rotate(-q * q * .5) }
      try { if (e.draw) e.draw(X, e); else bigRig(X, e) } catch (err) { } g = g0;
    }
    X.restore(); if (G && G.zzz) { X.save(); X.translate(r.x, r.z - (A.h || 80) * E * .5); MARCAS.zzz(X, tt); X.restore() } polvoDe(X, o, t);
  };
  const gestoAnimal = (o, t) => { let r = null; for (const k of o.clips) if (k.p === 'ges' && k.t <= t && (t < k.t + k.d || (ED.GESTOS_ANIMAL[k.a] || {}).queda)) r = k; return r };

  /* ---------- objetos y naturaleza ---------- */
  const JUNTA = (a, b) => ({ dx: (a.dx || 0) + (b.dx || 0), dy: (a.dy || 0) + (b.dy || 0), r: (a.r || 0) + (b.r || 0), k: (a.k || 0) + (b.k || 0), sx: (a.sx === undefined ? 1 : a.sx) * (b.sx === undefined ? 1 : b.sx), sy: (a.sy === undefined ? 1 : a.sy) * (b.sy === undefined ? 1 : b.sy), al: (a.al === undefined ? 1 : a.al) * (b.al === undefined ? 1 : b.al), osc: Math.max(a.osc || 0, b.osc || 0) });
  ED.estadoObjeto = (esc, o, t) => { // suma de su quietud, sus sucesos y su reacción
    const C0 = ED.COSAS[o.ref] || {}, h = ED.azar(o.id), viento = esc.fondo.viento === undefined ? 1 : esc.fondo.viento;
    const qt = o.quietud || (C0.vivo && !ED.BAJO_TECHO.has(esc.fondo.tema) ? 'viento' : 'quieto'), Q = ED.QUIETUD[qt] || ED.QUIETUD.quieto;
    let r = JUNTA({}, {}), caido = false; const pasa = [], L = o.clips.filter(k => k.p === 'comp').map(k => ({ ...k }));
    const re = ED.reaccion(esc, o); if (re) { let a = o.reac.que; if (a === 'caer') a = re.lado < 0 ? 'caerizq' : 'caerder'; L.push({ id: o.id + 'r', a, t: re.t, d: (ED.SUCESOS[a] || {}).d || 1 }) }
    L.sort((a, b) => a.t - b.t);
    const pri = L.find(k => (ED.SUCESOS[k.a] || {}).antes); if (pri && t < pri.t) r.al = 0;
    for (const k of L) {
      const Z = ED.SUCESOS[k.a]; if (!Z || t < k.t) continue; const tt = t - k.t; pasa.push({ k, Z, tt });
      if (Z.vuelve) { const u = suave(tt / k.d); r = { dx: r.dx * (1 - u), dy: r.dy * (1 - u), r: r.r * (1 - u), k: 0, sx: mez(r.sx, 1, u), sy: mez(r.sy, 1, u), al: mez(r.al, 1, u), osc: 0 }; caido = false; continue }
      if (tt >= k.d && !Z.queda) continue; const f = k.d / Z.d; r = JUNTA(r, Z.f(Math.min(tt / f, Z.queda && !/^caer/.test(k.a) ? Z.d : 99), lim(tt / k.d, 0, 1))); if (/^caer(der|izq)/.test(k.a)) caido = true;
    }
    if (!caido) r = JUNTA(r, Q.f(t, h, viento)); r.pasa = pasa; r.caido = caido; return r;
  };
  const objeto = (X, esc, o, r, t, q) => {
    const D = ED.COSAS[o.ref]; if (!D) return; const e = ED.estadoObjeto(esc, o, t), k = o.s * r.es, cq = o.plano === 'normal' ? ED.escalaZ(r.z) : 1;
    if (e.al > .01) {
      if (!D.sinSombra && !D.aire && !o.sinSombra && o.plano !== 'lejos') shadow(X, r.x + e.dx, r.z, D.w * .8 * k * Math.abs(e.sx), r.y + e.dy);
      X.save(); X.globalAlpha = e.al * r.al; X.translate(r.x + e.dx, r.z + r.y + e.dy); X.rotate((o.rot || 0) + e.r); X.transform(1, 0, -e.k, 1, 0, 0); X.scale(r.f * k * cq * e.sx, k * cq * e.sy);
      if (r.hunde) { X.beginPath(); X.rect(-600, -900, 1200, 904); X.clip(); X.translate(0, r.hunde * (D.h + 40)) }
      if (D.quieto && D.caja) { const dens = Math.min(3, Math.max(.5, Math.ceil(q * k * cq * 2) / 2)), b = D.caja; pinta(X, estampa('ed' + o.ref + (o.semilla || 0) + '@' + dens + (e.osc > 0 ? '#' + Math.round(e.osc * 6) : ''), b[0], b[1], b[2], b[3], dens, X => { D.f(X, rng(7 + (o.semilla || 0)), 0, o); if (e.osc > 0) { X.globalCompositeOperation = 'source-atop'; X.fillStyle = `rgba(30,14,18,${Math.round(e.osc * 6) / 6 * .82})`; X.fillRect(b[0], b[1], b[2], b[3]); X.globalCompositeOperation = 'source-over' } })) }
      else D.f(X, rng(7 + (o.semilla || 0)), RELOJ + t, o);
      X.restore();
    }
    restos(X, o, D, e, r, k * cq, t);
  };
  const HOJAS = ['#4a9c4a', '#74bb4e'];
  const restos = (X, o, D, e, r, k, t) => { // hojas, frutas, trozos, humo y fuego que dejan los sucesos
    for (const { k: c0, Z, tt } of e.pasa) {
      const s = c0.id, f = c0.d / Z.d;
      if (Z.hojas !== undefined && D.vivo) { const t0 = tt - Z.hojas * f, cae = /^caer(der|izq)/.test(c0.a), lado = c0.a === 'caerizq' ? -1 : 1, H0 = D.h * k * .72; if (t0 > 0) for (let i = 0; i < (cae ? 26 : 14); i++) { const a = ED.azar(s + i), b = ED.azar(s + 'b' + i), v = t0 - a * .5; if (v < 0 || v > 3.4) continue; const x0 = cae ? lado * H0 * (.5 + a * .7) : (a - .5) * D.w * 2 * k, y0 = cae ? -20 - b * 60 * k : -H0 * (.8 + b * .4), y = Math.min(0, y0 - (cae ? 170 * v : 0) + 120 * v * v * (cae ? 2 : .6) + 40 * v); X.globalAlpha = Math.min(1, (3.4 - v) * 2); leaf(X, r.x + x0 + S(v * 3 + i) * 26 + (b - .5) * 90 * v, r.z + y, 13, 5.5, v * 3 * (y < 0 ? 1 : 0) + i); X.fillStyle = (D.hoja || HOJAS)[i % 2]; X.fill(); X.lineWidth = 1.5; X.strokeStyle = '#0007'; X.stroke() } }
      if (Z.frutas) for (let i = 0; i < 5; i++) { const a = ED.azar(s + 'f' + i), v = tt - .2 - i * .18; if (v < 0) continue; const h0 = D.h * k * .75, c1 = Math.sqrt(2 * h0 / 1300); let y; if (v < c1) y = -h0 + 650 * v * v; else { const w = v - c1; y = -Math.max(0, 230 * w - 650 * w * w); if (w > .36) y = -Math.max(0, 80 * (w - .36) - 650 * (w - .36) ** 2) } X.fillStyle = D.fruta || '#c98a4a'; X.strokeStyle = INK; X.lineWidth = 3.5; X.beginPath(); X.arc(r.x + (a - .5) * D.w * 1.9 * k + Math.min(1, Math.max(0, v - c1)) * (a - .5) * 90, r.z + y - 9, 10 * Math.max(.8, k), 0, 7); X.stroke(); X.fill() }
      if (Z.trozos !== undefined) { const v = tt - Z.trozos; if (v > 0 && v < 1.6) for (let i = 0; i < 16; i++) { const a = ED.azar(s + i), b = ED.azar(s + 'b' + i), y = Math.min(0, -D.h * k * b * .8 - 420 * a * v + 900 * v * v); X.save(); X.globalAlpha = Math.min(1, (1.6 - v) * 3); X.translate(r.x + (b - .5) * D.w * k + (a - .5) * 640 * v, r.z + y); X.rotate(v * 9 * (a - .5) * 2); X.fillStyle = (D.trozos || (D.vivo ? ['#7a5a45', '#4a9c4a'] : ['#b98a5a', '#8a5a34', '#a9b3ae']))[i % 2]; X.strokeStyle = INK; X.lineWidth = 3; const z = 9 + b * 15; X.fillRect(-z / 2, -z / 2, z, z * .7); X.strokeRect(-z / 2, -z / 2, z, z * .7); X.restore() } }
      if (Z.polvo !== undefined) { const v = (tt - Z.polvo * f) / .6, lado = c0.a === 'caerizq' ? -1 : c0.a === 'caerder' ? 1 : 0; if (v > 0 && v < 1) nubecita(X, r.x + lado * D.h * k * .5, r.z, v, s, colorPolvo(), 16, lado ? D.h * k : D.w * 2.2 * k) }
      if (Z.humo !== undefined) { const v = (tt - Z.humo) / .7; if (v > 0 && v < 1) nubecita(X, r.x, r.z - D.h * k * .4, v, s, '#fff', 18, D.w * 2 * k + 40) }
      if (Z.fuego) { const u = tt / c0.d, K = Math.min(1, u * 4) * (u > 1 ? Math.max(.35, 1 - (tt - c0.d) * .3) : 1); for (let i = 0; i < 9; i++) { const a = ED.azar(s + i), v = (tt * 1.5 + a) % 1, w = D.w * k; X.globalAlpha = (1 - v) * K; X.fillStyle = ['#ff8a2a', '#ffd24a', '#e8501f'][i % 3]; X.beginPath(); X.arc(r.x + (ED.azar(s + 'x' + i) - .5) * w * 1.3 + S(tt * 9 + i) * 5, r.z - v * D.h * k * .9, 26 * (1 - v) * Math.max(.7, k), 0, 7); X.fill() } X.globalAlpha = 1; brillo(X, r.x, r.z - D.h * k * .35, D.h * k * .7, '#ff8a2a', .4 * K) }
    }
    X.globalAlpha = 1;
  };

  /* ---------- imágenes propias y textos ---------- */
  ED.fotos = new Map();
  ED.foto = id => { let f = ED.fotos.get(id); if (!f) { const d = ED.medios.get(id); if (!d) return null; f = new Image(); f.onload = () => { f.lista = true; ED.avisa('foto') }; f.src = d.url; ED.fotos.set(id, f) } return f.lista || f.complete && f.naturalWidth ? f : null };
  const imagen = (X, esc, o, r, t) => { const f = ED.foto(o.ref.slice(3)); if (!f) return; const e = ED.estadoObjeto(esc, o, t), k = o.s * r.es * 200 / f.naturalHeight; X.save(); X.globalAlpha = r.al * e.al; X.translate(r.x + e.dx, r.z + r.y + e.dy); X.rotate((o.rot || 0) + e.r); X.transform(1, 0, -e.k, 1, 0, 0); X.scale(r.f * k * e.sx, k * e.sy); X.drawImage(f, -f.naturalWidth / 2, -f.naturalHeight); X.restore() };

  const parrafo = (X, s, n, max) => { X.font = `${n}px "Lilita One"`; const L = []; for (const l of ('' + s).split('\n')) { let a = ''; for (const w of l.split(' ')) { const b = a ? a + ' ' + w : w; if (X.measureText(b).width > max && a) { L.push(a); a = w } else a = b } L.push(a) } return L };
  ED.ESTILOS_TEXTO = { titulo: 'Título', cartel: 'Cartel', globo: 'Globo de diálogo', grito: '¡Onomatopeya!', nota: 'Letrero abajo', creditos: 'Créditos que suben' };
  /* coordenadas de pantalla: o.x va de -1 a 1 y o.z de 0 a 600 */
  const texto = (X, o, t, A) => {
    const t0 = o.t0 || 0, d = o.d || 3, tt = t - t0; if (tt < 0 || tt > d) return; const k = Math.min(1, tt * 5, (d - tt) * 5), e = o.estilo || 'titulo', n = (o.tam || 1) * ({ titulo: 72, cartel: 40, globo: 28, grito: 92, nota: 30, creditos: 34 }[e]) * Math.min(1, Math.max(.62, A / 900)), max = A * .86;
    X.save(); const x = A / 2 + o.x * A / 2, y = o.z; X.translate(x, y); X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round';
    const L = parrafo(X, o.texto || 'Escribe aquí', n, e === 'globo' ? Math.min(330, max) : max), alto = n * 1.12, col = o.color || (e === 'grito' ? '#ffe95a' : e === 'titulo' ? '#ffcf4a' : '#fff');
    const linea = (l, i, w = n * .24) => { const yy = (i - (L.length - 1) / 2) * alto; X.lineWidth = w; X.strokeStyle = INK; X.strokeText(l, 0, yy); X.fillStyle = col; X.fillText(l, 0, yy) };
    X.font = `${n}px "Lilita One"`;
    if (e === 'titulo') { const b = 1 - Math.exp(-tt * 9) * Math.cos(tt * 20); X.scale(b, b); X.globalAlpha = k; L.forEach((l, i) => { X.save(); X.translate(0, 5); linea(l, i); X.restore(); linea(l, i) }) }
    else if (e === 'grito') { const b = (1 - Math.exp(-tt * 14) * Math.cos(tt * 30)) * (1 + S(tt * 30) * .02); X.rotate(-.09); X.scale(b, b); X.globalAlpha = Math.min(1, (d - tt) * 6); L.forEach((l, i) => linea(l, i, n * .2)) }
    else if (e === 'creditos') { X.translate(0, 330 - (tt / d) * (660 + L.length * alto)); X.translate(0, -y + 300); L.forEach((l, i) => linea(l, i + (L.length - 1) / 2, 7)) }
    else {
      const w = Math.max(...L.map(l => X.measureText(l).width)) + 48, h = L.length * alto + 26; X.globalAlpha = k; X.scale(.9 + .1 * k, .9 + .1 * k);
      if (e === 'globo') { X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, 22); const px = (o.punta === undefined ? -.2 : o.punta) * w; X.moveTo(px - 14, h / 2 - 2); X.lineTo(px - 6 + (o.punta || 0) * 40, h / 2 + 30); X.lineTo(px + 18, h / 2 - 2); X.lineWidth = 9; X.strokeStyle = INK; X.stroke(); X.fillStyle = '#fffdf2'; X.fill(); X.fillStyle = INK; X.font = `700 ${n}px "Baloo 2"`; L.forEach((l, i) => X.fillText(l, 0, (i - (L.length - 1) / 2) * alto + 2)) }
      else { X.beginPath(); X.roundRect(-w / 2, -h / 2, w, h, e === 'nota' ? 12 : 16); X.lineWidth = 9; X.strokeStyle = INK; X.stroke(); X.fillStyle = e === 'nota' ? '#143a34' : '#c98a4a'; X.fill(); L.forEach((l, i) => linea(l, i, 7)) }
    }
    X.restore();
  };

  /* ---------- subtítulos ---------- */
  ED.dibujaSubtitulo = (X, esc, t, A, op = {}) => {
    const v = esc.voces.filter(v => v.texto && t >= v.t && t < v.t + v.d + .12).pop(); if (!v) return; const n = A < 700 ? 27 : 32;
    X.save(); X.textAlign = 'center'; X.textBaseline = 'middle'; X.lineJoin = 'round'; X.font = `700 ${n}px "Baloo 2"`;
    const max = A * .86, L = []; let a = ''; for (const w of v.texto.split(/\s+/)) { const b = a ? a + ' ' + w : w; if (X.measureText(b).width > max && a) { L.push(a); a = w } else a = b } if (a) L.push(a);
    let M = L; if (L.length > 2) { const q = Math.min(Math.ceil(L.length / 2) - 1, Math.floor((t - v.t) / v.d * Math.ceil(L.length / 2))); M = L.slice(q * 2, q * 2 + 2) } // largos: de a dos líneas
    const y0 = A < 600 ? 508 : 556, est = (ED.doc.subtitulos || {}).estilo || 'cuento';
    M.forEach((l, i) => { const y = y0 + (i - M.length + 1) * n * 1.16; if (est === 'caja') { const w = X.measureText(l).width + 26; X.fillStyle = '#1b1420cc'; X.beginPath(); X.roundRect(A / 2 - w / 2, y - n * .62, w, n * 1.2, 8); X.fill() } else { X.lineWidth = 9; X.strokeStyle = INK; X.strokeText(l, A / 2, y) } X.fillStyle = est === 'amarillo' ? '#ffe95a' : '#fff'; X.fillText(l, A / 2, y) });
    X.restore();
  };

  /* ---------- fondo con profundidad ---------- */
  const capaFondo = (X, L, E, base, dy, k) => { // k: cuánto lo inclina el viento
    const p = L.par, s0 = E.s, suelo = p === 1; let s = suelo ? s0 : 1 + (s0 - 1) * mez(.35, 1, Math.min(1.2, p)); if (base === 'h' && !suelo) s = Math.max(s, (E.hy + 2) / 358);
    const cam = E.x * p * (suelo && E.z < 1 ? E.z : 1) + 533;
    X.save(); X.translate(E.A / 2 + E.dx * Math.min(1, p + .1), dy); X.scale(s, s); if (k) X.transform(1, 0, k, 1, 0, 0);
    const mitad = E.A / 2 / s + 30, u = L.w / L.pw; let x = -mitad - ((((cam - mitad) % L.w) + L.w) % L.w);
    for (; x < mitad; x += L.w) for (const q of L.T) { const a = x + q.x * u, w = q.a * u; if (a < mitad && a + w > -mitad) X.drawImage(q.c, a, L.y0, w + .8, L.h) }
    X.restore();
  };
  const nubes_ = (X, esc, t, E, cuantas) => { // nubes que avanzan de verdad
    const noche = /[n]/.test(esc.fondo.clima) || ['bosquen', 'noche', 'luna', 'fomenoche', 'espacio'].includes(esc.fondo.tema), gris = /[lTy]/.test(esc.fondo.clima), v = 9 + 16 * (esc.fondo.viento === undefined ? 1 : esc.fondo.viento), D = ED.COSAS[gris ? 'ci:nubegris' : 'ci:nube'];
    const n = Math.round(5 * cuantas), an = E.A + 700; for (let i = 0; i < n; i++) { const a = ED.azar('n' + i), b = ED.azar('nb' + i), s = .55 + b * .9, x = (((i / n + a * .2) * an + t * v * (.6 + b * .6) - E.x * .1) % an + an) % an - 350, y = Math.min(E.hy - 250, 150) + (a - .5) * 130 + 20; X.save(); X.globalAlpha = noche ? .22 : .82; X.translate(x, y); X.scale(s, s); pinta(X, estampa('ednube' + gris, -130, -130, 260, 160, Math.min(2, Math.ceil(PX)), X => D.f(X))); X.restore() }
  };

  /* ---------- la escena completa ---------- */
  /* q: píxeles por unidad. El lienzo mide A*q por 600*q */
  ED.dibuja = (X, esc, t, op = {}) => {
    const A = op.A || ED.anchoDe(ED.doc.formato), q = op.q || 1, F = ED.fondo(esc.fondo.tema, Math.min(q, op.qFondo || 9), A);
    const cam = op.cam || ED.camaraEn(esc, t); let rem = 0;
    const g0 = g, t0 = time, w0 = W, d0 = DT, md = Game.mode, txr = TXR, b0 = [bgT, bgL, rayC];
    g = ED.mundo(esc.fondo.tema, esc.fondo.clima || ''); W = A; time = RELOJ + t; DT = 0; Game.mode = 'play'; bgT = F.T; bgL = F.L; rayC = F.r; TXR = 0;
    CLI.id = '0.0'; CLI.cl = CLI.cl = esc.fondo.clima || ''; CLI.ant = ''; CLI.t = 99; CLI.th = esc.fondo.tema;
    const ef = esc.obj.filter(o => o.tipo === 'efecto' && t >= (o.t0 || 0) && t < (o.t0 || 0) + (o.d || 2) && !o.oculto);
    try {
      ED.conNitidez(q, () => ED.conAzar(esc.id + Math.floor(t * 24), () => {
        for (const o of ef) { const s = ED.simula(o, t - (o.t0 || 0)); if (s) rem = Math.max(rem, s.w.shake) }
        if (rem > .5) { cam.sx = (cam.sx || 0) + S(t * 83) * rem * .6; cam.sy = (cam.sy || 0) + Math.cos(t * 71) * rem * .5 }
        const E = ED.encuadre(cam, A); op.encuadre && Object.assign(op.encuadre, E); g.cam = E.x - A / 2;
        X.setTransform(q, 0, 0, q, 0, 0); X.globalAlpha = 1; X.globalCompositeOperation = 'source-over'; X.lineJoin = 'round'; X.lineCap = 'round';
        ED.enArriba = E.arr || 0; if (E.arr) { ED.sueloArriba(X, esc, t, E, q); dibujaPlano(X, esc, t, E, 'normal', q, op); ED.aireArriba(X, esc, t, E); if (!op.sinFrente) { rayoPropio(esc, t, A); drawClima(X) } } else {
        // cielo
        const G = X.createLinearGradient(0, E.hy - 350 * E.s, 0, E.hy + 20); bgT.sky.forEach((c0, i) => G.addColorStop(i * .5, c0)); X.fillStyle = G; X.fillRect(-20, -20, A + 40, 660);
        const planta = ED.CON_PLANTAS.has(esc.fondo.tema), v = esc.fondo.viento === undefined ? 1 : esc.fondo.viento, techo = ED.BAJO_TECHO.has(esc.fondo.tema), par = esc.fondo.para ? 0 : 1, vv = v * (/[vT]/.test(esc.fondo.clima) ? 2.4 : 1) * par;
        const plano = p => dibujaPlano(X, esc, t, E, p, q, op);
        bgL.L.forEach((l, i) => { capaFondo(X, l, E, 'h', E.hy, planta && l.par > .1 ? (S(t * 1.1 + i * 2) * .008 + S(t * 2.7 + i) * .004) * vv * (l.par > .4 ? 1.3 : .8) : 0); if (!i) { if (!techo && par && esc.fondo.nubes !== 0) nubes_(X, esc, t, E, esc.fondo.nubes || 1); plano('lejos') } });
        capaFondo(X, bgL.g, E, 'h', E.hy, 0); plano('atras');
        if (bgL.top) capaFondo(X, bgL.top, E, 't', Math.min(0, E.hy - 350 * Math.max(1, E.s * .92)), planta ? -S(t * 1.2) * .01 * vv : 0);
        // agua, reflejos y rayos de luz
        const luz = f => { X.save(); X.translate(A / 2 + E.dx, E.hy); X.scale(E.s, E.s); X.translate(-A / 2, -350); f(); X.restore() };
        if (bgT.am) { if (bgT.g.t === 'water') luz(() => reflejo(X, time, .66, 1, bgT.am)); else if (bgT.pul) luz(() => reflejo(X, time, bgT.pul, 0, bgT.am)); rayos(X, time, bgT.am) }
        luz(() => climaSuelo(X));
        for (const o of ef) ED.efectoPantalla(X, o, t - o.t0, 'suelo', A, E.x, 1);
        plano('normal'); plano('delante');
        if (!op.sinFrente) {
          const cf = g.cam; g.cam = E.x * 1; g.fx = []; X.save(); if (E.s > 1) { X.translate(A / 2, 600); X.scale(E.s, E.s); X.translate(-A / 2, -600 + (E.s - 1) * 60 / E.s) }
          if (bgL.fg) { X.save(); X.translate(0, 600); const l = bgL.fg, u = l.w / l.pw; let x = -(((E.x * 1.45) % l.w + l.w) % l.w); for (; x < A; x += l.w)for (const k of l.T) X.drawImage(k.c, x + k.x * u, l.y0 + 26, k.a * u + .8, l.h); X.restore() } X.restore();
          const fg = bgL.fg; bgL = { ...bgL, fg: null }; drawFront(X, E.x, time); bgL = { ...bgL, fg }; g.cam = cf;
          rayoPropio(esc, t, A); drawClima(X);
        }
        } ED.enArriba = 0;
        X.setTransform(q, 0, 0, q, 0, 0); X.globalAlpha = 1;
        for (const o of ef) ED.efectoPantalla(X, o, t - o.t0, 'frente', A, E.x, 1);
        for (const o of esc.obj) if (o.tipo === 'texto' && !o.oculto) texto(X, o, t, A);
        if (esc.fondo.filtro) filtro(X, esc.fondo.filtro, A);
        if (op.subtitulos !== false && (ED.doc.subtitulos || {}).ver) ED.dibujaSubtitulo(X, esc, t, A);
        transicion(X, esc, t, A, op);
      }));
    } finally { ED.enArriba = 0; g = g0; time = t0; W = w0; DT = d0; Game.mode = md; TXR = txr;[bgT, bgL, rayC] = b0; X.globalAlpha = 1; X.globalCompositeOperation = 'source-over' }
  };
  const rayoPropio = (esc, t, A) => { // relámpago repetible: cada tantos segundos
    CLI.ra = 0; CLI.sg = 9; CLI.so = 0; if (!/T/.test(esc.fondo.clima || '')) return; const c0 = 4.6, n = Math.floor((t + 2.2) / c0), s = (t + 2.2) % c0; if (s < .55) { const r = rng(n * 77 + 5); CLI.ra = .55 - s; CLI.rx = A * (.15 + r() * .7); CLI.rs = Array.from({ length: 7 }, (_, i) => [CLI.rx + (i ? (r() - .5) * 68 : 0), i * GY * .1]) }
  };
  ED.truenos = (esc) => { const L = []; if (/T/.test(esc.fondo.clima || '')) for (let n = 1; n * 4.6 - 2.2 < esc.dur; n++) L.push(n * 4.6 - 2.2 + .6); return L };

  /* posición de un objeto, contando si va montado en un animal */
  ED.lugar = (esc, o, t) => {
    const r = ED.posicion(o, t), m = o.monta && esc.obj.find(k => k.id === o.monta); if (!m) return r;
    const b = ED.posicion(m, t); r.x = b.x - 8 * b.f; r.z = b.z; r.y = b.y - ((MONT[m.ref.slice(3)] || {}).seat || 90) * m.s; r.f = b.f; r.montado = b; r.mov = null; r.ver = b.ver; return r;
  };
  const dibujaPlano = (X, esc, t, E, plano, q, op) => {
    const C0 = ED.capa(E, plano), L = [];
    for (const o of esc.obj) {
      if (o.oculto || o.tipo === 'texto' || (E.arr ? (ED.COSAS[o.ref] || {}).grupo === 'cielo' : (o.plano || 'normal') !== plano)) continue;
      if (o.tipo === 'efecto') { const tt = t - (o.t0 || 0); if (tt >= 0 && tt < (o.d || 2)) L.push([o.z + (o.encima ? 500 : 2), o, null]); continue }
      const r = ED.lugar(esc, o, t);
      if (!r.ver || r.al <= 0) continue; L.push([r.z + (o.monta ? .5 : 0) + (o.arriba ? 300 : 0), o, r]);
    }
    if (!L.length) return; L.sort((a, b) => a[0] - b[0]);
    X.save(); X.translate(E.A / 2 + E.dx, C0.hy); X.scale(C0.z, C0.z); X.translate(-C0.k, 0); const qr = q * C0.z, vis = E.A / 2 / C0.z;
    for (const [, o, r] of L) {
      X.save();
      try {
        if (E.arr) { ED.ponArriba(X, o, r); if (r) Object.assign(r, { x: 0, z: 126, y: r.y * .6 }) }
        if (o.tipo === 'efecto') { X.translate(o.x, o.z + (o.y || 0)); X.scale(o.s, o.s); ED.dibujaEfecto(X, o, t - (o.t0 || 0), o.d || 2); X.restore(); continue }
        const an = ED.anchoObj(o) * 1.6 + 300; if (!E.arr && Math.abs(r.x - C0.k) > vis + an) { X.restore(); continue }
        X.globalAlpha = r.al;
        if (r.montado) { const h = r.montado.mov ? S(r.montado.w * .09) * 4 : 0; r.y += h }
        if (r.al < 1 && r.al > 0 && o.tipo === 'actor') conAlfa(X, r.al, q, Y => actor(Y, esc, o, r, t, E));
        else if (o.tipo === 'actor') actor(X, esc, r.montado ? { ...o, actitud: 'sentarse' } : o, r, t, E);
        else if (['bicho', 'montura', 'mascota', 'jefe'].includes(o.tipo)) animal(X, esc, o, r, t);
        else if (o.tipo === 'imagen') imagen(X, esc, o, r, t);
        else if (o.tipo === 'cosa') objeto(X, esc, o, r, t, qr);
      } catch (e) { if (!o.avisado_) { console.warn('No se pudo dibujar', o.ref, e.message) } }
      X.restore();
    }
    X.restore();
  };
  /* un personaje medio transparente se pinta aparte, para que no se vean sus piezas por dentro */
  let velo = null; const conAlfa = (X, al, q, f) => { const m = X.getTransform(), w = X.canvas.width, h = X.canvas.height; if (!velo || velo.width !== w || velo.height !== h) velo = lienzo(w, h); const Y = velo.getContext('2d'); Y.setTransform(1, 0, 0, 1, 0, 0); Y.clearRect(0, 0, w, h); Y.setTransform(m); Y.lineJoin = Y.lineCap = 'round'; f(Y); X.save(); X.setTransform(1, 0, 0, 1, 0, 0); X.globalAlpha = al; X.drawImage(velo, 0, 0); X.restore() };

  /* tamaño de las cosas, para elegirlas y encuadrarlas */
  ED.altoDe = o => { const k = o.s || 1; if (o.tipo === 'actor') { const P = ED.personaje(o.ref, ED.doc); if (P.natural) return ED.ESPECIES[P.natural].alto * P.esc * k; return 200 * P.esc * k + (P.look && P.look.neck || 0) * P.esc * k } if (ED.ANIMALES[o.ref]) return ED.ANIMALES[o.ref].h * k * (o.tipo === 'mascota' ? 1.5 : 1); if (o.tipo === 'imagen') return 200 * k; const D = ED.COSAS[o.ref]; return D ? D.h * k : 120 * k };
  ED.anchoObj = o => { const k = o.s || 1; if (o.tipo === 'actor') { const P = ED.personaje(o.ref, ED.doc); if (P.natural) { const b = ED.cabezaNat(o, ED.t || 0).caja; return Math.max(Math.abs(b[0]), Math.abs(b[2])) * 1.2 } return (P.piezas ? 210 * P.piezas.ancho / P.piezas.alto : 130) * P.esc * k } if (ED.ANIMALES[o.ref]) return ED.ANIMALES[o.ref].w * 1.9 * k; if (o.tipo === 'imagen') { const f = ED.foto(o.ref.slice(3)); return f ? 200 * k * f.naturalWidth / f.naturalHeight : 160 * k } const D = ED.COSAS[o.ref]; return D ? D.w * 2 * k : 160 * k };

  /* ---------- filtros y cambios de escena ---------- */
  ED.FILTROS = { '': 'Ninguno', recuerdo: 'Recuerdo (sepia)', bn: 'Blanco y negro', sueno: 'Sueño', noche: 'Más oscuro', cine: 'Barras de cine' };
  const filtro = (X, k, A) => {
    X.save();
    if (k === 'bn' || k === 'recuerdo') { X.globalCompositeOperation = 'saturation'; X.fillStyle = '#888'; X.fillRect(0, 0, A, 600); if (k === 'recuerdo') { X.globalCompositeOperation = 'multiply'; X.fillStyle = '#f2d8a8'; X.fillRect(0, 0, A, 600) } }
    if (k === 'noche') { X.fillStyle = '#0c1038'; X.globalAlpha = .4; X.fillRect(0, 0, A, 600) }
    X.globalCompositeOperation = 'source-over'; X.globalAlpha = 1;
    if (k === 'sueno' || k === 'recuerdo') { const G = X.createRadialGradient(A / 2, 300, Math.min(A, 600) * .32, A / 2, 300, Math.hypot(A, 600) * .56); G.addColorStop(0, '#fff0'); G.addColorStop(1, k === 'sueno' ? '#fffd' : '#3a2410cc'); X.fillStyle = G; X.fillRect(0, 0, A, 600) }
    if (k === 'cine') { X.fillStyle = '#000'; X.fillRect(0, 0, A, 58); X.fillRect(0, 542, A, 58) }
    X.restore();
  };
  ED.TRANSICIONES = { corte: 'Corte directo', fundido: 'Fundido a negro', blanco: 'Fundido a blanco', iris: 'Círculo que se cierra', cortina: 'Cortina de colores', hojas: 'Pared de hojas' };
  /* la transición es de la escena que entra: ocupa el final de la anterior y el comienzo de esta */
  const transicion = (X, esc, t, A, op) => {
    const L = ED.doc.escenas, i = L.indexOf(esc); let k = 0, T = null; const e = esc.trans, sg = L[i + 1] && L[i + 1].trans;
    if (e && e.k !== 'corte' && t < e.d / 2) { k = 1 - t / (e.d / 2); T = { k: e.k, sale: 0 } } if (sg && sg.k !== 'corte' && t > esc.dur - sg.d / 2) { k = 1 - (esc.dur - t) / (sg.d / 2); T = { k: sg.k, sale: 1 } }
    if (!T || op.sinTransicion) return; k = lim(k, 0, 1); X.save();
    if (T.k === 'fundido' || T.k === 'blanco') { X.globalAlpha = suave(k); X.fillStyle = T.k === 'blanco' ? '#fff' : '#0b0710'; X.fillRect(0, 0, A, 600) }
    if (T.k === 'iris') { const R = Math.hypot(A, 600) * .55 * (1 - suave(k)); X.fillStyle = '#0b0710'; X.beginPath(); X.rect(0, 0, A, 600); X.arc(A / 2, 300, Math.max(0, R), 0, 7, true); X.fill(); if (R > 2) { X.lineWidth = 12; X.strokeStyle = '#ffcf4a'; X.beginPath(); X.arc(A / 2, 300, R, 0, 7); X.stroke() } }
    if (T.k === 'cortina') { const n = 7, w = A + 260; for (let j = 0; j < n; j++) { const r = lim(k * 1.6 - j * .1, 0, 1), y = j * 600 / n; X.fillStyle = ARCO[j]; if (T.sale) X.fillRect(-10, y, w * suave(r), 600 / n + 1); else X.fillRect(A - w * suave(r) + 10, y, w * suave(r), 600 / n + 1) } }
    if (T.k === 'hojas') for (let j = 0; j < 90; j++) { const a = (j * .618) % 1, b = (j * .381) % 1, y = T.sale ? mez(-140, a * 640, suave(k * 1.3 - b * .3)) : mez(a * 640, 760, suave((1 - k) * 1.3 - b * .3)); X.fillStyle = ['#2d7a48', '#4a9c4a', '#74bb4e', '#1f5b45'][j % 4]; leaf(X, b * (A + 200) - 100, y, 190, 78, a * 6); X.fill(); X.lineWidth = 5; X.strokeStyle = INK; X.stroke() }
    X.restore();
  };

  /* un objeto solo y sin fondo, para las miniaturas y los talleres. w, h: tamaño en píxeles de pantalla */
  const SUBE = 130; // lo que se eleva al saltar o volar: la miniatura deja ese espacio arriba
  const ESTIRA = /recoger|empujar|golpe|gancho|cabezazo|voltereta|rodar|gatear|cansado/; // estiran el cuello hacia adelante
  ED.dibujaSolo = (X, o, t, { w, h, dpr = 1, voces = [], z = 0, pie = 8 }) => {
    const esc = { id: 'mini', dur: 99, fondo: { tema: 'bosque', clima: '', viento: 1 }, obj: [o], cam: [], voces, son: [] }, F = ED.fondo('bosque', .2, 300);
    const g0 = g, t0 = time, w0 = W, d0 = DT, md = Game.mode, b0 = [bgT, bgL, rayC], D = ED.COSAS[o.ref], aire = D && D.aire;
    let nt = z < 1 && ED.esNatural(o) ? ED.cabezaNat(o, t).caja : null; const cl = nt && o.clips[0]; if (cl) { const sube = cl.p === 'mov' && /saltar|volar/.test(cl.a) ? SUBE : 0, m = (nt[3] - nt[1]) * .12; nt = [nt[0] - m, nt[1] - m - sube, nt[2] + m * (ESTIRA.test(cl.a) ? 3.6 : 1), nt[3]] } const k = nt ? Math.min((w - 8) / (nt[2] - nt[0]), (h - pie * 1.6) / (nt[3] - nt[1]), 1.6) : z || Math.min((h - pie * 2) / (ED.altoDe(o) * (o.tipo === 'actor' ? 1.24 : 1.12)), (w - 8) / (ED.anchoObj(o) * 1.2), 1.6);
    ED.fuera_ = w / 2 / k + 90; g = ED.mundo(); W = 1067; time = RELOJ + t; DT = 0; Game.mode = 'play'; bgT = F.T; bgL = F.L; rayC = F.r;
    try {
      ED.conNitidez(dpr, () => ED.conAzar('mini' + Math.floor(t * 24), () => {
        X.setTransform(dpr, 0, 0, dpr, 0, 0); X.clearRect(0, 0, w, h); X.lineJoin = 'round'; X.lineCap = 'round';
        dibujaPlano(X, esc, t, { A: w, dx: nt ? -(nt[0] + nt[2]) / 2 * k * (o.f || 1) : 0, hy: h - pie - (nt ? Math.max(0, nt[3] - 8) * k : 0) - 126 * k - (aire ? 2 : 0), z: k, s: 1, x: 0 }, 'normal', dpr);
      }));
    } finally { ED.fuera_ = 0; g = g0; time = t0; W = w0; DT = d0; Game.mode = md;[bgT, bgL, rayC] = b0; X.globalAlpha = 1 }
  };
})();
