/* ------------------------------------------------------------------
   FLAGSHIP — main.js
   - Stagger reveal on scroll (IntersectionObserver)
   - Scroll progress bar on right column
   - Contact form: toggle + client-side thank-you
   - prefers-reduced-motion aware
------------------------------------------------------------------ */

(function () {
  'use strict';

  const reduceMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Reveal on intersect ---------- */
  const revealNodes = document.querySelectorAll('[data-reveal]');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealNodes.forEach(function (n) { n.classList.add('is-in'); });
  } else {
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (entry.isIntersecting) {
          const delay = Math.min(i * 70, 300);
          setTimeout(function () {
            entry.target.classList.add('is-in');
          }, delay);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealNodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- 2. Scroll progress bar ---------- */
  const progressFill = document.getElementById('progress-fill');
  const stream = document.querySelector('.stream');

  function updateProgress() {
    if (!progressFill || !stream) return;

    const viewportH = window.innerHeight;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;

    let pct;
    if (isDesktop) {
      // stream scrolls with page in grid layout
      const rect = stream.getBoundingClientRect();
      const total = stream.offsetHeight - viewportH;
      const progressed = Math.max(0, -rect.top);
      pct = total > 0 ? Math.min(1, progressed / total) : 0;
    } else {
      const doc = document.documentElement;
      const total = doc.scrollHeight - viewportH;
      pct = total > 0 ? Math.min(1, window.scrollY / total) : 0;
    }

    progressFill.style.height = (pct * 100).toFixed(2) + '%';
  }

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  /* ---------- 3. Contact form ---------- */
  const toggle = document.querySelector('.cta-toggle');
  const form = document.getElementById('contact-form');

  if (toggle && form) {
    toggle.addEventListener('click', function () {
      const isHidden = form.hasAttribute('hidden');
      if (isHidden) {
        form.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
        toggle.textContent = 'CLOSE [ − ]';
        const firstInput = form.querySelector('input');
        if (firstInput) firstInput.focus({ preventScroll: true });
      } else {
        form.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'OPEN [ + ]';
      }
    });

    const thanks = form.querySelector('.thank-you');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // minimal client-side validation (native :invalid is allowed)
      const name = form.querySelector('#c-name');
      const email = form.querySelector('#c-email');
      const msg = form.querySelector('#c-message');

      if (!name.value.trim() || !email.value.trim() || !msg.value.trim()) {
        [name, email, msg].forEach(function (f) {
          if (!f.value.trim()) f.focus();
        });
        return;
      }

      // hide fields, reveal thank-you state
      const fields = form.querySelectorAll('.field, .form-actions');
      fields.forEach(function (f) { f.style.display = 'none'; });
      if (thanks) thanks.removeAttribute('hidden');
    });
  }

  /* ---------- 4. Keyboard escape: collapse form ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && form && !form.hasAttribute('hidden') && toggle) {
      form.setAttribute('hidden', '');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'OPEN [ + ]';
      toggle.focus();
    }
  });

})();
