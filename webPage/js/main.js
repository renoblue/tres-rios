
/* ============================================================
   1. CURSOR
============================================================ */
(() => {
  const cursor = document.getElementById('cursor');
  const cursorRing = document.getElementById('cursorRing');

  document.addEventListener('mousemove', ({ clientX, clientY }) => {
    cursor.style.left = `${clientX - 4}px`;
    cursor.style.top = `${clientY - 4}px`;
    cursorRing.style.left = `${clientX - 16}px`;
    cursorRing.style.top = `${clientY - 16}px`;
  });

  document.querySelectorAll('a, button, .service-card, .gallery-item, .testimonial-card')
    .forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorRing.style.transform = 'scale(1.9)';
        cursorRing.style.borderColor = 'var(--blue-mid)';
        cursorRing.style.opacity = '0.8';
      });
      el.addEventListener('mouseleave', () => {
        cursorRing.style.transform = 'scale(1)';
        cursorRing.style.borderColor = 'var(--gold)';
        cursorRing.style.opacity = '0.5';
      });
    });
})();

/* ============================================================
   2. NAVBAR DUAL
============================================================ */
(() => {
  const navbar = document.getElementById('navbar');
  const hero = document.getElementById('hero');

  window.addEventListener('scroll', () => {
    const threshold = hero ? hero.offsetHeight * 0.6 : 400;
    navbar.classList.toggle('scrolled', window.scrollY > threshold);
  });

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  const closeMenu = () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') && !navbar.contains(e.target)) {
      closeMenu();
    }
  });
  window.closeMenu = closeMenu;
})();

/* ============================================================
   3. HERO SLIDER
============================================================ */
(() => {
  const slides = document.querySelectorAll('.hero-slide');
  let current = 0;
  let interval;

  const goToSlide = (index) => {
    slides[current].classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
  };

  const start = () => {
    interval = setInterval(() => goToSlide(current + 1), 3500);
  };

  const reset = () => {
    clearInterval(interval);
    start();
  };

  start();

  window.goToSlide = (index) => {
    goToSlide(index);
    reset();
  };
})();

/* ============================================================
   4. REVEAL ON SCROLL
============================================================ */
(() => {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add('visible');
          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
})();

/* ============================================================
   5. SISTEMA DE IDIOMAS
============================================================ */
(() => {
  let currentLang = 'es';

  const setLang = (lang) => {
    currentLang = lang;
    document.getElementById('btn-es').classList.toggle('active', lang === 'es');
    document.getElementById('btn-en').classList.toggle('active', lang === 'en');
    document.querySelectorAll(`[data-${lang}]`).forEach(el => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });
    document.documentElement.lang = lang;

    const textarea = document.querySelector('textarea');
    if (textarea) {
      textarea.placeholder = lang === 'es'
        ? 'Cuéntanos sobre tu aventura ideal...'
        : 'Tell us about your ideal adventure...';
    }
  };

  window.setLang = setLang;
  window.currentLang = () => currentLang;
})();

/* ============================================================
   6. CARRUSEL DE TESTIMONIOS
============================================================ */
(() => {
  const cards = document.querySelectorAll('.testimonial-card');
  const dots = document.querySelectorAll('#testimDots .dot');
  let current = 0;

  const goToTestim = (index) => {
    cards[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (index + cards.length) % cards.length;
    cards[current].classList.add('active');
    dots[current].classList.add('active');
  };

  document.getElementById('testimPrev').addEventListener('click', () => goToTestim(current - 1));
  document.getElementById('testimNext').addEventListener('click', () => goToTestim(current + 1));
  setInterval(() => goToTestim(current + 1), 5000);

  window.goToTestim = goToTestim;
})();

/* ============================================================
   7. FORMULARIO
============================================================ */
(() => {
  const form = document.getElementById('contactForm');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const span = btn.querySelector('span');
    const orig = span.textContent;

    span.textContent = window.currentLang() === 'es' ? '✓ ¡Mensaje enviado!' : '✓ Message sent!';
    btn.disabled = true;

    setTimeout(() => {
      span.textContent = orig;
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
})();

/* ============================================================
   8. LIGHTBOX — Galería
============================================================ */
(() => {
  const lightbox = document.getElementById('lightbox');
  const img = document.getElementById('lightboxImg');
  const counter = document.getElementById('lightboxCounter');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');

  let images = [];
  let current = 0;

  const buildList = () => {
    images = [...document.querySelectorAll('.gallery-item img')]
      .map(el => ({ src: el.src, alt: el.alt || '' }));
  };

  const show = () => {
    img.src = images[current].src;
    img.alt = images[current].alt;
    counter.textContent = `${current + 1} / ${images.length}`;
  };

  const open = (index) => {
    buildList();
    if (!images.length) return;
    current = index;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    show();
  };

  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const prev = () => {
    current = (current - 1 + images.length) % images.length; show();
  };

  const next = () => {
    current = (current + 1) % images.length; show();
  };

  document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.style.cursor = 'zoom-in';
    item.addEventListener('click', () => open(index));
  });

  closeBtn.addEventListener('click', close);
  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    const actions = { Escape: close, ArrowLeft: prev, ArrowRight: next };
    actions[e.key]?.();
  });
})();

/* ============================================================
   9. CARRUSEL DE FLYERS + VISOR
============================================================ */
(() => {
  const carousel = document.getElementById('flyersCarousel');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  const dotsWrap = document.getElementById('carouselDots');
  const viewer = document.getElementById('flyerViewer');
  const viewerImg = document.getElementById('flyerViewerImg');
  const viewerClose = document.getElementById('flyerViewerClose');
  const slides = [...document.querySelectorAll('.flyer-slide')];

  // ── Dots ────────────────────────────────────────────────
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Flyer ${i + 1}`);
    dot.addEventListener('click', () => scrollTo(i));
    dotsWrap.appendChild(dot);
  });

  const updateDots = () => {
    const index = getCurrentIndex();
    dotsWrap.querySelectorAll('.dot').forEach((d, i) => {
      d.classList.toggle('active', i === index);
    });
  };

  // ── Scroll helpers ───────────────────────────────────────
  const getSlideWidth = () => slides[0]?.offsetWidth + 19 || 340; // ancho + gap

  const getCurrentIndex = () => {
    const slideW = getSlideWidth();
    const index = Math.round(carousel.scrollLeft / slideW);
    // Clamp para evitar que exceda los límites
    return Math.max(0, Math.min(index, slides.length - 1));
  };

  const scrollTo = (index) => {
    carousel.scrollTo({ left: index * getSlideWidth(), behavior: 'smooth' });
  };

  // ── Flechas con loop circular ────────────────────────────
  prevBtn.addEventListener('click', () => {
    const index = getCurrentIndex();
    scrollTo(index <= 0 ? slides.length - 1 : index - 1);
  });

  nextBtn.addEventListener('click', () => {
    const index = getCurrentIndex();
    const atEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 5;
    scrollTo(atEnd ? 0 : index + 1);
  });

  // Actualiza dots y flechas al hacer scroll
  carousel.addEventListener('scroll', () => {
    updateDots();
  }, { passive: true });

  // ── Visor fullscreen ─────────────────────────────────────
  const openViewer = (src, alt) => {
    viewerImg.src = src;
    viewerImg.alt = alt || '';
    viewer.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeViewer = () => {
    viewer.classList.remove('open');
    document.body.style.overflow = '';
    viewerImg.src = '';
  };

  document.querySelectorAll('.flyer-card-img').forEach(cardImg => {
    cardImg.addEventListener('click', () => {
      const img = cardImg.querySelector('img');
      openViewer(img.src, img.alt);
    });
  });

  viewerClose.addEventListener('click', closeViewer);
  viewer.addEventListener('click', e => { if (e.target === viewer) closeViewer(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && viewer.classList.contains('open')) closeViewer();
  });

  // ── Init ─────────────────────────────────────────────────
  updateDots();
})();