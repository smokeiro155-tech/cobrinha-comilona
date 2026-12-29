// Busca sempre a versão nova; sem internet, usa a última que foi guardada.
const C='cobrinha-2',A=['./','manifest.webmanifest','config.js','firebase.js','icone-192.png','baloo-2-latin-700-normal.woff2','baloo-2-latin-800-normal.woff2'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
