const C='seven-days-island-c7c306a933',F=["./","./assets/index-BjujI0nh.js","./assets/decol-700-Gvv0yrMr.woff2","./assets/index-jUdggMUQ.css","./assets/maru-500-D6wsQGCO.woff2","./assets/maru-700-C2wn5oXv.woff2","./manifest.webmanifest","./icon-192.png","./icon-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('seven-days-island-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
if(r.mode==='navigate'){e.respondWith(fetch(r).catch(()=>caches.match('./',{ignoreVary:true})));return}
e.respondWith(caches.match(r,{ignoreVary:true}).then(h=>h||fetch(r)))});