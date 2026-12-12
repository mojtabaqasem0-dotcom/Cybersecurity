// v4.1: علامة + أو # بعد كلمة إنجليزية (A+ و Security+ و C#) تُعرض في مكانها الصحيح داخل النص العربي
(function(){
const RX=/([A-Za-z0-9][+#]+)(?![‎+#A-Za-z0-9])/g,SKIP={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,CODE:1,PRE:1};
function fixText(n){const v=n.nodeValue;if(!v||v.indexOf('+')<0&&v.indexOf('#')<0)return;RX.lastIndex=0;if(!RX.test(v))return;RX.lastIndex=0;const w=v.replace(RX,'$1‎');if(w!==v)n.nodeValue=w}
function walk(root){if(root.nodeType===3){const p=root.parentNode;if(p&&!SKIP[p.nodeName]&&!(p.closest&&p.closest('svg,pre,code')))fixText(root);return}
 if(root.nodeType!==1||SKIP[root.nodeName]||root.nodeName==='svg')return;
 if(root.textContent.indexOf('+')<0&&root.textContent.indexOf('#')<0)return;
 const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentNode;return !p||SKIP[p.nodeName]||(p.closest&&p.closest('svg,pre,code'))?2:1}});let n;while(n=tw.nextNode())fixText(n)}
let q=[],sch=0;
function flush(){sch=0;const a=q;q=[];for(const r of a)if(r.isConnected)walk(r)}
function start(){walk(document.body);new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData')q.push(m.target);else for(const n of m.addedNodes)q.push(n)}if(q.length&&!sch){sch=1;requestAnimationFrame(flush)}}).observe(document.body,{childList:true,subtree:true,characterData:true})}
if(document.body)start();else document.addEventListener('DOMContentLoaded',start);
window.__bidiPlus=walk;
})();

// v4.1: التطبيق يعمل بدون إنترنت من الأساس: يحفظ تلقائياً كل صوت حامد والصور والخطوط في الهاتف، بلا زر
(function(){
const M='dir3-media',KEY='dir3_offline';
const INAPP=(()=>{try{return !!(window.Dir3Native&&Dir3Native.mediaGen&&Dir3Native.mediaGen())}catch(e){return false}})();
const st={done:0,total:0,running:false,ok:false};try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'),{running:false})}catch(e){}
function list(){const a=[];try{TTSSET.forEach((id,i)=>a.push(['tts/'+id+'.mp3',TTSV.substr(i*4,4)]))}catch(e){}
 try{const seen=new Set();for(const u in IMGMAP){const n=IMGMAP[u];if(!seen.has(n)){seen.add(n);a.push(['img/'+n,'1'])}}}catch(e){}
 try{FONTFILES.forEach(f=>{if(/woff2$/.test(f))a.push(['fonts/'+f,'1'])})}catch(e){}return a}
function paint(){const el=document.getElementById('offst');if(el)el.outerHTML=offlineCard()}
function save(){try{localStorage.setItem(KEY,JSON.stringify({done:st.done,total:st.total,ok:st.ok}))}catch(e){}paint()}
window.offlineCard=function(){if(INAPP)return `<div class="card" id="offst"><h3>العمل بدون إنترنت (Offline)</h3><p class="lead" style="margin:0">كل الصور وكل صوت الشرح موجودة داخل التطبيق نفسه. لا تحتاج إنترنت لسماع الشرح أو رؤية الصور.</p></div>`;const t=st.total||list().length,d=Math.min(st.done,t),pc=t?Math.floor(d/t*100):0;
 const msg=st.ok&&d>=t?'كل الدروس والرسوم والصور وصوت حامد محفوظة في جهازك. التطبيق يعمل كاملاً بدون إنترنت.':(location.protocol!=='https:'&&location.protocol!=='http:'?'الدروس والرسوم تعمل بدون إنترنت. صوت حامد يُحفظ عند فتح التطبيق مع الإنترنت.':'يحفظ التطبيق تلقائياً صوت حامد والصور في جهازك ليعمل بدون إنترنت. لا تحتاج أن تضغط شيئاً.');
 return `<div class="card" id="offst"><h3>العمل بدون إنترنت (Offline)</h3><p class="lead" style="margin:0 0 8px">${msg}</p><div class="bar"><i style="width:${pc}%"></i></div><p style="margin:6px 0 0;font-size:14px;color:var(--mut)">${d} من ${t} ملفاً محفوظاً (${pc}%)</p></div>`};
async function run(){if(INAPP)return;if(st.running||!('caches' in window)||!navigator.serviceWorker||!navigator.onLine)return;st.running=true;
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  const c=await caches.open(M);const keys=await c.keys();const have=new Map();keys.forEach(r=>{const u=new URL(r.url);have.set(u.pathname.replace(/^.*?\/((tts|img|fonts)\/)/,'$1'),u.searchParams.get('v'))});
  const L=list(),need=L.filter(([p,v])=>have.get(p)!==v);st.total=L.length;st.done=L.length-need.length;save();
  let i=0,fails=0,last=Date.now();const one=async()=>{while(i<need.length&&navigator.onLine){while(document.getElementById('tv'))await new Promise(r=>setTimeout(r,1500));const [p,v]=need[i++];try{const res=await fetch(p+'?v='+v,{cache:'no-store'});if(res.ok){await c.delete(p,{ignoreSearch:true});await c.put(p+'?v='+v,res);st.done++}else fails++}catch(e){fails++}
   if(Date.now()-last>1500){last=Date.now();save()}}};
  await Promise.all([one(),one(),one(),one()]);
  const was=st.ok;st.ok=st.done>=st.total;save();if(st.ok&&!was&&typeof toast==='function')toast('التطبيق جاهز الآن للعمل كاملاً بدون إنترنت، مع صوت حامد')}
 catch(e){}st.running=false}
window.__offlineRun=run;window.__offlineState=st;
const go=()=>setTimeout(run,4000);
if(document.readyState==='complete')go();else addEventListener('load',go);
addEventListener('online',()=>setTimeout(run,2000));
})();

// v4.2: الكلام مع النص: الكلمات لا تبدأ بالظهور إلا عندما يبدأ صوت حامد فعلاً، وتمشي بطول المقطع الحقيقي.
// وأثناء تشغيل الشرح يتوقف الحفظ في الخلفية حتى لا يبطئ الصوت، ويُجهَّز صوت الجملة التالية مسبقاً.
(function(){
if(typeof tvSpeak!=='function')return;
let IDX=null;const hashOf=id=>{if(!IDX){IDX=new Map();try{TTSSET.forEach((x,i)=>IDX.set(x,TTSV.substr(i*4,4)))}catch(e){}}return IDX.get(id)};
const pre=new Set();
function prefetch(x){try{if(!x||(window.Dir3Native&&Dir3Native.mediaGen&&Dir3Native.mediaGen()))return;const id=ttsId(x);if(!TTSHAS.has(id)||pre.has(id)||!('caches' in window))return;pre.add(id);const v=hashOf(id)||'1',p='tts/'+id+'.mp3';
 caches.open('dir3-media').then(c=>c.match(p,{ignoreSearch:true}).then(m=>{if(m)return;return fetch(p+'?v='+v).then(r=>{if(r.ok)return c.put(p+'?v='+v,r)})})).catch(()=>{})}catch(e){}}
function release(sp){if(sp)sp.classList.remove('wait')}
const _speak=tvSpeak;
tvSpeak=function(x,done){const sp=document.querySelector('#tv .tvsub .ts.now');const isSub=sp&&TV&&TV.ss&&TV.ss[TV.p]===x;
 if(isSub)sp.classList.add('wait');
 _speak(x,done);
 try{if(TV&&TV.ss){prefetch(TV.ss[TV.p+1]);prefetch(TV.ss[TV.p+2])}}catch(e){}
 if(!isSub)return;const uid=TV&&TV.uid,a=TVAU;
 if(!a||TV.muted||!TTSHAS.has(ttsId(x))){release(sp);return}
 const go=()=>{if(!TV||TV.uid!==uid)return;const d=a.duration&&isFinite(a.duration)?a.duration*1000/(a.playbackRate||1):0;
  if(d){const is=sp.querySelectorAll('i');is.forEach((el,q)=>{el.style.animationDelay=Math.round(q*d*0.9/is.length)+'ms'})}release(sp)};
 a.addEventListener('playing',go,{once:true});
 // ضمان: إن تأخر الصوت كثيراً لا يبقى النص متوقفاً
 setTimeout(()=>{if(TV&&TV.uid===uid)release(sp)},6000)};
if(typeof tvSpeakAlt==='function'){const _alt=tvSpeakAlt;tvSpeakAlt=function(){release(document.querySelector('#tv .tvsub .ts.now'));return _alt.apply(this,arguments)}}
// نقطة مراقبة للاختبار
window.__tvSync=()=>({wait:!!document.querySelector('#tv .ts.now.wait')});
})();
