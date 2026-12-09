// réseau d'abord, copie locale si le téléphone est hors ligne
const CACHE='veille-12';
const BASE=['./','index.html','style.css','app.js','manifest.webmanifest','data/latest.json','data/latest.en.json','data/index.json','fonts/funnel-display-latin-400-normal.woff2','fonts/funnel-display-latin-600-normal.woff2','fonts/funnel-display-latin-800-normal.woff2','fonts/funnel-sans-latin-300-normal.woff2','fonts/funnel-sans-latin-400-normal.woff2','fonts/funnel-sans-latin-600-normal.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('veille-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(fetch(r,{cache:'no-cache'}).then(rep=>{if(rep.ok){const c=rep.clone();caches.open(CACHE).then(x=>x.put(r,c))}return rep}).catch(()=>caches.match(r,{ignoreSearch:true})))});
