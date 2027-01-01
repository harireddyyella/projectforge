const key='pf-expenses-1';
const files=['./','index.html','manifest.webmanifest','icon.svg','app.mjs','engine.mjs','../base.css','../shared.mjs','../desk.mjs'].map(s=>new URL(s,self.location.href).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!files.includes(e.request.url))return;
 e.respondWith(fetch(e.request).catch(async()=> (await caches.open(key)).match(e.request)));
});
