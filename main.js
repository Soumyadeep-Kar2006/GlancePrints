gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {

  // ========================
  // THEME TOGGLE
  // ========================
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  const savedTheme = localStorage.getItem('glance-theme') || 'light';
  html.setAttribute('data-theme', savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('glance-theme', next);
  });

  // ========================
  // NAVBAR
  // ========================
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    if (sy > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    lastScroll = sy;
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('open');
    document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
  });

  document.querySelectorAll('.nav-link, .nav-cta-btn').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('active');
      navMenu.classList.remove('open');
      document.body.style.overflow = '';
    });
  });

  // ========================
  // HERO ANIMATIONS (GSAP)
  // ========================
  const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  heroTl
    .from('.hero-badge', { opacity: 0, y: 20, duration: 0.6 })
    .from('.hero-title .hero-line span', {
      opacity: 0,
      y: 80,
      duration: 0.9,
      stagger: 0.15,
    }, '-=0.3')
    .from('.hero-sub', { opacity: 0, y: 20, duration: 0.6 }, '-=0.5')
    .from('.hero-actions .btn', { opacity: 0, y: 20, duration: 0.5, stagger: 0.1 }, '-=0.3')
    .from('.hero-stats', { opacity: 0, y: 20, duration: 0.5 }, '-=0.2')
    .from('.hero-stat', { opacity: 0, y: 15, duration: 0.4, stagger: 0.08 }, '-=0.2');

  // ========================
  // MAGNETIC BUTTONS
  // ========================
  document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
    });
    btn.addEventListener('mouseleave', () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.4, ease: 'power2.out' });
    });
  });

  // ========================
  // SCROLL REVEAL
  // ========================
  function setupReveal(selector) {
    const els = document.querySelectorAll(selector);
    els.forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        onEnter: () => el.classList.add('visible'),
        once: true,
      });
    });
  }

  setupReveal('.reveal');

  // Staggered reveals with delay from data-delay
  document.querySelectorAll('[data-delay]').forEach(el => {
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      onEnter: () => {
        const delay = parseInt(el.dataset.delay) * 0.08;
        gsap.delayedCall(delay, () => el.classList.add('visible'));
      },
      once: true,
    });
  });

  // ========================
  // SERVICE CARDS HOVER
  // ========================
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      gsap.to(card, {
        rotateX: y * -4,
        rotateY: x * 4,
        duration: 0.4,
        ease: 'power2.out',
      });
      gsap.to(card.querySelector('.service-card-glow'), {
        x: x * 20,
        y: y * 20,
        duration: 0.4,
        ease: 'power2.out',
      });
    });
    card.addEventListener('mouseleave', () => {
      gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.4, ease: 'power2.out' });
      gsap.to(card.querySelector('.service-card-glow'), { x: 0, y: 0, duration: 0.4, ease: 'power2.out' });
    });
  });

  // ========================
  // STAT COUNTERS (About)
  // ========================
  function animateCounter(el, target) {
    let current = 0;
    const duration = 2000;
    const step = Math.max(1, Math.floor(target / 60));
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      current = Math.floor(eased * target);
      el.textContent = current.toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  document.querySelectorAll('.about-stat').forEach(stat => {
    const numEl = stat.querySelector('.about-stat-num');
    const target = parseInt(stat.dataset.count) || 0;
    ScrollTrigger.create({
      trigger: stat,
      start: 'top 90%',
      onEnter: () => animateCounter(numEl, target),
      once: true,
    });
  });

  // ========================
  // FAQ ACCORDION
  // ========================
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item.active').forEach(active => {
        active.classList.remove('active');
        active.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // ========================
  // CONTACT FORM
  // ========================
  const form = document.getElementById('quoteForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const orig = btn.innerHTML;
      btn.innerHTML = '<span>Sending...</span>';
      btn.disabled = true;

      const data = {
        name: document.getElementById('formName').value,
        email: document.getElementById('formEmail').value,
        phone: document.getElementById('formPhone').value,
        service: document.getElementById('formService').value,
        quantity: document.getElementById('formQuantity').value,
        message: document.getElementById('formMessage').value,
      };

      const waMsg = encodeURIComponent(
        `Hello Glance Print! I'd like a quote.\n\nName: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\nQuantity: ${data.quantity || 'N/A'}\n\nMessage: ${data.message}`
      );

      setTimeout(() => {
        btn.innerHTML = orig;
        btn.disabled = false;
        window.open(`https://wa.me/919830300213?text=${waMsg}`, '_blank');
        form.reset();
      }, 800);
    });
  }

  // ========================
  // GOOGLE REVIEWS CAROUSEL (auto-scroll on mobile)
  // ========================
  const reviewsGrid = document.querySelector('.reviews-grid');
  if (reviewsGrid && window.innerWidth <= 768) {
    let scrollAmount = 0;
    const scrollStep = 1;
    let scrollInterval;

    function startAutoScroll() {
      scrollInterval = setInterval(() => {
        scrollAmount += scrollStep;
        if (scrollAmount >= reviewsGrid.scrollWidth - reviewsGrid.clientWidth) {
          scrollAmount = 0;
        }
        reviewsGrid.scrollTo({ left: scrollAmount, behavior: 'auto' });
      }, 40);
    }

    function stopAutoScroll() {
      clearInterval(scrollInterval);
    }

    startAutoScroll();
    reviewsGrid.addEventListener('mouseenter', stopAutoScroll);
    reviewsGrid.addEventListener('mouseleave', startAutoScroll);
    reviewsGrid.addEventListener('touchstart', stopAutoScroll);
    reviewsGrid.addEventListener('touchend', startAutoScroll);
  }

  // ========================
  // SMOOTH ANCHOR SCROLL
  // ========================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // ========================
  // GALLERY CAROUSEL
  // ========================
  const track = document.getElementById('galleryTrack');
  const labelEl = document.getElementById('galleryCardLabel');
  if (track) {
    const cards = Array.from(track.children);
    const total = cards.length;
    let centerIdx = 0;
    let isHovered = false;
    let autoTimer = null;
    let startX = 0;
    let currentX = 0;
    let isDragging = false;

    function carouselLayout() {
      const cw = track.closest('.gallery-carousel').offsetWidth;
      const vw = window.innerWidth;
      let cardW, visible, spacing;
      var centerScale = 1.22;

      if (vw <= 768) {
        cardW = Math.min(cw * 0.65, 240);
        visible = 3;
        spacing = cardW * 0.55;
        centerScale = 1.1;
      } else if (vw <= 1024) {
        cardW = 240;
        visible = 3;
        spacing = cardW * 0.82;
      } else {
        cardW = 280;
        visible = 5;
        spacing = cardW * 0.85;
      }

      const half = Math.floor(total / 2);
      const centerX = cw / 2;

      cards.forEach((card, i) => {
        let diff = i - centerIdx;
        if (diff > half) diff -= total;
        if (diff < -half) diff += total;

        const abs = Math.abs(diff);
        let x, sc, yOff, z, op;

        if (diff === 0) {
          x = centerX;
          sc = centerScale;
          yOff = -18;
          z = 10;
          op = 1;
        } else if (abs === 1) {
          x = centerX + Math.sign(diff) * spacing;
          sc = vw <= 768 ? 0.7 : 0.86;
          yOff = 0;
          z = 5;
          op = vw <= 768 ? 0.5 : 0.92;
        } else if (abs === 2 && visible >= 5) {
          x = centerX + Math.sign(diff) * spacing * 2;
          sc = 0.68;
          yOff = 0;
          z = 1;
          op = 0.75;
        } else {
          x = centerX + Math.sign(diff) * spacing * 3;
          sc = 0.5;
          yOff = 0;
          z = 0;
          op = 0;
        }

        const tx = x - cardW / 2;
        card.style.width = cardW + 'px';
        card.style.setProperty('--tx', tx + 'px');
        card.style.setProperty('--ty', yOff + 'px');
        card.style.setProperty('--sc', sc);
        card.style.zIndex = z;
        card.style.opacity = op;
        card.style.pointerEvents = diff === 0 ? 'auto' : 'none';
      });

      if (labelEl) {
        labelEl.textContent = cards[centerIdx].dataset.label || '';
        labelEl.style.animation = 'none';
        requestAnimationFrame(() => { labelEl.style.animation = 'labelFade 0.4s ease forwards'; });
      }
    }

    function slideTo(idx) {
      centerIdx = ((idx % total) + total) % total;
      carouselLayout();
    }

    function slideNext() { slideTo(centerIdx + 1); }
    function slidePrev() { slideTo(centerIdx - 1); }

    function startAuto() {
      stopAuto();
      autoTimer = setInterval(() => { if (!isHovered) slideNext(); }, 3500);
    }

    function stopAuto() {
      if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
    }

    const container = track.closest('.gallery-carousel');

    container.addEventListener('mouseenter', () => { isHovered = true; });
    container.addEventListener('mouseleave', () => { isHovered = false; });

    container.addEventListener('mousedown', e => {
      isDragging = true;
      startX = e.clientX;
      currentX = e.clientX;
      container.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', e => {
      if (!isDragging) return;
      currentX = e.clientX;
    });

    window.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      container.style.cursor = 'grab';
      const dx = currentX - startX;
      if (Math.abs(dx) > 60) {
        if (dx > 0) slidePrev();
        else slideNext();
      }
    });

    container.addEventListener('touchstart', e => {
      isDragging = true;
      startX = e.touches[0].clientX;
      currentX = e.touches[0].clientX;
    }, { passive: true });

    container.addEventListener('touchmove', e => {
      if (!isDragging) return;
      currentX = e.touches[0].clientX;
    }, { passive: true });

    container.addEventListener('touchend', () => {
      if (!isDragging) return;
      isDragging = false;
      const dx = currentX - startX;
      if (Math.abs(dx) > 50) {
        if (dx > 0) slidePrev();
        else slideNext();
      }
    });

    container.querySelector('.gallery-arrow--prev').addEventListener('click', slidePrev);
    container.querySelector('.gallery-arrow--next').addEventListener('click', slideNext);

    carouselLayout();
    startAuto();
    window.addEventListener('resize', carouselLayout);
  }

  // ========================
  // LIGHTBOX
  // ========================
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxLabel = document.getElementById('lightboxLabel');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxOverlay = document.getElementById('lightboxOverlay');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const galleryCards = document.querySelectorAll('.gallery-card');

  let currentIdx = 0;
  const galleryImgs = Array.from(galleryCards).map(card => {
    const img = card.querySelector('img');
    return { src: img ? img.src : '', label: card.dataset.label || '' };
  });

  function openLightbox(idx) {
    currentIdx = idx;
    const item = galleryImgs[currentIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.label;
    lightboxLabel.textContent = item.label;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  function prevImage() {
    currentIdx = (currentIdx - 1 + galleryImgs.length) % galleryImgs.length;
    const item = galleryImgs[currentIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.label;
    lightboxLabel.textContent = item.label;
  }

  function nextImage() {
    currentIdx = (currentIdx + 1) % galleryImgs.length;
    const item = galleryImgs[currentIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.label;
    lightboxLabel.textContent = item.label;
  }

  galleryCards.forEach((card, i) => {
    card.addEventListener('click', () => openLightbox(i));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxOverlay.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', prevImage);
  lightboxNext.addEventListener('click', nextImage);

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

});
