// ================= v3.0: وحدة «التخزين» مشاهد مرسومة متحركة بدل الرموز =================
const AS=(css)=>`<style>${css}</style>`;
const ADISK=(x,y,w,h,c,lbl)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c||'#2b3b3a'}" stroke="#7fa19d" stroke-width="2"/><circle cx="${x+w/2}" cy="${y+h/2-6}" r="${Math.min(w,h)*.28}" fill="#9fb3b1"/><circle cx="${x+w/2}" cy="${y+h/2-6}" r="4" fill="#2b3b3a"/>${lbl?`<text x="${x+w/2}" y="${y+h-8}" text-anchor="middle" class="lb2" style="fill:#fff">${lbl}</text>`:''}</g>`;
// 1) القرص الصلب: الذراع ينتظر الدوران
ANIM.hddseek=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-hddseek .plat{transform-box:fill-box;transform-origin:center;animation:anspin 2.4s linear infinite}.an-hddseek .arm{transform-origin:292px 52px;animation:hdarm 2.6s ease-in-out infinite}@keyframes hdarm{0%,100%{transform:rotate(0)}45%,60%{transform:rotate(-26deg)}}.an-hddseek .sand{animation:hdsand 1.6s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes hdsand{to{transform:rotate(180deg)}}')}
<rect x="40" y="18" width="250" height="206" rx="14" fill="#c9cfd1" stroke="#8a9496" stroke-width="3"/>
<g class="hl0"><g class="plat"><circle cx="150" cy="120" r="88" fill="url(#hdP)"/><circle cx="150" cy="120" r="60" fill="none" stroke="#fff" stroke-opacity=".25"/><circle cx="150" cy="120" r="36" fill="none" stroke="#fff" stroke-opacity=".25"/><rect x="146" y="34" width="8" height="18" fill="#ffd166"/></g><circle cx="150" cy="120" r="14" fill="#6c7a7c"/></g>
<defs><radialGradient id="hdP"><stop offset="0" stop-color="#eef3f4"/><stop offset=".6" stop-color="#aab6b9"/><stop offset="1" stop-color="#e3e9ea"/></radialGradient></defs>
<g class="arm hl0"><circle cx="292" cy="52" r="14" fill="#56616a"/><path d="M292 52L200 140" stroke="#3d464d" stroke-width="9" stroke-linecap="round"/><rect x="190" y="134" width="16" height="10" rx="2" fill="#e5485d"/></g>
<g class="on1"><rect x="300" y="150" width="50" height="70" rx="10" fill="#0b2422" stroke="#ffd166" stroke-width="2"/><g class="sand"><path d="M313 162h24l-12 14zM313 206h24l-12 -14z" fill="#ffd166"/></g></g>
${AG.t(325,140,'انتظار','#ffd166','lb2 on1')}
</svg>`;
// 2) ميزاته وعيبه
ANIM.hddpro=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-hddpro.st1 .shake{animation:hdshake .25s linear infinite}@keyframes hdshake{0%,100%{transform:translateX(0)}50%{transform:translateX(5px)}}.an-hddpro .crack{stroke-dasharray:80;stroke-dashoffset:80;transition:stroke-dashoffset .8s .5s}.an-hddpro.st1 .crack{stroke-dashoffset:0}')}
<g class="hl0"><rect x="22" y="40" width="96" height="70" rx="12" fill="#17b890"/><text x="70" y="86" text-anchor="middle" style="fill:#fff;font:800 30px Readex Pro">$</text>${AG.t(70,130,'رخيص','#fff')}</g>
<g class="hl0"><rect x="134" y="30" width="96" height="90" rx="10" fill="#2f80ed"/><path d="M146 52h72M146 72h72M146 92h72" stroke="#fff" stroke-opacity=".5" stroke-width="6"/>${AG.t(182,140,'مساحة كبيرة','#fff')}</g>
<g class="on1 hl1"><g class="shake">${ADISK(250,40,86,90,'#556','HDD')}</g><path class="crack" d="M270 60l18 18-10 10 20 22" stroke="#e5485d" stroke-width="4" fill="none"/>
<path d="M300 150l-14 30h10l-6 26 22-36h-11l9-20z" fill="#ffd166"/>${AG.t(293,228,'الضربة تتلفه','#ffd166','lb2')}</g>
</svg>`;
// 3) ثلاث سرعات: زحام، طريق سريع، طائرة
ANIM.speed3=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-speed3 .car{transform-box:fill-box}.an-speed3.st0 .c0{animation:sp0 6s linear infinite}.an-speed3.st1 .c1{animation:sp1 1.8s linear infinite}.an-speed3.st2 .c2{animation:sp2 .9s linear infinite}@keyframes sp0{from{transform:translateX(0)}to{transform:translateX(-60px)}}@keyframes sp1{from{transform:translateX(0)}to{transform:translateX(-300px)}}@keyframes sp2{from{transform:translateX(0)}to{transform:translateX(-340px)}}')}
<g class="hl0"><rect x="0" y="22" width="360" height="56" fill="#33403f"/><path d="M0 50h360" stroke="#ffd166" stroke-dasharray="14 12" stroke-width="2"/>
${[0,1,2,3].map(i=>`<rect x="${70+i*62}" y="32" width="40" height="18" rx="5" fill="#8a9496"/>`).join('')}<g class="car c0"><rect x="300" y="54" width="44" height="18" rx="5" fill="#e5485d"/></g>${AG.t(40,72,'HDD','#fff','lb2')}</g>
<g class="hl1"><rect x="0" y="94" width="360" height="56" fill="#3b4a49"/><path d="M0 122h360" stroke="#fff" stroke-dasharray="20 14" stroke-width="2"/><g class="car c1"><rect x="310" y="126" width="44" height="18" rx="5" fill="#17b890"/></g>${AG.t(40,116,'SSD','#fff','lb2')}</g>
<g class="hl2"><rect x="0" y="166" width="360" height="62" fill="#1f5f8b"/><g class="car c2"><path transform="translate(610 0) scale(-1 1)" d="M330 196l-34 -6-10-16h-8l6 18-20 2-8-8h-6l4 12-4 12h6l8-8 20 2-6 18h8l10-16 34-6z" fill="#fff"/></g>${AG.t(40,190,'NVMe','#fff','lb2')}</g>
</svg>`;
// 4) تقسيم الأرض ثم القرص
ANIM.parts=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0 off1"><rect x="40" y="30" width="280" height="150" rx="6" fill="#5b8c3e"/><path d="M150 30v150M240 30v150M240 110h80" stroke="#fff" stroke-width="4" stroke-dasharray="10 6"/>${AG.t(95,112,'بيت','#fff')}${AG.t(195,75,'حديقة','#fff')}${AG.t(285,150,'مخزن','#fff')}</g>
<g class="on1 hl1"><rect x="30" y="70" width="300" height="70" rx="10" fill="#1d2b2a" stroke="#7fa19d" stroke-width="2"/><rect x="36" y="76" width="30" height="58" rx="4" fill="#ffd166"/><rect x="70" y="76" width="110" height="58" rx="4" fill="#2f80ed"/><rect x="184" y="76" width="140" height="58" rx="4" fill="#17b890"/>
${AG.t(51,160,'الخريطة','#ffd166','lb2')}${AG.t(125,110,'قسم C','#fff')}${AG.t(254,110,'قسم D','#fff')}${AG.t(180,200,'جدول الأقسام يحدد حدود كل قسم','#fff','lb2')}</g>
</svg>`;
// 5) MBR مقابل GPT
ANIM.mbrgpt=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${AG.t(180,30,'MBR قديم','#fff')}<rect x="20" y="42" width="320" height="50" rx="8" fill="#1d2b2a" stroke="#7fa19d"/><rect x="24" y="46" width="26" height="42" rx="3" fill="#ffd166"/>${[0,1,2,3].map(i=>`<rect x="${54+i*60}" y="46" width="56" height="42" rx="3" fill="#2f80ed"/>`).join('')}<rect x="296" y="46" width="40" height="42" rx="3" fill="#33403f"/>${AG.t(316,74,'×','#e5485d')}${AG.t(150,110,'4 أقسام فقط وحتى 2 تيرابايت','#9fb3b1','lb2')}</g>
<g class="on1 hl1">${AG.t(180,140,'GPT حديث','#fff')}<rect x="20" y="152" width="320" height="50" rx="8" fill="#1d2b2a" stroke="#7fa19d"/><rect x="24" y="156" width="26" height="42" rx="3" fill="#ffd166"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${54+i*36}" y="156" width="32" height="42" rx="3" fill="#17b890"/>`).join('')}<rect x="310" y="156" width="26" height="42" rx="3" fill="#ffd166"/>
<path d="M323 204v8" stroke="#ffd166" stroke-width="3"/><text x="250" y="228" text-anchor="middle" class="lb2" style="fill:#ffd166">في آخره نسخة احتياطية للخريطة</text></g>
</svg>`;
// 6) الأقراص كفريق
ANIM.raid=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[0,1,2].map(i=>`<g class="mv0 hl0" style="--a:translate(${(i-1)*70}px,0);--b:translate(0,0);transition:transform 1s"><g transform="translate(${70+i*80} 60)">${ADISK(0,0,70,90,'#2b3b3a','قرص '+(i+1))}</g></g>`).join('')}
<g class="on0 hl0"><rect x="56" y="40" width="248" height="130" rx="16" fill="none" stroke="#ffd166" stroke-width="3" stroke-dasharray="10 8"/>${AG.t(180,200,'فريق واحد: سرعة أو حماية','#ffd166')}</g>
</svg>`;
// 7) RAID 0 و 1 و 5
ANIM.raidlv=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-raidlv .x0{opacity:0;transition:opacity .4s 1s}.an-raidlv.st0 .x0{opacity:1}.an-raidlv .lost{transition:opacity .4s 1.2s}.an-raidlv.st0 .lost{opacity:.15}')}
<g class="hl0">${AG.t(60,24,'RAID 0','#fff','lb2')}<rect x="16" y="34" width="40" height="70" rx="6" fill="#2b3b3a"/><rect x="62" y="34" width="40" height="70" rx="6" fill="#2b3b3a"/><g class="lost">${[0,1,2].map(i=>`<rect x="22" y="${40+i*20}" width="28" height="14" fill="#2f80ed"/><rect x="68" y="${40+i*20}" width="28" height="14" fill="#9b5de5"/>`).join('')}</g><path class="x0" d="M60 34l46 70M106 34l-46 70" stroke="#e5485d" stroke-width="5"/>${AG.t(60,124,'سريع بلا حماية','#9fb3b1','lb2')}</g>
<g class="on1 hl1">${AG.t(180,24,'RAID 1','#fff','lb2')}<rect x="136" y="34" width="40" height="70" rx="6" fill="#2b3b3a"/><rect x="184" y="34" width="40" height="70" rx="6" fill="#2b3b3a"/>${[0,1,2].map(i=>`<rect x="142" y="${40+i*20}" width="28" height="14" fill="#17b890"/><rect x="190" y="${40+i*20}" width="28" height="14" fill="#17b890"/>`).join('')}${AG.t(180,124,'نسخة طبق الأصل','#9fb3b1','lb2')}</g>
<g class="on2 hl2">${AG.t(300,24,'RAID 5','#fff','lb2')}${[0,1,2].map(d=>`<rect x="${252+d*34}" y="34" width="30" height="70" rx="6" fill="#2b3b3a"/>${[0,1,2].map(r=>`<rect x="${256+d*34}" y="${40+r*20}" width="22" height="14" fill="${(r+d)%3===2?'#ffd166':'#2f80ed'}"/>`).join('')}`).join('')}${AG.t(300,124,'سرعة + حماية','#9fb3b1','lb2')}
<rect x="230" y="150" width="14" height="14" fill="#ffd166"/>${AG.t(300,162,'معلومة تعويض','#ffd166','lb2')}</g>
</svg>`;
// 8) RAID ليس نسخة احتياطية
ANIM.raidnobk=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-raidnobk .f{transition:opacity .5s .6s}.an-raidnobk.st1 .f{opacity:0}')}
<g class="hl0"><rect x="20" y="40" width="70" height="100" rx="8" fill="#2b3b3a"/><rect x="100" y="40" width="70" height="100" rx="8" fill="#2b3b3a"/>
<g class="f"><path d="M38 60h26l8 8v40h-34z" fill="#fff"/><path d="M118 60h26l8 8v40h-34z" fill="#fff"/></g>${AG.t(95,160,'RAID 1','#fff','lb2')}</g>
<g class="on1 hl1">${AG.t(95,26,'حذف بالخطأ','#e5485d')}<path d="M54 58l34 50M88 58l-34 50M134 58l34 50M168 58l-34 50" stroke="#e5485d" stroke-width="4" class="f2"/></g>
<g class="on1 hl1"><rect x="236" y="40" width="96" height="100" rx="10" fill="#17b890"/><path d="M266 64h26l8 8v40h-34z" fill="#fff"/>${AG.t(284,166,'نسخة احتياطية منفصلة','#fff','lb2')}${AG.t(284,188,'الملف ما زال هنا','#17b890','lb2')}</g>
</svg>`;
// 9) نظام الملفات كفهرس مكتبة
ANIM.fsindex=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="20" y="30" width="130" height="170" rx="10" fill="#f3e6c8"/>${AG.t(85,56,'الفهرس','#0b2422')}
${['الاسم: صورة.jpg','الحجم: 2 ميغا','يبدأ: مربع 8','يقرأه: علي'].map((s,i)=>`<text x="85" y="${88+i*28}" text-anchor="middle" style="fill:#0b2422;font:600 12px Readex Pro">${s}</text>`).join('')}</g>
<g>${[...Array(16)].map((_,i)=>`<rect x="${180+(i%4)*42}" y="${40+Math.floor(i/4)*42}" width="36" height="36" rx="5" fill="${[7,8,13].includes(i)?'#ffd166':'#2b3b3a'}" class="${[7,8,13].includes(i)?'hl0':''}"/>`).join('')}</g>
<path class="fl0" d="M150 146C170 146 190 96 300 96" stroke="#ffd166" stroke-width="3" fill="none" stroke-dasharray="8 6"/>
${AG.t(260,222,'القرص: الملف مخزن في مربعات','#9fb3b1','lb2')}
</svg>`;
// 10) أنظمة الملفات الأربعة
ANIM.fslist=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['NTFS','ويندوز','#2f80ed'],['FAT32','الأجهزة القديمة','#8a9496'],['exFAT','الفلاشات','#17b890'],['ext4','لينكس','#ffd166']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="${i%2?190:20}" y="${i<2?26:128}" width="150" height="88" rx="14" fill="#1d2b2a" stroke="${r[2]}" stroke-width="3"/><text x="${(i%2?190:20)+75}" y="${(i<2?26:128)+40}" text-anchor="middle" style="fill:${r[2]};font:800 22px Readex Pro">${r[0]}</text>${AG.t((i%2?190:20)+75,(i<2?26:128)+70,r[1],'#fff','lb2')}</g>`).join('')}
</svg>`;
// 11) الحذف لا يمسح فعلاً
ANIM.undel=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-undel .ptr{transition:opacity .5s}.an-undel.st0 .ptr{opacity:.3}.an-undel .mag{transform:translate(0,0);transition:transform 1.2s}.an-undel.st1 .mag{transform:translate(-120px,0)}')}
<rect x="20" y="30" width="120" height="60" rx="8" fill="#f3e6c8"/>${AG.t(80,56,'الفهرس','#0b2422','lb2')}<g class="ptr"><text x="80" y="78" text-anchor="middle" style="fill:#0b2422;font:600 12px Readex Pro">سر.txt ← مربع 3</text></g>
<g class="on0"><path d="M30 74h100" stroke="#e5485d" stroke-width="3"/></g>
<g class="hl0 hl1">${[0,1,2,3,4,5].map(i=>`<rect x="${30+i*52}" y="130" width="44" height="44" rx="6" fill="${i===2||i===3?'#ffd166':'#2b3b3a'}"/>`).join('')}${AG.t(160,200,'البيانات ما زالت على القرص','#ffd166','lb2 on0')}</g>
<g class="on1 mag"><g transform="translate(250 100)"><circle r="26" fill="none" stroke="#fff" stroke-width="5"/><path d="M18 18l22 22" stroke="#fff" stroke-width="7" stroke-linecap="round"/></g></g>
${AG.t(270,230,'أدوات الاسترجاع تجدها','#fff','lb2 on1')}
</svg>`;
// 12) قبل بيع الجهاز
ANIM.wipe=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-wipe .zero{opacity:0;transition:opacity .3s}.an-wipe.st0 .zero{opacity:1}.an-wipe .key{transition:transform 1s,opacity 1s .6s}.an-wipe.st1 .key{transform:translate(30px,40px) rotate(40deg);opacity:0}.an-wipe .shr{transform:scaleY(1);transform-box:fill-box;transform-origin:bottom;transition:transform 1.2s}.an-wipe.st2 .shr{transform:scaleY(.15)}')}
<g class="hl0"><rect x="14" y="40" width="104" height="120" rx="12" fill="#1d2b2a" stroke="#7fa19d" stroke-width="2"/>${[0,1,2].map(r=>`<text x="66" y="${84+r*26}" text-anchor="middle" class="zero" style="fill:#17b890;font:700 16px monospace">0000000</text>`).join('')}${AG.t(66,184,'مسح آمن','#fff','lb2')}</g>
<g class="on1 hl1"><rect x="128" y="40" width="104" height="120" rx="12" fill="#1d2b2a" stroke="#7fa19d" stroke-width="2"/><rect x="160" y="80" width="40" height="34" rx="6" fill="#ffd166"/><path d="M168 80v-10a12 12 0 0 1 24 0v10" stroke="#ffd166" stroke-width="5" fill="none"/><g class="key"><circle cx="180" cy="138" r="8" fill="#fff"/><rect x="186" y="135" width="22" height="6" fill="#fff"/></g>${AG.t(180,184,'شفّر واحذف المفتاح','#fff','lb2')}</g>
<g class="on2 hl2"><rect x="242" y="40" width="104" height="120" rx="12" fill="#1d2b2a" stroke="#7fa19d" stroke-width="2"/><g class="shr">${ADISK(262,52,64,80,'#556','')}</g><path d="M252 136h84" stroke="#e5485d" stroke-width="5"/>${[0,1,2,3,4].map(i=>`<rect x="${258+i*16}" y="142" width="6" height="16" fill="#8a9496"/>`).join('')}${AG.t(294,184,'إتلاف','#fff','lb2')}</g>
</svg>`;
// السكربتات: كل جملة تقابل جزءاً يضيء
(function(){const H=SHOWS['cyber-basics~storage'];if(!H)return;
const S=(i,j,v,x)=>{if(H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
S(0,1,{an:'hddseek'},'الأقراص تدور، والذراع يجب أن يتحرك حتى يصل إلى المكان الصحيح. هذا الانتظار يجعله أبطأ من الأقراص الحديثة.');
S(0,2,{an:'hddpro'},'ميزته أنه رخيص ومساحته كبيرة جداً. لكن انتبه: الضربة وهو يعمل قد تتلفه.');
S(1,1,{an:'speed3'},'فكّر هكذا: القرص الصلب سيارة في زحام. والـ إس إس دي سيارة على طريق سريع. والـ إن في إم إي طائرة تطير فوق الجميع.');
S(2,0,{an:'parts'},'قبل أن تبني بيتاً تقسم الأرض إلى أجزاء. كذلك القرص: نقسمه إلى أقسام، والخريطة اسمها جدول الأقسام.');
S(2,1,{an:'mbrgpt'},'الطريقة القديمة إم بي آر محدودة بأربعة أقسام. والحديثة جي بي تي أقوى، وتحفظ نسخة احتياطية من الخريطة في آخر القرص.');
S(3,0,{an:'raid'},'رايد يعني أن نجمع عدة أقراص لتعمل كفريق واحد، إما لسرعة أكبر، أو لحماية من التعطل.');
S(3,1,{an:'raidlv'},'رايد صفر سريع، لكن إذا تعطل قرص ضاع كل شيء. رايد واحد يكرر البيانات على قرصين. رايد خمسة يجمع السرعة والحماية معاً.');
S(3,2,{an:'raidnobk'},'مهم: رايد لا يغني عن النسخ الاحتياطي أبداً. إذا حذفت ملفاً بالخطأ، يُحذف من كل الأقراص معاً، وتنقذك النسخة الاحتياطية المنفصلة.');
S(4,0,{an:'fsindex'},'نظام الملفات مثل فهرس المكتبة: يعرف أين يبدأ كل ملف، واسمه، وحجمه، ومن يحق له قراءته.');
S(4,1,{an:'fslist'},'إن تي إف إس لنظام ويندوز. وفات ثلاثين للأجهزة القديمة. وإكس فات للفلاشات الحديثة. وإكس تي فور لنظام لينكس.');
S(5,1,{an:'undel'},'عندما تحذف ملفاً، تختفي إشارته من الفهرس فقط. والبيانات تبقى على القرص، وأدوات الاسترجاع تستطيع إرجاعها.');
S(5,2,{an:'wipe'},'قبل بيع جهازك امسحه بأداة مسح آمن تكتب فوقه أصفاراً. أو شفّره ثم احذف المفتاح نهائياً. والأقراص شديدة السرية تُتلف تماماً.');
})();
