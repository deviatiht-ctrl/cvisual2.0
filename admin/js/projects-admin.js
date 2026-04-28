// Projects admin management

async function loadProjects() {
  const wrap = document.getElementById('projects-table-wrap');
  if (!wrap) return;

  const sb = getSupabaseClient();
  let projects = [];

  if (sb) {
    const { data } = await sb.from('projets').select('*').order('ordre');
    projects = data || [];
  } else {
    projects = (typeof CLARENS !== 'undefined') ? CLARENS.projets : [];
  }

  if (!projects.length) {
    wrap.innerHTML = `
      <div class="empty-state">
        <i data-lucide="folder-open"></i>
        <p>Aucun projet trouvé</p>
        <a href="projet-form.html" class="admin-btn-primary"><i data-lucide="plus"></i> Créer le premier projet</a>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  wrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Type</th>
          <th>Média</th>
          <th>Statut</th>
          <th>Année</th>
          <th>Featured</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${projects.map(p => {
          const catLabels = {
            web: 'Web', mobile: 'Mobile', ai: 'IA',
            startup: 'Startup', app: 'App',
            design: 'Design', photography: 'Photo', video: 'Vidéo',
            other: 'Autre'
          };
          const mediaIndicators = [];
          if (p.image_url) mediaIndicators.push('<span title="Image principale"><i data-lucide="image" style="width:16px;height:16px"></i></span>');
          if (p.media_gallery && p.media_gallery.length > 0) mediaIndicators.push(`<span title="Galerie (${p.media_gallery.length} images)"><i data-lucide="images" style="width:16px;height:16px"></i> ${p.media_gallery.length}</span>`);
          if (p.video_url) mediaIndicators.push('<span title="Vidéo"><i data-lucide="video" style="width:16px;height:16px"></i></span>');
          
          return `
          <tr>
            <td style="color:var(--text-primary);font-weight:500">${escHtml(p.nom || p.name || 'Sans titre')}</td>
            <td><span style="font-family:var(--font-mono);font-size:0.75rem">${catLabels[p.categorie] || p.categorie || '—'}</span></td>
            <td><div style="display:flex;gap:8px;align-items:center">${mediaIndicators.join('') || '<span style="color:var(--text-muted)">—</span>'}</div></td>
            <td><span style="color:${p.statut === 'En ligne' ? '#4ADE80' : p.statut === 'Terminé' ? '#94A3B8' : '#FBBF24'}">${p.statut || '—'}</span></td>
            <td style="font-family:var(--font-mono)">${p.annee || '—'}</td>
            <td>${p.featured ? '<span style="color:#A855F7;font-family:var(--font-mono)">★ Oui</span>' : '<span style="color:var(--text-muted)">—</span>'}</td>
            <td>
              <div class="actions">
                <a href="projet-form.html?id=${p.id || p.slug}" class="admin-btn-outline">
                  <i data-lucide="edit-3"></i> Éditer
                </a>
                <button class="admin-btn-danger" onclick="deleteProject('${p.id || p.slug}', this)">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </td>
          </tr>
        `}).join('')}
      </tbody>
    </table>
  `;

  if (typeof lucide !== 'undefined') lucide.createIcons();
}

async function deleteProject(id, btn) {
  if (!confirm('Supprimer ce projet ?')) return;
  const sb = getSupabaseClient();
  if (!sb) { alert('Mode demo: suppression non disponible'); return; }

  btn.disabled = true;
  const { error } = await sb.from('projets').delete().eq('id', id);
  if (error) { alert('Erreur: ' + error.message); btn.disabled = false; }
  else loadProjects();
}

function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(loadProjects, 800);
});
