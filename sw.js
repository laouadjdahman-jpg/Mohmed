const CACHE = 'ens-v1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
// الشبكة أولاً، والنسخة المخزنة عند انقطاعها. بيانات Supabase لا تُخزَّن.
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || ![location.hostname, 'cdn.jsdelivr.net', 'cdnjs.cloudflare.com'].includes(url.hostname)) return;
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return res;
  }).catch(() => caches.match(e.request).then(r => r || Response.error())));
});
