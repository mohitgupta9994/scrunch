// The compressor works independently of this production-only analytics check.
(() => {
  const preference = 'scrunch.excludeVisits';
  const choice = document.getElementById('excludeVisits');
  const status = document.getElementById('visitStatus');
  const privacy = document.getElementById('privacy');
  const production = location.hostname === 'scrunch.guptamohit.com';
  // Keep only campaign tags from shared links, and only short plain words.
  // Everything else after the "?" is dropped.
  const tags = new URLSearchParams();
  for (const [key, value] of new URLSearchParams(location.search)) {
    if (/^utm_(source|medium|campaign)$/.test(key) && /^[\w.-]{1,40}$/.test(value)) tags.set(key, value);
  }
  let sessionOnly = false;
  let eligible = false;
  let request = 0;
  let loaded = false;

  function excluded() {
    try {
      return choice.checked || localStorage.getItem(preference) === '1' ||
        document.cookie.split(';').some(part => part.trim() === 'portfolio_exclude_visits=1') ||
        navigator.globalPrivacyControl === true;
    } catch { return true; }
  }

  function show(message) {
    status.textContent = message;
    status.hidden = !message;
  }

  async function refresh() {
    const id = ++request;
    eligible = false;
    if (sessionOnly) return show('Analytics are off for this tab. Browser storage is unavailable.');
    if (excluded()) return show('Analytics are off in this browser.');
    if (!production || !navigator.onLine) return show('Analytics are off.');
    show('');
    try {
      const response = await fetch('/api/analytics', {
        cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer', redirect: 'error'
      });
      const allowed = response.status === 200 && await response.text() === 'enabled';
      if (id !== request || excluded()) return;
      if (!allowed) return show(response.status === 204 ? 'Analytics are off on this network.' : 'Analytics are off.');
      eligible = true;
      if (loaded) return;
      loaded = true;
      window.va = function () { (window.vaq = window.vaq || []).push(arguments); };
      // Recheck even after the script loads, including changes in other tabs.
      window.va('beforeSend', event => {
        if (!eligible || excluded()) return null;
        return { ...event, url: location.origin + location.pathname + (tags.size ? '?' + tags : '') };
      });
      if (tags.has('utm_source')) {
        window.va('event', { name: 'Shared link', data: {
          source: tags.get('utm_source'), campaign: tags.get('utm_campaign') || 'none'
        } });
      }
      const script = document.createElement('script');
      script.src = '/_vercel/insights/script.js';
      document.head.appendChild(script);
    } catch {
      if (id === request) show('Analytics are off.');
    }
  }

  function sync() {
    try { choice.checked = localStorage.getItem(preference) === '1'; }
    catch { sessionOnly = true; }
    refresh();
  }
  choice.addEventListener('change', () => {
    try {
      if (choice.checked) localStorage.setItem(preference, '1');
      else localStorage.removeItem(preference);
    } catch { sessionOnly = true; }
    refresh();
  });
  window.addEventListener('storage', e => { if (!e.key || e.key === preference) sync(); });
  window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
  window.addEventListener('offline', refresh);
  window.addEventListener('online', refresh);
  function revealPrivacy() {
    if (location.hash === '#privacy') privacy.open = true;
  }
  window.addEventListener('hashchange', revealPrivacy);
  revealPrivacy();
  sync();
})();
