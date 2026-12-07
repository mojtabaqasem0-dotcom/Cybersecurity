// ================= v2.3: الشرح المتحرك المبسط (مشغل) =================
// SHOWS[modKey][pageIndex] = {t:'عنوان الجزء', sc:[{v:visual, t:'عنوان المشهد', x:'التعليق الصوتي'}]}
// visual: {i:'imgKey'} صورة حقيقية | {s:SVG} رسم | {e:'🧠',l:'تسمية'} رمز كبير | {a:['👨‍🍳','الطباخ','🧠','المعالج']} تشبيه | {k:['نقطة','نقطة']} قائمة
const SHOWS={};let TV=null,TVN=0;
const tvNat=()=>window.Dir3Native;
const TVT={};
function tvHas(k,i){return !!(SHOWS[k]&&SHOWS[k][i])}
// بناء تلقائي لمشاهد أي صفحة من نصها وصورها ورسومها
function tvAuto(p){const d=document.createElement('div');d.innerHTML=p.b||'';const sc=[];let vis=null,title=p.h,buf=[];
 const clean=t=>t.replace(/🔊/g,'').replace(/\s+/g,' ').trim();
 const push=(txt,v,t)=>{txt=clean(txt);if(!txt)return;const ss=txt.split(/(?<=[.!؟?:])\s+/);let cur='';const out=[];ss.forEach(x=>{if((cur+' '+x).split(' ').length>28&&cur){out.push(cur);cur=x}else cur=cur?cur+' '+x:x});if(cur)out.push(cur);out.forEach((x,j)=>sc.push({t:j?'':t,v:v||{e:'💡',l:title},x}))};
 const walk=el=>{for(const c of [...el.children]){const cl=c.className||'',tag=c.tagName;
  if(c.querySelector&&c.querySelector('img')&&(/fig/.test(cl)||tag==='FIGURE')){const im=c.querySelector('img'),cap=c.querySelector('figcaption,.cap');vis={u:im.getAttribute('src'),l:cap?clean(cap.textContent):''};if(cap){push(cap.textContent,vis,'انظر');vis.used=1}continue}
  if(/\bdg\b/.test(cl)||tag==='svg'){vis={h:c.outerHTML};const cap=c.querySelector('.cap');if(cap){push(cap.textContent,vis,'الرسم');vis.used=1}continue}
  if(/cmp|shx|pyc|pyo|term|flow|cycle|pyr|layers|steps|disks|perm/.test(cl)||tag==='TABLE'||tag==='PRE'){const v={h:c.outerHTML};if(tag==='OL'||tag==='UL'){const it=[...c.children].map(x=>clean(x.textContent));sc.push({t:'خطوات',v:{k:it.slice(0,6)},x:it.join('. ')});continue}if(vis&&vis.h&&!vis.used)push('انظر إلى هذا المثال على الشاشة، واقرأه بهدوء.',vis,'مثال');vis=v;continue}
  if(/^H[2-4]$/.test(tag)){title=clean(c.textContent);continue}
  if(tag==='UL'||tag==='OL'){const it=[...c.children].map(x=>clean(x.textContent)).filter(Boolean);for(let j=0;j<it.length;j+=3)sc.push({t:j?'':title,v:{k:it.slice(j,j+3)},x:it.slice(j,j+3).join('. ')});continue}
  if(/tipbx|warnbox|note/.test(cl)){push(c.textContent,{e:/warn/.test(cl)?'⚠️':'💡',l:/warn/.test(cl)?'انتبه':'نصيحة'},/warn/.test(cl)?'تحذير':'نصيحة');continue}
  if(tag==='DIV'&&c.children.length&&!/^P$/.test(tag)){walk(c);continue}
  const n0=sc.length;push(c.textContent,vis,title);if(vis&&sc.length>n0)vis.used=1}};
 walk(d);if(vis&&vis.h&&!vis.used)push('انظر إلى هذا المثال على الشاشة، واقرأه بهدوء.',vis,'مثال');if(!sc.length)sc.push({t:p.h,v:{e:'📘',l:p.h},x:clean(d.textContent).slice(0,400)||p.h});return {t:p.h,sc:sc.slice(0,14),auto:1}}
function tvEnsure(k,pages,title){if(!k||!pages)return;SHOWS[k]=SHOWS[k]||{};if(title)TVT[k]=title;pages.forEach((p,i)=>{if(!SHOWS[k][i])SHOWS[k][i]=tvAuto(p);if(p.q&&!SHOWS[k][i].q)SHOWS[k][i].q=p.q})}
function tvBtn(k,i){return k&&tvHas(k,i)?`<button class="tvbtn" data-tv="${k}|${i}"><span class="tvpl">▶</span><span><b>شاهد شرح هذا الجزء</b><small>شرح مبسط متحرك بالصوت · ${SHOWS[k][i].sc.length} مشاهد</small></span></button>`:''}
function tvModBtn(k,pages){if(pages&&!(SHOWS[k]&&Object.keys(SHOWS[k]).length>=pages.length))try{tvEnsure(k,pages)}catch(e){}const s=SHOWS[k];return s?`<a class="btn sm tvb" href="javascript:void 0" data-tv="${k}|${Object.keys(s)[0]}">🎬 شاهد الشرح أولاً</a>`:''}
function tvArVoice(){try{return speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang))}catch(e){return null}}
function tvMode(){const N=tvNat();if(N&&N.speakAr){try{if(N.canSpeakAr())return 'native'}catch(e){}}if(N&&!N.speakAr)return 'oldapk';if('speechSynthesis' in window&&tvArVoice())return 'web';return 'text'}
function tvStopVoice(){clearTimeout(TV&&TV.tm);clearTimeout(TV&&TV.safe);const N=tvNat();try{N&&N.stopSpeak&&N.stopSpeak()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function tvEst(x){return Math.max(2600,x.split(/\s+/).length*430/TV.rate)}
function tvSpeak(x,done){tvStopVoice();const id='u'+(++TVN);TV.uid=id;const fin=()=>{if(TV&&TV.uid===id){TV.uid=null;clearTimeout(TV.safe);done()}};
 TV.safe=setTimeout(fin,tvEst(x)*2.2+4000);
 const m=TV.muted?'text':tvMode();
 if(m==='native'){window.__ttsDone=d=>{if(d===id)fin()};try{tvNat().speakAr(x,TV.rate,id);return}catch(e){}}
 if(m==='web'){const u=new SpeechSynthesisUtterance(x);u.lang='ar-SA';u.voice=tvArVoice();u.rate=TV.rate;u.onend=fin;u.onerror=fin;speechSynthesis.speak(u);return}
 TV.tm=setTimeout(fin,tvEst(x))}
function tvVisual(v){if(!v)return '';
 if(v.i&&IMG[v.i])return `<div class="tvimg"><img class="bg" src="${imgSrc(IMG[v.i][0])}" alt="" referrerpolicy="no-referrer"><img class="fg" src="${imgSrc(IMG[v.i][0])}" alt="${v.l||''}" referrerpolicy="no-referrer" onerror="tvImgErr(this)">${v.l?`<span class="tvlab">${v.l}</span>`:''}</div>`;
 if(v.s)return `<div class="tvsvg">${v.s}</div>`;
 if(v.u)return `<div class="tvimg"><img class="bg" src="${imgSrc(v.u)}" alt="" referrerpolicy="no-referrer"><img class="fg" src="${imgSrc(v.u)}" alt="" referrerpolicy="no-referrer" onerror="tvImgErr(this)">${v.l?`<span class="tvlab">${v.l}</span>`:''}</div>`;
 if(v.h)return `<div class="tvhtml">${v.h}</div>`;
 if(v.a)return `<div class="tvana"><div><i>${v.a[0]}</i><b>${v.a[1]}</b></div><em>=</em><div><i>${v.a[2]}</i><b>${v.a[3]}</b></div></div>`;
 if(v.k)return `<ul class="tvlist">${v.k.map((t,j)=>`<li style="animation-delay:${.25+j*.55}s">${t}</li>`).join('')}</ul>`;
 if(v.e)return `<div class="tvemo"><i>${v.e}</i>${v.l?`<b>${v.l}</b>`:''}</div>`;return ''}
function tvOpen(k,i){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return;tvClose();
 TV={k,i:+i,s:-1,rate:+(localStorage.getItem('tvrate')||1),muted:localStorage.getItem('tvmute')==='1',playing:true};
 const el=document.createElement('div');el.id='tv';el.className='tv';el.setAttribute('role','dialog');el.innerHTML=`<div class="tvtop"><button data-tvx aria-label="إغلاق">✕</button><div class="tvseg"></div><button data-tvm aria-label="الصوت"></button></div><div class="tvstage"></div><div class="tvsub"></div><div class="tvctl"><button data-tvn="-1" aria-label="السابق">⏭</button><button data-tvp class="big" aria-label="تشغيل أو إيقاف">⏸</button><button data-tvn="1" aria-label="التالي">⏮</button><button data-tvr class="sp">${TV.rate}x</button></div><div class="tvnote"></div>`;
 document.body.appendChild(el);document.documentElement.classList.add('tvon');tvIntro()}
function tvSegs(){const ch=SHOWS[TV.k][TV.i];document.querySelector('#tv .tvseg').innerHTML=ch.sc.map((_,j)=>`<i class="${j<TV.s?'done':j===TV.s?'on':''}"><b style="${j===TV.s&&TV.playing?`animation-duration:${TV.dur}ms`:''}"></b></i>`).join('')}
function tvNote(){const m=tvMode(),n=document.querySelector('#tv .tvnote');if(!n)return;n.textContent=TV.muted?'الصوت مكتوم: اضغط 🔇 لتشغيله':m==='oldapk'?'لسماع الشرح بالصوت حدّث تطبيق درع من الرابط (النسخة الجديدة)':m==='text'?'لا يوجد صوت عربي في جهازك؛ الشرح يعمل بالنص. ثبّت اللغة العربية في «تحويل النص إلى كلام» من الإعدادات':'';document.querySelector('#tv [data-tvm]').textContent=TV.muted?'🔇':'🔊'}
function tvIntro(){const ch=SHOWS[TV.k][TV.i],m=tvMod(TV.k)||{t:TVT[TV.k]||''};TV.s=-1;tvNote();
 tvSfx('intro');document.querySelector('#tv .tvstage').innerHTML=`<div class="tvcard"><small>${m?m.t:''}</small><span>الجزء ${TV.i+1}</span><h2>${ch.t}</h2></div>`;document.querySelector('#tv .tvsub').innerHTML='';tvSegs();
 tvStopVoice();TV.tm=setTimeout(()=>tvGo(0),1900)}
function tvGo(j){const ch=SHOWS[TV.k][TV.i];if(j>=ch.sc.length)return tvEnd();if(j<0)j=0;TV.s=j;const c=ch.sc[j];TV.dur=tvEst(c.x);
 const st=document.querySelector('#tv .tvstage');st.innerHTML=`<div class="tvsc" style="--d:${TV.dur+1500}ms">${c.t?`<h3>${c.t}</h3>`:''}${tvVisual(c.v)}</div>`;
 const w=c.x.split(/\s+/);document.querySelector('#tv .tvsub').innerHTML=`<p>${w.map((x,n)=>`<span style="animation-delay:${Math.round(n*TV.dur/w.length)}ms">${x}</span>`).join(' ')}</p>`;
 tvSegs();tvSfx('scene');if(c.v&&c.v.k)c.v.k.forEach((_,j)=>setTimeout(()=>TV&&TV.playing&&tvSfx('pop'),250+j*550));if(!TV.playing)return tvHold();tvSpeak(c.x,()=>{TV.tm=setTimeout(()=>tvGo(TV.s+1),650)})}
function tvHold(){tvStopVoice();document.querySelectorAll('#tv .tvsub span,#tv .tvsc,#tv .tvseg b').forEach(e=>e.style.animationPlayState='paused')}
function tvEnd(){tvStopVoice();TV.s=SHOWS[TV.k][TV.i].sc.length;const keys=Object.keys(SHOWS[TV.k]).map(Number),nx=keys.find(x=>x>TV.i);
 document.querySelector('#tv .tvsub').innerHTML='';document.querySelector('#tv .tvseg').innerHTML=SHOWS[TV.k][TV.i].sc.map(()=>'<i class="done"><b></b></i>').join('');
 const q=SHOWS[TV.k][TV.i].q;tvSfx('end');document.querySelector('#tv .tvstage').innerHTML=`<div class="tvcard end"><span>🎉 انتهى الجزء</span><h2>${SHOWS[TV.k][TV.i].t}</h2>${q?`<div class="tvq"><b>سؤال سريع: ${q[0]}</b><div>${q[1].map((o,j)=>`<button data-tvq="${j}">${o}</button>`).join('')}</div><p class="tvqh"></p></div>`:''}<div class="row"><button class="btn" data-tvagain>↻ أعد المشاهدة</button>${nx!=null?`<button class="btn pri" data-tvnext="${nx}">الجزء التالي: ${SHOWS[TV.k][nx].t}</button>`:''}<button class="btn" data-tvx>اقرأ الصفحة</button></div></div>`}
function tvClose(){if(!TV)return;tvStopVoice();TV=null;document.getElementById('tv')?.remove();document.documentElement.classList.remove('tvon')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-tvq],[data-tv],[data-tvx],[data-tvp],[data-tvn],[data-tvr],[data-tvm],[data-tvagain],[data-tvnext]');if(!t)return;
 if(t.dataset.tv!=null){e.preventDefault();e.stopPropagation();const [k,i]=t.dataset.tv.split('|');try{speechSynthesis.getVoices()}catch(x){}return tvOpen(k,+i)}
 if(!TV)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.tvx!=null)return tvClose();
 if(t.dataset.tvq!=null){const q=SHOWS[TV.k][TV.i].q,j=+t.dataset.tvq,ok=j===q[2];t.parentElement.querySelectorAll('button').forEach((b,n)=>{b.disabled=true;b.className=n===q[2]?'ok':n===j?'bad':''});tvSfx(ok?'ok':'bad');const h=t.closest('.tvq').querySelector('.tvqh');h.textContent=(ok?'✔ صحيح! ':'✘ ليست هذه. ')+(q[3]||'');if(!TV.muted)tvSpeak((ok?'أحسنت! ':'لا بأس. ')+(q[3]||''),()=>{});return}
 if(t.dataset.tvagain!=null){TV.playing=true;document.querySelector('#tv [data-tvp]').textContent='⏸';return tvIntro()}
 if(t.dataset.tvnext!=null){TV.i=+t.dataset.tvnext;TV.playing=true;document.querySelector('#tv [data-tvp]').textContent='⏸';return tvIntro()}
 if(t.dataset.tvp!=null){TV.playing=!TV.playing;t.textContent=TV.playing?'⏸':'▶';if(TV.s>=SHOWS[TV.k][TV.i].sc.length)return tvIntro();return TV.playing?tvGo(Math.max(0,TV.s)):tvHold()}
 if(t.dataset.tvn!=null){const L=SHOWS[TV.k][TV.i].sc.length;if(TV.s>=L&&+t.dataset.tvn>0)return;return tvGo(Math.min(L,Math.max(0,TV.s)+(+t.dataset.tvn)))}
 if(t.dataset.tvr!=null){const r=[0.8,1,1.2];TV.rate=r[(r.indexOf(TV.rate)+1)%r.length];localStorage.setItem('tvrate',TV.rate);t.textContent=TV.rate+'x';return}
 if(t.dataset.tvm!=null){TV.muted=!TV.muted;localStorage.setItem('tvmute',TV.muted?'1':'0');tvNote();if(TV.s>=0&&TV.playing)tvGo(TV.s)}},true);
document.addEventListener('keydown',e=>{if(!TV)return;if(e.key==='Escape')tvClose();else if(e.key===' '){e.preventDefault();document.querySelector('#tv [data-tvp]').click()}});
window.addEventListener('hashchange',()=>tvClose());
try{speechSynthesis.onvoiceschanged=()=>{TV&&tvNote()}}catch(e){}
function tvMod(k){const [l,id]=k.split('~');return (MODS[l]||[]).find(x=>x.id===id)}

// ===== تفضيلات العرض: حجم الخط والمظهر =====
function prefGet(k,def){return localStorage.getItem('pref_'+k)||def}
function prefApply(){const z={s:.92,m:1,l:1.12,xl:1.25}[prefGet('fs','m')]||1;const ap=document.getElementById('app');if(ap)ap.style.zoom=z===1?'':z;const th=prefGet('th','auto');document.documentElement.style.colorScheme=th==='auto'?'':th;document.documentElement.dataset.th=th}
prefApply();
document.addEventListener('click',e=>{const b=e.target.closest('[data-pref]');if(!b)return;const [k,v]=b.dataset.pref.split(':');if(k==='tvrate')localStorage.setItem('tvrate',v);else localStorage.setItem('pref_'+k,v);prefApply();b.parentElement.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))});

// صورة لا تُحمّل: جرّب الخادم الآخر لويكيميديا، ثم اعرض بديلاً داكناً بدل المربع الأبيض
function tvImgErr(im){if(!im.dataset.r&&/wikimedia\.org/.test(im.src)){im.dataset.r=1;im.src=/upload\.wikimedia/.test(im.src)?im.src.replace('upload.wikimedia.org','thumb.wikimedia.org'):im.src.replace('thumb.wikimedia.org','upload.wikimedia.org');return}im.classList.add('imgfail');const f=im.closest('.fig,.tvimg');if(f)f.classList.add('noimg')}
// غلاف الشرح المتحرك في أعلى الصفحة (أول ما يراه المتعلم)
function tvPoster(k,i){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return '';const v=(ch.sc.find(s=>s.v&&(s.v.i||s.v.u))||{}).v;const src=v?(v.i&&IMG[v.i]?imgSrc(IMG[v.i][0]):v.u):'';
 return `<button class="tvposter" data-tv="${k}|${i}">${src?`<img src="${src}" alt="" referrerpolicy="no-referrer" onerror="this.remove()">`:''}<span class="tvpp">▶</span><span class="tvpt"><small>🎬 شاهد الشرح أولاً · ${ch.sc.length} مشاهد بالصوت</small><b>${ch.t}</b></span></button>`}

// ===== مؤثرات صوتية تفاعلية خفيفة للشرح المتحرك (Web Audio، بلا ملفات) =====
let TVA=null;function tvSfx(kind){if(!TV||TV.muted)return;try{TVA=TVA||new (window.AudioContext||window.webkitAudioContext)();const c=TVA,t=c.currentTime,g=c.createGain();g.connect(c.destination);
 const tone=(f,st,du,type,vol,f2)=>{const o=c.createOscillator(),gg=c.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+st+du);gg.gain.setValueAtTime(0,t+st);gg.gain.linearRampToValueAtTime(vol||.12,t+st+.02);gg.gain.exponentialRampToValueAtTime(.001,t+st+du);o.connect(gg);gg.connect(g);o.start(t+st);o.stop(t+st+du+.05)};
 if(kind==='scene'){tone(320,0,.18,'sine',.07,720)}
 else if(kind==='intro'){tone(523,0,.16,'triangle',.1);tone(659,.12,.16,'triangle',.1);tone(784,.24,.3,'triangle',.1)}
 else if(kind==='pop'){tone(880,0,.08,'sine',.06,1200)}
 else if(kind==='end'){[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.35,'triangle',.1))}
 else if(kind==='ok'){tone(660,0,.12,'sine',.12);tone(990,.1,.25,'sine',.12)}
 else if(kind==='bad'){tone(220,0,.25,'sawtooth',.06,160)}}catch(e){}}
