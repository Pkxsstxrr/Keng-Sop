var CACHE="tiw-v1";
var CDN="https://cdnjs.cloudflare.com/ajax/libs/";
var FILES=["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png",
  CDN+"jszip/3.10.1/jszip.min.js",CDN+"pdf.js/3.11.174/pdf.min.js",CDN+"pdf.js/3.11.174/pdf.worker.min.js"];
self.addEventListener("install",function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){return Promise.allSettled(FILES.map(function(f){return c.add(f)}))}));
});
/* network first so updates arrive, cache when offline; the AI API is never cached */
self.addEventListener("fetch",function(e){
  var u=new URL(e.request.url);
  if(e.request.method!=="GET"||(u.origin!==location.origin&&!/^cdn(js\.cloudflare\.com|\.jsdelivr\.net)$/.test(u.hostname)))return;
  e.respondWith(fetch(e.request).then(function(r){
    if(r.ok){var copy=r.clone();caches.open(CACHE).then(function(c){c.put(e.request,copy)})}
    return r;
  }).catch(function(){return caches.match(e.request,{ignoreSearch:true}).then(function(r){return r||Response.error()})}));
});
