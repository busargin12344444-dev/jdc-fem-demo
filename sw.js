'use strict';
const SCOPE=self.registration.scope;
// Keep scoped caches outside the legacy workers' origin-wide cleanup prefix.
const PREFIX='jdc-fem-mobile:scope:'+encodeURIComponent(SCOPE)+':';
const CACHE=PREFIX+'b5dcc090cc4a1c253345';
const files=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./pwa.js'];
const urls=files.map(p=>new URL(p,SCOPE).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=e.request.url,home=new URL('./',SCOPE).href;
 if(e.request.mode==='navigate'&&(url===home||url===urls[0])){e.respondWith(caches.open(CACHE).then(c=>c.match(urls[0])).then(r=>r||fetch(e.request)));return;}
 if(urls.includes(url))e.respondWith(caches.open(CACHE).then(c=>c.match(url)).then(r=>r||fetch(e.request)));
});
