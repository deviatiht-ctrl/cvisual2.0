// Skills admin management

async function loadSkills() {
  const wrap = document.getElementById('skills-table-wrap');
  if (!wrap) return;

  const sb = getSupabaseClient();
  let skills = [];

  if (sb) {
    const { data } = await sb.from('competences').select('*').order('ordre');
    skills = data || [];
  } else if (typeof CLARENS !== 'undefined') {
    skills = CLARENS.skills.flatMap(cat =>
      cat.items.map((item, i) => ({
        id: `${cat.cat}-${i}`,
        categorie: cat.cat,
        nom: item.nom,
        pct: item.pct,
        couleur: cat.couleur,
        actif: true,
      }))
    );
  }

  if (!skills.length) {
    wrap.innerHTML = `<div class="empty-state"><i data-lucide="cpu"></i><p>Aucune compétence</p></div>`;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  wrap.innerHTML = `
    <table class="admin-table">
      <thead>
        <tr>
          <th>Nom</th>
          <th>Catégorie</th>
          <th>Niveau</th>
          <th>Actif</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${skills.map(s => `
          <tr>
            <td style="color:var(--text-primary);font-weight:500">${escHtml(s.nom)}</td>
            <td><span style="font-family:var(--font-mono);font-size:0.75rem">${escHtml(s.categorie)}</span></td>
            <td>
              <div style="display:flex;align-items:center;gap:8px">
                <div style="width:80px;height:4px;background:rgba(255,255,255,0.06);border-radius:2px">
                  <div style="width:${s.pct}%;height:100%;background:var(--grad-main);border-radius:2px"></div>
                </div>
                <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted)">${s.pct}%</span>
              </div>
            </td>
            <td>${s.actif !== false ? '<span style="color:#4ADE80">✓</span>' : '<span style="color:var(--text-muted)">—</span>'}</td>
            <td>
              <div class="actions">
                <button class="admin-btn-danger" onclick="deleteSkill('${s.id}', this)">
                  <i data-lucide="trash-2"></i>
                </button>
              </div>
            </td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  `;
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

async function deleteSkill(id, btn) {
  if (!confirm('Supprimer cette compétence ?')) return;
  const sb = getSupabaseClient();
  if (!sb) { alert('Mode demo: suppression non disponible'); return; }
  btn.disabled = true;
  const { error } = await sb.from('competences').delete().eq('id', id);
  if (error) { alert('Erreur: ' + error.message); btn.disabled = false; }
  else loadSkills();
}

function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

document.addEventListener('DOMContentLoaded', () => {
  setTimeout(loadSkills, 800);

  const form = document.getElementById('add-skill-form');
  const msg  = document.getElementById('skill-msg');

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const sb = getSupabaseClient();
      const nom  = document.getElementById('s-nom')?.value.trim();
      const cat  = document.getElementById('s-categorie')?.value;
      const pct  = parseInt(document.getElementById('s-pct')?.value) || 0;

      if (!sb) {
        if (msg) { msg.className = 'success-msg'; msg.textContent = 'Mode demo: ajout simulé ✓'; msg.style.display = 'block'; }
        return;
      }

      const { error } = await sb.from('competences').insert({ nom, categorie: cat, pct, actif: true });
      if (error) {
        if (msg) { msg.className = 'error-msg'; msg.textContent = 'Erreur: ' + error.message; msg.style.display = 'block'; }
      } else {
        form.reset();
        if (msg) { msg.className = 'success-msg'; msg.textContent = 'Compétence ajoutée ✓'; msg.style.display = 'block'; }
        setTimeout(() => { if (msg) msg.style.display = 'none'; }, 2000);
        loadSkills();
      }
    });
  }
});
