// ================= v3.8: إصلاحات من ملاحظات المستخدم =================
// 1) كل اسم إنكليزي مكتوب بحروف عربية يُعرض ويُلفظ بالإنكليزية، في الشرح وفي تسميات الرسوم أيضاً
ENTR.push(['بيت لوكر','BitLocker'],['شيبست','Chipset'],['جوجل','Google'],['بلوتوث','Bluetooth'],['ماوس','Mouse'],['سكربت','Script'],['تيرابايت','Terabyte'],['جيجابايت','Gigabyte'],['ميغابايت','Megabyte'],['كيبورد','Keyboard'],['بايوس','BIOS'],['بيوس','BIOS']);
ENGL.push(['الطرفية','Terminal'],['الفلاشات','USB Flash Drives']);
// المشاهد التي أضيفت أو عُدّلت بعد ملف المصطلحات تمر على التحويل من جديد
for(const k in SHOWS)for(const i in SHOWS[k]){const ch=SHOWS[k][i];if(ch){ch._en=0;tvEnglishShow(ch)}}
function tvEnTr(t){let s=t;ENTR.forEach(([a,e])=>{s=s.replace(new RegExp('(^|[^\\u0621-\\u064A])(وال|بال|لل|فال|ال|و|ب|ل|ف)?'+a+'(?![\\u0621-\\u064A])','g'),(m,p,pre)=>{let x='';if(pre){const c=pre.replace(/ال$/,'').replace(/^لل$/,'ل');if(c)x=c+' '}return p+x+e})});return s}
{const _tvVisual=tvVisual;const RXL=new RegExp('>([^\\x3c>]*[\\u0621-\\u064A][^\\x3c>]*)\\x3c','g');const RXT=new RegExp('(\\x3c(?:text|tspan)\\b[^>]*>)([^\\x3c>]+)(?=\\x3c)','g');const LRM='\u200E';tvVisual=function(v,c){let h=_tvVisual(v,c);if(typeof h!=='string')return h;h=h.replace(RXL,(m,t)=>'>'+tvEnTr(t)+'\x3c');return h.replace(RXT,(m,a,t)=>/[\u0621-\u064A]/.test(t)?a+t.replace(/(\d[\d.,]*\s?[A-Za-z][A-Za-z\/]*(?:\s[A-Za-z][A-Za-z\/]*)*)/g,'\u2066$1\u2069'):!/[A-Za-z0-9]/.test(t)?m:a.replace(/^(.(?:text|tspan))/,'$1 direction="ltr"')+t)}}
// 2) الخروج من التطبيق أو تبديل التبويب: يتوقف الشرح والصوت فوراً
window.__appPause=function(){try{if(TV&&TV.playing){TV.playing=false;clearTimeout(TV.tm);tvHold();tvPI()}else if(TV)tvStopVoice()}catch(e){}try{window.__sayAu&&window.__sayAu.pause()}catch(e){}try{speechSynthesis.cancel()}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.__appPause()});
window.addEventListener('pagehide',()=>window.__appPause());
// 3) الشرح يبقى في موضوعه: بعد آخر مشهد يظهر اختبار الجزء، وبعد النجاح تعود للصفحة وتضغط «التالي» بنفسك
tvEndCtl=function(){const c=document.querySelector('#tv .tvctl');if(!c||!TV||TV.s<SHOWS[TV.k][TV.i].sc.length)return;const ok=cpPassed(TV.k,TV.i);c.className='tvctl end';
 c.innerHTML=`<button class="tvact sm" data-tvagain aria-label="أعد المشاهدة">${ti('replay',20)}<span>أعد</span></button><button class="tvact pri" data-tvdone ${ok?'':'disabled'}>${ti(ok?'okc':'lock',20)}<span>${ok?'ارجع إلى الصفحة':'أجب عن الأسئلة أولاً'}</span></button>`};
document.addEventListener('click',e=>{const t=e.target.closest('[data-tvdone]');if(!t||!TV)return;e.preventDefault();e.stopPropagation();if(!cpPassed(TV.k,TV.i))return;tvClose();
 setTimeout(()=>{const b=document.querySelector('[data-rp="1"]')||document.querySelector('.cp');if(b)b.scrollIntoView({block:'center',behavior:'smooth'})},250)},true);
// 4) اختبار الانتقال أطول وأصعب: حتى 5 أسئلة فهم من الجزء، وسؤالا حفظ للمصطلحات (الاسم الإنكليزي ومعناه)
function cpMemo(k,i,r){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return [];const said=ch.sc.map(s=>s.x||'').join(' '),low=said.toLowerCase();
 const norm=a=>a.replace(/^ال/,'');const inPart=ENGL.filter(([a,e])=>low.includes(e.toLowerCase())&&said.includes(norm(a)));
 let seen='';for(let j=0;j<=i;j++){const c=SHOWS[k][j];if(c)seen+=' '+c.sc.map(s=>s.x||'').join(' ')}seen=seen.toLowerCase();
 const sim=(x,y)=>{x=x.toLowerCase();y=y.toLowerCase();return x.startsWith(y)||y.startsWith(x)};
 let pool=ENGL.filter(([a,e])=>seen.includes(e.toLowerCase()));if(pool.length<4){let all='';try{all=qCorpus(k).toLowerCase()}catch(x){}pool=ENGL.filter(([a,e])=>all.includes(e.toLowerCase()))}const out=[];const used=new Set();
 inPart.sort(()=>r()-.5).forEach(([a,e],n)=>{if(out.length>=2||used.has(e))return;used.add(e);const ds=[];pool.filter(x=>!sim(x[1],e)&&x[0]!==a).sort(()=>r()-.5).forEach(x=>{if(ds.length<3&&!ds.some(d=>sim(d[1],x[1])||d[0]===x[0]))ds.push(x)});if(ds.length<2)return;
  if(out.length%2===0)out.push(cpMix([`احفظ الاسم: ما الاسم الإنكليزي لـ «${a}»؟`,[e,...ds.map(x=>x[1])],0,`${a} بالإنكليزية: ${e}`],r));
  else out.push(cpMix([`احفظ المعنى: ماذا يعني <b dir="ltr">${e}</b> بالعربية؟`,[a,...ds.map(x=>x[0])],0,`${e} تعني ${a}`],r))});return out}
{const _cpQs=cpQs;cpQs=function(k,i){let out=_cpQs(k,i);const r=cpRnd(k+'#'+i+'#m'+Date.now()%11);
 try{const pq=(typeof pqFor==='function'?pqFor(k,i):[]).map(pqCp).filter(Boolean).filter(q=>!out.some(o=>o[0]===q[0]));for(let j=pq.length-1;j>0;j--){const z=Math.floor(r()*(j+1));[pq[j],pq[z]]=[pq[z],pq[j]]}
  pq.slice(0,Math.max(0,5-out.length)).forEach(q=>out.push(q[1][0]==='صح'&&q[1].length===2?q:cpMix(q,r)))}catch(e){}
 try{out=out.concat(cpMemo(k,i,r))}catch(e){}return out}}
// 5) أرقام مع وحداتها (550 MB/s و 24-pin) تُقرأ كتلة واحدة من اليسار لليمين حتى لا تنقلب داخل النص العربي
const LTRN=/\d[\d,.]*(?:\s?[-–]\s?|\s)?(?:pin|MB\/s|GB\/s|Gbps|Mbps|MB|GB|TB|KB|GHz|MHz|Hz|W|V|RPM|ms|bit|bits)(?![A-Za-z])(?:\s(?:ATX|EPS|PCIe|SATA))?/g;
function ltrFix(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode&&!n.parentNode.closest('svg,script,style,textarea,input,.ltrn,#tv')&&/\d/.test(n.nodeValue)?1:2});const ns=[];while(w.nextNode())ns.push(w.currentNode);
 ns.forEach(n=>{const v=n.nodeValue;LTRN.lastIndex=0;if(!LTRN.test(v))return;LTRN.lastIndex=0;const f=document.createDocumentFragment();let p=0,m;while((m=LTRN.exec(v))){if(m.index>p)f.appendChild(document.createTextNode(v.slice(p,m.index)));const s=document.createElement('span');s.className='ltrn';s.dir='ltr';s.textContent=m[0];f.appendChild(s);p=m.index+m[0].length}if(p<v.length)f.appendChild(document.createTextNode(v.slice(p)));n.parentNode.replaceChild(f,n)})}
document.head.insertAdjacentHTML('beforeend','<style>.ltrn{unicode-bidi:isolate;white-space:nowrap}</style>');
{let q=0;new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;const a=document.getElementById('app')||document.body;try{ltrFix(a)}catch(e){}})}).observe(document.documentElement,{childList:true,subtree:true})}
