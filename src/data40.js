// ================= v3.3: وحدات «الأدوار» و«التقييم» و«الهندسة الاجتماعية» مشاهد مرسومة =================
// أيقونات مرسومة صغيرة (مركزها 0,0 وحجمها نحو 40)
const ICO={
lock:c=>`<rect x="-14" y="-4" width="28" height="22" rx="4" fill="${c}"/><path d="M-8 -4v-7a8 8 0 0 1 16 0v7" stroke="${c}" stroke-width="5" fill="none"/>`,
cam:c=>`<rect x="-16" y="-8" width="26" height="16" rx="3" fill="${c}"/><path d="M10 -4l10-6v20l-10-6z" fill="${c}"/><circle cx="-3" cy="0" r="4" fill="#0b2422"/><path d="M-6 8v10" stroke="${c}" stroke-width="3"/>`,
sign:c=>`<rect x="-18" y="-14" width="36" height="22" rx="3" fill="${c}"/><path d="M0 8v14" stroke="${c}" stroke-width="4"/><path d="M-10 -6h20M-10 0h14" stroke="#0b2422" stroke-width="3"/>`,
shield:c=>`<path d="M0 -20l17 6v10c0 12-8 20-17 24-9-4-17-12-17-24v-10z" fill="${c}"/>`,
person:c=>`<circle cx="0" cy="-10" r="8" fill="${c}"/><path d="M-14 16v-8q0-8 14-8t14 8v8z" fill="${c}"/>`,
money:c=>`<rect x="-18" y="-11" width="36" height="22" rx="3" fill="${c}"/><circle r="6" fill="#0b2422"/><text y="4" text-anchor="middle" style="fill:${c};font:800 10px Readex Pro">$</text>`,
flag:c=>`<path d="M-12 18v-36" stroke="${c}" stroke-width="4"/><path d="M-12 -18h24l-6 8 6 8h-24z" fill="${c}"/>`,
eye:c=>`<path d="M-20 0q20-20 40 0q-20 20-40 0z" fill="none" stroke="${c}" stroke-width="4"/><circle r="6" fill="${c}"/>`,
globe:c=>`<circle r="17" fill="none" stroke="${c}" stroke-width="3.5"/><path d="M-17 0h34M0 -17q-10 17 0 34q10-17 0-34" stroke="${c}" stroke-width="2.5" fill="none"/>`,
doc:c=>`<path d="M-12 -18h16l8 8v28h-24z" fill="${c}"/><path d="M-7 -4h14M-7 3h14M-7 10h10" stroke="#0b2422" stroke-width="2.5"/>`,
phone:c=>`<path d="M-14 -16q-6 6 0 16q8 14 22 20q8 2 12-4l-6-8-8 2q-8-6-12-14l2-8z" fill="${c}"/>`,
sms:c=>`<rect x="-12" y="-20" width="24" height="40" rx="4" fill="${c}"/><rect x="-8" y="-14" width="16" height="10" rx="3" fill="#0b2422"/>`,
mail:c=>`<rect x="-18" y="-12" width="36" height="24" rx="3" fill="${c}"/><path d="M-18 -12l18 13 18-13" stroke="#0b2422" stroke-width="2.5" fill="none"/>`,
target:c=>`<circle r="17" fill="none" stroke="${c}" stroke-width="4"/><circle r="9" fill="none" stroke="${c}" stroke-width="4"/><circle r="3" fill="${c}"/>`,
key:c=>`<circle cx="-8" r="8" fill="none" stroke="${c}" stroke-width="4.5"/><path d="M0 0h18M13 0v7M18 0v5" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`,
clock:c=>`<circle r="16" fill="none" stroke="${c}" stroke-width="4"/><path d="M0 -9v9l7 5" stroke="${c}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`,
gear:c=>`<circle r="12" fill="none" stroke="${c}" stroke-width="7" stroke-dasharray="6 4"/><circle r="5" fill="${c}"/>`,
fp:c=>`${[6,10,14,18].map(r=>`<path d="M-${r} 6a${r} ${r} 0 0 1 ${2*r} 0" stroke="${c}" stroke-width="2.5" fill="none"/>`).join('')}<path d="M0 6v14" stroke="${c}" stroke-width="2.5"/>`,
cloud:c=>`<path d="M-16 10a9 9 0 0 1 0-18a12 12 0 0 1 22-4a9 9 0 0 1 10 22z" fill="${c}"/><path d="M-6 14l-4 8M4 14l-4 8" stroke="#2f80ed" stroke-width="3"/>`,
bolt:c=>`<path d="M4 -20l-14 22h10l-4 18 14-22h-10z" fill="${c}"/>`,
hat:c=>`<path d="M-18 6h36l-6-18h-24z" fill="${c}"/><rect x="-22" y="4" width="44" height="6" rx="3" fill="${c}"/>`,
crown:c=>`<path d="M-16 10l-4-20 12 10 8-14 8 14 12-10-4 20z" fill="${c}"/>`,
check:c=>`<circle r="17" fill="${c}"/><path d="M-8 0l6 6 10-11" stroke="#0b2422" stroke-width="4" fill="none"/>`,
stop:c=>`<path d="M-8 -19h16l11 11v16l-11 11h-16l-11-11v-16z" fill="${c}"/><rect x="-10" y="-3" width="20" height="6" fill="#fff"/>`,
hourglass:c=>`<path d="M-11 -17h22l-11 17zM-11 17h22l-11-17z" fill="${c}"/>`,
bug:c=>`<ellipse rx="10" ry="14" fill="${c}"/><path d="M-10 -6h-8M10 -6h8M-10 4h-8M10 4h8M-4 -14l-4-6M4 -14l4-6" stroke="${c}" stroke-width="3"/>`,
wave:c=>`<path d="M-20 0q5-12 10 0t10 0 10 0 10 0" stroke="${c}" stroke-width="4" fill="none"/>`};
// نص يصغر تلقائياً حتى لا يخرج عن عرض البطاقة
const ATF=(x,y,s,c,mw)=>{const f=Math.max(8.5,Math.min(12.5,mw/(String(s).length*.56)));return `<text x="${x}" y="${y}" text-anchor="middle" class="lb2" style="fill:${c};font-size:${f.toFixed(1)}px">${s}</text>`};
// بطاقات تظهر واحدة مع كل جملة: [عنوان, سطر, لون, أيقونة]
const ACARDS=(it,o)=>{o=o||{};const n=it.length;const pos=n<=2?it.map((_,i)=>[i?20:190,40,150,140]):n<=4?it.map((_,i)=>[i%2?20:190,i<2?14:124,150,100]):n===5?it.map((_,i)=>i<3?[248-i*114,14,104,100]:[190-(i-3)*114,124,104,100]):it.map((_,i)=>[248-(i%3)*114,i<3?14:124,104,100]);
return `<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}${it.map((r,i)=>{const [x,y,w,h]=pos[i];const lv=o.all?'':` on${i}`;return `<g class="hl${i}${lv}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#1d2b2a" stroke="${r[2]}" stroke-width="2.5"/><g transform="translate(${x+w/2} ${y+(h>110?50:34)}) scale(${h>110?1.3:1})">${ICO[r[3]](r[2])}</g>${ATF(x+w/2,y+h-(r[1]?30:16),r[0],'#fff',w-10)}${r[1]?ATF(x+w/2,y+h-12,r[1],r[2],w-10):''}</g>`}).join('')}</svg>`};
// ---------- الأدوار ----------
ANIM.team=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="20" y="20" width="320" height="200" rx="10" fill="#2e7d32"/><rect x="20" y="20" width="320" height="200" rx="10" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/><path d="M180 20v200" stroke="#fff" opacity=".7" stroke-width="2"/><circle cx="180" cy="120" r="28" fill="none" stroke="#fff" opacity=".7" stroke-width="2"/>
${[[60,120,'#ffd166','حارس'],[130,70,'#2f80ed','مدافع'],[130,170,'#2f80ed','مدافع'],[230,120,'#e5485d','مهاجم']].map(([x,y,c,t])=>`<g transform="translate(${x} ${y})">${ICO.person(c)}</g>${AG.t(x,y+34,t,'#fff','lb2')}`).join('')}
<path d="M270 40v30M290 40v30" stroke="#fff" stroke-width="3"/>${AG.t(290,206,'لكل لاعب دور','#ffd166','lb2')}</g>
</svg>`;
ANIM.roles4=ACARDS([['المدير CISO','يضع الخطة','#ffd166','crown'],['محلل SOC','يراقب التنبيهات','#2f80ed','eye'],['مختبر الاختراق','يهاجم بإذن','#e5485d','target'],['مهندس الأمن','يبني الحماية','#17b890','gear']]);
ANIM.control=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}<g class="hl0">${[['قفل','#ffd166','lock'],['قاعدة','#2f80ed','doc'],['تدريب','#17b890','person']].map((r,i)=>`<rect x="${248-i*114}" y="40" width="104" height="104" rx="14" fill="#1d2b2a" stroke="${r[1]}" stroke-width="2.5"/><g transform="translate(${300-i*114} 82) scale(1.3)">${ICO[r[2]](r[1])}</g>${AG.t(300-i*114,128,r[0],'#fff','lb2')}`).join('')}${AG.t(180,186,'الضابط = أي إجراء يحمي','#ffd166')}</g></svg>`;
ANIM.ctlcat=ACARDS([['تقني','الأنظمة: جدار ناري','#2f80ed','shield'],['إداري','قرارات وسياسات','#ffd166','doc'],['تشغيلي','الناس: تدريب','#17b890','person'],['مادي','أقفال وكاميرات','#e5485d','lock']]);
ANIM.lockcam=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="40" width="130" height="150" rx="6" fill="#8a6b4a"/><circle cx="310" cy="120" r="6" fill="#ffd166"/><g transform="translate(265 120) scale(1.6)">${ICO.lock('#ffd166')}</g>${AG.t(265,214,'القفل يمنع قبل الهجوم','#ffd166','lb2')}</g>
<g class="on1 hl1"><g transform="translate(90 80) scale(1.8)">${ICO.cam('#2f80ed')}</g><path d="M60 96l-40 80h120z" fill="#2f80ed" opacity=".18"/><circle cx="90" cy="150" r="6" fill="#e5485d"/>${AG.t(90,214,'الكاميرا تكشف أثناءه وبعده','#2f80ed','lb2')}</g>
</svg>`;
ANIM.ctltypes=ACARDS([['وقائي','يمنع','#17b890','lock'],['كاشف','يكتشف','#2f80ed','cam'],['تصحيحي','يصلح بعد الهجوم','#ffd166','gear'],['رادع','يخيف المهاجم','#e5485d','sign']]);
ANIM.actors=ACARDS([['الهاوي','يريد الشهرة','#9fb3b1','hat'],['الناشط','يوصل رسالة','#9b5de5','flag'],['العصابة','تريد المال','#e5485d','money'],['الدولة','تتجسس بصبر','#2f80ed','globe'],['الموظف الغاضب','يعرف الأسرار','#ffd166','person']]);
ANIM.weather=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-weather .cl{transform:translateX(120px);transition:transform 1.6s}.an-weather.st0 .cl{transform:translateX(0)}')}
<g class="hl0"><rect x="20" y="30" width="150" height="110" rx="10" fill="#1f5f8b"/><g class="cl" transform="translate(0 0)"><g transform="translate(70 80) scale(1.6)">${ICO.cloud('#cfe3ff')}</g><g transform="translate(120 96)">${ICO.bolt('#ffd166')}</g></g>${AG.t(95,166,'عاصفة قادمة: استعد','#fff','lb2')}</g>
<g class="on1 hl1"><rect x="190" y="30" width="150" height="110" rx="10" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/><g transform="translate(265 72) scale(1.3)">${ICO.bug('#e5485d')}</g>${AG.t(265,118,'هجوم منتشر الآن','#e5485d','lb2')}${AG.t(265,166,'فتستعد له مبكراً','#fff','lb2')}</g>
</svg>`;
ANIM.ioc=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['عنوان IP خبيث','203.0.113.66','#e5485d'],['بصمة ملف خبيث','a3f9…c21e','#ffd166'],['نطاق مشبوه','paypa1-login.xyz','#9b5de5']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="20" y="${20+i*66}" width="320" height="54" rx="12" fill="#1d2b2a" stroke="${r[2]}" stroke-width="2.5"/><g transform="translate(310 ${47+i*66})">${ICO.fp(r[2])}</g>${AG.t(225,43+i*66,r[0],'#fff','lb2')}<text x="110" y="${52+i*66}" text-anchor="middle" direction="ltr" style="fill:${r[2]};font:700 12.5px monospace">${r[1]}</text></g>`).join('')}
${AG.t(180,232,'بصمات في مسرح الجريمة','#9fb3b1','lb2')}
</svg>`;
// ---------- التقييم ----------
ANIM.checkup=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-checkup .scan{transform:translateY(0);transition:transform 1.6s}.an-checkup.st0 .scan{transform:translateY(120px)}')}
<g class="hl0"><rect x="120" y="40" width="120" height="150" rx="10" fill="#1d2b2a" stroke="#2f80ed" stroke-width="3"/><g transform="translate(180 90) scale(1.8)">${ICO.person('#cfe3ff')}</g><circle cx="200" cy="150" r="7" fill="#e5485d"/><rect class="scan" x="124" y="44" width="112" height="6" fill="#17b890" opacity=".8"/>${AG.t(180,216,'تكتشف المشكلة مبكراً قبل أن تكبر','#fff','lb2')}</g>
</svg>`;
ANIM.depth3=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['فحص الثغرات','آلي وسريع','#17b890','gear',1],['اختبار الاختراق','إنسان يحاول بإذن','#ffd166','person',2],['الفريق الأحمر','يحاكي مهاجماً حقيقياً','#e5485d','target',3]].map((r,i)=>`<g class="on${i} hl${i}"><rect x="14" y="${14+i*72}" width="332" height="62" rx="12" fill="#1d2b2a" stroke="${r[2]}" stroke-width="2.5"/><g transform="translate(318 ${45+i*72})">${ICO[r[3]](r[2])}</g>${AG.t(240,40+i*72,r[0],'#fff','lb2')}${AG.t(240,60+i*72,r[1],r[2],'lb2')}${[0,1,2].map(d=>`<rect x="${30+d*34}" y="${33+i*72}" width="28" height="24" rx="5" fill="${d<r[4]?r[2]:'#33403f'}"/>`).join('')}</g>`).join('')}
</svg>`;
ANIM.recon=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(80 130) scale(1.6)">${ICO.person('#8a6b4a')}</g><g transform="translate(80 100) scale(1.4)">${ICO.hat('#5b4636')}</g><g transform="translate(130 150) rotate(-20)"><circle r="16" fill="none" stroke="#fff" stroke-width="4"/><path d="M11 11l14 14" stroke="#fff" stroke-width="6"/></g>${AG.t(90,214,'نجمع المعلومات أولاً','#fff','lb2')}</g>
<g class="hl0">${[['الموقع','globe'],['الموظفون','person'],['الخدمات','gear']].map((r,i)=>`<rect x="210" y="${30+i*58}" width="130" height="46" rx="10" fill="#1d2b2a" stroke="#ffd166" stroke-width="2"/><g transform="translate(320 ${53+i*58}) scale(.7)">${ICO[r[1]]('#ffd166')}</g>${AG.t(255,58+i*58,r[0],'#fff','lb2')}`).join('')}</g>
</svg>`;
ANIM.passact=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="40" width="140" height="120" rx="10" fill="#f3e6c8"/><rect x="214" y="54" width="112" height="16" fill="#0b2422"/><path d="M214 84h112M214 98h112M214 112h80M214 126h112" stroke="#8a9496" stroke-width="5"/>${AG.t(270,186,'سلبي: قراءة الأخبار','#fff','lb2')}${AG.t(270,206,'دون لمس الهدف','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="40" y="40" width="90" height="130" rx="4" fill="#8a6b4a"/><circle cx="114" cy="106" r="6" fill="#ffd166"/><g transform="translate(150 110)"><circle r="12" fill="#f2c9a0"/></g><path d="M134 92q8-8 16 0M134 128q8 8 16 0" stroke="#ffd166" stroke-width="3" fill="none"/>${AG.t(90,196,'نشط: طرق الباب','#fff','lb2')}${AG.t(90,216,'يحتاج إذناً دائماً','#ffd166','lb2')}</g>
</svg>`;
ANIM.cvetag=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(90 110) scale(2.6)">${ICO.bug('#e5485d')}</g><path d="M130 110h40" stroke="#ffd166" stroke-width="3"/><path d="M170 80h150l20 30-20 30h-150z" fill="#ffd166"/><circle cx="184" cy="110" r="6" fill="#0b2422"/><text x="262" y="116" text-anchor="middle" direction="ltr" style="fill:#0b2422;font:800 15px monospace">CVE-2021-44228</text>${AG.t(180,196,'رقم عالمي لكل ثغرة معروفة','#fff','lb2')}</g>
</svg>`;
ANIM.cvss=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-cvss .ndl{transform-origin:180px 170px;transform:rotate(-80deg);transition:transform 1.6s}.an-cvss.st1 .ndl{transform:rotate(78deg)}.an-cvss.st0 .ndl{transform:rotate(-10deg)}')}
${[['#17b890',-90,-36],['#ffd166',-36,0],['#ff8c42',0,36],['#e5485d',36,90]].map(([c,a,b])=>{const r=110,ra=x=>(x-90)*Math.PI/180;const p=x=>[180+r*Math.cos(ra(x)),170+r*Math.sin(ra(x))];const [x1,y1]=p(a),[x2,y2]=p(b);return `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}A${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${c}" stroke-width="22" fill="none"/>`}).join('')}
<g class="hl0">${AG.t(60,196,'0','#fff')}${AG.t(300,196,'10','#fff')}${AG.t(96,100,'منخفضة','#17b890','lb2')}${AG.t(150,52,'متوسطة','#ffd166','lb2')}${AG.t(214,52,'عالية','#ff8c42','lb2')}${AG.t(270,100,'حرجة','#e5485d','lb2')}</g>
<g class="ndl"><path d="M176 170l4-96 4 96z" fill="#fff"/></g><circle cx="180" cy="170" r="9" fill="#fff"/>
<g class="on1 hl1">${AG.t(180,222,'فوق تسعة: أصلحها فوراً','#e5485d')}</g>
</svg>`;
ANIM.plainpw=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-plainpw .pk{transform:translateX(0);transition:transform 1.6s}.an-plainpw.st0 .pk,.an-plainpw.st1 .pk{transform:translateX(-150px)}')}
<g transform="translate(320 70)">${ICO.person('#cfe3ff')}</g><g transform="translate(40 70) scale(.9)">${APC(0,0,0,1)}</g><path d="M60 70h236" stroke="#4a5958" stroke-width="3" stroke-dasharray="6 6"/><g transform="translate(180 128) scale(1.3)">${ICO.eye('#e5485d')}</g>
<g class="hl0"><g class="pk"><rect x="216" y="54" width="90" height="32" rx="6" fill="#e5485d"/><text x="261" y="75" text-anchor="middle" direction="ltr" style="fill:#fff;font:700 11px monospace">pass=Ali123</text></g>${AG.t(180,170,'HTTP: كلمة المرور تُقرأ بوضوح','#e5485d','lb2')}</g>
<g class="on1 hl1"><path d="M60 200h236" stroke="#4a5958" stroke-width="3" stroke-dasharray="6 6"/><rect x="140" y="186" width="90" height="28" rx="6" fill="#17b890"/><text x="185" y="205" text-anchor="middle" direction="ltr" style="fill:#0b2422;font:700 11px monospace">x9#Q@!7z…</text><g transform="translate(250 200) scale(.6)">${ICO.lock('#17b890')}</g>${AG.t(180,234,'المشفّر لا يُفهم','#17b890','lb2')}</g>
</svg>`;
ANIM.permit=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="110" y="20" width="140" height="180" rx="6" fill="#f3e6c8"/>${AG.t(180,48,'إذن مكتوب','#0b2422')}<path d="M128 70h104M128 86h104M128 102h80" stroke="#8a9496" stroke-width="4"/>${AG.t(180,128,'النطاق: موقع الشركة فقط','#2f80ed','lb2')}<path d="M140 170q10-18 20 0t20 0 20-6" stroke="#2f80ed" stroke-width="3" fill="none"/><circle cx="226" cy="168" r="14" fill="#e5485d" opacity=".8"/>${AG.t(180,222,'بدونه يصبح الفحص جريمة','#e5485d','lb2')}</g>
</svg>`;
ANIM.ptsteps=ASTEPS(['التخطيط والإذن','جمع المعلومات','الفحص','محاولة الدخول','التقرير والإصلاح'],3);
// ---------- الهندسة الاجتماعية ----------
ANIM.humanwall=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${[0,1,2,3,4].map(r=>[0,1,2].map(c=>`<rect x="${210+c*44+(r%2)*-22}" y="${30+r*30}" width="40" height="26" fill="#a0522d" stroke="#5b2e12"/>`).join('')).join('')}${AG.t(270,206,'جدار ناري قوي','#fff','lb2')}</g>
<g class="hl0"><g transform="translate(90 110) scale(2.2)">${ICO.person('#ffd166')}</g><path d="M80 94q10 8 20 0" stroke="#0b2422" stroke-width="2" fill="none"/>${AG.t(90,206,'إنسان طيب: باب أسهل','#ffd166','lb2')}</g>
<g class="on1 hl1"><path d="M160 40q-14 30 0 60" stroke="#e5485d" stroke-width="3" fill="none"/>${AG.t(110,30,'المحتال يلعب على مشاعرك','#e5485d','lb2')}</g>
</svg>`;
ANIM.levers=ACARDS([['السلطة','أنا مديرك','#2f80ed','crown'],['العجلة','خلال ساعة!','#e5485d','clock'],['الندرة','لأول 10 فقط','#ffd166','hourglass'],['الثقة','أنا من الدعم الفني','#17b890','person']]);
ANIM.phishfam=ACARDS([['التصيد Phishing','بريد للجميع','#2f80ed','mail'],['الموجّه Spear','بريد باسمك','#e5485d','target'],['Vishing','مكالمة هاتفية','#ffd166','phone'],['Smishing','رسالة SMS','#9b5de5','sms']]);
ANIM.stopverify=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="40" width="140" height="70" rx="10" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/>${AG.t(270,70,'أرسل الرمز فوراً!','#fff','lb2')}${AG.t(270,92,'طلب سري وعاجل','#e5485d','lb2')}</g>
<g class="on1 hl1"><g transform="translate(150 80) scale(1.6)">${ICO.stop('#e5485d')}</g>${AG.t(150,130,'توقف','#e5485d')}</g>
<g class="on2 hl2"><g transform="translate(66 80) scale(1.5)">${ICO.phone('#17b890')}</g>${AG.t(66,130,'تحقق من','#17b890','lb2')}${AG.t(66,148,'مصدر آخر','#17b890','lb2')}</g>
<path d="M190 75h-14M110 80h-20" stroke="#7fa19d" stroke-width="3" class="on1"/>
</svg>`;
ANIM.malsig=ACARDS([['الفدية','تغيّر أسماء الملفات','#e5485d','doc'],['طروادة','تتصل بخادم مجهول','#9b5de5','globe'],['الدودة','تملأ الشبكة فجأة','#ffd166','wave']]);
ANIM.backdoor=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="220" y="40" width="110" height="160" rx="4" fill="#8a6b4a"/><circle cx="312" cy="120" r="6" fill="#ffd166"/>${AG.t(275,222,'الباب','#fff','lb2')}<g transform="translate(140 90) scale(1.8)">${ICO.key('#ffd166')}</g><g transform="translate(140 150) scale(1.8)" opacity=".85">${ICO.key('#e5485d')}</g>${AG.t(110,200,'مفتاح منسوخ ليعود متى شاء','#e5485d','lb2')}</g>
<g class="on1 hl1">${AG.t(180,232,'هذا اسمه الاستمرارية','#ffd166')}</g>
</svg>`;
ANIM.persist=ACARDS([['بدء التشغيل','برامج تعمل مع الجهاز','#2f80ed','bolt'],['المهام المجدولة','تعمل في وقت محدد','#ffd166','clock'],['خدمات جديدة','في الخلفية','#9b5de5','gear'],['حسابات مخفية','مستخدم غريب','#e5485d','person']]);
(function(){
const Z=(k,i,j,v,x)=>{const H=SHOWS[k];if(H&&H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
const R='cyber-basics~roles',A='cyber-basics~assess',S='cyber-basics~se-malware';
Z(R,0,0,{an:'team'},'الأمن مثل فريق كرة القدم: لكل لاعب دور. ولا يفوز الفريق إلا إذا قام كل واحد بدوره.');
Z(R,0,1,{an:'roles4'},'المدير يضع الخطة. ومحلل مركز العمليات يراقب التنبيهات. ومختبر الاختراق يبحث عن الثغرات بإذن. ومهندس الأمن يبني الحماية.');
Z(R,1,0,{an:'control'},'الضابط هو أي إجراء يحمي: قفل، أو قاعدة، أو تدريب.');
Z(R,1,1,{an:'ctlcat'},'التقني تنفذه الأجهزة مثل الجدار الناري. والإداري قرارات وسياسات. والتشغيلي يقوم به الناس مثل التدريب. والمادي تلمسه بيدك مثل الأقفال.');
Z(R,2,0,{an:'lockcam'},'القفل يمنع قبل الهجوم. والكاميرا تكشف أثناءه أو بعده.');
Z(R,2,1,{an:'ctltypes'},'الضابط الوقائي يمنع الهجوم. والضابط الكاشف يكتشف الهجوم. والتصحيحي يصلح بعد الهجوم. والرادع يخيف المهاجم، مثل لافتة: المكان مراقب.');
Z(R,3,0,{an:'actors'},'الهاوي يريد الشهرة. والناشط يريد إيصال رسالة. والعصابة تريد المال. والدولة تتجسس بصبر طويل. والموظف الغاضب يعرف الأسرار.');
Z(R,4,0,{an:'weather'},'مثل نشرة الطقس: تعرف أن عاصفة قادمة فتستعد. وفي الأمن تعرف أي هجمات منتشرة الآن.');
Z(R,4,1,{an:'ioc'},'مؤشرات الاختراق مثل البصمات في مسرح الجريمة: عنوان خبيث. أو بصمة ملف خبيث. أو موقع مشبوه.');
Z(A,0,0,{an:'checkup'},'مثل الفحص الطبي الدوري: تكتشف المشكلة مبكراً قبل أن تكبر.');
Z(A,0,1,{an:'depth3'},'فحص الثغرات آلي وسريع. واختبار الاختراق إنسان يحاول فعلاً بإذن. والفريق الأحمر يحاكي مهاجماً حقيقياً.');
Z(A,1,0,{an:'recon'},'قبل أي فحص نجمع معلومات عن الهدف: موقعه وموظفيه وخدماته.');
Z(A,1,1,{an:'passact'},'السلبي مثل قراءة الأخبار عن شركة، دون لمس الهدف. والنشط مثل طرق الباب، ويحتاج إذناً دائماً.');
Z(A,2,0,{an:'cvetag'},'كل ثغرة معروفة لها رقم عالمي مثل رقم الهوية، اسمه سي في إي.');
Z(A,2,1,{an:'cvss'},'وكل ثغرة لها درجة خطورة من صفر إلى عشرة. وما فوق تسعة حرجة، فأصلحها فوراً.');
Z(A,3,1,{an:'plainpw'},'في البروتوكولات غير المشفرة تظهر كلمة المرور واضحة لمن يراقب. لهذا نستخدم الاتصال المشفر دائماً.');
Z(A,4,0,{an:'permit'},'أهم خطوة: إذن مكتوب ونطاق واضح. وبدونه يصبح الفحص جريمة.');
Z(A,4,1,{an:'ptsteps'},'نبدأ بالتخطيط وأخذ الإذن. ثم نجمع المعلومات. ثم ننتقل إلى الفحص. ثم نحاول الدخول. ثم نكتب تقريراً يساعد الشركة على الإصلاح.');
Z(S,0,0,{an:'humanwall'},'اختراق إنسان أسهل من اختراق جدار ناري. لأن المحتال يلعب على مشاعرك.');
Z(S,0,1,{an:'levers'},'يدّعي أنه مديرك. أو يستعجلك لتتصرف دون تفكير. أو يقول إن العرض محدود. أو يتظاهر أنه من الدعم الفني.');
Z(S,1,0,{an:'phishfam'},'التصيد بريد عام يُرسل للجميع. والموجّه بريد باسمك أنت. وبالمكالمة اسمه فيشينغ. وبالرسائل القصيرة سميشينغ.');
Z(S,1,1,{an:'stopverify'},'إذا طلب منك أحد سراً أو مالاً بسرعة. فأول شيء: توقف ولا تتسرع. ثم تحقق من مصدر آخر.');
Z(S,2,0,{an:'malsig'},'لكل نوع علامة: الفدية تغيّر أسماء الملفات. وطروادة تتصل بخادم مجهول. والدودة تملأ الشبكة فجأة.');
Z(S,3,0,{an:'backdoor'},'بعد الدخول، يريد المهاجم مفتاحاً منسوخاً ليعود متى شاء. وهذا اسمه الاستمرارية.');
Z(S,3,1,{an:'persist'},'المدافع يفحص برامج بدء التشغيل. ويفحص المهام المجدولة. ويفحص الخدمات الجديدة. ويفحص الحسابات الغريبة.');
})();
