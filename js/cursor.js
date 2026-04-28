// Curseur custom magnétique

(function() {
  const cursorEl = document.getElementById('cursor');
  if (!cursorEl) return;

  const dot  = cursorEl.querySelector('.cursor-dot');
  const ring = cursorEl.querySelector('.cursor-ring');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let animId;

  // Hide cursor on mobile
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) {
    cursorEl.style.display = 'none';
    return;
  }

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (dot) {
      gsap.to(dot, { x: mouseX, y: mouseY, duration: 0.08, ease: 'none' });
    }
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    if (ring) gsap.set(ring, { x: ringX, y: ringY });
    animId = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effects on interactive elements
  function addHoverListeners() {
    document.querySelectorAll('a, button, [data-magnetic], input, textarea, select, .pf-btn, .project-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        if (ring) gsap.to(ring, { scale: 2.2, opacity: 0.5, duration: 0.25, ease: 'power2.out' });
        if (dot)  gsap.to(dot,  { scale: 0.4, duration: 0.25 });
        if (ring) ring.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', () => {
        if (ring) gsap.to(ring, { scale: 1, opacity: 1, duration: 0.25, ease: 'power2.out' });
        if (dot)  gsap.to(dot,  { scale: 1, duration: 0.25 });
        if (ring) ring.classList.remove('cursor-hover');
      });
    });

    // Magnetic effect
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const rect    = el.getBoundingClientRect();
        const centerX = rect.left + rect.width  / 2;
        const centerY = rect.top  + rect.height / 2;
        const deltaX  = (e.clientX - centerX) * 0.25;
        const deltaY  = (e.clientY - centerY) * 0.25;
        gsap.to(el, { x: deltaX, y: deltaY, duration: 0.25, ease: 'power2.out' });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'elastic.out(1,0.5)' });
      });
    });
  }

  // Run after DOM is fully ready and after dynamic content is added
  document.addEventListener('DOMContentLoaded', addHoverListeners);
  window.addEventListener('portfolio-ready', () => setTimeout(addHoverListeners, 500));

  // Click effect
  document.addEventListener('mousedown', () => {
    if (dot)  gsap.to(dot,  { scale: 0.6, duration: 0.1 });
    if (ring) gsap.to(ring, { scale: 0.8, duration: 0.1 });
  });
  document.addEventListener('mouseup', () => {
    if (dot)  gsap.to(dot,  { scale: 1, duration: 0.2 });
    if (ring) gsap.to(ring, { scale: 1, duration: 0.2 });
  });

  // Hide on window leave
  document.addEventListener('mouseleave', () => {
    if (cursorEl) gsap.to(cursorEl, { opacity: 0, duration: 0.3 });
  });
  document.addEventListener('mouseenter', () => {
    if (cursorEl) gsap.to(cursorEl, { opacity: 1, duration: 0.3 });
  });
})();
