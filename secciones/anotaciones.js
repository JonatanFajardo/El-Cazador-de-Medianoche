// ═══════════════════════════════════════════════════════════════════════════
//  ANOTACIONES — herramienta de revisión para el lector
//  Seleccionar texto → marcar un problema → acumular → "Copiar todo" para Claude
//
//  Drop-in: basta con <script src="anotaciones.js"></script> en cualquier lector.
//  No depende de nada. Guarda los comentarios en localStorage por sección.
// ═══════════════════════════════════════════════════════════════════════════

(function () {
  'use strict';

  // ── Catálogo de problemas frecuentes (clic rápido) ───────────────────────
  // Estos son los que se repiten en la revisión. "Otro" permite nota libre.
  var TAGS = [
    { id: 'claridad',   label: 'No se entiende',  hint: 'Confuso / no sé qué quiere decir' },
    { id: 'denada',     label: 'De la nada',      hint: 'Aparece sin contexto / sin preparación' },
    { id: 'sujeto',     label: '¿Quién es?',      hint: 'No sé de quién/qué habla' },
    { id: 'palabra',    label: 'Palabra rara',    hint: 'No sé qué significa esta palabra' },
    { id: 'suena',      label: 'Suena raro',      hint: 'Torpe / mal ritmo / lo leo dos veces' },
    { id: 'repetido',   label: 'Repetido',        hint: 'Ya se dijo antes / se repite' },
    { id: 'simil',      label: 'Símil',           hint: 'Comparación "A como B" (prohibidas)' },
    { id: 'explicado',  label: 'Muy explicado',   hint: 'Me lo dicen en vez de mostrarlo' },
    { id: 'ritmo',      label: 'Sobra / lento',   hint: 'Se puede recortar' },
    { id: 'continuidad',label: 'Continuidad',     hint: 'Contradice algo anterior' },
    { id: 'dialogo',    label: 'Diálogo raro',    hint: 'No suena natural' },
    { id: 'otro',       label: 'Otro',            hint: 'Escribe la nota' }
  ];

  // ── Identidad de la sección (clave de guardado + cabecera del reporte) ────
  function getSeccionJs() {
    var s = document.querySelector('script[src*="-historia.js"]');
    if (s) { return (s.getAttribute('src') || '').split('/').pop(); }
    return (location.pathname.split('/').pop() || 'seccion') + '';
  }
  var JS_FILE  = getSeccionJs();                       // ej: seccion-01-historia.js
  var STORE_KEY = 'anot:' + JS_FILE;
  function tituloCapitulo() {
    var t = document.querySelector('.chapter-cover-titulo');
    var c = document.querySelector('.chapter-cover-cap');
    var titulo = t ? t.textContent.trim() : document.title;
    var cap    = c ? c.textContent.trim() : '';
    return cap ? (titulo + ' (' + cap + ')') : titulo;
  }

  // ── Estado ────────────────────────────────────────────────────────────────
  var comentarios = cargar();           // [{ id, idx, texto, tag, nota, ts }]
  var tagSel = null;                    // tag elegido en el popover actual
  var rangoActual = null;              // Range de la selección viva

  function cargar() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; }
    catch (e) { return []; }
  }
  function guardar() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(comentarios)); } catch (e) {}
  }

  // ── CSS inyectado ──────────────────────────────────────────────────────────
  var css = `
  .anot-pop{position:fixed;z-index:100000;max-width:340px;width:min(92vw,340px);
    background:#141008;border:1px solid rgba(212,175,55,.35);border-radius:10px;
    box-shadow:0 12px 50px rgba(0,0,0,.75);padding:.7rem .75rem;
    font-family:'EB Garamond',Georgia,serif;color:#d8cba4;display:none}
  .anot-pop.show{display:block}
  .anot-pop .chips{display:flex;flex-wrap:wrap;gap:.3rem;margin-bottom:.5rem}
  .anot-chip{font-size:.72rem;padding:.18rem .5rem;border-radius:12px;cursor:pointer;
    background:rgba(212,175,55,.08);color:#c8bd98;border:1px solid rgba(212,175,55,.25);
    transition:all .15s;white-space:nowrap}
  .anot-chip:hover{background:rgba(212,175,55,.2);color:#f0e6c4}
  .anot-chip.sel{background:rgba(120,90,20,.55);color:#fff;border-color:rgba(212,175,55,.7)}
  .anot-pop textarea{width:100%;min-height:46px;resize:vertical;margin-bottom:.5rem;
    background:#0d0b06;border:1px solid rgba(184,168,130,.25);border-radius:6px;
    color:#e3d9b8;font-family:inherit;font-size:.9rem;padding:.4rem .5rem;box-sizing:border-box}
  .anot-pop .row{display:flex;gap:.4rem;justify-content:flex-end}
  .anot-btn{font-family:inherit;font-size:.78rem;padding:.28rem .7rem;border-radius:5px;
    cursor:pointer;border:1px solid rgba(184,168,130,.3);background:rgba(12,9,4,.9);color:#c8bd98}
  .anot-btn.primary{background:rgba(45,70,28,.7);color:#eadfb8;border-color:rgba(212,175,55,.4)}
  .anot-btn.primary:hover{background:rgba(60,95,35,.8);color:#fff}
  .anot-btn:hover{color:#fff}
  .anot-quote{font-size:.78rem;font-style:italic;color:rgba(200,185,150,.6);
    margin-bottom:.45rem;max-height:3.2em;overflow:hidden;border-left:2px solid rgba(212,175,55,.4);padding-left:.5rem}

  /* Botón flotante contador */
  .anot-fab{position:fixed;left:1rem;bottom:1rem;z-index:99998;
    background:rgba(45,70,28,.92);color:#eadfb8;border:1px solid rgba(212,175,55,.45);
    border-radius:22px;padding:.5rem .9rem;font-family:'EB Garamond',Georgia,serif;
    font-size:.82rem;cursor:pointer;box-shadow:0 6px 24px rgba(0,0,0,.6);backdrop-filter:blur(8px)}
  .anot-fab:hover{background:rgba(60,95,35,.95);color:#fff}
  .anot-fab .n{font-weight:700;color:#f0d878}

  /* Panel lista */
  .anot-panel{position:fixed;left:1rem;bottom:4rem;z-index:99999;width:min(94vw,420px);
    max-height:70vh;overflow:auto;background:#141008;border:1px solid rgba(212,175,55,.35);
    border-radius:10px;box-shadow:0 12px 50px rgba(0,0,0,.8);padding:.8rem;display:none;
    font-family:'EB Garamond',Georgia,serif;color:#d8cba4}
  .anot-panel.show{display:block}
  .anot-panel h4{margin:0 0 .6rem;font-family:'Cinzel',Georgia,serif;font-size:.8rem;
    letter-spacing:.12em;text-transform:uppercase;color:#d4af37}
  .anot-item{border-top:1px solid rgba(184,168,130,.15);padding:.55rem 0}
  .anot-item:first-of-type{border-top:none}
  .anot-item .meta{font-size:.68rem;text-transform:uppercase;letter-spacing:.08em;color:#cd853f}
  .anot-item .q{font-style:italic;font-size:.85rem;color:#cfc4a0;margin:.15rem 0}
  .anot-item .nt{font-size:.82rem;color:#b7ad8a}
  .anot-item .del{float:right;cursor:pointer;color:rgba(200,120,100,.7);font-size:.78rem}
  .anot-item .del:hover{color:#e07a5f}
  .anot-actions{display:flex;gap:.5rem;margin-top:.7rem;position:sticky;bottom:0;
    background:#141008;padding-top:.5rem}
  .anot-empty{font-style:italic;color:rgba(200,185,150,.5);font-size:.85rem;padding:.5rem 0}
  .anot-toast{position:fixed;left:50%;bottom:5rem;transform:translateX(-50%);z-index:100001;
    background:rgba(45,70,28,.95);color:#fff;padding:.5rem 1rem;border-radius:20px;
    font-family:'EB Garamond',Georgia,serif;font-size:.85rem;box-shadow:0 6px 24px rgba(0,0,0,.6);
    opacity:0;transition:opacity .25s}
  .anot-toast.show{opacity:1}

  /* Resaltado de fragmentos comentados (API nativa) */
  ::highlight(anotacion){background:rgba(212,175,55,.28);color:inherit;
    text-decoration:underline;text-decoration-color:rgba(212,175,55,.7)}
  /* Fallback: párrafo marcado */
  .anot-marcado{background:linear-gradient(90deg,rgba(212,175,55,.1),transparent 60%);
    border-left:2px solid rgba(212,175,55,.45)}
  `;
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // ── UI base: FAB + panel + popover + toast ─────────────────────────────────
  var fab = el('button', 'anot-fab');
  fab.innerHTML = '📝 Comentarios <span class="n">0</span>';
  document.body.appendChild(fab);

  var panel = el('div', 'anot-panel');
  document.body.appendChild(panel);

  var pop = el('div', 'anot-pop');
  document.body.appendChild(pop);

  var toast = el('div', 'anot-toast');
  document.body.appendChild(toast);

  // ── Popover: selección de texto ────────────────────────────────────────────
  var contentRoot = document.getElementById('story-content') || document.body;

  document.addEventListener('mouseup', function (e) {
    if (pop.contains(e.target) || panel.contains(e.target) || fab.contains(e.target)) return;
    setTimeout(abrirPopoverDesdeSeleccion, 10);
  });

  function abrirPopoverDesdeSeleccion() {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed) { pop.classList.remove('show'); return; }
    var texto = sel.toString().trim();
    if (texto.length < 2) { pop.classList.remove('show'); return; }

    var rango = sel.getRangeAt(0);
    // Solo dentro del contenido de la historia
    if (!contentRoot.contains(rango.commonAncestorContainer)) { pop.classList.remove('show'); return; }

    rangoActual = rango.cloneRange();
    tagSel = null;
    construirPopover(texto);

    var r = rango.getBoundingClientRect();
    pop.classList.add('show');
    var top = r.bottom + 8;
    if (top + pop.offsetHeight > window.innerHeight) top = Math.max(8, r.top - pop.offsetHeight - 8);
    var left = Math.min(Math.max(8, r.left), window.innerWidth - pop.offsetWidth - 8);
    pop.style.top = top + 'px';
    pop.style.left = left + 'px';
  }

  function construirPopover(texto) {
    pop.innerHTML = '';
    var q = el('div', 'anot-quote'); q.textContent = '“' + recorta(texto, 160) + '”';
    pop.appendChild(q);

    var chips = el('div', 'chips');
    TAGS.forEach(function (t) {
      var c = el('span', 'anot-chip'); c.textContent = t.label; c.title = t.hint;
      c.onclick = function () {
        tagSel = t;
        [].forEach.call(chips.children, function (x) { x.classList.remove('sel'); });
        c.classList.add('sel');
        if (t.id === 'otro') ta.focus();
      };
      chips.appendChild(c);
    });
    pop.appendChild(chips);

    var ta = el('textarea');
    ta.placeholder = 'Nota (opcional): qué te chirría o qué esperabas…';
    pop.appendChild(ta);

    var row = el('div', 'row');
    var cancel = el('button', 'anot-btn'); cancel.textContent = 'Cancelar';
    cancel.onclick = function () { pop.classList.remove('show'); window.getSelection().removeAllRanges(); };
    var ok = el('button', 'anot-btn primary'); ok.textContent = 'Guardar';
    ok.onclick = function () {
      if (!tagSel) { tagSel = TAGS[0]; } // por defecto "No se entiende"
      agregar(texto, tagSel, ta.value.trim());
      pop.classList.remove('show');
      window.getSelection().removeAllRanges();
    };
    row.appendChild(cancel); row.appendChild(ok);
    pop.appendChild(row);
  }

  // ── Alta / baja de comentarios ─────────────────────────────────────────────
  function agregar(texto, tag, nota) {
    var idx = idxDeRango(rangoActual);
    comentarios.push({
      id: Date.now() + '-' + Math.floor(Math.random() * 1e4),
      idx: idx, texto: texto, tag: tag.id, tagLabel: tag.label, nota: nota, ts: Date.now()
    });
    guardar(); refrescar(); pintarResaltados();
    mostrarToast('Comentario guardado (' + comentarios.length + ')');
  }
  function eliminar(id) {
    comentarios = comentarios.filter(function (c) { return c.id !== id; });
    guardar(); refrescar(); pintarResaltados();
  }
  function vaciar() {
    if (!comentarios.length) return;
    if (!confirm('¿Borrar los ' + comentarios.length + ' comentarios de este capítulo?')) return;
    comentarios = []; guardar(); refrescar(); pintarResaltados();
  }

  function idxDeRango(rango) {
    if (!rango) return null;
    var n = rango.startContainer;
    n = (n.nodeType === 1) ? n : n.parentElement;
    var p = n && n.closest('[data-idx]');
    return p ? parseInt(p.dataset.idx, 10) : null;
  }

  // ── Panel / contador ───────────────────────────────────────────────────────
  fab.onclick = function () { panel.classList.toggle('show'); if (panel.classList.contains('show')) refrescar(); };

  function refrescar() {
    fab.querySelector('.n').textContent = comentarios.length;
    panel.innerHTML = '';
    var h = el('h4'); h.textContent = 'Comentarios · ' + tituloCapitulo(); panel.appendChild(h);

    if (!comentarios.length) {
      var em = el('div', 'anot-empty');
      em.textContent = 'Selecciona texto en la historia para marcar un problema.';
      panel.appendChild(em);
    } else {
      comentarios.forEach(function (c) {
        var it = el('div', 'anot-item');
        var del = el('span', 'del'); del.textContent = '✕ borrar';
        del.onclick = function () { eliminar(c.id); };
        it.appendChild(del);
        var meta = el('div', 'meta');
        meta.textContent = c.tagLabel + (c.idx != null ? ' · párrafo ' + c.idx : '');
        it.appendChild(meta);
        var q = el('div', 'q'); q.textContent = '“' + recorta(c.texto, 140) + '”'; it.appendChild(q);
        if (c.nota) { var nt = el('div', 'nt'); nt.textContent = '↳ ' + c.nota; it.appendChild(nt); }
        panel.appendChild(it);
      });
    }

    var act = el('div', 'anot-actions');
    var copy = el('button', 'anot-btn primary'); copy.textContent = '📋 Copiar todo';
    copy.onclick = copiarTodo;
    var clr = el('button', 'anot-btn'); clr.textContent = 'Vaciar';
    clr.onclick = vaciar;
    act.appendChild(copy); act.appendChild(clr);
    panel.appendChild(act);
  }

  // ── Exportar reporte para Claude ───────────────────────────────────────────
  function reporteTexto() {
    var L = [];
    L.push('COMENTARIOS DE REVISIÓN — ' + tituloCapitulo());
    L.push('Archivo JS: ' + JS_FILE);
    L.push('Total: ' + comentarios.length);
    L.push('');
    comentarios.forEach(function (c, i) {
      L.push('[' + (i + 1) + '] ' + c.tagLabel.toUpperCase() +
             (c.idx != null ? ' · párrafo ' + c.idx : ''));
      L.push('   «' + c.texto + '»');
      if (c.nota) L.push('   Nota: ' + c.nota);
      L.push('');
    });
    return L.join('\n');
  }

  function copiarTodo() {
    if (!comentarios.length) { mostrarToast('No hay comentarios todavía'); return; }
    var txt = reporteTexto();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(
        function () { mostrarToast('¡Copiado! Pégalo en el chat con Claude'); },
        function () { fallbackCopia(txt); }
      );
    } else { fallbackCopia(txt); }
  }
  function fallbackCopia(txt) {
    var ta = el('textarea'); ta.value = txt;
    ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); mostrarToast('¡Copiado!'); }
    catch (e) { mostrarToast('Copia manual: revisa la consola'); console.log(txt); }
    document.body.removeChild(ta);
  }

  // ── Resaltado persistente de los fragmentos comentados ─────────────────────
  var soportaHL = (typeof Highlight !== 'undefined' && CSS && CSS.highlights);

  function pintarResaltados() {
    document.querySelectorAll('.anot-marcado').forEach(function (p) { p.classList.remove('anot-marcado'); });
    if (soportaHL) CSS.highlights.delete('anotacion');
    if (!comentarios.length) return;

    var hl = soportaHL ? new Highlight() : null;
    comentarios.forEach(function (c) {
      if (c.idx == null) return;
      var p = contentRoot.querySelector('[data-idx="' + c.idx + '"]');
      if (!p) return;
      var rango = buscarRango(p, c.texto);
      if (rango && hl) hl.add(rango);
      else if (!rango || !hl) p.classList.add('anot-marcado');
    });
    if (hl && hl.size) CSS.highlights.set('anotacion', hl);
  }

  // Reconstruye un Range buscando el texto dentro del párrafo (multi-nodo)
  function buscarRango(p, texto) {
    var full = p.textContent;
    var start = full.indexOf(texto);
    if (start < 0) return null;
    var end = start + texto.length;
    var walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT, null);
    var acc = 0, sNode = null, sOff = 0, eNode = null, eOff = 0, node;
    while ((node = walker.nextNode())) {
      var len = node.nodeValue.length;
      if (sNode === null && acc + len > start) { sNode = node; sOff = start - acc; }
      if (acc + len >= end) { eNode = node; eOff = end - acc; break; }
      acc += len;
    }
    if (!sNode || !eNode) return null;
    var r = document.createRange();
    r.setStart(sNode, sOff); r.setEnd(eNode, eOff);
    return r;
  }

  // ── Toast ──────────────────────────────────────────────────────────────────
  var toastTimer = null;
  function mostrarToast(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  // ── Utilidades ──────────────────────────────────────────────────────────────
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function recorta(s, n) { return s.length > n ? s.slice(0, n - 1) + '…' : s; }

  // Cerrar popover al hacer scroll o click fuera
  document.addEventListener('scroll', function () { pop.classList.remove('show'); }, true);
  document.addEventListener('mousedown', function (e) {
    if (!pop.contains(e.target) && pop.classList.contains('show')) {
      // permitir que mouseup procese la selección; no cerrar aquí
    }
  });

  // ── Arranque ────────────────────────────────────────────────────────────────
  refrescar();
  // Esperar al render del lector antes de pintar resaltados
  setTimeout(pintarResaltados, 300);

})();
