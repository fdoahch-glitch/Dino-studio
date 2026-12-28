'use strict';
/* Junta todo: la barra de arriba, los tres espacios (Armar, Doblar, Exportar), la portada y los atajos del teclado. */
(() => {
  const { h, boton } = ED; let app, cuerpo, barra, nombre, fmt, guard, des, reh, armar, modo = '';
  const VIS = [['armar', 'Armar'], ['doblar', 'Doblar voces'], ['exportar', 'Exportar video']];
  ED.modo = (m, dato) => {
    if (m === modo && !dato) return; ED.para(); modo = m; document.body.dataset.modo = m; for (const b of barra.querySelectorAll('.vistas button')) b.setAttribute('aria-pressed', b.dataset.m === m);
    if (m === 'armar') { cuerpo.replaceChildren(armar); ED.redibuja(); ED.avisa('seleccion'); ED.avisa('escena') } if (m === 'doblar') cuerpo.replaceChildren(ED.vistaDoblar(dato)); if (m === 'exportar') cuerpo.replaceChildren(ED.vistaExportar());
  };
  ED.modoActual = () => modo;

  /* ---------- guardar solo ---------- */
  let guardando = null; ED.guarda = async aviso => { if (guardando) await guardando; guard.textContent = 'Guardando…'; guardando = ED.disco.guarda().then(() => { guard.textContent = ED.sucio ? 'Guardando…' : 'Guardado'; if (aviso) ED.dice('Guardado') }, e => { guard.textContent = 'Sin guardar'; ED.dice('No pude guardar: ' + e.message, 'mal') }); await guardando; guardando = null };
  let espera = 0; ED.cuando('cambio', () => { if (!guard || !ED.sucio) return; guard.textContent = 'Guardando…'; clearTimeout(espera); espera = setTimeout(() => { if (ED.tocando || document.body.classList.contains('usando')) { espera = setTimeout(() => ED.guarda(), 1500); return } ED.guarda() }, 1500) });
  ED.antesDeSalir = async () => { clearTimeout(espera); if (ED.doc && ED.sucio) await ED.guarda() };

  /* ---------- portada ---------- */
  const portada = async () => {
    ED.para(); await ED.antesDeSalir(); modo = ''; document.body.dataset.modo = 'portada'; const L = await ED.disco.lista().catch(e => (ED.dice('No pude leer tus capítulos: ' + e.message, 'mal'), []));
    const e = ED.escenaNueva('bosque', { dur: 999 }); e.id = 'portada'; e.fondo.clima = 't'; ['h:arackar', 'h:chile', 'h:gonko', 'h:stego', 'h:ataca'].forEach((r, i) => { const o = ED.objetoNuevo('actor', r, -340 + i * 170, 120 + (i % 2) * 26, { s: 1.15, f: i < 3 ? 1 : -1 }); o.id = 'po' + i; for (let k = 0; k < 40; k++) o.clips.push({ id: 'pk' + i + k, p: 'ges', a: ['saludar', 'bailar', 'reir', 'celebrar', 'hablar'][(i + k) % 5], t: 1 + i * .5 + k * 5, d: 2.2 }); e.obj.push(o) });
    const lz = h('canvas.lienzoportada', { 'aria-hidden': 'true' }), X = lz.getContext('2d'); let t0 = performance.now(), previo = ED.doc; if (!ED.doc) ED.doc = ED.proyectoNuevo();
    const vive = () => { if (!lz.isConnected) return; requestAnimationFrame(vive); const w = lz.clientWidth, a = lz.clientHeight, d = Math.min(1.5, devicePixelRatio || 1); if (!w) return; if (lz.width !== Math.round(w * d)) { lz.width = Math.round(w * d); lz.height = Math.round(a * d) } ED.dibuja(X, e, (performance.now() - t0) / 1000, { q: lz.height / 600, A: 600 * w / a, subtitulos: false, sinTransicion: true, qFondo: 1.2, cam: { x: -210, y: -10, z: 1 } }) };
    const tarj = p => h('div.capitulo', h('button.abre', { type: 'button', onclick: () => abre(p.id) }, p.mini ? h('img', { src: p.mini, alt: '' }) : h('div.sinfoto'), h('b', p.nombre), h('small', p.serie + ', ' + p.escenas + (p.escenas === 1 ? ' escena, ' : ' escenas, ') + ED.reloj(p.dur))), boton('basura', '', async () => { if (await ED.confirma('¿Borrar «' + p.nombre + '»?', window.PC ? 'Se va a la papelera de Windows, con sus voces y dibujos.' : 'Se borra con sus voces y dibujos, y no se puede recuperar.', 'Borrar')) { await ED.disco.borra(p.id); portada() } }, 'redondo rojo', { nota: 'Borrar capítulo' }));
    cuerpo.replaceChildren(h('main.portada', lz, h('div.letrero', h('h1', 'Dino Studio'), h('p', 'Arma tu serie con los personajes y lugares de Mocha Dinos.'), h('div.accesos', boton('mas', 'Capítulo nuevo', nuevo, 'ambar grande'), boton('varita', 'Ver un ejemplo', async () => { ED.disco.nuevo(ED.ejemplo()); entra(); ED.guarda() }, 'cielo grande'))), h('section.capitulos', L.length ? [h('h2', 'Tus capítulos'), h('div.rejilla', L.map(tarj))] : h('p.nota', 'Aquí van a aparecer tus capítulos.'))));
    vive();
  };
  ED.portada = portada;
  const entra = () => { modo = ''; ED.modo('armar'); pone(); };
  const abre = async id => { try { await ED.disco.abre(id); entra() } catch (e) { ED.dice('No pude abrirlo: ' + e.message, 'mal') } };
  const nuevo = () => { let f = '16:9'; const n = h('input.campo', { maxlength: 60, 'aria-label': 'Nombre del capítulo' }), s = h('input.campo', { maxlength: 60, 'aria-label': 'Nombre de la serie' }); n.value = 'Capítulo 1'; s.value = 'Huellas'; const F = h('div.formatos', Object.entries(ED.FORMATOS).map(([k, q]) => h('button', { type: 'button', 'aria-pressed': k === f, onclick: e => { f = k; for (const b of F.children) b.setAttribute('aria-pressed', b === e.currentTarget) } }, h('i', { style: { aspectRatio: q.w + '/' + q.h } }), h('b', q.n), h('small', q.d + ' ' + k)))); const crea = () => { v.cierra(); const d = ED.proyectoNuevo(n.value.trim() || 'Capítulo 1', f); d.serie = s.value.trim() || 'Mi serie'; ED.disco.nuevo(d); entra(); ED.guarda(); ED.asistente({ primera: true }) }; const v = ED.ventana({ titulo: 'Capítulo nuevo', cuerpo: h('form', { onsubmit: e => { e.preventDefault(); crea() } }, h('label.fila', h('span', 'Serie'), s), h('label.fila', h('span', 'Capítulo'), n), h('h3', '¿Dónde lo vas a publicar?'), F, h('p.nota', 'Lo puedes cambiar cuando quieras.')), pie: [boton('listo', 'Empezar', crea, 'verde')] }) };

  /* ---------- barra de arriba ---------- */
  const pone = () => { if (!ED.doc) return; if (document.activeElement !== nombre) nombre.value = ED.doc.nombre; fmt.value = ED.doc.formato; des.disabled = !ED.historia.atras.length; reh.disabled = !ED.historia.adelante.length };
  const armaBarra = () => {
    nombre = h('input.titulo', { maxlength: 60, 'aria-label': 'Nombre del capítulo', oninput: () => ED.haz('nombre', d => { d.nombre = nombre.value }) }); guard = h('span.guardado', 'Guardado'); des = boton('deshacer', '', () => { ED.para(); ED.deshacer() }, 'redondo', { nota: 'Deshacer (Ctrl+Z)' }); reh = boton('rehacer', '', () => { ED.para(); ED.rehacer() }, 'redondo', { nota: 'Rehacer (Ctrl+Y)' });
    fmt = h('select.campo', { 'aria-label': 'Formato del video', onchange: () => { ED.haz('formato', d => { d.formato = fmt.value }); ED.avisa('escena') } }, Object.entries(ED.FORMATOS).map(([k, F]) => h('option', { value: k }, F.n + ' (' + k + ')')));
    return h('header.barra', boton('casa', '', portada, 'redondo', { nota: 'Mis capítulos' }), h('div.nombrecap', nombre, guard), des, reh, h('nav.vistas', VIS.map(([k, n]) => h('button', { type: 'button', 'data-m': k, onclick: () => ED.modo(k) }, ED.ico(k), h('span', n)))), h('label.formato', fmt), boton('ayuda', '', ayuda, 'redondo', { nota: 'Ayuda' }));
  };
  const ayuda = () => ED.ventana({ titulo: 'Cómo se usa', cl: 'ayuda', cuerpo: [h('ol', h('li', h('b', 'Elige un lugar'), ' en la biblioteca de la izquierda.'), h('li', h('b', 'Agrega personajes'), ' tocándolos, o arrástralos al escenario.'), h('li', h('b', 'Toca un personaje'), ': a la derecha aparecen sus movimientos, gestos, caras y entradas. Cada uno se agrega en el segundo donde está la escena.'), h('li', h('b', 'Toca un árbol o una cosa'), ' para elegir qué hace, qué le pasa y cómo reacciona.'), h('li', h('b', 'Escribe los diálogos'), ' y anda a «Doblar voces» para grabarlos.'), h('li', h('b', 'Exporta'), ' el video en el tamaño que quieras.')), h('h3', 'Teclas'), h('dl', ...[['Espacio', 'Reproducir o pausar'], ['Ctrl+Z / Ctrl+Y', 'Deshacer / rehacer'], ['Ctrl+D', 'Hacer otro igual'], ['Supr', 'Quitar lo elegido'], ['Flechas', 'Mover un poquito'], ['Mayús + arrastrar', 'Subirlo del suelo'], ['Ctrl+rueda', 'Acercar la línea de tiempo']].flatMap(([a, b]) => [h('dt', a), h('dd', b)])), h('p.nota', 'Dino Studio ' + ED.version + '. Los dibujos, la música y los sonidos vienen de Mocha Dinos.')] });

  /* ---------- atajos ---------- */
  addEventListener('keydown', e => {
    const a = document.activeElement, escribe = a && (/TEXTAREA|SELECT/.test(a.tagName) || a.tagName === 'INPUT' && !['range', 'checkbox', 'color'].includes(a.type)); if (e.ctrlKey && e.key.toLowerCase() === 's') { e.preventDefault(); if (ED.doc && modo) ED.guarda(true); return } if (escribe || ED.hayVentana() || !modo) return; const k = e.key.toLowerCase();
    if (e.ctrlKey && k === 'z') { e.preventDefault(); ED.para(); e.shiftKey ? ED.rehacer() : ED.deshacer(); return } if (e.ctrlKey && k === 'y') { e.preventDefault(); ED.para(); ED.rehacer(); return } if (modo !== 'armar') return;
    if (e.key === ' ') { e.preventDefault(); if (a && a.blur) a.blur(); ED.tocando ? ED.para() : ED.toca() } if (e.ctrlKey && k === 'd') { e.preventDefault(); ED.duplica() } if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); ED.borraSel() } if (e.key === 'Escape') ED.elige({ escena: ED.sel.escena });
    if (/^Arrow/.test(e.key) && !(a && a.type === 'range')) { const o = ED.objeto(), p = e.shiftKey ? 20 : 4, dx = { ArrowLeft: -p, ArrowRight: p }[e.key] || 0, dy = { ArrowUp: -p, ArrowDown: p }[e.key] || 0; e.preventDefault(); if (o) ED.haz('flechas', () => { if (o.tipo === 'texto') { o.x += dx / 500; o.z += dy } else { const q = ED.posicion(o, ED.t); ED.ponEn(o, q.x + dx, q.z + dy) } }); else ED.vaA(ED.t + (dx > 0 ? 1 : dx < 0 ? -1 : 0) / ED.doc.fps) }
  });
  /* soltar archivos desde el computador */
  addEventListener('dragover', e => e.preventDefault()); addEventListener('drop', async e => { e.preventDefault(); if (!modo) return; for (const f of e.dataTransfer.files) { if (/^image\//.test(f.type)) { const r = await ED.traeDibujo(f); if (r) ED.agrega({ tipo: 'imagen', ref: r }) } else if (/^audio\//.test(f.type)) { try { const id = await ED.disco.medio('audios', f, f.name.replace(/\.\w+$/, ''), { uso: 'son' }); ED.agrega({ tipo: 'ruido', audio: id, n: ED.doc.audios[id].nombre, d: ED.doc.audios[id].d }) } catch (x) { ED.dice('No pude leer «' + f.name + '».', 'mal') } } } });
  addEventListener('beforeunload', e => { if (!window.PC && ED.sucio && ED.doc && modo) { ED.guarda(); e.preventDefault() } });

  /* ---------- partir ---------- */
  document.fonts.load('20px "Lilita One"').then(() => Promise.all([document.fonts.load('700 20px "Baloo 2"'), document.fonts.ready])).then(() => {
    app = document.getElementById('app'); ED.doc = ED.proyectoNuevo(); ED.sel.escena = ED.doc.escenas[0].id; barra = armaBarra(); cuerpo = h('div.espacio'); armar = h('main.armar', ED.armaBiblioteca(), ED.armaEscenario(), ED.armaPanel(), ED.armaLinea()); app.replaceChildren(barra, cuerpo); for (const q of ['cambio', 'proyecto']) ED.cuando(q, pone); ED.listo = true; portada(); if (window.PC && PC.alCerrar) PC.alCerrar(() => ED.antesDeSalir());
  });
})();
