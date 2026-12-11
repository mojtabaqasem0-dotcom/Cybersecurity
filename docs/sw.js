// التطبيق يعمل بدون إنترنت من الأساس:
// - الواجهة: الشبكة أولاً (أحدث نسخة)، ثم النسخة المحفوظة عند انقطاع الإنترنت.
// - الصوت والصور والخطوط: مخزن دائم (dir3-media) لا يُحذف مع التحديثات، تملؤه الصفحة تلقائياً في الخلفية.
const C='dir3-4.3',M='dir3-media';
const CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png','./fonts/fonts.css'];
const FONTS=["./fonts/f0b716e0324.woff2", "./fonts/f1e0343870f.woff2", "./fonts/fbd3ca13369.woff2", "./fonts/fdba686dd63.woff2", "./fonts/ffee239086e.woff2", "./fonts/fonts.css"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(Promise.all([caches.open(C).then(c=>c.addAll(CORE)),caches.open(M).then(c=>Promise.all(FONTS.filter(f=>/woff2$/.test(f)).map(f=>c.match(f).then(m=>m||c.add(f)))))]).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==M).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const isMedia=p=>/\/(tts|img|fonts)\/[^/]+\.(mp3|webp|png|jpe?g|woff2)$/.test(p);
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.apk'))return;
 if(isMedia(u.pathname)){
  if(u.searchParams.has('v'))return; // تنزيل الصفحة للحفظ: من الشبكة مباشرة
  e.respondWith(caches.open(M).then(c=>c.match(u.pathname.replace(/^.*?\/((tts|img|fonts)\/)/,'./$1'),{ignoreSearch:true}).then(m=>{
   if(!m)return fetch(r); // غير محفوظ بعد: الطلب الأصلي كما هو (مع Range للصوت)
   const rg=r.headers.get('range');if(!rg)return m;
   return m.blob().then(b=>{const x=/bytes=(\d*)-(\d*)/.exec(rg)||[];let st=x[1]?+x[1]:0,en=x[2]?+x[2]:b.size-1;if(!x[1]&&x[2]){st=Math.max(0,b.size-+x[2]);en=b.size-1}en=Math.min(en,b.size-1);
    if(st>=b.size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+b.size}});
    return new Response(b.slice(st,en+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':m.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+st+'-'+en+'/'+b.size,'Content-Length':String(en-st+1),'Accept-Ranges':'bytes'}})})})).catch(()=>fetch(r)));
  return}
 e.respondWith(fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl))}return res})
  .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))))});
