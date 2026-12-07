// ================= v2.3: الشرح المتحرك المبسط (مشغل) =================
// SHOWS[modKey][pageIndex] = {t:'عنوان الجزء', sc:[{v:visual, t:'عنوان المشهد', x:'التعليق الصوتي'}]}
// visual: {i:'imgKey'} صورة حقيقية | {s:SVG} رسم | {e:'🧠',l:'تسمية'} رمز كبير | {a:['👨‍🍳','الطباخ','🧠','المعالج']} تشبيه | {k:['نقطة','نقطة']} قائمة
const SHOWS={};let TV=null,TVN=0;
const tvNat=()=>window.Dir3Native;
function tvHas(k,i){return !!(SHOWS[k]&&SHOWS[k][i])}
function tvBtn(k,i){return k&&tvHas(k,i)?`<button class="tvbtn" data-tv="${k}|${i}"><span class="tvpl">▶</span><span><b>شاهد شرح هذا الجزء</b><small>شرح مبسط متحرك بالصوت · ${SHOWS[k][i].sc.length} مشاهد</small></span></button>`:''}
function tvModBtn(k){const s=SHOWS[k];return s?`<a class="btn sm tvb" href="javascript:void 0" data-tv="${k}|${Object.keys(s)[0]}">🎬 الشرح المتحرك</a>`:''}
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
 if(v.i&&IMG[v.i])return `<div class="tvimg"><img class="bg" src="${IMG[v.i][0]}" alt="" referrerpolicy="no-referrer"><img class="fg" src="${IMG[v.i][0]}" alt="${v.l||''}" referrerpolicy="no-referrer" onerror="this.closest('.tvimg').classList.add('noimg')">${v.l?`<span class="tvlab">${v.l}</span>`:''}</div>`;
 if(v.s)return `<div class="tvsvg">${v.s}</div>`;
 if(v.a)return `<div class="tvana"><div><i>${v.a[0]}</i><b>${v.a[1]}</b></div><em>=</em><div><i>${v.a[2]}</i><b>${v.a[3]}</b></div></div>`;
 if(v.k)return `<ul class="tvlist">${v.k.map((t,j)=>`<li style="animation-delay:${.25+j*.55}s">${t}</li>`).join('')}</ul>`;
 if(v.e)return `<div class="tvemo"><i>${v.e}</i>${v.l?`<b>${v.l}</b>`:''}</div>`;return ''}
function tvOpen(k,i){const ch=SHOWS[k]&&SHOWS[k][i];if(!ch)return;tvClose();
 TV={k,i:+i,s:-1,rate:+(localStorage.getItem('tvrate')||1),muted:localStorage.getItem('tvmute')==='1',playing:true};
 const el=document.createElement('div');el.id='tv';el.className='tv';el.setAttribute('role','dialog');el.innerHTML=`<div class="tvtop"><button data-tvx aria-label="إغلاق">✕</button><div class="tvseg"></div><button data-tvm aria-label="الصوت"></button></div><div class="tvstage"></div><div class="tvsub"></div><div class="tvctl"><button data-tvn="-1" aria-label="السابق">⏮</button><button data-tvp class="big" aria-label="تشغيل أو إيقاف">⏸</button><button data-tvn="1" aria-label="التالي">⏭</button><button data-tvr class="sp">${TV.rate}x</button></div><div class="tvnote"></div>`;
 document.body.appendChild(el);document.documentElement.classList.add('tvon');tvIntro()}
function tvSegs(){const ch=SHOWS[TV.k][TV.i];document.querySelector('#tv .tvseg').innerHTML=ch.sc.map((_,j)=>`<i class="${j<TV.s?'done':j===TV.s?'on':''}"><b style="${j===TV.s&&TV.playing?`animation-duration:${TV.dur}ms`:''}"></b></i>`).join('')}
function tvNote(){const m=tvMode(),n=document.querySelector('#tv .tvnote');if(!n)return;n.textContent=TV.muted?'الصوت مكتوم: اضغط 🔇 لتشغيله':m==='oldapk'?'لسماع الشرح بالصوت حدّث تطبيق درع من الرابط (النسخة الجديدة)':m==='text'?'لا يوجد صوت عربي في جهازك؛ الشرح يعمل بالنص. ثبّت اللغة العربية في «تحويل النص إلى كلام» من الإعدادات':'';document.querySelector('#tv [data-tvm]').textContent=TV.muted?'🔇':'🔊'}
function tvIntro(){const ch=SHOWS[TV.k][TV.i],m=tvMod(TV.k);TV.s=-1;tvNote();
 document.querySelector('#tv .tvstage').innerHTML=`<div class="tvcard"><small>${m?m.t:''}</small><span>الجزء ${TV.i+1}</span><h2>${ch.t}</h2></div>`;document.querySelector('#tv .tvsub').innerHTML='';tvSegs();
 tvStopVoice();TV.tm=setTimeout(()=>tvGo(0),1900)}
function tvGo(j){const ch=SHOWS[TV.k][TV.i];if(j>=ch.sc.length)return tvEnd();if(j<0)j=0;TV.s=j;const c=ch.sc[j];TV.dur=tvEst(c.x);
 const st=document.querySelector('#tv .tvstage');st.innerHTML=`<div class="tvsc" style="--d:${TV.dur+1500}ms">${c.t?`<h3>${c.t}</h3>`:''}${tvVisual(c.v)}</div>`;
 const w=c.x.split(/\s+/);document.querySelector('#tv .tvsub').innerHTML=`<p>${w.map((x,n)=>`<span style="animation-delay:${Math.round(n*TV.dur/w.length)}ms">${x}</span>`).join(' ')}</p>`;
 tvSegs();if(!TV.playing)return tvHold();tvSpeak(c.x,()=>{TV.tm=setTimeout(()=>tvGo(TV.s+1),650)})}
function tvHold(){tvStopVoice();document.querySelectorAll('#tv .tvsub span,#tv .tvsc,#tv .tvseg b').forEach(e=>e.style.animationPlayState='paused')}
function tvEnd(){tvStopVoice();TV.s=SHOWS[TV.k][TV.i].sc.length;const keys=Object.keys(SHOWS[TV.k]).map(Number),nx=keys.find(x=>x>TV.i);
 document.querySelector('#tv .tvsub').innerHTML='';document.querySelector('#tv .tvseg').innerHTML=SHOWS[TV.k][TV.i].sc.map(()=>'<i class="done"><b></b></i>').join('');
 document.querySelector('#tv .tvstage').innerHTML=`<div class="tvcard end"><span>🎉 انتهى الجزء</span><h2>${SHOWS[TV.k][TV.i].t}</h2><div class="row"><button class="btn" data-tvagain>↻ أعد المشاهدة</button>${nx!=null?`<button class="btn pri" data-tvnext="${nx}">الجزء التالي: ${SHOWS[TV.k][nx].t}</button>`:''}<button class="btn" data-tvx>اقرأ الصفحة</button></div></div>`}
function tvClose(){if(!TV)return;tvStopVoice();TV=null;document.getElementById('tv')?.remove();document.documentElement.classList.remove('tvon')}
document.addEventListener('click',e=>{const t=e.target.closest('[data-tv],[data-tvx],[data-tvp],[data-tvn],[data-tvr],[data-tvm],[data-tvagain],[data-tvnext]');if(!t)return;
 if(t.dataset.tv!=null){e.preventDefault();e.stopPropagation();const [k,i]=t.dataset.tv.split('|');try{speechSynthesis.getVoices()}catch(x){}return tvOpen(k,+i)}
 if(!TV)return;e.preventDefault();e.stopPropagation();
 if(t.dataset.tvx!=null)return tvClose();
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
