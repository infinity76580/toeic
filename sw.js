// Garde l'app en mémoire pour qu'elle s'ouvre sans connexion. V change à chaque mise à jour.
const V='toeic-8ddcb3a35c',AUDIO='toeic-audio-1',CORE=["./", "app.js", "art.js", "audio.js", "fonts/fonts.css", "fonts/saira-semi-condensed-latin-600-normal.woff2", "fonts/saira-semi-condensed-latin-700-normal.woff2", "fonts/saira-semi-condensed-latin-800-normal.woff2", "fonts/source-sans-3-latin-400-italic.woff2", "fonts/source-sans-3-latin-400-normal.woff2", "fonts/source-sans-3-latin-600-normal.woff2", "fonts/source-sans-3-latin-700-normal.woff2", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png", "lessons.js", "listening.js", "manifest.webmanifest", "production.js", "pwa.js", "reading.js", "trad.js", "vocab.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==AUDIO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
 if(r.mode==='navigate'){e.respondWith(caches.match('./').then(m=>m||fetch(r)));return}
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))});
