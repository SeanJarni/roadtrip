/* newest copy when online, saved copy when offline */
const C='roadtrip-1',F=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('roadtrip-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const old=await c.match(r,{ignoreSearch:true}),net=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});net.catch(()=>{});
  if(!old)return net;return Promise.race([net.then(x=>x.ok?x:old),new Promise(k=>setTimeout(k,2500,old))]).catch(()=>old)}))});
