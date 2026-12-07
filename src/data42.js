// ================= v3.5: وحدة «الهوية والوصول» مشاهد مرسومة متحركة =================
ANIM.airport=ACARDS([['التعريف','من أنت؟','#2f80ed','person'],['المصادقة','أثبت ذلك','#17b890','doc'],['التفويض','ماذا يُسمح لك؟','#ffd166','sign'],['المحاسبة','سجلّ بما فعلت','#e5485d','cam']]);
ANIM.authnz=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="196" y="40" width="150" height="130" rx="12" fill="#1d2b2a" stroke="#17b890" stroke-width="2.5"/><rect x="226" y="62" width="90" height="56" rx="6" fill="#cfe3ff"/><g transform="translate(250 90) scale(.8)">${ICO.person('#2f80ed')}</g><path d="M272 80h34M272 94h26" stroke="#2f80ed" stroke-width="4"/>${AG.t(271,140,'المصادقة: من أنت','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="14" y="40" width="150" height="130" rx="12" fill="#1d2b2a" stroke="#ffd166" stroke-width="2.5"/><path d="M44 70h90v40h-90z" fill="#ffd166"/><circle cx="44" cy="90" r="8" fill="#1d2b2a"/><circle cx="134" cy="90" r="8" fill="#1d2b2a"/>${AG.t(89,95,'بوابة 7','#0b2422','lb2')}${AG.t(89,140,'التفويض: ماذا تفعل','#ffd166','lb2')}</g>
</svg>`;
ANIM.factors=ACARDS([['شيء تعرفه','كلمة المرور','#2f80ed','key'],['شيء تملكه','هاتفك','#17b890','sms'],['شيء أنت هو','البصمة أو الوجه','#ffd166','fp']]);
ANIM.mfa=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="196" y="40" width="150" height="56" rx="10" fill="#1d2b2a" stroke="#2f80ed" stroke-width="2.5"/><text x="271" y="74" text-anchor="middle" direction="ltr" style="fill:#2f80ed;font:700 15px monospace">••••••••</text><text x="160" y="76" text-anchor="middle" style="fill:#fff;font:800 22px Readex Pro">+</text><rect x="14" y="30" width="110" height="76" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2.5"/><text x="69" y="76" text-anchor="middle" direction="ltr" style="fill:#17b890;font:800 20px monospace">482 913</text>${AG.t(180,128,'نوعان مختلفان على الأقل','#fff','lb2')}</g>
<g class="on1 hl1"><g transform="translate(270 184) scale(1.3)">${ICO.person('#e5485d')}</g><rect x="214" y="200" width="60" height="22" rx="5" fill="#e5485d"/><text x="244" y="215" text-anchor="middle" direction="ltr" style="fill:#fff;font:700 10px monospace">pass ✓</text><path d="M200 190h-60" stroke="#e5485d" stroke-width="3"/><g transform="translate(110 190) scale(1.3)">${ICO.stop('#e5485d')}</g>${AG.t(110,226,'بلا هاتفك لا يدخل','#e5485d','lb2')}</g>
</svg>`;
ANIM.twopw=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="50" width="140" height="50" rx="10" fill="#1d2b2a" stroke="#2f80ed" stroke-width="2"/><text x="270" y="81" text-anchor="middle" direction="ltr" style="fill:#2f80ed;font:700 14px monospace">••••••</text><rect x="200" y="120" width="140" height="50" rx="10" fill="#1d2b2a" stroke="#2f80ed" stroke-width="2"/><text x="270" y="151" text-anchor="middle" direction="ltr" style="fill:#2f80ed;font:700 14px monospace">••••••</text><path d="M130 70l40 40-40 40" stroke="#e5485d" stroke-width="3" fill="none"/>${AG.t(80,104,'عامل واحد فقط','#e5485d')}${AG.t(80,128,'لأنهما من النوع نفسه','#9fb3b1','lb2')}</g>
<g class="on1 hl1">${AG.t(180,214,'المطلوب: نوعان مختلفان','#17b890')}</g>
</svg>`;
ANIM.mfarank=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['رمز SMS','الأضعف','#e5485d','sms',1],['تطبيق المصادقة','أفضل','#ffd166','clock',2],['مفتاح أمان فعلي','الأقوى ضد التصيد','#17b890','key',3]].map((r,i)=>`<g class="on${i} hl${i}"><rect x="14" y="${14+i*72}" width="332" height="62" rx="12" fill="#1d2b2a" stroke="${r[2]}" stroke-width="2.5"/><g transform="translate(318 ${45+i*72})">${ICO[r[3]](r[2])}</g>${AG.t(240,40+i*72,r[0],'#fff','lb2')}${AG.t(240,60+i*72,r[1],r[2],'lb2')}${[0,1,2].map(d=>`<rect x="${30+d*34}" y="${33+i*72}" width="28" height="24" rx="5" fill="${d<r[4]?r[2]:'#33403f'}"/>`).join('')}</g>`).join('')}
</svg>`;
ANIM.brute=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-brute .dg{animation:brdg .25s steps(1) infinite}@keyframes brdg{50%{opacity:.4}}.an-brute .bar{transform:scaleX(0);transform-box:fill-box;transform-origin:right;transition:transform 1.6s}.an-brute.st1 .bar{transform:scaleX(1)}')}
<g class="hl0"><rect x="60" y="30" width="240" height="56" rx="10" fill="#0c0c0c" stroke="#e5485d" stroke-width="2"/><text class="dg" x="180" y="66" text-anchor="middle" direction="ltr" style="fill:#e5485d;font:700 20px monospace">aaa → aab → aac…</text>${AG.t(180,110,'تجربة كل الاحتمالات واحداً واحداً','#fff','lb2')}</g>
<g class="on1 hl1">${AG.t(310,150,'قصيرة','#e5485d','lb2')}<rect class="bar" x="230" y="140" width="40" height="14" rx="7" fill="#e5485d"/>${AG.t(190,150,'ثوانٍ','#e5485d','lb2')}${AG.t(310,196,'طويلة','#17b890','lb2')}<rect class="bar" x="20" y="186" width="250" height="14" rx="7" fill="#17b890"/>${AG.t(140,222,'سنوات','#17b890','lb2')}</g>
</svg>`;
ANIM.pwattacks=ACARDS([['القاموس','يجرب الكلمات المشهورة','#ffd166','doc'],['الرش','كلمة لآلاف الحسابات','#9b5de5','wave'],['حشو الاعتماد','كلمات مسرّبة','#e5485d','key']]);
ANIM.pwdefend=ACARDS([['عبارة طويلة','سهلة التذكر','#17b890','doc'],['كلمة لكل موقع','لا تكرار','#2f80ed','key'],['مدير كلمات المرور','يحفظها لك','#ffd166','lock'],['المصادقة الثنائية','فعّلها دائماً','#9b5de5','check']]);
ANIM.central=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="150" y="80" width="60" height="80" rx="6" fill="#2b3b3a" stroke="#ffd166" stroke-width="2.5"/>${[0,1,2].map(i=>`<rect x="160" y="${92+i*20}" width="40" height="10" rx="2" fill="#4a5958"/><circle cx="194" cy="${97+i*20}" r="2.5" fill="#17b890"/>`).join('')}${AG.t(180,182,'خادم مصادقة واحد','#ffd166','lb2')}
${[[50,50],[310,50],[50,200],[310,200],[180,214]].slice(0,4).map(([x,y])=>`${APC(x,y,0,.8)}<path class="fl0" d="M${x<180?x+20:x-20} ${y}L${x<180?150:210} ${y<120?96:144}" stroke="#7fa19d" stroke-width="2.5" stroke-dasharray="6 5"/>`).join('')}${AG.t(180,40,'مثل مكتب استقبال واحد للمبنى','#9fb3b1','lb2')}</g>
</svg>`;
ANIM.ldapkr=ACARDS([['LDAP','دفتر عناوين المستخدمين','#2f80ed','doc'],['Kerberos','تذكرة دخول مؤقتة','#ffd166','sign'],['RADIUS','دخول الواي فاي والشبكة','#17b890','wave']]);
ANIM.sso=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="250" y="80" width="80" height="26" rx="13" fill="#ffd166"/><circle cx="268" cy="93" r="6" fill="#0b2422"/>${AG.t(290,130,'دخول واحد','#ffd166','lb2')}</g>
<g class="on1 hl1">${[['البريد','mail'],['الملفات','doc'],['المحادثة','sms'],['الرواتب','money']].map((r,i)=>`<rect x="${20+(i%2)*104}" y="${40+Math.floor(i/2)*80}" width="94" height="66" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2"/><g transform="translate(${67+(i%2)*104} ${64+Math.floor(i/2)*80}) scale(.8)">${ICO[r[1]]('#17b890')}</g>${AG.t(67+(i%2)*104,96+Math.floor(i/2)*80,r[0],'#fff','lb2')}`).join('')}<path class="fl1" d="M246 93H232" stroke="#17b890" stroke-width="3"/>${AG.t(120,218,'تفتح كل التطبيقات','#17b890','lb2')}</g>
</svg>`;
ANIM.federation=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="210" y="50" width="130" height="110" rx="12" fill="#fff"/><circle cx="275" cy="90" r="18" fill="none" stroke="#4285f4" stroke-width="6"/><path d="M275 90h18" stroke="#4285f4" stroke-width="6"/>${AG.t(275,136,'حساب جوجل','#0b2422','lb2')}<rect x="20" y="50" width="130" height="110" rx="12" fill="#1d2b2a" stroke="#17b890" stroke-width="2"/><g transform="translate(85 92)">${ICO.globe('#17b890')}</g>${AG.t(85,136,'موقع آخر يثق به','#17b890','lb2')}<path class="fl0" d="M206 105H154" stroke="#ffd166" stroke-width="3" stroke-dasharray="6 5"/></g>
<g class="on1 hl1"><g transform="translate(180 196)">${ICO.lock('#ffd166')}</g>${AG.t(180,230,'الموقع لا يرى كلمة مرورك أبداً','#ffd166','lb2')}</g>
</svg>`;
ANIM.ssorisk=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(270 90) scale(2)">${ICO.key('#17b890')}</g>${AG.t(270,150,'حساب واحد قوي تحميه جيداً','#17b890','lb2')}</g>
<g class="on1 hl1"><g transform="translate(90 90) scale(2)">${ICO.key('#e5485d')}</g>${[0,1,2].map(i=>`<rect x="${40+i*36}" y="130" width="28" height="40" rx="3" fill="#8a6b4a"/><path d="M${52+i*36} 130l10-6v52l-10-6z" fill="#5b4636"/>`).join('')}${AG.t(90,196,'سرقته تفتح كل الأبواب','#e5485d','lb2')}${AG.t(180,226,'لذلك فعّل عليه المصادقة الثنائية','#ffd166','lb2')}</g>
</svg>`;
ANIM.leastkey=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(300 110) scale(1.8)">${ICO.person('#17b890')}</g>${AG.t(300,160,'عامل النظافة','#fff','lb2')}<g transform="translate(220 110) scale(1.4)">${ICO.key('#17b890')}</g>${AG.t(214,150,'مفتاح الممرات','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="30" y="60" width="100" height="100" rx="10" fill="#4a5958" stroke="#8a9496" stroke-width="3"/><circle cx="80" cy="110" r="22" fill="none" stroke="#cfe3ff" stroke-width="5"/><path d="M80 92v36M62 110h36" stroke="#cfe3ff" stroke-width="3"/><path d="M20 50l120 120" stroke="#e5485d" stroke-width="5"/>${AG.t(80,186,'لا مفتاح للخزنة','#e5485d','lb2')}</g>
<g class="on2 hl2">${AG.t(180,222,'كل شخص يأخذ ما يحتاجه لعمله فقط','#ffd166','lb2')}</g>
</svg>`;
ANIM.acmodels=ACARDS([['حسب الدور RBAC','الوظيفة تحدد','#2f80ed','person'],['حسب المالك DAC','صاحب الملف يقرر','#17b890','doc'],['إلزامي MAC','مستويات السرية','#e5485d','lock'],['حسب الصفات ABAC','الوقت والمكان','#ffd166','clock']]);
ANIM.acctmgmt=ACARDS([['عطّل حساب المغادر','فوراً','#e5485d','stop'],['راجع الصلاحيات','كل فترة','#ffd166','eye'],['لا تشارك الحسابات','لكل شخص حسابه','#2f80ed','person']]);
ANIM.logscam=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(300 60) scale(1.6)">${ICO.cam('#cfe3ff')}</g><rect x="20" y="40" width="220" height="150" rx="8" fill="#0c0c0c" stroke="#4a5958"/>${[['09:14','ali','دخول ناجح','#17b890'],['09:20','ali','فتح ملف الرواتب','#ffd166'],['09:31','???','3 محاولات فاشلة','#e5485d']].map((r,i)=>`<g class="on${i}"><text x="170" y="${74+i*40}" text-anchor="middle" style="fill:${r[3]};font:700 12px Readex Pro">${r[2]}</text><text x="30" y="${74+i*40}" direction="ltr" text-anchor="start" style="fill:#9fb3b1;font:700 12px monospace">${r[0]} ${r[1]}</text></g>`).join('')}</g>
${AG.t(180,214,'من دخل، ومتى، وماذا فعل','#fff','lb2 on2 hl2')}
</svg>`;
ANIM.whatlog=ACARDS([['محاولات الدخول','الناجحة والفاشلة','#2f80ed','key'],['تغيير الصلاحيات','من أعطى ماذا','#ffd166','gear'],['الملفات الحساسة','من فتحها','#17b890','doc'],['مسح السجلات','علامة خطر كبيرة','#e5485d','stop']]);
(function(){
const Z=(k,i,j,v,x)=>{const H=SHOWS[k];if(H&&H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
const K='cyber-basics~iam';
Z(K,0,0,{an:'airport'},'في المطار تقول اسمك، وهذا هو التعريف. ثم تُظهر جوازك، وهذه هي المصادقة. وتذكرتك تسمح لك ببوابة معينة، وهذا هو التفويض. والكاميرات تسجل حركتك، وهذه هي المحاسبة.');
Z(K,0,1,{an:'authnz'},'المصادقة تثبت من أنت. والتفويض يحدد ماذا تستطيع أن تفعل بعد الدخول.');
Z(K,1,0,{an:'factors'},'النوع الأول شيء تعرفه، مثل كلمة المرور. والثاني شيء تملكه، مثل هاتفك. والثالث شيء من جسمك، مثل البصمة أو الوجه.');
Z(K,1,1,{an:'mfa'},'المصادقة متعددة العوامل تعني نوعين مختلفين على الأقل. فحتى لو سُرقت كلمة مرورك، لا يدخل اللص بدون هاتفك.');
Z(K,1,2,{an:'twopw'},'كلمتا مرور ليستا مصادقة ثنائية، لأنهما من النوع نفسه. فيجب أن يكون النوعان مختلفين.');
Z(K,1,3,{an:'mfarank'},'الرسائل النصية أفضل من لا شيء، لكنها أضعف خيار. وتطبيق المصادقة أفضل منها. ومفتاح الأمان الفعلي هو الأقوى ضد التصيد.');
Z(K,2,0,{an:'brute'},'القوة الغاشمة تعني تجربة كل الاحتمالات واحداً واحداً. فالكلمة القصيرة تُكسر بسرعة، والطويلة تحتاج سنوات.');
Z(K,2,1,{an:'pwattacks'},'هجوم القاموس يجرب الكلمات المشهورة. والرش يجرب كلمة واحدة شائعة على آلاف الحسابات. وحشو الاعتماد يستخدم كلمات سُرقت من موقع آخر، لذلك لا تكرر كلمة المرور.');
Z(K,2,2,{an:'pwdefend'},'استخدم عبارة طويلة سهلة التذكر. واستخدم كلمة مختلفة لكل موقع. واستعن بمدير كلمات مرور يحفظها لك. وفعّل المصادقة الثنائية دائماً.');
Z(K,3,0,{an:'central'},'بدلاً من أن يحفظ كل جهاز كلمات المرور وحده، تضع الشركة خادماً مركزياً يتحقق من الجميع، مثل مكتب استقبال واحد لكل المبنى.');
Z(K,3,1,{an:'ldapkr'},'إل داب دفتر عناوين كبير للمستخدمين. وكيربيروس يعطيك تذكرة مؤقتة بدل إرسال كلمة المرور في كل مرة. وراديوس يتحقق ممن يدخل الواي فاي أو الشبكة عن بعد.');
Z(K,4,0,{an:'sso'},'الدخول الموحد مثل سوار المدينة الترفيهية: تدفع مرة وتركب كل الألعاب. وكذلك تسجل دخولك مرة وتفتح كل تطبيقات الشركة.');
Z(K,4,1,{an:'federation'},'الاتحاد يعني أن موقعاً يثق بحساب من جهة أخرى، مثل زر الدخول بحساب جوجل. والموقع لا يرى كلمة مرورك أبداً.');
Z(K,4,2,{an:'ssorisk'},'الميزة أنك تحمي حساباً واحداً جيداً. والخطر أن سرقته تفتح كل شيء، لذلك فعّل عليه المصادقة الثنائية دائماً.');
Z(K,5,0,{an:'leastkey'},'المبدأ الذهبي هو أقل صلاحية: عامل النظافة يأخذ مفتاح الممرات. ولا يأخذ مفتاح الخزنة أبداً. فكل شخص يأخذ ما يحتاجه لعمله فقط.');
Z(K,5,1,{an:'acmodels'},'التحكم حسب الدور يعطي الصلاحيات للوظيفة. وحسب المالك يقرر صاحب الملف. والإلزامي يستخدم مستويات السرية مثل الجيش. وحسب الصفات ينظر إلى الوقت والمكان والجهاز.');
Z(K,5,2,{an:'acctmgmt'},'عندما يغادر موظف يجب تعطيل حسابه فوراً. وتجب مراجعة الصلاحيات كل فترة، لأنها تتراكم مع الوقت. ولا يشارك أحد حسابه مع غيره.');
Z(K,6,0,{an:'logscam'},'السجلات مثل كاميرا المراقبة: تسجل من دخل. وتسجل متى دخل. وتسجل ماذا فعل، وبدونها لا نعرف ماذا حدث بعد الهجوم.');
Z(K,6,1,{an:'whatlog'},'نسجل محاولات الدخول الناجحة والفاشلة. ونسجل تغيير الصلاحيات. ونسجل فتح الملفات الحساسة. ومسح السجلات علامة خطر كبيرة، لأن المهاجم يحاول إخفاء أثره.');
})();
