/**
 * Dark Particle — Main JavaScript
 * i18n (EN default / ES), mobile navigation, scroll reveal, navbar effects.
 */

(function () {
  'use strict';

  /* =============================================================
     TRANSLATIONS
     ============================================================= */
  const translations = {
    en: {
      meta_title: 'Dark Particle | R+D Lab \u00B7 Software and AI',
      meta_desc: 'Dark Particle is a research and development lab focused on software and artificial intelligence. We turn hypotheses into evaluated prototypes and production systems with scientific rigor.',
      a11y_lang: 'Switch language',
      a11y_skip: 'Skip to content',
      a11y_wa: 'Chat on WhatsApp',
      lang_label: 'ES',

      nav_services: 'R+D',
      nav_method: 'Method',
      nav_tech: 'Technology',
      nav_features: 'Why Us',
      nav_contact: 'Contact',
      nav_cta: 'Contact <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>',

      hero_badge: 'R+D \u00B7 Software \u00B7 Artificial Intelligence',
      hero_title: 'Software and AI R+D<span class="hero__title-sub gradient-text" style="display:none">built to hold up</span>',
      hero_subtitle: 'Dark Particle is an engineering and AI Lab.',
      hero_cta1: 'Explore R+D',
      hero_cta2: '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Contact',
      hero_stat1_label: 'Focus',
      hero_stat1: 'Research and development',
      hero_stat2_label: 'AI Lab',
      hero_stat2: 'Models in production',
      hero_stat3_label: 'Delivery',
      hero_stat3: 'Measured, secure, scalable',

      stack_label: 'Stack',

      services_tag: 'R+D',
      services_title: 'Four lines of work,<br><span class="gradient-text">one standard</span>',
      services_desc: 'We research and develop software and artificial intelligence, from the first hypothesis to systems that run in production.',

      s1_title: 'Software R+D',
      s1_desc: 'Full-stack research and product engineering: architectures, APIs and data models designed as testable hypotheses.',
      s1_i1: 'Product engineering',
      s1_i2: 'APIs and microservices',
      s1_i3: 'Cloud-native architecture',

      s2_title: 'Applied AI R+D and Agents',
      s2_desc: 'Evaluation, fine-tuning and guardrails for models that behave predictably \u2014 plus autonomous agents that execute real processes.',
      s2_i1: 'Model evaluation and benchmarks',
      s2_i2: 'Fine-tuning and RAG',
      s2_i3: 'Autonomous agents and automation',

      s3_title: 'Digital Products and Deployment',
      s3_desc: 'Web platforms and corporate sites as the validation and deployment layer: real users, real metrics and real feedback.',
      s3_i1: 'Web platforms',
      s3_i2: 'Corporate sites and landing pages',
      s3_i3: 'Technical SEO and performance',

      s4_title: 'E-commerce and Deployment',
      s4_desc: 'Online stores as the commercial validation stage: catalog, payments, logistics and analytics \u2014 on WooCommerce, Shopify or a custom stack.',
      s4_i1: 'WooCommerce and Shopify',
      s4_i2: 'Payments and logistics',
      s4_i3: 'Analytics and optimization',

      method_tag: 'Method',
      method_title: 'A research loop,<br>not <span class="gradient-text">guesswork</span>',
      method_desc: 'Every project follows the same scientific loop: observe, hypothesize, experiment and measure. It is slower to start and faster to finish.',
      m1_title: 'Observe',
      m1_desc: 'We map the problem, the users, the constraints and the available data before writing a line of code.',
      m2_title: 'Define',
      m2_desc: 'We turn the problem into a clear technical plan: architecture, data model and AI evaluation criteria from day one.',
      m3_title: 'Experiment',
      m3_desc: 'Prototypes, benchmarks and controlled tests: we discard what does not hold up before scaling.',
      m4_title: 'Measure',
      m4_desc: 'We ship, instrument and iterate against real metrics instead of opinions.',

      tech_tag: 'Technology',
      tech_title: 'From research to<br><span class="gradient-text">production</span>',
      tech_desc: 'Research only matters when it survives contact with real users. We engineer for reliability, latency and cost \u2014 not for demos.',
      t1_title: 'Applied AI research',
      t1_desc: 'Evaluation, fine-tuning and guardrails for models that behave predictably in production.',
      t2_title: 'Agents and integrations',
      t2_desc: 'Tools, APIs, databases and documents connected into a single workflow.',
      t3_title: 'Data and observability',
      t3_desc: 'Pipelines, metrics and traces that make every decision auditable.',
      engine_title: 'Particle Engine',
      metric1: 'Manual tasks',
      metric2: 'Process speed',
      metric3: 'Accuracy',
      engine_foot: 'Internal benchmark',

      features_tag: 'Why Us',
      features_title: 'Why <span class="gradient-text">Dark Particle</span>?',
      features_desc: 'A senior team that combines research and engineering, with a bias toward rigor and long-term sustainability.',
      f1_title: 'Research and engineering',
      f1_desc: 'Every decision is a hypothesis tested with benchmarks, automated tests and measurable results.',
      f2_title: 'Production-grade code',
      f2_desc: 'Typed, tested and documented \u2014 built to be maintained by someone else.',
      f3_title: 'Security by design',
      f3_desc: 'Least privilege, threat modeling and auditable data handling from day one.',
      f4_title: 'From lab to product',
      f4_desc: 'Research does not stay in a notebook: it ships, gets instrumented and improves in production.',

      cta_tag: 'Contact',
      cta_title: 'Need more information?',
      cta_text: 'Learn more about our research and work, or contact us for further details.',
      cta_btn1: '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Contact',
      cta_btn2: 'Review R+D',

      footer_tagline: 'Research and development in software and AI.<br>Built with scientific rigor.',
      footer_status: 'Open to research collaborations',
      footer_services: 'R+D',
      footer_sw: 'Software R+D',
      footer_ai: 'Applied AI',
      footer_web: 'Digital Products',
      footer_ecommerce: 'E-commerce',
      footer_company: 'Company',
      footer_method: 'Method',
      footer_tech: 'Technology',
      footer_why: 'Why Us',
      footer_contact: 'Contact',
      footer_whatsapp: 'WhatsApp',
      footer_talk: 'Contact',
      footer_copy: '\u00A9 2026 Dark Particle. All rights reserved.',

      cookie_title: 'Your privacy is important to us',
      cookie_text: 'We use our own and third-party cookies to improve your experience, analyze traffic and remember your preferences.',
      cookie_policy: 'Cookie Policy',
      cookie_privacy: 'Privacy Policy',
      cookie_reject: 'Reject all',
      cookie_accept: 'Accept all'
    },

    es: {
      meta_title: 'Dark Particle | I+D \u00B7 Software e IA',
      meta_desc: 'Dark Particle es un laboratorio de investigaci\u00F3n y desarrollo enfocado en software e inteligencia artificial. Convertimos hip\u00F3tesis en prototipos evaluados y sistemas en producci\u00F3n con rigor cient\u00EDfico.',
      a11y_lang: 'Cambiar idioma',
      a11y_skip: 'Ir al contenido',
      a11y_wa: 'Chatear por WhatsApp',
      lang_label: 'EN',

      nav_services: 'I+D',
      nav_method: 'M\u00E9todo',
      nav_tech: 'Tecnolog\u00EDa',
      nav_features: 'Nosotros',
      nav_contact: 'Contacto',
      nav_cta: 'Contacto <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>',

      hero_badge: 'I+D \u00B7 Software \u00B7 Inteligencia Artificial',
      hero_title: 'I+D en Software e IA<span class="hero__title-sub gradient-text" style="display:none">construido para resistir</span>',
      hero_subtitle: 'Dark Particle es un laboratorio de ingenier\u00EDa de software e IA.',
      hero_cta1: 'Explorar I+D',
      hero_cta2: '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Contacto',
      hero_stat1_label: 'Enfoque',
      hero_stat1: 'Investigaci\u00F3n y desarrollo',
      hero_stat2_label: 'Laboratorio de IA',
      hero_stat2: 'Modelos en producci\u00F3n',
      hero_stat3_label: 'Entrega',
      hero_stat3: 'Medido, seguro y escalable',

      stack_label: 'Stack',

      services_tag: 'I+D',
      services_title: 'Cuatro l\u00EDneas de trabajo,<br><span class="gradient-text">un est\u00E1ndar</span>',
      services_desc: 'Investigamos y desarrollamos software e inteligencia artificial, de la primera hip\u00F3tesis a sistemas que funcionan en producci\u00F3n.',

      s1_title: 'I+D de Software',
      s1_desc: 'Investigaci\u00F3n y desarrollo de producto full-stack: arquitecturas, APIs y modelos de datos dise\u00F1ados como hip\u00F3tesis comprobables.',
      s1_i1: 'Ingenier\u00EDa de producto',
      s1_i2: 'APIs y microservicios',
      s1_i3: 'Arquitectura cloud-native',

      s2_title: 'I+D en IA Aplicada y Agentes',
      s2_desc: 'Evaluaci\u00F3n, ajuste fino y salvaguardas para modelos que se comportan de forma predecible \u2014 m\u00E1s agentes aut\u00F3nomos que ejecutan procesos reales.',
      s2_i1: 'Evaluaci\u00F3n de modelos y benchmarks',
      s2_i2: 'Ajuste fino y RAG',
      s2_i3: 'Agentes aut\u00F3nomos y automatizaci\u00F3n',

      s3_title: 'Productos Digitales y Despliegue',
      s3_desc: 'Plataformas web y sitios corporativos como capa de validaci\u00F3n y despliegue: usuarios reales, m\u00E9tricas reales y retroalimentaci\u00F3n real.',
      s3_i1: 'Plataformas web',
      s3_i2: 'Sitios corporativos y landing pages',
      s3_i3: 'SEO t\u00E9cnico y rendimiento',

      s4_title: 'E-commerce y Despliegue',
      s4_desc: 'Tiendas online como fase de validaci\u00F3n comercial: cat\u00E1logo, pagos, log\u00EDstica y anal\u00EDtica \u2014 sobre WooCommerce, Shopify o una plataforma a medida.',
      s4_i1: 'WooCommerce y Shopify',
      s4_i2: 'Pagos y log\u00EDstica',
      s4_i3: 'Anal\u00EDtica y optimizaci\u00F3n',

      method_tag: 'M\u00E9todo',
      method_title: 'Un ciclo de investigaci\u00F3n,<br>no <span class="gradient-text">improvisaci\u00F3n</span>',
      method_desc: 'Cada proyecto sigue el mismo ciclo cient\u00EDfico: observar, formular hip\u00F3tesis, experimentar y medir. Tardamos m\u00E1s en empezar y terminamos antes.',
      m1_title: 'Observar',
      m1_desc: 'Mapeamos el problema, los usuarios, las restricciones y los datos disponibles antes de escribir una l\u00EDnea de c\u00F3digo.',
      m2_title: 'Definir',
      m2_desc: 'Convertimos el problema en un plan t\u00E9cnico claro: arquitectura, modelo de datos y criterios de evaluaci\u00F3n de la IA desde el inicio.',
      m3_title: 'Experimentar',
      m3_desc: 'Prototipos, benchmarks y pruebas controladas: descartamos lo que no resiste antes de escalar.',
      m4_title: 'Medir',
      m4_desc: 'Desplegamos, instrumentamos e iteramos con m\u00E9tricas reales en lugar de opiniones.',

      tech_tag: 'Tecnolog\u00EDa',
      tech_title: 'De la investigaci\u00F3n a<br><span class="gradient-text">producci\u00F3n</span>',
      tech_desc: 'La investigaci\u00F3n solo importa cuando sobrevive al contacto con usuarios reales. Dise\u00F1amos para confiabilidad, latencia y costo \u2014 no para demos.',
      t1_title: 'Investigaci\u00F3n en IA aplicada',
      t1_desc: 'Evaluaci\u00F3n, ajuste fino y salvaguardas para modelos que se comportan de forma predecible en producci\u00F3n.',
      t2_title: 'Agentes e integraciones',
      t2_desc: 'Herramientas, APIs, bases de datos y documentos conectados en un solo flujo.',
      t3_title: 'Datos y observabilidad',
      t3_desc: 'Pipelines, m\u00E9tricas y trazas que hacen auditable cada decisi\u00F3n.',
      engine_title: 'Particle Engine',
      metric1: 'Tareas manuales',
      metric2: 'Velocidad de proceso',
      metric3: 'Precisi\u00F3n',
      engine_foot: 'Benchmark interno',

      features_tag: 'Nosotros',
      features_title: '\u00BFPor qu\u00E9 <span class="gradient-text">Dark Particle</span>?',
      features_desc: 'Un equipo senior que combina investigaci\u00F3n e ingenier\u00EDa, con sesgo hacia el rigor y la sostenibilidad a largo plazo.',
      f1_title: 'Investigaci\u00F3n + ingenier\u00EDa',
      f1_desc: 'Cada decisi\u00F3n es una hip\u00F3tesis probada con benchmarks, pruebas automatizadas y resultados medibles.',
      f2_title: 'C\u00F3digo de producci\u00F3n',
      f2_desc: 'Tipado, probado y documentado \u2014 construido para que otro equipo lo mantenga.',
      f3_title: 'Seguridad desde el dise\u00F1o',
      f3_desc: 'M\u00EDnimo privilegio, modelado de amenazas y manejo de datos auditable desde el primer d\u00EDa.',
      f4_title: 'Del laboratorio al producto',
      f4_desc: 'La investigaci\u00F3n no se queda en un cuaderno: se despliega, se instrumenta y mejora en producci\u00F3n.',

      cta_tag: 'Contacto',
      cta_title: '\u00BFNecesitas m\u00E1s informaci\u00F3n?',
      cta_text: 'Conoce m\u00E1s sobre nuestra investigaci\u00F3n y nuestro trabajo, o cont\u00E1ctanos para m\u00E1s detalles.',
      cta_btn1: '<i class="fa-brands fa-whatsapp" aria-hidden="true"></i> Contacto',
      cta_btn2: 'Ver I+D',

      footer_tagline: 'Investigaci\u00F3n y desarrollo en software e IA.<br>Construido con rigor cient\u00EDfico.',
      footer_status: 'Abiertos a colaboraciones de investigaci\u00F3n',
      footer_services: 'I+D',
      footer_sw: 'I+D de Software',
      footer_ai: 'IA Aplicada',
      footer_web: 'Productos Digitales',
      footer_ecommerce: 'E-commerce',
      footer_company: 'Empresa',
      footer_method: 'M\u00E9todo',
      footer_tech: 'Tecnolog\u00EDa',
      footer_why: 'Nosotros',
      footer_contact: 'Contacto',
      footer_whatsapp: 'WhatsApp',
      footer_talk: 'Contacto',
      footer_copy: '\u00A9 2026 Dark Particle. Todos los derechos reservados.',

      cookie_title: 'Tu privacidad es importante para nosotros',
      cookie_text: 'Utilizamos cookies propias y de terceros para mejorar tu experiencia, analizar el tr\u00E1fico y recordar tus preferencias.',
      cookie_policy: 'Pol\u00EDtica de cookies',
      cookie_privacy: 'Pol\u00EDtica de privacidad',
      cookie_reject: 'Rechazar todo',
      cookie_accept: 'Aceptar todo'
    }
  };

  /* =============================================================
     STATE
     ============================================================= */
  const STORAGE_KEY = 'darkparticle-lang';
  const SUPPORTED = ['en', 'es'];

  function getInitialLanguage() {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(stored) !== -1) {
        return stored;
      }
    } catch (error) {
      /* Storage can be unavailable (private mode, file protocol). */
    }
    return 'en';
  }

  let currentLang = getInitialLanguage();

  /* =============================================================
     DOM REFERENCES
     ============================================================= */
  const langToggle = document.getElementById('langToggle');
  const langToggleMobile = document.getElementById('langToggleMobile');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navbar = document.getElementById('navbar');
  const whatsappBtn = document.getElementById('whatsappBtn');
  const revealEls = document.querySelectorAll('.reveal');

  /* =============================================================
     WHATSAPP MESSAGES
     ============================================================= */
  const waMessages = {
    nav: {
      en: 'Hi Dark Particle, I would like to get in touch.',
      es: 'Hola Dark Particle, quiero ponerme en contacto.'
    },
    hero: {
      en: 'Hi Dark Particle, I would like to learn more about your work.',
      es: 'Hola Dark Particle, me gustar\u00EDa saber m\u00E1s sobre su trabajo.'
    },
    cta: {
      en: 'Hi Dark Particle, I would like to ask a question.',
      es: 'Hola Dark Particle, quiero hacer una consulta.'
    },
    float: {
      en: 'Hi Dark Particle, I have a question.',
      es: 'Hola Dark Particle, tengo una consulta.'
    },
    footer: {
      en: 'Hi Dark Particle, I would like to get in touch.',
      es: 'Hola Dark Particle, quiero ponerme en contacto.'
    }
  };

  /* =============================================================
     i18n ENGINE
     ============================================================= */
  function setMetaContent(selector, value) {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', value);
    }
  }

  function updateDocumentMeta(lang) {
    document.title = translations[lang].meta_title;
    setMetaContent('meta[name="description"]', translations[lang].meta_desc);
    setMetaContent('meta[property="og:title"]', translations[lang].meta_title);
    setMetaContent('meta[property="og:description"]', translations[lang].meta_desc);
    setMetaContent('meta[name="twitter:title"]', translations[lang].meta_title);
    setMetaContent('meta[name="twitter:description"]', translations[lang].meta_desc);
  }

  function updatePageLanguage(lang) {
    if (SUPPORTED.indexOf(lang) === -1) {
      lang = 'en';
    }

    currentLang = lang;

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* Ignore unavailable storage. */
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const value = translations[lang][key];
      if (value !== undefined) {
        el.innerHTML = value;
      }
    });

    document.documentElement.lang = lang;
    updateDocumentMeta(lang);

    if (langToggle) {
      langToggle.setAttribute('aria-label', translations[lang].a11y_lang);
    }
    if (langToggleMobile) {
      langToggleMobile.setAttribute('aria-label', translations[lang].a11y_lang);
    }

    if (whatsappBtn) {
      whatsappBtn.setAttribute('aria-label', translations[lang].a11y_wa);
    }

    document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
      const key = link.getAttribute('data-wa') || 'float';
      const messages = waMessages[key] || waMessages.float;
      const message = messages[lang] || messages.en;
      const base = link.getAttribute('href').split('?')[0];
      link.setAttribute('href', base + '?text=' + encodeURIComponent(message));
    });
  }

  function switchLanguage() {
    updatePageLanguage(currentLang === 'en' ? 'es' : 'en');
  }

  if (langToggle) {
    langToggle.addEventListener('click', switchLanguage);
  }

  if (langToggleMobile) {
    langToggleMobile.addEventListener('click', switchLanguage);
  }

  /* Apply the default language (English) on load */
  updatePageLanguage(currentLang);

  /* =============================================================
     MOBILE MENU
     ============================================================= */
  function closeMenu() {
    if (!navMenu || !navToggle) {
      return;
    }
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function openMenu() {
    if (!navMenu || !navToggle) {
      return;
    }
    navMenu.classList.add('open');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', function () {
      if (navMenu.classList.contains('open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });
  }

  document.querySelectorAll('.navbar__links .navbar__link').forEach(function (link) {
    link.addEventListener('click', closeMenu);
  });

  const navCta = navMenu ? navMenu.querySelector('.navbar__cta') : null;
  if (navCta) {
    navCta.addEventListener('click', closeMenu);
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeMenu();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) {
      closeMenu();
    }
  });

  /* =============================================================
     NAVBAR — subtle shadow on scroll
     ============================================================= */
  if (navbar) {
    window.addEventListener('scroll', function () {
      navbar.style.boxShadow = window.scrollY > 12
        ? '0 18px 40px -32px rgba(0, 0, 0, 0.95)'
        : 'none';
    }, { passive: true });
  }

  /* =============================================================
     SCROLL REVEAL
     ============================================================= */
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.1
    });

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add('revealed');
    });
  }

  /* =============================================================
     WHATSAPP BUTTON — pause pulse while hovering
     ============================================================= */
  if (whatsappBtn) {
    const pulseEl = whatsappBtn.querySelector('.whatsapp-btn__pulse');

    whatsappBtn.addEventListener('mouseenter', function () {
      whatsappBtn.style.animationPlayState = 'paused';
      if (pulseEl) {
        pulseEl.style.animationPlayState = 'paused';
      }
    });

    whatsappBtn.addEventListener('mouseleave', function () {
      whatsappBtn.style.animationPlayState = 'running';
      if (pulseEl) {
        pulseEl.style.animationPlayState = 'running';
      }
    });
  }

  /* =============================================================
     COOKIE CONSENT BANNER
     ============================================================= */
  const COOKIE_STORAGE_KEY = 'darkparticle-cookie-consent';
  const COOKIE_MAX_AGE_DAYS = 180;
  const cookieBanner = document.getElementById('cookieBanner');
  const cookieAcceptBtn = document.getElementById('cookieAccept');
  const cookieRejectBtn = document.getElementById('cookieReject');

  function readCookieConsent() {
    try {
      const raw = window.localStorage.getItem(COOKIE_STORAGE_KEY);
      if (!raw) {
        return null;
      }
      const data = JSON.parse(raw);
      if (!data || typeof data.ts !== 'number') {
        return null;
      }
      if (Date.now() - data.ts > COOKIE_MAX_AGE_DAYS * 24 * 60 * 60 * 1000) {
        return null;
      }
      return data;
    } catch (error) {
      return null;
    }
  }

  function hideCookieBanner(value) {
    if (value) {
      try {
        window.localStorage.setItem(COOKIE_STORAGE_KEY, JSON.stringify({
          value: value,
          ts: Date.now()
        }));
      } catch (error) {
        /* Storage can be unavailable (private mode, file protocol). */
      }
    }

    if (cookieBanner) {
      cookieBanner.hidden = true;
    }
    document.body.classList.remove('cookie-open');
  }

  if (cookieBanner) {
    if (!readCookieConsent()) {
      cookieBanner.hidden = false;
      document.body.classList.add('cookie-open');
    }

    if (cookieAcceptBtn) {
      cookieAcceptBtn.addEventListener('click', function () {
        hideCookieBanner('accepted');
      });
    }

    if (cookieRejectBtn) {
      cookieRejectBtn.addEventListener('click', function () {
        hideCookieBanner('rejected');
      });
    }
  }
})();
