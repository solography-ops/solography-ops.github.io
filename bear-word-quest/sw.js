// 離線快取：玩過一次以後，沒有網路也能玩（版本 3eee84b8445，每次更新遊戲都會換新）。範圍只限 /bear-word-quest/。
const CACHE='bwq-3eee84b8445', FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install', e=>{ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bwq-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET' || u.origin!==location.origin || !u.pathname.includes('/bear-word-quest/')) return;
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(r=>r || fetch(e.request))); });
