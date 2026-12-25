const CACHE = 'money-planner-v6-5-0';
const APP_FILES = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];
const SUPABASE_CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2';
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(APP_FILES.map(async path => { try { await cache.add(path); } catch (_) {} }));
    // Cache the Supabase SDK for offline startup when the CDN is reachable.
    try { const r = await fetch(SUPABASE_CDN, { mode: 'cors', cache: 'reload' }); if (r.ok) await cache.put(SUPABASE_CDN, r); } catch (_) {}
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('money-planner-') && name !== CACHE).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin && req.url !== SUPABASE_CDN) return;
  // Network-first for HTML so GitHub Pages updates appear promptly; cached copy is offline fallback.
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname === '/') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try { const fresh = await fetch(req, { cache: 'no-store' }); if (fresh.ok) cache.put('./index.html', fresh.clone()); return fresh; }
      catch (_) { return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error(); }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(req);
    const network = fetch(req).then(response => { if (response.ok) cache.put(req, response.clone()); return response; }).catch(() => null);
    return cached || await network || Response.error();
  })());
});
