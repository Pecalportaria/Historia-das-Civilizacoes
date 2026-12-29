const C="civilizacoes-v1";
const F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{
const r=e.request,u=new URL(r.url);
if(r.method!="GET"||!(u.origin==location.origin||u.hostname.startsWith("fonts.")))return;
e.respondWith(fetch(r).then(res=>{if(res.ok||res.type=="opaque"){const k=res.clone();caches.open(C).then(c=>c.put(r,k))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
