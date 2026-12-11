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
const st={done:0,total:0,running:false,ok:false};try{Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'),{running:false})}catch(e){}
function list(){const a=[];try{TTSSET.forEach((id,i)=>a.push(['tts/'+id+'.mp3',TTSV.substr(i*4,4)]))}catch(e){}
 try{const seen=new Set();for(const u in IMGMAP){const n=IMGMAP[u];if(!seen.has(n)){seen.add(n);a.push(['img/'+n,'1'])}}}catch(e){}
 try{FONTFILES.forEach(f=>{if(/woff2$/.test(f))a.push(['fonts/'+f,'1'])})}catch(e){}return a}
function paint(){const el=document.getElementById('offst');if(el)el.outerHTML=offlineCard()}
function save(){try{localStorage.setItem(KEY,JSON.stringify({done:st.done,total:st.total,ok:st.ok}))}catch(e){}paint()}
window.offlineCard=function(){const t=st.total||list().length,d=Math.min(st.done,t),pc=t?Math.floor(d/t*100):0;
 const msg=st.ok&&d>=t?'كل الدروس والرسوم والصور وصوت حامد محفوظة في جهازك. التطبيق يعمل كاملاً بدون إنترنت.':(location.protocol!=='https:'&&location.protocol!=='http:'?'الدروس والرسوم تعمل بدون إنترنت. صوت حامد يُحفظ عند فتح التطبيق مع الإنترنت.':'يحفظ التطبيق تلقائياً صوت حامد والصور في جهازك ليعمل بدون إنترنت. لا تحتاج أن تضغط شيئاً.');
 return `<div class="card" id="offst"><h3>العمل بدون إنترنت (Offline)</h3><p class="lead" style="margin:0 0 8px">${msg}</p><div class="bar"><i style="width:${pc}%"></i></div><p style="margin:6px 0 0;font-size:14px;color:var(--mut)">${d} من ${t} ملفاً محفوظاً (${pc}%)</p></div>`};
async function run(){if(st.running||!('caches' in window)||!navigator.serviceWorker||!navigator.onLine)return;st.running=true;
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
  const c=await caches.open(M);const keys=await c.keys();const have=new Map();keys.forEach(r=>{const u=new URL(r.url);have.set(u.pathname.replace(/^.*?\/((tts|img|fonts)\/)/,'$1'),u.searchParams.get('v'))});
  const L=list(),need=L.filter(([p,v])=>have.get(p)!==v);st.total=L.length;st.done=L.length-need.length;save();
  let i=0,fails=0,last=Date.now();const one=async()=>{while(i<need.length&&navigator.onLine){const [p,v]=need[i++];try{const res=await fetch(p+'?v='+v,{cache:'no-store'});if(res.ok){await c.delete(p,{ignoreSearch:true});await c.put(p+'?v='+v,res);st.done++}else fails++}catch(e){fails++}
   if(Date.now()-last>1500){last=Date.now();save()}}};
  await Promise.all([one(),one(),one(),one()]);
  const was=st.ok;st.ok=st.done>=st.total;save();if(st.ok&&!was&&typeof toast==='function')toast('التطبيق جاهز الآن للعمل كاملاً بدون إنترنت، مع صوت حامد')}
 catch(e){}st.running=false}
window.__offlineRun=run;window.__offlineState=st;
const go=()=>setTimeout(run,4000);
if(document.readyState==='complete')go();else addEventListener('load',go);
addEventListener('online',()=>setTimeout(run,2000));
})();
