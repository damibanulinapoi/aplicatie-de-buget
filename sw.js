// Online: always the newest index.html. Offline: the last one that loaded.
const CACHE='buget-v1';
const CORE=["./", "manifest.webmanifest", "favicon.ico", "icons/icon.svg", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('buget-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
const keep=(req,res)=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith(fetch(r.url,{cache:'no-cache'}).then(res=>res.ok?keep('./',res):caches.match('./').then(c=>c||res)).catch(()=>caches.match('./')));return}
 const font=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin===location.origin||font)e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>keep(r,res))));
 // exchange rates and everything else go straight to the network
});
