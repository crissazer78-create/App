/* Touchline, Home Screen version: keeps every file of the game on the phone, then answers from there.
   ?v= makes the host's own store give the files of this version. */
const V='2c144bc284', NAME='touchline-'+V, FILES=["./", "three.min.js", "archivo-ext.woff2", "archivo.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "manifest.webmanifest", "assets/body.json", "assets/cloth.webp", "assets/crowd.webp", "assets/lod.json", "assets/motion.json", "assets/new.webp", "assets/shirt.webp", "assets/skin.webp"];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil((async()=>{ const c=await caches.open(NAME);
  for(const f of FILES){ if(await c.match(f)) continue; const r=await fetch(f+'?v='+V,{cache:'reload'}); if(!r.ok) throw new Error(f+' '+r.status); await c.put(f,r); } })()); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ for(const k of await caches.keys()) if(k.startsWith('touchline-')&&k!==NAME) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('fetch',e=>{ const q=e.request, u=new URL(q.url); if(q.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith((async()=>{ const c=await caches.open(NAME), hit=await c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true}); return hit||fetch(q); })()); });
