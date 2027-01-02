'use strict';
/* Guardar y abrir. En el programa de Windows cada capítulo es una carpeta dentro de Documentos/Dino Studio;
   si se abre en un navegador, todo queda guardado en el navegador. */
(() => {
  ED.medios = new Map(); // imágenes y grabaciones del capítulo abierto: id -> {blob, url}
  const pone = (id, blob) => { const v = ED.medios.get(id); if (v) URL.revokeObjectURL(v.url); ED.medios.set(id, { blob, url: URL.createObjectURL(blob) }) };
  const EXT = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp', 'image/gif': 'gif', 'audio/wav': 'wav', 'audio/mpeg': 'mp3', 'audio/ogg': 'ogg', 'audio/mp4': 'm4a', 'audio/x-m4a': 'm4a', 'audio/flac': 'flac', 'audio/webm': 'webm' };
  const TIPO = Object.fromEntries(Object.entries(EXT).map(([a, b]) => [b, a]));

  /* ---------- navegador ---------- */
  let base = null;
  const bd = () => base = base || new Promise((ok, mal) => { const q = indexedDB.open('dino-studio', 2); q.onupgradeneeded = () => { for (const k of ['proyectos', 'medios', 'personajes']) if (!q.result.objectStoreNames.contains(k)) q.result.createObjectStore(k) }; q.onsuccess = () => ok(q.result); q.onerror = () => mal(q.error) });
  const tx = async (tienda, modo, f) => { const b = await bd(); return new Promise((ok, mal) => { const t = b.transaction(tienda, modo), q = f(t.objectStore(tienda)); t.oncomplete = () => ok(q && q.result); t.onerror = t.onabort = () => mal(t.error) }) };
  const navegador = {
    async lista() { return (await tx('proyectos', 'readonly', s => s.getAll()) || []).map(p => p.ficha) },
    async lee(id) { const p = await tx('proyectos', 'readonly', s => s.get(id)); if (!p) throw Error('No encontré ese capítulo'); return p.doc },
    async guarda(doc, ficha) { await tx('proyectos', 'readwrite', s => s.put({ doc: JSON.stringify(doc), ficha }, doc.id)) },
    async borra(id) { await tx('proyectos', 'readwrite', s => s.delete(id)); const L = await tx('medios', 'readonly', s => s.getAllKeys()); for (const k of L) if (k.startsWith(id + '/')) await tx('medios', 'readwrite', s => s.delete(k)) },
    async guardaMedio(doc, id, ext, blob) { await tx('medios', 'readwrite', s => s.put(blob, doc.id + '/' + id)) },
    async leeMedio(doc, id) { return tx('medios', 'readonly', s => s.get(doc.id + '/' + id)) },
    async personajes() { return await tx('personajes', 'readonly', s => s.getAll()) || [] },
    async guardaPersonaje(id, texto) { await tx('personajes', 'readwrite', s => s.put(texto, id)) },
    async borraPersonaje(id) { await tx('personajes', 'readwrite', s => s.delete(id)) },
  };
  /* ---------- programa de Windows ---------- */
  const pc = window.EQUIPO && {
    async lista() { return EQUIPO.proyectos() },
    async lee(id) { return EQUIPO.leeProyecto(id) },
    async guarda(doc, ficha) { await EQUIPO.guardaProyecto(doc.id, JSON.stringify(doc, null, 1), ficha) },
    async borra(id) { await EQUIPO.borraProyecto(id) },
    async guardaMedio(doc, id, ext, blob) { await EQUIPO.guardaMedio(doc.id, id + '.' + ext, new Uint8Array(await blob.arrayBuffer())) },
    async leeMedio(doc, id, ext) { const b = await EQUIPO.leeMedio(doc.id, id + '.' + ext); return b && new Blob([b], { type: TIPO[ext] || '' }) },
    personajes: () => EQUIPO.personajes(), guardaPersonaje: (id, t) => EQUIPO.guardaPersonaje(id, t), borraPersonaje: id => EQUIPO.borraPersonaje(id),
  };
  const D = pc || navegador;

  const medios = doc => [...Object.entries(doc.imagenes), ...Object.entries(doc.audios)];
  ED.disco = {
    lista: async () => (await D.lista()).filter(Boolean).sort((a, b) => b.fecha - a.fecha),
    async abre(id) {
      const doc = ED.repara(JSON.parse(await D.lee(id)));
      for (const v of ED.medios.values()) URL.revokeObjectURL(v.url); ED.medios.clear(); ED.fotos.clear(); ED.voz.vacia();
      const faltan = [];
      await Promise.all(medios(doc).map(async ([mid, m]) => { try { const b = await D.leeMedio(doc, mid, m.ext); if (!b) throw 0; pone(mid, b); if (doc.audios[mid]) await ED.voz.pon(mid, b) } catch (e) { faltan.push(m.nombre || mid) } }));
      ED.pon(doc); if (faltan.length) ED.dice('No encontré: ' + faltan.slice(0, 3).join(', ') + (faltan.length > 3 ? ' y ' + (faltan.length - 3) + ' más' : ''), 'mal'); return doc;
    },
    nuevo(doc) { for (const v of ED.medios.values()) URL.revokeObjectURL(v.url); ED.medios.clear(); ED.fotos.clear(); ED.voz.vacia(); ED.pon(doc) },
    async guarda() {
      const doc = ED.doc, serie = ED.serie; let mini = '';
      try { const c = document.createElement('canvas'); c.width = 320; c.height = 180; const A = ED.anchoDe(doc.formato), q = 180 / 600, e = doc.escenas[0], b = document.createElement('canvas'); b.width = Math.round(A * q); b.height = 180; ED.dibuja(b.getContext('2d'), e, Math.min(e.dur * .4, 3), { q, subtitulos: false, sinTransicion: true }); const X = c.getContext('2d'); X.fillStyle = '#143a34'; X.fillRect(0, 0, 320, 180); X.drawImage(b, (320 - b.width) / 2, 0); mini = c.toDataURL('image/jpeg', .8) } catch (e) { }
      await D.guarda(doc, { id: doc.id, nombre: doc.nombre, serie: doc.serie, formato: doc.formato, dur: ED.durTotal(doc), escenas: doc.escenas.length, fecha: Date.now(), mini });
      if (ED.serie === serie) { ED.sucio = false; ED.avisa('guardado') }
    },
    borra: id => D.borra(id),
    /* suma un archivo al proyecto. donde: 'imagenes' o 'audios' */
    async medio(donde, blob, nombre, extra = {}) {
      const id = ED.id(donde[0]), ext = EXT[blob.type] || (nombre.match(/\.(\w+)$/) || [0, 'bin'])[1].toLowerCase(); pone(id, blob);
      let r = null; if (donde === 'audios') r = await ED.voz.pon(id, blob);
      ED.doc[donde][id] = { nombre, ext, ...(r ? { d: +r.buf.duration.toFixed(3) } : {}), ...extra };
      await D.guardaMedio(ED.doc, id, ext, blob); return id;
    },
  };
  /* ---------- mis personajes: sirven en todos los capítulos ---------- */
  const aTexto = b => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(b) });
  ED.coleccion = new Map(); // id -> {nombre, look, esc, piezas}; sus dibujos quedan en ED.medios con el mismo id
  const imagenesDe = q => q.piezas ? [...new Set([...q.piezas.lista, ...(q.piezas.sueltas || [])].map(p => p.i))] : [], dibujos = new Map();
  const suma = async t => { const q = JSON.parse(t); if (!q || !q.id || !q.nombre) throw Error('No es un personaje'); for (const k in q.dibujos || {}) { const b = await (await fetch(q.dibujos[k].datos)).blob(); dibujos.set(k, { blob: b, ext: q.dibujos[k].ext }) } const { dibujos: _, id, ...r } = q; ED.coleccion.set(id, r); return id };
  const registra = () => { for (const [k, d] of dibujos) if (!ED.medios.has(k)) pone(k, d.blob) }; ED.cuando('proyecto', registra);
  ED.misPersonajes = {
    async carga() { for (const t of await D.personajes()) try { await suma(t) } catch (e) { console.warn('Personaje dañado', e.message) } registra() },
    async texto(id, q) { const o = { id, nombre: q.nombre, look: q.look, esc: q.esc, piezas: q.piezas, dibujos: {} }; for (const k of imagenesDe(q)) { const m = ED.medios.get(k); if (m) o.dibujos[k] = { ext: 'png', datos: await aTexto(m.blob) } } return JSON.stringify(o) },
    async guarda(id, q) { const t = await this.texto(id, q); await suma(t); await D.guardaPersonaje(id, t) },
    async borra(id) { ED.coleccion.delete(id); await D.borraPersonaje(id) },
    async trae(f) { const t = await f.text(), id = await suma(t); await D.guardaPersonaje(id, t); registra(); return id },
    /* copia un personaje de la colección al capítulo abierto */
    adopta(id) { const q = ED.coleccion.get(id); if (!q) return 'h:chile'; if (!ED.doc.elenco[id]) { ED.doc.elenco[id] = ED.copia(q); for (const k of imagenesDe(q)) if (!ED.doc.imagenes[k]) { ED.doc.imagenes[k] = { nombre: q.nombre, ext: 'png', uso: 'piezas' }; const m = ED.medios.get(k); if (m) D.guardaMedio(ED.doc, k, 'png', m.blob).catch(e => ED.dice('No pude guardar el dibujo: ' + e.message, 'mal')) } ED.tocado() } return 'c:' + id },
  };
  /* elegir archivos del computador */
  ED.eligeArchivos = (acepta, varios = false) => new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = acepta; i.multiple = varios; i.style.display = 'none'; i.onchange = () => { ok([...i.files]); i.remove() }; i.oncancel = () => { ok([]); i.remove() }; document.body.append(i); i.click() });
})();
