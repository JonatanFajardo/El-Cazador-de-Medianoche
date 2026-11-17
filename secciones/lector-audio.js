/* ═══════════════════════════════════════════════════════════════════════════
   LECTOR EN AUDIO — narra el capítulo con las voces del navegador
   ───────────────────────────────────────────────────────────────────────────
   Se carga en cada seccion_XX_lector.html (después de anotaciones.js).
   - Lee el título (#cap-titulo) y los <h3>/<p> de #story-content.
   - Empieza desde el párrafo que está en pantalla.
   - Resalta el párrafo que suena y revela las imágenes al pasar por ellas.
   - Prefiere voces latinoamericanas; las mejores son las "naturales" de
     Microsoft Edge (Dalia / Jorge, México).
   No toca la narrativa: solo lee lo que el lector ya pintó.
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  // ── Texto → trozos que la voz dice de corrido ─────────────────────────────
  var MAX = 220; // trozos cortos: Chrome corta las frases largas a mitad

  // Los guiones largos de diálogo se vuelven pausas (comas) para que la voz
  // no los ignore ni los pronuncie.
  function limpiar(t) {
    return String(t)
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^—\s*/, '')
      // guion que cierra diálogo + mayúscula = frase nueva → pausa de punto
      .replace(/([^\s.!?…,;:])—\s+(?=[A-ZÁÉÍÓÚÑ])/g, '$1. ')
      .replace(/\s*—\s*/g, ', ')
      .replace(/([.!?…;:])\s*,\s*/g, '$1 ')
      .replace(/\s+,/g, ',')
      .replace(/,(\s*,)+/g, ',')
      .replace(/^,\s*/, '')
      .replace(/,\s*$/, '')
      .trim();
  }

  function juntar(piezas) {
    var out = [], buf = '';
    piezas.forEach(function (p) {
      p = p.trim();
      if (!p) return;
      if (buf && (buf + ' ' + p).length > MAX) { out.push(buf); buf = p; }
      else buf = buf ? buf + ' ' + p : p;
    });
    if (buf) out.push(buf);
    return out;
  }

  function partirLargo(frase) {
    if (frase.length <= MAX) return [frase];
    return juntar(frase.match(/[^,;:]+[,;:]?/g) || [frase]);
  }

  function trozos(texto) {
    var t = limpiar(texto);
    if (!t) return [];
    var frases = t.match(/[^.!?…]+(?:[.!?…]+[»”’")\]]*|$)/g) || [t];
    var piezas = [];
    frases.forEach(function (f) { piezas = piezas.concat(partirLargo(f.trim())); });
    return juntar(piezas);
  }

  // Permite probar limpiar()/trozos() con node, sin navegador.
  if (typeof document === 'undefined') {
    if (typeof module !== 'undefined') module.exports = { limpiar: limpiar, trozos: trozos };
    return;
  }
  if (!('speechSynthesis' in window)) return;

  var synth = window.speechSynthesis;
  synth.cancel(); // por si quedó sonando otro capítulo

  // ── Voces: latinoamericanas y naturales primero ───────────────────────────
  function region(lang) { return (String(lang).split(/[-_]/)[1] || '').toUpperCase(); }
  function esLatam(v) { var r = region(v.lang); return !!r && r !== 'ES'; }
  function esNatural(v) { return /natural|online|neural/i.test(v.name); }
  function puntaje(v) {
    return (esLatam(v) ? 4 : 0) + (esNatural(v) ? 2 : 0) +
           (/google/i.test(v.name) ? 1 : 0) + (region(v.lang) === 'MX' ? 0.5 : 0) +
           (/\b(Dalia|Jorge)\b/.test(v.name) ? 0.3 : 0); // las de México más probadas
  }
  function nombreCorto(v) {
    return /^google/i.test(v.name) ? 'Google'
      : v.name.split(' - ')[0].replace(/^Microsoft\s+/i, '').replace(/\s*Online\s*\(Natural\)/i, '').trim();
  }
  function pais(lang) {
    var r = region(lang);
    if (!r) return 'español';
    if (r === '419') return 'Latinoamérica';
    try { return new Intl.DisplayNames(['es'], { type: 'region' }).of(r); } catch (e) { return r; }
  }
  function etiqueta(v) {
    return nombreCorto(v) + ' · ' + pais(v.lang) + (esNatural(v) ? ' · natural' : '');
  }

  function leer(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function guardar(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // ── Estilos ───────────────────────────────────────────────────────────────
  var css = document.createElement('style');
  css.textContent = [
    '.tts-fab{position:fixed;right:1rem;bottom:1rem;z-index:99998;display:flex;align-items:center;gap:.45rem;',
    '  background:rgba(12,9,4,.92);color:#d4c89a;border:1px solid rgba(212,175,55,.35);border-radius:999px;',
    "  padding:.5rem 1rem .5rem .8rem;font-family:'EB Garamond',Georgia,serif;font-size:.92rem;letter-spacing:.04em;",
    '  cursor:pointer;backdrop-filter:blur(10px);box-shadow:0 4px 18px rgba(0,0,0,.5)}',
    '.tts-fab:hover{border-color:rgba(212,175,55,.6);color:#f0e4c0}',
    '.tts-fab svg{width:17px;height:17px}',
    '.tts-panel{position:fixed;right:1rem;bottom:1rem;z-index:99998;width:min(calc(100vw - 2rem),310px);',
    '  background:rgba(14,11,6,.96);color:#c8bfa6;border:1px solid rgba(212,175,55,.3);border-radius:10px;',
    "  padding:.75rem .9rem .9rem;font-family:'EB Garamond',Georgia,serif;",
    '  box-shadow:0 10px 40px rgba(0,0,0,.6);backdrop-filter:blur(12px);display:none}',
    '.tts-panel.abierto{display:block}',
    '.tts-cab{display:flex;align-items:center;gap:.5rem;margin-bottom:.35rem}',
    ".tts-tit{font-family:'Cinzel',Georgia,serif;font-size:.66rem;letter-spacing:.2em;text-transform:uppercase;color:rgba(212,175,55,.85)}",
    '.tts-estado{flex:1;text-align:right;font-size:.78rem;color:rgba(200,185,150,.6)}',
    '.tts-cerrar{background:none;border:none;color:rgba(200,185,150,.6);font-size:1.25rem;cursor:pointer;padding:0 .15rem;line-height:1}',
    '.tts-cerrar:hover{color:#f0e4c0}',
    '.tts-ctrl{display:flex;justify-content:center;align-items:center;gap:1rem;margin:.35rem 0 .7rem}',
    '.tts-btn{background:none;border:1px solid rgba(212,175,55,.25);color:#d4c89a;border-radius:50%;',
    '  width:38px;height:38px;display:grid;place-items:center;cursor:pointer;padding:0}',
    '.tts-btn.grande{width:50px;height:50px;background:rgba(212,175,55,.14);border-color:rgba(212,175,55,.5)}',
    '.tts-btn:hover{background:rgba(212,175,55,.22)}',
    '.tts-btn svg{width:15px;height:15px}.tts-btn.grande svg{width:20px;height:20px}',
    '.tts-fila{display:flex;align-items:center;gap:.5rem;margin-top:.45rem;font-size:.82rem}',
    '.tts-fila label{width:4.4rem;flex:none;color:rgba(200,185,150,.65)}',
    '.tts-fila select{flex:1;min-width:0;background:#1a140a;color:#d8ccaa;border:1px solid rgba(184,168,130,.25);',
    '  border-radius:4px;padding:.25rem .3rem;font-family:inherit;font-size:.84rem}',
    '.tts-aviso{font-size:.78rem;color:rgba(225,175,110,.9);margin-top:.6rem;line-height:1.4}',
    '.tts-aviso:empty{display:none}',
    '#story-content .tts-activo,.chapter-title.tts-activo{background:rgba(212,175,55,.1);',
    '  box-shadow:0 0 0 .45rem rgba(212,175,55,.1);border-radius:2px;transition:background .3s}',
    /* tema claro */
    'body.tema-claro .tts-fab,body.tema-claro .tts-panel{background:rgba(244,239,230,.97);border-color:rgba(120,90,20,.35);box-shadow:0 6px 24px rgba(60,40,10,.18)}',
    'body.tema-claro .tts-fab{color:#5a3e10}body.tema-claro .tts-panel{color:#3a2c1c}',
    'body.tema-claro .tts-tit{color:#7a5c10}',
    'body.tema-claro .tts-estado,body.tema-claro .tts-fila label,body.tema-claro .tts-cerrar{color:rgba(60,45,25,.62)}',
    'body.tema-claro .tts-btn{color:#5a3e10;border-color:rgba(120,90,20,.3)}',
    'body.tema-claro .tts-btn.grande{background:rgba(120,90,20,.1);border-color:rgba(120,90,20,.5)}',
    'body.tema-claro .tts-btn:hover{background:rgba(120,90,20,.16)}',
    'body.tema-claro .tts-fila select{background:#fbf8f1;color:#3a2c1c;border-color:rgba(120,90,20,.3)}',
    'body.tema-claro .tts-aviso{color:#8a4b10}',
    'body.tema-claro #story-content .tts-activo,body.tema-claro .chapter-title.tts-activo{background:rgba(160,120,30,.13);box-shadow:0 0 0 .45rem rgba(160,120,30,.13)}'
  ].join('\n');
  document.head.appendChild(css);

  // ── Interfaz ──────────────────────────────────────────────────────────────
  var ICON = {
    voz:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    play:  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg>',
    pausa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z" fill="currentColor"/></svg>',
    ant:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5h2.5v14H5zM20 5v14L9 12z" fill="currentColor"/></svg>',
    sig:   '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.5 5H19v14h-2.5zM4 5v14l11-7z" fill="currentColor"/></svg>'
  };

  var fab = document.createElement('button');
  fab.className = 'tts-fab';
  fab.type = 'button';
  fab.title = 'Escuchar el capítulo desde el párrafo en pantalla';
  fab.innerHTML = ICON.voz + '<span>Escuchar</span>';

  var panel = document.createElement('div');
  panel.className = 'tts-panel';
  panel.setAttribute('role', 'region');
  panel.setAttribute('aria-label', 'Narración en audio');
  panel.innerHTML =
    '<div class="tts-cab"><span class="tts-tit">Narración</span><span class="tts-estado"></span>' +
    '<button type="button" class="tts-cerrar" title="Cerrar y detener" aria-label="Cerrar y detener">×</button></div>' +
    '<div class="tts-ctrl">' +
    '<button type="button" class="tts-btn" data-acc="ant" title="Párrafo anterior" aria-label="Párrafo anterior">' + ICON.ant + '</button>' +
    '<button type="button" class="tts-btn grande" data-acc="play" title="Reproducir" aria-label="Reproducir">' + ICON.play + '</button>' +
    '<button type="button" class="tts-btn" data-acc="sig" title="Párrafo siguiente" aria-label="Párrafo siguiente">' + ICON.sig + '</button>' +
    '</div>' +
    '<div class="tts-fila"><label for="tts-voz">Voz</label><select id="tts-voz"></select></div>' +
    '<div class="tts-fila"><label for="tts-vel">Velocidad</label><select id="tts-vel">' +
    '<option value="0.8">0.8×</option><option value="0.9">0.9×</option><option value="1">1×</option>' +
    '<option value="1.1">1.1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option>' +
    '</select></div>' +
    '<div class="tts-aviso"></div>';

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  var selVoz = panel.querySelector('#tts-voz');
  var selVel = panel.querySelector('#tts-vel');
  var btnPlay = panel.querySelector('[data-acc="play"]');
  var txtEstado = panel.querySelector('.tts-estado');
  var txtAviso = panel.querySelector('.tts-aviso');

  // ── Estado de la narración ────────────────────────────────────────────────
  var items = null;   // [{ el, trozos, pausa }]
  var pos = null;     // { i: item, j: trozo }
  var sonando = false;
  var turno = 0;      // invalida los callbacks de lo que se canceló
  var actual = null;  // referencia viva: Chrome pierde onend si se recolecta
  var errores = 0;    // fallos seguidos (se reinicia cuando un trozo suena bien)
  var fallidas = {};  // voiceURI → true: voces que fallaron en esta visita
  var voces = [], voz = null;
  var vel = parseFloat(leer('cazador-audio-vel')) || 1;
  selVel.value = String(vel);
  if (selVel.value === '') { vel = 1; selVel.value = '1'; }

  function construir() {
    items = [];
    var tit = document.getElementById('cap-titulo');
    var ceja = document.querySelector('.chapter-eyebrow');
    if (tit && tit.textContent.trim()) {
      var c = ceja ? ceja.textContent.trim() : '';
      var cab = (c && tit.textContent.toLowerCase().indexOf(c.toLowerCase()) < 0 ? c + '. ' : '') + tit.textContent;
      items.push({ el: tit, trozos: trozos(cab), pausa: 900 });
    }
    document.querySelectorAll('#story-content > h3, #story-content > p').forEach(function (el) {
      var tz = trozos(el.textContent);
      if (tz.length) items.push({ el: el, trozos: tz, pausa: el.tagName === 'H3' ? 700 : 150 });
    });
  }

  function enPantalla(el) {
    var r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight;
  }

  function primeroVisible() {
    for (var i = 0; i < items.length; i++) {
      if (items[i].el.getBoundingClientRect().bottom > 70) return i;
    }
    return Math.max(0, items.length - 1);
  }

  function marcar(el) {
    var prev = document.querySelector('.tts-activo');
    if (prev === el) return;
    if (prev) prev.classList.remove('tts-activo');
    if (!el) return;
    el.classList.add('tts-activo');
    var r = el.getBoundingClientRect();
    if (r.top < 60 || r.bottom > window.innerHeight - 140) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }

  // Al terminar un párrafo que esconde una ilustración, la muestra
  // (mismo efecto que tocarlo en modo "Al tocar").
  function revelar(el) {
    if (el.classList.contains('img-trigger') && document.body.classList.contains('reveal-click')) el.click();
  }

  function estado(msg) {
    if (msg) { txtEstado.textContent = msg; return; }
    txtEstado.textContent = (items && pos) ? (Math.min(pos.i + 1, items.length) + ' / ' + items.length) : '';
  }

  function botones() {
    btnPlay.innerHTML = sonando ? ICON.pausa : ICON.play;
    btnPlay.title = sonando ? 'Pausa' : 'Reproducir';
    btnPlay.setAttribute('aria-label', btnPlay.title);
  }

  function despues(ms) {
    var t = turno;
    setTimeout(function () { if (t === turno && sonando) hablar(); }, ms);
  }

  function hablar() {
    if (!sonando) return;
    var it = items[pos.i];
    if (!it) { terminar(); return; }

    if (pos.j >= it.trozos.length) {
      revelar(it.el);
      pos.i++; pos.j = 0;
      despues(it.pausa);
      return;
    }

    marcar(it.el);
    estado();

    var u = new SpeechSynthesisUtterance(it.trozos[pos.j]);
    if (voz) { u.voice = voz; u.lang = voz.lang; } else { u.lang = 'es-MX'; }
    u.rate = vel;
    var t = ++turno;
    // Vigía: algunas voces en línea se quedan mudas sin avisar.
    var vigia = setTimeout(function () { if (t === turno) fallo('sin respuesta'); }, 10000);
    u.onstart = function () { clearTimeout(vigia); };
    u.onend = function () {
      clearTimeout(vigia);
      if (t !== turno) return;
      errores = 0;
      pos.j++;
      hablar();
    };
    u.onerror = function (e) {
      clearTimeout(vigia);
      if (t !== turno || e.error === 'interrupted' || e.error === 'canceled') return;
      fallo(e.error || 'desconocido');
    };
    actual = u;
    synth.speak(u);
  }

  function avisoError(msg) {
    txtAviso.dataset.error = '1';
    txtAviso.textContent = msg;
  }

  // Siguiente voz a probar. Si ya fallaron dos voces en línea, lo más
  // probable es la conexión: pasa a una voz instalada en Windows.
  function siguienteVoz() {
    var libres = voces.filter(function (v) { return !fallidas[v.voiceURI]; });
    var enLineaFallidas = voces.filter(function (v) { return fallidas[v.voiceURI] && !v.localService; }).length;
    if (enLineaFallidas >= 2) {
      var locales = libres.filter(function (v) { return v.localService; });
      if (locales.length) return locales[0];
    }
    return libres[0] || null;
  }

  // Una voz falló: NO se salta el texto; se repite el mismo trozo con otra voz.
  function fallo(codigo) {
    turno++;
    synth.cancel();
    if (codigo === 'not-allowed') {
      pausar();
      avisoError('El navegador bloqueó el audio. Toca ▶ para empezar.');
      return;
    }
    var mala = voz;
    if (mala) fallidas[mala.voiceURI] = true;
    var otra = siguienteVoz();
    if (++errores > 4 || !otra) {
      pausar();
      avisoError('No se pudo narrar (error: ' + codigo + '). Recarga la página o elige otra voz.');
      return;
    }
    voz = otra;
    selVoz.value = otra.voiceURI;
    avisoError('«' + (mala ? nombreCorto(mala) : 'La voz') + '» no respondió (error: ' + codigo +
               '). Sigo con «' + nombreCorto(otra) + '».');
    despues(200); // mismo trozo, nueva voz
  }

  function reproducir() {
    if (!items) construir();
    if (!items.length) return;
    // Si ya leíste por tu cuenta y el párrafo pausado no está en pantalla,
    // la narración salta a donde estás.
    if (!pos || pos.i >= items.length || !enPantalla(items[pos.i].el)) {
      pos = { i: primeroVisible(), j: 0 };
    }
    sonando = true;
    errores = 0;
    if (txtAviso.dataset.error) { txtAviso.textContent = ''; delete txtAviso.dataset.error; }
    turno++;
    synth.cancel();
    botones();
    despues(60); // Chrome a veces ignora speak() justo después de cancel()
  }

  function pausar() {
    sonando = false;
    turno++;
    synth.cancel();
    botones();
    estado();
  }

  function saltar(d) {
    if (!items) construir();
    if (!items.length) return;
    if (!pos || pos.i >= items.length) pos = { i: primeroVisible(), j: 0 };
    else if (d < 0 && pos.j > 0) pos.j = 0;           // primero, al inicio del párrafo
    else pos = { i: Math.min(Math.max(pos.i + d, 0), items.length - 1), j: 0 };
    turno++;
    synth.cancel();
    marcar(items[pos.i].el);
    estado();
    if (sonando) despues(60);
  }

  function terminar() {
    sonando = false;
    turno++;
    pos = null;
    marcar(null);
    botones();
    estado('Fin del capítulo');
  }

  function abrir() {
    fab.style.display = 'none';
    panel.classList.add('abierto');
    reproducir();
  }

  function cerrar() {
    pausar();
    marcar(null);
    panel.classList.remove('abierto');
    fab.style.display = '';
  }

  // Si cambias voz o velocidad mientras suena, repite el trozo con el cambio.
  function reiniciarTrozo() {
    if (!sonando) return;
    turno++;
    synth.cancel();
    despues(60);
  }

  // ── Voces disponibles ─────────────────────────────────────────────────────
  function cargarVoces() {
    var previa = voz ? voz.voiceURI : leer('cazador-audio-voz');
    voces = synth.getVoices()
      .filter(function (v) { return /^es([-_]|$)/i.test(v.lang); })
      .sort(function (a, b) { return puntaje(b) - puntaje(a) || a.name.localeCompare(b.name); });

    selVoz.innerHTML = '';
    voces.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v.voiceURI;
      o.textContent = etiqueta(v);
      selVoz.appendChild(o);
    });
    voz = voces.filter(function (v) { return v.voiceURI === previa; })[0] || voces[0] || null;
    if (voz) selVoz.value = voz.voiceURI;
    selVoz.disabled = !voces.length;

    if (txtAviso.dataset.error) return;
    if (!voces.length) {
      txtAviso.textContent = 'Este navegador no tiene voces en español. Abre el capítulo en Microsoft Edge: trae voces naturales de México, Colombia, Argentina y más.';
    } else if (!voces.some(function (v) { return esLatam(v) && esNatural(v); })) {
      txtAviso.textContent = 'Para una voz más humana, abre el capítulo en Microsoft Edge y elige «Dalia» o «Jorge» (México).';
    } else {
      txtAviso.textContent = '';
    }
  }

  cargarVoces();
  if (synth.addEventListener) synth.addEventListener('voiceschanged', cargarVoces);
  else synth.onvoiceschanged = cargarVoces;

  // ── Eventos ───────────────────────────────────────────────────────────────
  fab.addEventListener('click', abrir);
  panel.querySelector('.tts-cerrar').addEventListener('click', cerrar);
  btnPlay.addEventListener('click', function () { if (sonando) pausar(); else reproducir(); });
  panel.querySelector('[data-acc="ant"]').addEventListener('click', function () { saltar(-1); });
  panel.querySelector('[data-acc="sig"]').addEventListener('click', function () { saltar(1); });

  selVoz.addEventListener('change', function () {
    voz = voces.filter(function (v) { return v.voiceURI === selVoz.value; })[0] || voz;
    if (voz) {
      guardar('cazador-audio-voz', voz.voiceURI);
      delete fallidas[voz.voiceURI]; // elegida a mano: otra oportunidad
    }
    errores = 0;
    if (txtAviso.dataset.error) { delete txtAviso.dataset.error; cargarVoces(); }
    reiniciarTrozo();
  });
  selVel.addEventListener('change', function () {
    vel = parseFloat(selVel.value) || 1;
    guardar('cazador-audio-vel', String(vel));
    reiniciarTrozo();
  });

  // Que no siga hablando al cambiar de capítulo o cerrar la pestaña.
  window.addEventListener('pagehide', function () { turno++; synth.cancel(); });
})();
