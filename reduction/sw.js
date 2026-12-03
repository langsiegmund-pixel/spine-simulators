/* Reduction Simulator 3D: offline copy. Build 3.3.0 (829c0f4c). */
var CACHE="reduction-3.3.0-829c0f4c";
var CORE=["./","manifest.webmanifest","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/icon-512-maskable.png"];
self.addEventListener("install",function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(CORE.map(function(u){return new Request(u,{cache:"reload"});}));}).then(function(){return self.skipWaiting();}));
});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(keys){
    var old=keys.filter(function(k){return k.indexOf("reduction-")===0&&k!==CACHE;});
    return Promise.all(old.map(function(k){return caches.delete(k);})).then(function(){return self.clients.claim();}).then(function(){
      if(!old.length)return;
      return self.clients.matchAll({type:"window"}).then(function(cs){cs.forEach(function(c){c.postMessage({type:"updated",version:"3.3.0"});});});
    });
  }));
});
self.addEventListener("fetch",function(e){
  var r=e.request;
  if(r.method!=="GET")return;
  var u=new URL(r.url);
  if(u.origin!==self.location.origin)return;
  var key=r.mode==="navigate"?"./":r;
  e.respondWith(caches.open(CACHE).then(function(c){
    return c.match(key,{ignoreSearch:true}).then(function(hit){
      if(hit)return hit;
      return fetch(r).then(function(res){
        if(res&&res.ok&&res.type==="basic"&&r.mode!=="navigate")c.put(r,res.clone());
        return res;
      }).catch(function(){return c.match("./");});
    });
  }));
});
