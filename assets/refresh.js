/* زرار التحديث: بيمسح الكاش، بيحدّث الـservice worker، وبيريح الصفحة من الأول */
(function () {
  const V = '2';

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js?v=' + V, { updateViaCache: 'none' }).then(reg => {
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        if (!w) return;
        w.addEventListener('statechange', () => {
          if (w.state === 'installed' && navigator.serviceWorker.controller) markUpdate();
        });
      });
    }).catch(() => {});
  }

  function markUpdate() {
    const b = document.getElementById('refreshBtn');
    if (b) { b.classList.add('has-update'); b.title = 'فيه تحديث جديد — دوس للتحديث'; }
  }

  async function refresh() {
    const b = document.getElementById('refreshBtn');
    if (b) { b.disabled = true; b.textContent = '⏳'; }
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        for (const r of regs) {
          if (r.waiting) r.waiting.postMessage({ type: 'SKIP_WAITING' });
          try { await r.update(); } catch (_) {}
        }
      }
      if (window.caches) {
        const keys = await caches.keys();
        await Promise.all(keys.map(k => caches.delete(k)));
      }
    } catch (_) {}
    const u = new URL(location.href);
    u.searchParams.set('u', Date.now());
    location.replace(u.toString());
  }

  function mount() {
    if (document.getElementById('refreshBtn')) return;
    const b = document.createElement('button');
    b.id = 'refreshBtn';
    b.className = 'refresh-btn';
    b.type = 'button';
    b.title = 'تحديث الموقع';
    b.setAttribute('aria-label', 'تحديث الموقع');
    b.textContent = '🔄 تحديث';
    b.addEventListener('click', refresh);
    document.body.appendChild(b);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
