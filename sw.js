/* Touchline, Home Screen version: keeps every file of the game on the phone, then answers from there. */
const NAME='touchline-fcc9af1c2f', FILES=["./", "three.min.js", "archivo.woff2", "archivo-ext.woff2", "assets/body.json", "assets/cloth.webp", "assets/crowd.webp", "assets/motion.json", "assets/new.webp", "assets/skin.webp", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener('install',e=>{ e.waitUntil((async()=>{ const c=await caches.open(NAME);
  for(const f of FILES){ if(await c.match(f)) continue; const r=await fetch(f,{cache:'reload'}); if(!r.ok) throw new Error(f+' '+r.status); await c.put(f,r); } })()); });
self.addEventListener('activate',e=>{ e.waitUntil((async()=>{ for(const k of await caches.keys()) if(k.startsWith('touchline-')&&k!==NAME) await caches.delete(k); await self.clients.claim(); })()); });
self.addEventListener('fetch',e=>{ const q=e.request, u=new URL(q.url); if(q.method!=='GET'||u.origin!==location.origin) return;
  e.respondWith((async()=>{ const c=await caches.open(NAME), hit=await c.match(q.mode==='navigate'?'./':q,{ignoreSearch:true}); return hit||fetch(q); })()); });
