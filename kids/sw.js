// «خطوة خطوة» يشتغل من غير نت: بيجرّب النت الأول، ولو مفيش بيستخدم النسخة المحفوظة.
// غيّر CACHE مع كل تعديل عشان الأجهزة تاخد النسخة الجديدة.
const CACHE='khatwa-v1-3';
const FILES=["./", "./index.html", "./content.js", "./manifest.webmanifest", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./img/cat.webp", "./img/dog.webp", "./img/cow.webp", "./img/horse.webp", "./img/duck.webp", "./img/chicken.webp", "./img/lion.webp", "./img/elephant.webp", "./img/apple.webp", "./img/banana.webp", "./img/orange.webp", "./img/grapes.webp", "./img/strawberry.webp", "./img/egg.webp", "./img/carrot.webp", "./img/cucumber.webp", "./img/cup.webp", "./img/bed.webp", "./img/shoe.webp", "./img/door.webp", "./img/clock.webp", "./img/toothbrush.webp", "./img/car.webp", "./img/bus.webp", "./img/train.webp", "./img/airplane.webp"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('khatwa-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url),scope=new URL(self.registration.scope).pathname;
  if(url.origin!==location.origin||!url.pathname.startsWith(scope))return;
  const isImg=url.pathname.includes('/img/');
  if(isImg){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return n})));return}
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
