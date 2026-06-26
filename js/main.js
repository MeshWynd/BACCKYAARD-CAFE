/* ============================================
   Backyard Café — Shared Behaviour
   ============================================ */

// ---------- Loading screen ----------
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 900);
  }
});

document.addEventListener('DOMContentLoaded', () => {

  // Loader letter animation
  const markSpans = document.querySelectorAll('.loader-mark span');
  if (window.gsap) {
    gsap.to(markSpans, {
      opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'power3.out', delay: 0.2
    });
  }

  // ---------- Sticky header ----------
  const header = document.querySelector('header.site-header');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // ---------- Mobile nav ----------
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
  }

  // ---------- Theme toggle ----------
  const themeToggle = document.querySelector('.theme-toggle');
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('backyard-theme');
  if (savedTheme) root.setAttribute('data-theme', savedTheme);
  const setIcon = () => {
    if (!themeToggle) return;
    themeToggle.innerHTML = root.getAttribute('data-theme') === 'light'
      ? '<i class="fa-solid fa-moon"></i>' : '<i class="fa-solid fa-sun"></i>';
  };
  setIcon();
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') === 'light' ? '' : 'light';
      if (current) root.setAttribute('data-theme', current); else root.removeAttribute('data-theme');
      localStorage.setItem('backyard-theme', current);
      setIcon();
    });
  }

  // ---------- Floating coffee beans ----------
  const beanField = document.querySelector('.bean-field');
  if (beanField) {
    for (let i = 0; i < 14; i++) {
      const b = document.createElement('div');
      b.className = 'bean';
      b.style.left = Math.random() * 100 + 'vw';
      b.style.animationDuration = (14 + Math.random() * 16) + 's';
      b.style.animationDelay = (Math.random() * -20) + 's';
      b.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
      beanField.appendChild(b);
    }
  }

  // ---------- Custom cursor ----------
  if (window.matchMedia('(min-width: 900px)').matches) {
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);
    let mx = 0, my = 0, rx = 0, ry = 0;
    window.addEventListener('mousemove', e => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
    });
    const animateRing = () => {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
      requestAnimationFrame(animateRing);
    };
    animateRing();
    document.querySelectorAll('a, button, .dish-card, .menu-item, .masonry .item').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('active'));
      el.addEventListener('mouseleave', () => ring.classList.remove('active'));
    });
  }

  // ---------- Scroll reveal ----------
  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // ---------- Animated counters ----------
  const counters = document.querySelectorAll('[data-counter]');
  const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.counter, 10);
        let cur = 0;
        const step = Math.max(1, Math.ceil(target / 60));
        const tick = () => {
          cur += step;
          if (cur >= target) { el.textContent = target.toLocaleString(); return; }
          el.textContent = cur.toLocaleString();
          requestAnimationFrame(tick);
        };
        tick();
        counterIO.unobserve(el);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(el => counterIO.observe(el));

  // ---------- GSAP hero parallax ----------
  if (window.gsap) {
    gsap.to('.hero-orb.o1', { y: 60, duration: 6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.hero-orb.o2', { y: -40, duration: 7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.hero-float.f1', { y: -14, duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.hero-float.f2', { y: 14, duration: 3.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });

    document.querySelectorAll('.hero h1, .hero p.lede, .hero-ctas, .hero-stats').forEach((el, i) => {
      gsap.from(el, { opacity: 0, y: 30, duration: 0.9, delay: 0.3 + i * 0.12, ease: 'power3.out' });
    });
    gsap.from('.hero-visual', { opacity: 0, scale: 0.92, duration: 1, delay: 0.4, ease: 'power3.out' });
  }

  // ---------- Swiper testimonials ----------
  if (window.Swiper && document.querySelector('.testi-swiper')) {
    new Swiper('.testi-swiper', {
      loop: true,
      autoplay: { delay: 4500, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      speed: 700,
    });
  }

  // ---------- Menu filtering ----------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuItems = document.querySelectorAll('.menu-item');
  if (filterBtns.length && menuItems.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.filter;
        menuItems.forEach(item => {
          const show = cat === 'all' || item.dataset.cat === cat;
          if (window.gsap) {
            gsap.to(item, {
              opacity: show ? 1 : 0,
              scale: show ? 1 : 0.9,
              duration: 0.3,
              onStart: () => { if (show) item.style.display = 'flex'; },
              onComplete: () => { if (!show) item.style.display = 'none'; }
            });
          } else {
            item.style.display = show ? 'flex' : 'none';
          }
        });
      });
    });
  }

  // ---------- Lightbox (gallery page) ----------
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const galleryImgs = Array.from(document.querySelectorAll('.masonry .item img'));
    const lbImg = lightbox.querySelector('img');
    let idx = 0;
    const open = (i) => { idx = i; lbImg.src = galleryImgs[idx].src; lightbox.classList.add('open'); };
    document.querySelectorAll('.masonry .item').forEach((el, i) => {
      el.addEventListener('click', () => open(i));
    });
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.querySelector('.prev').addEventListener('click', () => open((idx - 1 + galleryImgs.length) % galleryImgs.length));
    lightbox.querySelector('.next').addEventListener('click', () => open((idx + 1) % galleryImgs.length));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });
  }

  // ---------- Contact form validation ----------
  const form = document.querySelector('#reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      form.querySelectorAll('[required]').forEach(input => {
        const field = input.closest('.field');
        if (!input.value.trim() || (input.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value))) {
          field.classList.add('invalid');
          valid = false;
        } else {
          field.classList.remove('invalid');
        }
      });
      const successMsg = document.querySelector('.success-msg');
      if (valid) {
        form.reset();
        successMsg.classList.add('show');
        setTimeout(() => successMsg.classList.remove('show'), 5000);
      }
    });
    form.querySelectorAll('input, select, textarea').forEach(input => {
      input.addEventListener('input', () => input.closest('.field').classList.remove('invalid'));
    });
  }

  // ---------- Newsletter form ----------
  const newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = newsletterForm.querySelector('button');
      const original = btn.textContent;
      btn.textContent = 'Subscribed ✓';
      newsletterForm.querySelector('input').value = '';
      setTimeout(() => btn.textContent = original, 2500);
    });
  }

  // ---------- Active nav link ----------
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });

});
