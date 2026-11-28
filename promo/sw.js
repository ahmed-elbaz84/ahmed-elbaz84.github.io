// صانع الإعلانات: always try the network first, fall back to the saved copy offline.
// Bump CACHE on every change so phones pick up the new version.
const CACHE='promo-v8';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./logo.svg','./qr.png'];
const CDN=['https://fonts.googleapis.com/','https://fonts.gstatic.com/'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^promo-v\d/.test(k)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  // Share from WhatsApp/Messenger (Web Share Target): keep the text and files, then open the app.
  if(e.request.method==='POST'&&new URL(e.request.url).pathname===new URL('share',self.registration.scope).pathname){
    e.respondWith((async()=>{
      const scope=self.registration.scope,c=await caches.open('promo-share');
      try{const fd=await e.request.formData(),meta={text:['title','text','url'].map(k=>fd.get(k)).filter(v=>typeof v==='string'&&v.trim()).join('\n'),files:[]};
        let i=0;for(const f of fd.getAll('media')){if(!f||typeof f==='string')continue;const k=scope+'__share/'+(i++);
          await c.put(k,new Response(f,{headers:{'content-type':f.type||'application/octet-stream'}}));meta.files.push({k,type:f.type,name:f.name})}
        await c.put(scope+'__share/meta',new Response(JSON.stringify(meta),{headers:{'content-type':'application/json'}}))}catch(x){}
      return Response.redirect(scope+'?shared=1',303)})());
    return}
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),scope=new URL(self.registration.scope).pathname;
  if(url.pathname.startsWith(scope+'__video/')){e.respondWith(caches.open('promo-video').then(c=>c.match(e.request)).then(r=>r||new Response('',{status:404})));return}
  const mine=url.origin===location.origin&&url.pathname.startsWith(scope),cdn=CDN.some(p=>e.request.url.startsWith(p));
  if(!mine&&!cdn)return;
  const net=mine?fetch(e.request,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(net.then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:mine}).then(r=>r||(mine?caches.match('./index.html'):Response.error()))));
});
