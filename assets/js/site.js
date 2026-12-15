/* ==========================================================================
   Clínica Sol Oriente · Comportamiento del sitio
   Inserta encabezado y pie de página, ventanas (agenda, resultados, perfiles)
   y arma las grillas a partir de assets/js/data.js
   ========================================================================== */
(function () {
  'use strict';

  var D = window.CSO;
  var C = D.contacto;
  var L = D.links;
  var PAGE = document.body.getAttribute('data-page') || '';
  var EXT = ' target="_blank" rel="noopener"';

  /* ---------- Íconos (trazo 24x24) ---------- */
  var P = {
    stetho: '<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M5 3h2M13 3h2"/><path d="M10 12v3a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="11" r="2"/>',
    pulse: '<path d="M3 12h4l2-5 4 10 2-5h6"/>',
    hands: '<path d="M11 14h2a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 16"/><path d="m7 20 1.6-1.4c.3-.4.8-.6 1.4-.6h4c1.1 0 2.1-.4 2.8-1.2l4.6-4.4a2 2 0 0 0-2.75-2.91l-4.2 3.9"/><path d="m2 15 6 6"/><path d="M19.5 8.5c.7-.7 1.5-1.6 1.5-2.7A2.73 2.73 0 0 0 16 4a2.78 2.78 0 0 0-5 1.8c0 1.2.8 2 1.5 2.8L16 12Z"/>',
    baby: '<path d="M9 12h.01M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1"/>',
    brain: '<path d="M9.5 4A3 3 0 0 0 6.5 7a3 3 0 0 0-2 5.2A3 3 0 0 0 6.5 17a3 3 0 0 0 3 3 2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 9.5 4z"/><path d="M14.5 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2 3 3 0 0 1-2 4.8 3 3 0 0 1-3 3 2.5 2.5 0 0 1-2.5-2.5"/><path d="M8.5 10.5a2 2 0 0 1 2 1.5M15.5 10.5a2 2 0 0 0-2 1.5"/>',
    female: '<circle cx="12" cy="9" r="5"/><path d="M12 14v7M9 18h6"/>',
    mother: '<circle cx="11" cy="4.5" r="2"/><path d="M9 21v-5l-1-1v-5a3 3 0 0 1 6 0v1.5a4 4 0 0 1 0 7V21"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/><path d="M3.5 12h4l1.5-3 3 6 1.5-3h7"/>',
    love: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>',
    stomach: '<path d="M9 3v4a4 4 0 0 0 4 4h1a5 5 0 0 1 5 5 5 5 0 0 1-5 5H9a4 4 0 0 1-4-4v-1a3 3 0 0 1 3-3h2"/>',
    bone: '<path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z"/>',
    scalpel: '<path d="M3 21 14 10l3 3-6 6a2 2 0 0 1-1.4.6H3z"/><path d="m14 10 5.5-5.5a2.1 2.1 0 0 1 3 3L17 13"/>',
    kidney: '<path d="M9 4C5 4 3 7.5 3 11.5S5 20 9 20c2.5 0 3.5-2 3.5-4s-2-2.5-2-4 2-2 2-4-1-4-3.5-4z"/><path d="M12.5 12H17a3 3 0 0 1 3 3v6"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="12" cy="12" r="4"/>',
    apple: '<path d="M12 7c-1.5-1-5-1.5-6.5 1.5S5 17 8 20c1.3 1.3 2.7 1 4 .5 1.3.5 2.7.8 4-.5 3-3 4-8.5 2.5-11.5S13.5 6 12 7z"/><path d="M12 7c0-2 1-4 3-4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1 1 21 12z"/><path d="M9 10.5h.01M12 10.5h.01M15 10.5h.01"/>',
    move: '<circle cx="14" cy="4" r="2"/><path d="m8 21 3-6 3 2v5"/><path d="M5 11.5 8.5 8l4.5 1 2.5 3 3.5.5"/><path d="m11 15 2-6"/>',
    ear: '<path d="M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"/><path d="M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"/>',
    puzzle: '<path d="M19.44 7.85c-.05.32.06.65.29.88l1.57 1.57c.47.47.7 1.09.7 1.7s-.23 1.24-.7 1.71l-1.61 1.61a.98.98 0 0 1-.84.28c-.47-.07-.8-.48-.97-.93a2.5 2.5 0 1 0-3.21 3.21c.45.17.86.5.93.97a.98.98 0 0 1-.28.84l-1.61 1.61a2.4 2.4 0 0 1-1.7.7 2.4 2.4 0 0 1-1.71-.7l-1.57-1.57a1.03 1.03 0 0 0-.87-.29c-.5.07-.84.5-1.02.97a2.5 2.5 0 1 1-3.24-3.24c.47-.18.9-.53.97-1.02a1.03 1.03 0 0 0-.29-.87L2.7 13.7A2.4 2.4 0 0 1 2 12c0-.62.24-1.23.7-1.7l1.53-1.53c.24-.24.58-.35.92-.3.51.07.87.53 1.07 1.01a2.5 2.5 0 1 0 3.26-3.26c-.48-.2-.94-.56-1.01-1.07-.05-.34.06-.68.3-.92L10.3 2.7A2.4 2.4 0 0 1 12 2c.62 0 1.23.24 1.7.7l1.57 1.57c.23.23.56.34.88.29.49-.07.84-.5 1.02-.97a2.5 2.5 0 1 1 3.24 3.24c-.47.18-.9.53-.97 1.02Z"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/>',
    file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    whatsapp: '<path d="M3.5 20.5 4.8 16.3A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.6c0 3.4 3 6.4 6.4 6.4l1-1.6-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.1L8.1 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.1-.45c.9.34 1.85.58 2.8.7A2 2 0 0 1 22 16.9z"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    chevL: '<path d="m15 18-6-6 6-6"/>',
    chevR: '<path d="m9 18 6-6-6-6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    lab: '<path d="M14.5 2v17.5a2.5 2.5 0 0 1-5 0V2"/><path d="M8.5 2h7M9.5 14h5"/>',
    xray: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 6v12M9 8h6M8.5 11h7M9 14h6"/>',
    mri: '<circle cx="12" cy="11" r="7"/><circle cx="12" cy="11" r="3"/><path d="M3 21h18M7 18v3M17 18v3"/>',
    bandage: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 6v12M18 6v12M10 10h.01M10 14h.01M14 10h.01M14 14h.01"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
    handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
    news: '<path d="M4 4h13a1 1 0 0 1 1 1v14a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2z"/><path d="M18 8h2a1 1 0 0 1 1 1v10a2 2 0 0 1-2 2M8 8h6M8 12h6M8 16h4"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    msg: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    syringe: '<path d="m18 2 4 4M17 7l3-3M19 9 8.7 19.3a2.4 2.4 0 0 1-3.4 0l-.6-.6a2.4 2.4 0 0 1 0-3.4L15 5M9 11l4 4M5 19l-3 3M14 4l6 6"/>'
  };
  function icon(n, cls) {
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (P[n] || '') + '</svg>';
  }

  /* ---------- Utilidades ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function wa(num, text) { return 'https://wa.me/' + num + (text ? '?text=' + encodeURIComponent(text) : ''); }
  function agendaUrl(a) {
    if (typeof a === 'number') return 'https://app.salutem.cl/app/agenda-web/init/soloriente/342/' + a;
    return a || L.agendaConsulta;
  }
  function espById(id) {
    for (var i = 0; i < D.especialidades.length; i++) if (D.especialidades[i].id === id) return D.especialidades[i];
    return { id: id, nombre: '', icono: 'stetho' };
  }
  function proById(id) {
    for (var i = 0; i < D.equipo.length; i++) if (D.equipo[i].id === id) return D.equipo[i];
    return null;
  }
  function countByEsp(id) {
    return D.equipo.filter(function (m) { return m.esp === id; }).length;
  }
  function byName(a, b) { return a.nombre.localeCompare(b.nombre, 'es'); }
  function fecha(f) {
    var d = new Date(f + 'T12:00:00');
    return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  var WA_MAIN = wa(C.whatsapp, 'Hola, quiero hacer una consulta.');

  /* ---------- Navegación ---------- */
  var NAV = [
    { t: 'Especialidades', href: 'especialidades.html', key: 'especialidades' },
    { t: 'Servicios', key: 'servicios', sub: [
      { t: 'Laboratorio', d: 'Toma de muestras para todas las edades', href: 'servicios.html#laboratorio', i: 'lab' },
      { t: 'Imagenología', d: 'Rayos X digital y ecografías', href: 'servicios.html#imagenologia', i: 'xray' },
      { t: 'Resonancia magnética', d: 'Exámenes disponibles y preparación', href: 'resonancia.html', i: 'mri' },
      { t: 'Procedimientos', d: 'Curaciones, heridas y tratamientos', href: 'servicios.html#procedimientos', i: 'bandage' },
      { t: 'Kinesiología', d: 'Rehabilitación y movimiento', href: 'servicios.html#kinesiologia', i: 'move' },
      { t: 'Resultados en línea', d: 'Laboratorio e imagenología', href: '#resultados', i: 'file', open: 'results' }
    ] },
    { t: 'Centros', key: 'centros', also: ['resonancia', 'dolor'], sub: [
      { t: 'Centro de Resonancia Magnética', d: 'Tus exámenes, sin viajar a Santiago', href: 'resonancia.html', i: 'mri' },
      { t: 'Unidad de Tratamiento del Dolor', d: 'Un equipo para tu dolor persistente', href: 'dolor.html', i: 'pulse' }
    ] },
    { t: 'Equipo médico', href: 'equipo.html', key: 'equipo' },
    { t: 'Convenios', href: 'convenios.html', key: 'convenios' },
    { t: 'Nosotros', key: 'nosotros', also: ['noticias', 'educacion'], sub: [
      { t: 'Quiénes somos', d: 'Misión, visión y valores', href: 'nosotros.html', i: 'love' },
      { t: 'Noticias', d: 'Lo nuevo en la clínica', href: 'noticias.html', i: 'news' },
      { t: 'Educación en salud', d: 'Artículos de nuestros profesionales', href: 'educacion.html', i: 'book' },
      { t: 'Contacto y ubicación', d: C.direccion, href: 'nosotros.html#contacto', i: 'pin' }
    ] }
  ];

  function navHTML() {
    return NAV.map(function (n, idx) {
      var cur = (PAGE === n.key || (n.also && n.also.indexOf(PAGE) > -1)) ? ' aria-current="page"' : '';
      if (!n.sub) return '<li class="nav__item"><a class="nav__link" href="' + n.href + '"' + cur + '>' + n.t + '</a></li>';
      var items = n.sub.map(function (s) {
        var attrs = (s.ext ? EXT : '') + (s.open ? ' data-open="' + s.open + '"' : '');
        return '<li><a href="' + s.href + '"' + attrs + '>' + icon(s.i) + '<span>' + s.t + (s.d ? '<small>' + esc(s.d) + '</small>' : '') + '</span></a></li>';
      }).join('');
      return '<li class="nav__item"><button class="nav__link" type="button" aria-expanded="false" aria-controls="dd' + idx + '"' + cur + '>' + n.t + icon('chev', 'chev') + '</button>' +
        '<ul class="dropdown" id="dd' + idx + '">' + items + '</ul></li>';
    }).join('');
  }

  function headerHTML() {
    return '<a class="skip" href="#main">Saltar al contenido</a>' +
      '<div class="preview-note">Vista previa del nuevo sitio. El sitio oficial sigue en clinicasoloriente.cl</div>' +
      '<div class="topbar"><div class="wrap">' +
        '<div class="topbar__info"><span class="topbar__addr">' + icon('pin') + esc(C.direccion) + '</span><span class="topbar__hours">' + icon('clock') + esc(C.horario) + '</span></div>' +
        '<div class="topbar__info"><a class="topbar__res" href="#resultados" data-open="results">' + icon('file') + ' Resultados en línea</a><a href="tel:' + C.mesaCentralTel + '">' + icon('phone') + ' Mesa central ' + C.mesaCentral + '</a><a href="' + WA_MAIN + '"' + EXT + '>' + icon('whatsapp') + ' WhatsApp</a></div>' +
      '</div></div>' +
      '<header class="header"><div class="wrap">' +
        '<a class="brand" href="index.html" aria-label="Clínica Sol Oriente, inicio"><img src="img/brand/logo-blanco.png" alt="Clínica Sol Oriente" width="134" height="42"></a>' +
        '<nav class="nav" id="nav" aria-label="Menú principal">' +
          '<button class="burger nav__close" type="button" data-nav-close aria-label="Cerrar menú">' + icon('close') + '</button>' +
          '<ul>' + navHTML() + '</ul>' +
          '<div class="nav__mobile-cta">' +
            '<button class="btn btn--primary" type="button" data-open="booking">' + icon('calendar') + 'Agenda tu hora</button>' +
            '<button class="btn btn--ghost" type="button" data-open="results">' + icon('file') + 'Resultados</button>' +
            '<a class="btn btn--wa" href="' + WA_MAIN + '"' + EXT + '>' + icon('whatsapp') + 'Escríbenos por WhatsApp</a>' +
          '</div>' +
        '</nav>' +
        '<div class="header__cta">' +
          '<button class="btn btn--primary" type="button" data-open="booking">' + icon('calendar') + 'Agenda tu hora</button>' +
        '</div>' +
        '<button class="burger" type="button" data-nav-open aria-controls="nav" aria-expanded="false" aria-label="Abrir menú">' + icon('menu') + '</button>' +
      '</div></header>' +
      '<div class="scrim" data-scrim></div>';
  }

  function footerHTML() {
    var y = new Date().getFullYear();
    return '<footer class="footer">' +
      '<div class="footer__band"><div class="wrap"><p><strong>¡Tu salud es</strong> nuestra pasión!</p></div></div>' +
      '<div class="wrap">' +
      '<img class="footer__logo" src="img/brand/logo-blanco.png" alt="Clínica Sol Oriente" width="173" height="54" loading="lazy">' +
      '<div class="footer__cols">' +
        '<div><h4>Atención</h4><ul>' +
          '<li><a href="#agenda" data-open="booking">Agenda tu hora</a></li>' +
          '<li><a href="#resultados" data-open="results">Resultados en línea</a></li>' +
          '<li><a href="especialidades.html">Especialidades</a></li>' +
          '<li><a href="equipo.html">Equipo médico</a></li>' +
          '<li><a href="convenios.html">Convenios y previsión</a></li>' +
        '</ul></div>' +
        '<div><h4>Servicios</h4><ul>' +
          '<li><a href="servicios.html#laboratorio">Laboratorio</a></li>' +
          '<li><a href="servicios.html#imagenologia">Imagenología</a></li>' +
          '<li><a href="resonancia.html">Resonancia magnética</a></li>' +
          '<li><a href="dolor.html">Tratamiento del dolor</a></li>' +
          '<li><a href="servicios.html#kinesiologia">Kinesiología</a></li>' +
          '<li><a href="servicios.html#procedimientos">Procedimientos</a></li>' +
        '</ul></div>' +
        '<div><h4>Clínica</h4><ul>' +
          '<li><a href="nosotros.html">Quiénes somos</a></li>' +
          '<li><a href="noticias.html">Noticias</a></li>' +
          '<li><a href="educacion.html">Educación en salud</a></li>' +
          '<li><a href="#derivadores" data-open="derivadores">Médicos derivadores</a></li>' +
          '<li><a href="sugerencias.html">Sugerencias y reclamos</a></li>' +
          '<li><a href="' + L.privacidad + '"' + EXT + '>Política de privacidad</a></li>' +
        '</ul></div>' +
        '<div><h4>Contacto</h4><ul>' +
          '<li><a href="' + C.comoLlegar + '"' + EXT + '>' + esc(C.direccion) + '</a></li>' +
          '<li><a href="tel:' + C.mesaCentralTel + '">Mesa central ' + C.mesaCentral + '</a></li>' +
          '<li><a href="' + WA_MAIN + '"' + EXT + '>WhatsApp ' + C.celular + '</a></li>' +
          '<li><a href="mailto:' + C.correo + '">' + C.correo + '</a></li>' +
          '<li>' + esc(C.horario) + '</li>' +
        '</ul></div>' +
      '</div>' +
      '<div class="footer__social">' +
        '<a href="' + C.instagram + '"' + EXT + ' aria-label="Instagram">' + icon('instagram') + '</a>' +
        '<a href="' + WA_MAIN + '"' + EXT + ' aria-label="WhatsApp">' + icon('whatsapp') + '</a>' +
        '<a href="mailto:' + C.correo + '" aria-label="Correo">' + icon('mail') + '</a>' +
      '</div>' +
      '<div class="footer__bottom"><p>Atendemos pacientes Fonasa, Isapre y particulares.</p><p>© ' + y + ' Clínica Sol Oriente · ' + esc(C.direccion) + '</p></div>' +
    '</div></footer>' +
    '<div class="fab" aria-label="Accesos rápidos">' +
      '<button type="button" data-open="booking">' + icon('calendar') + 'Agenda tu hora</button>' +
      '<button type="button" data-open="results">' + icon('file') + 'Resultados</button>' +
      '<a href="' + WA_MAIN + '"' + EXT + '>' + icon('whatsapp') + 'WhatsApp</a>' +
    '</div>' +
    '<nav class="mbar" aria-label="Accesos rápidos">' +
      '<button type="button" class="is-main" data-open="booking">' + icon('calendar') + 'Agendar</button>' +
      '<button type="button" data-open="results">' + icon('file') + 'Resultados</button>' +
      '<a href="' + WA_MAIN + '"' + EXT + '>' + icon('whatsapp') + 'WhatsApp</a>' +
      '<a href="tel:' + C.mesaCentralTel + '">' + icon('phone') + 'Llamar</a>' +
    '</nav>' +
    modalsHTML();
  }

  /* ---------- Widget de reserva ---------- */
  var bwCount = 0;
  function bookingHTML(title, variant) {
    var px = 'bw' + (++bwCount);
    var specOpts = D.especialidades.slice().sort(byName).map(function (e) {
      return '<option value="' + e.id + '">' + esc(e.nombre) + '</option>';
    }).join('');
    var tabs = [['consulta', 'stetho', 'Consulta'], ['imagen', 'xray', 'Imagenología'], ['rm', 'mri', 'Resonancia'], ['lab', 'lab', 'Laboratorio']];
    return '<div class="booking' + (variant ? ' booking--' + variant : '') + '" data-bw>' +
      '<div class="booking__head"><h2' + (title ? ' id="' + title + '"' : '') + '>Agenda tu hora</h2>' +
      '<p>Elige qué necesitas y reserva en línea.</p></div>' +
      '<div class="tabs" role="tablist" aria-label="Tipo de atención">' + tabs.map(function (t, i) {
        return '<button class="tab" type="button" role="tab" id="' + px + '-t-' + t[0] + '" aria-controls="' + px + '-' + t[0] + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : '') + '>' + icon(t[1]) + t[2] + '</button>';
      }).join('') + '</div>' +

      '<div class="panel" role="tabpanel" id="' + px + '-consulta" aria-labelledby="' + px + '-t-consulta">' +
        '<div class="seg" role="group" aria-label="Buscar por"><button type="button" data-by="esp" aria-pressed="true">Por especialidad</button><button type="button" data-by="pro" aria-pressed="false">Por profesional</button></div>' +
        '<div class="field" data-f-esp><label for="' + px + '-esp">Especialidad</label><select class="input" id="' + px + '-esp" data-esp><option value="">Elige una especialidad</option>' + specOpts + '</select></div>' +
        '<div class="field"><label for="' + px + '-pro">Profesional</label><select class="input" id="' + px + '-pro" data-pro></select></div>' +
        '<a class="btn btn--primary btn--block" data-go href="' + L.agendaConsulta + '"' + EXT + '>' + icon('calendar') + 'Ver horas disponibles</a>' +
        '<p class="booking__note">' + icon('info') + '<span>Atendemos Fonasa, Isapre y particular. ¿Tienes dudas? <a href="' + WA_MAIN + '"' + EXT + '>Escríbenos por WhatsApp</a>.</span></p>' +
      '</div>' +

      '<div class="panel" role="tabpanel" id="' + px + '-imagen" aria-labelledby="' + px + '-t-imagen" hidden>' +
        '<div class="field"><label for="' + px + '-img">Tipo de examen</label><select class="input" id="' + px + '-img" data-img>' +
          '<option value="' + L.agendaRayos + '">Radiografía (Rayos X digital)</option>' +
          '<option value="' + L.agendaImagenologia + '">Ecografía</option>' +
          '<option value="' + L.agendaImagenologia + '">Resonancia magnética</option>' +
        '</select></div>' +
        '<a class="btn btn--primary btn--block" data-img-go href="' + L.agendaRayos + '"' + EXT + '>' + icon('calendar') + 'Agendar examen</a>' +
        '<p class="booking__note">' + icon('info') + '<span>Trae tu orden médica. Tus informes e imágenes quedan disponibles en línea.</span></p>' +
      '</div>' +

      '<div class="panel" role="tabpanel" id="' + px + '-rm" aria-labelledby="' + px + '-t-rm" hidden>' +
        '<ul class="panel__list">' +
          '<li>' + icon('check') + 'Informada por radiólogos especialistas</li>' +
          '<li>' + icon('check') + 'Musculoesquelética, columna, neurológica, abdomen y más</li>' +
          '<li>' + icon('check') + 'Te orientamos sobre tu preparación</li>' +
        '</ul>' +
        '<a class="btn btn--primary btn--block" href="' + L.agendaImagenologia + '"' + EXT + '>' + icon('calendar') + 'Agendar en línea</a>' +
        '<a class="btn btn--ghost btn--block" href="' + wa(C.whatsappResonancia, 'Hola, quiero agendar una resonancia magnética.') + '"' + EXT + '>' + icon('whatsapp') + 'Consultar por WhatsApp</a>' +
        '<p class="booking__note">' + icon('info') + '<span><a href="resonancia.html#examenes">Ver exámenes disponibles y preparación</a></span></p>' +
      '</div>' +

      '<div class="panel" role="tabpanel" id="' + px + '-lab" aria-labelledby="' + px + '-t-lab" hidden>' +
        '<ul class="panel__list">' +
          '<li>' + icon('check') + 'Toma de muestras desde recién nacidos hasta personas mayores</li>' +
          '<li>' + icon('check') + 'Te orientamos sobre la preparación de tus exámenes</li>' +
          '<li>' + icon('check') + 'Resultados en línea</li>' +
        '</ul>' +
        '<a class="btn btn--primary btn--block" href="' + wa(C.whatsapp, 'Hola, quiero información para tomarme exámenes de laboratorio.') + '"' + EXT + '>' + icon('whatsapp') + 'Consultar horario y preparación</a>' +
        '<button class="btn btn--ghost btn--block" type="button" data-open="results">' + icon('file') + 'Ver mis resultados</button>' +
        '<p class="booking__note">' + icon('info') + '<span><a href="servicios.html#laboratorio">Conoce nuestro laboratorio</a></span></p>' +
      '</div>' +
    '</div>';
  }

  function initBooking(root) {
    var tabs = $$('[role="tab"]', root);
    var panels = $$('[role="tabpanel"]', root);
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        t.setAttribute('aria-selected', String(i === j));
        t.tabIndex = i === j ? 0 : -1;
        panels[j].hidden = i !== j;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') select((i + 1) % tabs.length, true);
        if (e.key === 'ArrowLeft') select((i - 1 + tabs.length) % tabs.length, true);
      });
    });

    var esp = $('[data-esp]', root), pro = $('[data-pro]', root), go = $('[data-go]', root);
    var fEsp = $('[data-f-esp]', root);
    var mode = 'esp';
    function fillPros() {
      var list = D.equipo.slice().sort(byName);
      var first;
      if (mode === 'esp') {
        list = esp.value ? list.filter(function (m) { return m.esp === esp.value; }) : [];
        first = esp.value ? 'Cualquier profesional' : 'Primero elige una especialidad';
      } else {
        first = 'Elige un profesional';
      }
      pro.innerHTML = '<option value="">' + first + '</option>' + list.map(function (m) {
        return '<option value="' + m.id + '">' + esc(m.nombre) + ' · ' + esc(m.cargo || espById(m.esp).nombre) + '</option>';
      }).join('');
      pro.disabled = mode === 'esp' && !esp.value;
      update();
    }
    function update() {
      var m = proById(pro.value);
      go.href = m ? agendaUrl(m.agenda) : L.agendaConsulta;
    }
    $$('[data-by]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        mode = b.getAttribute('data-by');
        $$('[data-by]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        fEsp.hidden = mode !== 'esp';
        fillPros();
      });
    });
    esp.addEventListener('change', fillPros);
    pro.addEventListener('change', update);
    fillPros();

    var img = $('[data-img]', root), imgGo = $('[data-img-go]', root);
    img.addEventListener('change', function () { imgGo.href = img.value; });
  }

  /* ---------- Ventanas ---------- */
  function modalsHTML() {
    return '' +
      '<div class="modal" id="m-results" role="dialog" aria-modal="true" aria-labelledby="m-results-t" hidden><div class="modal__scrim" data-close></div><div class="modal__box">' +
        '<button class="modal__close" type="button" data-close aria-label="Cerrar">' + icon('close') + '</button>' +
        '<div data-step="1">' +
          '<span class="kicker">Portal de pacientes</span><h2 id="m-results-t">Revisa tus resultados en línea</h2>' +
          '<p class="muted small">Elige el tipo de examen que te realizaste.</p>' +
          '<a class="opt" href="' + L.resultadosLaboratorio + '"' + EXT + '><span class="ico-badge">' + icon('lab') + '</span><span><strong>Laboratorio</strong><span>Exámenes de sangre, orina y otros</span></span>' + icon('ext') + '</a>' +
          '<button class="opt" type="button" data-goto="2"><span class="ico-badge">' + icon('xray') + '</span><span><strong>Imagenología</strong><span>Radiografías, ecografías y resonancias</span></span>' + icon('chevR') + '</button>' +
        '</div>' +
        '<div data-step="2" hidden>' +
          '<button class="back" type="button" data-goto="1">' + icon('chevL') + 'Volver</button>' +
          '<span class="kicker">Imagenología</span><h2>¿Cómo quieres ver tus resultados?</h2>' +
          '<a class="opt" href="' + L.resultadosImagenesPublico + '"' + EXT + '><span class="ico-badge">' + icon('file') + '</span><span><strong>Ver mis resultados<span class="badge">Recomendado</span></strong><span>Con tu RUT y N° de orden, sin necesidad de cuenta</span></span>' + icon('ext') + '</a>' +
          '<a class="opt" href="' + L.resultadosImagenesCuenta + '"' + EXT + '><span class="ico-badge">' + icon('user') + '</span><span><strong>Acceder con mi cuenta</strong><span>Inicia sesión con tu usuario y contraseña</span></span>' + icon('ext') + '</a>' +
        '</div>' +
        '<p class="booking__note">' + icon('info') + '<span>¿No encuentras tu resultado? <a href="' + wa(C.whatsapp, 'Hola, necesito ayuda para ver mis resultados.') + '"' + EXT + '>Escríbenos por WhatsApp</a>.</span></p>' +
      '</div></div>' +

      '<div class="modal" id="m-booking" role="dialog" aria-modal="true" aria-labelledby="m-booking-t" hidden><div class="modal__scrim" data-close></div><div class="modal__box">' +
        '<button class="modal__close" type="button" data-close aria-label="Cerrar">' + icon('close') + '</button>' +
        bookingHTML('m-booking-t') +
      '</div></div>' +

      '<div class="modal" id="m-derivadores" role="dialog" aria-modal="true" aria-labelledby="m-der-t" hidden><div class="modal__scrim" data-close></div><div class="modal__box">' +
        '<button class="modal__close" type="button" data-close aria-label="Cerrar">' + icon('close') + '</button>' +
        '<span class="ico-badge">' + icon('lock') + '</span>' +
        '<h2 id="m-der-t" style="margin-top:1rem">Médicos derivadores</h2>' +
        '<p class="muted">Espacio exclusivo para profesionales que derivan pacientes a Clínica Sol Oriente. El ingreso es con una clave personal que entrega la clínica.</p>' +
        '<div class="btn-row"><a class="btn btn--primary" href="mailto:' + C.correo + '?subject=' + encodeURIComponent('Solicitud de acceso para médicos derivadores') + '">' + icon('mail') + 'Solicitar mi clave</a>' +
        '<a class="btn btn--ghost" href="' + wa(C.whatsapp, 'Hola, soy médico derivador y quiero solicitar acceso.') + '"' + EXT + '>' + icon('whatsapp') + 'WhatsApp</a></div>' +
      '</div></div>' +

      '<div class="modal" id="m-profile" role="dialog" aria-modal="true" aria-labelledby="m-profile-t" hidden><div class="modal__scrim" data-close></div><div class="modal__box modal__box--wide">' +
        '<button class="modal__close" type="button" data-close aria-label="Cerrar">' + icon('close') + '</button>' +
        '<div data-profile-body></div>' +
      '</div></div>';
  }

  var lastFocus = null;
  function openModal(name) {
    var m = document.getElementById('m-' + name);
    if (!m) return;
    closeNav();
    $$('.modal').forEach(function (x) { x.hidden = true; });
    lastFocus = document.activeElement;
    m.hidden = false;
    document.body.style.overflow = 'hidden';
    var steps = $$('[data-step]', m);
    steps.forEach(function (s, i) { s.hidden = i !== 0; });
    var f = $('.modal__box a, .modal__box button:not(.modal__close), .modal__box select', m);
    if (f) f.focus({ preventScroll: true });
  }
  function closeModal() {
    $$('.modal').forEach(function (x) { x.hidden = true; });
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function openProfile(id) {
    var m = proById(id);
    if (!m) return;
    var e = espById(m.esp), p = m.perfil || {};
    var rows = [['Formación', p.formacion], ['Experiencia', p.experiencia], ['Enfoque', p.enfoque], ['Atiende a', p.atiende]].filter(function (r) { return r[1]; });
    $('[data-profile-body]').innerHTML = '<div class="profile">' +
      '<img src="img/equipo/' + m.id + '.webp" alt="' + esc(m.nombre) + '" width="560" height="700">' +
      '<div><span class="kicker">' + esc(e.nombre) + '</span>' +
      '<h2 id="m-profile-t" style="margin-bottom:.1rem">' + esc(m.nombre) + '</h2>' +
      '<p class="doc__spec" style="font-size:var(--fs-s)">' + esc(m.cargo || e.nombre) + '</p>' +
      (rows.length ? '<dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>'
        : '<p class="muted small" style="margin-top:1rem">Agenda en línea o escríbenos por WhatsApp si tienes dudas sobre su atención.</p>') +
      '<div class="btn-row"><a class="btn btn--primary" href="' + agendaUrl(m.agenda) + '"' + EXT + '>' + icon('calendar') + 'Agendar hora</a>' +
      '<a class="btn btn--ghost" href="equipo.html?esp=' + m.esp + '">Ver ' + esc(e.nombre.toLowerCase()) + '</a></div>' +
      '</div></div>';
    openModal('profile');
  }

  /* ---------- Menú ---------- */
  function closeNav() {
    var nav = $('#nav'), scrim = $('[data-scrim]'), burger = $('[data-nav-open]');
    if (!nav) return;
    nav.classList.remove('is-open');
    scrim.classList.remove('is-on');
    if (burger) burger.setAttribute('aria-expanded', 'false');
  }
  function initNav() {
    var nav = $('#nav'), scrim = $('[data-scrim]'), burger = $('[data-nav-open]');
    burger.addEventListener('click', function () {
      nav.classList.add('is-open');
      scrim.classList.add('is-on');
      burger.setAttribute('aria-expanded', 'true');
      $('[data-nav-close]').focus();
    });
    $('[data-nav-close]').addEventListener('click', closeNav);
    scrim.addEventListener('click', closeNav);
    $$('.nav__item > button', nav).forEach(function (b) {
      b.addEventListener('click', function () {
        var li = b.parentNode, open = !li.classList.contains('open');
        $$('.nav__item.open', nav).forEach(function (x) {
          x.classList.remove('open');
          x.firstChild.setAttribute('aria-expanded', 'false');
        });
        li.classList.toggle('open', open);
        b.setAttribute('aria-expanded', String(open));
      });
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav__item')) {
        $$('.nav__item.open', nav).forEach(function (x) {
          x.classList.remove('open');
          x.firstChild.setAttribute('aria-expanded', 'false');
        });
      }
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { if (!a.hasAttribute('data-open')) closeNav(); }); });
  }

  /* ---------- Tarjetas ---------- */
  function docCard(m) {
    var e = espById(m.esp);
    return '<article class="doc reveal">' +
      '<button class="doc__photo" type="button" data-profile="' + m.id + '" aria-label="Ver perfil de ' + esc(m.nombre) + '"><img src="img/equipo/' + m.id + '.webp" alt="' + esc(m.nombre) + '" loading="lazy" width="560" height="700"></button>' +
      '<div class="doc__body"><h3 class="doc__name">' + esc(m.nombre) + '</h3><p class="doc__spec">' + esc(m.cargo || e.nombre) + '</p>' +
      '<div class="doc__actions"><a class="btn btn--primary" href="' + agendaUrl(m.agenda) + '"' + EXT + '>Agendar</a>' +
      '<button class="doc__more" type="button" data-profile="' + m.id + '">Perfil</button></div></div></article>';
  }
  function specCard(e) {
    var n = countByEsp(e.id);
    return '<a class="spec reveal" href="equipo.html?esp=' + e.id + '"><span class="ico-badge">' + icon(e.icono) + '</span><span>' +
      '<h3>' + esc(e.nombre) + '</h3><p>' + esc(e.texto) + '</p>' +
      (n ? '<span class="spec__count">' + n + (n === 1 ? ' profesional' : ' profesionales') + '</span>' : '') + '</span></a>';
  }
  function postCard(n, cls) {
    return '<a class="post reveal ' + (cls || '') + '" href="noticias.html?id=' + n.id + '">' +
      '<div class="post__img"><img src="' + n.imagen + '" alt="" loading="lazy"></div>' +
      '<div class="post__body"><div class="post__meta"><span class="post__cat">' + esc(n.categoria) + '</span><span>' + fecha(n.fecha) + '</span></div>' +
      '<h3>' + esc(n.titulo) + '</h3><p>' + esc(n.bajada) + '</p><span class="link-arrow">Leer noticia' + icon('arrow') + '</span></div></a>';
  }
  /* ---------- Educación en salud (assets/js/articulos.js) ---------- */
  var ART = (window.ARTICULOS || []).slice().sort(function (a, b) { return b.fecha.localeCompare(a.fecha); });
  function artById(id) { for (var i = 0; i < ART.length; i++) if (ART[i].id === id) return ART[i]; return null; }
  function iniciales(n) { return n.replace(/^(Dra?\.|Klgo\.|Klga\.)\s*/i, '').split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('').toUpperCase(); }
  function eduPh(a) {
    if (a.imagen) return '<div class="edu-ph"><img class="edu-ph__photo" src="' + esc(a.imagen) + '" alt="" loading="lazy"></div>';
    var e = a.especialista;
    return '<div class="edu-ph">' + (e.foto ? '<img class="edu-ph__face" src="' + esc(e.foto) + '" alt="" loading="lazy">' : '<span class="edu-ph__ini">' + iniciales(e.nombre) + '</span>') + '</div>';
  }
  function eduAuthor(e) {
    return '<span class="edu__author">' + (e.foto ? '<img src="' + esc(e.foto) + '" alt="" loading="lazy">' : '') + '<span><strong>' + esc(e.nombre) + '</strong>' + esc(e.cargo) + '</span></span>';
  }
  function eduCard(a, cls) {
    return '<a class="' + (cls || 'edu-card') + ' reveal" href="articulo.html?id=' + encodeURIComponent(a.id) + '">' + eduPh(a) +
      '<div class="edu-card__body"><span class="kicker">' + esc(a.categoria) + '</span><h3>' + esc(a.titulo) + '</h3>' +
      '<p>' + esc(a.bajada) + '</p>' + eduAuthor(a.especialista) + '</div></a>';
  }
  function agendaBox() {
    return '<div class="side-box side-box--azul"><h2><strong>¿Tienes dudas</strong> sobre tu salud?</h2>' +
      '<p>Conversa con nuestros especialistas, aquí en Melipilla. Te escuchamos y te explicamos con calma.</p>' +
      '<button class="btn btn--light btn--block" type="button" data-open="booking">' + icon('calendar') + 'Agenda tu hora</button>' +
      '<small>Atendemos Fonasa, Isapre y particular</small></div>';
  }
  function initEdu(el) {
    var cats = ['Todos'];
    ART.forEach(function (a) { if (cats.indexOf(a.categoria) < 0) cats.push(a.categoria); });
    el.innerHTML = '<div class="edu-layout"><div>' +
      '<div class="chips" role="group" aria-label="Filtrar por tema">' + cats.map(function (c, i) {
        return '<button class="chip" type="button" data-cat="' + esc(c) + '" aria-pressed="' + (i === 0) + '">' + esc(c) + '</button>';
      }).join('') + '</div><div data-edu-list></div></div>' +
      '<aside><div class="sticky">' + agendaBox() + '</div></aside></div>';
    var list = $('[data-edu-list]', el);
    function draw(cat) {
      var items = cat === 'Todos' ? ART : ART.filter(function (a) { return a.categoria === cat; });
      if (!items.length) { list.innerHTML = '<p class="empty">Pronto publicaremos artículos sobre este tema.</p>'; return; }
      list.innerHTML = eduCard(items[0], 'edu-main') +
        (items.length > 1 ? '<div class="grid grid--2">' + items.slice(1).map(function (a) { return eduCard(a); }).join('') + '</div>' : '');
      observe();
    }
    $$('.chip', el).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('.chip', el).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        draw(b.getAttribute('data-cat'));
      });
    });
    draw('Todos');
  }
  function initArticle(el) {
    var id = new URLSearchParams(location.search).get('id');
    var a = artById(id) || ART[0];
    var hero = $('[data-art-hero]');
    if (!a) { el.innerHTML = '<p class="empty">Artículo no encontrado. <a href="educacion.html">Ver todos los artículos</a></p>'; return; }
    var e = a.especialista, pro = e.id ? proById(e.id) : null;
    document.title = a.titulo + ' | Clínica Sol Oriente';
    if (hero) hero.innerHTML = '<div class="crumbs"><a href="index.html">Inicio</a><span>/</span><a href="educacion.html">Educación en salud</a></div>' +
      '<span class="kicker">' + esc(a.categoria) + '</span><h1><strong>' + esc(a.titulo) + '</strong></h1>' +
      '<p class="lead">' + esc(a.bajada) + '</p>' +
      '<div class="art__meta"><span>' + fecha(a.fecha) + '</span><span>' + a.lectura + ' min de lectura</span>' +
      '<button class="art__share" type="button" data-share aria-label="Compartir artículo">' + icon('share') + '</button></div>';
    function item(i) { return typeof i === 'string' ? esc(i) : '<strong>' + esc(i.b) + '</strong> ' + esc(i.t); }
    var body = a.cuerpo.map(function (b) {
      if (b.h) return '<h2>' + esc(b.h) + '</h2>';
      if (b.lista) return '<ul>' + b.lista.map(function (i) { return '<li>' + item(i) + '</li>'; }).join('') + '</ul>';
      if (b.numerada) return '<ol>' + b.numerada.map(function (i) { return '<li>' + item(i) + '</li>'; }).join('') + '</ol>';
      if (b.destacado) return '<p class="destacado">' + esc(b.destacado) + '</p>';
      if (b.cita) return '<blockquote><p>' + esc(b.cita) + '</p><footer>' + esc(e.nombre) + ', ' + esc(e.cargo.toLowerCase()) + '</footer></blockquote>';
      return '<p>' + esc(b.p) + '</p>';
    }).join('');
    var agenda = pro ? agendaUrl(pro.agenda) : null;
    var rel = ART.filter(function (x) { return x.id !== a.id; }).slice(0, 3);
    el.innerHTML = '<div class="edu-layout"><article class="art">' +
      '<p class="art__valid">Artículo validado por <strong>' + esc(e.nombre) + '</strong>, ' + esc(e.cargo.toLowerCase()) + ' de Clínica Sol Oriente.</p>' +
      '<div class="art__body">' + body + '</div>' +
      '<p class="art__note">Esta información es educativa y no reemplaza la evaluación de un profesional de salud. Si tienes síntomas o molestias, consulta con tu médico.</p>' +
      '</article><aside><div class="sticky">' +
      '<div class="side-box side-box--lav especialista"><p class="side-label">Artículo realizado en colaboración con</p>' +
      (e.foto ? '<img class="especialista__face" src="' + esc(e.foto) + '" alt="' + esc(e.nombre) + '">' : '') +
      '<h3>' + esc(e.nombre) + '</h3><p>' + esc(e.cargo) + '</p>' +
      (agenda ? '<a class="btn btn--primary" href="' + agenda + '"' + EXT + '>' + icon('calendar') + 'Agenda con ' + esc(e.nombre.split(' ')[0]) + '</a>' : '') +
      (pro ? '<button class="btn btn--ghost" type="button" data-profile="' + pro.id + '">Ver perfil</button>' : '') +
      '</div>' + agendaBox() + '</div></aside></div>' +
      (rel.length ? '<div style="margin-top:4rem"><h2 class="title"><strong>Te puede</strong> interesar</h2><div class="grid grid--3">' + rel.map(function (x) { return eduCard(x); }).join('') + '</div></div>' : '');
    var sh = $('[data-share]');
    if (sh) sh.addEventListener('click', function () {
      if (navigator.share) navigator.share({ title: a.titulo, url: location.href }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(location.href).then(function () { sh.setAttribute('aria-label', 'Enlace copiado'); sh.title = 'Enlace copiado'; });
    });
  }

  /* ---------- Secciones dinámicas ---------- */
  function renderAll() {
    $$('[data-booking]').forEach(function (el) { el.innerHTML = bookingHTML(null, el.getAttribute('data-variant')); initBooking(el); });

    $$('[data-specs]').forEach(function (el) {
      var ids = (el.getAttribute('data-specs') || '').split(',').filter(Boolean);
      var list = ids.length ? ids.map(espById) : D.especialidades;
      el.innerHTML = list.map(specCard).join('');
    });

    $$('[data-specs-grouped]').forEach(function (el) {
      var groups = [];
      D.especialidades.forEach(function (e) { if (groups.indexOf(e.grupo) < 0) groups.push(e.grupo); });
      el.innerHTML = groups.map(function (g) {
        return '<div class="spec-group"><h3>' + esc(g) + '</h3><div class="spec-grid">' +
          D.especialidades.filter(function (e) { return e.grupo === g; }).map(specCard).join('') + '</div></div>';
      }).join('');
    });

    $$('[data-rail]').forEach(function (el) {
      el.innerHTML = D.equipo.filter(function (m) { return m.destacado; }).map(docCard).join('');
    });

    $$('[data-news-home]').forEach(function (el) {
      var n = D.noticias;
      el.innerHTML = postCard(n[0], 'post--main') + '<div class="news__side">' + n.slice(1, 3).map(function (x) { return postCard(x, 'post--row'); }).join('') + '</div>';
    });

    $$('[data-edu]').forEach(function (el) { el.innerHTML = ART.slice(0, 3).map(function (a) { return eduCard(a); }).join(''); });

    var edu = $('[data-edu-page]');
    if (edu) initEdu(edu);

    var art = $('[data-article]');
    if (art) initArticle(art);

    var team = $('[data-team]');
    if (team) initTeam(team);

    var news = $('[data-news]');
    if (news) initNews(news);

    var rm = $('[data-rm-form]');
    if (rm) initRmForm(rm);
  }

  function initTeam(el) {
    var sel = $('[data-team-esp]'), q = $('[data-team-q]'), count = $('[data-team-count]');
    sel.innerHTML = '<option value="">Todas las especialidades</option>' + D.especialidades.slice().sort(byName).map(function (e) {
      return '<option value="' + e.id + '">' + esc(e.nombre) + ' (' + countByEsp(e.id) + ')</option>';
    }).join('');
    var params = new URLSearchParams(location.search);
    if (params.get('esp')) sel.value = params.get('esp');
    function norm(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
    function draw() {
      var term = norm(q.value.trim());
      var list = D.equipo.filter(function (m) {
        if (sel.value && m.esp !== sel.value) return false;
        if (!term) return true;
        return norm(m.nombre + ' ' + (m.cargo || '') + ' ' + espById(m.esp).nombre).indexOf(term) > -1;
      }).sort(function (a, b) {
        if (a.destacado !== b.destacado) return a.destacado ? -1 : 1;
        return 0;
      });
      el.innerHTML = list.length ? list.map(docCard).join('') :
        '<div class="empty" style="grid-column:1/-1">No encontramos profesionales con esa búsqueda. <a href="' + WA_MAIN + '"' + EXT + '>Escríbenos por WhatsApp</a> y te ayudamos.</div>';
      count.textContent = list.length + (list.length === 1 ? ' profesional' : ' profesionales');
      var url = new URL(location.href);
      if (sel.value) url.searchParams.set('esp', sel.value); else url.searchParams.delete('esp');
      history.replaceState(null, '', url);
      observe();
    }
    sel.addEventListener('change', draw);
    q.addEventListener('input', draw);
    draw();
  }

  function initNews(el) {
    var id = new URLSearchParams(location.search).get('id');
    var n = null;
    D.noticias.forEach(function (x) { if (x.id === id) n = x; });
    var hero = $('[data-news-hero]');
    if (!n) {
      el.innerHTML = '<div class="news">' + postCard(D.noticias[0], 'post--main') + '<div class="news__side">' + D.noticias.slice(1, 3).map(function (x) { return postCard(x, 'post--row'); }).join('') + '</div></div>' +
        (D.noticias.length > 3 ? '<div class="grid grid--3" style="margin-top:1.25rem">' + D.noticias.slice(3).map(function (x) { return postCard(x); }).join('') + '</div>' : '');
      return;
    }
    document.title = n.titulo + ' | Clínica Sol Oriente';
    hero.innerHTML = '<div class="crumbs"><a href="index.html">Inicio</a><span>/</span><a href="noticias.html">Noticias</a></div>' +
      '<span class="kicker">' + esc(n.categoria) + ' · ' + fecha(n.fecha) + '</span><h1><strong>' + esc(n.titulo) + '</strong></h1><p class="lead">' + esc(n.bajada) + '</p>';
    var body = n.cuerpo.map(function (b) {
      if (b.p) return '<p>' + esc(b.p) + '</p>';
      if (b.cita) return '<blockquote><p>«' + esc(b.cita) + '»</p><cite>' + esc(b.autor) + '</cite></blockquote>';
      if (b.lista) return '<ul>' + b.lista.map(function (li) { return '<li>' + esc(li) + '</li>'; }).join('') + '</ul>';
      return '';
    }).join('');
    var others = D.noticias.filter(function (x) { return x.id !== n.id; });
    el.innerHTML = '<article class="article"><div class="article__img"><img src="' + n.imagen + '" alt=""></div>' + body +
      (n.enlace ? '<p style="margin-top:2rem"><a class="btn btn--primary" href="' + n.enlace.url + '"' + (/^http/.test(n.enlace.url) ? EXT : '') + '>' + esc(n.enlace.texto) + icon('arrow') + '</a></p>' : '') +
      '<p class="muted small" style="margin-top:2rem">Tu salud es nuestra pasión.</p></article>' +
      '<div style="margin-top:4rem"><h2 class="title"><strong>Otras</strong> noticias</h2><div class="grid grid--3">' + others.map(function (x) { return postCard(x); }).join('') + '</div></div>';
  }

  function initRmForm(form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var f = form.elements;
      var txt = 'Hola, quiero agendar una resonancia magnética.\n' +
        'Nombre: ' + f.nombre.value.trim() + '\n' +
        'Teléfono: ' + f.telefono.value.trim() + '\n' +
        'Tipo de resonancia: ' + f.tipo.value +
        (f.comentario.value.trim() ? '\nComentario: ' + f.comentario.value.trim() : '');
      window.open(wa(C.whatsappResonancia, txt), '_blank', 'noopener');
    });
    var mail = $('[data-rm-mail]', form);
    if (mail) mail.addEventListener('click', function (e) {
      e.preventDefault();
      var f = form.elements;
      var body = 'Hola, quiero agendar una resonancia magnética.\n\nNombre: ' + f.nombre.value.trim() + '\nTeléfono: ' + f.telefono.value.trim() + '\nTipo de resonancia: ' + f.tipo.value + '\nComentario: ' + f.comentario.value.trim();
      location.href = 'mailto:' + C.correo + '?subject=' + encodeURIComponent('Solicitud de resonancia magnética') + '&body=' + encodeURIComponent(body);
    });
  }

  /* ---------- Íconos en el HTML estático: <i data-i="nombre"></i> ---------- */
  function hydrateIcons() {
    $$('i[data-i]').forEach(function (el) {
      var t = document.createElement('span');
      t.innerHTML = icon(el.getAttribute('data-i'), el.className);
      el.replaceWith(t.firstChild);
    });
  }

  /* ---------- Aparición al hacer scroll ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function observe() {
    $$('.reveal:not(.is-in)').forEach(function (el) { if (io) io.observe(el); else el.classList.add('is-in'); });
  }

  function initSubnav() {
    var links = $$('.subnav a[href^="#"]');
    if (!links.length || !io) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove('is-active'); });
          var a = map[en.target.id];
          if (a) a.classList.add('is-active');
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  function initMbar() {
    var bar = $('.mbar'), foot = $('.footer');
    if (!bar || !foot || !('IntersectionObserver' in window)) return;
    new IntersectionObserver(function (entries) {
      bar.classList.toggle('is-hidden', entries[0].isIntersecting);
    }, { rootMargin: '0px 0px -40px 0px' }).observe($('.footer__bottom'));
  }

  function initRails() {
    $$('[data-rail-prev], [data-rail-next]').forEach(function (b) {
      b.addEventListener('click', function () {
        var rail = document.getElementById(b.getAttribute('aria-controls'));
        var dir = b.hasAttribute('data-rail-next') ? 1 : -1;
        rail.scrollBy({ left: dir * rail.clientWidth * 0.8, behavior: 'smooth' });
      });
    });
  }

  /* ---------- Arranque ---------- */
  function init() {
    var h = $('#site-header'), f = $('#site-footer');
    if (h) h.outerHTML = headerHTML();
    if (f) f.outerHTML = footerHTML();
    initNav();
    initBooking($('#m-booking'));
    renderAll();
    hydrateIcons();
    observe();
    initSubnav();
    initMbar();
    initRails();

    document.addEventListener('click', function (e) {
      var o = e.target.closest('[data-open]');
      if (o) { e.preventDefault(); openModal(o.getAttribute('data-open')); return; }
      var p = e.target.closest('[data-profile]');
      if (p) { openProfile(p.getAttribute('data-profile')); return; }
      if (e.target.closest('[data-close]')) { closeModal(); return; }
      var g = e.target.closest('[data-goto]');
      if (g) {
        var box = g.closest('.modal');
        $$('[data-step]', box).forEach(function (s) { s.hidden = s.getAttribute('data-step') !== g.getAttribute('data-goto'); });
        var first = $('[data-step]:not([hidden]) a, [data-step]:not([hidden]) button', box);
        if (first) first.focus();
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeModal(); closeNav(); }
    });

    var hash = location.hash.replace('#', '');
    if (hash === 'resultados') openModal('results');
    if (hash === 'agenda') openModal('booking');
    if (hash === 'derivadores') openModal('derivadores');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
