(() => {
  const key = 'ali-site-language';
  let saved = null;
  try { saved = window.localStorage.getItem(key); } catch { /* Storage may be disabled; keep the session usable. */ }
  window.siteLang = saved === 'ar' ? 'ar' : 'en';

  function syncPrimaryNavigation() {
    const nav = document.querySelector('.nav-links');
    if (!nav) return;
    if (!nav.id) nav.id = 'primary-navigation';
    const isArabic = window.siteLang === 'ar';
    const expanded = nav.classList.contains('open');
    nav.setAttribute('aria-label', isArabic ? 'التنقل الرئيسي' : 'Primary navigation');
    document.querySelectorAll('[data-menu-toggle]').forEach((button) => {
      button.setAttribute('aria-controls', nav.id);
      button.setAttribute('aria-expanded', String(expanded));
      button.setAttribute('aria-label', isArabic
        ? (expanded ? 'إغلاق القائمة' : 'فتح القائمة')
        : (expanded ? 'Close menu' : 'Open menu'));
    });
  }

  function applyLanguage(lang) {
    window.siteLang = lang === 'ar' ? 'ar' : 'en';
    try { window.localStorage.setItem(key, window.siteLang); } catch { /* Language still applies in memory. */ }
    document.documentElement.lang = window.siteLang;
    document.documentElement.dir = window.siteLang === 'ar' ? 'rtl' : 'ltr';
    document.body.dir = document.documentElement.dir;
    document.querySelectorAll('[data-en][data-ar]').forEach((el) => {
      const value = el.dataset[window.siteLang];
      if (value.includes('<')) el.innerHTML = value;
      else el.textContent = value;
    });
    document.querySelectorAll('title[data-en][data-ar]').forEach((el) => {
      el.textContent = el.dataset[window.siteLang];
    });
    document.querySelectorAll('[data-lang-label]').forEach((el) => {
      el.textContent = window.siteLang === 'ar' ? 'English' : 'العربية';
    });
    document.querySelectorAll('[data-en-label][data-ar-label]').forEach((el) => {
      el.setAttribute('aria-label', el.dataset[window.siteLang === 'ar' ? 'arLabel' : 'enLabel']);
    });
    document.querySelectorAll('[data-en-alt][data-ar-alt]').forEach((el) => {
      el.setAttribute('alt', el.dataset[window.siteLang === 'ar' ? 'arAlt' : 'enAlt']);
    });
    document.querySelectorAll('[data-lang-toggle]').forEach((button) => {
      button.setAttribute('aria-label', window.siteLang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
    });
    syncPrimaryNavigation();
    window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: window.siteLang } }));
  }

  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(window.__toastTimer);
    window.__toastTimer = window.setTimeout(() => toast.classList.remove('show'), 3200);
  }

  document.addEventListener('click', (event) => {
    const langButton = event.target.closest('[data-lang-toggle]');
    if (langButton) applyLanguage(window.siteLang === 'ar' ? 'en' : 'ar');
    const menuButton = event.target.closest('[data-menu-toggle]');
    if (menuButton) {
      const menu = document.querySelector('.nav-links');
      if (menu) { menu.classList.toggle('open'); syncPrimaryNavigation(); }
    }
    const closeMenuLink = event.target.closest('.nav-links a');
    if (closeMenuLink) {
      document.querySelector('.nav-links')?.classList.remove('open');
      syncPrimaryNavigation();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    const menu = document.querySelector('.nav-links');
    if (!menu?.classList.contains('open')) return;
    menu.classList.remove('open');
    syncPrimaryNavigation();
    document.querySelector('[data-menu-toggle]')?.focus();
  });

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(window.siteLang);
    document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
    const current = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a[data-page]').forEach((link) => {
      if (link.dataset.page === current || (current === '' && link.dataset.page === 'index.html')) link.classList.add('active');
    });
    if (location.hash) document.querySelector(location.hash)?.scrollIntoView({ block: 'start' });
  });

  window.applySiteLanguage = applyLanguage;
  window.showSiteToast = showToast;
})();
