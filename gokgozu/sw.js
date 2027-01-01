// Teleskobun Wi-Fi ağında internet yokken de açılsın: önce ağ, olmazsa kayıt
const A='gokgozu-12',F=['./','index.html','stil.css','leaflet.css','leaflet.js','app.js','core.js','stack.js','ilce.js','stars.json','dso.json','constellations.json','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(A).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('gokgozu-')&&x!=A).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(A),h=await c.match(e.request,{ignoreSearch:true}),n=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(e.request,r.clone());return r});if(!h)return n;n.catch(()=>{});return Promise.race([n.catch(()=>h),new Promise(r=>setTimeout(()=>r(h),2500))])})())});
