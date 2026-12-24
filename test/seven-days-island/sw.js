const C='seven-days-island-f84a6f6e88',F=["./","./assets/index-2G_7DSE1.js","./assets/decol-700-BD4FOl9R.woff2","./assets/index-7iCb-QhO.css","./assets/maru-500-CKIpc-T-.woff2","./assets/maru-700-DZs6sKpX.woff2","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('seven-days-island-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('./',{ignoreVary:true})));return}
e.respondWith(caches.match(r,{ignoreVary:true}).then(h=>h||fetch(r)))});