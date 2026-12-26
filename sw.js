// Guarda os catecismos no aparelho para abrirem sem internet.
// Com internet, confere em segundo plano se algum arquivo mudou: a novidade aparece na abertura seguinte.
// Só é preciso mexer aqui se entrar um arquivo novo no app: inclua o nome em F e aumente o número em C.
const C='catecismos-v2';
const F=['./','temas.html','cic.html','piox.html','trento.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('catecismos-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const k=u.origin+u.pathname.replace(/index\.html$/,'');
  const rede=()=>fetch(k,{cache:'no-cache'});
  e.respondWith(caches.open(C).then(async c=>{
    const g=await c.match(k);
    if(!g)return fetch(e.request);
    e.waitUntil(rede().then(r=>r.ok&&!r.redirected?c.put(k,r):undefined).catch(()=>{}));
    return g;
  }));
});
