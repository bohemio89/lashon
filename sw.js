/* el audio (voz-*) lo guarda la app aparte, para no bajarlo de nuevo en cada cambio */
const C='lashon-7fddb88a',F=['./','manifest.webmanifest','icono-192.png','icono-512.png','icono-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lashon-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.url.includes('/voz-')||r.url.includes('goatcounter')||r.url.includes('/panel.html'))return;
 const doc=r.mode==='navigate';
 const net=()=>fetch(r).then(x=>{if(x.ok||x.type==='opaque'){const y=x.clone();caches.open(C).then(c=>c.put(doc?'./':r,y))}return x});
 e.respondWith(doc?net().catch(()=>caches.match('./')):caches.match(r).then(x=>x||net()))});
