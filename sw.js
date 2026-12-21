// Lehater V4.4.1 PWA - dedicated, scope-isolated app shell cache.
const PREFIX = 'lehater-pwa-'+self.registration.scope+'-';
const CACHE = PREFIX+'4.4.1';
const BASE = self.registration.scope;
const SHELL = ['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png','./icons/icon-maskable-512.png'].map(p=>new URL(p,BASE).href);
const INDEX = new URL('./index.html',BASE).href;
self.addEventListener('install', event => {
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(SHELL.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate', event=>{
 event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin || !url.href.startsWith(BASE))return;
 // Only handle the app itself, never unrelated server resources.
 const canonical=new URL(url.pathname,url.origin).href;
 if(req.mode==='navigate'){
  if(canonical!==BASE&&canonical!==INDEX)return;
  event.respondWith((async()=>{
   const c=await caches.open(CACHE);
   try{
    const response=await fetch(req,{cache:'no-cache'});
    if(response.ok){await c.put(INDEX,response.clone());return response;}
    if(response.status>=500){const cached=await c.match(INDEX);if(cached)return cached;}
    return response;
   }catch{
    const cached=await c.match(INDEX);
    return cached||new Response('Lehater 尚未完成首次离线缓存，请联网打开一次。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
   }
  })());
 }else if(SHELL.includes(canonical)){
  event.respondWith((async()=>{
   const c=await caches.open(CACHE);
   const cached=await c.match(canonical);
   if(cached)return cached;
   const res=await fetch(req);if(res.ok)await c.put(canonical,res.clone());return res;
  })());
 }
});
