// 離線快取：玩過一次以後，沒有網路也能玩（版本 cf2ea397d6a，每次更新遊戲都會換新）。範圍只限 /bear-word-quest/。
// 語音 mp3 不經過這裡（iPad 播放音檔需要分段讀取），交給瀏覽器一般快取；沒網路時遊戲會自動改用內建朗讀。
const CACHE='bwq-23865437', FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install', e=>{ self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))); });
self.addEventListener('activate', e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('bwq-23865437')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', e=>{ const u=new URL(e.request.url); if(e.request.method!=='GET' || u.origin!==location.origin || !u.pathname.includes('/bear-word-quest/') || u.pathname.includes('/voice/')) return;
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(r=>r || fetch(e.request))); });
