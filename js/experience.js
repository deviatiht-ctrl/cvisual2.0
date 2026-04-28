// Experience section — animated timeline

(function() {
  const TYPE_STYLES = {
    startup:   { bg: 'rgba(124,58,237,0.15)', color: '#A855F7', border: 'rgba(124,58,237,0.3)', label: 'Startup' },
    education: { bg: 'rgba(6,182,212,0.15)',  color: '#22D3EE', border: 'rgba(6,182,212,0.3)',  label: 'Éducation' },
    work:      { bg: 'rgba(168,85,247,0.15)', color: '#C084FC', border: 'rgba(168,85,247,0.3)', label: 'Travail' },
    milestone: { bg: 'rgba(16,185,129,0.15)', color: '#34D399', border: 'rgba(16,185,129,0.3)', label: 'Étape clé' },
  };

  function renderTimeline() {
    const container = document.getElementById('timeline');
    if (!container || typeof CLARENS === 'undefined') return;

    CLARENS.experience.forEach((item, idx) => {
      const ts = TYPE_STYLES[item.type] || TYPE_STYLES.milestone;
      const el = document.createElement('div');
      el.className = 'timeline-item';

      el.innerHTML = `
        <div class="timeline-left">
          <div class="timeline-icon" style="border-color:${item.couleur}; box-shadow: 0 0 0 4px ${item.couleur}22">
            <i data-lucide="${item.icon}" style="color:${item.couleur}"></i>
          </div>
        </div>
        <div class="timeline-right">
          <div class="timeline-type-badge" style="background:${ts.bg}; color:${ts.color}; border:1px solid ${ts.border}">
            ${ts.label}
          </div>
          <div class="timeline-year">${item.annee}</div>
          <div class="timeline-title">${item.titre}</div>
          <div class="timeline-org">${item.org}</div>
          <div class="timeline-desc">${item.desc}</div>
        </div>
      `;

      container.appendChild(el);

      // Staggered reveal via IntersectionObserver
      if (typeof IntersectionObserver !== 'undefined') {
        const obs = new IntersectionObserver(entries => {
          if (entries[0].isIntersecting) {
            setTimeout(() => el.classList.add('visible'), idx * 120);
            obs.disconnect();
          }
        }, { threshold: 0.15 });
        obs.observe(el);
      } else {
        el.classList.add('visible');
      }
    });

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  document.addEventListener('DOMContentLoaded', renderTimeline);
})();
