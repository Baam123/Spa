/* ============================================
   JS/TESTIMONIALS.JS — Auto-scrolling Slider
   ============================================ */

(function () {
  const track  = document.getElementById('testimonialTrack');
  const dotsEl = document.getElementById('testimonialDots');

  if (!track) return;

  const cards = Array.from(track.querySelectorAll('.testimonial-card'));
  const total = cards.length;
  let current = 0;
  let autoTimer;

  // Build dot buttons
  function buildDots() {
    if (!dotsEl) return;
    dotsEl.innerHTML = '';
    cards.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'testimonials__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Xem cảm nhận ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsEl.appendChild(dot);
    });
  }

  function updateDots() {
    if (!dotsEl) return;
    dotsEl.querySelectorAll('.testimonials__dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  // On mobile: show 1 card at a time by hiding others
  function isMobile() {
    return window.innerWidth < 768;
  }

  function goTo(index) {
    current = (index + total) % total;

    if (isMobile()) {
      cards.forEach((card, i) => {
        card.style.display = i === current ? '' : 'none';
      });
    } else {
      cards.forEach(card => { card.style.display = ''; });
    }

    updateDots();
  }

  function next() {
    goTo(current + 1);
  }

  function startAuto() {
    autoTimer = setInterval(next, 4500);
  }

  function stopAuto() {
    clearInterval(autoTimer);
  }

  // Swipe support
  let touchStartX = 0;
  track.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
    stopAuto();
  }, { passive: true });

  track.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) {
      dx < 0 ? goTo(current + 1) : goTo(current - 1);
    }
    startAuto();
  }, { passive: true });

  // Pause on hover (desktop)
  track.addEventListener('mouseenter', stopAuto);
  track.addEventListener('mouseleave', startAuto);

  // Init
  buildDots();
  goTo(0);
  startAuto();

  window.addEventListener('resize', () => goTo(current));
})();
