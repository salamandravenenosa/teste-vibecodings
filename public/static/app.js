/* =====================================
   VIBECODES - GSAP + ScrollTrigger
   Interactivity & Animations
   ===================================== */

(function () {
  'use strict';

  // ============ GSAP Setup ============
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  // ============ Hero floating dots ============
  function setupHeroDots() {
    const container = document.getElementById('hero-dots');
    if (!container) return;

    const colors = ['#a855f7', '#c084fc', '#8b5cf6'];
    const count = 24;
    for (let i = 0; i < count; i++) {
      const dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.left = Math.random() * 100 + '%';
      dot.style.top = Math.random() * 100 + '%';
      const size = 2 + Math.random() * 4;
      dot.style.width = size + 'px';
      dot.style.height = size + 'px';
      dot.style.background = colors[Math.floor(Math.random() * colors.length)];
      dot.style.boxShadow = `0 0 ${8 + size * 2}px ${dot.style.background}`;
      dot.style.opacity = (0.2 + Math.random() * 0.5).toString();
      container.appendChild(dot);

      if (typeof gsap !== 'undefined') {
        gsap.to(dot, {
          y: '+=' + (Math.random() * 80 - 40),
          x: '+=' + (Math.random() * 80 - 40),
          duration: 6 + Math.random() * 6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: Math.random() * 2,
        });
      }
    }
  }

  // ============ Reveal on Scroll ============
  function setupReveal() {
    const els = document.querySelectorAll('.reveal');
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      els.forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          }
        );
      });
    } else {
      // Fallback intersection observer
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      els.forEach((el) => io.observe(el));
    }
  }

  // ============ Header on scroll ============
  function setupHeader() {
    const header = document.getElementById('site-header');
    if (!header) return;
    let lastY = 0;
    window.addEventListener(
      'scroll',
      () => {
        const y = window.scrollY;
        if (y > 30) {
          header.style.background = 'rgba(0,0,0,0.85)';
          header.style.borderBottomColor = 'rgba(168,85,247,0.15)';
        } else {
          header.style.background = 'rgba(0,0,0,0.6)';
          header.style.borderBottomColor = 'rgba(255,255,255,0.05)';
        }
        lastY = y;
      },
      { passive: true }
    );
  }

  // ============ Theme Toggle ============
  function setupTheme() {
    const buttons = document.querySelectorAll('.theme-toggle button');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const theme = btn.dataset.theme;
        document.documentElement.dataset.theme = theme || 'dark';
        // Subtle pulse animation
        if (typeof gsap !== 'undefined') {
          gsap.fromTo(
            btn,
            { scale: 0.85 },
            { scale: 1, duration: 0.4, ease: 'back.out(2)' }
          );
        }
      });
    });
  }

  // ============ Issue card mouse glow ============
  function setupCardGlow() {
    document.querySelectorAll('.issue-card, .price-card, .testimonial-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', x + '%');
        card.style.setProperty('--my', y + '%');
      });
    });
  }

  // ============ Counter animation (PageSpeed score) ============
  function setupCounter() {
    const counter = document.querySelector('.speed-score');
    if (!counter || typeof gsap === 'undefined') return;
    const target = parseInt(counter.dataset.target || '98', 10);
    const obj = { val: 0 };
    ScrollTrigger.create({
      trigger: counter,
      start: 'top 80%',
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            counter.textContent = Math.round(obj.val);
          },
        });
      },
    });
  }

  // ============ Blueprint cells random pulse ============
  function setupBlueprint() {
    const cells = document.querySelectorAll('.blueprint-cell');
    if (!cells.length) return;
    setInterval(() => {
      cells.forEach((c) => c.classList.remove('active'));
      const pickCount = 3 + Math.floor(Math.random() * 3);
      const idxs = new Set();
      while (idxs.size < pickCount) {
        idxs.add(Math.floor(Math.random() * cells.length));
      }
      idxs.forEach((i) => cells[i].classList.add('active'));
    }, 2200);
  }

  // ============ Hero parallax ============
  function setupHeroParallax() {
    if (typeof gsap === 'undefined') return;
    const spot = document.querySelector('.hero-spotlight');
    const grid = document.querySelector('.hero-grid-bg');
    if (spot) {
      gsap.to(spot, {
        y: 150,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
    if (grid) {
      gsap.to(grid, {
        y: 80,
        opacity: 0.3,
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  }

  // ============ Hero entrance (staggered) ============
  function setupHeroEntrance() {
    if (typeof gsap === 'undefined') return;
    const elements = document.querySelectorAll('.hero .reveal');
    gsap.set(elements, { opacity: 0, y: 30 });
    gsap.to(elements, {
      opacity: 1,
      y: 0,
      duration: 1.1,
      stagger: 0.12,
      ease: 'power3.out',
      delay: 0.2,
    });
  }

  // ============ Smooth scroll for anchors ============
  function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // ============ Magic border angle animation ============
  function setupMagicBorders() {
    // Already handled by CSS @property animation. Just ensure GPU layer.
    document.querySelectorAll('.magic-border').forEach((el) => {
      el.style.willChange = 'transform';
    });
  }

  // ============ FAQ accordion smooth ============
  function setupFAQ() {
    document.querySelectorAll('.faq-item').forEach((item) => {
      item.addEventListener('toggle', () => {
        if (item.open && typeof gsap !== 'undefined') {
          const content = item.querySelector('.faq-content');
          if (content) {
            gsap.fromTo(
              content,
              { opacity: 0, y: -8 },
              { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }
            );
          }
        }
      });
    });
  }

  // ============ Init ============
  function init() {
    setupHeader();
    setupHeroDots();
    setupHeroEntrance();
    setupHeroParallax();
    setupReveal();
    setupCounter();
    setupCardGlow();
    setupBlueprint();
    setupTheme();
    setupSmoothScroll();
    setupMagicBorders();
    setupFAQ();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
