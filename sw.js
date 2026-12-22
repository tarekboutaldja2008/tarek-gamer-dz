const C='tg-v7',F=["pro.js","qr.js","tools.html","about.html", "account.html", "admin.html", "anime.html", "app.js", "channels.html", "contact.html", "content.js", "downloads.html", "events.html", "extras.js", "faq.html", "gallery.html", "guides.html", "icon-192.png", "icon-512.png", "index.html", "logo.png", "manifest.json", "media.html", "news.html", "partners.html", "privacy.html", "ramadan.html", "requests.html", "rules.html", "services.html", "settings.html", "shop.html", "store.html", "style.css", "ui.js", "terms.html"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(location.origin))return;
e.respondWith(fetch(r).then(n=>{if(n.status===200){const k=n.clone();caches.open(C).then(c=>c.put(r,k))}return n}).catch(()=>caches.match(r)))});
