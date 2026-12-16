const VERSION='0.62',CACHE='mini-railway-v62';
const FILES=['./','./index.html','./mini_railway_maps.js','./mini_railway_scores.json','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'}))))));
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')e.waitUntil(self.skipWaiting());if(e.data?.type==='VERSION')e.source?.postMessage({type:'VERSION',version:VERSION});});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mini-railway-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;e.respondWith(caches.open(CACHE).then(async c=>{if(e.request.mode==='navigate')return await c.match('./index.html')||fetch(e.request);if(e.request.url.endsWith('/mini_railway_scores.json'))return fetch(e.request).catch(()=>c.match(e.request));return await c.match(e.request)||fetch(e.request)}));});
