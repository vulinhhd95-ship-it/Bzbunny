// bzBunny service worker (alpha.32)
// Bump CACHE on every release so old cached assets are dropped.
const CACHE='bzbunny-v3-alpha126';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./bunny-sad.png','./bunny-calm.png','./bunny-happy.png','./correct.mp3','./wrong.mp3','./click.mp3','./card-open.mp3','./learn-new.mp3','./splash.mp3','./study-click.mp3','./normal.png','./happy.png','./sad.png','./reading.png','./celebrate.png','./thinking.png','./goodbye.png','./relax.png','./treasure-chest.png','./trail-day.jpg','./trail-night.jpg','./trail-bunny.png','./trail-chest.png','./README.txt','./sample-vocab.xlsx','./bz-game.js','./bg-classroom-wide.webp','./bg-classroom-tablet.webp','./bg-classroom-phone.webp','./bg-library-wide.webp','./bg-library-tablet.webp','./bg-library-phone.webp','./bg-art-wide.webp','./bg-art-tablet.webp','./bg-art-phone.webp','./bg-bunny-wide.webp','./bg-bunny-tablet.webp','./bg-bunny-phone.webp','./nav-home-on.webp','./nav-home.webp','./nav-library-on.webp','./nav-library.webp','./nav-menu-on.webp','./nav-menu.webp','./nav-news-on.webp','./nav-news.webp','./nav-roadmap-on.webp','./nav-roadmap.webp','./nav-settings-on.webp','./nav-settings.webp','./nav-study-on.webp','./nav-study.webp','./nav-writing-on.webp','./nav-writing.webp','./b3-calm-nham.webp','./b3-calm.webp','./b3-happy.webp','./b3-happy2-nham.webp','./b3-happy2.webp','./b3-reading-nham.webp','./b3-reading.webp','./b3-sad-nham.webp','./b3-sad.webp','./b3-thinking-nham.webp','./b3-thinking.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(FILES.map(u=>c.add(u).catch(err=>console.warn('SW skip',u,err))))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{if(e.data&&e.data.type==='SKIP_WAITING')self.skipWaiting();});

// Chrome asks for media with a Range header; a cached 200 answer can make <audio> fail. Answer with a proper 206.
async function rangedFromCache(req,cached){
 const h=req.headers.get('range');if(!h||!cached||cached.status!==200)return cached;
 const m=/bytes=(\d*)-(\d*)/.exec(h);if(!m||(m[1]===''&&m[2]===''))return cached;
 const buf=await cached.arrayBuffer(),size=buf.byteLength;
 let start=m[1]!==''?parseInt(m[1],10):Math.max(0,size-parseInt(m[2],10));
 let end=(m[1]!==''&&m[2]!=='')?parseInt(m[2],10):size-1;end=Math.min(end,size-1);
 if(start>end||start>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 return new Response(buf.slice(start,end+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':cached.headers.get('Content-Type')||'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size}});
}

self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 const url=new URL(req.url);
 // Pages: network first, bypassing the browser HTTP cache (GitHub Pages sends max-age=600), cached copy only when offline.
 if(req.mode==='navigate'||url.pathname.endsWith('/index.html')){
  e.respondWith(fetch(url.href,{cache:'no-cache',credentials:'same-origin'}).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));}
    return res;
  }).catch(()=>caches.match('./index.html').then(c=>c||caches.match('./'))));
  return;
 }
 // Everything else: cache first. If it fails, answer with an error (never with index.html, which would break audio/images).
 e.respondWith(caches.match(req,{ignoreVary:true}).then(async cached=>{
  if(cached)return rangedFromCache(req,cached);
  try{
   const res=await fetch(req);
   if(res.ok&&res.status===200){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req.url,copy));}
   return res;
  }catch(err){return new Response('',{status:504,statusText:'Offline'});}
 }));
});
