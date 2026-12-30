/* 인터넷이 없어도 열리게 한다. 기록은 여기에 담기지 않는다. */
const V='diary-4365c7780d',F='diary-fonts',SHELL=['./','index.html','cal.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('diary-')&&x!==V&&x!==F).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))return e.respondWith(caches.open(F).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok)c.put(r,n.clone());return n}));
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);try{const n=await fetch(r,{signal:AbortSignal.timeout?.(4000)});if(n.ok)c.put(r,n.clone());return n}catch(x){return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):undefined)||Response.error()}})())});
