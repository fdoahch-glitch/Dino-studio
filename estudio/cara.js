'use strict';
/* La cámara web mueve la cara del personaje. Todo se calcula en este computador: la imagen no se guarda ni se envía.
   Usa MediaPipe Face Landmarker 0.10.21 (Apache-2.0), una versión que no manda estadísticas de uso. */
(() => {
  const { lim } = ED, FPS = 20, CAMPOS = ['boca', 'giro', 'lado', 'ojo', 'ceja', 'risa'];
  const C = ED.cara = { activa: false, dato: null, cero: null }; let motor = null, flujo = null, video = null, vuelta = 0;
  const carga = () => motor = motor || (async () => {
    const { FaceLandmarker } = await import(new URL('estudio/cara-modelo/vision_bundle.mjs', location.href)), b = f => new URL('estudio/cara-modelo/' + f, location.href).href, o = d => ({ baseOptions: { modelAssetPath: b('face_landmarker.task'), delegate: d }, runningMode: 'VIDEO', numFaces: 1, outputFaceBlendshapes: true, outputFacialTransformationMatrixes: true }), w = { wasmLoaderPath: b('vision_wasm_internal.js'), wasmBinaryPath: b('vision_wasm_internal.wasm') };
    try { return await FaceLandmarker.createFromOptions(w, o('GPU')) } catch (e) { return FaceLandmarker.createFromOptions(w, o('CPU')) }
  })().catch(e => { motor = null; throw e });
  C.abre = async (v, id) => {
    video = v; flujo = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, frameRate: 30, ...(id ? { deviceId: { exact: id } } : {}) } }); video.srcObject = flujo; await video.play(); const M = await carga(); if (!flujo) return; C.activa = true; const yo = ++vuelta; let ult = -1, s = null;
    const mira = () => {
      if (yo !== vuelta || !C.activa) return; requestAnimationFrame(mira); if (video.currentTime === ult || video.readyState < 2) return; ult = video.currentTime; let r; try { r = M.detectForVideo(video, performance.now()) } catch (e) { return }
      const B = r.faceBlendshapes && r.faceBlendshapes[0]; if (!B) { C.dato = null; C.puntos = null; return } const b = {}; for (const q of B.categories) b[q.categoryName] = q.score; const m = r.facialTransformationMatrixes[0].data; C.puntos = r.faceLandmarks[0];
      const crudo = { boca: lim(b.jawOpen * 1.7 + (b.mouthFunnel || 0) * .25 - (b.mouthClose || 0) * .4, 0, 1), giro: Math.asin(lim(-m[6], -1, 1)) * 57.3, lado: Math.atan2(m[1], m[0]) * 57.3, ojo: (b.eyeBlinkLeft + b.eyeBlinkRight) / 2, ceja: b.browInnerUp - (b.browDownLeft + b.browDownRight) / 2 * 1.3, risa: (b.mouthSmileLeft + b.mouthSmileRight) / 2 };
      if (!C.cero) C.cero = { giro: crudo.giro, lado: crudo.lado, ceja: crudo.ceja }; const n = { boca: crudo.boca, giro: lim((crudo.giro - C.cero.giro) * .8, -24, 24), lado: lim((crudo.lado - C.cero.lado) * .6, -16, 16), ojo: lim(crudo.ojo * 1.5, 0, 1), ceja: lim((crudo.ceja - C.cero.ceja) * 1.8, -1, 1), risa: lim(crudo.risa * 1.2, 0, 1) };
      s = s ? Object.fromEntries(CAMPOS.map(k => [k, s[k] + (n[k] - s[k]) * (k === 'boca' || k === 'ojo' ? .75 : .4)])) : n; C.dato = s;
    }; mira();
  };
  C.centra = () => { C.cero = null };
  C.cierra = () => { C.activa = false; vuelta++; C.dato = C.puntos = null; if (flujo) for (const t of flujo.getTracks()) t.stop(); flujo = null };
  /* grabar: una fila de números por cada veinteavo de segundo */
  C.fila = () => { const d = C.dato || {}; return CAMPOS.map(k => Math.round((d[k] || 0) * 100)) };
  C.FPS = FPS;
  ED.vivo = null; // {id de la frase, nivel(), cara()} mientras se graba
  ED.caraWeb = (v, t) => {
    if (ED.vivo && ED.vivo.id === v.id) return C.activa && C.dato ? C.dato : null;
    const c = v.cara; if (!c || !c.d || !c.d.length || c.no) return null; const s = (t - v.t + (c.ini || 0)) * FPS, i = lim(Math.floor(s), 0, c.d.length - 1), a = c.d[i], b = c.d[Math.min(i + 1, c.d.length - 1)], u = lim(s - i, 0, 1), r = {}; CAMPOS.forEach((k, j) => { r[k] = (a[j] + (b[j] - a[j]) * u) / 100 }); return r;
  };
})();
