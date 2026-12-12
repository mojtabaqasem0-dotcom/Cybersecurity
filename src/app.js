{
// ================= البيانات =================
let tix=0;
const L_TOOLS={id:'tools',title:'مكتبة الأدوات',tag:'مرجع عملي',free:1,
subtitle:'مكتبة شاملة لأهم أدوات الأمن السيبراني واختبار الاختراق مع شرح الأوامر الأساسية.',
advice:'لا تحفظ الأوامر، بل افهم متى تستخدم كل أداة. جرّب كل أمر في مختبرك فقط وضد أجهزة تملكها.',
lessons:TOOL_CATS.map(c=>{const tl=TOOLS.slice(tix,tix+c.n);tix+=c.n;return {id:'tool-'+c.id,title:c.title,site:c.site,summary:c.summary,tools:tl,quiz:c.quiz,res:[]}}),
exam:TOOLS_EXAM};
L_PRACTICE.free=1;
const LEVELS=[L_BEGINNER,L_INTER,L_BLUE,L_ADV,L_TOOLS,L_PRACTICE];window.LEVELS=LEVELS;
const CORE=[L_BEGINNER,L_INTER,L_BLUE,L_ADV];
const LESSONS={};LEVELS.forEach(l=>l.lessons.forEach(s=>{s.level=l;LESSONS[s.id]=s}));
// أسئلة مصطلحات مولدة تلقائياً لكل حلقة (معنى المصطلح ↔ المصطلح)
{const allC=[];LEVELS.forEach(l=>l.lessons.forEach(s=>(s.concepts||[]).forEach(c=>allC.push(c))));
 const pick=(arr,n,ex,seed)=>{const o=[];let k=seed;for(let t=0;o.length<n&&t<arr.length*3;t++){k=(k*9301+49297)%233280;const c=arr[k%arr.length];if(c[0]!==ex[0]&&c[1]!==ex[1]&&!o.includes(c))o.push(c)}return o};
 LEVELS.forEach(l=>l.lessons.forEach(s=>{const cs=s.concepts||[];s.gq=[];cs.forEach((c,i)=>{const same=cs.length>=4?cs:allC;const d=pick(same,3,c,i*7+s.id.length);if(d.length<3)return;const pos=(i*5)%4;
  const o1=d.map(x=>x[1]);o1.splice(pos,0,c[1]);s.gq.push([`ما معنى «${c[0]}»؟`,o1,pos,`${c[0]}: ${c[1]}`]);
  const o2=d.map(x=>x[0]);const p2=(i*3+1)%4;o2.splice(p2,0,c[0]);s.gq.push([`أي مصطلح يعني: «${c[1]}»؟`,o2,p2,`${c[0]}: ${c[1]}`])})}))}
for(const id in EXTRA){const s=LESSONS[id];if(s){s.bank=EXTRA[id].bank||[];if(EXTRA[id].ex)s.ex=EXTRA[id].ex}}
const MODMAP={};if(typeof MODS!=='undefined')for(const id in MODS){const s=LESSONS[id];if(s){s.mods=MODS[id];s.mods.forEach((m,i)=>{m.key=id+'~'+m.id;m.n=i;m.lesson=s;m.bank=m.bank||[];MODMAP[m.key]=m})}}
const QN=10,EN=20,MQN=12;const modQs=m=>qModPool(m);const pool=s=>[...[...s.quiz.map((q,i)=>({q,key:'q:'+s.id+':'+i})),...(s.gq||[]).map((q,i)=>({q,key:'g:'+s.id+':'+i})),...(s.bank||[]).map((q,i)=>({q,key:'b:'+s.id+':'+i})),...pqMod('read~'+s.id)].filter(x=>qOkLesson(s.id,x.q)),...(s.mods||[]).flatMap(modQs)];
const PASS=70;
const XP={right:10,quizPass:20,perfect:15,exam:50,res:5,combo:5,lab:30,phish:5,read:15};

// ================= التخزين =================
const KEY='qursan_progress_v1';let P;
const NB=window.Dir3Native||null;
function load(){let raw=null;try{raw=NB&&NB.get()}catch(e){}if(!raw)raw=localStorage.getItem(KEY);try{P=JSON.parse(raw)||{}}catch(e){P={}}
 for(const k of ['res','quiz','exam','wrong','days','skip','badges','xpRes','xpQ','bonus','srs','labs','read','ctf','mod','mread'])P[k]=P[k]||{};for(const u in P.res)P.xpRes[u]=1;P.hist=P.hist||[];P.xp=P.xp||0;if(P.goal==null)P.goal=30;if(P.sound==null)P.sound=1}
function save(){const j=JSON.stringify(P);try{localStorage.setItem(KEY,j)}catch(e){}try{NB&&NB.set(j)}catch(e){}}
load();

// ================= التاريخ والسلسلة =================
const dkey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function addXP(n){P.xp=Math.max(0,P.xp+n);const k=dkey();P.days[k]=Math.max(0,(P.days[k]||0)+n);save();checkBadges();paintTop()}
function streak(){let s=0;const d=new Date();if(!P.days[dkey(d)])d.setDate(d.getDate()-1);while(P.days[dkey(d)]){s++;d.setDate(d.getDate()-1)}return s}
const todayXP=()=>P.days[dkey()]||0;
const rank=x=>x>=3000?['أسطورة السايبر',6]:x>=1500?['خبير',5]:x>=800?['محترف',4]:x>=400?['مخترق أخلاقي',3]:x>=150?['متدرب',2]:['مبتدئ فضولي',1];

// ================= الأصوات =================
let AC;function beep(type){if(!P.sound)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const seq={ok:[[660,0],[880,.09]],bad:[[220,0],[180,.12]],win:[[523,0],[659,.1],[784,.2],[1047,.3]],tap:[[500,0]]}[type];
 seq.forEach(([f,t])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type==='bad'?'sawtooth':'triangle';o.frequency.value=f;g.gain.setValueAtTime(.0001,AC.currentTime+t);g.gain.exponentialRampToValueAtTime(.09,AC.currentTime+t+.02);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+t+.18);o.connect(g).connect(AC.destination);o.start(AC.currentTime+t);o.stop(AC.currentTime+t+.2)})}catch(e){}}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}

// ================= الاحتفال =================
function confetti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const c=document.createElement('canvas');c.className='confetti';document.body.appendChild(c);const x=c.getContext('2d');const W=c.width=innerWidth,H=c.height=innerHeight;const cols=['#ff6b3d','#17b890','#ffc53d','#4c8dff','#e94f9b'];
 const ps=Array.from({length:120},()=>({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*12,vy:-Math.random()*13-4,r:Math.random()*6+4,c:cols[Math.random()*5|0],a:Math.random()*6}));let f=0;
 (function tick(){x.clearRect(0,0,W,H);ps.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.a+=.2;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()});if(++f<130)requestAnimationFrame(tick);else c.remove()})()}

// ================= الشخصية المرافقة "درع" =================
function mascot(mood='happy',size=120){const eyes=mood==='sad'?'<path d="M38 50q6-5 12 0M70 50q6-5 12 0" stroke="#0d2b2b" stroke-width="4" fill="none" stroke-linecap="round"/>':mood==='think'?'<circle cx="44" cy="50" r="6" fill="#0d2b2b"/><circle cx="76" cy="47" r="6" fill="#0d2b2b"/><circle cx="46" cy="48" r="2" fill="#fff"/><circle cx="78" cy="45" r="2" fill="#fff"/>':'<circle cx="44" cy="50" r="7" fill="#0d2b2b"/><circle cx="76" cy="50" r="7" fill="#0d2b2b"/><circle cx="46.5" cy="47.5" r="2.5" fill="#fff"/><circle cx="78.5" cy="47.5" r="2.5" fill="#fff"/>';
 const mouth=mood==='sad'?'<path d="M50 76q10-8 20 0" stroke="#0d2b2b" stroke-width="4" fill="none" stroke-linecap="round"/>':mood==='think'?'<path d="M52 74h16" stroke="#0d2b2b" stroke-width="4" stroke-linecap="round"/>':'<path d="M46 70q14 14 28 0" stroke="#0d2b2b" stroke-width="4" fill="#ff8a65" stroke-linecap="round"/>';
 return `<svg class="mascot ${mood}" viewBox="0 0 120 130" width="${size}" height="${size*130/120}" aria-hidden="true"><ellipse cx="60" cy="124" rx="34" ry="5" fill="#000" opacity=".12"/><path d="M60 6 104 22v38c0 30-20 52-44 62C36 112 16 90 16 60V22Z" fill="#17b890"/><path d="M60 6 104 22v38c0 30-20 52-44 62Z" fill="#0f9a77"/><path d="M60 16 94 28v32c0 23-15 41-34 50-19-9-34-27-34-50V28Z" fill="#e9fff7"/>${eyes}${mood==='happy'?'<circle cx="34" cy="64" r="5" fill="#ff8a65" opacity=".5"/><circle cx="86" cy="64" r="5" fill="#ff8a65" opacity=".5"/>':''}${mouth}<rect x="52" y="0" width="16" height="12" rx="4" fill="#ffc53d"/></svg>`}
const ICON={
fire:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9Z" fill="#ff6b3d"/><path d="M12 12c2 2 3 3 3 5a3 3 0 0 1-6 0c0-2 2-3 3-5Z" fill="#ffc53d"/></svg>',
bolt:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7Z" fill="#ffc53d" stroke="#e0a000" stroke-width="1"/></svg>',
heart:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11Z" fill="#ff4d6d"/></svg>',
heartE:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11Z" fill="var(--track)"/></svg>',
lock:'<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="2.4" fill="none"/></svg>',
star:'<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="m12 2 3 6.5 7 .8-5.2 4.8 1.5 7-6.3-3.6L5.7 21l1.5-7L2 9.3l7-.8Z" fill="currentColor"/></svg>',
trophy:'<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0Z" fill="currentColor"/><path d="M7 5H3c0 4 2 5 4 5M17 5h4c0 4-2 5-4 5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M10 13h4v4h3v3H7v-3h3Z" fill="currentColor"/></svg>',
book:'<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4ZM20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5Z" fill="currentColor"/></svg>',
check:'<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path d="m5 12 5 5 9-10" stroke="currentColor" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'};

// ================= الشارات =================
const BADGES=[
['first','الخطوة الأولى','أنهِ أول حلقة',()=>Object.values(P.quiz).some(v=>v>=PASS)],
['placed','عرفت مستواي','أكمل اختبار تحديد المستوى',()=>!!P.placed],
['perfect','علامة كاملة','احصل على 100% في أي اختبار',()=>Object.values(P.quiz).concat(Object.values(P.exam)).some(v=>v===100)],
['streak3','ثلاثة أيام نار','سلسلة 3 أيام متتالية',()=>streak()>=3],
['streak7','أسبوع كامل','سلسلة 7 أيام متتالية',()=>streak()>=7],
['watch10','مشاهد نهم','أنهِ 10 مصادر',()=>Object.keys(P.res).length>=10],
['xp500','500 نقطة','اجمع 500 نقطة خبرة',()=>P.xp>=500],
['beginner','أساس متين','انجح في الاختبار الشامل للمبتدئ',()=>(P.exam.beginner||0)>=PASS],
['inter','مخترق أخلاقي','انجح في الاختبار الشامل للمتوسط',()=>(P.exam.intermediate||0)>=PASS],
['blue','المدافع','انجح في اختبار Blue Team',()=>(P.exam.blue||0)>=PASS],
['tools','صندوق العدة','انجح في اختبار مكتبة الأدوات',()=>(P.exam.tools||0)>=PASS],
['read4','قارئ نهم','اقرأ 4 دروس كاملة',()=>Object.keys(P.read).length>=4],
['ctf5','صائد الأعلام','حل 5 تحديات CTF',()=>Object.keys(P.ctf).length>=5],
['ctfall','بطل CTF','حل كل تحديات CTF',()=>CTF.every(c=>P.ctf[c.id])],
['adv','المحترف','انجح في اختبار المستوى المتقدم',()=>(P.exam.advanced||0)>=PASS],
['lab3','يد الهاكر','أنهِ 3 مختبرات طرفية',()=>Object.keys(P.labs).length>=3],
['labs','سيد الطرفية','أنهِ كل المختبرات',()=>LABS.every(x=>P.labs[x.id])],
['phish','عين الصقر','اكشف 40 رسالة مختلفة بشكل صحيح',()=>PHISH.filter((_,i)=>P.xpQ['ph:'+i]).length>=40],
['all','أسطورة الأكاديمية','انجح في كل الاختبارات الشاملة',()=>LEVELS.every(l=>(P.exam[l.id]||0)>=PASS)]];
let newBadges=[];
function checkBadges(){BADGES.forEach(b=>{if(!P.badges[b[0]]&&b[3]()){P.badges[b[0]]=dkey();newBadges.push(b)}});save()}

// ================= التقدم والقفل =================
const lessonDone=s=>(P.quiz[s.id]||0)>=PASS;
const resDone=s=>s.res.filter(r=>P.res[r.u]).length;
function levelOpen(l){if(l.free)return levelOpen(L_INTER);const i=CORE.indexOf(l);if(i<=0)return true;return !!P.skip[l.id]||(P.exam[CORE[i-1].id]||0)>=PASS||!!P.skip[CORE[i-1].id+'+']}
const modDone=m=>(P.mod[m.key]||0)>=PASS;
function modOpen(m){const s=m.lesson;if(!lessonOpen(s))return false;return m.n===0||modDone(s.mods[m.n-1])}
const modsDone=s=>!s.mods||s.mods.every(modDone);
const quizOpen=s=>lessonOpen(s)&&(lessonDone(s)||modsDone(s));
function lessonOpen(s){const l=s.level;if(!levelOpen(l))return false;if(P.skip[l.id]||(P.exam[l.id]||0)>=PASS)return true;const i=l.lessons.indexOf(s);return i===0||lessonDone(l.lessons[i-1])}
function examOpen(l){return levelOpen(l)}
function levelStats(l){const done=l.lessons.filter(lessonDone).length;const ex=(P.exam[l.id]||0)>=PASS;const total=l.lessons.length+1;return {done,ex,total,pct:Math.round((done+(ex?1:0))/total*100)}}
function overall(){let a=0,b=0;LEVELS.forEach(l=>{const s=levelStats(l);a+=s.done+(s.ex?1:0);b+=s.total});return Math.round(a/b*100)}
function nextStep(){for(const l of CORE){if(!levelOpen(l))continue;for(const s of l.lessons)if(!lessonDone(s)&&lessonOpen(s))return ['#lesson-'+s.id,s.title];if((P.exam[l.id]||0)<PASS)return ['#exam-'+l.id,'الاختبار الشامل: '+l.title]}return ['#level-practice','التطبيق العملي']}

// ================= أدوات =================
const $=s=>document.querySelector(s);const app=$('#app');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bar=(p,cls='')=>`<div class="bar ${cls}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2300)}
const back=(href,t='رجوع')=>`<a class="back" href="${href}">${ti('arrowR',16)} ${t}</a>`;
function paintTop(){const s=streak();$('#tStreak').innerHTML=ICON.fire+'<b>'+s+'</b>';$('#tXP').innerHTML=ICON.bolt+'<b>'+P.xp+'</b>';$('#tStreak').classList.toggle('cold',!P.days[dkey()]);const g=Math.min(100,Math.round(todayXP()/P.goal*100));$('#tGoal').style.setProperty('--g',g+'%');$('#tGoal').title='هدف اليوم '+todayXP()+'/'+P.goal}

// ================= الترحيب وتحديد المستوى =================
function welcome(step){if(step==='goal')return `<section class="onb">${mascot('happy',110)}<h1>كم دقيقة تتعلم يومياً؟</h1><p class="lead">اختر هدفاً يومياً بالنقاط. يمكنك تغييره لاحقاً.</p><div class="goals">${[[20,'خفيف','10 دقائق تقريباً'],[30,'متوسط','15 دقيقة'],[50,'جاد','25 دقيقة'],[80,'مكثف','40 دقيقة']].map(g=>`<button class="goal ${P.goal===g[0]?'on':''}" data-goal="${g[0]}"><b>${g[1]}</b><span>${g[2]}</span><em>${g[0]} نقطة</em></button>`).join('')}</div><button class="btn pri big" data-onb="level">التالي</button></section>`;
 if(step==='level')return `<section class="onb">${mascot('think',110)}<h1>هل لديك خبرة في الأمن السيبراني؟</h1><div class="goals two"><button class="goal" data-onb="new"><b>أنا جديد تماماً</b><span>ابدأ من المستوى المبتدئ خطوة بخطوة</span></button><button class="goal" data-onb="test"><b>أعرف بعض الأشياء</b><span>اختبار قصير (12 سؤالاً) يحدد من أين تبدأ</span></button></div></section>`;
 return `<section class="onb">${mascot('happy',150)}<h1>أهلاً بك! أنا «درع»</h1><p class="lead">سأرافقك في رحلتك من الصفر إلى الاحتراف في الأمن السيبراني، مع كل دورات أكاديمية القراصنة العرب واختبارات ممتعة بعد كل حلقة.</p><button class="btn pri big" data-onb="goal">لنبدأ</button></section>`}
function placementQs(){const pick=(arr,n,tag)=>shuffle(arr.map((q,i)=>({q,key:'p',tag}))).slice(0,n);return [...pick(L_BEGINNER.exam,6,'b'),...pick(L_INTER.exam,6,'i')]}
function placementResult(){const b=Q.qs.filter((x,i)=>x.tag==='b'&&Q.marks[i]).length,i2=Q.qs.filter((x,i)=>x.tag==='i'&&Q.marks[i]).length;
 let lv,msg;if(b>=5&&i2>=4){lv='blue';msg='مستواك متقدم! فتحت لك كل المستويات. أنصحك بمراجعة سريعة ثم الانطلاق إلى Blue Team.';P.skip.beginner=1;P.skip.intermediate=1;P.skip['intermediate+']=1}
 else if(b>=4){lv='intermediate';msg='أساسك جيد! فتحت لك المستوى المتوسط، وحلقات المبتدئ مفتوحة أيضاً للمراجعة.';P.skip.beginner=1;P.skip['beginner+']=1}
 else{lv='beginner';msg='ممتاز أنك بدأت! سنبني الأساس معاً من المستوى المبتدئ خطوة بخطوة.'}
 P.placed=lv;P.onboard=1;save();checkBadges();if(!P.bonus.place){P.bonus.place=1;addXP(20)}beep('win');confetti();
 return `<section class="onb">${mascot('happy',130)}<h1>النتيجة: ${LEVELS.find(l=>l.id===lv).title}</h1><p class="lead">أجبت ${b}/6 في أسئلة المبتدئ و${i2}/6 في أسئلة المتوسط.<br>${msg}</p><a class="btn pri big" href="#level-${lv}">ابدأ الآن</a></section>`}

// ================= الرئيسية: خريطة المسار =================
function home(){const [nh,nt]=nextStep();const s=streak();const o=overall();
 return `<section class="band homehead"><div class="hh">${mascot(todayXP()>=P.goal?'happy':'think',92)}<div class="bubble"><b>${todayXP()>=P.goal?'حققت هدف اليوم! استمر':s?'سلسلتك '+s+' يوم، لا تكسرها!':'مرحباً! لنبدأ درس اليوم'}</b><span>الخطوة التالية: ${nt}</span><a class="btn pri" href="${nh}">ابدأ</a></div></div>
 <div class="hstats"><div>${bar(Math.min(100,Math.round(todayXP()/P.goal*100)),'gold')}<small>هدف اليوم ${todayXP()}/${P.goal} نقطة</small></div><div>${bar(o)}<small>التقدم الكلي ${o}%</small></div></div></section>
 <section class="band map">${LEVELS.map(l=>unitMap(l)).join('')}</section>${footer()}`}
function unitMap(l){const st=levelStats(l);const open=levelOpen(l);
 const nodes=l.lessons.map((s,i)=>{const d=lessonDone(s),op=lessonOpen(s);const cur=op&&!d&&(i===0||lessonDone(l.lessons[i-1]));
  return `<li style="--x:${[0,1,0,-1][i%4]}"><a class="node ${d?'done':op?'open':'locked'} ${cur?'cur':''}" href="#lesson-${s.id}" data-lock="${op?'':'1'}" aria-label="${s.title}">${d?ti('check',34,3.2):op?ti(TOPIC[s.id],34,2.2):ti('padlock',28,2)}${cur?'<span class="go">ابدأ</span>':''}</a><span class="nl">${s.title}</span></li>`}).join('');
 const ex=`<li style="--x:0"><a class="node exam ${st.ex?'done':examOpen(l)?'open':'locked'}" href="#exam-${l.id}" data-lock="${examOpen(l)?'':'1'}" aria-label="الاختبار الشامل">${ti('trophy',36,2.2)}</a><span class="nl">الاختبار الشامل ${P.exam[l.id]!=null?'· '+P.exam[l.id]+'%':''}</span></li>`;
 return `<div class="unit u-${l.id} ${open?'':'ulock'}"><a class="uhead" href="#level-${l.id}"><span class="uic">${ti(UNITICON[l.id],30,2.2)}</span><div class="ut"><small>${l.tag} · ${l.lessons.length} حلقات</small><h2>${l.title}</h2><div class="ubar"><i style="width:${st.pct}%"></i></div></div><div class="upct"><b>${st.pct}%</b>${open?'':ti('padlock',18,2)}</div><span class="udeco">${ti(UNITICON[l.id],120,1.4)}</span></a><ol class="nodes">${nodes}${ex}</ol></div>`}
function footer(){return `<footer class="band foot"><div><h3>تنبيه قانوني</h3><p>كل المحتوى والتقنيات والأدوات هنا لأغراض <b>تعليمية وبحثية فقط</b>. لا تستخدمها ضد أنظمة لا تملكها أو ليس لديك <b>إذن كتابي صريح</b> باختبارها. الوصول غير المصرح به جريمة يعاقب عليها القانون.</p></div><div><h3>المصدر والحقوق</h3><p>المحتوى والروابط من <a href="https://qursanacademy.github.io/academy/" target="_blank" rel="noopener">أكاديمية القراصنة العرب</a> لصاحبها Azzam Sec، وجميع الدورات ملك أصحابها. الملخصات والاختبارات والتمارين إضافة تعليمية.</p></div></footer>`}

// ================= صفحة المستوى =================
function level(id){const l=LEVELS.find(x=>x.id===id);if(!l)return home();const s=levelStats(l);
 return `<section class="band">${back('#home','الخريطة')}<div class="lvhead u-${l.id}"><span class="udeco">${ti(UNITICON[l.id],150,1.3)}</span><span class="uic big">${ti(UNITICON[l.id],38,2.2)}</span><small>${l.tag}</small><h1>${l.title}</h1><p>${l.subtitle}</p>${bar(s.pct)}<small>${s.done} من ${l.lessons.length} حلقات منجزة · ${s.pct}%</small></div>
 <div class="tipbox">${mascot('think',64)}<p><b>نصيحة درع:</b> ${l.advice}</p></div>
 <ol class="lessons">${l.lessons.map((x,i)=>{const d=lessonDone(x),op=lessonOpen(x);const q=P.quiz[x.id];return `<li><a href="#lesson-${x.id}" data-lock="${op?'':'1'}" class="lcard ${d?'done':op?'':'locked'}"><span class="num">${d?ti('check',24,3):op?ti(TOPIC[x.id],24,2.2):ti('padlock',20,2)}</span><div><h3>${x.title}</h3><p>${x.site}</p><div class="meta">${x.res.length?`<span>المصادر ${resDone(x)}/${x.res.length}</span>`:''}${x.tools?`<span>${x.tools.length} أدوات</span>`:''}<span>الاختبار ${q!=null?q+'%':'—'}</span></div></div></a></li>`}).join('')}</ol>
 <div class="examcard ${s.ex?'done':''}">${ti('trophy',30,2)}<div><h2>الاختبار الشامل</h2><p>${l.exam.length} سؤالاً من كل الحلقات، و5 قلوب. النجاح من ${PASS}% ويفتح المستوى التالي. ${P.exam[l.id]!=null?`أفضل نتيجة: <b>${P.exam[l.id]}%</b>`:''}</p></div><a class="btn pri" href="#exam-${l.id}" data-lock="${examOpen(l)?'':'1'}">${P.exam[l.id]!=null?'أعد الاختبار':'ابدأ'}</a></div></section>`}

// ================= صفحة الحلقة =================
const sec=(id,icon,title,count,body,open)=>`<details class="sec" id="${id}" ${open?'open':''}><summary><span class="si">${ti(icon,22,2.2)}</span><b>${title}</b>${count?`<em>${count}</em>`:''}<span class="chev"></span></summary><div class="sb">${body}</div></details>`;
function lesson(id){const s=LESSONS[id];if(!s)return home();if(!lessonOpen(s)){toast('أكمل الحلقة السابقة أولاً');return level(s.level.id)}P.last=id;save();const l=s.level;const idx=l.lessons.indexOf(s);const nx=l.lessons[idx+1];const rd=resDone(s);const q=P.quiz[id];
 let h=`<section class="band lesson u-${l.id}">${back('#level-'+l.id,l.title)}
 <div class="lhero"><span class="udeco">${ti(TOPIC[id],170,1.2)}</span><span class="uic big">${ti(TOPIC[id],40,2.2)}</span><small>الحلقة ${idx+1} من ${l.lessons.length} · ${l.title}</small><h1>${s.title}</h1><p>${s.site}</p>
 <div class="lstats">${s.res.length?`<span>${ti('play',18,2)} ${rd}/${s.res.length} مصادر</span>`:''}${s.tools?`<span>${ti('toolbox',18,2)} ${s.tools.length} أدوات</span>`:''}<span>${ti('trophy',18,2)} ${q!=null?'أفضل نتيجة '+q+'%':'لم تختبر بعد'}</span></div>
</div>
 ${s.note?`<p class="note">${ti('info',20,2)} ${s.note}</p>`:''}
`;
 if(READ[id])h+=`<a class="readcard ${P.read[id]?'done':''}" href="#read-${id}">${ti('book',34,2)}<div><h2>${s.mods?'نظرة عامة سريعة':P.read[id]?'راجع الدرس':'ابدأ الدرس'}</h2><p>${READ[id].length} صفحات ${s.mods?'تعطيك الصورة الكبيرة قبل الوحدات المفصلة.':'قصيرة تشرح الحلقة من الصفر بالأمثلة والرسوم.'}${P.read[id]?' قرأته ✓':` +${XP.read} نقطة.`}</p></div><span class="btn pri">${P.read[id]?'افتح':'ابدأ'}</span></a>`;
 if(s.mods)h+=modsBlock(s);
 if(s.res.length)h+=sec('res','play','المصادر والفيديوهات',`${rd}/${s.res.length}`,`<p class="hint">علّم كل مصدر بعد إنهائه لتحصل على +${XP.res} نقاط.</p><ul class="res">${s.res.map(r=>{const yt=/youtube/.test(r.u);return `<li class="${P.res[r.u]?'done':''}"><span class="rk ${yt?'yt':''}">${ti(yt?'play':'globe',22,2)}</span><div><h3>${r.t}</h3><p>${r.d}</p><div class="row">${(()=>{const m=yt&&/[?&]list=([\w-]+)/.exec(r.u);if(m){const c=plCount(r.u);return `<a class="btn sm yt" href="#pl-${m[1]}" data-plt="${esc(r.t)}">${ti('playf',16)} ${c?'كل الحلقات ('+c+')':'كل الحلقات'}</a>`}return `<a class="btn sm ${yt?'yt':''}" href="${r.u}" target="_blank" rel="noopener">${yt?'مشاهدة على يوتيوب':'فتح المصدر'}</a>`})()}<label class="chk"><input type="checkbox" data-res="${esc(r.u)}" ${P.res[r.u]?'checked':''}><span>أنهيته</span></label><span class="tag">${r.k}</span></div></div></li>`}).join('')}</ul>`,true);
 if(s.tools)h+=sec('tools','toolbox','الأدوات وأوامرها',s.tools.length,`<div class="grid">${s.tools.map(t=>`<div class="mini tool"><h3 dir="ltr">${esc(t.name)}</h3><p>${esc(t.desc)}</p><ul class="cmds">${t.cmds.map(c=>/[؀-ۿ]/.test(c)?`<li class="feat">${esc(c)}</li>`:`<li><code dir="ltr">${esc(c)}</code><button class="cp" data-cp="${esc(c)}">نسخ</button></li>`).join('')}</ul><a href="${esc(t.url)}" target="_blank" rel="noopener">الموقع الرسمي ↗</a></div>`).join('')}</div>`,true);
 if(s.concepts)h+=sec('con','bulb','المفاهيم الأساسية',s.concepts.length,`<dl class="concepts">${s.concepts.map(c=>`<div><dt>${c[0]}</dt><dd>${c[1]}</dd></div>`).join('')}</dl>`,false);
 if(s.ex)h+=sec('ex','target','أمثلة من الواقع',s.ex.length,`<div class="exs">${s.ex.map(x=>`<div class="exm"><h3>${x.t}</h3><p>${x.d}</p>${x.c?`<pre dir="ltr"><code>${esc(x.c)}</code></pre>`:''}${x.l?`<p class="lesson-l"><b>الدرس:</b> ${x.l}</p>`:''}</div>`).join('')}</div>`,false);
 if(s.extra)h+=sec('extra','book','شرح إضافي','',`<div class="prose">${s.extra}</div>`,false);
 if(s.distros)h+=sec('distros','layers','أشهر توزيعات لينكس',s.distros.length,`<div class="grid">${s.distros.map(d=>`<div class="mini"><span class="tag">${d[1]}</span><h3>${d[0]}</h3><p>${d[2]}</p><a href="${d[3]}" target="_blank" rel="noopener">الموقع الرسمي ↗</a></div>`).join('')}</div>`,false);
 if(s.cheat)h+=sec('cheat','terminal','أوامر يجب أن تعرفها',s.cheat.length,`<table class="cheat"><tbody>${s.cheat.map(c=>`<tr><td><code dir="ltr">${esc(c[0])}</code></td><td>${c[1]}</td></tr>`).join('')}</tbody></table>`,false);
 if(s.code)h+=sec('code','code','مثال عملي','',`<pre dir="ltr"><code>${esc(s.code)}</code></pre>`,false);
 if(s.tips)h+=sec('tips','list','نصائح عملية',s.tips.length,`<ul class="tips">${s.tips.map(t=>`<li>${t}</li>`).join('')}</ul>`,false);
 if(s.labs)h+=s.labs.map(x=>`<a class="examcard labcard ${P.labs[x.id]?'done':''}" href="#lab-${x.id}">${ti('terminal',30,2)}<div><h2>مختبر: ${x.title}</h2><p>${x.steps.length} مهام تكتب فيها الأوامر بنفسك في طرفية محاكاة.${P.labs[x.id]?' أنهيته ✓':` +${XP.lab} نقطة.`}</p></div><span class="btn pri">${P.labs[x.id]?'أعد':'ابدأ'}</span></a>`).join('');
 h+=`<div class="card sumc" id="sum"><h2>${ti('bulb',22,2.2)} الخلاصة ببساطة</h2><p>${s.summary}</p><p class="hint">راجع الخلاصة ثم اختبر نفسك في الأسفل.</p></div>
 <div id="quiz" class="examcard ${lessonDone(s)?'done':''}">${ti('trophy',30,2)}<div><h2>اختبر نفسك</h2><p>${Math.min(QN,pool(s).length)} أسئلة تُختار عشوائياً من بنك فيه ${pool(s).length} سؤالاً، فكل محاولة مختلفة. 3 قلوب، و+${XP.right} نقاط لكل إجابة صحيحة جديدة.</p></div><a class="btn pri" href="#quiz-${id}" data-lock="${quizOpen(s)?'':'1'}">${q!=null?'أعد':'ابدأ'}</a></div>${s.mods&&!quizOpen(s)?`<p class="hint center">${ti('padlock',16,2)} يفتح الاختبار بعد نجاحك في كل وحدات الحلقة (${s.mods.filter(modDone).length}/${s.mods.length}).</p>`:''}
 <div class="pager">${nx?`<a class="btn" href="#lesson-${nx.id}" data-lock="${lessonOpen(nx)?'':'1'}">التالي: ${nx.title} ${ti('arrowL',18)}</a>`:`<a class="btn" href="#exam-${l.id}">الاختبار الشامل ${ti('arrowL',18)}</a>`}</div></section>`;
 return h}

function modsBlock(s){const n=s.mods.filter(modDone).length;
 return `<div class="mods" id="mods"><div class="mhead"><h2>${ti('list',22,2.2)} مسار الحلقة بالتفصيل</h2><span class="mpct">${n}/${s.mods.length}</span></div>
 <p class="hint">كل وحدة تقابل جزءاً من فيديوهات الحلقة وتزيد عليها: اقرأ صفحاتها (بالصور والرسوم) ثم انجح في اختبارها لتفتح الوحدة التالية. اضغط على أي مصطلح إنجليزي لتسمع نطقه.</p>
 <ol class="modl">${s.mods.map(m=>{const op=modOpen(m),d=modDone(m),r=P.mread[m.key],sc=P.mod[m.key];
 return `<li class="mod ${d?'done':op?'':'locked'}"><span class="mn">${d?ti('check',20,3):op?m.n+1:ti('padlock',16,2)}</span><div class="mb"><h3>${m.t}</h3><p>${m.sub||''}</p>${m.vids&&m.vids.length?`<div class="mv">${ti('play',14,2)} يقابلها في الفيديو: ${m.vids.map(v=>`<a href="${v[1]}" target="_blank" rel="noopener">${v[0]}</a>`).join('، ')}</div>`:''}
 <div class="row">${op?tvModBtn(m.key,m.pages):''}<a class="btn sm ${r?'':'pri'}" href="#mr-${m.key}" data-lock="${op?'':'1'}">${ti('book',16,2)} ${r?'راجع':'اقرأ'} · ${m.pages.length} صفحات</a><a class="btn sm ${r&&!d?'pri':''}" href="#mq-${m.key}" data-lock="${op?'':'1'}">${ti('trophy',16,2)} اختبار الوحدة${sc!=null?' · '+sc+'%':''}</a></div></div></li>`}).join('')}</ol></div>`}

// ================= محرك الاختبارات =================
let Q=null;window.__q=f=>f(Q);
function startQuiz(kind,id){let qs,title,backH,hearts=3;
 if(kind==='quiz'){const s=LESSONS[id];if(!s)return home();if(!lessonOpen(s)){toast('هذه الحلقة مقفلة');return home()}if(!quizOpen(s)){toast('انجح في كل وحدات الحلقة أولاً');return lesson(id)}qs=shuffle(pool(s)).slice(0,QN);title=s.title;backH='#lesson-'+id}
 else if(kind==='mq'){const m=MODMAP[id];if(!m)return home();if(!modOpen(m)){toast('أكمل الوحدة السابقة أولاً');return lesson(m.lesson.id)}qs=shuffle(modQs(m)).slice(0,MQN);title=m.t;backH='#lesson-'+m.lesson.id}
 else if(kind==='exam'){const l=LEVELS.find(x=>x.id===id);if(!l)return home();if(!examOpen(l)){toast('هذا المستوى مقفل');return home()}const ex=shuffle(l.exam.map((q,i)=>({q,key:'e:'+id+':'+i}))).slice(0,8);qs=[...ex,...shuffle(l.lessons.flatMap(pool)).slice(0,EN-ex.length)];title='الاختبار الشامل: '+l.title;backH='#level-'+id;hearts=5}
 else if(kind==='gq'){const cats=Object.keys(glCats());const c=cats[+id];if(!c)return glossPage();qs=shuffle(glQs(+id)).slice(0,10);title='اختبار القاموس: '+c;backH='#gloss'}
 else if(kind==='place'){qs=placementQs();title='اختبار تحديد المستوى';backH='#home';hearts=0}
 else if(kind==='srs'){const t=today();qs=Object.keys(P.srs).filter(k=>P.srs[k][1]<=t).sort((a,b)=>P.srs[a][1]-P.srs[b][1]).map(k=>({q:qByKey(k),key:k})).filter(x=>x.q).slice(0,12);title='المراجعة الذكية';backH='#review';hearts=0;if(!qs.length)return `<section class="onb">${mascot('happy',110)}<h1>لا توجد مراجعة مستحقة اليوم</h1><p class="lead">الأسئلة التي تجيب عليها تعود إليك هنا على فترات متباعدة (يوم، يومين، 4 أيام، أسبوع...) حتى تثبت في ذاكرتك.</p><a class="btn pri" href="#review">رجوع</a></section>`}
 else{qs=Object.keys(P.wrong).map(k=>({q:qByKey(k),key:k})).filter(x=>x.q).slice(0,15);title='مراجعة أخطائي';backH='#review';hearts=0;if(!qs.length)return `<section class="onb">${mascot('happy',110)}<h1>لا توجد أخطاء محفوظة</h1><p class="lead">كل سؤال تخطئ فيه سيظهر هنا لتراجعه.</p><a class="btn pri" href="#review">رجوع</a></section>`}
 if(kind!=='place'&&kind!=='srs')qs=shuffle(qs);qs=qs.map(norm);
 Q={kind,id,title,backH,qs,i:0,right:0,ans:null,hearts,max:hearts,combo:0,best:0,gain:0,marks:[]};return quizView()}
function norm(x){const q=x.q;if(Array.isArray(q))return {...x,t:'mc',text:q[0],opts:shuffle(q[1].map((t,i)=>({t,ok:i===q[2]}))),e:q[3]};
 if(q.t==='tf')return {...x,t:'tf',text:q.q,opts:[{t:'صح',ok:!!q.a},{t:'خطأ',ok:!q.a}],e:q.e};
 if(q.t==='in')return {...x,t:'in',text:q.q,a:q.a,ph:q.ph||'',e:q.e};
 if(q.t==='match'){const n=q.p.length;return {...x,t:'match',text:q.q,L:q.p.map(a=>a[0]),R:q.p.map(a=>a[1]),pool:shuffle(q.p.map((a,i)=>({s:a[1],i}))),fill:Array(n).fill(null),cur:0,e:q.e}}
 if(q.t==='ord')return {...x,t:'ord',text:q.q,items:q.o,pool:shuffle(q.o.map((s,i)=>({s,i}))),pick:[],e:q.e};
 return {...x,t:'mc',sc:q.sc,text:q.q,opts:shuffle(q.o.map((t,i)=>({t,ok:i===q.a}))),e:q.e}}
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const cleanIn=v=>v.trim().replace(/\s+/g,' ').replace(/^\$\s*/,'').toLowerCase();
const rightText=x=>x.t==='match'?x.L.map((l,i)=>l+' ← '+x.R[i]).join('، '):x.t==='in'?x.a[0]:x.t==='ord'?x.items.map((s,i)=>(i+1)+'. '+s).join('، '):x.opts.find(o=>o.ok).t;
const TYPEL={tf:'صح أم خطأ؟',in:'اكتب الإجابة',ord:'رتّب الخطوات',match:'صِل كل عنصر بما يناسبه'};
function qByKey(k){const [t,id,i,j]=k.split(':');if(t==='p')return pqByKey(id,i,j);if(t==='m')return MODMAP[id]?.bank[i];if(t==='n')return MODMAP[id]?.pages[i]?.q;if(t==='g')return LESSONS[id]?.gq?.[i];if(t==='q')return LESSONS[id]?.quiz[i];if(t==='b')return LESSONS[id]?.bank?.[i];if(t==='e')return LEVELS.find(x=>x.id===id)?.exam[i];if(t==='G')return glQ(id,i)}
function quizView(){const x=Q.qs[Q.i];const n=Q.qs.length;const a=Q.ans;const ok=a!=null&&a.ok;
 let body;if(x.t==='in')body=`<form class="qin" data-inform><input id="qin" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(x.ph||'اكتب هنا')}" ${a!=null?`disabled value="${esc(a.v)}" class="${ok?'ok':'bad'}"`:''}>${a==null?'<button class="btn pri" type="submit">تحقق</button>':''}</form>`;
 else if(x.t==='match')body=`<div class="mtch">${x.L.map((l,k)=>{const f=x.fill[k];const st=a!=null?(f!=null&&x.pool[f].s===x.R[k]?'ok':'bad'):(k===x.cur?'cur':'');return `<button class="mrow ${st}" data-mrow="${k}" ${a!=null?'disabled':''}><b>${l}</b><span>${f!=null?x.pool[f].s:'اختر من الأسفل'}</span></button>`}).join('')}</div>${a==null?`<div class="chips">${x.pool.map((p,j)=>x.fill.includes(j)?'':`<button class="chip" data-mpk="${j}">${p.s}</button>`).join('')}</div><div class="row center">${x.fill.some(v=>v!=null)?'<button class="btn" data-mclr>مسح</button>':''}${x.fill.every(v=>v!=null)?'<button class="btn pri" data-mok>تحقق</button>':''}</div>`:''}`;
 else if(x.t==='ord')body=`<ol class="ordpick">${x.pick.map(j=>`<li class="${a!=null?(x.items[x.pick.indexOf(j)]===x.pool[j].s?'ok':'bad'):''}">${x.pool[j].s}</li>`).join('')||'<li class="ph">اضغط على العناصر بالترتيب الصحيح</li>'}</ol>${a==null?`<div class="chips">${x.pool.map((p,j)=>x.pick.includes(j)?'':`<button class="chip" data-ord="${j}">${p.s}</button>`).join('')}</div><div class="row center">${x.pick.length?'<button class="btn" data-ordclr>مسح</button>':''}${x.pick.length===x.items.length?'<button class="btn pri" data-ordok>تحقق</button>':''}</div>`:''}`;
 else body=`<div class="opts ${x.t==='tf'?'tf':''}">${x.opts.map((o,i)=>`<button class="opt ${a!=null?(o.ok?'ok':(a.i===i?'bad':'dim')):''}" data-opt="${i}" ${a!=null?'disabled':''}>${x.t==='tf'?'':`<span class="k">${'أبجد'[i]}</span>`}${o.t}</button>`).join('')}</div>`;
 return `<section class="quiz"><div class="qbar"><a class="x" href="${Q.backH}" aria-label="خروج">${ti('close',20,2.4)}</a>${bar(Math.round((Q.i+(a!=null?1:0))/n*100),'q')}${Q.max?`<span class="hearts">${ICON.heart}<b>${Q.hearts}</b></span>`:`<span class="qn">${Q.i+1}/${n}</span>`}</div>
 <div class="qbody"><small class="qt">${esc(Q.title)}${Q.combo>=3?` · <span class="combo">${ICON.fire} سلسلة ${Q.combo}!</span>`:''}</small>${TYPEL[x.t]||x.sc?`<span class="qtype">${x.sc?'سيناريو':TYPEL[x.t]}</span>`:''}<h2>${x.text}</h2>${body}</div>
 ${a!=null?`<div class="sheet ${ok?'g':'r'}">${mascot(ok?'happy':'sad',58)}<div><b>${ok?['ممتاز!','رائع!','أحسنت!','صح عليك!'][Q.i%4]:'ليست هذه.'}</b><p>${ok?'':'الإجابة: <bdi>'+rightText(x)+'</bdi>. '}${x.e||''}</p></div><button class="btn ${ok?'pri':'red'}" data-next>${Q.i+1<n&&!(Q.max&&Q.hearts<=0)?'متابعة':'النتيجة'}</button></div>`:''}</section>`}
function grade(r){const x=Q.qs[Q.i];Q.ans=r;Q.marks[Q.i]=r.ok;const rec=Q.kind!=='place';
 if(r.ok){Q.right++;Q.combo++;Q.best=Math.max(Q.best,Q.combo);if(rec&&!P.xpQ[x.key]){P.xpQ[x.key]=1;let g=XP.right+(Q.combo>0&&Q.combo%3===0?XP.combo:0);Q.gain+=g;addXP(g)}if(rec)delete P.wrong[x.key];beep('ok')}
 else{Q.combo=0;if(Q.max)Q.hearts--;if(rec)P.wrong[x.key]=1;beep('bad');vib(80)}
 if(rec){const o=P.srs[x.key]||[0,0];const bx=r.ok?Math.min(o[0]+1,5):0;P.srs[x.key]=[bx,today()+(r.ok?[1,2,4,7,15,30][bx]:1)]}
 save();app.innerHTML=quizView()}
function finish(){const n=Q.qs.length;if(Q.kind==='place')return placementResult();
 const out=Q.max&&Q.hearts<=0;const p=Math.round(Q.right/n*100);const pass=!out&&p>=PASS;let bonus=0;
 if(Q.kind==='quiz'){const was=lessonDone(LESSONS[Q.id]);P.quiz[Q.id]=Math.max(P.quiz[Q.id]||0,out?0:p);if(pass&&!was)bonus+=XP.quizPass}
 if(Q.kind==='mq'){const was=(P.mod[Q.id]||0)>=PASS;P.mod[Q.id]=Math.max(P.mod[Q.id]||0,out?0:p);if(pass&&!was)bonus+=XP.quizPass}
 if(Q.kind==='exam'){const was=(P.exam[Q.id]||0)>=PASS;P.exam[Q.id]=Math.max(P.exam[Q.id]||0,out?0:p);if(pass&&!was)bonus+=XP.exam}
 if(Q.kind==='srs'&&!P.bonus['srs:'+dkey()]){P.bonus['srs:'+dkey()]=1;bonus+=15}
 if(pass&&p===100&&!P.bonus['100:'+Q.kind+Q.id]){P.bonus['100:'+Q.kind+Q.id]=1;bonus+=XP.perfect}
 P.hist.unshift({t:Q.title,p:out?0:p,d:dkey()});P.hist=P.hist.slice(0,30);save();if(bonus)addXP(bonus);checkBadges();
 if(pass){beep('win');if(Q.kind==='exam'||p===100)confetti();vib(40)}else beep('bad');
 let next='';if(pass&&Q.kind==='mq'){const m=MODMAP[Q.id],s=m.lesson,nm=s.mods[m.n+1];next=nm?`<a class="btn pri big" href="#mr-${nm.key}">الوحدة التالية: ${nm.t}</a>`:`<a class="btn pri big" href="#quiz-${s.id}">اختبار الحلقة كاملة</a>`}
 else if(!pass&&Q.kind==='mq')next=`<a class="btn big" href="#mr-${Q.id}">راجع صفحات الوحدة</a>`;
 else if(pass&&Q.kind==='quiz'){const s=LESSONS[Q.id];const l=s.level;const nx=l.lessons[l.lessons.indexOf(s)+1];next=nx?`<a class="btn pri big" href="#lesson-${nx.id}">الحلقة التالية</a>`:`<a class="btn pri big" href="#exam-${l.id}">الاختبار الشامل</a>`}
 else if(pass&&Q.kind==='exam'){const i=LEVELS.findIndex(x=>x.id===Q.id);const nl=LEVELS[i+1];next=(CORE.some(l=>l.id===Q.id)?`<a class="btn big" href="#cert-${Q.id}">${ti('grad',20)} احصل على شهادتك</a>`:'')+(nl?`<a class="btn pri big" href="#level-${nl.id}">افتح: ${nl.title}</a>`:`<a class="btn pri big" href="#home">الخريطة</a>`)}
 else if(Q.kind==='wrong')next=`<a class="btn pri big" href="#review">رجوع للمراجعة</a>`;
 const nb=newBadges.splice(0);
 return `<section class="onb result">${mascot(pass||Q.kind==='wrong'?'happy':'sad',130)}<h1>${out?'نفدت القلوب!':pass?(p===100?'علامة كاملة!':'نجحت!'):Q.kind==='wrong'?'انتهت المراجعة':'قريب جداً!'}</h1>
 <div class="rstats"><div class="rs y"><small>نقاط</small><b dir="ltr">+${Q.gain+bonus}</b></div><div class="rs g"><small>الدقة</small><b>${p}%</b></div><div class="rs o"><small>أطول سلسلة</small><b>${Q.best}</b></div></div>
 <p class="lead">${Q.gain+bonus===0&&Q.kind!=='wrong'&&!out?'تحصل على النقاط أول مرة تجيب فيها على كل سؤال صح، والإعادة للتدريب فقط. ':''}${out?'لا بأس، الأخطاء جزء من التعلم. راجع الملخص والمفاهيم ثم حاول مجدداً.':pass?'أكملت هذا الجزء بنجاح وتقدمك محفوظ.':Q.kind==='wrong'?'الأسئلة التي أجبتها صح حُذفت من قائمة أخطائك.':`تحتاج ${PASS}% للنجاح. الأسئلة تتبدل في كل محاولة.`}</p>
 ${nb.length?`<div class="newb">${nb.map(b=>`<div class="badge on">${ICON.star}<b>${b[1]}</b><small>شارة جديدة!</small></div>`).join('')}</div>`:''}
 <div class="row center">${next}<a class="btn" href="#${Q.kind==='wrong'?'wrong':Q.kind+'-'+Q.id}" data-retry>أعد المحاولة</a></div></section>`}

// ================= المراجعة =================
let fc={lv:'all',i:0,flip:false,deck:[]};
function buildDeck(){if(fc.lv==='gl'){fc.deck=shuffle(glxAll().map(e=>({t:e.t,d:(e.ar?e.ar+': ':'')+e.d,s:e.cat})));fc.i=0;fc.flip=false;return}fc.deck=shuffle(LEVELS.filter(l=>fc.lv==='all'||l.id===fc.lv).flatMap(l=>l.lessons.flatMap(s=>(s.concepts||[]).map(c=>({t:c[0],d:c[1],s:s.title})))));if(fc.lv==='all'){const have=new Set(fc.deck.map(c=>String(c.t).toLowerCase()));glxAll().forEach(e=>{if(!have.has(String(e.t).toLowerCase()))fc.deck.push({t:e.t,d:(e.ar?e.ar+': ':'')+e.d,s:e.cat})});fc.deck=shuffle(fc.deck)}fc.i=0;fc.flip=false}
function review(){if(!fc.deck.length)buildDeck();const c=fc.deck[fc.i];const wn=Object.keys(P.wrong).length;const td=today();const due=Object.keys(P.srs).filter(k=>P.srs[k][1]<=td&&qByKey(k)).length;const learned=Object.values(P.srs).filter(v=>v[0]>=3).length;
 return `<section class="band"><h1>المراجعة</h1><div class="examcard srs">${ti('bulb',30,2)}<div><h2>المراجعة الذكية</h2><p>${due?`${due} سؤالاً حان وقت مراجعتها اليوم.`:'لا شيء مستحق الآن. ارجع غداً.'} كل سؤال تجيبه يعود إليك بعد يوم ثم يومين ثم 4 أيام ثم أسبوع... وإذا أخطأت يعود غداً. ثبّتَّ حتى الآن ${learned} سؤالاً في ذاكرتك.${P.bonus['srs:'+dkey()]?'':' +15 نقطة عند إكمال مراجعة اليوم.'}</p></div>${due?'<a class="btn pri" href="#srs">راجع الآن</a>':''}</div>
 <h2 class="subh">بطاقات المصطلحات</h2><p class="lead">اقرأ المصطلح، حاول أن تشرحه بصوتك، ثم اقلب البطاقة.</p>
 <div class="seg scroll"><button data-lv="all" class="${fc.lv==='all'?'on':''}">الكل</button>${LEVELS.filter(l=>l.lessons.some(s=>s.concepts)).map(l=>`<button data-lv="${l.id}" class="${fc.lv===l.id?'on':''}">${l.title}</button>`).join('')}<button data-lv="gl" class="${fc.lv==='gl'?'on':''}">القاموس الشامل</button></div>
 <div class="flash ${fc.flip?'flip':''}" data-flip tabindex="0" role="button" aria-label="اقلب البطاقة"><small>${c.s} · ${fc.i+1}/${fc.deck.length}</small>${fc.flip?`<h2>${c.t}</h2><p>${typeof tvEnglish==='function'?tvEnglish(c.d):c.d}</p>`:`<h2 class="big">${c.t}</h2><p class="hint">اضغط لرؤية الشرح</p>`}</div>
 ${typeof termVidBtn==='function'?`<div class="row center">${termVidBtn(c.t,c.d,'')}</div>`:''}
 <div class="row center fcnav"><button class="btn" data-fc="-1">${ti('arrowR',18)} السابقة</button><button class="btn" data-shuf>خلط</button><button class="btn pri" data-fc="1">التالية ${ti('arrowL',18)}</button></div>
 <div class="examcard">${ICON.heart}<div><h2>أسئلة أخطأت فيها</h2><p>${wn?`${wn} سؤالاً محفوظاً. أجب عليها صح لتُحذف.`:'لا توجد أخطاء محفوظة حالياً.'}</p></div>${wn?'<a class="btn pri" href="#wrong">تدرّب</a>':''}</div>${typeof reviewCurriculum==='function'?reviewCurriculum(k=>{const m=MODMAP[k];return !!(m&&modOpen(m))}):''}</section>`}

// ================= الإنجازات والملف =================
function profile(){const r=rank(P.xp);const days=[...Array(7)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);return [d.toLocaleDateString('ar',{weekday:'short'}),P.days[dkey(d)]||0]});const mx=Math.max(P.goal,...days.map(d=>d[1]));
 return `<section class="band"><div class="prof">${mascot('happy',90)}<div><h1>${r[0]}</h1><p>الرتبة ${r[1]} من 6 · ${P.xp} نقطة خبرة</p></div></div>
 <div class="rstats"><div class="rs o"><small>سلسلة الأيام</small><b>${streak()}</b></div><div class="rs y"><small>مجموع النقاط</small><b>${P.xp}</b></div><div class="rs g"><small>حلقات منجزة</small><b>${Object.values(P.quiz).filter(v=>v>=PASS).length}</b></div><div class="rs b"><small>مصادر أنهيتها</small><b>${Object.keys(P.res).length}</b></div></div>
 <h2>نقاط آخر 7 أيام</h2><div class="week">${days.map(d=>`<div><span style="height:${Math.max(4,d[1]/mx*100)}%" class="${d[1]>=P.goal?'hit':''}"></span><b>${d[1]}</b><small>${d[0]}</small></div>`).join('')}</div>
 ${CORE.some(certOk)?`<h2>شهاداتي</h2><div class="certs">${CORE.filter(certOk).map(l=>`<a class="certc u-${l.id}" href="#cert-${l.id}">${ti('trophy',28,2)}<div><b>${l.title}</b><small>${P.exam[l.id]}% · اضغط لعرض الشهادة</small></div></a>`).join('')}</div>`:`<h2>شهاداتي</h2><p class="hint">انجح في الاختبار الشامل لأي مستوى لتحصل على شهادة إتمام باسمك.</p>`}
 <h2>الشارات <small>${Object.keys(P.badges).length}/${BADGES.length}</small></h2><div class="badges">${BADGES.map(b=>`<div class="badge ${P.badges[b[0]]?'on':''}">${P.badges[b[0]]?ICON.star:ICON.lock}<b>${b[1]}</b><small>${b[2]}</small></div>`).join('')}</div>
 ${P.hist.length?`<h2>آخر النتائج</h2><div class="card"><table class="cheat"><tbody>${P.hist.slice(0,8).map(h=>`<tr><td>${esc(h.t)}</td><td class="num ${h.p>=PASS?'g':'r'}">${h.p}%</td></tr>`).join('')}</tbody></table></div>`:''}
 ${settings()}</section>`}
function settings(){return `<h2>الإعدادات</h2><div class="card"><h3>الهدف اليومي</h3><div class="seg">${[20,30,50,80].map(g=>`<button data-setgoal="${g}" class="${P.goal===g?'on':''}">${g}</button>`).join('')}</div>
 <h3>الأصوات</h3><div class="seg"><button data-snd="1" class="${P.sound?'on':''}">تشغيل</button><button data-snd="0" class="${P.sound?'':'on'}">إيقاف</button></div>
 <h3>حجم الخط</h3><div class="seg">${[['s','صغير'],['m','عادي'],['l','كبير'],['xl','كبير جداً']].map(o=>`<button data-pref="fs:${o[0]}" class="${prefGet('fs','m')===o[0]?'on':''}">${o[1]}</button>`).join('')}</div>
 <h3>المظهر</h3><div class="seg">${[['auto','حسب الهاتف'],['light','فاتح'],['dark','داكن']].map(o=>`<button data-pref="th:${o[0]}" class="${prefGet('th','auto')===o[0]?'on':''}">${o[1]}</button>`).join('')}</div>
 <h3>سرعة صوت الشرح المتحرك</h3><div class="seg">${[['0.8','بطيء'],['1','عادي'],['1.2','سريع']].map(o=>`<button data-pref="tvrate:${o[0]}" class="${(localStorage.getItem('tvrate')||'1')===o[0]?'on':''}">${o[1]}</button>`).join('')}</div>
 <h3>اختبار تحديد المستوى</h3><p>أعد الاختبار إذا تطور مستواك.</p><a class="btn" href="#place">ابدأ الاختبار</a></div>
 ${typeof offlineCard==='function'?offlineCard():''}<div class="card"><h3>عن التطبيق</h3>${(()=>{const N=window.Dir3Native,m=tvMode();const av=N?(typeof N.appVersion==='function'?N.appVersion():(typeof N.speakAr==='function'?'2.3 أو 2.4':'قديمة')):'';const apk='https://mojtabaqasem0-dotcom.github.io/Cybersecurity/Dir3-Cyber.apk';
 return `<p>إصدار المحتوى: <b>${APPVER}</b>${N?` · نسخة تطبيق أندرويد المثبتة: <b>${av}</b>`:''}</p><p>صوت حامد المسجّل للشرح: <b>يعمل</b></p><p>صوت الهاتف الاحتياطي: <b>${m==='native'||m==='web'?'يعمل':m==='oldapk'?'غير مدعوم في نسختك':'غير موجود، ولا تحتاجه'}</b></p>${m==='oldapk'||N&&typeof N.appVersion!=='function'?`<a class="btn pri" href="${apk}">نزّل أحدث نسخة أندرويد</a>`:''}<p class="hint">رابط التطبيق: <span dir="ltr">mojtabaqasem0-dotcom.github.io/Cybersecurity/</span></p>`})()}</div>
 <div class="card"><h3>انقل تقدمك إلى جهاز آخر</h3><p>انسخ الرمز والصقه في التطبيق على جهازك الآخر.</p><textarea id="bk" dir="ltr" readonly>${btoa(unescape(encodeURIComponent(JSON.stringify(P))))}</textarea><div class="row"><button class="btn pri" data-copybk>نسخ الرمز</button></div>
 <textarea id="imp" dir="ltr" data-grow placeholder="الصق رمز التقدم هنا"></textarea><div class="row"><button class="btn" data-imp>استيراد</button></div></div>
 <div class="card"><h3>تثبيت التطبيق</h3><ul class="tips"><li><b>آيفون (Safari):</b> زر المشاركة ثم «إضافة إلى الشاشة الرئيسية».</li><li><b>أندرويد:</b> ثبّت ملف APK، أو من Chrome: القائمة ⋮ ثم «إضافة إلى الشاشة الرئيسية».</li></ul>${NB||!location.hostname.endsWith('github.io')?'':'<a class="btn pri" href="Dir3-Cyber.apk" target="_blank" rel="noopener">تحميل تطبيق الأندرويد APK</a>'}<ul class="tips" hidden><li><b>الكمبيوتر (Chrome/Edge):</b> أيقونة التثبيت في شريط العنوان.</li></ul></div>
 <div class="card"><h3>مسح التقدم</h3><button class="btn red" data-reset>مسح كل التقدم</button></div>`}

// ================= التوجيه =================

// ================= ساحة التدريب: مختبرات، ألعاب، قاموس =================
const LABBY={};LABS.forEach(x=>{LABBY[x.id]=x;(LESSONS[x.lesson].labs=LESSONS[x.lesson].labs||[]).push(x)});
const labOpen=x=>lessonOpen(LESSONS[x.lesson]);
function play(){const lv=LEVELS.filter(l=>l.lessons.some(s=>s.labs));const ph=PHISH.filter((_,i)=>P.xpQ['ph:'+i]).length;
 return `<section class="band"><h1>ساحة التدريب</h1><p class="lead">تعلّم بيدك: اكتب أوامر حقيقية في طرفية محاكاة، واختبر عينك على التصيد، وافهم قوة كلمات المرور.</p>
 <div class="games">
 <a class="game g1" href="#phish">${ti('mail',34,2)}<b>اكشف التصيد</b><small>${ph}/${PHISH.length} رسالة</small></a>
 <a class="game g2" href="#pass">${ti('key',34,2)}<b>مختبر كلمات المرور</b><small>كم تصمد كلمتك؟</small></a>
 <a class="game g4" href="#ctf">${ti('flag',34,2)}<b>تحديات CTF</b><small>${CTF.filter(c=>P.ctf[c.id]).length}/${CTF.length} محلول</small></a>
 <a class="game g3" href="#gloss">${ti('book',34,2)}<b>قاموس المصطلحات</b><small>${glxAll().length} مصطلحاً</small></a></div>
 <h2 class="subh">مختبرات الطرفية</h2><p class="hint">كل مختبر قصة قصيرة تحلّها بكتابة الأوامر. يُفتح مع حلقته.</p>
 <ol class="lessons">${LABS.map(x=>{const op=labOpen(x),d=P.labs[x.id];return `<li><a href="#lab-${x.id}" data-lock="${op?'':'1'}" class="lcard ${d?'done':op?'':'locked'}"><span class="num">${d?ti('check',24,3):op?ti('terminal',24,2.2):ti('padlock',20,2)}</span><div><h3>${x.title}</h3><p>${x.story}</p><div class="meta"><span>${x.steps.length} مهام</span><span>${LESSONS[x.lesson].title}</span>${d?'':`<span>+${XP.lab} نقطة</span>`}</div></div></a></li>`}).join('')}</ol></section>`}

// ----- قارئ الدروس -----
let RD=null;
function readStart(id){const s=LESSONS[id];if(!s||!READ[id])return home();if(!lessonOpen(s)){toast('أكمل الحلقة السابقة أولاً');return home()}RD={id,pages:READ[id],i:0,ans:{}};return readView()}
function modRead(key){const m=MODMAP[key];if(!m)return home();if(!modOpen(m)){toast('أكمل الوحدة السابقة أولاً');return lesson(m.lesson.id)}RD={id:m.lesson.id,mod:key,pages:m.pages,i:0,ans:{}};return readView()}
function readView(){const pg=RD.pages,n=pg.length,p=pg[RD.i],s=LESSONS[RD.id];const a=RD.ans[RD.i];const m=RD.mod&&MODMAP[RD.mod];
 const K=RD.mod||('read~'+RD.id);try{tvEnsure(K,RD.pages,m?m.t:s.title)}catch(e){}const okp=cpPassed(K,RD.i);const chk=cpHTML(K,RD.i,0);
 return `<section class="reader u-${s.level.id}"><div class="qbar"><a class="x" href="#lesson-${RD.id}" aria-label="خروج">${ti('close',20,2.4)}</a>${bar(Math.round((RD.i+1)/n*100),'q')}<span class="qn">${RD.i+1}/${n}</span></div>
 <small class="qt">${m?`${s.title} · الوحدة ${m.n+1}: ${m.t}`:s.title}</small>${RD.i===0?`<p class="sayhint">${ti('vol',16)} اضغط على أي مصطلح إنجليزي لتسمع نطقه، واضغط مرة ثانية لنطق أبطأ.</p>`:''}${tvPoster(K,RD.i)}<h1>${p.h}</h1><div class="prose rd">${p.b}</div>${chk}
 <div class="rnav">${RD.i>0?`<button class="btn" data-rp="-1">${ti('arrowR',18)} السابق</button>`:'<span></span>'}${RD.i<n-1?`<button class="btn pri" data-rp="1" ${okp?'':'disabled'}>${okp?'':ti('lock',16)} التالي ${ti('arrowL',18)}</button>`:`<button class="btn pri" data-rdone ${okp?'':'disabled'}>${okp?ti('okc',18):ti('lock',16)} أنهيت الدرس</button>`}${okp?'':'<small class="lockhint">أجب عن أسئلة نقطة التفتيش أعلاه لتنتقل</small>'}</div></section>`}

// ----- الطرفية -----
let LB=null;
const cmdNorm=v=>v.trim().replace(/\s+/g,' ');
const KNOWN=['ls','cd','pwd','cat','grep','tail','head','echo','nmap','curl','ping','ip','sudo','chmod','john','hashcat','aws','msfconsole','search','use','set','run','exploit','gobuster','ffuf','nslookup','dig','sha256sum','md5sum','base64','whoami','id','uname','find','wc','less','more','nano','vim','ifconfig','route','host','searchsploit','disable-user','net','bash','sh','python3','ssh','ftp','nc','wget','man','history','exit'];
function labStart(id){const x=LABBY[id];if(!x)return play();if(!labOpen(x)){toast('أنهِ الحلقات السابقة لفتح هذا المختبر');return play()}
 LB={x,i:0,lines:[{t:'sys',s:x.story},{t:'sys',s:'اكتب الأوامر بنفسك. للمساعدة اكتب hint، ولعرض المهمة اكتب help.'}],tries:0,cwd:'~',prompt:null,done:false};return labView()}
function labView(){const x=LB.x,st=x.steps[LB.i];const pr=LB.prompt||`${x.host}:${LB.cwd}$`;
 return `<section class="lab"><div class="qbar"><a class="x" href="#play" aria-label="خروج">${ti('close',20,2.4)}</a>${bar(Math.round(LB.i/x.steps.length*100),'q')}<span class="qn">${Math.min(LB.i+1,x.steps.length)}/${x.steps.length}</span></div>
 <h1 class="labt">${x.title}</h1>
 ${LB.done?'':`<div class="task">${ti('target',22,2.2)}<div><small>المهمة ${LB.i+1}</small><p>${st.goal}</p></div></div>`}
 <div class="term" dir="ltr" id="term">${LB.lines.map(l=>l.t==='cmd'?`<div class="tl"><span class="pr">${esc(l.p)}</span> ${esc(l.s)}</div>`:l.t==='out'?`<pre class="to">${esc(l.s)}</pre>`:l.t==='err'?`<div class="te" dir="auto">${esc(l.s)}</div>`:l.t==='why'?`<div class="tw" dir="rtl">${ti('bulb',16)} ${esc(l.s)}</div>`:`<div class="ts" dir="rtl">${esc(l.s)}${l.c?` <code dir="ltr">${esc(l.c)}</code>`:''}</div>`).join('')}
 ${LB.done?'':`<form class="tin" data-term><span class="pr">${esc(pr)}</span><input id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="send" aria-label="اكتب الأمر"></form>`}</div>
 ${LB.done?`<div class="examcard done">${ti('trophy',30,2)}<div><h2>أنهيت المختبر!</h2><p>${LB.gain?`+${LB.gain} نقطة. `:''}طبّقت ${x.steps.length} أوامر حقيقية بنفسك.</p></div><a class="btn pri" href="#play">مختبر آخر</a><button class="btn" data-labre>أعد</button></div>`:`<div class="row center"><button class="btn" data-lhint>تلميح</button></div>`}</section>`}
function labRun(raw){const x=LB.x,st=x.steps[LB.i];const v=cmdNorm(raw);if(!v)return;const pr=LB.prompt||`${x.host}:${LB.cwd}$`;LB.lines.push({t:'cmd',p:pr,s:raw.trim()});
 const lv=v.toLowerCase();if(lv==='clear'){LB.lines=[];}
 else if(lv==='help'){LB.lines.push({t:'sys',s:'المهمة: '+st.goal})}
 else if(lv==='hint'){LB.lines.push({t:'sys',s:'جرّب:',c:st.hint})}
 else if(st.ok.some(r=>new RegExp(r,'i').test(v))){if(st.out)LB.lines.push({t:'out',s:st.out});if(st.why)LB.lines.push({t:'why',s:st.why});if(st.cwd)LB.cwd=st.cwd;if(st.prompt)LB.prompt=st.prompt;LB.i++;LB.tries=0;beep('ok');
  if(LB.i>=x.steps.length){LB.done=true;LB.gain=0;if(!P.labs[x.id]){P.labs[x.id]=1;LB.gain=XP.lab;addXP(XP.lab)}save();checkBadges();beep('win');confetti()}}
 else{LB.tries++;const w=lv.split(' ')[0];LB.lines.push({t:'err',s:KNOWN.includes(w)?'الأمر صحيح الكتابة لكنه لا يحقق المهمة الحالية.':`${w}: command not found`});if(LB.tries>=2)LB.lines.push({t:'sys',s:'تلميح:',c:st.hint});beep('bad')}
 app.innerHTML=labView();const t=$('#term');if(t)t.scrollTop=t.scrollHeight;$('#tin')?.focus()}

// ----- اكشف التصيد -----
let PH=null;
const PHK={sms:['phone','رسالة SMS'],wa:['phone','واتساب'],mail:['mail','بريد إلكتروني'],url:['globe','رابط'],web:['globe','صفحة موقع'],call:['phone','مكالمة هاتفية']};
function phishHome(){const seen=PHISH.filter((_,i)=>P.xpQ['ph:'+i]).length;const c=d=>PHISH.filter(m=>!d||m.d===d).length;return `<section class="band"><a class="back" href="#play">${ti('arrowR',16)} الساحة</a><h1>اكشف التصيد</h1><p class="lead">التصيد (Phishing) هو خداعك لتضغط رابطاً أو تعطي كلمة مرور أو رمزاً أو مالاً. في كل جولة 12 رسالة عشوائية من بنك فيه ${PHISH.length} رسالة: بريد، SMS، واتساب، روابط، صفحات مواقع ومكالمات. كشفت حتى الآن ${seen} رسالة مختلفة.</p>
 ${tvBtn('phish~intro',0)}<div class="card"><h2>${ti('bulb',22,2.2)} قبل أن تبدأ: 5 أسئلة تكشف أغلب الخدع</h2><ul class="tips"><li><b>من المرسل حقاً؟</b> اقرأ النطاق بعد علامة @ أو قبل أول / في الرابط، حرفاً حرفاً.</li><li><b>هل يستعجلني أو يخيفني؟</b> «خلال 24 ساعة» و«سيُقفل حسابك» أدوات ضغط.</li><li><b>هل يطلب سراً؟</b> كلمة مرور، رمز تحقق، رقم بطاقة، صورة هوية.</li><li><b>هل العرض أجمل من الحقيقة؟</b> جوائز وهدايا ووظائف سهلة.</li><li><b>هل توقعت هذه الرسالة؟</b> إذا شككت، افتح التطبيق الرسمي بنفسك ولا تضغط الرابط.</li></ul></div>
 <div class="opts">${[[0,'🎲 مختلط (كل المستويات)'],[1,'🟢 سهل'],[2,'🟡 متوسط'],[3,'🔴 صعب: خدع ذكية']].map(([d,t])=>`<a class="opt" href="#phish-${d}">${t} <small class="hint">· ${c(d)} رسالة</small></a>`).join('')}</div></section>`}
function phishStart(d){d=+d||0;const ids=PHISH.map((_,i)=>i).filter(i=>!d||PHISH[i].d===d);const un=shuffle(ids.filter(i=>!P.xpQ['ph:'+i])),old=shuffle(ids.filter(i=>P.xpQ['ph:'+i]));PH={d,o:shuffle([...un,...old].slice(0,12)),i:0,ans:null,right:0,gain:0};return phishView()}
function phishView(){if(PH.i>=PH.o.length){const p=Math.round(PH.right/PH.o.length*100);return `<section class="onb">${mascot(p>=70?'happy':'sad',110)}<h1>${PH.right} من ${PH.o.length}</h1><p class="lead">${p>=90?'عين صقر! يصعب خداعك.':p>=70?'جيد جداً، انتبه أكثر للنطاقات المتشابهة.':'لا بأس، راجع العلامات الحمراء وحاول مرة أخرى.'}${PH.gain?` +${PH.gain} نقطة.`:''}</p><div class="row center"><button class="btn pri" data-phre>العب مرة أخرى</button><a class="btn" href="#play">الساحة</a></div></section>`}
 const k=PH.o[PH.i],m=PHISH[k],a=PH.ans,ok=a!=null&&a===m.p;
 return `<section class="quiz"><div class="qbar"><a class="x" href="#play" aria-label="خروج">${ti('close',20,2.4)}</a>${bar(Math.round((PH.i+(a!=null?1:0))/PH.o.length*100),'q')}<span class="qn">${PH.i+1}/${PH.o.length}</span></div>
 <div class="qbody"><small class="qt">اكشف التصيد</small><h2>هل هذه الرسالة آمنة أم تصيد؟</h2>
 <div class="msg ${m.k}"><span class="mk">${(PHK[m.k]||PHK.sms)[1]}${'⭐'.repeat(m.d||2)}</span><div class="mh">${ti((PHK[m.k]||PHK.sms)[0],20,2)}<b dir="auto" class="nosay">${esc(m.f)}</b></div>${m.s?`<div class="ms">${esc(m.s)}</div>`:''}<p ${m.k==='url'?'dir="ltr" class="murl nosay"':m.k==='web'?'class="nosay"':''}>${esc(m.b)}</p></div>
 <div class="opts tf"><button class="opt ${a!=null?(m.p===false?'ok':a===false?'bad':'dim'):''}" data-ph="0" ${a!=null?'disabled':''}>${ti('okc',18)} آمنة</button><button class="opt ${a!=null?(m.p?'ok':a===true?'bad':'dim'):''}" data-ph="1" ${a!=null?'disabled':''}>${ti('fish',18)} تصيد</button></div></div>
 ${a!=null?`<div class="sheet ${ok?'g':'r'}">${mascot(ok?'happy':'sad',58)}<div><b>${ok?'أحسنت!':'انتبه!'} ${m.p?'هذه رسالة تصيد.':'هذه رسالة سليمة.'}</b><ul class="flags">${m.w.map(w=>`<li>${w}</li>`).join('')}</ul></div><button class="btn ${ok?'pri':'red'}" data-phnext>متابعة</button></div>`:''}</section>`}

// ----- مختبر كلمات المرور (كل شيء محلي، لا يُرسل شيء) -----
function pwStats(pw){const L=pw.length;let pool=0;const has={l:/[a-z]/.test(pw),u:/[A-Z]/.test(pw),d:/\d/.test(pw),s:/[^A-Za-z0-9]/.test(pw),ar:/[\u0600-\u06FF]/.test(pw)};
 if(has.l)pool+=26;if(has.u)pool+=26;if(has.d)pool+=10;if(has.s)pool+=33;if(has.ar)pool+=36;
 const low=pw.toLowerCase();const common=COMMONPW.includes(low)||COMMONPW.some(c=>c.length>=5&&low.includes(c));const seq=/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|zxcv)/i.test(pw);const rep=/(.)\1{2,}/.test(pw);const year=/(19|20)\d\d/.test(pw);
 let bits=L*Math.log2(Math.max(pool,1));if(common)bits=Math.min(bits,12);if(seq)bits-=10;if(rep)bits-=8;if(year)bits-=6;bits=Math.max(0,bits);
 const secs=Math.pow(2,bits)/2/1e10;return {L,has,common,seq,rep,year,bits:Math.round(bits),secs}}
function dur(s){if(s<1)return 'أقل من ثانية';const u=[[31536e6,'ألف سنة'],[31536e3,'سنة'],[2592e3,'شهر'],[86400,'يوم'],[3600,'ساعة'],[60,'دقيقة'],[1,'ثانية']];if(s>31536e9)return 'أكثر من مليون سنة';for(const [n,w] of u)if(s>=n)return Math.round(s/n).toLocaleString('ar')+' '+w}
function passLab(){return `<section class="band"><a class="back" href="#play">${ti('arrowR',16)} الساحة</a><h1>مختبر كلمات المرور</h1><p class="lead">اكتب كلمة مرور تجريبية لترى كم تصمد أمام جهاز يجرّب 10 مليارات احتمال في الثانية. لا تكتب كلمة مرورك الحقيقية، مع أن كل الحساب يتم على جهازك ولا يُرسل شيء.</p>
 <form class="qin" onsubmit="return false"><input id="pw" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="جرّب: ali2005 ثم: tamr-nahr-qamar-sayf"></form><div id="pwout">${pwOut('')}</div>
 <div class="card"><h2>${ti('bulb',22,2.2)} كيف يكسر المهاجم كلمات المرور؟</h2><ul class="tips"><li><b>القاموس:</b> يجرب ملايين الكلمات المسربة مثل rockyou.txt أولاً، فكلمة شائعة تسقط فوراً مهما بدت معقدة.</li><li><b>القواعد:</b> يضيف أرقاماً وسنوات ورموزاً لكلمات القاموس (ali → Ali2005!).</li><li><b>القوة الغاشمة:</b> يجرب كل الاحتمالات، وهنا الطول هو الأهم.</li><li><b>الحل:</b> عبارة مرور طويلة من كلمات عشوائية + مدير كلمات مرور + تحقق بخطوتين.</li></ul></div></section>`}
function pwOut(pw){if(!pw)return '<p class="hint">ابدأ الكتابة...</p>';const r=pwStats(pw);const lvl=r.bits<28?0:r.bits<45?1:r.bits<65?2:3;const names=['ضعيفة جداً','ضعيفة','جيدة','قوية جداً'],cls=['r','o','y','g'];
 const chk=(ok,t)=>`<li class="${ok?'ok':'no'}">${ok?'✓':'✗'} ${t}</li>`;
 return `<div class="pwm ${cls[lvl]}"><div class="pwbar"><i style="width:${Math.min(100,r.bits/80*100)}%"></i></div><b>${names[lvl]}</b><p>وقت الكسر التقريبي: <strong>${dur(r.secs)}</strong> · ${r.bits} بت</p></div>
 <ul class="pwc">${chk(r.L>=12,'12 حرفاً أو أكثر ('+r.L+')')}${chk(r.has.l&&r.has.u,'أحرف كبيرة وصغيرة')}${chk(r.has.d,'أرقام')}${chk(r.has.s,'رموز')}${chk(!r.common,'ليست من الكلمات المسربة الشائعة')}${chk(!r.seq,'بدون تسلسلات مثل 1234 أو qwer')}${chk(!r.year,'بدون سنة ميلاد')}${chk(!r.rep,'بدون تكرار مثل aaa')}</ul>`}

// ----- القاموس -----
function glossAll(){const m=new Map();LEVELS.forEach(l=>l.lessons.forEach(s=>(s.concepts||[]).forEach(c=>{if(!m.has(c[0]))m.set(c[0],[c[0],c[1],s.title])})));GLOSS.forEach(g=>{if(!m.has(g[0]))m.set(g[0],[g[0],g[1],'عام'])});return [...m.values()]}
function gloss(){const all=glossAll();return `<section class="band"><a class="back" href="#play">${ti('arrowR',16)} الساحة</a><h1>قاموس المصطلحات</h1><p class="lead">${all.length} مصطلحاً من كل الحلقات. ابحث بالعربي أو الإنجليزي.</p><input id="gq" class="search" placeholder="ابحث: تشفير، SIEM، ثغرة..." autocomplete="off"><dl class="concepts" id="gl">${glossList(all,'')}</dl></section>`}
function glossList(all,q){q=q.trim().toLowerCase();const f=all.filter(g=>!q||(g[0]+' '+g[1]).toLowerCase().includes(q));return f.length?f.map(g=>`<div><dt>${g[0]}</dt><dd>${g[1]}</dd><small class="hint">${g[2]}</small></div>`).join(''):'<p class="hint">لا نتائج. جرّب كلمة أخرى.</p>'}

// ----- تحديات CTF -----
const ctfPts=()=>CTF.filter(c=>P.ctf[c.id]).reduce((a,c)=>a+c.pts,0);
const ctfOpen=c=>!c.need||(LESSONS[c.need]&&lessonDone(LESSONS[c.need]));
const ctfCard=c=>{const o=ctfOpen(c),d=P.ctf[c.id];return `<a class="ctfc ${d?'done':''} ${o?'':'lk'}" href="#ctf-${c.id}"><small>${c.c} · ${'⭐'.repeat(c.d||2)}</small><b>${c.title}</b><span>${d?'✓ محلول':o?c.pts+' نقطة':ti('lock',14)+' يحتاج: '+(LESSONS[c.need]?.title||c.need)}</span></a>`};
function ctfList(){const tot=CTF.reduce((a,c)=>a+c.pts,0),op=CTF.filter(ctfOpen).sort((a,b)=>(a.d||2)-(b.d||2)),lk=CTF.filter(c=>!ctfOpen(c));const by={};lk.forEach(c=>(by[c.need]=by[c.need]||[]).push(c));
 return `<section class="band"><a class="back" href="#play">${ti('arrowR',16)} الساحة</a><h1>تحديات CTF</h1>
 <div class="ctfintro"><p><b>CTF</b> تعني «التقط العلم». هي ألغاز أمنية صغيرة: في كل لغز كلمة سرية مخفية اسمها <b>العلم</b> وشكلها <code dir="ltr">flag{...}</code>. مهمتك أن تجدها وتكتبها. لا تحتاج مستوى معيناً للبداية: التحديات السهلة مفتوحة الآن، وكل تحدٍّ أصعب يُفتح عندما تنهي الدرس الذي يعلّمك ما يحتاجه.</p>
 ${tvBtn('ctf~intro',0)}<a class="btn pri big" href="#ctf-guide">${ti('steps',18)} حلّ أول تحدٍّ معي خطوة بخطوة</a></div>
 <div class="ctfscore"><b>${ctfPts()}</b><span>من ${tot} نقطة · ${CTF.filter(c=>P.ctf[c.id]).length}/${CTF.length} محلول</span></div>
 <h2>مفتوح لك الآن (${op.length})</h2><div class="ctfgrid">${op.map(ctfCard).join('')}</div>
 ${Object.keys(by).map(n=>`<h2>${ti('lock',18)} بعد درس «${LESSONS[n]?.title||n}» (${by[n].length})</h2><p class="hint">أنهِ اختبار هذه الحلقة لتفتح تحدياتها. <a href="#lesson-${n}">اذهب للدرس</a></p><div class="ctfgrid">${by[n].map(ctfCard).join('')}</div>`).join('')}</section>`}
let GS=0;const GSTEPS=[
['اقرأ القصة','كل تحدٍّ يبدأ بقصة صغيرة. قصة التحدي الأول: «وجدت هذا النص في تعليق داخل كود صفحة ويب. ينتهي بعلامة = وهذه علامة مشهورة.»'],
['انظر إلى البيانات','هذا هو النص الغريب: <code dir="ltr">ZmxhZ3t3ZWxjb21lX3RvX2N0Zn0=</code>. لا تخف من شكله! إنه مجرد كلام عادي مكتوب بطريقة أخرى تسمى <b>ترميز</b>.'],
['ما هو الترميز؟','الترميز يشبه كتابة رقم الهاتف بالكلمات بدل الأرقام: نفس المعلومة بشكل مختلف. <b>Base64</b> نوع ترميز مشهور، ومن علاماته أن النص ينتهي غالباً بعلامة <b>=</b>. لاحظت العلامة في آخر النص؟ إذن هو Base64.'],
['استخدم الأداة','في الأسفل أداة فك الترميز وفيها النص جاهز. اضغط زر <b>«فك Base64»</b> وانظر للناتج.'],
['وجدت العلم!','الناتج: <code dir="ltr">flag{welcome_to_ctf}</code>. هذا هو العلم. كل الأعلام شكلها هكذا: كلمة flag ثم قوسان { } وبينهما كلمات.'],
['أدخل العلم','افتح التحدي الأول، الصق العلم في الخانة واضغط «تحقق». مبروك، أنت الآن لاعب CTF! وإذا علقت في أي تحدٍّ اضغط «اعرض تلميحاً».']];
function ctfGuide(){return `<section class="band"><a class="back" href="#ctf">${ti('arrowR',16)} التحديات</a><h1>أول تحدٍّ معي خطوة بخطوة</h1>
 <ol class="gsteps">${GSTEPS.slice(0,GS+1).map((x,i)=>`<li class="${i===GS?'on':''}"><b>${x[0]}</b><p>${x[1]}</p></li>`).join('')}</ol>
 ${GS<GSTEPS.length-1?`<button class="btn pri big" data-gs>فهمت، الخطوة التالية (${GS+2}/${GSTEPS.length})</button>`:`<a class="btn pri big" href="#ctf-c1">افتح التحدي الأول وأدخل العلم</a>`}
 ${GS>=3?decoder('ZmxhZ3t3ZWxjb21lX3RvX2N0Zn0='):''}</section>`}
function ctfStart(id){if(id==='guide'){GS=0;return ctfGuide()}const c=CTF.find(x=>x.id===id);if(!c)return ctfList();if(!ctfOpen(c))return `<section class="band"><a class="back" href="#ctf">${ti('arrowR',16)} التحديات</a><h1>${ti('lock',22)} ${c.title}</h1><p class="lead">هذا التحدي يحتاج معلومات من درس «${LESSONS[c.need]?.title||c.need}». أنهِ اختبار هذه الحلقة أولاً ثم ارجع، وسيكون سهلاً عليك.</p><a class="btn pri big" href="#lesson-${c.need}">اذهب إلى الدرس</a></section>`;CT={c,h:0,msg:null};return ctfView()}
function ctfView(){const c=CT.c,d=P.ctf[c.id];return `<section class="band"><a class="back" href="#ctf">${ti('arrowR',16)} التحديات</a><small class="qt" style="display:block">${c.c} · ${c.pts} نقطة · الصعوبة ${'⭐'.repeat(c.d||2)}</small><h1>${c.title}</h1><p class="lead">${c.story}</p>
 <div class="ctfdata"><pre dir="ltr">${esc(c.data)}</pre><button class="btn sm" data-cp="${esc(c.data)}">نسخ</button></div>
 ${d?`<div class="note good">${ti('check',20,3)} حللته! ${c.learn}</div>`:`<form class="qin" data-flagf><input id="flag" class="ltr" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="flag{...}"><button class="btn pri" type="submit">تحقق</button></form>${CT.msg?`<p class="hint bad">${CT.msg}</p>`:''}`}
 <div class="hints">${c.hints.slice(0,CT.h).map((h,i)=>`<p class="note">${ti('bulb',16)} تلميح ${i+1}: ${h}</p>`).join('')}${!d&&CT.h<c.hints.length?`<button class="btn" data-ctfh>اعرض تلميحاً (${CT.h+1}/${c.hints.length})</button>`:''}</div>
 ${decoder(c.data)}</section>`}
function decoder(v){return `<div class="card dec"><h2>${ti('gear',22,2.2)} أداة فك الترميز</h2><p class="hint">مثل CyberChef مصغر: الصق النص واختر العملية. الناتج يمكن استخدامه كمدخل لعملية أخرى.</p>
 <textarea id="din" dir="ltr" data-grow>${esc(v||'')}</textarea>
 <div class="decops">${[['b64d','فك Base64'],['b64e','ترميز Base64'],['hexd','فك Hex'],['hexe','ترميز Hex'],['rot13','ROT13'],['cm3','قيصر −3'],['cp3','قيصر +3'],['bin','ثنائي ← نص'],['url','فك URL'],['rev','عكس النص'],['jwt','قراءة JWT']].map(o=>`<button class="chip" data-dec="${o[0]}">${o[1]}</button>`).join('')}</div>
 <pre dir="ltr" id="dout" class="dout">الناتج يظهر هنا</pre><button class="btn sm" data-decuse>استخدم الناتج كمدخل</button></div>`}
function decOp(op,s){const sh=(t,k)=>t.replace(/[a-z]/gi,ch=>{const b=ch<='Z'?65:97;return String.fromCharCode((ch.charCodeAt(0)-b+k+26)%26+b)});
 const ub=t=>decodeURIComponent(escape(atob(t.replace(/-/g,'+').replace(/_/g,'/').replace(/\s/g,'')+'==='.slice((t.replace(/\s/g,'').length+3)%4))));
 try{switch(op){case 'b64d':return ub(s.trim());case 'b64e':return btoa(unescape(encodeURIComponent(s)));
 case 'hexd':return s.replace(/[^0-9a-f]/gi,'').match(/../g).map(h=>String.fromCharCode(parseInt(h,16))).join('');
 case 'hexe':return [...s].map(ch=>ch.charCodeAt(0).toString(16).padStart(2,'0')).join('');
 case 'rot13':return sh(s,13);case 'cm3':return sh(s,-3);case 'cp3':return sh(s,3);
 case 'bin':return s.trim().split(/\s+/).map(b=>String.fromCharCode(parseInt(b,2))).join('');
 case 'url':return decodeURIComponent(s);case 'rev':return [...s].reverse().join('');
 case 'jwt':return s.trim().split('.').slice(0,2).map(ub).join('\n')}}catch(e){return '⚠ تعذّر التحويل: تأكد من نوع الترميز'}}

// ----- الشهادات -----
const certOk=l=>(P.exam[l.id]||0)>=PASS;
function certPage(id){const l=LEVELS.find(x=>x.id===id);if(!l||!certOk(l)){toast('انجح في الاختبار الشامل لهذا المستوى أولاً');return profile()}
 return `<section class="band"><a class="back" href="#me">${ti('arrowR',16)} إنجازاتي</a><h1>شهادة إتمام</h1><p class="lead">اكتب اسمك كما تريده أن يظهر على الشهادة.</p>
 <form class="qin" onsubmit="return false"><input id="cname" value="${esc(P.name||'')}" placeholder="اسمك الكامل" maxlength="40"></form>
 <canvas id="cert" width="1600" height="1130" data-lv="${l.id}" style="width:100%;height:auto;border-radius:16px;box-shadow:0 6px 20px rgba(0,0,0,.15);margin:12px 0"></canvas>
 <div class="row center"><a class="btn pri" id="certdl" download="Dir3-${l.id}.png" href="#">حفظ كصورة</a></div><p class="hint">في تطبيق الأندرويد: إذا لم يعمل الحفظ، خذ لقطة شاشة للشهادة.</p></section>`}
function drawCert(){const cv=$('#cert');if(!cv)return;const l=LEVELS.find(x=>x.id===cv.dataset.lv);const x=cv.getContext('2d');const W=1600,H=1130;const col=getComputedStyle(document.querySelector('.u-'+l.id)||document.body).getPropertyValue('--u').trim()||'#17b890';
 x.fillStyle='#fbfefd';x.fillRect(0,0,W,H);x.strokeStyle=col;x.lineWidth=18;x.strokeRect(30,30,W-60,H-60);x.lineWidth=3;x.strokeRect(62,62,W-124,H-124);
 x.globalAlpha=.06;x.fillStyle=col;x.beginPath();x.arc(W/2,H/2+40,360,0,7);x.fill();x.globalAlpha=1;
 x.textAlign='center';x.direction='rtl';x.fillStyle='#0d2b2b';
 x.font='700 44px "Readex Pro",sans-serif';x.fillText('درع · تعلم الأمن السيبراني',W/2,170);
 x.fillStyle=col;x.font='800 96px "Readex Pro",sans-serif';x.fillText('شهادة إتمام',W/2,320);
 x.fillStyle='#55716d';x.font='400 40px "Readex Pro",sans-serif';x.fillText('تشهد هذه الشهادة بأن',W/2,420);
 x.fillStyle='#0d2b2b';x.font='800 84px "Readex Pro",sans-serif';x.fillText(P.name||'اسمك هنا',W/2,540);
 x.fillStyle='#55716d';x.font='400 40px "Readex Pro",sans-serif';x.fillText('أكمل بنجاح جميع حلقات واختبار',W/2,640);
 x.fillStyle=col;x.font='800 64px "Readex Pro",sans-serif';x.fillText(l.title,W/2,740);
 x.fillStyle='#55716d';x.font='500 36px "Readex Pro",sans-serif';x.fillText(`النتيجة في الاختبار الشامل: ${P.exam[l.id]}%  ·  ${new Date().toLocaleDateString('ar-IQ',{year:'numeric',month:'long',day:'numeric'})}`,W/2,830);
 x.font='400 28px "Readex Pro",sans-serif';x.fillText('مبنية على محتوى أكاديمية القراصنة العرب',W/2,1000);
 const dl=$('#certdl');if(dl)try{dl.href=cv.toDataURL('image/png')}catch(e){}}

function route(){const h=location.hash.slice(1)||'home';let html;
 if(!P.onboard&&!['place','goal','level-start'].includes(h)&&!h.startsWith('onb'))html=welcome();
 else if(h==='onb-goal')html=welcome('goal');else if(h==='onb-level')html=welcome('level');
 else if(h==='place')html=startQuiz('place');
 else if(h.startsWith('level-'))html=level(h.slice(6));
 else if(h.startsWith('lesson-'))html=lesson(h.slice(7));
 else if(h.startsWith('quiz-'))html=startQuiz('quiz',h.slice(5));
 else if(h.startsWith('exam-'))html=startQuiz('exam',h.slice(5));
 else if(h==='wrong')html=startQuiz('wrong');
 else if(h==='srs')html=startQuiz('srs');
 else if(h==='review')html=review();
 else if(h==='play')html=play();
 else if(h==='ctf')html=ctfList();
 else if(h.startsWith('pl-'))html=plView(h.slice(3),sessionStorage.getItem('plt'));
 else if(h.startsWith('ctf-'))html=ctfStart(h.slice(4));
 else if(h.startsWith('cert-'))html=certPage(h.slice(5));
 else if(h.startsWith('read-'))html=readStart(h.slice(5));
 else if(h.startsWith('mr-'))html=modRead(h.slice(3));
 else if(h.startsWith('mq-'))html=startQuiz('mq',h.slice(3));
 else if(h.startsWith('lab-'))html=labStart(h);
 else if(h==='phish')html=phishHome();
 else if(h.startsWith('phish-'))html=phishStart(h.slice(6));
 else if(h==='pass')html=passLab();
 else if(h==='gloss')html=glossPage();
 else if(h.startsWith('t-'))html=termPage(h.slice(2));
 else if(h.startsWith('gq-'))html=startQuiz('gq',h.slice(3));
 else if(h==='me')html=profile();
 else html=home();
 app.innerHTML=html;window.scrollTo(0,0);if(h.startsWith('cert-'))(document.fonts?document.fonts.ready:Promise.resolve()).then(drawCert);const inQ=/^(quiz|exam|place|wrong|srs|lab-|phish|read-|mr-|mq-|gq-)/.test(h)||!P.onboard;document.body.classList.toggle('focus',inQ);
 document.querySelectorAll('.tabs a').forEach(a=>a.classList.toggle('on',a.dataset.k===(h==='review'||h==='wrong'?'review':h==='me'?'me':/^(play|pass|gloss|ctf|t-)/.test(h)?'play':'home')));paintTop()}
window.addEventListener('hashchange',route);

// ----- نطق المصطلحات -----
let lastSay={t:'',at:0};
function say(t){const slow=lastSay.t===t&&Date.now()-lastSay.at<5000;lastSay={t,at:slow?0:Date.now()};const r=slow?.6:.95;
 try{const id=ttsId(t.trim());if(typeof TTSHAS!=='undefined'&&TTSHAS.has(id)){const a=window.__sayAu=window.__sayAu||new Audio();a.pause();a.src='tts/'+id+'.mp3?g=8';a.playbackRate=slow?.7:1;const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{});return}}catch(e){}
 try{if(NB&&NB.speak){if(NB.canSpeak&&!NB.canSpeak()){toast('فعّل محرك تحويل النص إلى كلام (Google) في إعدادات الهاتف');return}NB.speak(t,r);return}}catch(e){}
 if('speechSynthesis' in window){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=r;const vs=speechSynthesis.getVoices();const v=vs.find(v=>/^en[-_]US/i.test(v.lang))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}return}
 toast(NB?'حدّث تطبيق درع من رابط التحميل لتسمع النطق':'النطق غير مدعوم في هذا المتصفح')}
const SAYRX=/[A-Za-z][A-Za-z0-9+#'’\-\/]*(?:\.[A-Za-z0-9]+)*(?:[ \-][A-Za-z][A-Za-z0-9+#'’\-\/]*(?:\.[A-Za-z0-9]+)*)*/g;
function speakify(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('code,pre,script,style,button,a,input,textarea,label,.say,.nosay,svg,canvas,.term,.qbar,.tabs,.top'))return 2;return /[A-Za-z]{2}/.test(n.data)?1:2}});const ns=[];while(w.nextNode())ns.push(w.currentNode);
 for(const n of ns){const d=n.data,f=document.createDocumentFragment();let last=0;d.replace(SAYRX,(m,i)=>{if(!/[A-Za-z]{2}/.test(m))return m;f.append(d.slice(last,i));const sp=document.createElement('span');sp.className='say';sp.dataset.say=m;sp.textContent=m;f.append(sp);last=i+m.length;return m});if(last){f.append(d.slice(last));n.replaceWith(f)}}}
let spk=0;new MutationObserver(()=>{if(spk)return;spk=1;try{speakify(app)}finally{spk=0}}).observe(app,{childList:true,subtree:true});
app.addEventListener('click',e=>{const sy=e.target.closest('.say');if(sy){say(sy.dataset.say);sy.classList.add('playing');setTimeout(()=>sy.classList.remove('playing'),800);return}});

app.addEventListener('click',e=>{const t=e.target.closest('button,a,[data-flip]');if(!t)return;
 if(t.dataset.lock==='1'){e.preventDefault();beep('bad');vib(60);toast('مقفل: أكمل الخطوة السابقة أو انجح في الاختبار الشامل للمستوى السابق');t.classList.add('shake');setTimeout(()=>t.classList.remove('shake'),400);return}
 if(t.dataset.onb){const v=t.dataset.onb;if(v==='goal')location.hash='#onb-goal';else if(v==='level')location.hash='#onb-level';else if(v==='new'){P.onboard=1;P.placed='beginner';save();checkBadges();location.hash='#level-beginner'}else if(v==='test')location.hash='#place';return}
 if(t.dataset.goal){P.goal=+t.dataset.goal;save();app.innerHTML=welcome('goal');return}
 if(t.dataset.go){e.preventDefault();document.getElementById(t.dataset.go)?.scrollIntoView({behavior:'smooth'});return}
 if(t.dataset.opt!=null&&Q&&Q.ans==null){const i=+t.dataset.opt;const x=Q.qs[Q.i];grade({ok:x.opts[i].ok,i});return}
 if(t.dataset.ord!=null&&Q&&Q.ans==null){Q.qs[Q.i].pick.push(+t.dataset.ord);app.innerHTML=quizView();return}
 if(t.hasAttribute('data-ordclr')){Q.qs[Q.i].pick=[];app.innerHTML=quizView();return}
 if(Q&&Q.ans==null&&Q.qs[Q.i]&&Q.qs[Q.i].t==='match'){const x=Q.qs[Q.i];
  if(t.dataset.mrow!=null){const k=+t.dataset.mrow;if(x.fill[k]!=null)x.fill[k]=null;x.cur=k;app.innerHTML=quizView();return}
  if(t.dataset.mpk!=null){x.fill[x.cur]=+t.dataset.mpk;const nx=x.fill.findIndex(v=>v==null);x.cur=nx<0?x.cur:nx;app.innerHTML=quizView();return}
  if(t.hasAttribute('data-mclr')){x.fill=x.fill.map(()=>null);x.cur=0;app.innerHTML=quizView();return}
  if(t.hasAttribute('data-mok')){grade({ok:x.fill.every((j,k)=>x.pool[j].s===x.R[k])});return}}
 if(t.hasAttribute('data-ordok')&&Q&&Q.ans==null){const x=Q.qs[Q.i];grade({ok:x.pick.every((j,k)=>x.pool[j].s===x.items[k])});return}
 if(t.dataset.rq!=null&&RD&&RD.ans[RD.i]==null){const p=RD.pages[RD.i];RD.ans[RD.i]=+t.dataset.rq;beep(+t.dataset.rq===p.q[2]?'ok':'bad');app.innerHTML=readView();return}
 if(t.dataset.rp&&RD){if(+t.dataset.rp>0&&!cpPassed(RD.mod||('read~'+RD.id),RD.i)){toast('أجب عن أسئلة نقطة التفتيش أولاً');return}RD.i=Math.max(0,Math.min(RD.pages.length-1,RD.i+ +t.dataset.rp));app.innerHTML=readView();window.scrollTo(0,0);return}
 if(t.hasAttribute('data-rdone')&&RD&&!cpPassed(RD.mod||('read~'+RD.id),RD.i)){toast('أجب عن أسئلة نقطة التفتيش أولاً');return}
 if(t.hasAttribute('data-rdone')&&RD&&RD.mod){const k=RD.mod;if(!P.mread[k]){P.mread[k]=1;addXP(XP.read);toast('+'+XP.read+' نقطة! الآن اختبار الوحدة')}save();checkBadges();beep('win');location.hash='#mq-'+k;return}
 if(t.hasAttribute('data-rdone')&&RD){const id=RD.id;if(!P.read[id]){P.read[id]=1;addXP(XP.read);toast('+'+XP.read+' نقطة! الآن اختبر نفسك')}save();checkBadges();beep('win');location.hash='#lesson-'+id;setTimeout(()=>document.getElementById('quiz')?.scrollIntoView({behavior:'smooth'}),250);return}
 if(t.hasAttribute('data-gs')){GS++;app.innerHTML=ctfGuide();const l=app.querySelector('.gsteps li.on');l&&l.scrollIntoView({behavior:'smooth',block:'center'});return}
 if(t.hasAttribute('data-ctfh')&&CT){CT.h++;app.innerHTML=ctfView();return}
 if(t.dataset.dec){const o=$('#dout');if(o)o.textContent=decOp(t.dataset.dec,$('#din').value);return}
 if(t.hasAttribute('data-decuse')){const o=$('#dout'),i=$('#din');if(o&&i&&!o.textContent.startsWith('الناتج')){i.value=o.textContent}return}
 if(t.hasAttribute('data-lhint')&&LB){labRun('hint');return}
 if(t.hasAttribute('data-labre')&&LB){app.innerHTML=labStart(LB.x.id);return}
 if(t.dataset.ph!=null&&PH&&PH.ans==null){const m=PHISH[PH.o[PH.i]];PH.ans=t.dataset.ph==='1';const ok=PH.ans===m.p;if(ok){PH.right++;const k='ph:'+PH.o[PH.i];if(!P.xpQ[k]){P.xpQ[k]=1;PH.gain+=XP.phish;addXP(XP.phish)}beep('ok')}else{beep('bad');vib(80)}save();checkBadges();app.innerHTML=phishView();return}
 if(t.hasAttribute('data-phnext')&&PH){PH.i++;PH.ans=null;app.innerHTML=phishView();window.scrollTo(0,0);return}
 if(t.hasAttribute('data-phre')){app.innerHTML=phishStart(PH&&PH.d);return}
 if(t.hasAttribute('data-srs')){location.hash='#srs';return}
 if(t.hasAttribute('data-next')){Q.i++;Q.ans=null;const end=Q.i>=Q.qs.length||(Q.max&&Q.hearts<=0);app.innerHTML=end?finish():quizView();window.scrollTo(0,0);return}
 if(t.hasAttribute('data-retry')){e.preventDefault();route();return}
 if(t.dataset.cp){navigator.clipboard?.writeText(t.dataset.cp).then(()=>toast('تم النسخ'),()=>toast('انسخ الأمر يدوياً'));return}
 if(t.dataset.lv){fc.lv=t.dataset.lv;buildDeck();app.innerHTML=review();return}
 if(t.hasAttribute('data-flip')){fc.flip=!fc.flip;app.innerHTML=review();return}
 if(t.dataset.fc){fc.i=(fc.i+ +t.dataset.fc+fc.deck.length)%fc.deck.length;fc.flip=false;app.innerHTML=review();return}
 if(t.hasAttribute('data-shuf')){buildDeck();app.innerHTML=review();return}
 if(t.dataset.setgoal){P.goal=+t.dataset.setgoal;save();app.innerHTML=profile();paintTop();return}
 if(t.dataset.snd){P.sound=+t.dataset.snd;save();app.innerHTML=profile();return}
 if(t.hasAttribute('data-copybk')){const v=$('#bk').value;navigator.clipboard?.writeText(v).then(()=>toast('تم نسخ الرمز'),()=>{$('#bk').select();toast('حدد الرمز وانسخه يدوياً')});return}
 if(t.hasAttribute('data-imp')){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#imp').value.trim()))));if(!o||typeof o!=='object')throw 0;localStorage.setItem(KEY,JSON.stringify(o));try{NB&&NB.set(JSON.stringify(o))}catch(_){}load();toast('تم استيراد تقدمك');location.hash='#home';route()}catch(_){toast('الرمز غير صحيح')}return}
 if(t.hasAttribute('data-reset')){if(t.dataset.sure){try{localStorage.removeItem(KEY)}catch(_){}try{NB&&NB.set('')}catch(_){}load();toast('تم مسح التقدم');location.hash='#';route()}else{t.dataset.sure=1;t.textContent='اضغط مرة أخرى للتأكيد'}return}
});
app.addEventListener('change',e=>{const c=e.target;if(c.dataset.res){if(c.checked){P.res[c.dataset.res]=1;if(!P.xpRes[c.dataset.res]){P.xpRes[c.dataset.res]=1;addXP(XP.res);beep('ok');toast('+'+XP.res+' نقاط! أحسنت')}else toast('تم التعليم كمنتهٍ')}else{delete P.res[c.dataset.res];if(P.xpRes[c.dataset.res]){delete P.xpRes[c.dataset.res];addXP(-Math.min(XP.res,P.xp));toast('أُلغي التعليم، وسُحبت '+XP.res+' نقاط')}}save();c.closest('li').classList.toggle('done',c.checked);checkBadges();const s=LESSONS[P.last];const sm=document.querySelector('#res summary em');if(s&&sm)sm.textContent=`${resDone(s)}/${s.res.length}`}});
app.addEventListener('submit',e=>{if(e.target.hasAttribute('data-flagf')){e.preventDefault();if(!CT)return;const v=$('#flag').value.trim().toLowerCase().replace(/\s+/g,'');if(!v)return;if(CT.c.flag.some(f=>f.toLowerCase()===v)){if(!P.ctf[CT.c.id]){P.ctf[CT.c.id]=1;addXP(CT.c.pts);toast('+'+CT.c.pts+' نقطة! علم صحيح')}save();checkBadges();beep('win');confetti();CT.msg=null}else{CT.msg='ليس العلم الصحيح. جرّب مرة أخرى أو اطلب تلميحاً.';beep('bad');vib(80)}app.innerHTML=ctfView();return}if(e.target.hasAttribute('data-term')){e.preventDefault();if(LB&&!LB.done)labRun($('#tin').value);return}if(e.target.hasAttribute('data-inform')){e.preventDefault();if(!Q||Q.ans!=null)return;const v=$('#qin').value;if(!v.trim())return;const x=Q.qs[Q.i];grade({ok:x.a.some(a=>cleanIn(a)===cleanIn(v)),v})}});
app.addEventListener('input',e=>{const t=e.target;if(t.id==='cname'){P.name=t.value.trim();save();drawCert();return}if(t.id==='pw'){$('#pwout').innerHTML=pwOut(t.value);return}if(t.id==='gq'){$('#gl').innerHTML=glGrid(glFilter(t.value,sessionStorage.getItem('glcat')||''));return}if(t.hasAttribute&&t.hasAttribute('data-grow')){t.style.height='auto';t.style.height=Math.min(t.scrollHeight+4,150)+'px'}});
app.addEventListener('keydown',e=>{if(e.target.hasAttribute&&e.target.hasAttribute('data-flip')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();fc.flip=!fc.flip;app.innerHTML=review();document.querySelector('[data-flip]')?.focus()}});
// نقاط التفتيش: مزامنة مع التقدم المحفوظ، ونقاط مرة واحدة لكل جزء
{P.cp=P.cp2=P.cp2||{};const o=cpAll();let ch=0;for(const k in P.cp)if(!o[k]){o[k]=1;ch=1}if(ch)localStorage.setItem('cpok2',JSON.stringify(o));for(const k in o)P.cp[k]=1}
document.addEventListener('cppass',e=>{const k=e.detail;if(!P.cp2[k]){P.cp2[k]=1;addXP(XP.right);toast('+'+XP.right+' نقطة! انفتح الجزء التالي')}save()});
document.addEventListener('cpchange',()=>{if(RD&&/^#(mr|read)-/.test(location.hash)&&!document.getElementById('tv')){const y=scrollY;app.innerHTML=readView();scrollTo(0,y)}});
document.addEventListener('tvclosed',()=>{if(RD&&/^#(mr|read)-/.test(location.hash)){const y=scrollY;app.innerHTML=readView();scrollTo(0,y)}});
const MIG=location.hash==='#migrate'&&NB;if(MIG){save();NB.goLive()}
if(P.ver&&P.ver!==APPVER)setTimeout(()=>toast('تم تحديث التطبيق إلى الإصدار '+APPVER),600);if(P.ver!==APPVER){P.ver=APPVER;save()}
// داخل تطبيق الأندرويد الذي يضم الصور والصوت: لا حاجة لعامل الخدمة، فكل الوسائط تُقرأ من داخل التطبيق
const APKMEDIA=(()=>{try{return !!(window.Dir3Native&&Dir3Native.mediaGen&&Dir3Native.mediaGen())}catch(e){return false}})();
if(APKMEDIA){try{navigator.serviceWorker&&navigator.serviceWorker.getRegistrations().then(rs=>rs.forEach(r=>r.unregister()));caches&&caches.delete('dir3-media')}catch(e){}}
else if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').catch(()=>{});
if(!MIG)route();
// تجهيز أسئلة الحلقات المفتوحة في وقت الفراغ حتى يفتح زر «ابدأ» فوراً
{const ric=window.requestIdleCallback||(f=>setTimeout(()=>f({timeRemaining:()=>8}),200));const todo=[];LEVELS.forEach(l=>l.lessons.forEach(s=>{if(lessonOpen(s)&&!lessonDone(s))todo.push(s)}));LEVELS.forEach(l=>l.lessons.forEach(s=>{if(!todo.includes(s))todo.push(s)}));
 const step=d=>{while(todo.length&&d.timeRemaining()>4){const s=todo.shift();try{pool(s).length;(s.mods||[]).forEach(m=>{if(modOpen(m))modQs(m)})}catch(e){}}if(todo.length)ric(step,{timeout:4000})};setTimeout(()=>ric(step,{timeout:4000}),1500)}
}
