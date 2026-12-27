const CACHE='jx-v1';
const CORE=['/','/index.html','/vendor/three/three.module.min.js','/vendor/three/addons/controls/OrbitControls.js','/vendor/three/addons/environments/RoomEnvironment.js','/vendor/three/addons/geometries/RoundedBoxGeometry.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url),font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);
 if(r.method!=='GET'||(u.origin!==location.origin&&!font))return;
 const net=()=>fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)))}return res});
 const saved=()=>caches.match(r,{ignoreSearch:!font});
 // pages: newest first so updates show up; libraries and fonts: saved copy first
 e.respondWith(r.mode==='navigate'?net().catch(()=>saved().then(x=>x||caches.match('/index.html'))):saved().then(x=>x||net()));
});
