// Particules background canvas

(function() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [], animId;

  const COLORS = [
    'rgba(124,58,237,',
    'rgba(6,182,212,',
    'rgba(168,85,247,',
    'rgba(255,255,255,',
  ];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x:     Math.random() * W,
      y:     Math.random() * H,
      vx:    (Math.random() - 0.5) * 0.3,
      vy:    (Math.random() - 0.5) * 0.3,
      r:     Math.random() * 1.5 + 0.5,
      alpha: Math.random() * 0.5 + 0.1,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      life:  Math.random() * 300 + 100,
      age:   0,
    };
  }

  function initParticles(count) {
    particles = [];
    for (let i = 0; i < count; i++) {
      const p = createParticle();
      p.age = Math.floor(Math.random() * p.life);
      particles.push(p);
    }
  }

  function drawParticle(p) {
    const lifeRatio = p.age / p.life;
    const fadeIn    = Math.min(lifeRatio * 5, 1);
    const fadeOut   = Math.max(1 - (lifeRatio - 0.8) * 5, 0);
    const alpha     = p.alpha * fadeIn * fadeOut;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color + alpha + ')';
    ctx.fill();
  }

  function connectNearby() {
    const maxDist = 80;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          const alpha = (1 - dist / maxDist) * 0.06;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(124,58,237,${alpha})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  let mouseX = W / 2, mouseY = H / 2;
  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    animId = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, W, H);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];

      // Mouse repulsion
      const dx   = p.x - mouseX;
      const dy   = p.y - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100) {
        const force = (100 - dist) / 100 * 0.3;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }

      // Dampen velocity
      p.vx *= 0.99;
      p.vy *= 0.99;

      p.x += p.vx;
      p.y += p.vy;
      p.age++;

      // Wrap edges
      if (p.x < 0) p.x = W;
      if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H;
      if (p.y > H) p.y = 0;

      // Recycle
      if (p.age > p.life) {
        particles[i] = createParticle();
      } else {
        drawParticle(p);
      }
    }

    connectNearby();
  }

  window.addEventListener('resize', () => {
    resize();
    initParticles(Math.min(Math.floor((W * H) / 14000), 120));
  });

  resize();
  initParticles(Math.min(Math.floor((W * H) / 14000), 120));
  animate();
})();
