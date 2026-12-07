// ================= v3.6: وحدتا «أمن الشبكات» و«حماية الأجهزة والتطبيقات» مشاهد مرسومة =================
// صفوف عمودية تظهر واحداً مع كل جملة: [عنوان, سطر, لون, أيقونة]
const AROWS=(it,foot)=>{const n=it.length,h=Math.min(62,(foot?196:220)/n-8),g=h+8;return `<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}${it.map((r,i)=>`<g class="on${i} hl${i}"><rect x="14" y="${10+i*g}" width="332" height="${h}" rx="12" fill="#1d2b2a" stroke="${r[2]}" stroke-width="2.5"/><g transform="translate(320 ${10+i*g+h/2}) scale(${h<50?.7:.85})">${ICO[r[3]](r[2])}</g>${r[1]?`${AG.t(190,10+i*g+h/2-3,r[0],'#fff','lb2')}${AG.t(190,10+i*g+h/2+15,r[1],r[2],'lb2')}`:AG.t(190,10+i*g+h/2+5,r[0],'#fff','lb2')}</g>`).join('')}${foot?`<g class="on${n} hl${n}">${AG.t(180,230,foot,'#ffd166','lb2')}</g>`:''}</svg>`};
// ---------- أمن الشبكات ----------
ANIM.ship=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-ship .wt{transform:scaleY(0);transform-box:fill-box;transform-origin:bottom;transition:transform 1.4s}.an-ship.st0 .wt{transform:scaleY(1)}')}
<g class="hl0"><path d="M30 100h300l-30 70h-240z" fill="#8a9496"/>${[0,1,2,3,4].map(i=>`<rect x="${50+i*54}" y="104" width="48" height="56" fill="#33403f"/>`).join('')}<rect class="wt" x="158" y="120" width="48" height="40" fill="#2f80ed" opacity=".8"/><path d="M0 170q30-10 60 0t60 0 60 0 60 0 60 0 60 0v70h-360z" fill="#1f5f8b"/>${AG.t(182,84,'ماء في قسم واحد فقط','#cfe3ff','lb2')}${AG.t(180,214,'السفينة لا تغرق','#fff','lb2')}</g>
<g class="on1 hl1">${AG.t(180,40,'كذلك نقسم الشبكة حتى لا ينتشر الاختراق','#ffd166','lb2')}</g>
</svg>`;
ANIM.zones=ACARDS([['الشبكة الداخلية','أجهزة الموظفين','#2f80ed','person'],['المنطقة المنزوعة DMZ','خوادم يزورها الناس','#ffd166','globe'],['شبكة الضيوف','مفصولة كلياً','#9b5de5','wave']]);
ANIM.segtools=AROWS([['VLAN','تقسيم داخل المحوّل نفسه','#2f80ed','gear'],['جدار ناري بين المناطق','','#e5485d','shield'],['الثقة المعدومة','لا تثق بأي جهاز حتى في الداخل','#17b890','eye']]);
ANIM.fwguard=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-fwguard .pk1{transform:translateX(0);transition:transform 1.4s}.an-fwguard.st1 .pk1{transform:translateX(-200px)}.an-fwguard .pk2{transform:translateX(0);transition:transform 1s}.an-fwguard.st2 .pk2{transform:translateX(-70px)}')}
<g class="hl0"><rect x="160" y="30" width="40" height="190" fill="#a0522d"/>${[0,1,2,3,4,5].map(i=>`<path d="M160 ${30+i*32}h40" stroke="#5b2e12" stroke-width="2"/>`).join('')}<g transform="translate(180 120) scale(1.4)">${ICO.person('#ffd166')}</g>${AG.t(180,232,'الجدار الناري: حارس معه قائمة','#ffd166','lb2')}</g>
<g class="on1 hl1"><g class="pk1"><rect x="290" y="60" width="54" height="30" rx="5" fill="#17b890"/><text x="317" y="80" text-anchor="middle" style="fill:#0b2422;font:800 12px monospace">443</text></g>${AG.t(80,56,'يسمح','#17b890','lb2')}</g>
<g class="on2 hl2"><g class="pk2"><rect x="290" y="160" width="54" height="30" rx="5" fill="#e5485d"/><text x="317" y="180" text-anchor="middle" style="fill:#fff;font:800 12px monospace">23</text></g><g transform="translate(240 176) scale(.9)">${ICO.stop('#e5485d')}</g>${AG.t(80,180,'أو يمنع','#e5485d','lb2')}</g>
</svg>`;
ANIM.fwrules=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="14" y="14" width="332" height="26" rx="6" fill="#2b3b3a"/>${['المصدر','الوجهة','المنفذ','القرار'].map((h,i)=>AG.t(300-i*80,32,h,'#9fb3b1','lb2')).join('')}
<g class="hl0">${[['أي مكان','خادم الويب','443','اسمح','#17b890'],['المكتب','خادم SSH','22','اسمح','#17b890']].map((r,i)=>`<rect x="14" y="${48+i*38}" width="332" height="32" rx="6" fill="#1d2b2a"/>${r.slice(0,4).map((c,j)=>AG.t(300-j*80,68+i*38,c,j===3?r[4]:'#fff','lb2')).join('')}`).join('')}</g>
<g class="on1 hl1"><path d="M8 58v66" stroke="#ffd166" stroke-width="4"/><path d="M8 124l-5-8h10z" fill="#ffd166"/>${AG.t(180,150,'تُقرأ من الأعلى للأسفل','#ffd166','lb2')}<rect x="14" y="164" width="332" height="32" rx="6" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/>${['أي مكان','أي مكان','أي منفذ','امنع'].map((c,j)=>AG.t(300-j*80,184,c,j===3?'#e5485d':'#fff','lb2')).join('')}${AG.t(180,222,'الأخيرة: امنع كل ما لم يُسمح به','#e5485d','lb2')}</g>
</svg>`.replace(/\$\{0\}\+/g,'');
ANIM.fwtypes=ACARDS([['ترشيح الحزم','بسيط وسريع','#9fb3b1','doc'],['يتذكر الاتصال','Stateful','#2f80ed','clock'],['الجيل التالي','يعرف التطبيق','#17b890','gear'],['جدار الويب WAF','يحمي المواقع','#e5485d','shield']]);
ANIM.idsips=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-idsips .bell{transform-origin:270px 70px;animation:bring .3s ease-in-out infinite alternate}@keyframes bring{from{transform:rotate(-12deg)}to{transform:rotate(12deg)}}')}
<g class="hl0"><g class="bell"><path d="M250 90q0-36 20-36t20 36l6 8h-52z" fill="#ffd166"/><circle cx="270" cy="104" r="6" fill="#ffd166"/></g>${AG.t(270,140,'IDS: جرس إنذار','#ffd166','lb2')}${AG.t(270,160,'يرى وينبّه فقط','#9fb3b1','lb2')}</g>
<g class="on1 hl1"><g transform="translate(90 80) scale(1.6)">${ICO.stop('#e5485d')}</g>${AG.t(90,140,'IPS: حارس في الطريق','#e5485d','lb2')}${AG.t(90,160,'يمنع الهجوم فوراً','#9fb3b1','lb2')}</g>
<path d="M20 200h320" stroke="#7fa19d" stroke-width="3" stroke-dasharray="8 6" class="fl0"/>
</svg>`;
ANIM.detect2=ACARDS([['بالتوقيع','مثل صورة المطلوبين','#2f80ed','fp'],['بالسلوك','شيء غير معتاد','#ffd166','eye']]);
ANIM.proxylb=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${APC(320,60,0,.8)}${APC(320,110,0,.8)}<rect x="220" y="66" width="60" height="40" rx="8" fill="#9b5de5"/>${AG.t(250,90,'وكيل','#fff','lb2')}<path class="fl0" d="M300 70L282 80M300 106L282 96M218 86H150" stroke="#9b5de5" stroke-width="3" stroke-dasharray="6 5"/><g transform="translate(126 86)">${ICO.globe('#cfe3ff')}</g>${AG.t(200,40,'يتصل بالإنترنت نيابة عنك','#9b5de5','lb2')}</g>
<g class="on1 hl1"><rect x="150" y="160" width="70" height="36" rx="8" fill="#17b890"/>${AG.t(185,183,'موازن','#0b2422','lb2')}${[0,1,2].map(i=>`<rect x="${40+i*30}" y="${150+i*0}" width="22" height="56" rx="3" fill="#2b3b3a" stroke="#17b890"/>`).join('')}<path class="fl1" d="M150 170L130 166M150 178H122M150 186L130 190" stroke="#17b890" stroke-width="2.5" stroke-dasharray="5 4"/>${AG.t(270,184,'يوزّع الزوار','#17b890','lb2')}${AG.t(180,226,'حتى لا يسقط خادم','#9fb3b1','lb2')}</g>
</svg>`;
ANIM.secproto=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['HTTP','HTTPS'],['Telnet','SSH'],['FTP','SFTP']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="200" y="${20+i*66}" width="140" height="50" rx="10" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/><text x="270" y="${51+i*66}" text-anchor="middle" style="fill:#e5485d;font:800 16px monospace">${r[0]}</text>${AARR(194,166,45+i*66,'#ffd166')}<rect x="20" y="${20+i*66}" width="140" height="50" rx="10" fill="#1d2b2a" stroke="#17b890" stroke-width="2"/><text x="96" y="${51+i*66}" text-anchor="middle" style="fill:#17b890;font:800 16px monospace">${r[1]}</text><g transform="translate(36 ${45+i*66}) scale(.5)">${ICO.lock('#17b890')}</g></g>`).join('')}
${AG.t(180,232,'كل خدمة قديمة لها نسخة آمنة','#fff','lb2')}
</svg>`;
ANIM.postcard=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="196" y="50" width="150" height="100" rx="6" fill="#f3e6c8"/><path d="M270 60v80" stroke="#8a9496" stroke-width="2"/><text x="232" y="96" text-anchor="middle" direction="ltr" style="fill:#e5485d;font:700 11px monospace">pass:</text><text x="232" y="112" text-anchor="middle" direction="ltr" style="fill:#e5485d;font:700 11px monospace">Ali123</text><g transform="translate(300 180) scale(1.1)">${ICO.eye('#e5485d')}</g>${AG.t(270,220,'بطاقة مكشوفة: الكل يقرأ','#e5485d','lb2')}</g>
<g class="on1 hl1"><rect x="14" y="50" width="150" height="100" rx="6" fill="#cfe3ff"/><path d="M14 50l75 54 75-54" stroke="#8a9496" stroke-width="2" fill="none"/><circle cx="89" cy="112" r="16" fill="#e5485d"/>${AG.t(89,180,'ظرف مختوم: مشفّر','#17b890','lb2')}</g>
</svg>`;
ANIM.encrule=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><g transform="translate(260 100) scale(2.2)">${ICO.lock('#17b890')}</g>${AG.t(260,170,'استخدم النسخة المشفّرة','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="40" y="60" width="90" height="90" rx="4" fill="#8a6b4a"/><path d="M30 50l110 110M140 50L30 160" stroke="#e5485d" stroke-width="6"/>${AG.t(85,180,'وأغلق القديمة','#e5485d','lb2')}</g>
</svg>`;
ANIM.vpntunnel=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-vpntunnel .car{transform:translateX(0);animation:vpcar 2.4s linear infinite}@keyframes vpcar{to{transform:translateX(-300px)}}')}
<g class="hl0"><rect x="0" y="50" width="360" height="50" fill="#33403f"/><path d="M0 75h360" stroke="#ffd166" stroke-dasharray="14 10" stroke-width="2"/><g transform="translate(300 64) scale(.8)">${ICO.eye('#e5485d')}</g><g transform="translate(120 64) scale(.8)">${ICO.eye('#e5485d')}</g>${AG.t(180,40,'الإنترنت: طريق عام يراه الجميع','#fff','lb2')}</g>
<g class="on1 hl1"><path d="M0 130h360v60h-360z" fill="#1d2b2a"/><path d="M0 130h360M0 190h360" stroke="#17b890" stroke-width="4"/><g class="car"><rect x="320" y="148" width="40" height="22" rx="5" fill="#17b890"/></g><g transform="translate(180 160) scale(.6)">${ICO.lock('#17b890')}</g>${AG.t(180,214,'نفق مشفّر: لا يرى أحد ما بداخله','#17b890','lb2')}</g>
</svg>`;
ANIM.vpntypes=ACARDS([['من موقع إلى موقع','يربط فرعين للشركة','#2f80ed','globe'],['وصول عن بعد','موظف من بيته','#17b890','person']]);
ANIM.vpnlimit=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><path d="M0 70h360v50h-360z" fill="#1d2b2a"/><path d="M0 70h360M0 120h360" stroke="#17b890" stroke-width="4"/>${AG.t(180,100,'VPN يحمي الطريق فقط','#17b890','lb2')}</g>
<g class="on1 hl1"><g transform="translate(270 180) scale(1.3)">${ICO.mail('#e5485d')}</g>${AG.t(270,220,'رابط تصيد','#e5485d','lb2')}<g transform="translate(90 180) scale(1.3)">${ICO.doc('#e5485d')}</g>${AG.t(90,220,'ملف خبيث','#e5485d','lb2')}${AG.t(180,160,'لا يحميك منهما','#ffd166','lb2')}</g>
</svg>`;
ANIM.sshdoor=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-sshdoor .kn{animation:knk .5s ease-in-out infinite alternate}@keyframes knk{to{transform:translateX(-8px)}}')}
<g class="hl0"><rect x="60" y="40" width="160" height="110" rx="8" fill="#0c0c0c" stroke="#4a5958"/><text x="72" y="70" direction="ltr" style="fill:#7fd1a6;font:700 13px monospace">$ ssh ali@server</text><text x="72" y="92" direction="ltr" style="fill:#e6e6e6;font:12px monospace">Welcome!</text>${AG.t(140,176,'تحكم آمن بخادم بعيد','#17b890','lb2')}</g>
<g class="on1 hl1">${[0,1,2].map(i=>`<g class="kn" style="animation-delay:${i*.15}s"><g transform="translate(${270+i*28} ${70+i*40}) scale(.8)">${ICO.person('#e5485d')}</g></g>`).join('')}${AG.t(290,214,'يطرقونه طوال اليوم','#e5485d','lb2')}</g>
</svg>`;
ANIM.sshharden=AROWS([['مفاتيح بدل كلمات المرور','','#17b890','key'],['امنع دخول المدير root مباشرة','','#e5485d','stop'],['اسمح لأشخاص محددين فقط','','#2f80ed','person'],['احظر من يكرر المحاولات الفاشلة','','#ffd166','lock']]);
// ---------- حماية الأجهزة والتطبيقات ----------
ANIM.harden=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-harden .win{transition:fill .6s}.an-harden.st1 .win{fill:#33403f}')}
<g class="hl0 hl1"><path d="M60 110l120-80 120 80v110h-240z" fill="#8a9496"/>${[[80,130],[140,130],[220,130],[260,130],[80,175],[260,175]].map(([x,y])=>`<rect class="win" x="${x}" y="${y}" width="28" height="28" fill="#ffd166"/>`).join('')}<rect x="164" y="160" width="32" height="60" fill="#8a6b4a"/>${AG.t(180,90,'كل خدمة لا تحتاجها باب إضافي','#0b2422','lb2')}</g>
<g class="on1">${AG.t(180,236,'التقوية: نغلق ما لا نستخدمه','#17b890','lb2')}</g>
</svg>`;
ANIM.hardsteps=AROWS([['حدّث النظام والبرامج','','#17b890','check'],['احذف ما لا تحتاجه','','#e5485d','stop'],['غيّر كلمات المرور الافتراضية','','#ffd166','key'],['فعّل الجدار الناري ومضاد الفيروسات','','#2f80ed','shield'],['شفّر القرص','','#9b5de5','lock']]);
ANIM.cis=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="100" y="20" width="160" height="190" rx="8" fill="#f3e6c8"/><rect x="150" y="12" width="60" height="18" rx="4" fill="#8a9496"/>${AG.t(180,52,'معايير CIS','#0b2422')}${[0,1,2,3,4].map(i=>`<rect x="120" y="${70+i*26}" width="14" height="14" rx="2" fill="none" stroke="#17b890" stroke-width="2"/><path d="M122 ${77+i*26}l4 4 8-8" stroke="#17b890" stroke-width="2.5" fill="none"/><rect x="142" y="${72+i*26}" width="${100-i*8}" height="8" rx="4" fill="#8a9496"/>`).join('')}${AG.t(180,232,'قوائم جاهزة لكل نظام','#fff','lb2')}</g>
</svg>`;
ANIM.secboot=AROWS([['الإقلاع الآمن','يرفض النظام غير الموقّع','#17b890','check'],['الإقلاع المقاس','يحفظ بصمة كل مرحلة في الشريحة','#2f80ed','fp'],['بصمة تغيّرت','نكتشف العبث بالإقلاع','#e5485d','eye']]);
ANIM.bitlocker=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="200" y="60" width="130" height="90" rx="8" fill="#2b3b3a" stroke="#7fa19d"/><rect x="214" y="74" width="40" height="40" rx="4" fill="#556"/>${AG.t(234,128,'TPM','#ffd166','lb2')}<g transform="translate(296 100)">${ICO.key('#ffd166')}</g>${AG.t(265,176,'بيت لوكر يحفظ المفتاح هنا','#ffd166','lb2')}</g>
<g class="on1 hl1"><g transform="translate(90 80) scale(1.4)">${ICO.lock('#e5485d')}</g>${AG.t(90,150,'قرص مسروق في جهاز آخر','#e5485d','lb2')}${AG.t(90,170,'لا يُفتح','#e5485d','lb2')}</g>
</svg>`;
ANIM.phonetreasure=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="130" y="20" width="100" height="190" rx="16" fill="#1d2b2a" stroke="#cfe3ff" stroke-width="3"/>${[['doc','#2f80ed'],['mail','#ffd166'],['money','#17b890'],['person','#9b5de5']].map((r,i)=>`<g transform="translate(${160+(i%2)*40} ${70+Math.floor(i/2)*50}) scale(.7)">${ICO[r[0]](r[1])}</g>`).join('')}${AG.t(180,180,'صورك وحساباتك','#fff','lb2')}<g transform="translate(300 120) scale(1.3)">${ICO.target('#e5485d')}</g>${AG.t(300,160,'هدف مهم','#e5485d','lb2')}</g>
</svg>`;
ANIM.phonerules=AROWS([['قفل شاشة قوي وبصمة','','#17b890','lock'],['تطبيقات من المتجر الرسمي فقط','','#2f80ed','check'],['راجع صلاحيات كل تطبيق','المصباح لا يحتاج جهات الاتصال','#ffd166','eye']]);
ANIM.mdm=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="140" y="20" width="80" height="60" rx="8" fill="#2b3b3a" stroke="#ffd166" stroke-width="2"/>${AG.t(180,56,'MDM','#ffd166')}${[0,1,2].map(i=>`<rect x="${60+i*100}" y="120" width="40" height="72" rx="8" fill="#1d2b2a" stroke="#cfe3ff" stroke-width="2"/><g transform="translate(${80+i*100} 152) scale(.5)">${ICO.lock('#17b890')}</g><path class="fl0" d="M180 80L${80+i*100} 118" stroke="#ffd166" stroke-width="2" stroke-dasharray="5 4"/>`).join('')}${AG.t(180,218,'تفرض القفل والتشفير','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="256" y="116" width="48" height="80" rx="8" fill="none" stroke="#e5485d" stroke-width="3" stroke-dasharray="6 4"/>${AG.t(280,232,'ضاع؟ تُمسح بيانات العمل','#e5485d','lb2')}</g>
</svg>`;
ANIM.inputtrust=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${AWIN(40,20,280,110,'نموذج تسجيل','#2f80ed')}${AG.t(270,70,'الاسم:','#0b2422','lb2')}<rect x="70" y="56" width="170" height="26" rx="5" fill="#fff" stroke="#8a9496"/><text x="156" y="74" text-anchor="middle" style="fill:#0b2422;font:600 12px Readex Pro">علي</text>${AG.t(180,110,'الموقع يتوقع اسماً','#2f80ed','lb2')}</g>
<g class="on1 hl1"><rect x="70" y="150" width="220" height="30" rx="5" fill="#fff" stroke="#e5485d" stroke-width="2"/><text x="180" y="170" text-anchor="middle" direction="ltr" style="fill:#e5485d;font:700 12px monospace">' OR 1=1 --</text>${AG.t(180,200,'والمهاجم يكتب أوامر','#e5485d','lb2')}</g>
<g class="on2 hl2">${AG.t(180,228,'إذا لم يتحقق الموقع منها ينفذها','#ffd166','lb2')}</g>
</svg>`;
ANIM.webattacks=ACARDS([['حقن قواعد البيانات SQLi','الموقع ينفذ أمراً على قاعدته','#e5485d','doc'],['حقن السكربت XSS','كود في متصفح الزوار','#ffd166','bug'],['تزوير الطلبات CSRF','أمر لم تقصده','#9b5de5','target']]);
ANIM.webfix=AROWS([['تحقّق من كل مدخل','لا نثق بأي مدخل','#17b890','check'],['استعلامات جاهزة','لا تختلط البيانات بالأوامر','#2f80ed','doc'],['رمّز ما تعرضه','حتى لا يتحول نص إلى كود','#ffd166','lock']]);
ANIM.psknife=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="196" y="60" width="150" height="90" rx="8" fill="#012456"/><text x="206" y="92" direction="ltr" style="fill:#fff;font:700 13px monospace">PS C:\\&gt; _</text>${AG.t(271,176,'أداة مفيدة جداً للمدير','#17b890','lb2')}</g>
<g class="on1 hl1"><path d="M40 120l90-40 10 14-90 36z" fill="#cfe3ff"/><rect x="128" y="80" width="40" height="16" rx="4" transform="rotate(-24 128 80)" fill="#8a6b4a"/>${AG.t(100,176,'والمهاجم يستخدمها أيضاً','#e5485d','lb2')}${AG.t(100,196,'لأنها في كل ويندوز','#9fb3b1','lb2')}</g>
</svg>`;
ANIM.pssigns=AROWS([['أوامر طويلة غير مفهومة','','#e5485d','doc'],['نافذة سوداء تظهر وتختفي','','#ffd166','eye'],['إضافات متصفح لم تثبّتها','','#9b5de5','bug']]);
ANIM.psprotect=AROWS([['لا تشغّل أمراً لا تفهمه','','#e5485d','stop'],['الشركات تسجّل أوامر PowerShell','لتراقب أي استخدام مريب','#2f80ed','cam']]);
ANIM.hotel=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="60" y="30" width="240" height="190" fill="#8a9496"/>${[0,1,2,3].map(r=>[0,1,2,3].map(c=>`<rect x="${80+c*56}" y="${46+r*40}" width="36" height="26" fill="${r===2&&c===1?'#ffd166':'#cfe3ff'}" class="${r===2&&c===1?'hl1':''}"/>`).join('')).join('')}${AG.t(180,22,'الفندق: المبنى والحراسة','#fff','lb2')}</g>
<g class="on1 hl1"><path d="M154 152L120 200" stroke="#ffd166" stroke-width="3"/>${AG.t(110,214,'أنت: باب غرفتك','#ffd166','lb2')}</g>
</svg>`;
ANIM.sharedresp=ACARDS([['المزوّد','المباني والخوادم والشبكة','#2f80ed','globe'],['أنت','الحسابات والصلاحيات والبيانات','#ffd166','person'],['أكثر خطأ','مجلد مفتوح للعامة','#e5485d','doc']]);
ANIM.iaas=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['IaaS','خادم كامل',4],['PaaS','منصة جاهزة',2],['SaaS','برنامج جاهز',1]].map((r,i)=>`<g class="hl0"><rect x="${250-i*114}" y="30" width="96" height="160" rx="10" fill="#1d2b2a" stroke="#7fa19d"/>${[0,1,2,3,4].map(l=>`<rect x="${258-i*114}" y="${160-l*30}" width="80" height="24" rx="4" fill="${l<r[2]?'#ffd166':'#2f80ed'}"/>`).join('')}${AG.t(298-i*114,22,r[0],'#fff','lb2')}${AG.t(298-i*114,208,r[1],'#9fb3b1','lb2')}</g>`).join('')}
<g class="hl0"><rect x="70" y="222" width="12" height="12" fill="#ffd166"/>${AG.t(120,232,'مسؤوليتك','#ffd166','lb2')}<rect x="200" y="222" width="12" height="12" fill="#2f80ed"/>${AG.t(250,232,'المزوّد','#2f80ed','lb2')}</g>
</svg>`;
(function(){
const Z=(k,i,j,v,x)=>{const H=SHOWS[k];if(H&&H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
const N='cyber-basics~netsec',H='cyber-basics~host-app';
Z(N,0,0,{an:'ship'},'السفن تُبنى بأقسام منفصلة، فإذا دخل الماء قسماً لا تغرق السفينة كلها. وكذلك نقسم الشبكة حتى لا ينتشر الاختراق.');
Z(N,0,1,{an:'zones'},'الشبكة الداخلية لأجهزة الموظفين. والمنطقة المنزوعة مثل غرفة الاستقبال، فيها خوادم الموقع التي يزورها الناس. وشبكة الضيوف مفصولة كلياً.');
Z(N,0,2,{an:'segtools'},'نستخدم الشبكات الافتراضية لتقسيم الأجهزة. ونضع الجدار الناري بين المناطق. والفكرة الحديثة هي الثقة المعدومة: لا تثق بأي جهاز حتى لو كان داخل الشبكة.');
Z(N,1,0,{an:'fwguard'},'الجدار الناري مثل حارس على البوابة معه قائمة. يقرأ عنوان كل طرد ومنفذه، ثم يسمح له بالمرور. أو يمنعه من الدخول.');
Z(N,1,1,{an:'fwrules'},'القاعدة تنظر إلى المصدر والوجهة ورقم المنفذ. والقواعد تُقرأ من الأعلى للأسفل، وفي النهاية قاعدة تمنع كل ما لم يُسمح به.');
Z(N,1,2,{an:'fwtypes'},'الأبسط يفحص كل حزمة وحدها. والأذكى يتذكر الاتصال كاملاً. والجيل التالي يعرف التطبيق نفسه. وجدار تطبيقات الويب يحمي المواقع من هجمات مثل حقن قواعد البيانات.');
Z(N,2,0,{an:'idsips'},'نظام كشف التسلل مثل جرس الإنذار: يرى الخطر وينبّه فقط. أما نظام منع التسلل فيقف في الطريق ويمنع الهجوم فوراً.');
Z(N,2,1,{an:'detect2'},'الطريقة الأولى بالتوقيع، مثل صورة المطلوبين. والثانية بالسلوك، عندما يحدث شيء غير معتاد.');
Z(N,2,2,{an:'proxylb'},'الوكيل يخرج إلى الإنترنت نيابة عن الموظفين ويرشح المواقع. وموازن الأحمال يوزع الزوار على عدة خوادم حتى لا يسقط أحدها.');
Z(N,3,0,{an:'secproto'},'إتش تي تي بي يصبح إتش تي تي بي إس. وتلنت يُستبدل بـ إس إس إتش. وإف تي بي يُستبدل بـ إس إف تي بي.');
Z(N,3,1,{an:'postcard'},'البروتوكول القديم مثل بطاقة بريدية: كل من في الطريق يقرأها، حتى كلمة المرور. أما الآمن فمثل ظرف مختوم.');
Z(N,3,2,{an:'encrule'},'إذا كان للخدمة نسخة مشفرة فاستخدمها. وأغلق النسخة القديمة نهائياً.');
Z(N,4,0,{an:'vpntunnel'},'الإنترنت طريق عام يراه الجميع. والشبكة الافتراضية الخاصة تحفر نفقاً مشفراً تحته، فلا يرى أحد ما بداخله.');
Z(N,4,1,{an:'vpntypes'},'نوع يربط فرعين للشركة دائماً. ونوع يستخدمه الموظف من بيته أو من المقهى ليتصل بشبكة العمل بأمان.');
Z(N,4,2,{an:'vpnlimit'},'تذكر أن الشبكة الافتراضية تحمي الطريق فقط. فإذا فتحت رابط تصيد أو ملفاً خبيثاً فهي لا تحميك.');
Z(N,5,0,{an:'sshdoor'},'إس إس إتش يتيح لك التحكم بخادم بعيد بأمان. ولأنه باب مهم، يطرقه المهاجمون طوال اليوم.');
Z(N,5,1,{an:'sshharden'},'نستخدم مفاتيح بدل كلمات المرور. ونمنع دخول المدير مباشرة. ونسمح لأشخاص محددين فقط. ونحظر من يكرر المحاولات الفاشلة.');
Z(H,0,0,{an:'harden'},'كل برنامج أو خدمة لا تحتاجها باب إضافي للمهاجم. والتقوية تعني أن نغلق هذه الأبواب.');
Z(H,0,1,{an:'hardsteps'},'حدّث النظام والبرامج. واحذف البرامج غير الضرورية. وغيّر كلمات المرور التي جاءت مع الجهاز. وفعّل الجدار الناري ومضاد الفيروسات. وأخيراً شفّر القرص.');
Z(H,0,2,{an:'cis'},'لا تحتاج أن تخترع الخطوات، فهناك قوائم جاهزة مشهورة اسمها معايير سي آي إس تشرح التقوية لكل نظام.');
Z(H,1,1,{an:'secboot'},'الإقلاع الآمن يرفض تشغيل نظام غير موقع. والإقلاع المقاس يحفظ بصمة كل مرحلة في الشريحة. فإذا عبث أحد بالإقلاع تتغير البصمة ونكتشف ذلك.');
Z(H,1,2,{an:'bitlocker'},'عندما تشفر قرص ويندوز ببيت لوكر، يُحفظ المفتاح في هذه الشريحة. فإذا سُرق القرص ووُضع في جهاز آخر لا يُفتح.');
Z(H,2,0,{an:'phonetreasure'},'الهاتف فيه صورك وحساباتك ورسائلك، لذلك هو هدف مهم للمهاجمين.');
Z(H,2,1,{an:'phonerules'},'ضع قفلاً قوياً وبصمة. وثبّت التطبيقات من المتجر الرسمي فقط. وراجع الصلاحيات: لماذا يريد تطبيق المصباح الوصول لجهات الاتصال؟');
Z(H,2,2,{an:'mdm'},'الشركات تستخدم برامج لإدارة هواتف الموظفين تفرض القفل والتشفير. وتمسح بيانات العمل إذا ضاع الهاتف.');
Z(H,3,0,{an:'inputtrust'},'كثير من الهجمات تبدأ من خانة إدخال يتوقع فيها الموقع اسماً. لكن المهاجم يكتب أوامر بدل الاسم. وإذا لم يتحقق الموقع منها ينفذها.');
Z(H,3,1,{an:'webattacks'},'حقن قواعد البيانات يجعل الموقع ينفذ أمراً على قاعدته. وحقن السكربت يزرع كوداً يعمل في متصفح الزوار. وتزوير الطلبات يجعل متصفحك ينفذ أمراً لم تقصده.');
Z(H,3,2,{an:'webfix'},'العلاج أن لا نثق بأي مدخل، فنتحقق منه. ونستخدم استعلامات جاهزة. ونرمّز ما نعرضه على الصفحة.');
Z(H,4,0,{an:'psknife'},'باور شيل مثل سكين المطبخ: أداة مفيدة جداً للمدير. لكن المهاجم يستخدمها أيضاً لأنها موجودة في كل جهاز ويندوز.');
Z(H,4,1,{an:'pssigns'},'انتبه لأوامر طويلة غير مفهومة. وانتبه لنافذة سوداء تظهر وتختفي. وانتبه لإضافات في المتصفح لم تثبتها أنت.');
Z(H,4,2,{an:'psprotect'},'لا تشغل أمراً نسخته من الإنترنت دون أن تفهمه. والشركات تسجل أوامر باور شيل لتراقب أي استخدام مريب.');
Z(H,5,0,{an:'hotel'},'السحابة مثل غرفة في فندق، والفندق مسؤول عن المبنى والحراسة. وأنت مسؤول عن إغلاق باب غرفتك وما تتركه فيها.');
Z(H,5,1,{an:'sharedresp'},'المزوّد مسؤول عن المباني والخوادم والشبكة. وأنت مسؤول عن الحسابات والصلاحيات والبيانات. وأكثر الاختراقات سببها خطأ من العميل، مثل ترك مجلد مفتوحاً للجميع.');
Z(H,5,2,{an:'iaas'},'كلما صعدت من استئجار خادم كامل إلى برنامج جاهز، قلّت مسؤوليتك وزادت مسؤولية المزود.');
})();
