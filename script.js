/**
 * PARES — Interacciones (inspirado en manthra.ec)
 */
(() => {
  'use strict';

  const header = document.getElementById('site-header');
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');

  /* ---------- Header sticky ---------- */
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('sticky', window.scrollY > 44);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menú móvil ---------- */
  const closeMenu = () => {
    if (!menu || !toggle) return;
    menu.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  };
  const openMenu = () => {
    if (!menu || !toggle) return;
    menu.classList.add('open');
    toggle.classList.add('active');
    toggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  };
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.contains('open') ? closeMenu() : openMenu();
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
    let t;
    window.addEventListener('resize', () => {
      clearTimeout(t);
      t = setTimeout(() => { if (window.innerWidth > 900) closeMenu(); }, 100);
    });
  }

  /* ---------- Scroll suave + enlace activo ---------- */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const id = this.getAttribute('href');
      if (!id || id === '#') return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = header && header.classList.contains('sticky') ? header.offsetHeight : 20;
      const top = target.getBoundingClientRect().top + window.scrollY - offset + 2;
      window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' });
      history.pushState(null, '', id);
    });
  });

  const setActive = () => {
    const offset = (header ? header.offsetHeight : 0) + 180;
    let activeId = '';
    for (const s of sections) {
      if (window.scrollY + offset >= s.offsetTop) activeId = s.id;
    }
    navLinks.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + activeId));
  };
  window.addEventListener('scroll', setActive, { passive: true });
  setActive();

  /* ---------- Filtro de portafolio ---------- */
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.portfolio-card[data-cat]'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      cards.forEach((card) => {
        const show = cat === 'all' || card.dataset.cat === cat;
        card.hidden = !show;
      });
    });
  });

  /* ---------- Logos de clientes (confían en nuestro trabajo) ---------- */
  const marqueeTrack = document.getElementById('marquee-track');
  const clientLogos = [
    { src: 'assets/clientes/Colectivo_Agroecologico_gris.png', alt: 'Colectivo Agroecológico' },
    { src: 'assets/clientes/FIAN_Ecuador_gris.png', alt: 'FIAN Ecuador' },
    { src: 'assets/clientes/Futuro_Valdivia_gris.png', alt: 'Futuro Valdivia' },
    { src: 'assets/clientes/Maquita_gris.png', alt: 'Maquita' },
    { src: 'assets/clientes/ReAct_gris.png', alt: 'ReAct' }
  ];

  if (marqueeTrack) {
    const fragment = document.createDocumentFragment();
    [...clientLogos, ...clientLogos].forEach((logo) => {
      const fig = document.createElement('figure');
      fig.className = 'marquee-item';
      const img = document.createElement('img');
      img.src = logo.src;
      img.alt = logo.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      fig.appendChild(img);
      fragment.appendChild(fig);
    });
    marqueeTrack.appendChild(fragment);
  }

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let currentIndex = 0;
  let lastFocus = null;

  const getVisibleTriggers = () =>
    Array.from(document.querySelectorAll('.lightbox-trigger'))
      .filter((img) => img.getClientRects().length > 0);

  const showImage = (index) => {
    const visible = getVisibleTriggers();
    if (!visible.length) return;
    currentIndex = (index + visible.length) % visible.length;
    lightboxImg.src = visible[currentIndex].src;
    lightboxImg.alt = visible[currentIndex].alt || '';
  };

  const openLightbox = (index) => {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    showImage(index);
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  };
  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lightboxImg.src = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.lightbox-trigger');
    if (trigger) {
      const visible = getVisibleTriggers();
      const idx = visible.indexOf(trigger);
      openLightbox(idx >= 0 ? idx : 0);
    }
  });
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('lightbox-trigger')) {
      e.preventDefault();
      const visible = getVisibleTriggers();
      const idx = visible.indexOf(e.target);
      openLightbox(idx >= 0 ? idx : 0);
      return;
    }
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showImage(currentIndex + 1);
    if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxNext) lightboxNext.addEventListener('click', () => showImage(currentIndex + 1));
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => showImage(currentIndex - 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-figure')) closeLightbox();
    });
  }

  /* ---------- Reveal al hacer scroll ---------- */
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ---------- Contadores animados ---------- */
  const counters = Array.from(document.querySelectorAll('.stat-number[data-target]'));
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 1600;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => counterObserver.observe(c));
  } else {
    counters.forEach((c) => { c.textContent = c.dataset.target + (c.dataset.suffix || ''); });
  }

  /* ---------- Año del pie ---------- */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
