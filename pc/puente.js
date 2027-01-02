'use strict';
/* Lo único que la pantalla puede pedirle al computador: guardar capítulos y crear videos. */
const { contextBridge, ipcRenderer } = require('electron');
const fs = require('fs'), fsp = fs.promises, path = require('path');
const dato = k => (process.argv.find(a => a.startsWith('--dino-' + k + '=')) || '').split('=').slice(1).join('='), DOC = decodeURIComponent(dato('documentos')), CAP = path.join(DOC, 'Capítulos'), PER = path.join(DOC, 'Personajes');
const sano = s => { if (!/^[\w-]{1,80}(\.[a-z0-9]{1,5})?$/i.test(s)) throw Error('Nombre no permitido'); return s };
/* escribe en un archivo nuevo y recién ahí reemplaza: un corte de luz no daña el capítulo */
const escribe = async (f, d) => { const t = f + '.nuevo'; await fsp.mkdir(path.dirname(f), { recursive: true }); const h = await fsp.open(t, 'w'); try { await h.writeFile(d); await h.sync() } finally { await h.close() } await fsp.rename(t, f) };

/* cada capítulo vive en una carpeta con su nombre. Aquí se recuerda cuál es cuál */
const donde = new Map(), limpio = s => String(s || '').replace(/[\\/:*?"<>|\x00-\x1f]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '').slice(0, 60) || 'Capítulo';
const mira = async () => { const r = []; donde.clear(); let L = []; try { L = await fsp.readdir(CAP, { withFileTypes: true }) } catch (e) { return r } for (const q of L) if (q.isDirectory()) try { const f = JSON.parse(await fsp.readFile(path.join(CAP, q.name, 'ficha.json'), 'utf8')); if (f.id && !donde.has(f.id)) { donde.set(f.id, path.join(CAP, q.name)); r.push(f) } } catch (e) { } return r };
const carpeta = async (id, nombre) => { if (donde.has(id)) return donde.get(id); await mira(); if (donde.has(id)) return donde.get(id); let n = limpio(nombre), c = path.join(CAP, n); for (let i = 2; fs.existsSync(c); i++) c = path.join(CAP, n + ' (' + i + ')'); await fsp.mkdir(c, { recursive: true }); donde.set(id, c); return c };
/* los dibujos y voces pueden llegar antes que el capítulo */
const pendiente = new Map();

let cerrar = null, creando = false; ipcRenderer.on('cerrar', async () => { if (creando && !await ipcRenderer.invoke('preguntaCierre')) return ipcRenderer.send('sigue'); try { await video.cancela() } catch (e) { } try { if (cerrar) await cerrar() } catch (e) { } ipcRenderer.send('guardado') });
const video = require('./video')({ alCrear: si => { creando = si; ipcRenderer.send('despierto', si) }, temporal: path.join(require('os').tmpdir(), 'dino-studio-' + process.pid) });
const aprobados = new Set(), ruta = f => { if (!aprobados.has(f) && !aprobados.has(f.replace(/\.srt$/, ''))) throw Error('Ruta no elegida'); return f };
contextBridge.exposeInMainWorld('EQUIPO', {
  version: dato('version'), carpeta: DOC,
  proyectos: mira,
  leeProyecto: async id => fsp.readFile(path.join(await carpeta(sano(id)), 'capitulo.json'), 'utf8'),
  guardaProyecto: async (id, json, ficha) => { const c = await carpeta(sano(id), ficha.nombre), f = path.join(c, 'capitulo.json'); JSON.parse(json); try { const e = await fsp.stat(path.join(c, 'capitulo anterior.json')).catch(() => null); if (fs.existsSync(f) && (!e || Date.now() - e.mtimeMs > 6e5)) await fsp.copyFile(f, path.join(c, 'capitulo anterior.json')) } catch (e) { } await escribe(f, json); await escribe(path.join(c, 'ficha.json'), JSON.stringify(ficha)) },
  borraProyecto: async id => { const c = await carpeta(sano(id)); await ipcRenderer.invoke('papelera', c); donde.delete(id) },
  guardaMedio: async (id, archivo, d) => { const c = await carpeta(sano(id), 'Capítulo'); await escribe(path.join(c, 'archivos', sano(archivo)), Buffer.from(d.buffer, d.byteOffset, d.byteLength)) },
  leeMedio: async (id, archivo) => { try { return new Uint8Array(await fsp.readFile(path.join(await carpeta(sano(id)), 'archivos', sano(archivo)))) } catch (e) { return null } },
  personajes: async () => { const r = []; try { if (!fs.existsSync(PER)) { await fsp.mkdir(PER, { recursive: true }); const X = path.join(__dirname, 'extra'); if (fs.existsSync(X)) for (const f of await fsp.readdir(X)) if (f.endsWith('.dino')) await fsp.copyFile(path.join(X, f), path.join(PER, f)) } for (const f of await fsp.readdir(PER)) if (f.endsWith('.dino')) r.push(await fsp.readFile(path.join(PER, f), 'utf8')) } catch (e) { } return r },
  guardaPersonaje: (id, t) => escribe(path.join(PER, sano(id) + '.dino'), t), borraPersonaje: id => ipcRenderer.invoke('papelera', path.join(PER, sano(id) + '.dino')),
  alCerrar: f => { cerrar = f },
  busca: () => ipcRenderer.invoke('busca'), instala: () => ipcRenderer.send('instala'),
  video: {
    destino: async (n, e) => { const r = await ipcRenderer.invoke('destino', n, e); if (r) aprobados.add(r).add(r.replace(/\.\w+$/, '')); return r },
    revisa: () => video.revisa(), prepara: f => video.prepara(ruta(f)), sonido: d => video.sonido(d), empieza: o => video.empieza({ ...o, ruta: ruta(o.ruta) }),
    cuadro: d => video.cuadro(d), avanza: p => ipcRenderer.send('avanza', p), termina: () => video.termina(), cancela: () => video.cancela(), wav: f => video.wav(ruta(f)),
    texto: (f, s) => fsp.writeFile(ruta(f), s), muestra: f => ipcRenderer.send('muestra', ruta(f)), abre: f => ipcRenderer.send('abre', ruta(f)),
  },
});
