/* ============================================
   JS/LEAVES.JS — Canvas Falling Leaves Animation
   ============================================ */

(function () {
  const canvas = document.getElementById('leafCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let leaves = [];
  let animFrameId;

  // Resize canvas to match hero
  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  // Leaf shape data
  const LEAF_COLORS = [
    'rgba(201,169,110,0.7)',   // gold
    'rgba(157,204,140,0.6)',   // light green
    'rgba(245,240,232,0.4)',   // cream
    'rgba(201,169,110,0.4)',   // soft gold
  ];

  class Leaf {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x     = Math.random() * canvas.width;
      this.y     = initial ? Math.random() * canvas.height : -30;
      this.size  = Math.random() * 16 + 8;      // 8–24px
      this.speedY = Math.random() * 0.6 + 0.3;  // fall speed
      this.speedX = (Math.random() - 0.5) * 0.4; // drift
      this.rot   = Math.random() * Math.PI * 2;
      this.rotSpeed = (Math.random() - 0.5) * 0.03;
      this.opacity = Math.random() * 0.5 + 0.2;
      this.color = LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)];
      this.sway  = Math.random() * Math.PI * 2; // phase
      this.swaySpeed = Math.random() * 0.015 + 0.005;
      this.swayAmp   = Math.random() * 0.8 + 0.2;
    }

    update() {
      this.sway += this.swaySpeed;
      this.x += Math.sin(this.sway) * this.swayAmp + this.speedX;
      this.y += this.speedY;
      this.rot += this.rotSpeed;

      if (this.y > canvas.height + 30) this.reset();
    }

    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;

      // Draw a simple leaf shape
      ctx.beginPath();
      ctx.moveTo(0, -this.size / 2);
      ctx.bezierCurveTo(
        this.size / 2, -this.size / 4,
        this.size / 2,  this.size / 4,
        0,              this.size / 2
      );
      ctx.bezierCurveTo(
        -this.size / 2, this.size / 4,
        -this.size / 2, -this.size / 4,
        0,              -this.size / 2
      );
      ctx.closePath();
      ctx.fill();

      // Leaf vein
      ctx.strokeStyle = 'rgba(255,255,255,0.25)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -this.size / 2);
      ctx.lineTo(0,  this.size / 2);
      ctx.stroke();

      ctx.restore();
    }
  }

  function initLeaves(count = 40) {
    leaves = Array.from({ length: count }, () => new Leaf());
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    leaves.forEach(leaf => {
      leaf.update();
      leaf.draw();
    });
    animFrameId = requestAnimationFrame(animate);
  }

  function start() {
    resize();
    initLeaves(45);
    animate();
  }

  // Respond to reduced-motion preference
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!motionQuery.matches) {
    start();
  }

  window.addEventListener('resize', () => {
    resize();
  });

  // Pause when tab is hidden (performance)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(animFrameId);
    } else if (!motionQuery.matches) {
      animate();
    }
  });
})();
