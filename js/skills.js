// Skills section — categories + animated bars + marquee

(function() {
  function renderSkills() {
    const container = document.getElementById('skills-categories');
    const track     = document.getElementById('tools-track');
    if (!container || typeof CLARENS === 'undefined') return;

    // Render skill categories
    CLARENS.skills.forEach(cat => {
      const card = document.createElement('div');
      card.className = 'skill-category';

      const itemsHTML = cat.items.map(item => `
        <div class="skill-item">
          <div class="skill-item-header">
            <span class="skill-name">${item.nom}</span>
            <span class="skill-pct">${item.pct}%</span>
          </div>
          <div class="skill-bar">
            <div class="skill-bar-fill" data-pct="${item.pct}"
                 style="background: linear-gradient(90deg, ${cat.couleur}, ${cat.couleur}cc)"></div>
          </div>
        </div>
      `).join('');

      card.innerHTML = `
        <div class="skill-cat-header">
          <div class="skill-cat-icon" style="background:${cat.couleur}22; border: 1px solid ${cat.couleur}44;">
            <i data-lucide="${cat.icon}" style="color:${cat.couleur}"></i>
          </div>
          <span class="skill-cat-name">${cat.cat}</span>
        </div>
        <div class="skill-items">${itemsHTML}</div>
      `;

      container.appendChild(card);
    });

    // Init lucide icons in new elements
    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Animate bars on scroll
    animateBars();

    // Render tools marquee
    if (track) {
      const allTools = [...CLARENS.tools, ...CLARENS.tools];
      allTools.forEach(tool => {
        const chip = document.createElement('div');
        chip.className = 'tool-chip';
        chip.textContent = tool;
        track.appendChild(chip);
      });
    }
  }

  function animateBars() {
    const bars = document.querySelectorAll('.skill-bar-fill');
    if (!bars.length) return;

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el  = entry.target;
            const pct = el.dataset.pct;
            setTimeout(() => {
              el.style.width = pct + '%';
            }, 100);
            observer.unobserve(el);
          }
        });
      }, { threshold: 0.2 });

      bars.forEach(bar => observer.observe(bar));
    } else {
      bars.forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });
    }
  }

  document.addEventListener('DOMContentLoaded', renderSkills);
})();
