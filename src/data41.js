// ================= v3.4: وحدة «التشفير» مشاهد مرسومة متحركة =================
const ABOXT=(x,y,w,h,c,t,mono)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle" direction="ltr" style="fill:${c};font:700 ${mono?'13px monospace':'13px Readex Pro'}">${t}</text>`;
const AARR=(x1,x2,y,c,cl)=>`<g class="${cl||''}"><path d="M${x1} ${y}H${x2}" stroke="${c||'#ffd166'}" stroke-width="3" stroke-dasharray="6 5"/><path d="M${x2} ${y}l${x2<x1?8:-8} -6v12z" fill="${c||'#ffd166'}"/></g>`;
ANIM.plaincipher=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(300 60) scale(1.6)">${ICO.mail('#cfe3ff')}</g><rect x="230" y="100" width="120" height="40" rx="8" fill="#f3e6c8"/><text x="290" y="125" text-anchor="middle" style="fill:#0b2422;font:700 13px Readex Pro">نلتقي الساعة 5</text>${AG.t(290,160,'نص واضح','#fff','lb2')}</g>
<g class="on1 hl1">${AARR(222,150,120)}<g transform="translate(186 96) scale(.8)">${ICO.lock('#ffd166')}</g><rect x="10" y="100" width="130" height="40" rx="8" fill="#0c0c0c" stroke="#17b890"/><text x="75" y="125" text-anchor="middle" direction="ltr" style="fill:#17b890;font:700 13px monospace">k9#Xq!2@vR</text>${AG.t(75,160,'نص مشفّر','#17b890','lb2')}</g>
<g class="on2 hl2"><g transform="translate(75 200) scale(1.1)">${ICO.person('#e5485d')}</g><text x="110" y="196" style="fill:#e5485d;font:800 22px Readex Pro">؟</text>${AG.t(240,206,'من يسرقها لا يفهم شيئاً','#e5485d','lb2')}</g>
</svg>`;
ANIM.algokey=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="210" y="50" width="120" height="100" rx="14" fill="#8a9496"/><path d="M236 50v-20a34 34 0 0 1 68 0v20" stroke="#8a9496" stroke-width="12" fill="none"/>${[0,1,2].map(i=>`<circle cx="${245+i*25}" cy="100" r="9" fill="#33403f"/>`).join('')}${AG.t(270,176,'الخوارزمية = تصميم القفل','#fff','lb2')}${AG.t(270,196,'معروفة للجميع','#9fb3b1','lb2')}</g>
<g class="on1 hl1"><g transform="translate(90 100) scale(2.4)">${ICO.key('#ffd166')}</g>${AG.t(90,176,'المفتاح = السر','#ffd166','lb2')}${AG.t(90,196,'القوة في سريته وطوله','#9fb3b1','lb2')}</g>
</svg>`;
ANIM.cia3=ACARDS([['السرية','لا يقرؤها غيرك','#2f80ed','lock'],['السلامة','لم يغيرها أحد','#17b890','fp'],['عدم الإنكار','المرسل لا ينكر','#ffd166','sign']]);
ANIM.symkey=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(300 90) scale(1.6)">${ICO.person('#2f80ed')}</g><g transform="translate(60 90) scale(1.6)">${ICO.person('#17b890')}</g><g transform="translate(290 150)">${ICO.key('#ffd166')}</g><g transform="translate(70 150)">${ICO.key('#ffd166')}</g><g transform="translate(180 96) scale(1.4)">${ICO.lock('#ffd166')}</g>${AG.t(180,140,'مفتاح واحد يقفل ويفتح','#ffd166','lb2')}</g>
<g class="on1 hl1"><rect x="130" y="176" width="100" height="34" rx="8" fill="#17b890"/><text x="180" y="198" text-anchor="middle" style="fill:#0b2422;font:800 15px monospace">AES</text>${AG.t(180,228,'سريع جداً','#17b890','lb2')}</g>
</svg>`;
ANIM.keyrisk=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-keyrisk .kk{transform:translateX(0);transition:transform 1.8s}.an-keyrisk.st0 .kk{transform:translateX(-120px)}')}
<g class="hl0"><g transform="translate(320 110) scale(1.4)">${ICO.person('#2f80ed')}</g><g transform="translate(40 110) scale(1.4)">${ICO.person('#17b890')}</g><path d="M70 120h220" stroke="#4a5958" stroke-width="3" stroke-dasharray="6 6"/><g transform="translate(180 170) scale(1.4)">${ICO.person('#e5485d')}</g><g transform="translate(180 150) scale(1.2)">${ICO.eye('#e5485d')}</g><g class="kk"><g transform="translate(270 112)">${ICO.key('#ffd166')}</g></g>${AG.t(180,40,'كيف يصل المفتاح دون أن يُسرق؟','#ffd166','lb2')}</g>
</svg>`;
ANIM.pubpriv=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-pubpriv .lt{transform:translateY(-40px);opacity:0;transition:all 1s}.an-pubpriv.st1 .lt{transform:translateY(0);opacity:1}')}
<g class="hl0"><text x="180" y="34" text-anchor="middle" style="fill:#fff;font:700 14px Readex Pro">مفتاحان</text></g>
<g class="on1 hl1"><rect x="120" y="70" width="120" height="110" rx="8" fill="#2f80ed"/><rect x="146" y="90" width="68" height="10" rx="5" fill="#0b2422"/><g class="lt"><rect x="160" y="54" width="40" height="28" fill="#fff"/></g>${AG.t(180,140,'العام: أي أحد','#fff','lb2')}${AG.t(180,158,'يضع رسالة','#fff','lb2')}</g>
<g class="on2 hl2"><g transform="translate(60 120) scale(1.8)">${ICO.key('#ffd166')}</g>${AG.t(66,170,'الخاص: معك وحدك','#ffd166','lb2')}${AG.t(66,188,'يفتح الصندوق','#ffd166','lb2')}</g>
<g class="on3 hl3"><rect x="270" y="190" width="80" height="30" rx="8" fill="#9b5de5"/><text x="310" y="210" text-anchor="middle" style="fill:#fff;font:800 14px monospace">RSA</text></g>
</svg>`;
ANIM.hybrid=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="14" y="30" width="332" height="60" rx="12" fill="#1d2b2a" stroke="#9b5de5" stroke-width="2.5"/><g transform="translate(316 60)">${ICO.key('#9b5de5')}</g>${AG.t(200,56,'غير المتماثل: يرسل المفتاح','#fff','lb2')}${AG.t(200,76,'بأمان','#9b5de5','lb2')}</g>
<g class="on1 hl1"><rect x="14" y="100" width="332" height="60" rx="12" fill="#1d2b2a" stroke="#17b890" stroke-width="2.5"/><g transform="translate(316 130)">${ICO.bolt('#17b890')}</g>${AG.t(200,126,'المتماثل: يشفّر البيانات','#fff','lb2')}${AG.t(200,146,'بسرعة','#17b890','lb2')}</g>
<g class="on2 hl2"><rect x="60" y="176" width="240" height="44" rx="22" fill="#2b3b3a"/><g transform="translate(96 198) scale(.6)">${ICO.lock('#17b890')}</g><text x="200" y="204" text-anchor="middle" direction="ltr" style="fill:#fff;font:700 13px monospace">https://bank.com</text></g>
</svg>`;
ANIM.hashfp=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(300 70) scale(1.4)">${ICO.doc('#cfe3ff')}</g>${AARR(270,200,70)}<g transform="translate(160 70) scale(1.6)">${ICO.fp('#ffd166')}</g><text x="70" y="76" text-anchor="middle" direction="ltr" style="fill:#ffd166;font:700 12px monospace">9f2c…a71b</text>${AG.t(180,124,'بصمة ثابتة الطول','#fff','lb2')}</g>
<g class="on1 hl1"><g transform="translate(300 176) scale(1.4)">${ICO.doc('#e5485d')}</g><text x="300" y="214" text-anchor="middle" style="fill:#e5485d;font:700 11px Readex Pro">حرف واحد تغيّر</text>${AARR(270,200,176,'#e5485d')}<text x="110" y="182" text-anchor="middle" direction="ltr" style="fill:#e5485d;font:700 12px monospace">04be…6dd0</text>${AG.t(110,206,'البصمة كلها تتغير','#e5485d','lb2')}</g>
</svg>`;
ANIM.oneway=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${ABOXT(240,50,100,40,'#cfe3ff','Ali123',1)}${AARR(232,130,70)}${ABOXT(20,50,100,40,'#ffd166','9f2c…a71b',1)}<path d="M130 120q50 30 100 0" stroke="#e5485d" stroke-width="3" fill="none" stroke-dasharray="6 5"/><path d="M150 108l30 30M180 108l-30 30" stroke="#e5485d" stroke-width="4"/>${AG.t(180,160,'لا رجوع من البصمة إلى الكلمة','#e5485d','lb2')}</g>
<g class="on1 hl1"><rect x="80" y="180" width="200" height="44" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2"/>${AG.t(180,207,'الموقع يحفظ البصمة فقط','#17b890','lb2')}</g>
</svg>`;
ANIM.salt=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${[0,1].map(i=>`<g transform="translate(320 ${60+i*90})">${ICO.person(i?'#9b5de5':'#2f80ed')}</g>${ABOXT(200,40+i*90,90,36,'#cfe3ff','Ali123',1)}`).join('')}</g>
<g class="hl0 off1">${[0,1].map(i=>`${AARR(194,130,58+i*90,'#e5485d')}${ABOXT(14,40+i*90,110,36,'#e5485d','9f2c…a71b',1)}`).join('')}${AG.t(70,108,'نفس البصمة!','#e5485d','lb2')}</g>
<g class="on1 hl1">${[['x7','04be…6dd0'],['q2','c93a…1f88']].map((r,i)=>`<rect x="160" y="${44+i*90}" width="30" height="28" rx="6" fill="#ffd166"/><text x="175" y="${63+i*90}" text-anchor="middle" direction="ltr" style="fill:#0b2422;font:700 11px monospace">${r[0]}</text>${ABOXT(14,40+i*90,110,36,'#17b890',r[1],1)}`).join('')}${AG.t(130,226,'الملح: قيمة عشوائية لكل شخص','#ffd166','lb2')}</g>
</svg>`;
ANIM.hashalgs=ACARDS([['MD5 و SHA-1','قديمة وضعيفة','#e5485d','stop'],['SHA-256','للتحقق من الملفات','#17b890','check'],['bcrypt','لكلمات المرور','#ffd166','hourglass']]);
ANIM.digsig=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="30" width="130" height="160" rx="6" fill="#f3e6c8"/><path d="M216 60h98M216 78h98M216 96h70" stroke="#8a9496" stroke-width="4"/><circle cx="296" cy="156" r="20" fill="#e5485d" opacity=".85"/><g transform="translate(296 156) scale(.6)">${ICO.check('#fff')}</g>${AG.t(265,214,'الرسالة منك فعلاً','#fff','lb2')}</g>
<g class="on1 hl1"><g transform="translate(90 100) scale(2)">${ICO.shield('#17b890')}</g><g transform="translate(90 100)">${ICO.check('#0b2422')}</g>${AG.t(90,170,'ولم تتغير بعد التوقيع','#17b890','lb2')}</g>
</svg>`;
ANIM.sigsteps=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${ABOXT(250,20,96,40,'#cfe3ff','الرسالة')}${AARR(244,190,40)}<g transform="translate(160 40)">${ICO.fp('#ffd166')}</g>${AG.t(70,46,'١. نحسب البصمة','#fff','lb2')}</g>
<g class="on1 hl1"><g transform="translate(300 116)">${ICO.key('#e5485d')}</g>${AG.t(300,146,'الخاص للمرسل','#e5485d','lb2')}${AARR(270,190,116,'#e5485d')}<rect x="130" y="98" width="56" height="36" rx="8" fill="#e5485d"/>${AG.t(158,121,'توقيع','#fff','lb2')}${AG.t(60,122,'٢. نشفّر البصمة','#fff','lb2')}</g>
<g class="on2 hl2"><g transform="translate(300 192)">${ICO.key('#17b890')}</g>${AG.t(300,222,'العام للمستلم','#17b890','lb2')}<g transform="translate(200 192) scale(.8)">${ICO.fp('#ffd166')}</g><text x="160" y="198" style="fill:#17b890;font:800 18px Readex Pro">=</text><g transform="translate(130 192) scale(.8)">${ICO.fp('#ffd166')}</g>${AG.t(60,198,'٣. يقارن البصمتين','#fff','lb2')}</g>
</svg>`;
ANIM.signedupd=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="210" y="40" width="130" height="80" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2.5"/><g transform="translate(275 72)">${ICO.check('#17b890')}</g>${AG.t(275,108,'تحديث موقّع: يُثبّت','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="20" y="40" width="130" height="80" rx="10" fill="#1d2b2a" stroke="#e5485d" stroke-width="2.5"/><g transform="translate(85 72)">${ICO.stop('#e5485d')}</g>${AG.t(85,108,'توقيع خاطئ: يُرفض','#e5485d','lb2')}</g>
<g class="on1">${AG.t(180,170,'هذا يحميك من التحديثات المزيفة','#fff','lb2')}</g>
</svg>`;
ANIM.certid=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="60" y="40" width="240" height="140" rx="12" fill="#f3e6c8"/><rect x="60" y="40" width="240" height="30" rx="12" fill="#2f80ed"/><rect x="60" y="58" width="240" height="12" fill="#2f80ed"/>${AG.t(180,61,'شهادة رقمية','#fff','lb2')}${AG.t(220,98,'الموقع: bank.com','#0b2422','lb2')}${AG.t(220,124,'المفتاح العام: 30 82…','#0b2422','lb2')}<circle cx="100" cy="140" r="22" fill="#e5485d" opacity=".85"/>${AG.t(220,158,'وقّعتها جهة موثوقة','#e5485d','lb2')}${AG.t(180,214,'مثل الهوية الشخصية للموقع','#fff','lb2')}</g>
</svg>`;
ANIM.ca=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><path d="M200 70l70-34 70 34z" fill="#cfe3ff"/><rect x="210" y="70" width="120" height="10" fill="#cfe3ff"/>${[0,1,2,3].map(i=>`<rect x="${218+i*30}" y="84" width="14" height="60" fill="#cfe3ff"/>`).join('')}<rect x="204" y="146" width="132" height="12" fill="#cfe3ff"/>${AG.t(270,184,'جهة الإصدار CA','#fff','lb2')}${AG.t(270,204,'مثل دائرة الأحوال المدنية','#9fb3b1','lb2')}</g>
<g class="on1 hl1"><rect x="20" y="70" width="140" height="80" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2"/><g transform="translate(90 102)">${ICO.globe('#17b890')}</g>${AG.t(90,140,'المتصفح يثق بها','#17b890','lb2')}</g>
</svg>`;
ANIM.chain=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['الجذرية Root CA','#ffd166','crown'],['الوسيطة Intermediate','#2f80ed','sign'],['شهادة الموقع','#17b890','globe']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="70" y="${8+i*64}" width="220" height="46" rx="12" fill="#1d2b2a" stroke="${r[1]}" stroke-width="2.5"/><g transform="translate(262 ${31+i*64}) scale(.75)">${ICO[r[2]](r[1])}</g>${AG.t(160,36+i*64,r[0],'#fff','lb2')}${i<2?`<path d="M180 ${54+i*64}v18" stroke="${r[1]}" stroke-width="4"/><circle cx="180" cy="${63+i*64}" r="6" fill="none" stroke="${r[1]}" stroke-width="3"/>`:''}</g>`).join('')}
<g class="on3 hl3"><rect x="286" y="200" width="60" height="30" rx="6" fill="#e5485d"/>${AG.t(316,220,'تحذير','#fff','lb2')}${AG.t(150,220,'حلقة مقطوعة = لا تتجاهل التحذير','#e5485d','lb2')}</g>
</svg>`;
ANIM.certlife=ASTEPS(['طلب الشهادة','الإصدار والتثبيت','التجديد','الإلغاء عند السرقة'],2);
ANIM.revoke=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="30" width="140" height="170" rx="8" fill="#1d2b2a" stroke="#e5485d" stroke-width="2.5"/>${AG.t(270,56,'قائمة الملغاة CRL','#e5485d','lb2')}${[0,1,2,3].map(i=>`<text x="270" y="${88+i*26}" text-anchor="middle" direction="ltr" style="fill:#9fb3b1;font:700 12px monospace">#${4821+i*37}</text><path d="M232 ${84+i*26}h76" stroke="#e5485d" stroke-width="2"/>`).join('')}</g>
<g class="on1 hl1"><rect x="20" y="60" width="150" height="100" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2.5"/><g transform="translate(95 96)">${ICO.bolt('#17b890')}</g>${AG.t(95,134,'سؤال مباشر OCSP','#17b890','lb2')}${AG.t(95,150,'هل ما زالت صالحة؟','#fff','lb2')}</g>
</svg>`;
ANIM.expired=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="30" y="30" width="300" height="150" rx="10" fill="#fff"/><rect x="30" y="30" width="300" height="26" rx="10" fill="#e6e6e6"/><g transform="translate(180 100) scale(1.6)">${ICO.stop('#e5485d')}</g>${AG.t(180,150,'الاتصال غير آمن: الشهادة منتهية','#e5485d','lb2')}</g>
<g class="on1 hl1"><g transform="translate(70 206)">${ICO.clock('#17b890')}</g>${AG.t(210,212,'الحل: تجديد تلقائي','#17b890')}</g>
</svg>`;
(function(){
const Z=(k,i,j,v,x)=>{const H=SHOWS[k];if(H&&H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
const K='cyber-basics~crypto';
Z(K,0,0,{an:'plaincipher'},'النص الواضح هو رسالتك كما تكتبها. وبعد التشفير تصبح نصاً مشفراً لا يفهمه أحد. فمن يسرق الرسالة لا يستفيد منها.');
Z(K,0,1,{an:'algokey'},'الخوارزمية مثل تصميم القفل، وهي معروفة للجميع. أما المفتاح فهو السر، وقوة التشفير تأتي من سرية المفتاح وطوله.');
Z(K,0,2,{an:'cia3'},'التشفير يحقق السرية. والهاش يحقق السلامة. والتوقيع الرقمي يمنع المرسل من أن ينكر أنه أرسل الرسالة.');
Z(K,1,0,{an:'symkey'},'في التشفير المتماثل مفتاح واحد يقفل ويفتح، مثل مفتاح بيت تعطي نسخة منه لأخيك. ومثاله المشهور إيه إي إس، وهو سريع جداً.');
Z(K,1,1,{an:'keyrisk'},'لكن هناك مشكلة: كيف تعطي المفتاح لشخص بعيد دون أن يسرقه أحد في الطريق؟');
Z(K,1,2,{an:'pubpriv'},'الحل هو التشفير غير المتماثل، وفيه مفتاحان. المفتاح العام مثل فتحة صندوق البريد: أي أحد يضع رسالة. والمفتاح الخاص معك وحدك، وهو الذي يفتح الصندوق. ومثاله المشهور آر إس إيه.');
Z(K,1,3,{an:'hybrid'},'في الحياة الحقيقية نجمعهما: غير المتماثل يرسل مفتاحاً سرياً بأمان. ثم المتماثل يشفر باقي البيانات بسرعة. وهذا ما يحدث عندما تفتح موقعاً بقفل إتش تي تي بي إس.');
Z(K,2,0,{an:'hashfp'},'الهاش مثل بصمة الإصبع للملف، وكل ملف يعطي بصمة ثابتة الطول. ولو غيرت حرفاً واحداً تتغير البصمة كلها.');
Z(K,2,1,{an:'oneway'},'الهاش طريق باتجاه واحد: من البصمة لا تستطيع الرجوع إلى الكلمة الأصلية. لذلك المواقع تحفظ هاش كلمة مرورك، وليس الكلمة نفسها.');
Z(K,2,2,{an:'salt'},'إذا اختار شخصان نفس كلمة المرور سيكون لهما نفس الهاش. والملح قيمة عشوائية نضيفها لكل كلمة قبل الهاش، فيصبح الناتج مختلفاً لكل شخص، ويصعب على المهاجم استخدام الجداول الجاهزة.');
Z(K,2,3,{an:'hashalgs'},'إم دي فايف قديم ولا يُعتمد عليه. وشا مئتان وستة وخمسون قوي للتحقق من الملفات. ولكلمات المرور نستخدم خوارزميات بطيئة عن قصد مثل بي كريبت.');
Z(K,3,0,{an:'digsig'},'التوقيع الرقمي يثبت أن الرسالة منك فعلاً. ويثبت أنها لم تتغير بعد أن وقعتها.');
Z(K,3,1,{an:'sigsteps'},'أولاً نحسب بصمة الرسالة. ثانياً يشفر المرسل البصمة بمفتاحه الخاص، وهذا هو التوقيع. ثالثاً يفك المستلم التوقيع بالمفتاح العام ويقارن البصمتين، فإذا تطابقتا فالرسالة سليمة.');
Z(K,3,2,{an:'signedupd'},'تراه في تحديثات النظام والبرامج الموقّعة. وجهازك يرفض التحديث إذا كان التوقيع غير صحيح، وهذا يحميك من التحديثات المزيفة.');
Z(K,4,0,{an:'certid'},'الشهادة الرقمية مثل الهوية الشخصية للموقع: فيها اسم الموقع ومفتاحه العام، وجهة موثوقة وقعت عليها.');
Z(K,4,1,{an:'ca'},'الجهة التي تصدر الشهادة اسمها سي إيه، مثل دائرة الأحوال المدنية التي تصدر الهويات. والمتصفح يثق بها مسبقاً.');
Z(K,4,2,{an:'chain'},'الثقة تنتقل كسلسلة: تبدأ من الجهة الجذرية. ثم تثق الجذرية بالجهة الوسيطة. ثم توقع الوسيطة شهادة الموقع. وإذا انقطعت حلقة يظهر لك تحذير في المتصفح، فلا تتجاهله.');
Z(K,5,0,{an:'certlife'},'يطلب صاحب الموقع الشهادة. ثم تصدر الشهادة وتثبت. ثم تجدد قبل أن تنتهي. وإذا سُرق المفتاح تُلغى فوراً.');
Z(K,5,1,{an:'revoke'},'الطريقة الأولى قائمة بالشهادات الملغاة. والطريقة الثانية سؤال سريع مباشر للجهة المصدرة عن حالة الشهادة.');
Z(K,5,2,{an:'expired'},'كثير من المواقع تتعطل لأن أحداً نسي تجديد الشهادة. لذلك تجعل الشركات التجديد تلقائياً.');
})();
