// ================= v3.8: وحدة العتاد — شرح كل فكرة تحتاجها أسئلتها (فهم لا حفظ) + أسلوب أكثر حياة =================
ANIM.acdc=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="290" y="80" width="46" height="66" rx="8" fill="#eef3f4"/><circle cx="305" cy="104" r="5" fill="#33403f"/><circle cx="321" cy="104" r="5" fill="#33403f"/>${AG.t(313,166,'الحائط','#fff','lb2')}<path d="M190 112q10-34 20 0t20 0t20 0t20 0" stroke="#ff8c42" stroke-width="4" fill="none"/>${AG.t(230,74,'AC','#ff8c42')}${AG.t(230,160,'يتأرجح ذهاباً وإياباً','#ff8c42','lb2')}</g>
<g class="on1 hl1"><rect x="120" y="86" width="56" height="54" rx="8" fill="#2b3b3a" stroke="#ffd166" stroke-width="2.5"/>${AG.t(148,118,'PSU','#ffd166')}<path d="M30 112h84" stroke="#17b890" stroke-width="4"/>${AG.t(70,74,'DC','#17b890')}${AG.t(70,160,'هادئ ثابت','#17b890','lb2')}</g>
<g class="on2 hl2">${AG.t(180,214,'القطع تحتاج تياراً هادئاً، لا متأرجحاً','#fff','lb2')}</g>
</svg>`;
ANIM.psuconn=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="270" y="80" width="76" height="70" rx="8" fill="#2b3b3a" stroke="#7fa19d" stroke-width="2"/>${AG.t(308,120,'PSU','#ffd166')}</g>
${[['24-pin ATX','اللوحة الأم','#2f80ed',12,24],['PCIe 6+2 pin','كرت الشاشة','#e5485d',8,70],['SATA Power','الأقراص','#17b890',0,116],['Molex','الأجهزة القديمة','#9fb3b1',4,162]].map((r,i)=>`<g class="on${i} hl${i}"><path d="M270 ${115}C230 115 230 ${r[4]+20} 200 ${r[4]+20}" stroke="${r[2]}" stroke-width="3" fill="none"/>${r[3]?`<g>${[...Array(Math.min(r[3],12))].map((_,j)=>`<rect x="${150+(j%6)*8}" y="${r[4]+10+Math.floor(j/6)*9}" width="6" height="7" fill="${r[2]}"/>`).join('')}</g>`:`<rect x="150" y="${r[4]+14}" width="48" height="10" rx="2" fill="${r[2]}"/>`}<text x="80" y="${r[4]+20}" text-anchor="middle" direction="ltr" style="fill:${r[2]};font:800 12px Readex Pro">${r[0]}</text>${AG.t(80,r[4]+36,r[1],'#fff','lb2')}</g>`).join('')}
<g class="on4 hl4">${AG.t(180,226,'كل طرف بشكل مختلف حتى لا تخطئ','#ffd166','lb2')}</g>
</svg>`;
ANIM.postbeep=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-postbeep .wv{opacity:0;transition:opacity .4s}.an-postbeep.st2 .wv{opacity:1;animation:pb 1s infinite}@keyframes pb{50%{opacity:.2}}')}
<g class="hl0">${[['CPU','#ffd166'],['RAM','#2f80ed'],['GPU','#e5485d']].map((r,i)=>`<g transform="translate(${270-i*90} 70)"><rect x="-34" y="-24" width="68" height="48" rx="8" fill="#1d2b2a" stroke="${r[1]}" stroke-width="2.5"/><text x="0" y="6" text-anchor="middle" direction="ltr" style="fill:${r[1]};font:800 14px Readex Pro">${r[0]}</text></g>`).join('')}${AG.t(180,124,'POST = Power-On Self-Test','#fff','lb2')}</g>
<g class="on1 hl1"><rect x="200" y="140" width="120" height="58" rx="6" fill="#000" stroke="#556" stroke-width="3"/>${AG.t(260,174,'لا صورة','#9fb3b1','lb2')}</g>
<g class="on2 hl2"><circle cx="90" cy="186" r="22" fill="#2b3b3a" stroke="#ffd166" stroke-width="2.5"/><g class="wv">${[0,1,2].map(i=>`<path d="M${120+i*12} ${170-i*4}q10 16 0 32" stroke="#ffd166" stroke-width="3" fill="none"/>`).join('')}</g>${AG.t(90,230,'Beep codes','#ffd166','lb2')}</g>
<g class="on3 hl3"><rect x="190" y="208" width="140" height="26" rx="6" fill="#e5485d"/>${AG.t(260,226,'صفير = قطعة معطلة','#fff','lb2')}</g>
</svg>`;
ANIM.cmos=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="190" y="50" width="150" height="120" rx="8" fill="#0f5132"/><rect x="214" y="74" width="54" height="40" rx="4" fill="#2b3b3a"/>${AG.t(241,98,'CMOS','#ffd166','lb2')}<g transform="translate(300 128) scale(1.3)">${ICO.clock('#cfe3ff')}</g>${AG.t(265,192,'تحفظ الإعدادات والساعة','#fff','lb2')}</g>
<g class="on1 hl1"><circle cx="90" cy="100" r="34" fill="#cfd8dc" stroke="#7fa19d" stroke-width="4"/><text x="90" y="106" text-anchor="middle" direction="ltr" style="fill:#33403f;font:800 14px Readex Pro">CR2032</text>${AG.t(90,156,'بطارية صغيرة دائرية','#cfe3ff','lb2')}</g>
<g class="on2 hl2">${AG.t(180,214,'فرغت؟ الساعة والتاريخ يرجعان للقديم','#e5485d','lb2')}</g>
<g class="on3 hl3">${AG.t(180,234,'الحل: بدّل البطارية','#17b890','lb2')}</g>
</svg>`;
ANIM.bootord=ASTEPS(['الفحص POST','UEFI يختار القرص','Boot Loader','نواة Kernel'],2);
ANIM.gptmbr=ACARDS([['GPT','حديث مع UEFI، أكبر من 2 تيرابايت','#17b890','check'],['MBR','قديم مع BIOS، حده 2 تيرابايت','#e5485d','hourglass']]);
ANIM.threads=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${[0,1,2,3].map(i=>`<g transform="translate(${300-i*76} 80)"><circle cx="0" cy="-22" r="12" fill="#ffd166"/><rect x="-16" y="-8" width="32" height="34" rx="8" fill="#2f80ed"/>${AG.t(0,48,'Core','#cfe3ff','lb2')}</g>`).join('')}${AG.t(180,24,'كل نواة Core موظف','#fff','lb2')}</g>
<g class="on1 hl1">${[0,1,2,3].map(i=>`<g transform="translate(${300-i*76} 80)"><rect x="-30" y="0" width="14" height="18" fill="#fff"/><rect x="16" y="0" width="14" height="18" fill="#fff"/></g>`).join('')}${AG.t(180,160,'كل موظف بيدين: خيطان Threads','#ffd166','lb2')}</g>
<g class="on2 hl2">${AG.t(180,196,'التقنية اسمها Hyper-Threading','#17b890','lb2')}</g>
<g class="on3 hl3">${AG.t(180,226,'8 أنوية و16 خيطاً = 8 موظفين، لكل واحد يدان','#fff','lb2')}</g>
</svg>`;
ANIM.memhier=AROWS([['السجلات Registers','داخل المعالج: الأسرع والأصغر','#e5485d','bolt'],['الذاكرة المخبئية Cache','L1 و L2 و L3 قرب المعالج','#ff8c42','gear'],['RAM','سطح المكتب','#2f80ed','doc'],['SSD','الخزانة: أبطأ وأكبر','#17b890','lock']]);
ANIM.ddr=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['DDR4',128,'#2f80ed',60],['DDR5',110,'#17b890',150]].map((r,i)=>`<g class="on${i} hl${i}"><rect x="30" y="${r[3]}" width="300" height="44" rx="4" fill="${r[2]}"/>${[...Array(8)].map((_,j)=>`<rect x="${44+j*34}" y="${r[3]+8}" width="24" height="18" fill="#0b2422"/>`).join('')}<rect x="${360-r[1]-30}" y="${r[3]+34}" width="10" height="12" fill="#0b2422"/>${AG.t(180,r[3]-8,r[0],r[2])}</g>`).join('')}
<g class="on2 hl2"><path d="M${360-128-25} 110v28M${360-110-25} 200v20" stroke="#ffd166" stroke-width="3"/>${AG.t(180,232,'الشق في مكان مختلف: مثل مفتاح وقفله','#ffd166','lb2')}</g>
<g class="on3 hl3">${AG.t(180,30,'لا تضغط بقوة! الفتحة تنكسر','#e5485d','lb2')}</g>
</svg>`;
ANIM.ports2=ACARDS([['USB-C','صغير، يدخل بأي اتجاه','#2f80ed','bolt'],['3.5mm','منفذ السماعات','#ffd166','wave']]);
ANIM.ducky=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="250" y="44" width="80" height="34" rx="8" fill="#ffd166"/><rect x="226" y="52" width="26" height="18" rx="2" fill="#9fb3b1"/>${AG.t(290,104,'Rubber Ducky','#ffd166','lb2')}</g>
<g class="on1 hl1"><rect x="110" y="40" width="104" height="40" rx="6" fill="#2b3b3a" stroke="#cfe3ff" stroke-width="2"/>${[...Array(12)].map((_,j)=>`<rect x="${116+(j%6)*16}" y="${46+Math.floor(j/6)*16}" width="12" height="12" rx="2" fill="#cfe3ff"/>`).join('')}${AG.t(162,104,'يظنها لوحة مفاتيح','#fff','lb2')}</g>
<g class="on2 hl2"><rect x="20" y="30" width="72" height="80" rx="6" fill="#0b0f0f" stroke="#e5485d" stroke-width="2"/>${[0,1,2,3].map(j=>`<rect x="28" y="${42+j*15}" width="${30+((j*17)%28)}" height="6" fill="#e5485d"/>`).join('')}${AG.t(180,150,'تكتب أوامر خبيثة وحدها بسرعة خارقة','#e5485d','lb2')}</g>
<g class="on3 hl3">${AG.t(180,206,'لا توصل أي جهاز USB مجهول','#17b890','lb2')}</g>
</svg>`;
(function(){const K='cyber-basics~hw',S=SHOWS[K];if(!S)return;
 const X=(i,j,x)=>{if(S[i]&&S[i].sc[j])S[i].sc[j].x=x};
 const INS=(i,pos,t,an,x)=>{if(S[i])S[i].sc.splice(pos,0,{t,v:{an},x})};
 // الطاقة: AC و DC بالفهم، ثم الموصلات
 S[2].sc[1].v={an:'acdc'};X(2,1,'الحائط يعطي تياراً متردداً يتأرجح ذهاباً وإياباً، واسمه AC. فيحوّله مزود الطاقة (PSU) إلى تيار مستمر هادئ ثابت، اسمه DC. لماذا؟ لأن القطع الإلكترونية الحساسة تحتاج تياراً هادئاً، والتيار المتأرجح يتلفها.');
 INS(2,2,'موصلات الكهرباء','psuconn','من مزود الطاقة تخرج أسلاك بأطراف مختلفة، أكبرها طرف 24-pin ATX، فيه أربعة وعشرون دبوساً، ويغذي اللوحة الأم كلها. وطرف PCIe 6+2 pin يغذي كرت الشاشة القوي. وطرف SATA Power المسطح يغذي الأقراص. وطرف Molex القديم نراه في الأجهزة القديمة فقط. ولكل هذه الأشكال سبب واحد: حتى لا تضع الطرف الخطأ في القطعة الخطأ!');
 // الإقلاع: POST وأصوات التنبيه و CMOS وترتيب الإقلاع
 INS(5,1,'الفحص الذاتي POST','postbeep','هذا الفحص السريع عند التشغيل اسمه POST، أي الفحص الذاتي. لكن ماذا لو كانت الشاشة هي المعطلة، فلا يستطيع أن يكتب لك شيئاً؟ عندها يصفر بنمط معين اسمه Beep codes، وكل نمط يدل على قطعة. إذن صفير بلا صورة يعني: عندي قطعة معطلة، مثل الذاكرة أو كرت الشاشة.');
 INS(5,2,'بطارية CMOS','cmos','الجهاز يحفظ الساعة وإعداداته وهو مطفأ في ذاكرة صغيرة على اللوحة الأم اسمها CMOS. وتبقى حية بفضل بطارية صغيرة دائرية. فإذا فرغت، ترجع الساعة والتاريخ لقيمة قديمة في كل تشغيل. والحل بسيط جداً: نبدّل البطارية.');
 INS(5,3,'ترتيب الإقلاع','bootord','أولاً يجري الفحص POST. ثانياً يختار UEFI قرص الإقلاع. ثالثاً يعمل محمّل الإقلاع Boot Loader. رابعاً يُحمّل قلب النظام، واسمه نواة النظام Kernel.');
 INS(5,4,'جدول الأقسام','gptmbr','و UEFI الحديث يقرأ القرص بجدول أقسام حديث اسمه GPT، ويدعم أقراصاً أكبر من 2 تيرابايت. أما BIOS القديم فيستخدم MBR، وحده الأقصى 2 تيرابايت.');
 // المعالج: Core و Threads و GHz
 const c=S[6].sc.findIndex(s=>/الجيجاهيرتز/.test(s.x));if(c>=0)X(6,c,'الجيجاهيرتز GHz تعني كم خطوة ينفذ المعالج (CPU) في الثانية. والنواة Core مثل موظف واحد ينجز المهام واحدة بعد واحدة. ومعالج بثماني أنوية يعني ثمانية موظفين يعملون معاً، فتنتهي المهام أسرع.');
 INS(6,c>=0?c+1:3,'الأنوية والخيوط','threads','تذكّر: كل نواة Core موظف. وبعض المعالجات تعطي كل موظف يدين، فيتعامل مع مهمتين متداخلتين، وكل مهمة اسمها خيط Thread. وهذه التقنية اسمها Hyper-Threading. فمعالج بثماني أنوية وستة عشر خيطاً يعني ثمانية موظفين، لكل واحد يدان.');
 // الذاكرة: الطبقات وأجيال DDR
 INS(7,3,'من الأسرع؟','memhier','أسرع مكان يأخذ منه المعالج ليس RAM، بل السجلات Registers داخل المعالج نفسه، مثل ورقة في يد الموظف. ثم الذاكرة المخبئية Cache، مثل درج المكتب، وطبقاتها L1 و L2 و L3. ثم RAM، سطح المكتب. ثم SSD، الخزانة البعيدة: أبطأ لكنها أكبر.');
 INS(7,4,'أجيال الذاكرة','ddr','شرائح RAM أجيال، مثل DDR4. والأحدث منها DDR5. ولكل جيل شق صغير في مكان مختلف، مثل مفتاح لا يدخل إلا قفله. فلا تدخل DDR5 في فتحة DDR4 أبداً، ولا تضغط بقوة لأن الفتحة تنكسر!');
 // المنافذ: USB-C و 3.5mm، ثم خطر Rubber Ducky
 INS(8,3,'منافذ أخرى','ports2','ومنفذ USB-C الصغير الحديث يدخل بأي اتجاه، وينقل البيانات والشحن. ومنفذ الصوت 3.5mm هو الذي توصل به السماعات.');
 INS(8,4,'فلاشة ليست فلاشة','ducky','انتبه لهذه الأداة، اسمها Rubber Ducky، وتبدو مثل فلاشة عادية. لكن عندما توصلها، يظنها الحاسوب لوحة مفاتيح! فتكتب أوامر خبيثة وحدها بسرعة خارقة. لهذا لا توصل أبداً أي جهاز USB مجهول.');
})();
