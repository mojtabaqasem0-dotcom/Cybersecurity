// ================= v3.7: وحدتا «الاستجابة للحوادث» و«إدارة المخاطر» مشاهد مرسومة =================
// ---------- الاستجابة للحوادث ----------
ANIM.dataclass=AROWS([['عامة','يمكن نشرها','#17b890','globe'],['داخلية','للموظفين فقط','#2f80ed','person'],['سرية','لأشخاص محددين','#ffd166','lock'],['سرية جداً','ضرر كبير إذا تسربت','#e5485d','stop']]);
ANIM.pii=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="180" y="40" width="160" height="110" rx="10" fill="#cfe3ff"/><g transform="translate(220 80) scale(1.2)">${ICO.person('#2f80ed')}</g>${['الاسم','رقم الهاتف','السجل الطبي'].map((t,i)=>AG.t(290,70+i*24,t,'#0b2422','lb2')).join('')}${AG.t(260,176,'بيانات شخصية تحميها القوانين','#fff','lb2')}</g>
<g class="on1 hl1"><g transform="translate(80 90) scale(1.6)">${ICO.money('#e5485d')}</g>${AG.t(80,140,'تسريبها = غرامات كبيرة','#e5485d','lb2')}</g>
</svg>`;
ANIM.dataprot=AROWS([['التشفير','','#2f80ed','lock'],['إخفاء جزء منها','****1234','#ffd166','eye'],['حذفها عند انتهاء الحاجة','','#e5485d','stop']]);
ANIM.firecrew=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="180" y="100" width="160" height="70" rx="10" fill="#e5485d"/><rect x="290" y="76" width="50" height="34" rx="4" fill="#e5485d"/><rect x="298" y="82" width="34" height="20" fill="#cfe3ff"/><circle cx="215" cy="176" r="16" fill="#33403f"/><circle cx="310" cy="176" r="16" fill="#33403f"/><path d="M190 96l80-30" stroke="#cfe3ff" stroke-width="6"/>${AG.t(260,214,'يتدربون قبل الحريق','#fff','lb2')}</g>
<g class="on1 hl1"><g transform="translate(80 110) scale(2)">${ICO.shield('#17b890')}</g>${AG.t(80,180,'ويعرفون ماذا يفعلون بالضبط','#17b890','lb2')}</g>
</svg>`;
ANIM.irsteps=ASTEPS(['الاستعداد','الاكتشاف والتحليل','الاحتواء','الإزالة','التعافي','الدروس المستفادة']);
ANIM.contain=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-contain .plug{transform:translateX(0);transition:transform 1s .3s}.an-contain.st0 .plug{transform:translateX(50px)}')}
<g class="hl0">${APC(90,100,'#e5485d',2.2)}<circle cx="90" cy="90" r="12" fill="#e5485d"/><path d="M140 110h40" stroke="#ffd166" stroke-width="6"/><g class="plug"><rect x="180" y="102" width="24" height="16" rx="3" fill="#ffd166"/><path d="M204 110h120" stroke="#ffd166" stroke-width="6"/></g>${AG.t(250,90,'اعزله عن الشبكة أولاً','#ffd166','lb2')}</g>
<g class="on1 hl1"><rect x="50" y="160" width="80" height="30" rx="6" fill="#2b3b3a" stroke="#17b890" stroke-width="2"/>${[0,1,2,3].map(i=>`<rect x="${58+i*18}" y="166" width="12" height="18" fill="#17b890"/>`).join('')}${AG.t(240,174,'لا تطفئه: الذاكرة فيها أدلة','#17b890','lb2')}</g>
</svg>`;
ANIM.evsources=AROWS([['سجلات الأنظمة والتطبيقات','','#2f80ed','doc'],['الجدار الناري والشبكة','','#e5485d','shield'],['نظام SIEM يجمعها في مكان واحد','','#ffd166','gear']]);
ANIM.siem=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-siem .pc{transition:transform 1.2s}.an-siem.st1 .pc{transform:translate(0,0)!important}')}
<g class="hl0">${[[300,30],[320,120],[280,190],[60,40],[40,170]].map(([x,y],i)=>`<g class="pc" style="transform:translate(${(x-180)*.3}px,${(y-110)*.3}px)"><rect x="${150+(i%3)*22}" y="${90+Math.floor(i/3)*22}" width="20" height="20" rx="3" fill="${['#2f80ed','#ffd166','#17b890','#9b5de5','#e5485d'][i]}" transform="translate(${x-160} ${y-100})"/></g>`).join('')}${AG.t(180,226,'آلاف السجلات المتفرقة','#9fb3b1','lb2')}</g>
<g class="on1 hl1"><rect x="130" y="70" width="100" height="80" rx="10" fill="none" stroke="#ffd166" stroke-width="3"/>${AG.t(180,64,'صورة الهجوم كاملة','#ffd166','lb2')}</g>
<g class="on2 hl2"><g transform="translate(300 110)">${ICO.bolt('#e5485d')}</g>${AG.t(300,146,'ينبّه المحلل','#e5485d','lb2')}</g>
</svg>`;
ANIM.timesync=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[0,1,2].map(i=>`<g class="hl0"><g transform="translate(${290-i*110} 90) scale(1.6)">${ICO.clock('#17b890')}</g><text x="${290-i*110}" y="150" text-anchor="middle" direction="ltr" style="fill:#17b890;font:700 14px monospace">09:14:07</text></g>`).join('')}
<g class="hl0">${AG.t(180,196,'ساعة كل الأجهزة متطابقة','#fff','lb2')}</g>
<g class="on1 hl1">${AG.t(180,222,'وإلا لن نعرف ترتيب الأحداث','#ffd166','lb2')}</g>
</svg>`;
ANIM.icecube=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-icecube .ice{transform:scaleY(1);transform-box:fill-box;transform-origin:bottom;transition:transform 2s}.an-icecube.st0 .ice{transform:scaleY(.35)}.an-icecube .ram{transition:opacity 1s .4s}.an-icecube.st1 .ram{opacity:.15}')}
<g class="hl0"><rect class="ice" x="230" y="60" width="80" height="80" rx="10" fill="#cfe3ff" opacity=".85"/><ellipse cx="270" cy="146" rx="60" ry="10" fill="#2f80ed" opacity=".5"/>${AG.t(270,180,'تذوب بسرعة','#cfe3ff','lb2')}</g>
<g class="on1 hl1"><g class="ram"><rect x="30" y="90" width="140" height="34" rx="4" fill="#17b890"/>${[0,1,2,3,4,5].map(i=>`<rect x="${38+i*22}" y="96" width="14" height="22" fill="#0b2422"/>`).join('')}</g>${AG.t(100,160,'الذاكرة تُمسح عند الإطفاء','#e5485d','lb2')}</g>
</svg>`;
ANIM.volorder=AROWS([['سجلات المعالج والذاكرة المؤقتة','الأسرع زوالاً','#e5485d','bolt'],['الذاكرة العشوائية RAM','','#ff8c42','gear'],['الملفات المؤقتة','','#ffd166','doc'],['القرص الصلب','','#2f80ed','lock'],['النسخ الاحتياطية والأرشيف','الأبطأ زوالاً','#17b890','check']]);
ANIM.custody=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="240" y="60" width="96" height="76" rx="6" fill="#a0522d"/><path d="M240 86h96M288 60v76" stroke="#5b2e12" stroke-width="4"/>${AG.t(288,156,'الدليل','#fff','lb2')}<rect x="20" y="36" width="200" height="156" rx="8" fill="#f3e6c8"/>${AG.t(120,58,'سجل الحيازة','#0b2422','lb2')}${[['المحقق','09:10'],['المختبر','11:30'],['المحكمة','الأحد']].map((r,i)=>`<text x="172" y="${92+i*32}" text-anchor="middle" style="fill:#0b2422;font:700 12px Readex Pro">${r[0]}</text><path d="M96 ${88+i*32}q8-8 16 0t16 0" stroke="#2f80ed" stroke-width="2" fill="none"/><text x="52" y="${92+i*32}" text-anchor="middle" style="fill:#2f80ed;font:700 11px Readex Pro">${r[1]}</text>`).join('')}</g>
<g class="on1 hl1">${AG.t(180,222,'إذا انقطع السجل قد تُرفض الأدلة','#e5485d','lb2')}</g>
</svg>`;
ANIM.forensic=AROWS([['انسخ القرص نسخة طبق الأصل','','#2f80ed','doc'],['احسب البصمة للأصل وللنسخة','','#ffd166','fp'],['استخدم مانع الكتابة','','#e5485d','stop'],['حلّل النسخة فقط','','#17b890','check']]);
ANIM.hashmatch=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(280 80) scale(1.4)">${ICO.lock('#cfe3ff')}</g>${AG.t(280,120,'الأصل','#fff','lb2')}<text x="280" y="146" text-anchor="middle" direction="ltr" style="fill:#ffd166;font:700 12px monospace">7c1e…90ab</text><g transform="translate(80 80) scale(1.4)">${ICO.doc('#cfe3ff')}</g>${AG.t(80,120,'النسخة','#fff','lb2')}<text x="80" y="146" text-anchor="middle" direction="ltr" style="fill:#ffd166;font:700 12px monospace">7c1e…90ab</text><text x="180" y="150" text-anchor="middle" style="fill:#17b890;font:800 26px Readex Pro">=</text>${AG.t(180,200,'نثبت أمام المحكمة أن الدليل لم يتغير','#17b890','lb2')}</g>
</svg>`;
// ---------- المخاطر ----------
ANIM.umbrella=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(270 70) scale(1.8)">${ICO.cloud('#cfe3ff')}</g>${AG.t(270,130,'الاحتمال','#cfe3ff','lb2')}<text x="180" y="96" text-anchor="middle" style="fill:#ffd166;font:800 26px Readex Pro">×</text><g transform="translate(90 76) scale(1.6)">${ICO.bolt('#e5485d')}</g>${AG.t(90,130,'حجم الضرر','#e5485d','lb2')}${AG.t(180,166,'= الخطر','#ffd166')}</g>
<g class="on1 hl1"><path d="M150 210a30 30 0 0 1 60 0z" fill="#2f80ed"/><path d="M180 210v20" stroke="#cfe3ff" stroke-width="3"/>${AG.t(270,214,'احتمال كبير؟ خذ مظلة','#2f80ed','lb2')}</g>
</svg>`;
ANIM.alecalc=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['خسارة الحادثة الواحدة','قيمة الأصل × نسبة الضرر','#ffd166'],['× عدد مراتها في السنة','','#2f80ed'],['= الخسارة السنوية المتوقعة','','#17b890']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="20" y="${20+i*68}" width="320" height="56" rx="12" fill="#1d2b2a" stroke="${r[2]}" stroke-width="2.5"/>${AG.t(180,r[1]?44+i*68:54+i*68,r[0],'#fff')}${r[1]?AG.t(180,64+i*68,r[1],r[2],'lb2'):''}</g>`).join('')}
</svg>`;
ANIM.aleex=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${APC(290,70,0,1.6)}<text x="290" y="130" text-anchor="middle" direction="ltr" style="fill:#ffd166;font:800 18px monospace">$1000</text>${AG.t(290,152,'السرقة تخسرنا كله','#fff','lb2')}</g>
<g class="on1 hl1"><text x="180" y="80" text-anchor="middle" style="fill:#2f80ed;font:800 22px Readex Pro">× 2</text>${AG.t(180,104,'مرتين في السنة','#2f80ed','lb2')}<text x="70" y="86" text-anchor="middle" direction="ltr" style="fill:#e5485d;font:800 20px monospace">$2000</text>${AG.t(70,110,'خسارة سنوية','#e5485d','lb2')}</g>
<g class="on2 hl2"><rect x="40" y="170" width="280" height="44" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2.5"/>${AG.t(180,197,'حماية أرخص من 2000؟ تستحق','#17b890','lb2')}</g>
</svg>`;
ANIM.riskopts=ACARDS([['التجنّب','نترك النشاط الخطر','#e5485d','stop'],['النقل','شركة تأمين','#2f80ed','doc'],['التخفيف','نضع حماية','#17b890','shield'],['القبول','الخطر صغير','#ffd166','check']]);
ANIM.carrisk=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><path d="M200 120h120l-14-30h-80z" fill="#2f80ed"/><rect x="190" y="118" width="140" height="34" rx="8" fill="#2f80ed"/><circle cx="222" cy="154" r="13" fill="#33403f"/><circle cx="298" cy="154" r="13" fill="#33403f"/><path d="M236 94l30 24" stroke="#ffd166" stroke-width="5"/>${AG.t(260,192,'الحزام = تخفيف','#ffd166','lb2')}</g>
<g class="on1 hl1"><g transform="translate(80 110) scale(1.6)">${ICO.doc('#17b890')}</g>${AG.t(80,160,'التأمين = نقل','#17b890','lb2')}</g>
<g class="on2 hl2">${AG.t(180,226,'ولا نتجنب القيادة نهائياً','#9fb3b1','lb2')}</g>
</svg>`;
ANIM.residual=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${[['قبل الحماية',180,'#e5485d'],['بعد الحماية',40,'#ffd166']].map((r,i)=>`<rect x="${220-i*120}" y="${200-r[1]}" width="70" height="${r[1]}" rx="6" fill="${r[2]}"/>${AG.t(255-i*120,222,r[0],'#fff','lb2')}`).join('')}${AG.t(135,146,'الخطر المتبقي','#ffd166','lb2')}</g>
<g class="on1 hl1">${AG.t(110,40,'الإدارة تعرفه وتوافق عليه','#17b890','lb2')}</g>
</svg>`;
ANIM.bia=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="190" y="50" width="150" height="110" rx="8" fill="#2b3b3a" stroke="#e5485d" stroke-width="2.5"/>${[0,1,2].map(i=>`<rect x="202" y="${62+i*30}" width="126" height="22" rx="4" fill="#4a5958"/><circle cx="318" cy="${73+i*30}" r="4" fill="${i===1?'#e5485d':'#17b890'}"/>`).join('')}${AG.t(265,186,'إذا تعطل: ماذا يحدث للشركة؟','#fff','lb2')}</g>
<g class="on1 hl1"><g transform="translate(90 100) scale(1.8)">${ICO.hourglass('#ffd166')}</g>${AG.t(90,160,'كم ساعة نتحمل؟','#ffd166','lb2')}</g>
</svg>`;
ANIM.rtorpo=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<path d="M20 120h320" stroke="#7fa19d" stroke-width="3"/><g transform="translate(180 120)">${ICO.bolt('#e5485d')}</g>${AG.t(180,96,'العطل','#e5485d','lb2')}
<g class="hl0"><path d="M200 150h120" stroke="#17b890" stroke-width="6"/><path d="M320 140v20" stroke="#17b890" stroke-width="4"/>${AG.t(260,176,'RTO: أقصى وقت للعودة','#17b890','lb2')}</g>
<g class="on1 hl1"><path d="M160 150h-110" stroke="#ffd166" stroke-width="6"/><path d="M50 140v20" stroke="#ffd166" stroke-width="4"/>${AG.t(105,176,'RPO: أقصى بيانات تضيع','#ffd166','lb2')}</g>
<g class="on2 hl2">${AG.t(180,216,'ساعة؟ إذن نسخة احتياطية كل ساعة','#fff','lb2')}</g>
</svg>`;
ANIM.b321=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="on0 hl0">${[0,1,2].map(i=>`<g transform="translate(${290-i*34} 60)">${ICO.doc('#2f80ed')}</g>`).join('')}<text x="320" y="110" text-anchor="middle" style="fill:#2f80ed;font:800 28px Readex Pro">3</text>${AG.t(260,120,'ثلاث نسخ','#fff','lb2')}</g>
<g class="on1 hl1"><rect x="130" y="44" width="40" height="34" rx="4" fill="#556"/><rect x="180" y="50" width="18" height="28" rx="3" fill="#17b890"/><text x="166" y="110" text-anchor="middle" style="fill:#17b890;font:800 28px Readex Pro">2</text>${AG.t(160,120,'نوعان من الوسائط','#fff','lb2')}</g>
<g class="on2 hl2"><g transform="translate(60 60) scale(1.1)">${ICO.cloud('#ffd166')}</g><text x="60" y="110" text-anchor="middle" style="fill:#ffd166;font:800 28px Readex Pro">1</text>${AG.t(60,120,'خارج المكان','#fff','lb2')}</g>
<g class="on3 hl3">${AG.t(180,180,'لا يضيع شيء حتى لو احترق المكتب','#17b890','lb2')}</g>
</svg>`;
ANIM.bktypes=AROWS([['كامل','كل شيء، بطيء','#2f80ed','doc'],['تزايدي','ما تغيّر منذ آخر نسخة','#17b890','bolt'],['تفاضلي','ما تغيّر منذ آخر نسخة كاملة','#ffd166','clock']]);
ANIM.restoretest=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="50" width="130" height="90" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2.5"/><g transform="translate(265 90)">${ICO.check('#17b890')}</g>${AG.t(265,164,'جرّب الاسترجاع بانتظام','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="30" y="60" width="60" height="70" rx="6" fill="#556"/><path d="M96 96h30" stroke="#e5485d" stroke-width="4" stroke-dasharray="5 4"/><path d="M106 86l20 20M126 86l-20 20" stroke="#e5485d" stroke-width="4"/>${AG.t(80,164,'نسخة غير متصلة بالشبكة','#ffd166','lb2')}${AG.t(80,184,'ضد برامج الفدية','#e5485d','lb2')}</g>
</svg>`;
ANIM.layers=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['سور وحراس','#8a9496',150],['بطاقات وبصمة','#2f80ed',112],['غرفة ببابين','#ffd166',76],['كاميرات','#17b890',42]].map((r,i)=>`<g class="on${i} hl${i}"><rect x="${180-r[2]}" y="${120-r[2]*.7}" width="${r[2]*2}" height="${r[2]*1.4}" rx="12" fill="none" stroke="${r[1]}" stroke-width="4"/>${AG.t(180,120-r[2]*.7+16,r[0],r[1],'lb2')}</g>`).join('')}
<g class="hl0"><rect x="160" y="110" width="40" height="40" rx="4" fill="#2b3b3a"/></g>
</svg>`;
ANIM.dcprotect=AROWS([['مزود طاقة احتياطي UPS','','#ffd166','bolt'],['تبريد جيد','','#2f80ed','wave'],['إطفاء لا يتلف الأجهزة','بلا ماء','#e5485d','shield']]);
(function(){
const Z=(k,i,j,v,x)=>{const H=SHOWS[k];if(H&&H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
const I='cyber-basics~ir',R='cyber-basics~risk';
Z(I,0,0,{an:'dataclass'},'البيانات العامة يمكن نشرها. والداخلية للموظفين فقط. والسرية لأشخاص محددين. والسرية جداً تحتاج أقوى حماية، لأن تسريبها ضرر كبير.');
Z(I,0,1,{an:'pii'},'البيانات الشخصية مثل الاسم ورقم الهاتف والسجل الطبي تحميها قوانين الخصوصية. وتسريبها قد يكلف الشركة غرامات كبيرة.');
Z(I,0,2,{an:'dataprot'},'نحمي البيانات بالتشفير. ونخفي جزءاً منها كما ترى في رقم البطاقة. ونحذفها عندما لا نحتاجها.');
Z(I,1,0,{an:'firecrew'},'فريق الاستجابة للحوادث مثل الإطفائيين، يتدربون قبل الحريق. ويعرفون بالضبط ماذا يفعلون عندما يحدث.');
Z(I,1,1,{an:'irsteps'},'أولاً الاستعداد. ثانياً اكتشاف الحادث وفهمه. ثالثاً احتواؤه حتى لا ينتشر. رابعاً إزالة السبب. خامساً إعادة الأنظمة للعمل. وأخيراً نتعلم الدرس.');
Z(I,1,2,{an:'contain'},'عند الإصابة نعزل الجهاز عن الشبكة أولاً. لكن لا نطفئه مباشرة، لأن الذاكرة فيها أدلة مهمة.');
Z(I,2,0,{an:'evsources'},'المحقق يجمع الأدلة من سجلات الأجهزة والتطبيقات. ومن الجدار الناري والشبكة. ثم يجمعها في نظام واحد اسمه سيم.');
Z(I,2,1,{an:'siem'},'نظام سيم يجمع آلاف السجلات من كل مكان. ويربطها ببعضها فتظهر صورة الهجوم كاملة. ثم ينبّه المحلل.');
Z(I,2,2,{an:'timesync'},'يجب أن تكون ساعة كل الأجهزة مضبوطة ومتطابقة. وإلا لن نعرف ترتيب الأحداث بدقة.');
Z(I,3,0,{an:'icecube'},'بعض الأدلة مثل مكعب الثلج: تذوب بسرعة. والذاكرة العشوائية تُمسح بمجرد إطفاء الجهاز.');
Z(I,3,1,{an:'volorder'},'نبدأ بسجلات المعالج والذاكرة المؤقتة. ثم الذاكرة العشوائية. ثم الملفات المؤقتة. ثم القرص الصلب. وأخيراً النسخ الاحتياطية والأرشيف.');
Z(I,4,0,{an:'custody'},'سلسلة الحيازة سجل مكتوب لكل من استلم الدليل ومتى ولماذا. وإذا انقطع السجل قد ترفض المحكمة الدليل.');
Z(I,4,1,{an:'forensic'},'نأخذ نسخة كاملة طبق الأصل من القرص. ونحسب بصمة الأصل والنسخة. ونستخدم جهازاً يمنع الكتابة على الأصل. ثم نحلل النسخة فقط.');
Z(I,4,2,{an:'hashmatch'},'إذا تطابقت بصمة الأصل مع بصمة النسخة، نثبت أمام المحكمة أن الدليل لم يتغير.');
Z(R,0,0,{an:'umbrella'},'الخطر هو احتمال حدوث شيء سيء مضروباً في حجم ضرره. مثل احتمال المطر: إذا كان كبيراً تأخذ مظلة.');
Z(R,0,1,{an:'alecalc'},'خسارة الحادثة الواحدة تساوي قيمة الأصل مضروبة في نسبة الضرر. ثم نضربها في عدد مرات حدوثها في السنة. فنحصل على الخسارة السنوية المتوقعة.');
Z(R,0,2,{an:'aleex'},'جهاز قيمته ألف دولار، والسرقة تخسرنا كله. ويُسرق مرتين في السنة، إذن الخسارة السنوية ألفا دولار. فإذا كانت الحماية أرخص من ذلك فهي تستحق.');
Z(R,1,0,{an:'riskopts'},'نتجنب الخطر بترك النشاط. أو ننقله لشركة تأمين. أو نخففه بالحماية. أو نقبله إذا كان صغيراً.');
Z(R,1,1,{an:'carrisk'},'عند قيادة السيارة تلبس الحزام، وهذا تخفيف. وتشتري التأمين، وهذا نقل. ولا تتجنب القيادة نهائياً.');
Z(R,1,2,{an:'residual'},'بعد كل الحماية يبقى خطر صغير اسمه الخطر المتبقي. والإدارة يجب أن تعرفه وتوافق عليه.');
Z(R,2,0,{an:'bia'},'تحليل أثر الأعمال يسأل: إذا تعطل هذا النظام، ماذا يحدث للشركة؟ وكم ساعة نستطيع أن نتحمل؟');
Z(R,2,1,{an:'rtorpo'},'آر تي أو هو أقصى وقت لعودة النظام للعمل. وآر بي أو هو أقصى كمية بيانات نتحمل ضياعها. فإذا كان ساعة، نحتاج نسخة احتياطية كل ساعة على الأقل.');
Z(R,3,0,{an:'b321'},'القاعدة الذهبية: ثلاث نسخ من بياناتك. على نوعين مختلفين من الوسائط. وواحدة منها في مكان آخر. هكذا لا يضيع شيء حتى لو احترق المكتب.');
Z(R,3,1,{an:'bktypes'},'النسخة الكاملة تأخذ كل شيء. والتزايدية تأخذ ما تغير منذ آخر نسخة، فهي سريعة. والتفاضلية تأخذ ما تغير منذ آخر نسخة كاملة.');
Z(R,3,2,{an:'restoretest'},'نسخة لم تجرب استرجاعها قد لا تعمل وقت الحاجة، فجرّب الاسترجاع بانتظام. وضد برامج الفدية احتفظ بنسخة غير متصلة بالشبكة.');
Z(R,4,1,{an:'layers'},'نضع سوراً وحراساً. ثم بطاقات دخول وبصمة. ثم غرفة ببابين لا يفتحان معاً حتى لا يدخل شخص خلف آخر. وكاميرات في كل مكان.');
Z(R,4,2,{an:'dcprotect'},'نحمي الأجهزة بمزود طاقة احتياطي. وبتبريد جيد للخوادم. وبنظام إطفاء لا يتلف الأجهزة بالماء.');
})();
