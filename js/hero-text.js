// Hero GSAP animations + typewriter + counters

(function() {
  if (typeof gsap === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);

  function initHeroAnimations() {
    const tl = gsap.timeline({ delay: 2.2 });

    tl.fromTo('#hero-badge',
      { opacity: 0, y: 24, scale: 0.88 },
      { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.7)' }
    );

    tl.fromTo('#hero-name .name-line',
      { opacity: 0, y: 70, skewY: 6 },
      { opacity: 1, y: 0, skewY: 0, duration: 0.9, stagger: 0.18, ease: 'power3.out' },
      '-=0.3'
    );

    tl.fromTo('.hero-title-wrap',
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.35'
    );

    tl.fromTo('#hero-desc',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      '-=0.25'
    );

    tl.fromTo('#hero-ctas .btn-primary, #hero-ctas .btn-outline, #hero-ctas .btn-ghost',
      { opacity: 0, y: 22, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.1, ease: 'back.out(1.5)' },
      '-=0.2'
    );

    tl.fromTo('#hero-stats .hero-stat',
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
      '-=0.15'
    );

    tl.fromTo('#photo-3d-container',
      { opacity: 0, scale: 0.82, rotateY: 15 },
      { opacity: 1, scale: 1, rotateY: 0, duration: 1.1, ease: 'power3.out' },
      0.6
    );

    tl.fromTo('.float-card',
      { opacity: 0, scale: 0.4 },
      { opacity: 1, scale: 1, duration: 0.55, stagger: 0.14, ease: 'back.out(2)' },
      '-=0.4'
    );

    tl.fromTo('#scroll-indicator',
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
    );
  }

  // Typewriter
  function initTypewriter() {
    const el = document.getElementById('typewriter');
    if (!el || typeof CLARENS === 'undefined') return;

    const texts = CLARENS.roles;
    let i = 0, charIdx = 0, deleting = false;

    function type() {
      const current = texts[i];
      if (!deleting) {
        el.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(type, 2200);
          return;
        }
      } else {
        el.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          deleting = false;
          i = (i + 1) % texts.length;
        }
      }
      setTimeout(type, deleting ? 55 : 110);
    }

    setTimeout(type, 2600);
  }

  // Animated counters
  function initCounters() {
    document.querySelectorAll('.stat-num[data-count]').forEach(el => {
      const target = parseInt(el.dataset.count);
      const obj    = { val: 0 };
      gsap.to(obj, {
        val:      target,
        duration: 2.2,
        delay:    2.8,
        ease:     'power2.out',
        onUpdate: () => { el.textContent = Math.round(obj.val); },
      });
    });
  }

  // Scroll reveal
  function initScrollReveal() {
    gsap.utils.toArray('.reveal-text').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, y: 45 },
        {
          opacity: 1, y: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 87%', toggleActions: 'play none none none' }
        }
      );
    });

    gsap.utils.toArray('.reveal-up').forEach((el, i) => {
      gsap.fromTo(el,
        { opacity: 0, y: 32 },
        {
          opacity: 1, y: 0,
          duration: 0.65,
          delay: i * 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' }
        }
      );
    });

    gsap.utils.toArray('.reveal-right').forEach(el => {
      gsap.fromTo(el,
        { opacity: 0, x: 45 },
        {
          opacity: 1, x: 0,
          duration: 0.85,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' }
        }
      );
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initCounters();
    initScrollReveal();
  });

  window.addEventListener('portfolio-ready', () => {
    setTimeout(initHeroAnimations, 50);
  });
})();
