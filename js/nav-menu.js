// On an Android phone every Download button opens Google Play itself instead of the Downloads page (owner, 2026-12-22);
// plain text links still go to Downloads. Every Play link says which page it came from (never who), so Play Console
// can show which pages bring installs. The HTML keeps the plain addresses: this only runs in the browser.
(() => {
  const PLAY = 'https://play.google.com/store/apps/details?id=com.lightningeg';
  const page = location.pathname.replace(/^\/|\.html$/g, '').replace(/[^\w/-]/g, '').replace(/\//g, '-').replace(/-$/, '') || 'index';
  // Play Console's help names the plain parameters; the referrer form is the one an install carries. Both are sent.
  const utm = `utm_source=lightningeg.com&utm_medium=website&utm_campaign=${page}`;
  const tagged = `${PLAY}&referrer=${encodeURIComponent(utm)}&${utm}`;
  if (/android/i.test(navigator.userAgent)) {
    document.querySelectorAll('a.btn[href]').forEach(a => {
      if (/^(\.\.\/)?current-status(?:\.html)?(#downloads)?$/.test(a.getAttribute('href'))) a.href = PLAY;
    });
  }
  document.querySelectorAll(`a[href="${PLAY}"]`).forEach(a => { a.href = tagged; });
})();

// Phone menu: below 980px the top bar's page links fold into one Menu button, so the bar stays calm.
(() => {
  const bar = document.querySelector('.d-bar');
  const links = bar && bar.querySelector('.d-links');
  const end = bar && bar.querySelector('.d-bar-end');
  if (!links || !end) return;
  const ar = document.documentElement.lang.startsWith('ar');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'd-menu-btn';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', 'd-links');
  button.setAttribute('aria-label', ar ? 'القائمة' : 'Menu');
  button.innerHTML = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
  links.id = 'd-links';
  end.appendChild(button);
  const lang = end.querySelector('.lang-switch');
  if (lang) {
    const copy = lang.cloneNode(true);
    copy.className = 'd-menu-lang';
    links.appendChild(copy);
  }
  const set = open => {
    bar.classList.toggle('d-menu-open', open);
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => set(!bar.classList.contains('d-menu-open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', e => { if (!bar.contains(e.target)) set(false); });
  links.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();
