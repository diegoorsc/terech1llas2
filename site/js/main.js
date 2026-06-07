/* ============================================================
   TERECHILLAS DEL CHOAPA — JavaScript principal
   Navegación · Bilingüe ES/EN · Animaciones de scroll
   Contenido dinámico (equipo, patrocinadores, noticias)
   ============================================================ */

'use strict';

/* ── Traducciones ── */
const TRANSLATIONS = {
  es: {
    nav: {
      inicio:         'Inicio',
      propuesta:      'La Propuesta',
      fundamentos:    'Fundamentos',
      resumen:        'Resumen Ejecutivo',
      patrocinadores: 'Patrocinadores',
      equipo:         'Equipo',
      noticias:       'Noticias',
    },
    footer: {
      tagline:  'Voces jóvenes, futuro para todos',
      nav_title:'Páginas',
      colegio:  'Colegio Santa Teresa',
      colegio_sub: 'Illapel, Región de Coquimbo',
      delibera:    'Torneo Delibera XV · 2026',
      bcn:         'Biblioteca del Congreso Nacional',
      creditos:    '© 2026 Terechillas del Choapa · Torneo Delibera XV',
      bcn_link:    'Biblioteca del Congreso Nacional',
    },
    hero: {
      eyebrow:      'Iniciativa Juvenil de Ley · Torneo Delibera XV · 2026',
      badge:        'Mensaje Presidencial',
      titulo_pre:   'Reforma a la',
      titulo_main:  'Ley N.° 21.591',
      titulo_sub:   'Para el uso socioambiental de los fondos del Royalty Minero',
      descripcion:  'Proponemos que cada peso del royalty tenga un destino claro: ecología, comunidad y futuro.',
      btn_descargar:'Descargar IJL (PDF)',
      btn_conocer:  'Conocer la propuesta',
      equipo_label: 'Nuestro equipo',
      scroll:       'Conocer más',
    },
    distrib: {
      eyebrow:      'Propuesta central',
      titulo:       'Distribución obligatoria de los fondos',
      subtitulo:    'Reemplazamos la "libre disposición" absoluta por destinos verificables que aseguran impacto real en los territorios.',
      centro_num:   '4',
      centro_txt:   'Destinos obligatorios',
      ecologico_pct:   '20%',
      ecologico_label: 'Sustentabilidad Ecológica',
      ecologico_desc:  'Conservación hídrica, protección de flora y fauna nativa, energías renovables, infraestructura verde y economía circular.',
      social_pct:      '20%',
      social_label:    'Desarrollo Social Comunitario',
      social_desc:     'Atención a adultos mayores, becas educativas para residentes, apoyo escolar, centros comunitarios y microempresas locales.',
      reserva_pct:     '10%',
      reserva_label:   'Fondo de Reserva Municipal',
      reserva_desc:    'Cuenta separada supervisada por la Contraloría, disponible únicamente ante emergencias comunales o inversiones de largo plazo.',
      libre_pct:       '50%',
      libre_label:     'Libre Disposición Municipal',
      libre_desc:      'La autonomía municipal se preserva para cubrir necesidades emergentes de la comuna, dentro del marco legal.',
    },
    stats: {
      eyebrow:   'La magnitud del problema',
      titulo:    'Por qué esto importa',
      s1_num:    '$218 mil M',
      s1_label:  'pesos entregados a comunas en 2025',
      s2_num:    '308',
      s2_label:  'municipios beneficiarios del royalty',
      s3_num:    '61%',
      s3_label:  'no rindieron cuentas (CPLT, 2026)',
      s4_num:    '0%',
      s4_label:  'de destino mínimo obligatorio hoy',
    },
    cta: {
      titulo:    '¿Quieres conocer la propuesta completa?',
      subtitulo: 'Descarga la Iniciativa Juvenil de Ley en PDF o revisa cada sección del sitio.',
      btn_pdf:   'Descargar IJL',
      btn_prop:  'Leer la propuesta',
    },
    equipo: {
      eyebrow:  'Quiénes somos',
      titulo:   'Las Terechillas del Choapa',
      subtitulo:'Estudiantes del Colegio Santa Teresa de Illapel que creen que las nuevas generaciones tienen derecho a participar en la construcción de su futuro.',
      grupo_quote: '"Las transformaciones más grandes comienzan con las voces que normalmente nadie escucha."',
      grupo_cite: '— Terechillas del Choapa',
      loading:  'Cargando equipo...',
      cargos_default: 'Integrante',
    },
    patrocinadores: {
      eyebrow:  'Apoyo institucional',
      titulo:   'Quienes respaldan nuestra propuesta',
      subtitulo:'Representantes de distintas regiones del país que han otorgado su patrocinio a esta Iniciativa Juvenil de Ley.',
      loading:  'Cargando patrocinadores...',
    },
    noticias: {
      eyebrow:  'Actualidad',
      titulo:   'Noticias y Novedades',
      subtitulo:'Sigue el avance de nuestra propuesta y las actividades del equipo.',
      vacia:    'Pronto publicaremos novedades sobre nuestra participación en el Torneo Delibera.',
      loading:  'Cargando noticias...',
    },
    propuesta: {
      eyebrow:  'Iniciativa Juvenil de Ley',
      titulo:   'La Propuesta',
      subtitulo:'Modificación al D.L. N°3.063 sobre Rentas Municipales, vía artículo 17 de la Ley N°21.591, para establecer destinos obligatorios a los fondos del royalty minero.',
    },
    fundamentos: {
      eyebrow:  'Marco legal',
      titulo:   'Fundamentos Legales',
      subtitulo:'Las bases jurídicas que sustentan nuestra Iniciativa Juvenil de Ley y la necesidad del cambio normativo.',
    },
    resumen: {
      eyebrow:  'Síntesis del proyecto',
      titulo:   'Resumen Ejecutivo',
      subtitulo:'Una visión condensada del problema, la propuesta y los mecanismos de transparencia y fiscalización.',
    },
  },

  en: {
    nav: {
      inicio:         'Home',
      propuesta:      'The Proposal',
      fundamentos:    'Legal Basis',
      resumen:        'Executive Summary',
      patrocinadores: 'Sponsors',
      equipo:         'Team',
      noticias:       'News',
    },
    footer: {
      tagline:  'Young voices, future for all',
      nav_title:'Pages',
      colegio:  'Santa Teresa School',
      colegio_sub: 'Illapel, Coquimbo Region',
      delibera:    'Delibera Tournament XV · 2026',
      bcn:         'National Congress Library',
      creditos:    '© 2026 Terechillas del Choapa · Delibera Tournament XV',
      bcn_link:    'National Congress Library',
    },
    hero: {
      eyebrow:      'Youth Legislative Initiative · Delibera Tournament XV · 2026',
      badge:        'Presidential Message',
      titulo_pre:   'Reform of',
      titulo_main:  'Law N.° 21.591',
      titulo_sub:   'For the socio-environmental use of Mining Royalty funds',
      descripcion:  'We propose that every peso of royalty revenue has a clear purpose: ecology, community, and future.',
      btn_descargar:'Download Bill (PDF)',
      btn_conocer:  'Learn about the proposal',
      equipo_label: 'Our team',
      scroll:       'Learn more',
    },
    distrib: {
      eyebrow:      'Central proposal',
      titulo:       'Mandatory fund distribution',
      subtitulo:    'We replace absolute "free allocation" with verifiable destinations that ensure real impact on the territories.',
      centro_num:   '4',
      centro_txt:   'Mandatory destinations',
      ecologico_pct:   '20%',
      ecologico_label: 'Ecological Sustainability',
      ecologico_desc:  'Water conservation, native flora and fauna protection, renewable energy, green infrastructure and circular economy.',
      social_pct:      '20%',
      social_label:    'Community Social Development',
      social_desc:     'Care for elderly residents, scholarships for local students, school support, community centers and local microenterprises.',
      reserva_pct:     '10%',
      reserva_label:   'Municipal Reserve Fund',
      reserva_desc:    'Separate account supervised by the Comptroller, available only for local emergencies or long-term investments.',
      libre_pct:       '50%',
      libre_label:     'Municipal Discretionary',
      libre_desc:      'Municipal autonomy is preserved for emerging local needs, within the legal framework established by this law.',
    },
    stats: {
      eyebrow:   'The scale of the problem',
      titulo:    'Why this matters',
      s1_num:    '$218B CLP',
      s1_label:  'delivered to municipalities in 2025',
      s2_num:    '308',
      s2_label:  'municipalities receiving royalty funds',
      s3_num:    '61%',
      s3_label:  'failed to report usage (CPLT, 2026)',
      s4_num:    '0%',
      s4_label:  'minimum mandatory destination today',
    },
    cta: {
      titulo:    'Want to read the full proposal?',
      subtitulo: 'Download the complete Youth Legislative Initiative in PDF or browse each section of this site.',
      btn_pdf:   'Download Bill',
      btn_prop:  'Read the proposal',
    },
    equipo: {
      eyebrow:  'Who we are',
      titulo:   'Las Terechillas del Choapa',
      subtitulo:"Students from Santa Teresa School in Illapel who believe that new generations have the right to participate in building their future.",
      grupo_quote: '"The greatest transformations begin with the voices that nobody usually listens to."',
      grupo_cite: '— Terechillas del Choapa',
      loading:  'Loading team...',
      cargos_default: 'Member',
    },
    patrocinadores: {
      eyebrow:  'Institutional support',
      titulo:   'Those who back our proposal',
      subtitulo:'Representatives from across Chile who have formally endorsed this Youth Legislative Initiative.',
      loading:  'Loading sponsors...',
    },
    noticias: {
      eyebrow:  'Updates',
      titulo:   'News & Updates',
      subtitulo:"Follow our proposal's progress and the team's activities.",
      vacia:    'We will soon publish news about our participation in the Delibera Tournament.',
      loading:  'Loading news...',
    },
    propuesta: {
      eyebrow:  'Youth Legislative Initiative',
      titulo:   'The Proposal',
      subtitulo:'Amendment to Decree Law N°3.063 on Municipal Revenue, via Article 17 of Law N°21.591, to establish mandatory destinations for mining royalty funds.',
    },
    fundamentos: {
      eyebrow:  'Legal framework',
      titulo:   'Legal Basis',
      subtitulo:'The legal foundations supporting our Youth Legislative Initiative and the need for regulatory change.',
    },
    resumen: {
      eyebrow:  'Project summary',
      titulo:   'Executive Summary',
      subtitulo:'A condensed overview of the problem, the proposal, and the transparency and enforcement mechanisms.',
    },
  },
};

/* ── Estado de idioma ── */
let currentLang = localStorage.getItem('lang') || 'es';

/* ── Aplicar traducciones ── */
function applyTranslations(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  /* Actualizar botones de idioma */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
    btn.setAttribute('aria-pressed', btn.dataset.lang === lang ? 'true' : 'false');
  });

  /* Traducir elementos con data-i18n="section.key" */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const keys = key.split('.');
    let val = TRANSLATIONS[lang];
    for (const k of keys) {
      val = val?.[k];
      if (val === undefined) break;
    }
    if (val !== undefined) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = val;
      } else {
        el.textContent = val;
      }
    }
  });

  /* Bloques de contenido bilingüe (lang-block) */
  document.querySelectorAll('.lang-block').forEach(block => {
    block.classList.toggle('active', block.dataset.lang === lang);
  });

  /* Disparar evento para módulos que necesiten re-renderizar */
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

/* ── Navegación ── */
function initNav() {
  const nav  = document.getElementById('main-nav');
  const ham  = document.getElementById('hamburger');
  const menu = document.getElementById('nav-menu');
  if (!nav) return;

  /* Solidificar nav al hacer scroll */
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Hamburger */
  if (ham && menu) {
    ham.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      ham.classList.toggle('open', open);
      ham.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    /* Cerrar al hacer clic fuera */
    document.addEventListener('click', e => {
      if (!nav.contains(e.target)) {
        menu.classList.remove('open');
        ham.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      }
    });

    /* Cerrar al hacer clic en un enlace (móvil) */
    menu.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        menu.classList.remove('open');
        ham.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* Marcar página activa */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  nav.querySelectorAll('.nav__link[href]').forEach(link => {
    const href = link.getAttribute('href').split('/').pop();
    link.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
  });
}

/* ── Selector de idioma ── */
function initLang() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyTranslations(btn.dataset.lang));
  });
  applyTranslations(currentLang);
}

/* ── Animaciones de scroll con IntersectionObserver ── */
function initScrollAnimations() {
  const selector = '.fade-up, .fade-in, .slide-left, .slide-right, .scale-in';
  const targets = document.querySelectorAll(selector);
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.10,
    rootMargin: '0px 0px -30px 0px',
  });

  targets.forEach(el => observer.observe(el));
}

/* ── Animación de contadores numéricos ── */
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const prefix = el.dataset.prefix || '';
      const duration = 1400;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // easeOutExpo
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        const current = target * eased;
        el.textContent = prefix + (Number.isInteger(target)
          ? Math.floor(current).toLocaleString('es-CL')
          : current.toFixed(1)) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

/* ── Cargar y renderizar sección dinámica ── */
async function loadJSON(path) {
  try {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('No se pudo cargar:', path, err);
    return null;
  }
}

/* ── Renderizar equipo ── */
async function renderTeam() {
  const container = document.getElementById('team-cards');
  if (!container) return;

  const t = TRANSLATIONS[currentLang].equipo;
  container.innerHTML = `<div class="loading"><div class="spinner"></div>${t.loading}</div>`;

  const data = await loadJSON('_data/equipo.json');
  if (!data?.integrantes?.length) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = data.integrantes.map((m, i) => {
    const cargo = currentLang === 'es'
      ? (m.cargo_es || t.cargos_default)
      : (m.cargo_en || t.cargos_default);

    const fotoHTML = m.foto
      ? `<div class="team-card__img-wrap"><img src="${m.foto}" alt="Foto de ${m.nombre}" loading="lazy"></div>`
      : `<div class="team-card__img-wrap" style="display:flex;align-items:center;justify-content:center;font-size:3rem;color:var(--grafito-claro);">👤</div>`;

    return `
      <article class="team-card fade-up delay-${(i % 4) + 1}">
        ${fotoHTML}
        <div class="team-card__body">
          <p class="team-card__name">${m.nombre}</p>
          <p class="team-card__role">${cargo}</p>
        </div>
      </article>`;
  }).join('');

  /* Re-aplicar animaciones a los nuevos elementos */
  initScrollAnimations();

  /* Re-escuchar cambios de idioma para re-renderizar los cargos */
  document.addEventListener('langchange', async () => {
    const refreshData = await loadJSON('_data/equipo.json');
    if (!refreshData?.integrantes) return;
    document.querySelectorAll('.member-card__role').forEach((el, i) => {
      const m = refreshData.integrantes[i];
      if (!m) return;
      el.textContent = currentLang === 'es' ? (m.cargo_es || '') : (m.cargo_en || '');
    });
  }, { once: true });
}

/* ── Renderizar patrocinadores ── */
async function renderSponsors() {
  const container = document.getElementById('sponsors-grid');
  if (!container) return;

  const t = TRANSLATIONS[currentLang].patrocinadores;
  container.innerHTML = `<div class="loading"><div class="spinner"></div>${t.loading}</div>`;

  const data = await loadJSON('_data/patrocinadores.json');
  if (!data?.lista?.length) {
    container.innerHTML = '';
    return;
  }

  function render(lang) {
    container.innerHTML = data.lista.map((s, i) => {
      const cargo = lang === 'es' ? s.cargo_es : s.cargo_en;
      return `
        <article class="sponsor-card fade-up delay-${(i % 4) + 1}">
          <div class="sponsor-card__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <div>
            <p class="sponsor-card__name">${s.nombre}</p>
            <p class="sponsor-card__role">${cargo}</p>
          </div>
        </article>`;
    }).join('');
    initScrollAnimations();
  }

  render(currentLang);
  document.addEventListener('langchange', e => render(e.detail.lang));
}

/* ── Renderizar noticias ── */
async function renderNews() {
  const container = document.getElementById('news-grid');
  if (!container) return;

  const t = TRANSLATIONS[currentLang].noticias;
  container.innerHTML = `<div class="loading"><div class="spinner"></div>${t.loading}</div>`;

  const data = await loadJSON('_data/noticias.json');

  function render(lang) {
    const tlang = TRANSLATIONS[lang].noticias;
    if (!data?.noticias?.length) {
      container.innerHTML = `
        <div class="news-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
            <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <h3>${tlang.vacia.split('.')[0]}.</h3>
          <p>${tlang.subtitulo}</p>
        </div>`;
      return;
    }

    container.innerHTML = data.noticias.slice().reverse().map((n, i) => {
      const titulo  = lang === 'es' ? n.titulo_es  : n.titulo_en;
      const cuerpo  = lang === 'es' ? n.cuerpo_es  : n.cuerpo_en;
      const excerpt = cuerpo ? cuerpo.substring(0, 160) + '…' : '';
      const fecha   = n.fecha ? new Date(n.fecha).toLocaleDateString(
        lang === 'es' ? 'es-CL' : 'en-US',
        { year: 'numeric', month: 'long', day: 'numeric' }
      ) : '';

      const imgHTML = n.imagen
        ? `<img src="${n.imagen}" alt="${titulo}" class="news-card__image" loading="lazy">`
        : `<div class="news-card__image-placeholder" aria-hidden="true">
             <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
               <path d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" stroke-linecap="round" stroke-linejoin="round"/>
             </svg>
           </div>`;

      return `
        <article class="news-card fade-up delay-${(i % 3) + 1}">
          ${imgHTML}
          <div class="news-card__body">
            <p class="news-card__date">${fecha}</p>
            <h3 class="news-card__title">${titulo}</h3>
            <p class="news-card__excerpt">${excerpt}</p>
          </div>
        </article>`;
    }).join('');

    initScrollAnimations();
  }

  render(currentLang);
  document.addEventListener('langchange', e => render(e.detail.lang));
}

/* ── Inicialización general ── */
function init() {
  initNav();
  initLang();
  initScrollAnimations();
  animateCounters();
  renderTeam();
  renderSponsors();
  renderNews();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
