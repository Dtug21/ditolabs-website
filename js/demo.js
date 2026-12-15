/* Demo ficticia de NexEvo. Todo es texto predefinido: no se envía nada a ningún servicio de IA.
   Regla: cada frase de un borrador cita la hora de la nota de la que sale ({hh:mm}).
   Lo que no está en las notas aparece como «Sin información registrada». */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var bar = document.querySelector('.topbar');
  if (bar) window.addEventListener('scroll', function () { bar.classList.toggle('scrolled', window.scrollY > 8); }, { passive: true });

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
  var NR = '[[Sin información registrada en las notas: completar o dejar en blanco tras tu revisión.]]';
  var FORMATS = {
    SOAPIE: [
      'S: sin dolor {08:10}.',
      'O: despierto y orientado. PA 128/76, FC 82, SatO2 96% ambiental {08:10}. Nutrición enteral por SNG a 30 ml/h, bien tolerada; diuresis 400 ml en el turno {12:30}. Piel indemne {15:00}.',
      'A: ' + NR,
      'P: control de glicemia a las 20:00 hrs {17:50}.',
      'I: inicio de nutrición enteral por SNG a 30 ml/h {12:30}. Cambio de posición a decúbito lateral derecho; familiar informado del estado {15:00}.',
      'E: nutrición enteral bien tolerada {12:30}.'
    ],
    'Por sistemas': [
      'Neurológico: despierto y orientado {08:10}.',
      'Hemodinámico: PA 128/76, FC 82 {08:10}.',
      'Respiratorio: SatO2 96% ambiental {08:10}.',
      'Digestivo: nutrición enteral por SNG a 30 ml/h, bien tolerada {12:30}.',
      'Renal: diuresis 400 ml en el turno {12:30}.',
      'Piel: indemne; cambio a decúbito lateral derecho {15:00}.',
      'Dolor: sin dolor {08:10}.',
      'Pendientes: control de glicemia a las 20:00 hrs {17:50}.'
    ],
    Narrativa: [
      'Paciente despierto y orientado, sin dolor, con PA 128/76, FC 82 y SatO2 96% ambiental {08:10}.',
      'Inicia nutrición enteral por SNG a 30 ml/h, bien tolerada; diuresis de 400 ml en el turno {12:30}.',
      'Se realiza cambio de posición a decúbito lateral derecho; piel indemne; familiar informado del estado {15:00}.',
      'Queda pendiente control de glicemia a las 20:00 hrs {17:50}.'
    ]
  };
  var SBAR = [
    'S: Cama 8, UPC. Despierto y orientado, sin dolor {08:10}.',
    'B: nutrición enteral por SNG a 30 ml/h desde las 12:30 {12:30}.',
    'A: PA 128/76, FC 82, SatO2 96% ambiental {08:10}. Diuresis 400 ml {12:30}. Piel indemne {15:00}.',
    'R: control de glicemia a las 20:00 hrs {17:50}.'
  ];

  var state = { step: 0, added: 1, format: 'SOAPIE', notice: '' };

  function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function filter(s) {
    return esc(s).replace(/Sr\. Pérez/g, '<mark>[DATO PROTEGIDO]</mark>').replace(/RUT \d{1,2}\.\d{3}\.\d{3}-[\dkK]/g, '<mark>[DATO PROTEGIDO]</mark>');
  }
  function line(s) {
    return '<p class="draft-line">' + esc(s)
      .replace(/\[\[(.+?)\]\]/g, '<span class="missing">$1</span>')
      .replace(/\{(\d\d:\d\d)\}/g, '<button class="ref" data-ref="$1" aria-label="Ver nota de las $1">$1</button>') + '</p>';
  }
  function head(title) {
    return '<div class="app-head"><small>NEXEVO · DEMO</small><strong>' + title + '</strong></div><div class="app-banner">Ejemplo ficticio: ningún dato es real</div>';
  }
  function notesHtml(n, filtered) {
    return NOTES.slice(0, n).map(function (x) {
      return '<div class="card" data-t="' + x.t + '"><time>' + x.t + '</time><p>' + (filtered ? filter(x.raw) : esc(x.raw)) + '</p></div>';
    }).join('');
  }
  function notice() { var n = state.notice; state.notice = ''; return n ? '<p class="muted">' + n + '</p>' : ''; }

  function render() {
    var s = state.step, h = '';
    if (s === 0) {
      h = head('Cama 8 · UPC') + '<div class="app-body"><p class="muted">Nota ' + state.added + ' de ' + NOTES.length + ' del turno. El dictado es una simulación: no usa tu micrófono.</p>' + notesHtml(state.added, false) +
        (state.added < NOTES.length
          ? '<button class="app-btn" data-act="add">Simular dictado de la nota de las ' + NOTES[state.added].t + '</button>'
          : '<button class="app-btn" data-go="1">Las 4 notas están listas: elegir formato</button>') +
        '</div>';
    } else if (s === 1) {
      h = head('Generar evolución') + '<div class="app-body">' + notice() + '<p class="muted">Formato de la evolución</p><div class="chips">' +
        Object.keys(FORMATS).map(function (f) { return '<button class="chip" data-fmt="' + f + '" aria-pressed="' + (f === state.format) + '">' + f + '</button>'; }).join('') +
        '</div><p class="muted">En la app también puedes usar tu propia plantilla.</p><div class="card"><p>Se usarán las 4 notas ficticias de Cama 8 (08:10, 12:30, 15:00 y 17:50).</p></div><button class="app-btn" data-go="2">Ver lo que se enviaría →</button></div>';
    } else if (s === 2) {
      h = head('Vista previa del envío') + '<div class="app-body">' + notice() + '<p class="muted">Texto exacto que saldría del teléfono. Los identificadores se reemplazaron antes de enviar.</p>' +
        notesHtml(NOTES.length, true) + '<p class="muted">El filtro ayuda, pero puede fallar: revisa siempre antes de enviar.</p><button class="app-btn" data-go="3">Ver el borrador →</button></div>';
    } else if (s === 3) {
      h = head('Borrador · ' + state.format) + '<div class="app-body">' + notice() + '<div class="card"><p class="muted">BORRADOR · requiere tu revisión. Toca una hora para ver su nota.</p><div class="draft" id="draft"></div></div>' +
        '<p class="muted src-title">Notas usadas</p>' + notesHtml(NOTES.length, true) +
        '<button class="app-btn green" data-go="4">Revisado: preparar entrega de turno</button></div>';
    } else {
      h = head('Entrega de turno · SBAR') + '<div class="app-body">' + notice() + '<div class="card"><p class="muted">BORRADOR · se arma con las mismas 4 notas</p><div class="draft">' + SBAR.map(line).join('') + '</div></div>' +
        '<p class="muted src-title">Notas usadas</p>' + notesHtml(NOTES.length, true) + '<button class="app-btn" data-act="restart">Volver a empezar</button></div>';
    }
    app.innerHTML = h;
    app.scrollTop = 0;
    if (s === 3) reveal(document.getElementById('draft'), FORMATS[state.format]);
  }

  var timer;
  function reveal(el, lines) {
    clearInterval(timer);
    if (reduce) { el.innerHTML = lines.map(line).join(''); return; }
    var i = 0; el.innerHTML = '';
    timer = setInterval(function () { el.insertAdjacentHTML('beforeend', line(lines[i])); i++; if (i >= lines.length) clearInterval(timer); }, 220);
  }

  function go(n) {
    if (n > 0 && state.added < NOTES.length) {
      state.added = NOTES.length;
      state.notice = 'Agregamos las 4 notas ficticias del turno para que el ejemplo esté completo.';
    }
    state.step = n;
    tabs.forEach(function (t, i) { t.setAttribute('aria-selected', String(i === n)); t.tabIndex = i === n ? 0 : -1; });
    render();
  }

  app.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.ref) {
      app.querySelectorAll('.card.hl').forEach(function (c) { c.classList.remove('hl'); });
      var c = app.querySelector('.card[data-t="' + b.dataset.ref + '"]');
      if (c) { c.classList.add('hl'); c.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); }
    }
    else if (b.dataset.act === 'add') { state.added++; render(); }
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
