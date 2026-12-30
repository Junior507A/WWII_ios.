const prefix='wwiii-'+self.registration.scope+'-',version=prefix+'eacf8ed86547'
self.addEventListener('install',event=>event.waitUntil(caches.open(version).then(c=>c.addAll(['index.html','icon.png','manifest.webmanifest'])).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==version).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||!event.request.url.startsWith(self.registration.scope))return
 event.respondWith(caches.open(version).then(async c=>await c.match(event.request.mode==='navigate'?'index.html':event.request)||fetch(event.request)))
})