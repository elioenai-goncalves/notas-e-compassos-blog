/* Notas & Compassos — main.js */

// ── ALTERNAR TEMA ──
(function () {
  const html = document.documentElement;
  const stored = null; // localStorage bloqueado em iframes
  let theme = stored || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  html.setAttribute('data-theme', theme);

  function updateToggleIcon(btn, t) {
    if (!btn) return;
    if (t === 'dark') {
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
      btn.setAttribute('aria-label', 'Alternar para modo claro');
    } else {
      btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      btn.setAttribute('aria-label', 'Alternar para modo escuro');
    }
  }

  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    updateToggleIcon(btn, theme);
    btn.addEventListener('click', () => {
      theme = theme === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', theme);
      document.querySelectorAll('[data-theme-toggle]').forEach(b => updateToggleIcon(b, theme));
    });
  });
})();

// ── NAVEGAÇÃO MÓVEL ──
(function () {
  const toggle = document.querySelector('.nav-toggle');
  const panel = document.getElementById('mobile-nav');
  if (!toggle || !panel) return;

  toggle.addEventListener('click', () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    panel.hidden = expanded;
  });

  document.addEventListener('click', e => {
    if (!toggle.contains(e.target) && !panel.contains(e.target)) {
      toggle.setAttribute('aria-expanded', 'false');
      panel.hidden = true;
    }
  });
})();

// ── CLASSE DE ROLAGEM DE CABEÇALHO FIXO ──
(function () {
  const header = document.getElementById('site-header');
  if (!header) return;
  const observer = new IntersectionObserver(([e]) => {
    header.classList.toggle('scrolled', !e.isIntersecting);
  }, { rootMargin: '-1px 0px 0px 0px', threshold: [1] });

  const sentinel = document.createElement('div');
  sentinel.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none;';
  document.body.prepend(sentinel);
  observer.observe(sentinel);
})();

// ── DESLIZE PARA REVELAR ──
(function () {
  const items = document.querySelectorAll('.genre-card, .featured-card, .artist-card, .fact-card, .timeline-item, .about-item, .contact-info-card, .contact-about-box');
  if (!items.length || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('visible'));
    return;
  }
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => io.observe(el));
})();

// ── FORMULÁRIO DE INSCRIÇÃO NA NEWSLETTER ──
function handleNewsletter(e) {
  e.preventDefault();
  const feedback = document.getElementById('newsletter-feedback');
  const input = document.getElementById('email-input');
  if (!input.value) return;
  feedback.textContent = '🎵 Inscrição realizada! Prepare-se para muito conteúdo musical.';
  input.value = '';
  setTimeout(() => { feedback.textContent = ''; }, 5000);
}

// ── FORMULÁRIO DE CONTATO ──
function handleContact(e) {
  e.preventDefault();
  const form = e.target;
  const feedback = document.getElementById('contact-feedback');
  const name = document.getElementById('contact-name');
  const email = document.getElementById('contact-email');
  const message = document.getElementById('contact-message');
  let valid = true;

  [name, email, message].forEach(field => {
    const err = document.getElementById(field.id.replace('contact-', '') + '-error');
    if (!field.value.trim()) {
      if (err) err.textContent = 'Este campo é obrigatório.';
      field.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      if (err) err.textContent = '';
      field.removeAttribute('aria-invalid');
    }
  });

  if (valid) {
    feedback.textContent = '✉️ Mensagem enviada com sucesso! Responderemos em breve.';
    form.reset();
    setTimeout(() => { feedback.textContent = ''; }, 6000);
  }
}