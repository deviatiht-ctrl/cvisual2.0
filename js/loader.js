// Séquence loader — première impression

(function() {
  const messages = [
    'Initialisation système...',
    'Chargement portfolio...',
    'Préparation expérience...',
    'Presque prêt...',
    'Bienvenue ✨'
  ];

  let progress = 0;

  function getEl(id) { return document.getElementById(id); }

  function updateLoader() {
    const fill = getEl('loader-fill');
    const text = getEl('loader-text');
    const loader = getEl('loader');

    if (!fill || !text || !loader) return;

    const msgIdx = Math.floor((progress / 100) * (messages.length - 1));
    fill.style.width = progress + '%';
    text.textContent = messages[Math.min(msgIdx, messages.length - 1)];

    if (progress < 100) {
      progress += Math.random() * 18 + 5;
      progress = Math.min(progress, 100);
      setTimeout(updateLoader, 150 + Math.random() * 200);
    } else {
      fill.style.width = '100%';
      text.textContent = messages[messages.length - 1];

      setTimeout(() => {
        if (typeof gsap !== 'undefined') {
          gsap.to(loader, {
            opacity: 0,
            scale: 1.04,
            duration: 0.7,
            ease: 'power2.inOut',
            onComplete: () => {
              loader.style.display = 'none';
              document.body.classList.add('loaded');
              window.dispatchEvent(new CustomEvent('portfolio-ready'));
            }
          });
        } else {
          loader.style.opacity = '0';
          loader.style.transition = 'opacity 0.7s';
          setTimeout(() => {
            loader.style.display = 'none';
            document.body.classList.add('loaded');
            window.dispatchEvent(new CustomEvent('portfolio-ready'));
          }, 700);
        }
      }, 400);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    setTimeout(updateLoader, 300);
  });
})();
