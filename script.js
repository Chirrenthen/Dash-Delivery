// =====================
// DASH — script.js
// =====================

document.addEventListener('DOMContentLoaded', () => {

  // ─── NAVBAR SCROLL EFFECT ───────────────────────────
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });

  // ─── HAMBURGER (mobile) ──────────────────────────────
  const hamburger = document.getElementById('hamburger');
  hamburger.addEventListener('click', () => {
    showToast('📱 Mobile menu coming soon!');
  });

  // ─── HERO SEARCH BUTTON ──────────────────────────────
  const searchBtn = document.getElementById('searchBtn');
  const addressInput = document.getElementById('addressInput');

  searchBtn.addEventListener('click', () => {
    const val = addressInput.value.trim();
    if (!val) {
      addressInput.style.borderColor = '#ff5533';
      addressInput.placeholder = 'Please enter your address first...';
      setTimeout(() => {
        addressInput.style.borderColor = '';
        addressInput.placeholder = 'Enter your delivery address...';
      }, 2000);
      return;
    }
    searchBtn.textContent = 'Finding stores...';
    searchBtn.disabled = true;
    setTimeout(() => {
      showToast(`🛵 3 stores found near "${val}"! Delivery in 10 min.`);
      searchBtn.textContent = '✓ Stores found!';
      searchBtn.style.background = '#00b341';
      setTimeout(() => {
        searchBtn.textContent = 'Find Stores →';
        searchBtn.style.background = '';
        searchBtn.disabled = false;
      }, 3000);
    }, 1200);
  });

  addressInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') searchBtn.click();
  });

  // ─── ANIMATED COUNTERS ──────────────────────────────
  const statNums = document.querySelectorAll('.stat-num');

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(interval);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, duration / steps);
  };

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNums.forEach(el => counterObserver.observe(el));

  // ─── SCROLL REVEAL ───────────────────────────────────
  const revealEls = document.querySelectorAll('.step, .cat-card, .app-btn');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 60}ms`;
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = el.style.transform + ' translateY(24px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    revealObserver.observe(el);
  });

  // Inject revealed state via class
  const styleEl = document.createElement('style');
  styleEl.textContent = `.revealed { opacity: 1 !important; transform: none !important; }`;
  document.head.appendChild(styleEl);

  // ─── CATEGORY CARDS ──────────────────────────────────
  const catCards = document.querySelectorAll('.cat-card');
  catCards.forEach(card => {
    card.addEventListener('click', () => {
      const name = card.querySelector('h4').textContent;
      const count = card.querySelector('p').textContent;
      showToast(`🛒 Browsing ${name} — ${count}`);
    });
  });

  // ─── PROMO BUTTON ────────────────────────────────────
  const promoBtn = document.querySelector('.promo .btn-primary');
  if (promoBtn) {
    promoBtn.addEventListener('click', () => {
      promoBtn.textContent = '✓ Code copied: DASH10';
      navigator.clipboard?.writeText('DASH10').catch(() => {});
      showToast('🎉 Promo code DASH10 copied to clipboard!');
      setTimeout(() => {
        promoBtn.textContent = 'Claim your free delivery';
      }, 3000);
    });
  }

  // ─── APP STORE BUTTONS ───────────────────────────────
  const appBtns = document.querySelectorAll('.app-btn');
  appBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const platform = btn.querySelector('strong').textContent;
      showToast(`📲 ${platform} — Coming soon!`);
    });
  });

  // ─── NAV LINK ACTIONS ────────────────────────────────
  document.querySelectorAll('.nav-links a, .btn-ghost, .btn-primary').forEach(el => {
    if (!el.closest('.hero') && !el.closest('.promo') && !el.closest('.app')) {
      el.addEventListener('click', (e) => {
        const href = el.getAttribute('href');
        if (href && href.startsWith('#')) return; // let anchor scroll work
        if (el.classList.contains('btn-ghost')) {
          showToast('👋 Login page coming soon!');
        } else if (el.classList.contains('btn-primary') && el.closest('.navbar')) {
          showToast('🚀 Signup page coming soon!');
        }
      });
    }
  });

  // ─── TOAST ───────────────────────────────────────────
  const toastEl = document.getElementById('toast');
  let toastTimeout;

  function showToast(msg) {
    clearTimeout(toastTimeout);
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3500);
  }

  // ─── PROMO CODE CLICK-TO-COPY ────────────────────────
  const promoCode = document.querySelector('.promo-code');
  if (promoCode) {
    promoCode.style.cursor = 'pointer';
    promoCode.title = 'Click to copy';
    promoCode.addEventListener('click', () => {
      navigator.clipboard?.writeText('DASH10').catch(() => {});
      showToast('📋 Code DASH10 copied!');
    });
  }

  // ─── LIVE RIDER ANIMATION (phone mockup) ─────────────
  const riderEmoji = document.querySelector('.order-icon');
  const etas = ['8 min', '7 min', '6 min', '5 min', '4 min'];
  const etaEl = document.querySelector('.order-eta strong');
  let etaIndex = 0;

  if (etaEl) {
    setInterval(() => {
      etaIndex = (etaIndex + 1) % etas.length;
      etaEl.textContent = etas[etaIndex];
    }, 8000);
  }

  // ─── FOOTER YEAR ─────────────────────────────────────
  const footerYear = document.querySelector('.footer-bottom p');
  if (footerYear) {
    footerYear.textContent = footerYear.textContent.replace('2025', new Date().getFullYear());
  }

  // ─── SMOOTH NAV LINK SCROLL ──────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});