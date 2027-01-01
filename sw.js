const name='paparas-stock-v16'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./','./index.html','./icon.png','./manifest.webmanifest'])))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(fetch(e.request).catch(()=>caches.open(name).then(c=>c.match(e.request))))}
