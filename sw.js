const C='studio-v1',FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(n=>{if(n.ok){const copy=n.clone();caches.open(C).then(c=>c.put(r,copy));}return n;}).catch(()=>caches.match(r,{ignoreSearch:true})));});
