/* Generated. Page: newest version when online, saved copy when offline. Files: saved copy, refreshed in the background. */
const V='ins-calc-393815c820',CORE=["./", "./manifest.webmanifest", "./anwar-config.js", "./anwar-calc.js", "./anwar-calc.css", "./anwar-install.js", "./anwar-install.css", "./dawn.svg", "./icon-180.png", "./icon-192.png", "./icon-512.png", "./fonts/fonts.css", "./fonts/readex-arabic.woff2", "./fonts/readex-latin.woff2"],SKIP=[];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ins-calc-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',self.location).pathname;
 if(r.method!=='GET'||u.origin!==location.origin||r.headers.has('range'))return;
 const p=u.pathname.startsWith(base)?u.pathname.slice(base.length):null;if(p===null||SKIP.some(s=>p.startsWith(s)))return;
 if(r.mode==='navigate'){if(p!==''&&p!=='index.html')return;
  e.respondWith((async()=>{const c=await caches.open(V);try{const n=await Promise.race([fetch(r),new Promise((_,x)=>setTimeout(x,5000))]);if(n&&n.ok&&!n.redirected)c.put('./',n.clone());if(n&&n.ok)return n;throw 0}catch(x){return(await c.match('./'))||fetch(r)}})());return}
 e.respondWith((async()=>{const c=await caches.open(V),h=await c.match(r,{ignoreSearch:true});const n=fetch(r).then(x=>{if(x.ok&&x.status===200)c.put(u.pathname,x.clone());return x});if(h){e.waitUntil(n.catch(()=>{}));return h}return n})())});
