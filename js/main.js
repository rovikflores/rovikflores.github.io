/* =========================================
   ROVIK FLORES — v3 main.js
   Shared by index.html and portfolio.html
   ========================================= */

// ─── Nav scroll background ───────────────────────────────────
const nav = document.querySelector('.nav');
if (nav) {
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });
}

// ─── Mobile menu toggle ───────────────────────────────────────
const toggle = document.querySelector('.nav__toggle');
const navLinks = document.querySelector('.nav__links');

if (toggle && navLinks) {
  toggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    const spans = toggle.querySelectorAll('span');
    if (open) {
      spans[0].style.transform = 'translateY(6.5px) rotate(45deg)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'translateY(-6.5px) rotate(-45deg)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      toggle.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });
}

// ─── Hero title underline animation ──────────────────────────
const heroTitle = document.querySelector('.hero__title');
if (heroTitle) {
  setTimeout(() => heroTitle.classList.add('animate'), 250);
}

// ─── Scroll reveal ───────────────────────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
revealEls.forEach(el => revealObserver.observe(el));

document.querySelectorAll('.stagger-parent').forEach(parent => {
  parent.querySelectorAll('.reveal').forEach((child, i) => {
    child.style.transitionDelay = `${i * 0.06}s`;
  });
});

// ─── Smooth scroll for in-page anchors ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = parseInt(getComputedStyle(document.documentElement)
      .getPropertyValue('--nav-h'), 10) || 72;
    window.scrollTo({
      top: target.getBoundingClientRect().top + window.scrollY - offset,
      behavior: 'smooth'
    });
  });
});

// ─── Portfolio page: filter chips ────────────────────────────
const filterChips = document.querySelectorAll('.filter-chip');
const archiveCards = document.querySelectorAll('.archive-card');

if (filterChips.length && archiveCards.length) {
  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;

      archiveCards.forEach(card => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.style.display = matches ? '' : 'none';
      });
    });
  });
}

// ─── Active nav link highlight (homepage sections) ───────────
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav__links a[href^="#"]');

if (sections.length && navAnchors.length) {
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) current = section.id;
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }, { passive: true });
}

// ─── Footer year ──────────────────────────────────────────────
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ─── Playable Inline Videos ──────────────────────────────────
document.querySelectorAll('.playable-video').forEach(trigger => {
  trigger.addEventListener('click', function (e) {
    const videoSrc = this.getAttribute('data-video-src');
    if (!videoSrc) return;

    e.preventDefault();
    e.stopPropagation();

    const iframe = document.createElement('iframe');
    iframe.src = videoSrc;
    iframe.style.position = 'absolute';
    iframe.style.top = '0';
    iframe.style.left = '0';
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = '0';
    iframe.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
    iframe.setAttribute('allowfullscreen', 'true');

    this.innerHTML = '';
    this.appendChild(iframe);
    this.classList.add('is-playing');
  });
});

// ─── Hero Gradient Glow (cursor spotlight) ────────────────────
(function () {
  const glow = document.getElementById('heroGlow');
  const hero = document.querySelector('.hero');
  if (!glow || !hero) return;

  // Current interpolated position (percentage of hero dims)
  let curX = 30, curY = 50;
  // Target position the glow is chasing
  let tgtX = 30, tgtY = 50;
  // Whether the mouse is currently inside the hero
  let active = false;

  hero.addEventListener('mousemove', e => {
    const rect = hero.getBoundingClientRect();
    tgtX = ((e.clientX - rect.left) / rect.width) * 100;
    tgtY = ((e.clientY - rect.top) / rect.height) * 100;
    active = true;
  });

  // hero.addEventListener('mouseleave', () => {
  //   // Drift back to default resting position
  //   tgtX = 10;
  //   tgtY = 20;
  //   active = false;
  // });

  // Lerp factor: lower = smoother/slower, higher = snappier
  const EASE = 0.07;

  (function animate() {
    curX += (tgtX - curX) * EASE;
    curY += (tgtY - curY) * EASE;
    glow.style.setProperty('--glow-x', curX.toFixed(2) + '%');
    glow.style.setProperty('--glow-y', curY.toFixed(2) + '%');
    requestAnimationFrame(animate);
  })();
})();
