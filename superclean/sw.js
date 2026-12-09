// Super Clean offline support: always try the network first (bypassing the browser cache),
// fall back to the saved copy when there is no internet.
// Bump CACHE on every change so phones pick up the new version.
const CACHE='superclean-v27-1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./logo.svg'];
const CDN=['https://www.gstatic.com/firebasejs/','https://cdnjs.cloudflare.com/','https://fonts.googleapis.com/','https://fonts.gstatic.com/'];
// Saved at install too (v26), so the invoice PDF and the fonts work on a phone that never made a PDF online.
// Keep these two URLs the same as the ones in index.html (loadH2P and the fonts <link>).
const H2P='https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
const FONTS='https://fonts.googleapis.com/css2?family=Reem+Kufi:wght@500;600;700&family=Marcellus&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';
async function keep(c,url){try{const r=await fetch(url,{mode:'cors'});if(r.ok)await c.put(url,r.clone());return r}catch(e){return null}}
async function extras(){const c=await caches.open(CACHE);await keep(c,H2P);
  const r=await keep(c,FONTS);if(!r||!r.ok)return;const css=await r.text();
  const urls=[...new Set((css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g)||[]))];
  await Promise.all(urls.map(u=>keep(c,u)))}
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>extras().catch(()=>{})));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('superclean-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),scope=new URL(self.registration.scope).pathname;
  const mine=url.origin===location.origin&&url.pathname.startsWith(scope),cdn=CDN.some(p=>e.request.url.startsWith(p));
  if(!mine&&!cdn)return;
  const net=mine?fetch(e.request,{cache:'no-cache'}):fetch(e.request);
  e.respondWith(net.then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:mine}).then(r=>r||(mine?caches.match('./index.html'):Response.error()))));
});
