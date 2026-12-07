// ================= v3.1: وحدة «ويندوز» مشاهد مرسومة متحركة =================
const AWIN=(x,y,w,h,t,c)=>`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#eef3f4"/><rect x="${x}" y="${y}" width="${w}" height="22" rx="8" fill="${c||'#2f80ed'}"/><rect x="${x}" y="${y+14}" width="${w}" height="8" fill="${c||'#2f80ed'}"/><text x="${x+w/2}" y="${y+16}" text-anchor="middle" style="fill:#fff;font:700 11.5px Readex Pro">${t}</text></g>`;
const APER=(x,y,c,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><circle cx="0" cy="-30" r="13" fill="#f2c9a0"/><path d="M-12 -40q12-12 24 0v-4q-12-10-24 0z" fill="#3b2a20"/><path d="M-20 12v-22q0-12 20-12t20 12v22z" fill="${c||'#2f80ed'}"/></g>`;
const AKEY=(x,y,c,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><circle r="14" fill="none" stroke="${c}" stroke-width="7"/><path d="M13 0h40M40 0v12M50 0v9" stroke="${c}" stroke-width="7" stroke-linecap="round"/></g>`;
// 1) هوم أم برو
ANIM.wined=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><path d="M30 120l60-50 60 50v80h-120z" fill="#17b890"/><rect x="76" y="150" width="28" height="50" fill="#0b2422"/>${AG.t(90,226,'Home: للبيت','#fff')}</g>
<g class="on1 hl1"><rect x="214" y="60" width="110" height="140" rx="4" fill="#2f80ed"/>${[0,1,2,3].map(r=>[0,1,2].map(c=>`<rect x="${226+c*34}" y="${72+r*30}" width="18" height="18" fill="#cfe3ff"/>`).join('')).join('')}${AG.t(269,226,'Pro: للشركات','#fff')}</g>
<g class="on2 hl2"><rect x="150" y="30" width="60" height="50" rx="8" fill="#ffd166"/><path d="M164 30v-10a16 16 0 0 1 32 0v10" stroke="#ffd166" stroke-width="6" fill="none"/>${AG.t(180,64,'BitLocker','#0b2422','lb2')}${AG.t(180,104,'تشفير + شبكة الشركة','#ffd166','lb2')}</g>
</svg>`;
// 2) التثبيت النظيف: هدم وبناء
ANIM.cleaninst=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-cleaninst .old{transition:transform .9s,opacity .9s;transform-box:fill-box;transform-origin:bottom}.an-cleaninst.st0 .old{transform:scaleY(.1);opacity:.3}.an-cleaninst .new{transform:scaleY(0);transform-box:fill-box;transform-origin:bottom;transition:transform 1s .9s}.an-cleaninst.st0 .new{transform:scaleY(1)}')}
<g class="hl0"><g class="old"><path d="M40 190v-90l60-40 60 40v90z" fill="#8a9496"/><path d="M70 110l20 30-12 20M120 100l-14 40" stroke="#e5485d" stroke-width="4" fill="none"/><circle cx="100" cy="150" r="8" fill="#e5485d"/></g>${AG.t(100,220,'جهاز مصاب','#e5485d','lb2')}</g>
<path d="M175 120h20l-6-8M195 120l-6 8" stroke="#ffd166" stroke-width="4" fill="none"/>
<g class="hl0"><g class="new"><path d="M210 190v-90l60-40 60 40v90z" fill="#17b890"/><rect x="256" y="140" width="28" height="50" fill="#0b2422"/><rect x="226" y="110" width="22" height="22" fill="#cfe3ff"/><rect x="292" y="110" width="22" height="22" fill="#cfe3ff"/></g>${AG.t(270,220,'تثبيت نظيف','#17b890','lb2')}</g>
</svg>`;
// 3) مفتاح غرفة ومفتاح المبنى
ANIM.keys2=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="120" y="30" width="220" height="180" rx="6" fill="#33403f"/>${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${132+c*70}" y="${42+r*56}" width="58" height="44" rx="4" fill="${r===2&&c===0?'#17b890':'#4a5958'}" class="${r===2&&c===0?'hl0':'hl1'}"/>`).join('')).join('')}
<g class="hl0">${AKEY(40,80,'#17b890',.8)}${AG.t(52,122,'عادي: غرفتك فقط','#17b890','lb2')}</g>
<g class="on1 hl1">${AKEY(40,170,'#ffd166',.8)}${AG.t(52,212,'مسؤول: كل المبنى','#ffd166','lb2')}</g>
</svg>`;
// 4) نافذة UAC حارس
ANIM.uac=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-uac .dim{fill:#000;opacity:0;transition:opacity .5s}.an-uac.st0 .dim{opacity:.45}')}
${AWIN(10,20,200,120,'سطح المكتب','#4a5958')}<rect class="dim" x="10" y="20" width="340" height="200"/>
<g class="hl0">${AWIN(70,50,220,130,'التحكم بحساب المستخدم','#2f80ed')}<path d="M100 92l16-8 16 8v14q0 14-16 22-16-8-16-22z" fill="#ffd166"/>${AG.t(220,100,'هل تسمح لهذا البرنامج','#0b2422','lb2')}${AG.t(220,118,'بإجراء تغييرات؟','#0b2422','lb2')}
<rect x="190" y="142" width="44" height="24" rx="5" fill="#8a9496"/>${AG.t(212,159,'نعم','#fff','lb2')}<rect x="240" y="142" width="44" height="24" rx="5" fill="#2f80ed"/>${AG.t(262,159,'لا','#fff','lb2')}</g>
<g class="on1 hl1"><rect x="236" y="138" width="52" height="32" rx="8" fill="none" stroke="#17b890" stroke-width="3"/>${AG.t(180,210,'لا توافق إلا إذا كنت تعرف البرنامج','#17b890','lb2')}</g>
</svg>`;
// 5) أقل صلاحية
ANIM.leastpriv=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="20" y="40" width="150" height="140" rx="14" fill="#1d2b2a" stroke="#17b890" stroke-width="3"/>${APER(95,120,'#17b890',1.1)}${AG.t(95,166,'حساب عادي','#fff')}${AG.t(95,206,'كل يوم','#17b890')}</g>
<g class="on1 hl1"><rect x="190" y="40" width="150" height="140" rx="14" fill="#1d2b2a" stroke="#ffd166" stroke-width="3"/>${APER(265,120,'#ffd166',1.1)}<path d="M250 72l8-10 7 8 7-8 8 10z" fill="#ffd166"/>${AG.t(265,166,'مسؤول','#fff')}${AG.t(265,206,'عند الحاجة فقط','#ffd166')}</g>
</svg>`;
// 6) سطر الأوامر: الأوامر تُكتب وتظهر نتيجتها
ANIM.wincmd=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="10" y="14" width="340" height="212" rx="10" fill="#0c0c0c" stroke="#4a5958"/><rect x="10" y="14" width="340" height="20" rx="10" fill="#2b3b3a"/>
${[['dir','Documents  Photos  notes.txt'],['cd Photos','C:\\Users\\Ali\\Photos>'],['ipconfig','IPv4 Address: 192.168.1.7'],['ping 8.8.8.8','Reply from 8.8.8.8: time=21ms']].map((r,i)=>`<g class="on${i} hl${i}"><text x="20" y="${58+i*44}" direction="ltr" text-anchor="start" style="fill:#e6e6e6;font:700 13px monospace">C:\\&gt; <tspan fill="#ffd166">${r[0]}</tspan></text><text x="20" y="${76+i*44}" direction="ltr" text-anchor="start" style="fill:#7fd1a6;font:12px monospace">${r[1]}</text></g>`).join('')}
</svg>`;
// 7) صندوق العدة ومدير المهام
ANIM.toolbox=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-toolbox .lid{transform-box:fill-box;transform-origin:left bottom;transition:transform .8s}.an-toolbox.st0 .lid{transform:rotate(-28deg)}')}
<g class="hl0"><rect x="30" y="120" width="140" height="80" rx="8" fill="#e5485d"/><rect class="lid" x="30" y="100" width="140" height="24" rx="6" fill="#c23a4d"/><rect x="85" y="90" width="30" height="12" rx="4" fill="none" stroke="#c23a4d" stroke-width="5"/>${AG.t(100,226,'أدوات ويندوز','#fff','lb2')}</g>
<g class="on1 hl1">${AWIN(190,30,160,150,'مدير المهام','#4a5958')}${[['Chrome','32%'],['Word','8%'],['؟؟؟','61%']].map((r,i)=>`<text x="300" y="${76+i*26}" text-anchor="middle" style="fill:${i===2?'#e5485d':'#0b2422'};font:700 12px Readex Pro">${r[0]}</text><text x="200" y="${76+i*26}" direction="ltr" style="fill:${i===2?'#e5485d':'#0b2422'};font:700 12px monospace">${r[1]}</text>`).join('')}
<g transform="translate(206 152)">${['Ctrl','Shift','Esc'].map((k,i)=>`<rect x="${i*46}" y="0" width="40" height="20" rx="4" fill="#2b3b3a"/><text x="${i*46+20}" y="14" text-anchor="middle" style="fill:#fff;font:700 10px monospace">${k}</text>`).join('')}</g></g>
</svg>`;
// 8) ماذا ترى في الأدوات
ANIM.wintools=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${AWIN(14,30,104,110,'مدير المهام','#4a5958')}${[0,1,2].map(i=>`<rect x="24" y="${64+i*22}" width="${40+i*20}" height="12" rx="3" fill="#2f80ed"/>`).join('')}${AG.t(66,166,'ما يعمل الآن','#fff','lb2')}</g>
<g class="on1 hl1">${AWIN(128,30,104,110,'عارض الأحداث','#4a5958')}<g transform="translate(160 64)"><rect width="40" height="46" rx="6" fill="#111"/><rect x="6" y="6" width="28" height="18" rx="3" fill="#e57a00"/><circle cx="20" cy="36" r="5" fill="#e5485d"/></g>${AG.t(180,166,'الصندوق الأسود','#fff','lb2')}${AG.t(180,186,'يسجل كل ما حدث','#9fb3b1','lb2')}</g>
<g class="on2 hl2">${AWIN(242,30,104,110,'الخدمات','#4a5958')}<g transform="translate(294 92)"><circle r="20" fill="none" stroke="#8a9496" stroke-width="8" stroke-dasharray="8 5" class="spin"/><circle r="7" fill="#8a9496"/></g>${AG.t(294,166,'تعمل في الخلفية','#fff','lb2')}</g>
</svg>`;
// 9) آلة الزمن: نقطة الاستعادة
ANIM.restore=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-restore .back{transform:translateX(0);transition:transform 1.4s}.an-restore.st0 .back{transform:translateX(-170px)}')}
<path d="M30 110h300" stroke="#7fa19d" stroke-width="4"/>
<g class="hl0"><circle cx="80" cy="110" r="12" fill="#17b890"/>${AG.t(80,82,'نقطة استعادة','#17b890','lb2')}${AG.t(80,142,'الجهاز سليم','#fff','lb2')}</g>
<g><circle cx="250" cy="110" r="12" fill="#e5485d"/>${AG.t(250,82,'تحديث سيئ','#e5485d','lb2')}</g>
<g class="back hl0"><path d="M262 186a22 22 0 1 1 -7 -16" stroke="#ffd166" stroke-width="5" fill="none"/><path d="M256 160l-2 13 13-2" fill="#ffd166"/></g>
<g class="on1 hl1"><path d="M296 136h22l7 7v30h-29z" fill="#fff"/><path d="M292 132l36 44M328 132l-36 44" stroke="#e5485d" stroke-width="4"/>${AG.t(200,228,'ملفاتك الشخصية لا تُحفظ فيها','#e5485d','lb2')}</g>
</svg>`;
// 10) التحديث يرقع الثغرة
ANIM.patch=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-patch .bug{transform:translateX(0);transition:transform 1.2s}.an-patch.st0 .bug{transform:translateX(70px)}.an-patch .pt{opacity:0;transform:scale(2);transform-box:fill-box;transform-origin:center;transition:all .5s 1.2s}.an-patch.st0 .pt{opacity:1;transform:scale(1)}.an-patch.st0 .bug{opacity:.9}')}
<g class="hl0"><path d="M180 30l90 34v56c0 50-40 80-90 96-50-16-90-46-90-96v-56z" fill="#2f80ed"/><rect x="165" y="100" width="30" height="20" rx="3" fill="#0b2422"/>
<g class="pt"><rect x="156" y="94" width="48" height="32" rx="6" fill="#ffd166"/><path d="M166 104h28M166 116h28" stroke="#b38b00" stroke-width="3"/></g></g>
<g class="bug"><ellipse cx="60" cy="110" rx="18" ry="12" fill="#e5485d"/><path d="M48 100l-8-8M72 100l8-8M46 116h-10M74 116h10" stroke="#e5485d" stroke-width="3"/></g>
<g class="on1 hl1">${AG.t(180,232,'أجهزة لم تُحدّث = أغلب الاختراقات','#e5485d','lb2')}</g>
</svg>`;
// 11) فني الحاسوب مثل الطبيب
ANIM.doctor=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${APER(70,150,'#fff',1.4)}<path d="M58 140q12 26 24 0" stroke="#2f80ed" stroke-width="3" fill="none"/>
${[['يسأل','?'],['يخمّن السبب','…'],['يجرّب العلاج','✓']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="${130+i*0}" y="${30+i*62}" width="210" height="50" rx="25" fill="#1d2b2a" stroke="${['#2f80ed','#ffd166','#17b890'][i]}" stroke-width="3"/><circle cx="${158}" cy="${55+i*62}" r="16" fill="${['#2f80ed','#ffd166','#17b890'][i]}"/><text x="158" y="${61+i*62}" text-anchor="middle" style="fill:#0b2422;font:800 16px Readex Pro">${r[1]}</text>${AG.t(260,61+i*62,r[0],'#fff')}</g>`).join('')}
</svg>`;
// 12) الخطوات الست
ANIM.steps6=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${['افهم المشكلة','خمّن الأبسط','جرّب','طبّق الحل','تأكد','وثّق'].map((s,i)=>{const x=i%3,y=Math.floor(i/3),cx=300-x*120,cy=60+y*110;return `<g class="on${i} hl${i}"><circle cx="${cx}" cy="${cy}" r="28" fill="${i===5?'#ffd166':'#17b890'}"/><text x="${cx}" y="${cy+7}" text-anchor="middle" style="fill:#0b2422;font:800 20px Readex Pro">${i+1}</text>${AG.t(cx,cy+50,s,'#fff','lb2')}${x<2?`<path d="M${cx-34} ${cy}h-50" stroke="#7fa19d" stroke-width="3" stroke-dasharray="6 5"/>`:''}</g>`}).join('')}
</svg>`;
// 13) أسباب الشاشة الزرقاء
ANIM.bsodwhy=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="120" y="70" width="120" height="84" rx="6" fill="#0a5bd8"/><circle cx="146" cy="90" r="3.5" fill="#fff"/><circle cx="146" cy="104" r="3.5" fill="#fff"/><path d="M164 86q-10 11 0 22" stroke="#fff" stroke-width="3.5" fill="none"/><rect x="140" y="118" width="80" height="6" fill="#cfe3ff"/><rect x="140" y="130" width="60" height="6" fill="#cfe3ff"/><rect x="170" y="154" width="20" height="16" fill="#4a5958"/>
${[['تعريف سيئ',30,30],['ذاكرة معطوبة',250,30],['حرارة عالية',30,180],['قرص تالف',250,180]].map((r,i)=>`<g class="on${i} hl${i}"><rect x="${r[1]}" y="${r[2]}" width="90" height="40" rx="10" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/>${AG.t(r[1]+45,r[2]+25,r[0],'#fff','lb2')}<path d="M${r[1]<100?r[1]+90:r[1]} ${r[2]+20}L${r[1]<100?120:240} ${r[2]<100?80:150}" stroke="#e5485d" stroke-width="2" stroke-dasharray="5 4"/></g>`).join('')}
${AG.t(180,232,'سجّل الرمز المكتوب وابحث عنه','#ffd166','lb2 on4 hl4')}
</svg>`;
(function(){const H=SHOWS['cyber-basics~windows'];if(!H)return;
const S=(i,j,v,x)=>{if(H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
S(0,0,{an:'wined'},'نسخة هوم للبيت. ونسخة برو للشركات. والفرق المهم أمنياً أن برو فيها تشفير بيتلوكر، والانضمام لشبكة الشركة.');
S(0,1,{an:'cleaninst'},'التثبيت النظيف مثل هدم البيت المصاب، وبنائه من جديد. وهو الأفضل بعد إصابة خطيرة بفيروس.');
S(1,0,{an:'keys2'},'الحساب العادي مثل مفتاح غرفتك فقط. وحساب المسؤول مثل مفتاح كل المبنى.');
S(1,1,{an:'uac'},'هذه النافذة تسألك: هل تسمح لهذا البرنامج بالتغيير؟ إنها حارس، فلا توافق إلا إذا كنت تعرف البرنامج.');
S(1,2,{an:'leastpriv'},'القاعدة الذهبية: استخدم حساباً عادياً كل يوم. واستخدم حساب المسؤول فقط عند الحاجة.');
S(2,1,{an:'wincmd'},'ابدأ بالأمر دير لعرض الملفات. ثم سي دي للدخول إلى مجلد. وآي بي كونفيغ لمعرفة عنوان جهازك. وبينغ لفحص الاتصال بجهاز آخر.');
S(3,0,{an:'toolbox'},'ويندوز فيه صندوق عدة مخفي. وأهم أداة لك مدير المهام، تفتحه بكنترول وشفت وإسكيب.');
S(3,1,{an:'wintools'},'مدير المهام يريك ما يعمل الآن. وعارض الأحداث مثل الصندوق الأسود للطائرة، يسجل كل ما حدث. والخدمات برامج تعمل في الخلفية.');
S(4,0,{an:'restore'},'نقطة الاستعادة مثل آلة زمن للنظام، ترجعك لما قبل تحديث سيئ. لكنها لا تحفظ ملفاتك الشخصية.');
S(4,1,{an:'patch'},'التحديثات ترقع الثغرات قبل أن يدخل منها المهاجم. وأغلب الاختراقات تحدث لأجهزة لم تُحدّث.');
S(5,0,{an:'doctor'},'فني الحاسوب مثل الطبيب: يسأل أولاً. ثم يخمّن السبب. ثم يجرّب العلاج.');
S(5,1,{an:'steps6'},'افهم المشكلة واسأل ماذا تغيّر. ثم خمّن السبب الأبسط. ثم جرّب تخمينك. ثم طبّق الحل. ثم تأكد أن كل شيء يعمل. وأخيراً وثّق ما فعلت.');
S(6,1,{an:'bsodwhy'},'من أسبابها تعريف سيئ. أو ذاكرة معطوبة. أو حرارة عالية. أو قرص تالف. وسجّل الرمز المكتوب على الشاشة لتبحث عنه.');
})();
