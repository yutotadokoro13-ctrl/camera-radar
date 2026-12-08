// アプリ本体はキャッシュ優先、データは通信優先（圏外ならキャッシュ）、地図タイルは見た分だけ保存
const V='radar-v4',SHELL=['./','index.html','vendor/leaflet.js','vendor/leaflet.css','vendor/markercluster.js','vendor/MarkerCluster.css','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='tiles').map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(u.hostname==='cyberjapandata.gsi.go.jp'){e.respondWith(caches.open('tiles').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok||n.type==='opaque')c.put(e.request,n.clone());return n}))));return}
 if(u.origin!==location.origin)return;
 if(/\.json$/.test(u.pathname)||u.pathname.endsWith('/')||u.pathname.endsWith('index.html')){
  e.respondWith(fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n}).catch(()=>caches.match(e.request)));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
