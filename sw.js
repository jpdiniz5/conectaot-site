const C='conectaot-v6';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/produtos','/industria','/digital','/brand/conectaot-icone.svg'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
const g=()=>caches.match(r,{ignoreSearch:r.mode==='navigate'});
e.respondWith(fetch(r).then(async res=>{if(res.ok){const cp=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,cp)).catch(()=>{}))}else if(res.status>=500)return(await g())||res;return res}).catch(async()=>(await g())||(r.mode==='navigate'&&await caches.match('/'))||Response.error()))});
