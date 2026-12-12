const C='nv-shell-v4',SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);if(u.origin!=location.origin)return;if(u.searchParams.has('nv')){e.respondWith(fetch(r,{cache:'no-store'}));return}
e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))))});

self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={title:'New message',body:e.data&&e.data.text()}}
e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cl=>{if(cl.some(c=>c.visibilityState==='visible'&&c.focused))return;return self.registration.showNotification(d.title||'Gyaan Vault',{body:d.body||'',tag:d.tag||'gv',renotify:true,icon:'icon-192.png',badge:'icon-192.png',data:d.data||{}})}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const cid=(e.notification.data||{}).cid;e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cl=>{const w=cl.find(c=>c.url.startsWith(self.registration.scope));if(w){w.focus();w.postMessage({gvOpen:true,cid});return}return self.clients.openWindow('./'+(cid?'?chat='+cid:''))}))});
