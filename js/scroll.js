// Smooth scroll + scroll reveal

(function() {
  // Smooth scroll for anchor links
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', e => {
        const target = document.querySelector(anchor.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const navH   = document.getElementById('navbar')?.offsetHeight || 72;
        const top    = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });

    // Hide scroll indicator after first scroll
    const scrollIndicator = document.getElementById('scroll-indicator');
    let scrollHidden = false;
    window.addEventListener('scroll', () => {
      if (!scrollHidden && window.scrollY > 80) {
        scrollHidden = true;
        if (typeof gsap !== 'undefined' && scrollIndicator) {
          gsap.to(scrollIndicator, { opacity: 0, y: 10, duration: 0.4 });
        }
      }
    }, { passive: true });

    // Progress bar
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
      position: fixed; top: 0; left: 0; height: 2px;
      background: linear-gradient(90deg, #7C3AED, #06B6D4);
      z-index: 99997; width: 0%; transition: width 0.1s linear;
      box-shadow: 0 0 8px rgba(124,58,237,0.6);
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
      const scrollTop  = window.scrollY;
      const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
      const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = progress + '%';
    }, { passive: true });

    // Back to top on logo click
    document.querySelector('.navbar-logo')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
