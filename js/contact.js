// Contact form — with Supabase integration + fallback

(function() {
  function showNotif(msg, type) {
    const old = document.querySelector('.notif');
    if (old) old.remove();
    const notif = document.createElement('div');
    notif.className = `notif notif-${type}`;
    notif.innerHTML = `
      <i data-lucide="${type === 'success' ? 'check-circle' : 'alert-circle'}"
         style="color:${type === 'success' ? '#4ADE80' : '#F87171'};width:20px;height:20px"></i>
      <span>${msg}</span>
    `;
    document.body.appendChild(notif);
    if (typeof lucide !== 'undefined') lucide.createIcons();
    setTimeout(() => {
      notif.classList.add('hide');
      setTimeout(() => notif.remove(), 400);
    }, 4000);
  }

  function getSupabase() {
    if (typeof supabase === 'undefined') return null;
    if (typeof CONFIG === 'undefined') return null;
    if (CONFIG.SUPABASE_URL.includes('YOUR_PROJECT')) return null;
    return supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_ANON);
  }

  async function handleSubmit(e) {
    e.preventDefault();

    const btn    = document.getElementById('submit-btn');
    const status = document.getElementById('form-status');
    const nom    = document.getElementById('c-nom')?.value.trim();
    const email  = document.getElementById('c-email')?.value.trim();
    const sujet  = document.getElementById('c-sujet')?.value;
    const msg    = document.getElementById('c-message')?.value.trim();

    if (!nom || !email || !msg) {
      showNotif('Veuillez remplir tous les champs obligatoires.', 'error');
      return;
    }

    // Loading state
    if (btn) {
      btn.disabled = true;
      const span = btn.querySelector('span');
      if (span) span.textContent = 'Envoi en cours...';
      if (typeof gsap !== 'undefined') gsap.to(btn, { opacity: 0.7, duration: 0.2 });
    }

    const sb = getSupabase();

    if (sb) {
      const { error } = await sb.from('messages_contact').insert({
        nom, email, sujet: sujet || 'autre', message: msg
      });

      if (error) {
        showNotif('Erreur lors de l\'envoi. Contactez directement via laurorejeanclarens9@gmail.com', 'error');
      } else {
        showNotif('Message envoyé avec succès ! Je vous réponds rapidement. 🚀', 'success');
        document.getElementById('contact-form')?.reset();
      }
    } else {
      // Fallback: mailto
      const mailtoLink = `mailto:laurorejeanclarens9@gmail.com?subject=${encodeURIComponent(sujet || 'Message portfolio')}&body=${encodeURIComponent(`Nom: ${nom}\nEmail: ${email}\n\n${msg}`)}`;
      window.open(mailtoLink);
      showNotif('Client email ouvert. Merci pour votre message! 📧', 'success');
      document.getElementById('contact-form')?.reset();
    }

    // Restore button
    if (btn) {
      btn.disabled = false;
      const span = btn.querySelector('span');
      if (span) span.textContent = 'Envoyer le message';
      if (typeof gsap !== 'undefined') gsap.to(btn, { opacity: 1, duration: 0.2 });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (form) form.addEventListener('submit', handleSubmit);
  });
})();
