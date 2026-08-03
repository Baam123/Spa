/* ============================================
   JS/ANIMATIONS.JS — Scroll Reveal (IntersectionObserver)
   ============================================ */

(function () {
  // Skip if reduced motion is preferred
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Add reveal class to elements we want to animate
  const SELECTORS = [
    '.service-card',
    '.process-step',
    '.testimonial-card',
    '.highlight-item',
    '.section-header',
    '.booking__info',
    '.booking__form-wrap',
  ];

  SELECTORS.forEach(selector => {
    document.querySelectorAll(selector).forEach((el, i) => {
      el.classList.add('reveal');
      // Stagger children in grids
      const delay = Math.min(i % 4, 3); // max 4 stagger slots
      if (delay > 0) el.classList.add(`reveal-delay-${delay}`);
    });
  });

  // Observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // ── Counter animation for highlights ──
  // Uses data-target, data-suffix, data-decimal attributes for safe parsing
  const counters = document.querySelectorAll('.highlight-item__number[data-target]');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el       = entry.target;
        const target   = parseFloat(el.dataset.target);
        const suffix   = el.dataset.suffix || '';
        const decimals = parseInt(el.dataset.decimal || '0', 10);
        const duration = 1200;
        const start    = performance.now();

        if (isNaN(target)) return; // safety guard

        function step(now) {
          const elapsed  = now - start;
          const progress = Math.min(elapsed / duration, 1);
          const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const value    = decimals > 0
            ? (target * eased).toFixed(decimals)
            : Math.round(target * eased);
          el.textContent = value + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => counterObserver.observe(el));
})();
