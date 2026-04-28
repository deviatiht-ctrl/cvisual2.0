// Dashboard stats + recent messages

async function loadDashboard() {
  const sb = getSupabaseClient();
  if (!sb) {
    loadDemoStats();
    return;
  }

  try {
    const [projRes, compRes, msgRes, unreadRes] = await Promise.all([
      sb.from('projets').select('id', { count: 'exact', head: true }),
      sb.from('competences').select('id', { count: 'exact', head: true }),
      sb.from('messages_contact').select('id', { count: 'exact', head: true }),
      sb.from('messages_contact').select('id', { count: 'exact', head: true }).eq('est_lu', false),
    ]);

    setStatValue('stat-projets',     projRes.count ?? '—');
    setStatValue('stat-competences', compRes.count ?? '—');
    setStatValue('stat-messages',    msgRes.count  ?? '—');
    setStatValue('stat-unread',      unreadRes.count ?? '—');

    const badge = document.getElementById('msg-badge');
    if (badge && unreadRes.count > 0) {
      badge.textContent = unreadRes.count;
      badge.style.display = 'inline-block';
    }

    // Recent messages
    const { data: msgs } = await sb.from('messages_contact')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(5);

    renderRecentMessages(msgs || []);
  } catch(e) {
    console.error('Dashboard load error:', e);
    loadDemoStats();
  }
}

function loadDemoStats() {
  setStatValue('stat-projets',     CLARENS.projets.length);
  setStatValue('stat-competences', CLARENS.skills.reduce((a, c) => a + c.items.length, 0));
  setStatValue('stat-messages',    '0');
  setStatValue('stat-unread',      '0');
  renderRecentMessages([]);
}

function setStatValue(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderRecentMessages(msgs) {
  const container = document.getElementById('recent-messages');
  if (!container) return;

  if (!msgs.length) {
    container.innerHTML = `
      <div class="empty-state">
        <i data-lucide="inbox"></i>
        <p>Aucun message pour l'instant</p>
      </div>
    `;
    if (typeof lucide !== 'undefined') lucide.createIcons();
    return;
  }

  container.innerHTML = msgs.map(m => `
    <div class="message-card ${!m.est_lu ? 'unread' : ''}">
      <div class="message-meta">
        <span class="message-sender">${escHtml(m.nom)}</span>
        <span class="message-email">${escHtml(m.email)}</span>
        <span class="message-date">${formatDate(m.created_at)}</span>
      </div>
      <div class="message-body">${escHtml(m.message?.substring(0, 160))}${m.message?.length > 160 ? '…' : ''}</div>
    </div>
  `).join('');
}

function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch(e) { return dateStr; }
}

window.addEventListener('portfolio-auth-ready', loadDashboard);
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(loadDashboard, 800);
});
