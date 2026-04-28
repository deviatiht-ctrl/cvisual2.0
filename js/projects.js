// Projects section — grid + filter + featured

(function() {
  const CAT_LABELS = {
    web: 'Web', mobile: 'Mobile', ai: 'IA',
    startup: 'Startup', app: 'App',
    design: 'Design', photography: 'Photo', video: 'Vidéo',
    other: 'Autre'
  };

  function getCatColors(cat) {
    const map = {
      startup:     { bg: 'rgba(124,58,237,0.15)', color: '#A855F7', border: 'rgba(124,58,237,0.3)' },
      web:         { bg: 'rgba(6,182,212,0.15)',  color: '#22D3EE', border: 'rgba(6,182,212,0.3)' },
      ai:          { bg: 'rgba(168,85,247,0.15)', color: '#C084FC', border: 'rgba(168,85,247,0.3)' },
      mobile:      { bg: 'rgba(16,185,129,0.15)', color: '#34D399', border: 'rgba(16,185,129,0.3)' },
      app:         { bg: 'rgba(16,185,129,0.15)', color: '#34D399', border: 'rgba(16,185,129,0.3)' },
      design:      { bg: 'rgba(236,72,153,0.15)', color: '#F472B6', border: 'rgba(236,72,153,0.3)' },
      photography: { bg: 'rgba(56,189,248,0.15)', color: '#38BDF8', border: 'rgba(56,189,248,0.3)' },
      video:       { bg: 'rgba(251,191,36,0.15)', color: '#FBBF24', border: 'rgba(251,191,36,0.3)' },
      other:       { bg: 'rgba(148,163,184,0.15)',color: '#94A3B8', border: 'rgba(148,163,184,0.3)' },
    };
    return map[cat] || map.other;
  }

  function getStatusStyle(statut) {
    if (statut === 'En ligne')        return 'color:#4ADE80; border-color:rgba(74,222,128,0.4)';
    if (statut === 'Terminé')         return 'color:#94A3B8; border-color:rgba(148,163,184,0.3)';
    return 'color:#FBBF24; border-color:rgba(251,191,36,0.4)';
  }

  function createProjectCard(proj) {
    const cc    = getCatColors(proj.categorie);
    const ss    = getStatusStyle(proj.statut);
    const techHTML = (proj.tech || []).slice(0, 4).map(t =>
      `<span class="tech-tag">${t}</span>`
    ).join('');
  
    // Media indicators
    const hasGallery = proj.media_gallery && proj.media_gallery.length > 0;
    const hasVideo = proj.video_url;
    let mediaIndicator = '';
    if (hasVideo) {
      mediaIndicator = '<div class="project-media-indicator" style="position:absolute;top:12px;right:12px;background:rgba(251,191,36,0.9);padding:6px 10px;border-radius:var(--r-sm);display:flex;align-items:center;gap:6px;font-size:0.75rem;font-weight:600"><i data-lucide="play-circle" style="width:14px;height:14px"></i> Vidéo</div>';
    } else if (hasGallery) {
      mediaIndicator = `<div class="project-media-indicator" style="position:absolute;top:12px;right:12px;background:rgba(56,189,248,0.9);padding:6px 10px;border-radius:var(--r-sm);display:flex;align-items:center;gap:6px;font-size:0.75rem;font-weight:600"><i data-lucide="images" style="width:14px;height:14px"></i> ${proj.media_gallery.length}</div>`;
    }
  
    const linksHTML = [
      proj.github ? `<a href="${proj.github}" target="_blank" class="project-link-btn" data-magnetic>
        <i data-lucide="github"></i> GitHub</a>` : '',
      proj.demo   ? `<a href="${proj.demo}"   target="_blank" class="project-link-btn" data-magnetic>
        <i data-lucide="external-link"></i> Demo</a>` : '',
    ].join('');
  
    const imgHTML = proj.image
      ? `<img src="${proj.image}" alt="${proj.nom}" onerror="this.parentElement.innerHTML='<div class='project-card-img-fallback'><i data-lucide='image'></i></div>'">`
      : `<div class="project-card-img-fallback" style="background:${proj.couleur}22">
           <i data-lucide="code-2" style="color:${proj.couleur};width:40px;height:40px;opacity:0.5"></i>
         </div>`;
  
    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.cat = proj.categorie;
    
    // Add click to open project details
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      // Don't navigate if clicking on links
      if (e.target.closest('.project-link-btn')) return;
      window.location.href = `projectdetails.html?slug=${proj.slug}`;
    });
    
    card.innerHTML = `
      <div class="project-card-img">
        ${imgHTML}
        ${mediaIndicator}
        <div class="project-overlay"></div>
        <div class="project-status-badge" style="${ss}">${proj.statut}</div>
      </div>
      <div class="project-card-body">
        <div class="project-cat-tag" style="background:${cc.bg}; color:${cc.color}; border:1px solid ${cc.border}">
          ${CAT_LABELS[proj.categorie] || proj.categorie}
        </div>
        <div class="project-title">${proj.nom}</div>
        <div class="project-desc">${proj.description}</div>
        <div class="project-tech">${techHTML}</div>
        ${linksHTML ? `<div class="project-links">${linksHTML}</div>` : ''}
      </div>
    `;

    // 3D tilt on hover
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `translateY(-8px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });

    return card;
  }

  function createFeatured(proj) {
    const container = document.getElementById('project-featured');
    if (!container || !proj) return;

    const techHTML = (proj.tech || []).map(t =>
      `<span class="tech-tag">${t}</span>`
    ).join('');

    const imgHTML = proj.image
      ? `<img src="${proj.image}" alt="${proj.nom}" onerror="this.parentElement.innerHTML='<div class=\'featured-img-placeholder\'><i data-lucide=\'cpu\'></i></div>'">`
      : `<div class="featured-img-placeholder">
           <i data-lucide="cpu" style="color:${proj.couleur};width:60px;height:60px;opacity:0.3"></i>
         </div>`;

    const linksHTML = [
      proj.github ? `<a href="${proj.github}" target="_blank" class="btn-outline" data-magnetic>
        <i data-lucide="github"></i> GitHub</a>` : '',
      proj.demo   ? `<a href="${proj.demo}"   target="_blank" class="btn-primary" data-magnetic>
        <i data-lucide="external-link"></i> Voir le projet<div class="btn-shimmer"></div></a>` : '',
    ].join('');

    container.innerHTML = `
      <div class="featured-content">
        <div class="featured-badge">
          <span class="section-tag" style="margin-bottom:0">
            <i data-lucide="star" style="width:12px;height:12px"></i>
            Projet phare
          </span>
        </div>
        <h3 class="featured-title" style="color:${proj.couleur === '#7C3AED' ? 'var(--text-primary)' : proj.couleur}">${proj.nom}</h3>
        <p class="featured-desc">${proj.description}</p>
        <div class="project-tech" style="margin-bottom:24px">${techHTML}</div>
        <div class="hero-ctas">${linksHTML}</div>
      </div>
      <div class="featured-img">${imgHTML}</div>
    `;

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  function initFilter(cards) {
    const btns = document.querySelectorAll('.pf-btn');
    btns.forEach(btn => {
      btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        cards.forEach(card => {
          if (filter === 'all' || card.dataset.cat === filter) {
            card.classList.remove('hidden');
            if (typeof gsap !== 'undefined') {
              gsap.fromTo(card, { opacity: 0, y: 20, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.4, ease: 'power2.out' });
            }
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  function normalizeProj(p) {
    return {
      ...p,
      image:       p.image       || p.image_url   || null,
      github:      p.github      || p.github_url   || null,
      demo:        p.demo        || p.demo_url     || null,
      description: p.description || p.description_courte || '',
    };
  }

  function renderProjects(projets) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const list        = (projets || []).map(normalizeProj);
    const nonFeatured = list.filter(p => !p.featured);
    const featured    = list.find(p => p.featured);

    grid.innerHTML = '';
    const cards = [];
    nonFeatured.forEach(proj => {
      const card = createProjectCard(proj);
      grid.appendChild(card);
      cards.push(card);
    });

    if (featured) createFeatured(featured);

    initFilter(cards);

    if (typeof lucide !== 'undefined') lucide.createIcons();

    // Scroll reveal
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      gsap.utils.toArray('.project-card').forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, y: 40 },
          {
            opacity: 1, y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: 'power2.out',
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none none' }
          }
        );
      });

      gsap.fromTo('#project-featured',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: { trigger: '#project-featured', start: 'top 85%', toggleActions: 'play none none none' }
        }
      );
    }
  }

  document.addEventListener('DOMContentLoaded', async () => {
    const sb = (typeof supabase !== 'undefined' && typeof CONFIG !== 'undefined' && !CONFIG.SUPABASE_URL.includes('YOUR_PROJECT'))
      ? supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON)
      : null;

    if (sb) {
      const { data, error } = await sb
        .from('projets')
        .select('*')
        .eq('actif', true)
        .order('ordre', { ascending: true });

      if (!error && data && data.length > 0) {
        renderProjects(data);
        return;
      }
    }

    // Fallback: static config data
    if (typeof CLARENS !== 'undefined') {
      renderProjects(CLARENS.projets || []);
    }
  });
})();
