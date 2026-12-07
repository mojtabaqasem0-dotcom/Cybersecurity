// ================= v2.5: الشرح المتحرك (مشغل) =================
// SHOWS[modKey][pageIndex] = {t:'عنوان الجزء', sc:[{v:visual, t:'عنوان المشهد', x:'التعليق الصوتي'}]}
// visual: {i:'imgKey'} صورة | {u:url} صورة | {h:html} رسم من الصفحة | {s:SVG} | {e:'رمز',l:'تسمية'} | {n:'عنوان',ic:'أيقونة'} لوحة تتفاعل مع الكلام | {a:[رمز,تسمية,رمز,تسمية]} تشبيه | {k:[نقاط]} قائمة
const SHOWS={};let TV=null,TVN=0;
const tvNat=()=>window.Dir3Native;
const TVT={};
function tvHas(k,i){return !!(SHOWS[k]&&SHOWS[k][i])}
// تنظيف النص: مسافة بين العربي واللاتيني، وحذف المسافات الزائدة
function tvFix(t){return (t||'').replace(/🔊/g,'').replace(/\s*المصدر: ويكيميديا كومنز\.?/g,'').replace(/ /g,' ').replace(/([؀-ۿ])([A-Za-z0-9])/g,'$1 $2').replace(/([A-Za-z0-9)])([؀-ۿ])/g,'$1 $2').replace(/\s+([.،:؛!؟,])/g,'$1').replace(/([.،:؛!؟])(?=[^\s.،:؛!؟)\d])/g,'$1 ').replace(/\s+/g,' ').trim()}
// استخراج نص عنصر بدون التصاق الكلمات: الجداول تُقرأ «العمود الأول: الباقي»، والعناصر الكتلية تُفصل بمسافة
const TVINL=/^(B|STRONG|EM|I|SPAN|A|CODE|SMALL|KBD|SUB|SUP|MARK|ABBR|U|S|Q)$/;
function tvTx(el){if(el.nodeType===3)return el.textContent;if(el.nodeType!==1)return '';const t=el.tagName.toUpperCase();if(/^(SCRIPT|STYLE|BUTTON|SVG)$/.test(t))return '';
 if(t==='TABLE')return ' '+[...el.rows].map(r=>{const c=[...r.cells].map(x=>tvFix(tvTx(x))).filter(Boolean);return c.length>1?c[0]+': '+c.slice(1).join('، '):(c[0]||'')}).filter(Boolean).map(x=>/[.!؟?]$/.test(x)?x:x+'.').join(' ')+' ';
 if(t==='BR')return ' ';const ch=[...el.childNodes];const first=ch.findIndex(n=>n.nodeType===1||n.textContent.trim());let s='';
 ch.forEach((n,j)=>{let x=tvTx(n);if(j===first&&n.nodeType===1&&/^(B|STRONG)$/.test(n.tagName)&&!TVINL.test(t)){const rest=ch.slice(j+1).map(m=>m.textContent).join('').trim();if(rest&&!/^[:،.\-–—]/.test(rest)&&!/[:،.]\s*$/.test(x))x+=': '}s+=x});
 if(TVINL.test(t))return s;const z=s.trim();return ' '+z+(/^(LI|P|H\d|DT|DD|FIGCAPTION)$/.test(t)&&z&&!/[.!؟?:]$/.test(z)?'.':'')+' '}
function tvSents(x){const a=tvFix(x).split(/(?<=[.!؟?])\s+/).filter(Boolean),o=[];a.forEach(s=>{if(o.length&&s.split(' ').length<3)o[o.length-1]+=' '+s;else o.push(s)});return o.length?o:[x]}
// بناء تلقائي لمشاهد أي صفحة من نصها وصورها ورسومها
function tvAuto(p){const d=document.createElement('div');d.innerHTML=p.b||'';const sc=[];let vis=null,title=p.h;
 const T=el=>tvFix(tvTx(el));
 const push=(txt,v,t)=>{txt=tvFix(txt);if(!txt)return;const ss=tvSents(txt);let cur='';const out=[];ss.forEach(x=>{if((cur+' '+x).split(' ').length>30&&cur){out.push(cur);cur=x}else cur=cur?cur+' '+x:x});if(cur)out.push(cur);out.forEach((x,j)=>sc.push({t:j?'':t,v:v||{n:title},x}))};
 const list=(items,t)=>{for(let j=0;j<items.length;j+=3){const ch=items.slice(j,j+3);sc.push({t:j?'':t,v:{k:ch.map(x=>x.length>120?x.slice(0,117)+'…':x)},x:ch.map(x=>/[.!؟?]$/.test(x)?x:x+'.').join(' ')})}};
 const walk=el=>{for(const c of [...el.children]){const cl=(c.getAttribute&&c.getAttribute('class'))||'',tag=c.tagName.toUpperCase();
  if(c.querySelector&&c.querySelector('img')&&(/fig/.test(cl)||tag==='FIGURE')){const im=c.querySelector('img'),cap=c.querySelector('figcaption,.cap');vis={u:im.getAttribute('src'),l:cap?T(cap):''};if(cap){push(T(cap),vis,'انظر');vis.used=1}continue}
  if(/^(OL|UL)$/.test(tag)){const it=[...c.children].map(T).filter(Boolean);list(it,/steps/.test(cl)?'خطوات: '+title:title);continue}
  if(/\bdg\b/.test(cl)||tag==='SVG'||/cmp|shx|pyc|pyo|term|flow|cycle|pyr|layers|steps|disks|perm/.test(cl)||tag==='TABLE'||tag==='PRE'){const v={h:c.outerHTML};const own=T(c);
   if(own&&tag!=='PRE'&&own.split(' ').length<=140){push(own,v,title);vis=null}else{if(vis&&vis.h&&!vis.used)push('انظر إلى هذا المثال على الشاشة، واقرأه بهدوء.',vis,'مثال');vis=v}continue}
  if(/^H[2-4]$/.test(tag)){title=T(c).replace(/\.$/,'');continue}
  if(/tipbx|warnbox|note/.test(cl)){const w=/warn/.test(cl);push(T(c),{n:w?'انتبه':'نصيحة',ic:w?'alert':'bulb'},w?'تحذير':'نصيحة');continue}
  if(tag==='DIV'&&c.children.length&&[...c.children].some(x=>/^(P|DIV|UL|OL|TABLE|FIGURE|H[2-4])$/i.test(x.tagName))){walk(c);continue}
  const n0=sc.length;push(T(c),vis,title);if(vis&&sc.length>n0)vis.used=1}};
 walk(d);if(vis&&vis.h&&!vis.used)push('انظر إلى هذا المثال على الشاشة، واقرأه بهدوء.',vis,'مثال');if(!sc.length)sc.push({t:p.h,v:{n:p.h},x:T(d).slice(0,400)||p.h});return {t:p.h,sc:sc.slice(0,16),auto:1}}
function tvEnsure(k,pages,title){if(!k||!pages)return;SHOWS[k]=SHOWS[k]||{};if(title)TVT[k]=title;pages.forEach((p,i)=>{if(!SHOWS[k][i])SHOWS[k][i]=tvAuto(p);const c=SHOWS[k][i];if(p.q&&!c.q)c.q=p.q;if(!c.pg)c.pg=p})}
function tvBtn(k,i){return k&&tvHas(k,i)?`<button class="tvbtn" data-tv="${k}|${i}"><span class="tvpl">${ti('playf',24)}</span><span><b>شاهد شرح هذا الجزء</b><small>شرح مبسط متحرك بالصوت، ${SHOWS[k][i].sc.length} مشاهد</small></span></button>`:''}
function tvModBtn(k,pages){if(pages&&!(SHOWS[k]&&Object.keys(SHOWS[k]).length>=pages.length))try{tvEnsure(k,pages)}catch(e){}return ''}
function tvArVoice(){try{return speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang))}catch(e){return null}}
function tvMode(){const N=tvNat();if(N&&typeof N.speakAr==='function'){try{if(N.canSpeakAr())return 'native'}catch(e){}}if(N&&typeof N.speakAr!=='function')return 'oldapk';if('speechSynthesis' in window&&tvArVoice())return 'web';return 'text'}
function tvStopVoice(){if(!TV)return;clearTimeout(TV.tm);clearTimeout(TV.safe);TV.uid=null;try{if(TVAU){TVAU.onended=null;TVAU.onerror=null;TVAU.pause()}}catch(e){}const N=tvNat();try{N&&N.stopSpeak&&N.stopSpeak()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function tvEst(x){return Math.max(1800,x.split(/\s+/).length*430/((TV&&TV.rate)||1))}
// صوت طبيعي مسجّل مسبقاً (Piper) لكل جملة: tts/<id>.mp3
function ttsId(x){x=tvFix(x);let h=0x811c9dc5;for(let i=0;i<x.length;i++){h^=x.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,'0')+x.length.toString(36)}
const TTSHAS=typeof TTSSET!=='undefined'?new Set(TTSSET):new Set();let TVAU=null;
function tvSpeak(x,done){tvStopVoice();const id='u'+(++TVN);TV.uid=id;const fin=()=>{if(TV&&TV.uid===id){TV.uid=null;clearTimeout(TV.safe);done()}};
 TV.safe=setTimeout(fin,tvEst(x)*2.2+4000);
 const m=TV.muted?'text':tvMode();
 if(!TV.muted&&TTSHAS.has(ttsId(x))){try{TVAU=TVAU||new Audio();TVAU.onended=fin;TVAU.onerror=()=>{TV.tm=setTimeout(fin,tvEst(x))};TVAU.src='tts/'+ttsId(x)+'.mp3?g=3';TVAU.playbackRate=TV.rate;const pr=TVAU.play();if(pr&&pr.catch)pr.catch(()=>{TV.tm=setTimeout(fin,tvEst(x))});return}catch(e){}}
 if(m==='native'){window.__ttsDone=d=>{if(d===id)fin()};try{tvNat().speakAr(x,TV.rate,id);return}catch(e){}}
 if(m==='web'){const u=new SpeechSynthesisUtterance(x);u.lang='ar-SA';u.voice=tvArVoice();u.rate=TV.rate;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);return}
 TV.tm=setTimeout(fin,tvEst(x))}
// ===== المصطلحات: قاموس من مفاهيم الدروس والمعجم =====
let TVDICT=null;
function tvDict(){if(TVDICT)return TVDICT;TVDICT=[];const seen={};const add=c=>{if(!c||!c[0]||!c[1])return;const t=String(c[0]).trim();if(seen[t.toLowerCase()]||t.length<2)return;seen[t.toLowerCase()]=1;TVDICT.push([t,String(c[1]).trim()])};
 try{LEVELS.forEach(l=>l.lessons.forEach(s=>(s.concepts||[]).forEach(add)))}catch(e){}try{GLOSS.forEach(add)}catch(e){}return TVDICT}
const tvEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function tvTermsIn(txt){const out=[];tvDict().forEach(c=>{const t=c[0];const name=t.replace(/\s*\(.*?\)\s*/g,'').trim();if(name.length<2)return;const lat=/^[A-Za-z0-9 .+#\/-]+$/.test(name);
 const re=lat?new RegExp('(^|[^A-Za-z])'+tvEsc(name)+'([^A-Za-z]|$)',name.length<=4?'':'i'):new RegExp(tvEsc(name));if(re.test(txt))out.push(c)});return out}
const TVTOP=[[/جدار ناري|Firewall|WAF/i,'shield'],[/تشفير|مشفّر|مفتاح|شهادة|هاش|توقيع/,'key'],[/كلمة المرور|كلمات المرور|مصادقة|بصمة|هوية/,'finger'],[/فيروس|خبيث|فدية|Malware|دودة|حصان/i,'virus'],[/تصيد|Phishing|احتيال/i,'fish'],[/بريد|رسالة|Email/i,'mail'],[/سحاب|Cloud/i,'cloud'],[/هاتف|محمول|أندرويد|آيفون/,'phone'],[/لينكس|طرفية|الأوامر|Linux|Bash|Terminal/i,'terminal'],[/برمج|كود|بايثون|Python|JavaScript|PHP|دالة|متغير/i,'code'],[/قاعدة بيانات|قواعد البيانات|SQL/i,'db'],[/خادم|سيرفر|Server/i,'server'],[/معالج|CPU|ذاكرة|RAM|اللوحة الأم|قرص|SSD|HDD/i,'chip'],[/واي فاي|لاسلك|Wi-?Fi/i,'wifi'],[/شبك|راوتر|موجّه|Router|Switch|\bIP\b|منفذ|بروتوكول|TCP|DNS/i,'network'],[/ويب|موقع|متصفح|HTTP/i,'browser'],[/سجل|مراقب|SIEM|SOC|تنبيه/i,'radar'],[/بحث|استطلاع|OSINT|فحص/i,'search'],[/ثغر|هجوم|اختراق|المهاجم/,'target'],[/جنائي|دليل|أدلة|تحقيق/,'eye'],[/مستخدم|موظف|شخص|الإنسان/,'user'],[/خطر|مخاطر|احذر|انتبه/,'alert'],[/أمن|حماية|درع/,'shield']];
function tvTopic(x){for(const [re,ic] of TVTOP)if(re.test(x))return ic;return 'book'}
function tvWords(s){return tvFix(s).toLowerCase().replace(/[^؀-ۿa-z0-9 ]/g,' ').split(/\s+/).filter(w=>w.length>=3).map(w=>w.length>4?w.replace(/^(وال|بال|فال|كال|لل|ال)/,''):w)}
function tvOverlap(a,b){const A=new Set(tvWords(a));let n=0;tvWords(b).forEach(w=>{if(A.has(w))n++});return n}
function tvKeyLine(s,only){const terms=tvTermsIn(s).map(c=>c[0]).slice(0,2);const lat=(tvFix(s).match(/[A-Za-z][A-Za-z0-9+#\-\.]*(?: [A-Z0-9][A-Za-z0-9\-]*)*/g)||[]).filter(w=>w.length>1&&!terms.includes(w)).slice(0,2);const k=[...terms,...lat].slice(0,3);
 if(k.length)return k.map(w=>`<b>${w}</b>`).join('');if(only)return '';const w=tvFix(s).replace(/[.!؟?]$/,'').split(' ');return w.length>7?w.slice(0,6).join(' ')+'…':w.join(' ')}
function tvVisual(v,c){if(!v)return '';const chips=`<div class="tvpts" aria-hidden="true"></div>`,chipsE=`<div class="tvpts terms" aria-hidden="true"></div>`;
 if(v.i&&IMG[v.i])return `<div class="tvimg"><img class="bg" src="${imgSrc(IMG[v.i][0])}" alt="" referrerpolicy="no-referrer"><img class="fg" src="${imgSrc(IMG[v.i][0])}" alt="${v.l||''}" referrerpolicy="no-referrer" onerror="tvImgErr(this)">${v.l?`<span class="tvlab">${v.l}</span>`:''}${chipsE}</div>`;
 if(v.s)return `<div class="tvsvg">${v.s}</div>`;
 if(v.u)return `<div class="tvimg"><img class="bg" src="${imgSrc(v.u)}" alt="" referrerpolicy="no-referrer"><img class="fg" src="${imgSrc(v.u)}" alt="" referrerpolicy="no-referrer" onerror="tvImgErr(this)">${chipsE}</div>`;
 if(v.h)return `<div class="tvhtml">${v.h}</div>`;
 if(v.an&&typeof ANIM!=='undefined'&&ANIM[v.an])return `<div class="tvanim an-${v.an}${v.m?' m-'+v.m:''}">${ANIM[v.an]}</div>`;
 if(v.a)return `<div class="tvana"><div data-sd="0"><i>${v.a[0]}</i><b>${v.a[1]}</b></div><em>=</em><div data-sd="1"><i>${v.a[2]}</i><b>${v.a[3]}</b></div></div>`;
 if(v.k)return `<ul class="tvlist">${v.k.map(t=>`<li>${t}</li>`).join('')}</ul>`;
 const ic=v.ic||tvTopic((v.l||v.n||'')+' '+(c?c.x:''));
 return `<div class="tvboard"><div class="tvico">${v.e?`<i class="em">${v.e}</i>`:ti(ic,96,1.6)}</div>${(v.l||v.n)?`<b class="tvbl">${v.l||v.n}</b>`:''}${v.e?chipsE:chips}</div>`}
// المرئي يتفاعل مع الجملة التي تُقال الآن
function tvReact(n){const st=document.querySelector('#tv .tvsc');if(!st||!TV)return;const s=TV.ss[n],N=TV.ss.length;
 const an=st.querySelector('.tvanim');if(an){for(let j=0;j<=n;j++)an.classList.add('st'+j);if(n>0)tvSfx('pop');anSpot(an,n)}
 const li=[...st.querySelectorAll('.tvlist li')];if(li.length){let best=-1,bs=0;li.forEach((e,j)=>{const o=tvOverlap(e.textContent,s);if(o>bs){bs=o;best=j}});if(best<0)best=Math.min(li.length-1,Math.floor(n*li.length/N));TV.hi=Math.max(TV.hi||0,best);
  li.forEach((e,j)=>{e.classList.toggle('now',j===best);e.classList.toggle('seen',j<=TV.hi&&j!==best)});const cur=li[best];if(cur){cur.scrollIntoView({block:'nearest',behavior:'smooth'})}if(TV.lastHi!==best){TV.lastHi=best;tvSfx('pop')}}
 const sd=[...st.querySelectorAll('.tvana [data-sd]')];if(sd.length){const o0=tvOverlap(sd[0].textContent,s),o1=tvOverlap(sd[1].textContent,s);let w=o1>o0?1:o0>o1?0:(n>=N/2&&N>1?1:0);if(w===0&&n>0&&TV.side===1&&o0===o1)w=1;TV.side=w;sd.forEach((e,j)=>{e.classList.toggle('now',j===w);e.classList.toggle('seen',j<w)});st.querySelector('.tvana').classList.toggle('eq',w===1||n===N-1)}
 const hb=st.querySelector('.tvhtml');if(hb){const cand=[...hb.querySelectorAll('tr,li,dt,dd,text,b,strong,span,p,div,td')].filter(e=>e.textContent.trim().length>1&&(e.children.length===0||/^(TR|LI)$/i.test(e.tagName)));let best=null,bs=0;cand.forEach(e=>{const o=tvOverlap(e.textContent,s)/(1+Math.max(0,e.textContent.length-80)/200);if(o>bs){bs=o;best=e}});hb.querySelectorAll('.tvhl').forEach(e=>e.classList.remove('tvhl'));if(best&&bs>=1){const tgt=best.closest('tr,li')||best;tgt.classList.add('tvhl');try{tgt.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}}
 const pts=st.querySelector('.tvpts');if(pts){const kl=tvKeyLine(s,pts.classList.contains('terms'));if(kl){const d=document.createElement('span');d.innerHTML=kl;pts.appendChild(d);[...pts.children].forEach((e,j,a)=>e.classList.toggle('old',j<a.length-1));while(pts.children.length>3)pts.firstElementChild.remove()}}
 const ico=st.querySelector('.tvico');if(ico){ico.classList.remove('beat');void ico.offsetWidth;ico.classList.add('beat')}}
function tvOpen(k,i){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return;tvClose();
 TV={k,i:+i,s:-1,p:0,ss:[],rate:+(localStorage.getItem('tvrate')||1),muted:localStorage.getItem('tvmute')==='1',playing:true};
 const el=document.createElement('div');el.id='tv';el.className='tv';el.setAttribute('role','dialog');el.innerHTML=`<div class="tvtop"><button data-tvx aria-label="إغلاق">${ti('close',22,2.4)}</button><div class="tvseg"></div><button data-tvm aria-label="الصوت"></button></div><div class="tvstage"></div><div class="tvsub"></div><div class="tvctl"></div><div class="tvnote"></div>`;
 document.body.appendChild(el);document.documentElement.classList.add('tvon');tvIntro()}
function tvCtl(){const c=document.querySelector('#tv .tvctl');if(!c)return;c.className='tvctl';c.innerHTML=`<button data-tvn="-1" aria-label="المشهد السابق">${ti('skipR',22)}</button><button data-tvp class="big" aria-label="تشغيل أو إيقاف">${ti(TV.playing?'pause':'playf',30)}</button><button data-tvn="1" aria-label="المشهد التالي">${ti('skipL',22)}</button><button data-tvr class="sp" aria-label="سرعة الصوت">${TV.rate}x</button>`}
function tvPI(){const b=document.querySelector('#tv [data-tvp]');if(b)b.innerHTML=ti(TV.playing?'pause':'playf',30)}
function tvSegs(){const ch=SHOWS[TV.k][TV.i];document.querySelector('#tv .tvseg').innerHTML=ch.sc.map((_,j)=>`<i class="${j<TV.s?'done':j===TV.s?'on':''}"><b></b></i>`).join('')}
function tvSegBar(n,N,ms){const b=document.querySelector('#tv .tvseg i.on b');if(!b)return;b.style.transition='none';b.style.width=(n/N*100)+'%';void b.offsetWidth;if(ms){b.style.transition=`width ${ms}ms linear`;b.style.width=((n+1)/N*100)+'%'}}
function tvNote(){const m0=tvMode(),n=document.querySelector('#tv .tvnote');if(!n)return;const hasRec=TV&&SHOWS[TV.k][TV.i].sc.some(c=>tvSents(c.x).every(z=>TTSHAS.has(ttsId(z))));const m=hasRec?'native':m0;
 n.innerHTML=TV.muted?'الصوت مكتوم. اضغط زر الصوت في الأعلى لتشغيله':m==='oldapk'?'نسخة التطبيق المثبتة عندك قديمة ولا تنطق العربية. <a href="https://mojtabaqasem0-dotcom.github.io/Cybersecurity/Dir3-Cyber.apk">نزّل النسخة الجديدة</a> وثبّتها فوقها (تقدّمك محفوظ)':m==='text'?'لا يوجد صوت عربي في جهازك، فالشرح يعمل بالنص. لتفعيل الصوت ثبّت اللغة العربية في إعدادات «تحويل النص إلى كلام»':'';
 document.querySelector('#tv [data-tvm]').innerHTML=ti(TV.muted?'mute':'vol',22)}
function tvIntro(){const ch=SHOWS[TV.k][TV.i],m=tvMod(TV.k)||{t:TVT[TV.k]||''};tvStopVoice();document.getElementById('tv').classList.remove('ended');TV.s=-1;TV.p=0;tvCtl();tvNote();
 tvSfx('intro');document.querySelector('#tv .tvstage').innerHTML=`<div class="tvcard"><small>${m?m.t:''}</small><span>الجزء ${TV.i+1} · ${ch.sc.length} مشاهد</span><h2>${ch.t}</h2></div>`;document.querySelector('#tv .tvsub').innerHTML='';tvSegs();
 if(TV.playing)TV.tm=setTimeout(()=>tvGo(0),1900)}
function tvGo(j){const ch=SHOWS[TV.k][TV.i];tvStopVoice();if(j>=ch.sc.length)return tvEnd();if(j<0)j=0;if(!document.querySelector('#tv .tvctl [data-tvp]'))tvCtl();document.getElementById('tv').classList.remove('ended');TV.s=j;TV.p=0;TV.hi=0;TV.lastHi=-1;TV.side=0;const c=ch.sc[j];TV.ss=tvSents(c.x);
 document.querySelector('#tv .tvstage').innerHTML=`<div class="tvsc">${c.t?`<h3>${c.t}</h3>`:''}${tvVisual(c.v,c)}</div>`;
 document.querySelector('#tv .tvsub').innerHTML=`<p>${TV.ss.map((s,n)=>`<span class="ts" data-n="${n}">${s}</span>`).join(' ')}</p>`;
 tvSegs();tvSfx('scene');tvStep()}
// تشغيل جملة بجملة: الإيقاف ثم التشغيل يكمل من الجملة نفسها لا من بداية المشهد
function tvStep(){if(!TV)return;const n=TV.p,N=TV.ss.length;if(n>=N){tvSegBar(N-1,N,0);const b=document.querySelector('#tv .tvseg i.on b');if(b)b.style.width='100%';TV.tm=setTimeout(()=>TV&&TV.playing&&tvGo(TV.s+1),700);return}
 const est=tvEst(TV.ss[n]);document.querySelectorAll('#tv .tvsub .ts').forEach(e=>{const k=+e.dataset.n;e.className='ts'+(k<n?' past':k===n?' now':'');if(k===n){e.innerHTML=TV.ss[n].split(/\s+/).map((w,q,a)=>`<i style="animation-delay:${Math.round(q*est/a.length)}ms">${w}</i>`).join(' ');try{e.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(x){}}else e.textContent=TV.ss[k]});
 if(TV.lastReact!==TV.s+':'+n){TV.lastReact=TV.s+':'+n;tvReact(n)}
 if(!TV.playing)return tvHold();tvRun();tvSegBar(n,N,est);
 tvSpeak(TV.ss[n],()=>{TV.p++;tvStep()})}
function tvRun(){document.querySelectorAll('#tv .ansvg *,#tv .tvimg .fg,#tv .tvico,#tv .tvsub i').forEach(e=>e.style.animationPlayState='')}
function tvHold(){tvStopVoice();document.querySelectorAll('#tv .ansvg *,#tv .tvimg .fg,#tv .tvico,#tv .tvsub i').forEach(e=>e.style.animationPlayState='paused');const b=document.querySelector('#tv .tvseg i.on b');if(b){const w=getComputedStyle(b).width;b.style.transition='none';b.style.width=w}}
function tvEnd(){tvStopVoice();const ch=SHOWS[TV.k][TV.i];TV.s=ch.sc.length;document.getElementById('tv').classList.add('ended');
 document.querySelector('#tv .tvsub').innerHTML='';document.querySelector('#tv .tvseg').innerHTML=ch.sc.map(()=>'<i class="done"><b></b></i>').join('');
 tvSfx('end');document.querySelector('#tv .tvstage').innerHTML=`<div class="tvcard end"><span>${ti('okc',18)} انتهى الجزء ${TV.i+1}</span><h2>${ch.t}</h2>${cpHTML(TV.k,TV.i,1)}</div>`;tvEndCtl()}
function tvNext(){const keys=Object.keys(SHOWS[TV.k]).map(Number).sort((a,b)=>a-b);return keys.find(x=>x>TV.i)}
function tvEndCtl(){const c=document.querySelector('#tv .tvctl');if(!c||!TV||TV.s<SHOWS[TV.k][TV.i].sc.length)return;const nx=tvNext(),ok=cpPassed(TV.k,TV.i);c.className='tvctl end';
 c.innerHTML=`<button class="tvact sm" data-tvagain aria-label="أعد المشاهدة">${ti('replay',20)}<span>أعد</span></button>${nx!=null?`<button class="tvact pri" data-tvnext="${nx}" ${ok?'':'disabled'}>${ti(ok?'arrowL':'lock',20)}<span>${ok?'الجزء التالي':'الجزء التالي مقفل'}</span></button>`:''}<button class="tvact sm${nx==null?' pri':''}" data-tvx>${ti('book',20)}<span>اقرأ الصفحة</span></button>`}
function tvClose(){if(!TV)return;tvStopVoice();TV=null;document.getElementById('tv')?.remove();document.documentElement.classList.remove('tvon');try{document.dispatchEvent(new Event('tvclosed'))}catch(e){}}
document.addEventListener('click',e=>{const t=e.target.closest('[data-tv],[data-tvx],[data-tvp],[data-tvn],[data-tvr],[data-tvm],[data-tvagain],[data-tvnext]');if(!t)return;
 if(t.dataset.tv!=null){e.preventDefault();e.stopPropagation();const [k,i]=t.dataset.tv.split('|');try{speechSynthesis.getVoices()}catch(x){}return tvOpen(k,+i)}
 if(!TV)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.tvx!=null)return tvClose();
 if(t.dataset.tvagain!=null){TV.playing=true;return tvIntro()}
 if(t.dataset.tvnext!=null){if(!cpPassed(TV.k,TV.i))return;TV.i=+t.dataset.tvnext;TV.playing=true;return tvIntro()}
 const L=SHOWS[TV.k][TV.i].sc.length;
 if(t.dataset.tvp!=null){TV.playing=!TV.playing;tvPI();if(!TV.playing){clearTimeout(TV.tm);return tvHold()}if(TV.s<0)return tvGo(0);return tvStep()}
 if(t.dataset.tvn!=null){const d=+t.dataset.tvn;if(TV.s>=L&&d>0)return;TV.playing=true;return tvGo(Math.min(L,Math.max(0,(TV.s<0?0:TV.s)+d)))}
 if(t.dataset.tvr!=null){const r=[0.8,1,1.2];TV.rate=r[(r.indexOf(TV.rate)+1)%r.length];localStorage.setItem('tvrate',TV.rate);t.textContent=TV.rate+'x';return}
 if(t.dataset.tvm!=null){TV.muted=!TV.muted;localStorage.setItem('tvmute',TV.muted?'1':'0');tvNote();if(TV.s>=0&&TV.s<L&&TV.playing){tvStopVoice();tvStep()}}},true);
document.addEventListener('keydown',e=>{if(!TV)return;if(e.key==='Escape')tvClose();else if(e.key===' '){const b=document.querySelector('#tv [data-tvp]');if(b){e.preventDefault();b.click()}}});
window.addEventListener('hashchange',()=>tvClose());
try{speechSynthesis.onvoiceschanged=()=>{TV&&tvNote()}}catch(e){}
function tvMod(k){const [l,id]=k.split('~');return (MODS[l]||[]).find(x=>x.id===id)}

// ===== نقطة تفتيش بعد كل جزء: سؤال الصفحة + أسئلة مصطلحات؛ لا انتقال قبل النجاح =====
const cpKey=(k,i)=>k+'|'+i;
function cpAll(){try{return JSON.parse(localStorage.getItem('cpok2')||'{}')}catch(e){return {}}}
function cpPassed(k,i){return !!cpAll()[cpKey(k,i)]}
function cpSet(k,i){const o=cpAll();o[cpKey(k,i)]=1;localStorage.setItem('cpok2',JSON.stringify(o));try{document.dispatchEvent(new CustomEvent('cppass',{detail:cpKey(k,i)}))}catch(e){}}
function cpRnd(seed){let s=0;for(const ch of seed)s=(s*31+ch.charCodeAt(0))>>>0;return ()=>{s=(s*1103515245+12345)>>>0;return s/4294967296}}
function cpMix(q,r){const o=q[1].map((x,j)=>[x,j]);for(let j=o.length-1;j>0;j--){const z=Math.floor(r()*(j+1));[o[j],o[z]]=[o[z],o[j]]}return [q[0],o.map(x=>x[0]),o.findIndex(x=>x[1]===q[2]),q[3]||'']}
// نص الجزء: كلام الفيديو + نص الصفحة
function cpPartTxt(k,i){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return '';if(ch._txt)return ch._txt;let t=ch.t+'. '+ch.sc.map(s=>s.x+' '+(s.v&&s.v.k?s.v.k.join('. '):'')+' '+(s.v&&s.v.a?s.v.a[1]+' '+s.v.a[3]:'')+' '+(s.v&&s.v.l||'')).join(' ');if(ch.pg){const d=document.createElement('div');d.innerHTML=ch.pg.b||'';t+=' '+tvTx(d)}return ch._txt=tvFix(t)}
// كل ما شُرح حتى هذا الجزء (هذا الجزء والأجزاء السابقة من الوحدة نفسها)
function cpUpTo(k,i){let t='';for(let j=0;j<=i;j++)t+=' '+cpPartTxt(k,j);return t}
// هل شُرح المصطلح فعلاً؟ يظهر في النص، ومعظم كلمات تعريفه موجودة في الشرح
function cpExplained(c,txt){const nm=c[0].replace(/\s*\(.*?\)\s*/g,'').trim();if(!tvTermsIn(txt).includes(c))return false;const dw=[...new Set(tvWords(c[1]))].filter(w=>w.length>=4);if(!dw.length)return false;const T=new Set(tvWords(txt));const hit=dw.filter(w=>T.has(w)).length;return hit>=Math.min(3,dw.length)&&hit/dw.length>=.5}
// كلمات إنجليزية في السؤال والإجابة الصحيحة يجب أن تكون قد ظهرت في الشرح
function cpLatinOk(str,txt){const L=(str.match(/[A-Za-z][A-Za-z0-9+#\-]{2,}/g)||[]);const low=txt.toLowerCase();return L.every(w=>low.includes(w.toLowerCase()))}
function cpCover(a,txt){const w=[...new Set(tvWords(a))].filter(x=>x.length>=4);if(!w.length)return 1;const T=new Set(tvWords(txt));return w.filter(x=>T.has(x)).length/w.length}
// أسئلة اختبار الوحدة: لا سؤال عن مصطلح إنجليزي لم يظهر في شرح الوحدات حتى هذه الوحدة
const CPLT={};function bankOk(key,q){if(!Array.isArray(q)||!Array.isArray(q[1]))return true;const [l,id]=key.split('~');if(CPLT[key]==null){let t='';for(const m of (MODS[l]||[])){const kk=l+'~'+m.id;tvEnsure(kk,m.pages);m.pages.forEach((_,i)=>t+=' '+cpPartTxt(kk,i));if(m.id===id)break}CPLT[key]=t}return cpLatinOk(q[0]+' '+q[1][q[2]],CPLT[key])}
function cpQs(k,i){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return [];const r=cpRnd(k+'#'+i+'#'+Date.now()%7),out=[];
 const ok=q=>Array.isArray(q)&&Array.isArray(q[1])&&q[1].length>=2&&typeof q[2]==='number';
 const txt=cpPartTxt(k,i),seen=cpUpTo(k,i);
 if(ok(ch.q)&&cpLatinOk(ch.q[0]+' '+ch.q[1][ch.q[2]],seen))out.push(cpMix(ch.q,r));
 // مصطلحات شُرحت في هذا الجزء، والبدائل من مصطلحات شُرحت في هذا الجزء أو قبله فقط
 const mine=tvTermsIn(txt).filter(c=>cpExplained(c,txt));const known=tvTermsIn(seen).filter(c=>cpExplained(c,seen));
 for(let j=mine.length-1;j>0;j--){const z=Math.floor(r()*(j+1));[mine[j],mine[z]]=[mine[z],mine[j]]}
 mine.slice(0,2).forEach((c,n)=>{const ds=known.filter(x=>x!==c&&x[1]!==c[1]).sort(()=>r()-.5).slice(0,3);if(ds.length<2)return;
  if(n%2===0)out.push(cpMix([`ما معنى «${c[0]}»؟`,[c[1],...ds.map(x=>x[1])],0,`${c[0]}: ${c[1]}`],r));else out.push(cpMix([`أي مصطلح يعني: «${c[1]}»؟`,[c[0],...ds.map(x=>x[0])],0,`${c[0]}: ${c[1]}`],r))});
 // أسئلة الوحدة والدرس التي تخص هذا الجزء تحديداً، وكل مصطلحاتها مشروحة
 if(out.length<3){const m=tvMod(k);const lid=k.startsWith('read~')?k.slice(5):k.split('~')[0];let ls=null;try{LEVELS.forEach(l=>l.lessons.forEach(x=>{if(x.id===lid)ls=x}))}catch(e){}
  const pool=[...(m&&m.bank||[]),...(ls?[...(ls.quiz||[]),...(ls.bank||[])]:[])].filter(ok).filter(q=>!out.some(o=>o[0]===q[0]));
  pool.filter(q=>cpLatinOk(q[0]+' '+q[1][q[2]],seen)&&cpCover(q[1][q[2]],seen)>=.6&&cpCover(q[0],seen)>=.5).map(q=>[tvOverlap(q[0]+' '+q[1][q[2]],txt),tvOverlap(q[1][q[2]],txt),q]).filter(x=>x[0]>=3&&x[1]>=1).sort((a,b)=>b[0]-a[0]).slice(0,3-out.length).forEach(x=>out.push(cpMix(x[2],r)))}
 // أكمل الجملة: من كلام هذا الجزء نفسه، والبدائل نهايات جمل من أجزاء الوحدة نفسها
 if(out.length<2){const sent=ch.sc.flatMap(s=>tvSents(s.x)).filter(x=>x.split(' ').length>=7&&(x.match(/،/g)||[]).length<2&&!/:/.test(x));const other=[];for(const ii in SHOWS[k]){if(+ii===+i)continue;SHOWS[k][ii].sc.forEach(s=>tvSents(s.x).forEach(x=>{if(x.split(' ').length>=7)other.push(x)}))}
  if(other.length<6)for(const kk in SHOWS){if(kk===k||kk.split('~')[0]!==k.split('~')[0])continue;for(const ii in SHOWS[kk])SHOWS[kk][ii].sc.forEach(s=>tvSents(s.x).forEach(x=>{if(x.split(' ').length>=7)other.push(x)}))}
  const half=x=>{const w=x.replace(/[.!؟?]$/,'').split(' '),c=Math.ceil(w.length/2);return [w.slice(0,c).join(' '),w.slice(c).join(' ')]};
  sent.sort(()=>r()-.5);for(const x of sent){if(out.length>=2)break;const [h1,h2]=half(x);const ds=[];let g=0;while(ds.length<3&&other.length&&g++<60){const o=half(other[Math.floor(r()*other.length)])[1];if(o&&o!==h2&&!ds.includes(o)&&tvOverlap(o,h2)<2)ds.push(o)}if(ds.length<2)continue;out.push(cpMix([`أكمل ما قيل في هذا الجزء: «${h1} …»`,[h2,...ds],0,`الجملة كاملة: ${x}`],r))}}
 // آخر حل: «أي عبارة قيلت في هذا الجزء؟» والبدائل جمل من دروس أخرى لم تُقل هنا
 if(out.length<2){const mine=[...ch.sc.flatMap(s=>tvSents(s.x)),...ch.sc.flatMap(s=>s.v&&s.v.k||[])].map(tvFix).filter(x=>{const w=x.split(' ').length;return w>=4&&w<=24});const oth=[];for(const kk in SHOWS){if(kk.split('~')[0]===k.split('~')[0])continue;for(const ii in SHOWS[kk])SHOWS[kk][ii].sc.forEach(s=>tvSents(s.x).forEach(x=>{const w=x.split(' ').length;if(w>=5&&w<=20)oth.push(tvFix(x))}))}
  mine.sort(()=>r()-.5);for(const x of mine){if(out.length>=2)break;if(out.some(o=>o[1].includes(x)))continue;const ds=[];let g=0;while(ds.length<3&&oth.length&&g++<80){const o=oth[Math.floor(r()*oth.length)];if(!ds.includes(o)&&tvOverlap(o,txt)<2)ds.push(o)}if(ds.length<3)continue;out.push(cpMix(['أيّ عبارة من هذه قيلت في هذا الجزء؟',[x,...ds],0,'قيل في هذا الجزء: '+x],r))}}
 return out}
const CPS={};
function cpHTML(k,i,inTv){const key=cpKey(k,i);let st=CPS[key];if(!st||st.done&&!cpPassed(k,i))st=CPS[key]={k,i,qs:cpQs(k,i),n:0,tv:inTv};st.tv=inTv;if(!st.qs.length&&!cpPassed(k,i))cpSet(k,i);return `<div class="cp" data-cp="${key}">${cpInner(st)}</div>`}
function cpInner(st){const total=st.qs.length;if(cpPassed(st.k,st.i)&&(st.n>=total||!st.live))return `<div class="cpdone">${ti('okc',26)}<div><b>اجتزت نقطة التفتيش لهذا الجزء</b><small>${total?'أجبت عن كل الأسئلة بشكل صحيح.':'لا توجد أسئلة لهذا الجزء.'}</small></div>${total?`<button class="cpre" data-cpre>أعد الأسئلة</button>`:''}</div>`;
 const q=st.qs[st.n];return `<div class="cphead">${ti('flag',18)}<b>نقطة تفتيش</b><span>سؤال ${Math.min(st.n+1,total)} من ${total}</span></div><div class="cpbar"><i style="width:${st.n/total*100}%"></i></div><p class="cpq">${q[0]}</p><div class="cpopts">${q[1].map((o,j)=>`<button class="cpo" data-cpa="${j}">${o}</button>`).join('')}</div><p class="cph">${st.tries?'أجب عن كل الأسئلة بشكل صحيح لتنتقل إلى الجزء التالي.':'لن ينفتح الجزء التالي حتى تجيب بشكل صحيح.'}</p>`}
function cpRender(key){const st=CPS[key];document.querySelectorAll(`.cp[data-cp="${CSS.escape(key)}"]`).forEach(el=>el.innerHTML=cpInner(st))}
document.addEventListener('click',e=>{const t=e.target.closest('[data-cpa],[data-cpre]');if(!t)return;const box=t.closest('.cp');if(!box)return;e.preventDefault();e.stopPropagation();const key=box.dataset.cp,st=CPS[key];if(!st)return;
 if(t.dataset.cpre!=null){st.qs=cpQs(st.k,st.i);st.n=0;st.live=1;st.tries=0;return cpRender(key)}
 if(st.lock)return;const q=st.qs[st.n],j=+t.dataset.cpa,ok=j===q[2];st.live=1;st.lock=1;const bs=[...box.querySelectorAll('.cpo')];bs.forEach(b=>b.disabled=true);t.classList.add(ok?'ok':'bad');
 const h=box.querySelector('.cph');const sfx=k=>{if(TV)tvSfx(k);else try{beepCp(k)}catch(x){}};sfx(ok?'ok':'bad');
 if(ok){h.innerHTML=`<b class="g">صحيح!</b> ${q[3]}`;if(TV&&!TV.muted)tvSpeak('أحسنت. '+q[3],()=>{});setTimeout(()=>{st.lock=0;st.n++;if(st.n>=st.qs.length){cpSet(st.k,st.i);sfx('end')}cpRender(key);cpAfter(st)},q[3]&&q[3].length>60?2600:1500)}
 else{st.tries=(st.tries||0)+1;h.innerHTML=`<b class="r">ليست هذه.</b> ${q[3]} <br><small>سنعيد هذا السؤال بترتيب مختلف بعد قليل.</small>`;if(TV&&!TV.muted)tvSpeak('ليست هذه. '+q[3],()=>{});setTimeout(()=>{st.lock=0;const qq=st.qs.splice(st.n,1)[0];st.qs.push(cpMix(qq,cpRnd(String(Date.now()))));cpRender(key)},3600)}});
function cpAfter(st){if(TV&&TV.k===st.k&&TV.i===st.i)tvEndCtl();try{document.dispatchEvent(new CustomEvent('cpchange',{detail:cpKey(st.k,st.i)}))}catch(e){}}
function beepCp(k){try{const A=window.__cpa||(window.__cpa=new (window.AudioContext||window.webkitAudioContext)());const o=A.createOscillator(),g=A.createGain();o.frequency.value=k==='ok'?880:k==='end'?1046:220;o.type=k==='bad'?'sawtooth':'sine';g.gain.setValueAtTime(.08,A.currentTime);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+.25);o.connect(g);g.connect(A.destination);o.start();o.stop(A.currentTime+.3)}catch(e){}}

// ===== تفضيلات العرض: حجم الخط والمظهر =====
function prefGet(k,def){return localStorage.getItem('pref_'+k)||def}
function prefApply(){const z={s:.92,m:1,l:1.12,xl:1.25}[prefGet('fs','m')]||1;const ap=document.getElementById('app');if(ap)ap.style.zoom=z===1?'':z;const th=prefGet('th','auto');document.documentElement.style.colorScheme=th==='auto'?'':th;document.documentElement.dataset.th=th}
prefApply();
document.addEventListener('click',e=>{const b=e.target.closest('[data-pref]');if(!b)return;const [k,v]=b.dataset.pref.split(':');if(k==='tvrate')localStorage.setItem('tvrate',v);else localStorage.setItem('pref_'+k,v);prefApply();b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});

// صورة لا تُحمّل: جرّب الخادم الآخر لويكيميديا، ثم اعرض بديلاً داكناً بدل المربع الأبيض
function tvImgErr(im){if(!im.dataset.r&&/wikimedia\.org/.test(im.src)){im.dataset.r=1;im.src=/upload\.wikimedia/.test(im.src)?im.src.replace('upload.wikimedia.org','thumb.wikimedia.org'):im.src.replace('thumb.wikimedia.org','upload.wikimedia.org');return}im.classList.add('imgfail');const f=im.closest('.fig,.tvimg');if(f)f.classList.add('noimg')}
// غلاف الشرح المتحرك في أعلى الصفحة (أول ما يراه المتعلم)
function tvPoster(k,i){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return '';const v=(ch.sc.find(s=>s.v&&(s.v.i||s.v.u))||{}).v;const src=v?(v.i&&IMG[v.i]?imgSrc(IMG[v.i][0]):v.u):'';
 return `<button class="tvposter" data-tv="${k}|${i}">${src?`<img src="${src}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span class="tvpp">${ti('playf',34)}</span><span class="tvpt"><small>${ti('film',16)} شاهد الشرح أولاً، ${ch.sc.length} مشاهد بالصوت${cpPassed(k,i)?' · اجتزت أسئلته':''}</small><b>${ch.t}</b></span></button>`}

// ===== مؤثرات صوتية تفاعلية خفيفة للشرح المتحرك (Web Audio، بلا ملفات) =====
let TVA=null;function tvSfx(kind){if(!TV||TV.muted)return;try{TVA=TVA||new (window.AudioContext||window.webkitAudioContext)();const c=TVA,t=c.currentTime,g=c.createGain();g.connect(c.destination);
 const tone=(f,st,du,type,vol,f2)=>{const o=c.createOscillator(),gg=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+st+du);gg.gain.setValueAtTime(0,t+st);gg.gain.linearRampToValueAtTime(vol||.12,t+st+.02);gg.gain.exponentialRampToValueAtTime(.001,t+st+du);o.connect(gg);gg.connect(g);o.start(t+st);o.stop(t+st+du+.05)};
 if(kind==='scene'){tone(320,0,.18,'sine',.07,720)}
 else if(kind==='intro'){tone(523,0,.16,'triangle',.1);tone(659,.12,.16,'triangle',.1);tone(784,.24,.3,'triangle',.1)}
 else if(kind==='pop'){tone(880,0,.08,'sine',.06,1200)}
 else if(kind==='end'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.35,'triangle',.1))}
 else if(kind==='ok'){tone(660,0,.12,'sine',.12);tone(990,.1,.25,'sine',.12)}
 else if(kind==='bad'){tone(220,0,.25,'sawtooth',.06,160)}}catch(e){}}

function anSpot(an,n){const m=((an.className.match(/ m-(\w+)/)||[])[1])||'';an.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));const L=[...an.querySelectorAll('.hl'+n+(m?',[data-hl~="'+m+n+'"]':''))];an.classList.toggle('spot',L.length>0);L.forEach(e=>e.classList.add('lit'))}
