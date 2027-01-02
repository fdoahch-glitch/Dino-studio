'use strict';
/* La biblioteca de la izquierda: todo lo del juego, por secciones. Se toca para agregar o se arrastra al escenario. */
(() => {
  const { h, mini, ficha, arrastrable } = ED;
  const SEC = {
    /* la carpeta de la serie: sus cinco protagonistas, siempre a mano */
    huellas: { n: 'Serie Huellas', grupos: () => ({}), lista: () => Object.values(ED.PERSONAJES).filter(P => P.grupo === 'chilenos').map(P => ({ tipo: 'actor', ref: P.ref, n: P.n })), nota: 'Los 5 dinosaurios chilenos de la serie. Tócalos o arrástralos a la escena.' },
    lugares: { n: 'Lugares', grupos: () => ED.GRUPOS_FONDO, lista: () => Object.values(ED.FONDOS).map(F => ({ tipo: 'fondo', ...F, cl: 'ancha' })) },
    personajes: { n: 'Personajes', grupos: () => ({ mios: 'Los míos', ...ED.GRUPOS_PERSONAJE }), lista: () => [...Object.entries(ED.doc.elenco).map(([k, q]) => ({ tipo: 'actor', ref: 'c:' + k, n: q.nombre, grupo: 'mios' })), ...[...ED.coleccion].filter(([k]) => !ED.doc.elenco[k]).map(([k, q]) => ({ tipo: 'actor', ref: 'g:' + k, n: q.nombre, grupo: 'mios' })), ...Object.values(ED.PERSONAJES).map(P => ({ tipo: 'actor', ref: P.ref, n: P.n, grupo: P.grupo }))], extra: () => h('div.accesos', ED.boton('ropa', 'Crear personaje', () => ED.creador(), 'ambar'), ED.boton('piezas', 'Armar con piezas', () => ED.taller(), 'cielo'), sec.personajes === 'mios' && ED.boton('carpeta', 'Traer personaje (.dino)', async () => { for (const f of await ED.eligeArchivos('.dino', true)) try { await ED.misPersonajes.trae(f) } catch (e) { ED.dice('No pude leer «' + f.name + '».', 'mal') } pinta() }, 'suave')), vacio: 'Crea un personaje o ármalo con tus dibujos. Va a servir en todos tus capítulos.' },
    animales: { n: 'Animales', grupos: () => ED.GRUPOS_ANIMAL, lista: () => Object.values(ED.ANIMALES).map(A => ({ tipo: A.tipo, ref: A.ref, n: A.n, grupo: A.grupo })) },
    natura: { n: 'Naturaleza', grupos: () => ED.GRUPOS_NATURA, lista: () => Object.values(ED.COSAS).filter(D => ED.GRUPOS_NATURA[D.grupo]).map(D => ({ tipo: 'cosa', ref: D.ref, n: D.n, grupo: D.grupo })) },
    cosas: { n: 'Cosas', grupos: () => ED.GRUPOS_COSA, lista: () => Object.values(ED.COSAS).filter(D => ED.GRUPOS_COSA[D.grupo]).map(D => ({ tipo: 'cosa', ref: D.ref, n: D.n, grupo: D.grupo })) },
    efectos: { n: 'Efectos', grupos: () => ED.GRUPOS_EFECTO, lista: () => Object.values(ED.EFECTOS).map(E => ({ tipo: 'efecto', ref: E.ref, n: E.n, grupo: E.grupo })) },
    camara: { n: 'Cámara', grupos: () => ED.GRUPOS_CAMARA, lista: () => Object.entries(ED.CAMARAS).map(([k, C]) => ({ tipo: 'camara', ref: k, n: C.n, grupo: C.g, cl: 'ancha', nota: C.txt })), nota: 'La toma parte en el segundo en que está la escena y mira al personaje elegido.' },
    textos: { n: 'Textos', grupos: () => ({}), lista: () => Object.entries(ED.ESTILOS_TEXTO).map(([k, n]) => ({ tipo: 'texto', ref: k, n, cl: 'ancha' })) },
    sonidos: { n: 'Sonidos', grupos: () => ({ musica: 'Música', ...Object.fromEntries(Object.entries(ED.SONIDOS).map(([k, v]) => [k, v[0]])), mios: 'Los míos' }), extra: () => h('div.accesos', ED.boton('carpeta', 'Traer un audio', async () => { for (const f of await ED.eligeArchivos('audio/*')) try { const id = await ED.disco.medio('audios', f, f.name.replace(/\.\w+$/, ''), { uso: 'son' }); ED.tocado(); ED.dice('Listo: ' + ED.doc.audios[id].nombre); sec.sonidos = 'mios'; pinta() } catch (e) { ED.dice('No pude leer «' + f.name + '». Prueba con MP3, WAV u OGG.', 'mal') } }, 'ambar')),
      lista: () => [...Object.entries(ED.CANCIONES).map(([k, n]) => ({ tipo: 'musica', ref: k, n, grupo: 'musica' })), ...Object.entries(ED.SONIDOS).flatMap(([g, [, L]]) => Object.entries(L).map(([k, n]) => ({ tipo: 'ruido', ref: k, n, grupo: g }))), ...Object.entries(ED.doc.audios).filter(([, a]) => a.uso === 'son').map(([k, a]) => ({ tipo: 'ruido', audio: k, n: a.nombre, d: a.d, grupo: 'mios' }))] },
    mias: { n: 'Mis dibujos', grupos: () => ({}), extra: () => h('div.accesos', ED.boton('carpeta', 'Traer un dibujo', async () => { for (const f of await ED.eligeArchivos('image/*', true)) await ED.traeDibujo(f); pinta() }, 'ambar'), ED.boton('piezas', 'Armar con piezas', () => ED.taller(), 'cielo')), lista: () => Object.entries(ED.doc.imagenes).filter(([, i]) => i.uso !== 'piezas').map(([k, i]) => ({ tipo: 'imagen', ref: 'im:' + k, n: i.nombre })), vacio: 'Trae tus dibujos (PNG sin fondo queda mejor). También puedes soltarlos encima del programa.' },
  };
  ED.traeDibujo = async f => { try { const id = await ED.disco.medio('imagenes', f, f.name.replace(/\.\w+$/, '')); ED.tocado(); return 'im:' + id } catch (e) { ED.dice('No pude leer «' + f.name + '».', 'mal') } };
  let cual = 'huellas', caja, riel, filtro = '', firma = ''; const sec = {};

  /* escenas de muestra para las miniaturas de efectos y cámara */
  const muestra = (d) => {
    const e = { ...ED.escenaNueva('pampa'), id: 'mu' + d.ref, dur: 6 }, a = { ...ED.objetoNuevo('actor', 'h:chile', d.tipo === 'efecto' ? -120 : 0, 130), id: 'mua' }; e.obj.push(a);
    if (d.tipo === 'efecto') { e.obj.push({ ...ED.objetoNuevo('efecto', d.ref, 60, 130, { t0: 0, d: ED.EFECTOS[d.ref].d }), id: 'mue' + d.ref }); return [e, ED.EFECTOS[d.ref].d] }
    const b = { ...ED.objetoNuevo('actor', 'h:gonko', 190, 130, { f: -1 }), id: 'mub' }; e.obj.push(b); if (d.ref === 'seguir') a.clips.push({ id: 'k', p: 'mov', a: 'correr', t: 0, d: 2.4, x: 700, z: 130 }); e.cam.push({ id: 'c', a: d.ref, t: 0, d: ED.CAMARAS[d.ref].d, quien: 'mua', quien2: 'mub', paso: 'corte', x: 0 }); return [e, Math.max(1.4, ED.CAMARAS[d.ref].d)];
  };
  const TXT = { titulo: 'Huellas', cartel: 'Más tarde…', globo: '¡Hola!', grito: '¡PUM!', nota: 'Gorbea', creditos: 'Fin' };
  const imagen = d => {
    if (d.tipo === 'fondo') return mini({ tema: d.ref }, 122, 72, { t0: 1 });
    if (d.tipo === 'camara' || d.tipo === 'efecto') { const [e, dur] = muestra(d), T = ED.CAMARAS[d.ref] || {}; return mini({ esc: e, cam: d.tipo === 'efecto' && !/des_/.test(d.ref) ? { x: 20, y: 40, z: 1.5 } : undefined }, d.tipo === 'efecto' ? 80 : 122, d.tipo === 'efecto' ? 66 : 72, { t0: d.tipo === 'efecto' ? dur * .35 : T.desde || T.paseo || T.cielo || T.desdeZ ? dur * .8 : .1, dura: dur }) }
    if (d.tipo === 'texto') { const e = { ...ED.escenaNueva('bosque'), id: 'mut' + d.ref }; e.obj.push({ ...ED.objetoNuevo('texto', 'tx', 0, 290, { estilo: d.ref, texto: TXT[d.ref], t0: 0, d: 4, tam: 2 }), id: 'mut' }); return mini({ esc: e }, 122, 72, { t0: d.ref === 'creditos' ? 2 : 1.4, dura: 4 }) }
    return mini({ o: { ...ED.objetoNuevo(d.tipo, d.ref), id: 'mi' + d.ref } }, 80, 72);
  };
  const mina = d => {
    if (d.tipo === 'ruido' || d.tipo === 'musica') { const M = ED.escena().musica, f = h('div.sonido', { 'aria-pressed': d.tipo === 'musica' && !!M && M.k === d.ref }, ED.boton('play', '', e => { e.stopPropagation(); d.audio ? ED.oyeMedio(d.audio) : ED.audio.prueba(d.ref, d.tipo === 'musica' ? 'musica' : 'ruido') }, 'redondo', { nota: 'Escuchar' }), h('span', d.n), ED.boton('mas', '', () => ED.agrega(d), 'redondo ambar', { nota: d.tipo === 'musica' ? 'Ponerla en la escena' : 'Agregar en este segundo' }), d.audio && d.tipo === 'ruido' && ED.boton('musica', '', () => ED.agrega({ ...d, tipo: 'musica' }), 'redondo', { nota: 'Usarlo como música de la escena' })); return arrastrable(f, d) }
    return arrastrable(ficha(imagen(d), d.n, { cl: d.cl, title: d.nota || d.n }), d, () => ED.agrega(d));
  };
  ED.oyeMedio = id => { const v = ED.voz.saca(id); if (!v) return; const A = ED.audio, c = A.abre(); A.calla(A.prob); const s = c.createBufferSource(); s.buffer = v.buf; s.connect(A.sal); s.start(); A.prob = [s] };
  const pinta = () => {
    const D = SEC[cual], G = D.grupos(), L = D.lista(), hay = Object.keys(G).filter(k => L.some(d => d.grupo === k)); for (const b of riel.children) b.setAttribute('aria-pressed', b.dataset.k === cual);
    const gr = sec[cual] && hay.includes(sec[cual]) ? sec[cual] : hay.includes('heroes') ? 'heroes' : hay[0], lim = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), V = filtro ? L.filter(d => lim(d.n + ' ' + (G[d.grupo] || '')).includes(lim(filtro))) : L.filter(d => !hay.length || d.grupo === gr);
    const lista = h('div.fichas' + (cual === 'sonidos' ? '.lista' : ''), V.map(mina)), busca = h('input.campo', { type: 'search', placeholder: 'Buscar en ' + D.n.toLowerCase(), 'aria-label': 'Buscar', oninput: () => { filtro = busca.value; const p = busca.selectionStart; pinta(); const n = caja.querySelector('input[type=search]'); n.focus(); n.setSelectionRange(p, p) } }); busca.value = filtro;
    caja.replaceChildren(h('div.tope', h('h2', D.n), L.length > 8 && h('div.buscar', ED.ico('lupa'), busca)), D.extra ? D.extra() : '', hay.length > 1 && !filtro ? h('div.grupos', hay.map(k => h('button', { type: 'button', 'aria-pressed': k === gr, onclick: () => { sec[cual] = k; pinta() } }, G[k]))) : '', D.nota ? h('p.nota', D.nota) : '', V.length ? lista : h('p.nota', filtro ? 'No encontré «' + filtro + '».' : D.vacio || 'Nada por aquí todavía.'));
  };
  ED.abreSeccion = k => { cual = k; filtro = ''; pinta() };
  ED.armaBiblioteca = () => {
    riel = h('nav.riel', { 'aria-label': 'Secciones' }, Object.entries(SEC).map(([k, D]) => h('button', { type: 'button', 'data-k': k, onclick: () => ED.abreSeccion(k) }, ED.ico(k), h('span', D.n)))); caja = h('div.estante');
    const f = () => JSON.stringify([Object.keys(ED.doc.elenco), Object.values(ED.doc.elenco).map(q => q.v), Object.keys(ED.doc.imagenes), Object.keys(ED.doc.audios), cual === 'sonidos' && ED.escena().musica]);
    ED.cuando('cambio', () => { const n = f(); if (n !== firma) { firma = n; pinta() } }); ED.cuando('escena', () => { if (cual === 'sonidos') pinta() }); return h('aside.biblioteca', riel, caja);
  };
})();
