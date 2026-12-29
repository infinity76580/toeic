// Installation sur l'écran d'accueil et fonctionnement sans connexion
{
const app=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
addEventListener('click',e=>{const a=e.target.closest?.('a[href^="http"]');if(a){a.target='_blank';a.rel='noopener'}},true);
const box=document.getElementById('install');
if(!app&&ios){box.hidden=false;document.getElementById('later').onclick=()=>{box.hidden=true}}
if('serviceWorker'in navigator&&isSecureContext){
 navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(async()=>{
  if(ios&&!app)return; // dans Safari, on attend l'installation : l'app a sa propre mémoire
  // les sons se téléchargent un par un, en arrière-plan, pour marcher aussi hors connexion
  const files=[...new Set(Object.values(AUD).map(a=>a[0]))],c=await caches.open('toeic-audio-1');let n=0;
  for(const f of files){const u=new URL(`audio/${f}.mp3`,location.href).href;if(await c.match(u)){n++;continue}try{const r=await fetch(u);if(r.ok){await c.put(u,r);n++}}catch{break}}
  const e=document.getElementById('offline');if(n===files.length&&!localStorage.toeicOff){try{localStorage.toeicOff=1}catch{}e.hidden=false;setTimeout(()=>e.hidden=true,6000)}
 }).catch(()=>{});
 navigator.storage?.persist?.().catch(()=>{});
}}
