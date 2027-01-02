'use strict';
/* Programa de Windows de Dino Studio. Todo viene adentro: solo usa internet para buscar una versión nueva. */
const { app, BrowserWindow, session, protocol, net, ipcMain, dialog, shell, powerSaveBlocker, Menu } = require('electron');
const path = require('path'), fs = require('fs'), crypto = require('crypto'), { pathToFileURL } = require('url'), { spawn } = require('child_process');
const BAJADAS = process.env.DINO_BAJADAS || 'https://raw.githubusercontent.com/fdoahch-glitch/Dino-studio/HEAD/descargas/';
const CASA = 'estudio://app/', RAIZ = fs.existsSync(path.join(__dirname, 'app')) ? path.join(__dirname, 'app') : path.join(__dirname, '..');
app.setPath('userData', process.env.DINO_DATOS || path.join(app.getPath('appData'), 'DinoStudio'));
const DOC = process.env.DINO_DOCUMENTOS || path.join(app.getPath('documents'), 'Dino Studio');
protocol.registerSchemesAsPrivileged([{ scheme: 'estudio', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
for (const k of ['force_high_performance_gpu', 'ignore-gpu-blocklist', 'disable-component-update', 'disable-renderer-backgrounding', 'enable-unsafe-swiftshader']) app.commandLine.appendSwitch(k);
let v = null, listo = false, nueva = null, bajado = null, despierto = 0;

if (!app.requestSingleInstanceLock()) app.quit(); else {
  app.on('second-instance', () => { if (v) { if (v.isMinimized()) v.restore(); v.focus() } });
  app.whenReady().then(() => {
    protocol.handle('estudio', async r => {
      const u = new URL(r.url), f = path.normalize(path.join(RAIZ, decodeURIComponent(u.pathname))); if (u.host !== 'app' || !f.startsWith(RAIZ + path.sep)) return new Response('No existe', { status: 404 });
      try { const q = await net.fetch(pathToFileURL(f).toString()), c = new Headers(q.headers); if (f.endsWith('.wasm')) c.set('content-type', 'application/wasm'); if (/\.m?js$/.test(f)) c.set('content-type', 'text/javascript'); if (f.endsWith('.html')) c.set('content-security-policy', "default-src 'self' estudio: blob: data:; script-src 'self' estudio: blob: 'wasm-unsafe-eval'; style-src 'self' estudio: 'unsafe-inline'; connect-src 'self' estudio: blob: data:"); return new Response(q.body, { status: q.status, headers: c }) } catch (e) { return new Response('No existe', { status: 404 }) }
    });
    session.defaultSession.setSpellCheckerLanguages(['es']); Menu.setApplicationMenu(null); ventana();
  });
  app.on('window-all-closed', () => app.quit());
}
function ventana() {
  v = new BrowserWindow({ width: 1440, height: 860, minWidth: 1024, minHeight: 640, backgroundColor: '#143a34', title: 'Dino Studio', show: false, webPreferences: { preload: path.join(__dirname, 'puente.js'), contextIsolation: true, sandbox: false, nodeIntegration: false, backgroundThrottling: false, autoplayPolicy: 'no-user-gesture-required', additionalArguments: ['--dino-version=' + app.getVersion(), '--dino-documentos=' + encodeURIComponent(DOC)] } });
  v.once('ready-to-show', () => { v.maximize(); v.show() });
  const w = v.webContents; w.setWindowOpenHandler(() => ({ action: 'deny' })); w.on('will-navigate', e => e.preventDefault()); w.session.setPermissionRequestHandler((_, p, ok) => ok(p === 'media')); w.session.setPermissionCheckHandler((_, p) => p === 'media');
  w.on('before-input-event', (e, i) => { if (i.type === 'keyDown' && i.key === 'F11') { e.preventDefault(); v.setFullScreen(!v.isFullScreen()) } });
  w.on('context-menu', (_, q) => { if (!q.isEditable) return; Menu.buildFromTemplate([...q.dictionarySuggestions.slice(0, 4).map(s => ({ label: s, click: () => w.replaceMisspelling(s) })), ...(q.dictionarySuggestions.length ? [{ type: 'separator' }] : []), { role: 'cut', label: 'Cortar' }, { role: 'copy', label: 'Copiar' }, { role: 'paste', label: 'Pegar' }]).popup() });
  w.on('render-process-gone', (_, d) => { if (d.reason !== 'clean-exit') w.reload() });
  /* al cerrar, primero guarda */
  v.on('close', e => { if (listo) return; e.preventDefault(); w.send('cerrar'); setTimeout(() => { if (!listo) cierra() }, 10000) });
  v.loadURL(CASA + 'index.html');
}
function cierra() { listo = true; if (bajado) instala(false); if (v && !v.isDestroyed()) v.destroy(); app.quit() }
ipcMain.on('guardado', cierra);
ipcMain.on('sigue', () => { listo = false });
ipcMain.handle('preguntaCierre', async () => (await dialog.showMessageBox(v, { type: 'question', message: 'Se está creando un video.', detail: 'Si cierras ahora, el video queda a medias y se descarta.', buttons: ['Seguir creando', 'Cerrar igual'], defaultId: 0, cancelId: 0, noLink: true })).response === 1);

/* ---------- archivos ---------- */
ipcMain.handle('destino', async (_, nombre, ext) => {
  if (process.env.DINO_DESTINO) return path.join(process.env.DINO_DESTINO, path.basename(nombre));
  let carpeta = path.join(app.getPath('videos'), 'Dino Studio'); try { fs.mkdirSync(carpeta, { recursive: true }) } catch (e) { carpeta = DOC }
  const r = await dialog.showSaveDialog(v, { title: '¿Dónde guardo el archivo?', defaultPath: path.join(carpeta, path.basename(nombre)), filters: [{ name: ext.toUpperCase(), extensions: [ext] }] }); return r.canceled ? null : r.filePath;
});
const PERMITE = /\.(mp4|mov|webm|wav|srt)$/i;
ipcMain.on('muestra', (_, f) => shell.showItemInFolder(path.normalize(String(f)))); ipcMain.on('abre', (_, f) => { if (PERMITE.test(f)) shell.openPath(path.normalize(String(f))) });
ipcMain.handle('papelera', async (_, f) => { const q = path.resolve(String(f)); if (!q.startsWith(path.resolve(DOC) + path.sep)) throw Error('Fuera de la carpeta del programa'); if (fs.existsSync(q)) await shell.trashItem(q) });
ipcMain.on('despierto', (_, si) => { if (despierto) { powerSaveBlocker.stop(despierto - 1); despierto = 0 } if (si) despierto = powerSaveBlocker.start('prevent-app-suspension') + 1; if (v && !v.isDestroyed() && !si) v.setProgressBar(-1) });
ipcMain.on('avanza', (_, p) => { if (v && !v.isDestroyed()) v.setProgressBar(Math.max(0, Math.min(1, +p || 0))) });

/* ---------- actualizar ---------- */
const mayor = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false };
ipcMain.handle('busca', async () => {
  if (!app.isPackaged && !process.env.DINO_BAJADAS) return null; const r = await net.fetch(BAJADAS + 'version.json', { cache: 'no-store' }); if (!r.ok) return null; const a = await r.json(); if (!mayor(a.version, app.getVersion()) || !/^[\w.-]+\.exe$/.test(a.exe) || !/^[0-9a-f]{64}$/.test(a.sha256)) return null; nueva = a;
  /* se baja solo y comprueba su huella; si cambió el programa de fondo hay que volver a instalar */
  if (+a.nucleo > NUCLEO) return { version: a.version, reinstalar: true };
  const q = await net.fetch(BAJADAS + a.exe, { cache: 'no-store' }); if (!q.ok) return null; const f = path.join(fs.mkdtempSync(path.join(app.getPath('temp'), 'dino-')), a.exe), d = Buffer.from(await q.arrayBuffer()); if (crypto.createHash('sha256').update(d).digest('hex') !== a.sha256) return null; fs.writeFileSync(f, d); bajado = f; return { version: a.version };
});
const NUCLEO = 1; // subir solo si cambia Electron o FFmpeg: entonces no basta con el actualizador chico
function instala(abrir) { const f = bajado; bajado = null; if (f) { const q = spawn(f, ['/S', ...(abrir ? ['/abrir'] : [])], { detached: true, stdio: 'ignore' }); q.on('error', () => { }); q.unref() } }
ipcMain.on('instala', () => { if (bajado) { instala(true); cierra() } });
