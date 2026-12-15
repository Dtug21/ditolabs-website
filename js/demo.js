/* Demo ficticia de NexEvo: todo es texto predefinido. No envía datos a ningún servidor. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Nav con borde al hacer scroll
  var bar = document.querySelector('.topbar');
  if (bar) window.addEventListener('scroll', function () { bar.classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });

  // Aparición suave
  var els = document.querySelectorAll('.reveal');
  if (reduce || /captura/.test(location.search) || !('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  var app = document.getElementById('app');
  if (!app) return;
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.demo-tabs [role=tab]'));

  var NOTES = [
    { t: '08:10', raw: 'Recibo a Sr. Pérez, RUT 12.345.678-9, despierto y orientado. PA 128/76, FC 82, SatO2 96% ambiental. Sin dolor.' },
    { t: '12:30', raw: 'Inicia nutrición enteral por SNG a 30 ml/h, bien tolerada. Diuresis 400 ml en el turno.' },
    { t: '15:00', raw: 'Cambio de posición a decúbito lateral derecho. Piel indemne. Familiar informado del estado.' },
    { t: '17:50', raw: 'Pendiente para el siguiente turno: control de glicemia a las 20:00 hrs.' }
  ];
  var FORMATS = {
    SOAPIE: 'S — Paciente refiere no tener dolor.\nO — Despierto y orientado. PA 128/76 mmHg, FC 82 lpm, SatO2 96% ambiental. Nutrición enteral por SNG a 30 ml/h, bien tolerada. Diuresis 400 ml. Piel indemne.\nA — Paciente hemodinámicamente estable durante el turno.\nP — Mantener nutrición enteral y cambios de posición.\nI — Se realiza cambio de posición a decúbito lateral derecho. Se informa a familiar.\nE — Tolera intervenciones sin incidentes.\nPendiente: glicemia a las 20:00 hrs.',
    'Por sistemas': 'Neurológico: despierto y orientado.\nHemodinámico: PA 128/76 mmHg, FC 82 lpm.\nRespiratorio: SatO2 96% ambiental.\nDigestivo: nutrición enteral por SNG a 30 ml/h, bien tolerada.\nRenal: diuresis 400 ml en el turno.\nPiel: indemne; cambio a decúbito lateral derecho.\nPendiente: glicemia a las 20:00 hrs.',
    Narrativa: 'Paciente se recibe despierto y orientado, sin dolor, con PA 128/76 mmHg, FC 82 lpm y SatO2 96% ambiental. A las 12:30 hrs inicia nutrición enteral por SNG a 30 ml/h, con buena tolerancia. Diuresis de 400 ml en el turno. A las 15:00 hrs se realiza cambio de posición a decúbito lateral derecho; piel indemne. Se informa a familiar. Queda pendiente control de glicemia a las 20:00 hrs.'
  };
  var SBAR = 'S — Cama 8, paciente estable durante el turno.\nB — Nutrición enteral por SNG desde las 12:30 hrs.\nA — Signos vitales en rango; tolera nutrición; piel indemne.\nR — Control de glicemia a las 20:00 hrs.';

  var state = { step: 0, added: 1, format: 'SOAPIE' };

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function filter(s) {
    return esc(s).replace(/Sr\. Pérez/g, '<mark>[DATO PROTEGIDO]</mark>').replace(/RUT \d{1,2}\.\d{3}\.\d{3}-[\dkK]/g, '<mark>[DATO PROTEGIDO]</mark>');
  }
  function head(title) {
    return '<div class="app-head"><small>NEXEVO · DEMO</small><strong>' + title + '</strong></div><div class="app-banner">Ejemplo ficticio: ningún dato es real</div>';
  }
  function notesHtml(n, filtered) {
    return NOTES.slice(0, n).map(function (x) {
      return '<div class="card"><time>' + x.t + '</time><p>' + (filtered ? filter(x.raw) : esc(x.raw)) + '</p></div>';
    }).join('');
  }

  function render() {
    var s = state.step, h = '';
    if (s === 0) {
      h = head('Cama 8 · UPC') + '<div class="app-body">' + notesHtml(state.added, false) +
        (state.added < NOTES.length
          ? '<button class="app-btn" data-act="add">🎙 Dictar nota de las ' + NOTES[state.added].t + '</button>'
          : '<p class="muted">Turno con 4 notas. Sigue al paso 2 para elegir el formato.</p><button class="app-btn" data-go="1">Elegir formato →</button>') +
        '</div>';
    } else if (s === 1) {
      h = head('Generar evolución') + '<div class="app-body"><p class="muted">Formato de la evolución</p><div class="chips">' +
        Object.keys(FORMATS).map(function (f) { return '<button class="chip" data-fmt="' + f + '" aria-pressed="' + (f === state.format) + '">' + f + '</button>'; }).join('') +
        '</div><p class="muted">También puedes usar tu propia plantilla.</p><div class="card"><p>' + NOTES.length + ' notas de Cama 8 listas para el borrador.</p></div><button class="app-btn" data-go="2">Continuar →</button></div>';
    } else if (s === 2) {
      h = head('Vista previa del envío') + '<div class="app-body"><p class="muted">Este es el texto exacto que saldría del teléfono. Los identificadores se reemplazaron antes de enviar.</p>' +
        notesHtml(NOTES.length, true) + '<p class="muted">El filtro ayuda, pero no es infalible: revisa siempre antes de enviar.</p><button class="app-btn" data-go="3">Generar borrador →</button></div>';
    } else if (s === 3) {
      h = head('Evolución · ' + state.format) + '<div class="app-body"><div class="card"><p class="muted">BORRADOR · requiere tu revisión</p><p class="draft" id="draft"></p></div><button class="app-btn green" data-go="4">Revisado: guardar en resumen de turno</button></div>';
    } else {
      h = head('Entrega de turno') + '<div class="app-body"><div class="card"><p class="muted">SBAR · Cama 8</p><p class="draft">' + esc(SBAR) + '</p></div><p class="muted">Se arma con lo registrado en el turno, listo para revisar y compartir.</p><button class="app-btn" data-act="restart">Volver a empezar</button></div>';
    }
    app.innerHTML = h;
    app.scrollTop = 0;
    if (s === 3) type(document.getElementById('draft'), FORMATS[state.format]);
  }

  var timer;
  function type(el, text) {
    clearInterval(timer);
    if (reduce) { el.textContent = text; return; }
    var i = 0;
    timer = setInterval(function () { i += 4; el.textContent = text.slice(0, i); if (i >= text.length) clearInterval(timer); }, 16);
  }

  function go(n) {
    state.step = n;
    if (n === 1 && state.added < NOTES.length) state.added = NOTES.length;
    tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === n)); t.tabIndex = i === n ? 0 : -1; });
    render();
  }

  app.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.act === 'add') { state.added++; render(); }
    else if (b.dataset.act === 'restart') { state.added = 1; go(0); }
    else if (b.dataset.fmt) { state.format = b.dataset.fmt; render(); }
    else if (b.dataset.go) go(+b.dataset.go);
  });
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { go(i); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, j = k === 'ArrowDown' || k === 'ArrowRight' ? i + 1 : k === 'ArrowUp' || k === 'ArrowLeft' ? i - 1 : null;
      if (j === null) return; e.preventDefault(); j = (j + tabs.length) % tabs.length; go(j); tabs[j].focus();
    });
  });
  go(0);
})();
