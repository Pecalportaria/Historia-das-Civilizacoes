const C="civilizacoes-v2";
const F=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:"reload"})))));self.skipWaiting()});
// apaga só caches antigos deste app (o endereço é dividido com outros)
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("civilizacoes-")&&n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
const r=e.request;
if(r.method!="GET"||!r.url.startsWith(self.registration.scope))return;
const cache=caches.open(C);
const rede=cache.then(c=>fetch(r,{cache:"no-cache"}).then(async res=>{if(res.ok)await c.put(r,res.clone());return res}));
e.waitUntil(rede.catch(()=>{}));
e.respondWith(cache.then(c=>c.match(r,{ignoreSearch:true})).then(salvo=>salvo||rede));
});
