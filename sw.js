/* Guarda la app en el teléfono para que funcione sin internet. Cambie la versión al publicar cambios. */
const V='lluvia-v8';
const FILES=['./','index.html','manifest.webmanifest',  "img/apple-touch-icon.png",  "img/cuaderno-portada.jpg",  "img/icono-192.png",  "img/icono-512.png",  "img/icono-maskable-512.png",  "img/manual-01.jpg",  "img/manual-03.jpg",  "img/manual-04.jpg",  "img/manual-05.jpg",  "img/manual-06.jpg",  "img/manual-07.jpg",  "img/manual-08.jpg",  "img/manual-09.jpg",  "img/manual-10.jpg",  "img/manual-11.jpg",  "img/manual-12.jpg",  "img/manual-13.jpg",  "img/manual-14.jpg",  "img/manual-15.jpg",  "img/manual-16.jpg",  "img/manual-18.jpg",  "hoja-pasos.html",  "img/pluviometro.jpg",  "img/tipos-lluvia.jpg","img/tipos/tipo-1.png","img/tipos/tipo-2.png","img/tipos/tipo-3.png","img/tipos/tipo-4.png","img/tipos/tipo-5.png","img/tipos/tipo-6.png","img/tipos/tipo-7.png","img/tipos/tipo-8.png","img/ic-anotar.jpg","img/ic-cuaderno.jpg","img/ic-avisar.jpg","img/pic/f1.jpg","img/pic/f2.jpg","img/pic/f3.jpg","img/pic/f4.jpg","img/pic/f5.jpg","img/pic/f6.jpg","img/pic/f7.jpg","img/pic/f8.jpg","img/pic/f9.jpg","img/pic/pg10.jpg","img/pic/pg11.jpg","img/pic/pg13.jpg","img/pic/pg14.jpg","img/pic/pg15.jpg","img/pic/pg3.jpg","img/pic/pg4.jpg","img/pic/pg5.jpg","img/pic/pg6.jpg","img/pic/pg8.jpg","img/pic/pg9.jpg","img/pic/pluvio.jpg","img/pic/portada.jpg","img/pic/rayos.jpg","img/pic/tcover.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res}).catch(()=>r)));return}
  /* primero la red (para ver cambios), y si no hay internet, lo guardado */
  e.respondWith(fetch(e.request).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp));return res}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))));
});
