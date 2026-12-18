// Comportamiento del sitio (sin dependencias).
// Cada bloque busca sus elementos y no hace nada si la página actual no los tiene,
// así un solo archivo sirve para todas las vistas.
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /** Cambia las clases de un grupo de botones según cuál está activo. */
  function marcarActivo(botones, activo, claseActiva, claseInactiva) {
    botones.forEach((b) => {
      const esActivo = b === activo;
      b.className = `${b.dataset.base || ''} ${esActivo ? claseActiva : claseInactiva}`.trim();
      if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(esActivo));
      if (b.getAttribute('role') === 'tab') b.setAttribute('aria-selected', String(esActivo));
    });
  }

  // 1. Encabezado: fondo sólido al hacer scroll
  const header = $('#site-header');
  if (header) {
    const alScroll = () => {
      const abajo = window.scrollY > 24;
      header.classList.toggle('bg-surface/80', !abajo);
      header.classList.toggle('bg-surface', abajo);
      header.classList.toggle('shadow-sm', abajo);
    };
    window.addEventListener('scroll', alScroll, { passive: true });
    alScroll();
  }

  // 2. Menú móvil
  const menuBtn = $('#mobile-menu-btn');
  const menu = $('#mobile-menu');
  const menuIcon = $('#mobile-menu-icon');
  if (menuBtn && menu && menuIcon) {
    const abrir = (si) => {
      menu.hidden = !si;
      menuBtn.setAttribute('aria-expanded', String(si));
      menuBtn.setAttribute('aria-label', si ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      menuIcon.textContent = si ? 'close' : 'menu';
    };
    menuBtn.addEventListener('click', () => abrir(menu.hidden));
    $$('.mobile-nav-link', menu).forEach((a) => a.addEventListener('click', () => abrir(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) abrir(false); });
  }

  // 3. Aparición suave de secciones al hacer scroll
  const revelables = $$('.reveal-on-scroll, .reveal-photo');
  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          observador.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revelables.forEach((el) => observador.observe(el));
  } else {
    revelables.forEach((el) => el.classList.add('is-visible'));
  }

  // 4. Comparador antes / después
  const rango = $('#before-after-range');
  const recorte = $('#before-clip');
  const divisor = $('#before-divider');
  if (rango && recorte && divisor) {
    rango.addEventListener('input', () => {
      const v = rango.value;
      recorte.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      divisor.style.left = `${v}%`;
    });
  }

  // 5. Opiniones (carrusel con resaltado)
  const opiniones = $$('.testimonial-card');
  const puntos = $$('.testimonial-dot');
  const anterior = $('#testimonial-prev');
  const siguiente = $('#testimonial-next');
  if (opiniones.length && anterior && siguiente) {
    let actual = 0;
    const mostrar = (i) => {
      actual = (i + opiniones.length) % opiniones.length;
      opiniones.forEach((card, n) => {
        const activa = n === actual;
        ['border-2', 'border-secondary/40', 'shadow-md', '-translate-y-1'].forEach((c) => card.classList.toggle(c, activa));
        ['border', 'border-outline-variant/40', 'opacity-85'].forEach((c) => card.classList.toggle(c, !activa));
      });
      puntos.forEach((p, n) => {
        const activo = n === actual;
        p.classList.toggle('bg-secondary', activo);
        p.classList.toggle('scale-125', activo);
        p.classList.toggle('bg-outline-variant', !activo);
        p.setAttribute('aria-current', String(activo));
      });
    };
    anterior.addEventListener('click', () => mostrar(actual - 1));
    siguiente.addEventListener('click', () => mostrar(actual + 1));
    puntos.forEach((p) => p.addEventListener('click', () => mostrar(Number(p.dataset.index))));
  }

  // 6. Galería con vista ampliada
  const visor = $('#gallery-lightbox');
  const visorImg = $('#lightbox-img');
  const visorTexto = $('#lightbox-caption');
  const visorCerrar = $('#lightbox-close');
  if (visor && visorImg && visorTexto && visorCerrar) {
    let origen = null;
    const cerrar = () => {
      visor.hidden = true;
      if (origen) origen.focus();
    };
    $$('.gallery-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        origen = btn;
        visorImg.src = btn.dataset.src || '';
        visorImg.alt = btn.dataset.caption || '';
        visorTexto.textContent = btn.dataset.caption || '';
        visor.hidden = false;
        visorCerrar.focus();
      });
    });
    visorCerrar.addEventListener('click', cerrar);
    visor.addEventListener('click', (e) => { if (e.target === visor) cerrar(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !visor.hidden) cerrar(); });
  }

  // 7. Preguntas frecuentes (acordeón)
  $$('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const contenido = btn.nextElementSibling;
      const icono = $('.faq-icon', btn);
      const abierto = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!abierto));
      if (contenido) contenido.hidden = abierto;
      if (icono) icono.style.transform = abierto ? 'rotate(0deg)' : 'rotate(180deg)';
    });
  });

  // 8. Botones que preseleccionan el servicio del formulario de la misma página
  const selectServicio = $('#Servicio');
  $$('.service-cta-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      // Html.GetEnumSelectList genera valores numéricos según el orden del enum ServicioTurno.
      const valores = { ConsultaVeterinaria: '0', BanoYPeluqueria: '1' };
      const valor = valores[btn.dataset.serviceSelect];
      if (selectServicio && valor !== undefined) selectServicio.value = valor;
    });
  });

  // 9. Etapas del baño (pestañas)
  const etapas = $$('.spa-step-btn');
  if (etapas.length) {
    const img = $('#spa-step-img');
    const badge = $('#spa-step-badge');
    const titulo = $('#spa-step-title');
    const desc = $('#spa-step-desc');
    const lista = $('#spa-step-list');
    const activa = 'spa-step-btn text-left p-gutter-md rounded-lg bg-primary text-on-primary shadow-sm transition-all duration-micro-hover flex items-start gap-gutter-md';
    const inactiva = 'spa-step-btn text-left p-gutter-md rounded-lg bg-surface text-on-surface border border-outline-variant/40 hover:bg-tertiary-container/40 transition-all duration-micro-hover flex items-start gap-gutter-md';

    const crearItem = (texto) => {
      const li = document.createElement('li');
      li.className = 'flex items-center gap-gutter-xs';
      const icono = document.createElement('span');
      icono.className = 'material-symbols-outlined text-primary text-body-md';
      icono.setAttribute('aria-hidden', 'true');
      icono.textContent = 'check_circle';
      const span = document.createElement('span');
      span.textContent = texto;
      li.append(icono, span);
      return li;
    };

    etapas.forEach((btn) => {
      btn.addEventListener('click', () => {
        marcarActivo(etapas, btn, activa, inactiva);
        etapas.forEach((b) => {
          const esActiva = b === btn;
          $$('p', b).forEach((p, i) => {
            p.classList.toggle('text-primary', !esActiva && i === 0);
            p.classList.toggle('text-on-surface-variant', !esActiva && i === 1);
            p.classList.toggle('opacity-90', esActiva && i === 1);
          });
          const icono = $('.material-symbols-outlined', b);
          if (icono) icono.classList.toggle('text-primary', !esActiva);
        });
        const d = btn.dataset;
        if (img) { img.src = d.img; img.alt = d.alt || ''; }
        if (badge) badge.textContent = d.badge;
        if (titulo) titulo.textContent = d.title;
        if (desc) desc.textContent = d.desc;
        if (lista) lista.replaceChildren(...(d.bullets || '').split('|').filter(Boolean).map(crearItem));
      });
    });
  }

  // 10. Armador de turno de baño y peluquería
  const botonTurnoSpa = $('#spa-turno-btn');
  if (botonTurnoSpa) {
    const tamanos = $$('.size-opt');
    const cuidados = $$('.care-opt');
    const estado = { tamano: 'Chico (hasta 10 kg)', duracion: '60 min', cuidado: 'Baño completo + higiene', mascota: 'Perro' };
    const resumen = { tamano: $('#summary-size'), cuidado: $('#summary-care'), duracion: $('#summary-duration') };

    const actualizar = () => {
      resumen.tamano.textContent = estado.tamano;
      resumen.cuidado.textContent = estado.cuidado;
      resumen.duracion.textContent = estado.duracion;
      const detalle = `${estado.tamano} · ${estado.cuidado} · ${estado.duracion}`;
      const params = new URLSearchParams({ servicio: 'BanoYPeluqueria', mascota: estado.mascota, detalle });
      botonTurnoSpa.href = `${botonTurnoSpa.dataset.base}?${params}`;
    };

    tamanos.forEach((btn) => btn.addEventListener('click', () => {
      estado.tamano = btn.dataset.size;
      estado.duracion = btn.dataset.duration;
      estado.mascota = btn.dataset.mascota || 'Perro';
      marcarActivo(tamanos, btn,
        'size-opt px-gutter-md py-gutter-sm rounded-md border-2 border-primary bg-primary text-on-primary font-label text-label-md transition-colors',
        'size-opt px-gutter-md py-gutter-sm rounded-md border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:border-primary transition-colors');
      actualizar();
    }));

    cuidados.forEach((btn) => btn.addEventListener('click', () => {
      estado.cuidado = btn.dataset.care;
      marcarActivo(cuidados, btn,
        'care-opt text-left px-gutter-md py-gutter-sm rounded-md border-2 border-secondary bg-secondary-container/40 text-primary font-label text-label-md transition-colors',
        'care-opt text-left px-gutter-md py-gutter-sm rounded-md border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:border-secondary transition-colors');
      actualizar();
    }));

    actualizar();
  }

  // 11. Filtro de prestaciones veterinarias
  const filtros = $$('.vet-filter-btn');
  if (filtros.length) {
    const tarjetas = $$('.vet-card');
    filtros.forEach((btn) => btn.addEventListener('click', () => {
      const filtro = btn.dataset.filter;
      marcarActivo(filtros, btn,
        'vet-filter-btn px-gutter-md py-gutter-xs rounded-full bg-primary text-on-primary font-label text-label-md transition-colors',
        'vet-filter-btn px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface font-label text-label-md hover:bg-tertiary-container transition-colors');
      tarjetas.forEach((card) => {
        const categorias = (card.dataset.category || '').split(' ');
        card.hidden = !(filtro === 'all' || categorias.includes(filtro));
        if (!card.hidden) card.classList.add('is-visible');
      });
    }));
  }

  // 12. Confirmación de turno: abre WhatsApp automáticamente una sola vez
  const abrirWhatsApp = $('#abrir-whatsapp');
  if (abrirWhatsApp && abrirWhatsApp.dataset.auto === 'true') {
    const clave = `wa-abierto:${location.pathname}${location.search}`;
    let yaAbierto = false;
    try { yaAbierto = sessionStorage.getItem(clave) === '1'; } catch { /* sin sessionStorage */ }
    if (!yaAbierto) {
      const aviso = $('#aviso-whatsapp');
      if (aviso) aviso.textContent = 'Te estamos llevando a WhatsApp con el mensaje listo… Si no se abre, tocá "Enviar por WhatsApp".';
      setTimeout(() => {
        try { sessionStorage.setItem(clave, '1'); } catch { /* sin sessionStorage */ }
        window.location.href = abrirWhatsApp.href;
      }, 1500);
    }
  }
})();
