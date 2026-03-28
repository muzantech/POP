const CACHE_NAME = 'flyhost-v6';
const STATIC_ASSETS = [
    '/',
    '/global.css',
    '/notifications.js',
    '/manifest.json',
    '/dashboard',
    '/pricing',
    '/status',
    '/login',
    '/register',
    '/onboarding',
    '/404',
];

// Offline fallback page (inline)
const OFFLINE_HTML = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hors ligne — FLYHOST</title>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800;900&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#09090B;color:#FAFAFA;font-family:'Plus Jakarta Sans',sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center}
.icon{font-size:72px;margin-bottom:24px}
h1{font-size:28px;font-weight:900;letter-spacing:-1px;margin-bottom:12px;color:#FACC15}
p{color:#71717A;font-size:15px;max-width:340px;line-height:1.6;margin-bottom:32px}
a{padding:14px 28px;background:#FACC15;color:#09090B;border-radius:50px;font-weight:800;font-size:14px;text-decoration:none;display:inline-block}
a:hover{background:#FDE047}
</style>
</head>
<body>
<div class="icon">📡</div>
<h1>Vous êtes hors ligne</h1>
<p>La connexion internet semble indisponible. Vérifiez votre connexion et réessayez.</p>
<a onclick="location.reload()">Réessayer</a>
</body>
</html>`;

// ─── Install ──────────────────────────────────────────────────────────────────
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            // Cache static assets individually (ignore failures for dynamic routes)
            return Promise.allSettled(
                STATIC_ASSETS.map(url =>
                    cache.add(url).catch(() => null)
                )
            );
        })
    );
    self.skipWaiting();
});

// ─── Activate ─────────────────────────────────────────────────────────────────
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys =>
            Promise.all(
                keys
                    .filter(k => k !== CACHE_NAME)
                    .map(k => caches.delete(k))
            )
        )
    );
    self.clients.claim();
});

// ─── Fetch ────────────────────────────────────────────────────────────────────
self.addEventListener('fetch', event => {
    const { request } = event;

    // Only handle GET requests
    if (request.method !== 'GET') return;

    // Skip API calls — always fetch live
    if (request.url.includes('/api/')) return;

    // Skip chrome-extension and non-http requests
    if (!request.url.startsWith('http')) return;

    const url = new URL(request.url);

    // CSS/JS/fonts — cache first, then network
    if (
        url.pathname.endsWith('.css') ||
        url.pathname.endsWith('.js') ||
        url.pathname.endsWith('.woff2') ||
        url.pathname.endsWith('.woff') ||
        url.hostname.includes('fonts.googleapis.com') ||
        url.hostname.includes('fonts.gstatic.com') ||
        url.hostname.includes('cdnjs.cloudflare.com')
    ) {
        event.respondWith(
            caches.match(request).then(cached => {
                if (cached) return cached;
                return fetch(request).then(res => {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then(c => c.put(request, clone));
                    return res;
                });
            })
        );
        return;
    }

    // HTML pages — network first, fall back to cache, then offline page
    event.respondWith(
        fetch(request)
            .then(res => {
                const clone = res.clone();
                caches.open(CACHE_NAME).then(c => c.put(request, clone));
                return res;
            })
            .catch(async () => {
                const cached = await caches.match(request);
                if (cached) return cached;
                // Return offline fallback
                return new Response(OFFLINE_HTML, {
                    headers: { 'Content-Type': 'text/html; charset=utf-8' }
                });
            })
    );
});

// ─── Push notifications (future) ──────────────────────────────────────────────
self.addEventListener('push', event => {
    if (!event.data) return;
    try {
        const data = event.data.json();
        event.waitUntil(
            self.registration.showNotification(data.title || 'FLYHOST', {
                body: data.body || '',
                icon: '/favicon.ico',
                badge: '/favicon.ico',
                data: { url: data.url || '/dashboard' }
            })
        );
    } catch (_) {}
});

self.addEventListener('notificationclick', event => {
    event.notification.close();
    const url = event.notification.data?.url || '/dashboard';
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then(wins => {
            const w = wins.find(w => w.url.includes(url) && 'focus' in w);
            return w ? w.focus() : clients.openWindow(url);
        })
    );
});
