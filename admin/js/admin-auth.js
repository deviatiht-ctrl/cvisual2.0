// Admin authentication — Supabase Auth

let sbClient = null;
let currentUser = null;

function getSupabaseClient() {
  if (sbClient) return sbClient;
  // Try multiple possible global names for the Supabase UMD bundle
  const sb = (typeof supabase !== 'undefined' && supabase?.createClient)
    ? supabase
    : (typeof window.supabase !== 'undefined' ? window.supabase : null);
  if (!sb) return null;
  if (typeof CONFIG === 'undefined') return null;
  if (!CONFIG.SUPABASE_URL || CONFIG.SUPABASE_URL.includes('YOUR_PROJECT')) return null;
  try {
    sbClient = sb.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON);
  } catch(e) {
    console.error('[Admin] Supabase createClient error:', e);
    return null;
  }
  return sbClient;
}

function updateStatusBadge() {
  const dot   = document.getElementById('sb-dot');
  const label = document.getElementById('sb-label');
  if (!dot || !label) return;
  const sb = getSupabaseClient();
  if (sb) {
    dot.style.background   = '#10B981';
    label.textContent      = 'Supabase connecté ✓';
    label.style.color      = '#10B981';
  } else {
    dot.style.background   = '#F59E0B';
    label.textContent      = 'Mode démo — Supabase non détecté';
    label.style.color      = '#F59E0B';
  }
}

async function checkAuth() {
  const sb = getSupabaseClient();
  const loginOverlay = document.getElementById('login-overlay');
  const dashboard    = document.getElementById('dashboard');

  // Demo mode (no Supabase configured)
  if (!sb) {
    const demoSession = localStorage.getItem('portfolio_admin_demo');
    if (demoSession) {
      if (loginOverlay) loginOverlay.style.display = 'none';
      if (dashboard)    dashboard.style.display    = 'grid';
      return { demo: true };
    }
    return null;
  }

  const { data: { session } } = await sb.auth.getSession();
  if (!session) return null;

  // Verify admin role
  const { data: profile } = await sb.from('profiles')
    .select('is_admin, full_name')
    .eq('id', session.user.id)
    .single();

  if (!profile || !profile.is_admin) {
    await sb.auth.signOut();
    return null;
  }

  currentUser = { ...session.user, ...profile };

  if (loginOverlay) loginOverlay.style.display = 'none';
  if (dashboard)    dashboard.style.display    = 'grid';

  localStorage.setItem('portfolio_admin_session', JSON.stringify({ isAdmin: true }));
  return currentUser;
}

async function loginAdmin(email, password) {
  const sb = getSupabaseClient();

  if (!sb) {
    // Demo mode
    if (email === 'deviati.ht@gmail.com' && password.length >= 6) {
      localStorage.setItem('portfolio_admin_demo', 'true');
      localStorage.setItem('portfolio_admin_session', JSON.stringify({ isAdmin: true }));
      return { success: true };
    }
    return { success: false, error: 'Mode demo: utilisez deviati.ht@gmail.com avec 6+ caractères' };
  }

  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return { success: false, error: error.message };

  const user = await checkAuth();
  if (!user) return { success: false, error: 'Compte non autorisé en tant qu\'administrateur.' };

  return { success: true };
}

async function logoutAdmin() {
  const sb = getSupabaseClient();
  if (sb) await sb.auth.signOut();
  localStorage.removeItem('portfolio_admin_demo');
  localStorage.removeItem('portfolio_admin_session');
  window.location.href = 'index.html';
}

// Setup login form
document.addEventListener('DOMContentLoaded', () => {
  updateStatusBadge();
  checkAuth();

  const form   = document.getElementById('login-form');
  const errDiv = document.getElementById('login-error');
  const logoutBtn = document.getElementById('logout-btn');

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const email = document.getElementById('admin-email')?.value;
      const pass  = document.getElementById('admin-pass')?.value;
      const btn   = document.getElementById('login-btn');

      if (btn) { btn.disabled = true; btn.textContent = 'Connexion...'; }
      if (errDiv) errDiv.style.display = 'none';

      const result = await loginAdmin(email, pass);

      if (!result.success) {
        if (errDiv) { errDiv.textContent = result.error; errDiv.style.display = 'block'; }
        if (btn) { btn.disabled = false; btn.innerHTML = '<i data-lucide="log-in"></i> Se connecter'; }
        if (typeof lucide !== 'undefined') lucide.createIcons();
      } else {
        window.location.reload();
      }
    });
  }

  if (logoutBtn) {
    logoutBtn.addEventListener('click', logoutAdmin);
  }
});
