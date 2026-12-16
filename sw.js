// Network-first: नया बदलाव तुरंत दिखे, ऑफलाइन में कैश से चले
const C="tgp-v4";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.json","icon.svg","icon-192.png","icon-512.png"])))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
 const u=e.request.url,own=u.startsWith(self.location.origin),sdk=u.startsWith("https://www.gstatic.com/firebasejs/");
 if(!own&&!sdk)return; // Firebase login/Firestore सीधे नेटवर्क से
 e.respondWith(fetch(e.request).then(r=>{if(r&&r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||(e.request.mode==="navigate"?caches.match("index.html"):undefined))))});
