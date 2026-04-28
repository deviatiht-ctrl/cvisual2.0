// Navbar — scroll effect + active section + mobile menu

(function() {
  document.addEventListener('DOMContentLoaded', () => {
    const navbar    = document.getElementById('navbar');
    const menuBtn   = document.getElementById('menu-toggle');
    const links     = document.getElementById('navbar-links');
    const navLinks  = document.querySelectorAll('.nav-link');
    const sections  = document.querySelectorAll('section[id]');
    const btnAdmin  = document.getElementById('btn-admin');

    // Scroll: add .scrolled class
    let lastY = 0;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (navbar) {
        navbar.classList.toggle('scrolled', y > 20);
        // Hide/show navbar on scroll direction
        if (y > lastY && y > 100) {
          navbar.style.transform = 'translateY(-100%)';
        } else {
          navbar.style.transform = 'translateY(0)';
        }
        lastY = y;
      }
    }, { passive: true });

    if (navbar) {
      navbar.style.transition = 'transform 0.3s ease, background 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease';
    }

    // Mobile menu toggle
    if (menuBtn && links) {
      menuBtn.addEventListener('click', () => {
        links.classList.toggle('open');
        const icon = menuBtn.querySelector('i');
        if (icon) {
          const isOpen = links.classList.contains('open');
          icon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }
      });

      // Close menu on link click
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          links.classList.remove('open');
          const icon = menuBtn.querySelector('i');
          if (icon) {
            icon.setAttribute('data-lucide', 'menu');
            if (typeof lucide !== 'undefined') lucide.createIcons();
          }
        });
      });

      // Close on outside click
      document.addEventListener('click', e => {
        if (!navbar.contains(e.target)) {
          links.classList.remove('open');
        }
      });
    }

    // Active section tracking
    function updateActiveLink() {
      const scrollY = window.scrollY;
      const navH    = navbar?.offsetHeight || 72;

      sections.forEach(section => {
        const sectionTop    = section.offsetTop - navH - 100;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollY >= sectionTop && scrollY < sectionBottom) {
          navLinks.forEach(link => link.classList.remove('active'));
          const active = document.querySelector(`.nav-link[href="#${section.id}"]`);
          if (active) active.classList.add('active');
        }
      });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();

    // Check admin session
    function checkAdminSession() {
      if (!btnAdmin) return;
      try {
        const session = localStorage.getItem('portfolio_admin_session');
        if (session) {
          const parsed = JSON.parse(session);
          if (parsed && parsed.isAdmin) {
            btnAdmin.style.display = 'flex';
          }
        }
      } catch(e) {}
    }
    checkAdminSession();
  });
})();
