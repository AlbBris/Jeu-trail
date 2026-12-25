const CACHE='trail-run-v80-20261225';
const core=['./','./index.html','./game.js?v=80','./trail.css?v=80','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./atelier-perso.html','./sprites/coureur-animations.png?v=56'];
const scenes=[
 "./assets/Female.webp",
 "./assets/Male.webp",
 "./assets/boots.webp",
 "./assets/diago.webp",
 "./assets/forest.webp",
 "./assets/forest_back.webp",
 "./assets/forest_dirt.png",
 "./assets/forest_obstacles.webp",
 "./assets/gear-0.webp",
 "./assets/gear-1.webp",
 "./assets/gear-2.webp",
 "./assets/gear-3.webp",
 "./assets/gear-4.webp",
 "./assets/gear-5.webp",
 "./assets/lyon.webp",
 "./assets/millau.webp",
 "./assets/sancy.webp",
 "./assets/summit.webp",
 "./assets/utmb.webp",
 "./assets/sand.webp",
 "./assets/valley.webp",
 "./assets/millau/panorama-1.webp?v=61",
 "./assets/millau/panorama-2.webp?v=61",
 "./assets/millau/panorama-3.webp?v=61",
 "./assets/millau/panorama-4.webp?v=61",
 "./assets/millau/panorama-5.webp?v=61"
];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll([...core,...scenes].map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('trail-run-')&&key!==CACHE)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(req.mode==='navigate'){
   try{
    const live=await fetch(req,{cache:'no-store'});
    if(live.ok)return live;
   }catch{}
   return await cache.match(req,{ignoreSearch:true})||cache.match('./index.html');
  }
  return await cache.match(req)||fetch(req);
 })());
});
