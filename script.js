/* =========================================================
   SYED AYAN HUSSAIN SHAH — PORTFOLIO SCRIPT
   Vanilla JS only — no dependencies, no frameworks.
   ========================================================= */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------
     1. LOADING SCREEN
     Hides the loader once the window has fully loaded, with a
     minimum display time so it doesn't just flash on fast loads.
  --------------------------------------------------------- */
  const initLoader = () => {
    const loader = document.getElementById('loader');
    if (!loader) return;

    const MIN_DISPLAY_MS = 900;
    const start = Date.now();

    const hideLoader = () => {
      const elapsed = Date.now() - start;
      const wait = Math.max(0, MIN_DISPLAY_MS - elapsed);
      setTimeout(() => {
        loader.classList.add('loaded');
        document.body.style.overflow = '';
      }, wait);
    };

    document.body.style.overflow = 'hidden';

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', hideLoader);
      // Fallback in case 'load' is delayed by slow external assets
      setTimeout(hideLoader, 3500);
    }
  };

  /* ---------------------------------------------------------
     2. CUSTOM CURSOR / MOUSE GLOW
     A soft radial glow and a small dot follow the pointer.
     Disabled automatically on touch devices via CSS.
  --------------------------------------------------------- */
  const initCursorGlow = () => {
    const glow = document.getElementById('cursorGlow');
    const dot = document.getElementById('cursorDot');
    if (!glow || !dot || prefersReducedMotion) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    // Smoothly lerp the larger glow toward the cursor for a soft trailing feel
    const animateGlow = () => {
      glowX += (mouseX - glowX) * 0.09;
      glowY += (mouseY - glowY) * 0.09;
      glow.style.left = `${glowX}px`;
      glow.style.top = `${glowY}px`;
      requestAnimationFrame(animateGlow);
    };
    requestAnimationFrame(animateGlow);

    // Grow the dot slightly on interactive elements
    const interactiveEls = document.querySelectorAll('a, button, input, textarea');
    interactiveEls.forEach((el) => {
      el.addEventListener('mouseenter', () => (dot.style.transform = 'translate(-50%, -50%) scale(2.2)'));
      el.addEventListener('mouseleave', () => (dot.style.transform = 'translate(-50%, -50%) scale(1)'));
    });
  };

  /* ---------------------------------------------------------
     3. HEADER SCROLL STATE + ACTIVE NAV LINK
  --------------------------------------------------------- */
  const initHeader = () => {
    const header = document.getElementById('header');
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  };

  const initActiveNavLink = () => {
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  };

  /* ---------------------------------------------------------
     4. MOBILE NAV TOGGLE
  --------------------------------------------------------- */
  const initMobileNav = () => {
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');
    if (!toggle || !menu) return;

    const closeMenu = () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    menu.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  };

  /* ---------------------------------------------------------
     5. TYPING EFFECT (Hero role text)
  --------------------------------------------------------- */
  const initTypingEffect = () => {
    const el = document.getElementById('typingText');
    if (!el) return;

    const words = ['responsive websites.', 'creative graphics.', 'engaging videos.'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const TYPE_SPEED = 65;
    const DELETE_SPEED = 35;
    const PAUSE_AFTER_TYPE = 1500;
    const PAUSE_AFTER_DELETE = 400;

    if (prefersReducedMotion) {
      el.textContent = words[0];
      return;
    }

    const tick = () => {
      const currentWord = words[wordIndex];

      if (!isDeleting) {
        charIndex++;
        el.textContent = currentWord.slice(0, charIndex);
        if (charIndex === currentWord.length) {
          isDeleting = true;
          setTimeout(tick, PAUSE_AFTER_TYPE);
          return;
        }
        setTimeout(tick, TYPE_SPEED);
      } else {
        charIndex--;
        el.textContent = currentWord.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          setTimeout(tick, PAUSE_AFTER_DELETE);
          return;
        }
        setTimeout(tick, DELETE_SPEED);
      }
    };

    setTimeout(tick, 600);
  };

  /* ---------------------------------------------------------
     6. SCROLL REVEAL (fade-up / fade-left / scale)
     Uses IntersectionObserver so it's cheap and only runs once
     per element for performance.
  --------------------------------------------------------- */
  const initScrollReveal = () => {
    const targets = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-scale');
    if (!targets.length) return;

    if (prefersReducedMotion) {
      targets.forEach((t) => t.classList.add('in-view'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
    );

    targets.forEach((t) => observer.observe(t));
  };

  /* ---------------------------------------------------------
     7. ANIMATED SKILL BARS
     Fills each bar to its data-width once it scrolls into view.
  --------------------------------------------------------- */
  const initSkillBars = () => {
    const bars = document.querySelectorAll('.skill-bar-fill');
    if (!bars.length) return;

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.getAttribute('data-width') || '0';
            requestAnimationFrame(() => {
              bar.style.width = `${width}%`;
            });
            obs.unobserve(bar);
          }
        });
      },
      { threshold: 0.4 }
    );

    bars.forEach((bar) => observer.observe(bar));
  };

  /* ---------------------------------------------------------
     8. MAGNETIC BUTTONS
     Buttons subtly follow the cursor within their bounds,
     snapping back on mouse leave.
  --------------------------------------------------------- */
  const initMagneticButtons = () => {
    if (prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;

    const magnets = document.querySelectorAll('.magnetic');
    const STRENGTH = 0.35;

    magnets.forEach((magnet) => {
      magnet.addEventListener('mousemove', (e) => {
        const rect = magnet.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        magnet.style.transform = `translate(${x * STRENGTH}px, ${y * STRENGTH}px)`;
      });

      magnet.addEventListener('mouseleave', () => {
        magnet.style.transform = 'translate(0, 0)';
      });
    });
  };

  /* ---------------------------------------------------------
     9. 3D TILT CARDS
     Cards rotate subtly toward the cursor for a premium,
     tactile feel. Skipped on touch devices.
  --------------------------------------------------------- */
  const initTiltCards = () => {
    if (prefersReducedMotion || window.matchMedia('(hover: none)').matches) return;

    const cards = document.querySelectorAll('.tilt-card');
    const MAX_TILT = 8;

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const tiltX = (py - 0.5) * -MAX_TILT * 2;
        const tiltY = (px - 0.5) * MAX_TILT * 2;
        card.style.transform = `perspective(900px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateY(0)';
      });
    });
  };

  /* ---------------------------------------------------------
     10. BACK TO TOP BUTTON
  --------------------------------------------------------- */
  const initBackToTop = () => {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener(
      'scroll',
      () => {
        btn.classList.toggle('visible', window.scrollY > 600);
      },
      { passive: true }
    );

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    });
  };

  /* ---------------------------------------------------------
     11. CONTACT FORM VALIDATION
     Simple client-side validation with inline error messages.
     No backend is wired up (static site), so on success we show
     a confirmation message and reset the form.
  --------------------------------------------------------- */
  const initContactForm = () => {
    const form = document.getElementById('contactForm');
    const successEl = document.getElementById('formSuccess');
    if (!form) return;

    const validators = {
      name: (v) => v.trim().length >= 2 || 'Please enter your name.',
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Please enter a valid email address.',
      subject: (v) => v.trim().length >= 3 || 'Please enter a subject.',
      message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.',
    };

    const setError = (field, message) => {
      const group = field.closest('.form-group');
      const errorEl = form.querySelector(`[data-error-for="${field.name}"]`);
      if (group) group.classList.toggle('error', Boolean(message));
      if (errorEl) errorEl.textContent = message || '';
    };

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      successEl.textContent = '';
      let isValid = true;

      Object.keys(validators).forEach((name) => {
        const field = form.elements[name];
        if (!field) return;
        const result = validators[name](field.value);
        if (result !== true) {
          setError(field, result);
          isValid = false;
        } else {
          setError(field, '');
        }
      });

      if (isValid) {
        successEl.textContent = "Thanks for reaching out! I'll get back to you as soon as possible.";
        form.reset();
      } else {
        successEl.textContent = '';
      }
    });

    // Clear error state as the user types
    Object.keys(validators).forEach((name) => {
      const field = form.elements[name];
      if (!field) return;
      field.addEventListener('input', () => setError(field, ''));
    });
  };

  /* ---------------------------------------------------------
     12. ANIMATED CANVAS BACKGROUND (Hero)
     Lightweight particle network suggesting "connections" —
     nodes drift and link when close, echoing how development,
     design and video connect in the work itself.
  --------------------------------------------------------- */
  const initHeroCanvas = () => {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    let width, height, particles;
    const COLORS = ['rgba(124, 58, 237, 0.7)', 'rgba(0, 229, 255, 0.7)'];

    const PARTICLE_COUNT = window.innerWidth < 768 ? 26 : 55;
    const LINK_DISTANCE = 130;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = canvas.width = rect.width;
      height = canvas.height = rect.height;
    };

    const createParticles = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.6 + 1,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < LINK_DISTANCE) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - dist / LINK_DISTANCE)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(step);
    };

    resize();
    createParticles();
    requestAnimationFrame(step);

    let resizeTimeout;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        resize();
        createParticles();
      }, 200);
    });
  };

  /* ---------------------------------------------------------
     13. FOOTER YEAR
  --------------------------------------------------------- */
  const initFooterYear = () => {
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  };

  /* ---------------------------------------------------------
     INIT — run everything once the DOM is ready
  --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initCursorGlow();
    initHeader();
    initActiveNavLink();
    initMobileNav();
    initTypingEffect();
    initScrollReveal();
    initSkillBars();
    initMagneticButtons();
    initTiltCards();
    initBackToTop();
    initContactForm();
    initHeroCanvas();
    initFooterYear();
  });
})();
