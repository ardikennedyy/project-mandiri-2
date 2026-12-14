// Network-First Service Worker (v2) for Warung Masakan Betawi ARKA PWA
// Never returns undefined to event.respondWith() to prevent Chrome ERR_FAILED
const CACHE_NAME = "warung-arka-pwa-v2";
const PRECACHE_URLS = ["/", "/menu", "/detail-paket", "/kontak", "/icons/icon-192.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .catch(() => {
        // Ignore individual precache failures
      })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  // Bypass non-GET, API routes, and cross-origin requests (Supabase, Maps, etc.)
  if (
    request.method !== "GET" ||
    !request.url.startsWith(self.location.origin) ||
    request.url.includes("/api/")
  ) {
    return;
  }

  // Handle page navigations safely with cached fallback + offline HTML response
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached =
            (await caches.match(request)) || (await caches.match("/"));
          if (cached) return cached;

          return new Response(
            `<!doctype html>
            <html lang="id">
              <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width,initial-scale=1" />
                <title>Warung Masakan Betawi ARKA</title>
                <style>
                  body{font-family:system-ui,sans-serif;background:#FFF8F0;color:#4A2A1A;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;padding:24px;text-align:center}
                  .card{max-width:360px;background:#FFF3D8;border:2px solid #D4A83A;border-radius:24px;padding:28px}
                  h1{color:#1F5C3F;font-size:20px;margin:0 0 8px}
                  p{font-size:14px;color:#6E4A36;margin:0 0 20px;line-height:1.5}
                  button{background:#1F5C3F;color:#fff;border:0;border-radius:12px;padding:12px 20px;font-weight:700;font-size:14px;cursor:pointer}
                </style>
              </head>
              <body>
                <div class="card">
                  <h1>Koneksi Internet Terputus</h1>
                  <p>Mohon periksa sinyal HP Anda, lalu ketuk tombol di bawah untuk memuat ulang Warung Masakan Betawi ARKA.</p>
                  <button onclick="location.reload()">Muat Ulang</button>
                </div>
              </body>
            </html>`,
            {
              status: 200,
              headers: { "Content-Type": "text/html; charset=utf-8" },
            }
          );
        })
    );
    return;
  }

  // Static same-origin assets: network first, fallback to cache
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
        }
        return response;
      })
      .catch(async () => {
        const cached = await caches.match(request);
        return cached || Response.error();
      })
  );
});
