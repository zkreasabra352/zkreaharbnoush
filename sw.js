const C='hb-v9',A=['./','./index.html','./manifest.json','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin)return;
e.respondWith((async()=>{const c=await caches.match(r,{ignoreSearch:true});const n=fetch(r).then(x=>{if(x&&x.ok){const y=x.clone();caches.open(C).then(k=>k.put(r,y))}return x});if(c){n.catch(()=>{});return c}try{return await n}catch{return (await caches.match('./index.html'))||new Response('offline',{status:503})}})())});
