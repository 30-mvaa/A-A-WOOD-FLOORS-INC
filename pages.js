/* Inner pages: menu overlay + GA4 lead tracking (same events as the home page) */
(function () {
  var burger = document.getElementById('burger'), nav = document.getElementById('nav');
  function setMenu(open) {
    if (!burger || !nav) return;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  }
  if (burger) burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  if (nav) nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  function track(name, params) { try { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); } catch (e) {} }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.hasAttribute('data-nolead')) return;
    var h = a.getAttribute('href') || '';
    if (/wa\.me|whatsapp/i.test(h)) track('generate_lead', { method: 'whatsapp' });
    else if (/^tel:/i.test(h)) track('generate_lead', { method: 'phone' });
    else if (/^mailto:/i.test(h)) track('generate_lead', { method: 'email' });
  });
})();
