// NetLab Pocket — Service Worker. Incrémenter CACHE_NAME à chaque publication.
const CACHE_NAME='netlab-pocket-v1';
const PREFIX='netlab-pocket-';
const CORE=['./','./index.html','./manifest.json','./assets/icon-192.png','./assets/icon-512.png','./assets/icon-maskable-512.png','./assets/topologie-lan.svg'];
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(CACHE_NAME);await c.addAll(CORE);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE_NAME).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==self.location.origin)return;e.respondWith((async()=>{const c=await caches.open(CACHE_NAME),hit=await c.match(r,{ignoreSearch:true});if(hit)return hit;try{const res=await fetch(r);if(res.ok)await c.put(r,res.clone());return res}catch(_){if(r.mode==='navigate')return(await c.match('./index.html'))||new Response('NetLab Pocket indisponible hors ligne.',{status:503});return new Response('',{status:503})}})())});
