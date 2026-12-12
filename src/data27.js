// ================= v2.7: وحدة «داخل الحاسوب» كلها مشاهد مرسومة متحركة =================
// نظام عام: كل جملة رقمها n تضيف للمشهد الصنف stN. العناصر:
// onN تظهر عند الجملة N، offN تختفي عندها، hlN تتوهج أثناءها فقط، flN خط يجري فيه التيار، spN تدور، mvN تنتقل من --a إلى --b
const AG={
 bg:(c)=>`<rect class="keep" x="0" y="0" width="360" height="240" rx="18" fill="${c||'#0e3a37'}"/>`,
 t:(x,y,s,c,cl)=>`<text x="${x}" y="${y}" text-anchor="middle" class="${cl||'lb'}"${c?` style="fill:${c}"`:''}>${s}</text>`,
 fan:(cx,cy,r,cl)=>`<g class="${cl||''}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#123" stroke="#5c7b78" stroke-width="2"/><g class="spin">${[0,1,2,3].map(i=>`<path transform="rotate(${i*90} ${cx} ${cy})" d="M${cx} ${cy}q${r*.15} -${r*.55} ${r*.75} -${r*.6}q-${r*.25} ${r*.45} -${r*.75} ${r*.6}z" fill="#9fb3b1"/>`).join('')}</g><circle cx="${cx}" cy="${cy}" r="${r*.18}" fill="#5c7b78"/></g>`,
 ring:(x,y,w,h,cl,d)=>`<rect class="ring ${cl}" data-hl="${d||''}" x="${x-5}" y="${y-5}" width="${w+10}" height="${h+10}" rx="8" fill="none" stroke="#ffd166" stroke-width="3"/>`,
 tag:(x,y,s,cl,d)=>`<g class="${cl}" data-hl="${d||''}"><rect x="${x-58}" y="${y-15}" width="116" height="26" rx="13" fill="#ffd166"/><text x="${x}" y="${y+3}" text-anchor="middle" style="fill:#0b2422;font-size:12.5px;font-weight:800">${s}</text></g>`,
};
// 1) الصندوق: يحمي، ينظّم الهواء، يثبّت القطع
ANIM.pccase=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="96" y="18" width="168" height="206" rx="12" fill="#1d2b2a" stroke="#6f8c89" stroke-width="3"/><rect x="108" y="30" width="144" height="182" rx="8" fill="#0b1716"/></g>
<rect x="122" y="44" width="92" height="120" rx="4" fill="#1b5e3b"/><rect x="152" y="62" width="30" height="30" rx="3" fill="#c9a227"/><rect x="190" y="56" width="6" height="44" fill="#2f80ed"/><rect x="199" y="56" width="6" height="44" fill="#2f80ed"/><rect x="130" y="118" width="78" height="9" rx="2" fill="#e5485d"/>
<rect x="122" y="176" width="92" height="28" rx="4" fill="#556"/>
${AG.fan(236,70,14,'')}${AG.fan(236,112,14,'')}${AG.fan(130,200,10,'')}
<g class="on1">${[0,1,2,3,4].map(i=>`<circle class="dust d${i}" cx="${30+i*9}" cy="${40+i*36}" r="4" fill="#c8b38a"/>`).join('')}</g>
<g class="on1 hl1"><path d="M96 36v170" stroke="#17b890" stroke-width="5" stroke-linecap="round"/></g>
<g class="on2"><path class="flow fl2" d="M300 72h-48M300 112h-48" stroke="#7fd3ff" stroke-width="5" stroke-linecap="round"/><path class="flow fl2" d="M108 60h-60" stroke="#ff8a65" stroke-width="5" stroke-linecap="round"/>${AG.t(320,96,'هواء بارد','#7fd3ff','lb2')}${AG.t(52,46,'هواء ساخن','#ff8a65','lb2')}</g>
<g class="on3 hl3">${[[126,48],[208,48],[126,158],[208,158]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#ffd166"/>`).join('')}</g>
${AG.tag(180,232,'يحمي',"on1 off2")}${AG.tag(180,232,'يبرّد',"on2 off3")}${AG.tag(180,232,'يثبّت',"on3")}
</svg>`;
// 2) المقاسات: ATX ثم Micro-ATX ثم Mini-ITX، ثم اختبار التطابق مع الصندوق
const mbBoard=(w,h,cl,lab)=>`<g class="${cl}"><rect width="${w}" height="${h}" rx="6" fill="#1b5e3b" stroke="#3fa66b" stroke-width="2"/><rect x="${w*.35}" y="${h*.12}" width="${w*.22}" height="${w*.22}" rx="3" fill="#c9a227"/><rect x="${w*.68}" y="${h*.1}" width="5" height="${h*.4}" fill="#2f80ed"/><rect x="${w*.76}" y="${h*.1}" width="5" height="${h*.4}" fill="#2f80ed"/><rect x="${w*.1}" y="${h*.62}" width="${w*.6}" height="7" rx="2" fill="#e5485d"/><text x="${w/2}" y="${h-8}" text-anchor="middle" class="lb">${lab}</text></g>`;
ANIM.formf=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="on0 off1">${AG.t(180,118,'المقاس = الحجم والشكل','#ffd166')}<path d="M120 140h120" stroke="#ffd166" stroke-width="3" marker-end=""/><path d="M120 134v12M240 134v12" stroke="#ffd166" stroke-width="3"/></g>
${mbBoard(130,150,'on1 mv4 b-atx','ATX')}${mbBoard(104,110,'on2 mv4 b-mat','Micro-ATX')}${mbBoard(76,76,'on3 mv4 b-itx','Mini-ITX')}
<g class="on4"><rect x="226" y="30" width="118" height="176" rx="10" fill="none" stroke="#9fb3b1" stroke-width="3" stroke-dasharray="7 5"/>${AG.t(285,222,'صندوق ATX','#9fb3b1','lb2')}<g class="on5"><circle cx="330" cy="40" r="13" fill="#17b890"/><path d="M323 40l5 5l9-10" stroke="#fff" stroke-width="3" fill="none"/></g></g>
</svg>`;
// 3) مزود الطاقة: تيار متردد من الحائط يتحول إلى تيار مستمر يتوزع على القطع
ANIM.psu=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="12" y="84" width="46" height="62" rx="8" fill="#e8eef0"/><circle cx="27" cy="106" r="4" fill="#333"/><circle cx="43" cy="106" r="4" fill="#333"/><circle cx="35" cy="124" r="4" fill="#333"/>${AG.t(35,164,'الحائط','','lb2')}</g>
<path d="M58 115h52" stroke="#555" stroke-width="5"/>
<g class="on1"><path class="flow fl1" d="M60 115q6 -14 12 0t12 0t12 0t12 0" stroke="#ff8a65" stroke-width="3.5" fill="none"/>${AG.t(84,92,'AC متردد','#ff8a65','lb2')}</g>
<g class="hl2"><rect x="110" y="74" width="92" height="82" rx="8" fill="#2b2f33" stroke="#7d868c" stroke-width="2"/>${AG.fan(156,115,26,'')}${AG.t(156,176,'مزود الطاقة PSU')}</g>
<g class="on2"><path d="M202 115h28" stroke="#555" stroke-width="5"/><path class="flow fl2" d="M204 108h24" stroke="#7fd3ff" stroke-width="3.5"/>${AG.t(216,98,'DC مستمر','#7fd3ff','lb2')}</g>
<g class="on3"><path class="flow fl3" d="M230 115C250 115 250 50 270 50M230 115h40M230 115C250 115 250 180 270 180" stroke="#7fd3ff" stroke-width="3.5" fill="none"/>
</g><g class="on3 hl3"><rect x="272" y="30" width="76" height="40" rx="6" fill="#1b5e3b"/>${AG.t(310,55,'اللوحة الأم','','lb2')}<rect x="272" y="96" width="76" height="38" rx="6" fill="#e5485d"/>${AG.t(310,120,'كرت الشاشة','','lb2')}<rect x="272" y="160" width="76" height="40" rx="6" fill="#7b61ff"/>${AG.t(310,185,'التخزين','','lb2')}</g>
</svg>`;
// 4) الواط: عداد يرتفع حسب قوة الجهاز
ANIM.watt=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<path d="M70 180A110 110 0 0 1 290 180" stroke="#24524e" stroke-width="22" fill="none" stroke-linecap="round"/>
<path class="wfill" d="M70 180A110 110 0 0 1 290 180" stroke="#ffd166" stroke-width="22" fill="none" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>
<g class="needle"><path d="M180 180L180 90" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="180" cy="180" r="10" fill="#fff"/></g>
${AG.t(180,30,'الواط = مقدار القوة','#ffd166')}
<g class="on1 off2">${AG.t(180,218,'جهاز عادي ≈ 500 واط','#fff')}</g><g class="on2">${AG.t(180,218,'جهاز ألعاب ≈ 750 واط أو أكثر','#fff')}</g>
</svg>`;
// 5) تحذير: مكثفات تحتفظ بالكهرباء حتى بعد الفصل
ANIM.psuwarn=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg('#3a1414')}
<rect x="90" y="40" width="180" height="140" rx="10" fill="#2b2f33" stroke="#7d868c" stroke-width="2"/>
${[0,1,2].map(i=>`<g class="cap c${i}"><rect x="${118+i*44}" y="80" width="26" height="54" rx="6" fill="#2f80ed"/><rect x="${118+i*44}" y="80" width="26" height="9" rx="3" fill="#9fb3b1"/></g>`).join('')}
<g class="zap on1"><path d="M178 52l-14 30h12l-8 26l24 -34h-12l10 -22z" fill="#ffd166"/></g>
<g class="on0"><circle cx="300" cy="60" r="30" fill="#e5485d"/><path d="M286 46l28 28M314 46l-28 28" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>
${AG.t(180,210,'لا تفتحه أبداً: الكهرباء تبقى في داخله','#ffb4b4')}
</svg>`;
// 6) الكهرباء الساكنة وسوار ESD الحقيقي: حزام قماشي بلوحة معدنية، سلك ملفوف، وملقط تمساح على هيكل الصندوق
ANIM.esd=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="230" y="40" width="112" height="170" rx="8" fill="#3c4447" stroke="#7d868c" stroke-width="3"/><rect x="242" y="54" width="88" height="96" rx="4" fill="#1b5e3b"/><rect x="270" y="74" width="30" height="30" rx="3" fill="#c9a227" class="chip"/>${AG.t(286,226,'هيكل معدني','#bfe3dc','lb2')}
<g class="arm"><path d="M0 120h70q22 0 30 10l40 22q8 6 0 12l-6 2q-6 2 -12 -2l-30 -18h-22q-14 22 -48 22h-22z" fill="#f2c79a"/></g>
<g class="on0 off1 spark"><path d="M150 150l20 -14l-6 14l22 -14" stroke="#ffd166" stroke-width="3.5" fill="none"/><path d="M214 128l40 -24" stroke="#ffd166" stroke-width="3" stroke-dasharray="4 4" class="flow"/></g>
<g class="on1">
 <rect x="52" y="118" width="26" height="44" rx="6" fill="#1f4fb8"/><rect x="52" y="118" width="26" height="44" rx="6" fill="url(#esdK)" opacity=".35"/>
 <rect x="58" y="132" width="14" height="16" rx="3" fill="#c0c8cc" stroke="#7d868c"/>
 <path class="coil" d="M65 162c0 10 10 14 16 18s14 6 18 12s12 8 18 10s14 4 22 10s14 6 22 10s12 4 22 8s14 2 20 -4" stroke="#e5485d" stroke-width="3" fill="none"/>
 <path class="coil" d="M70 168c6 6 14 8 20 12M100 188c6 4 14 6 20 10M130 202c8 4 16 4 24 6" stroke="#ff8c9a" stroke-width="1.5" fill="none"/>
 <g transform="translate(222 184)"><path d="M0 0l18 -8l6 4l-18 10z" fill="#c0c8cc"/><path d="M0 0l18 8l6 -4l-18 -10z" fill="#9aa4aa"/><circle cx="2" cy="0" r="3" fill="#7d868c"/></g>
 ${AG.t(110,92,'سوار ESD','#ffd166')}
</g>
<g class="on2"><path class="flow fl2" d="M65 162c0 10 10 14 16 18s14 6 18 12s12 8 18 10s14 4 22 10s14 6 22 10s12 4 22 8s14 2 20 -4" stroke="#ffd166" stroke-width="3" fill="none" stroke-dasharray="3 9"/>${AG.t(286,30,'القطع بأمان','#17b890','lb2')}</g><g class="on2 hl2"><circle cx="285" cy="89" r="22" fill="none" stroke="#17b890" stroke-width="3"/></g>
</svg>`;
// 7) خطوات قبل فتح الجهاز
ANIM.safe4=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['أطفئ',0],['افصل السلك',1],['البس السوار',2],['أمسك الأطراف',3]].map(([s,i])=>`<g class="on${i} hl${i}"><rect x="${14+i*86}" y="54" width="76" height="110" rx="12" fill="#16504b" stroke="#2c736c"/><circle cx="${52+i*86}" cy="44" r="14" fill="#ffd166"/><text x="${52+i*86}" y="49" text-anchor="middle" style="fill:#0b2422;font-weight:800;font-size:14px">${i+1}</text>${AG.t(52+i*86,184,s,'','lb2')}</g>`).join('')}
<g class="on0"><circle cx="52" cy="108" r="22" fill="none" stroke="#fff" stroke-width="4"/><path d="M52 82v24" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
<g class="on1"><rect x="118" y="100" width="20" height="26" rx="3" fill="#e8eef0"/><path d="M122 100v-10M134 100v-10" stroke="#e8eef0" stroke-width="3"/><path class="mv1" style="--a:translate(0,0);--b:translate(0,16px)" d="M128 126v22" stroke="#555" stroke-width="5"/><path d="M150 88l12 -12" stroke="#e5485d" stroke-width="3"/></g>
<g class="on2"><rect x="222" y="92" width="34" height="22" rx="6" fill="#1f4fb8"/><rect x="232" y="97" width="14" height="12" rx="2" fill="#c0c8cc"/><path d="M239 114c0 14 10 18 4 30" stroke="#e5485d" stroke-width="3" fill="none"/></g>
<g class="on3"><rect x="292" y="96" width="52" height="30" rx="3" fill="#1b5e3b"/><rect x="300" y="126" width="36" height="5" fill="#c9a227"/><circle cx="290" cy="111" r="7" fill="#f2c79a"/><circle cx="346" cy="111" r="7" fill="#f2c79a"/></g>
</svg>`;
// 8) اللوحة الأم: مدينة، وخريطة يُشار فيها لكل جزء لحظة ذكره، وشرطي المرور (الشيبست)
ANIM.mb=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="20" y="12" width="320" height="216" rx="10" fill="#17583a" stroke="#2f8a5a" stroke-width="2"/>
<g stroke="#3fa66b" stroke-width="2" fill="none" opacity=".75"><path id="mbt1" d="M156 66H220V70"/><path d="M156 80H226"/><path d="M128 104V150H180"/><path d="M180 150H250V170"/><path d="M250 170V196H300"/><path d="M128 104V118H60"/><path d="M220 150V128H300"/></g>
<g class="road" data-hl="city2 city3"><path class="flow" d="M156 66H220M156 80H226M128 104V150H250V196H300M128 118H60" stroke="#ffd166" stroke-width="2.5" fill="none" stroke-dasharray="4 10"/></g>
<g class="p-io" data-hl="map4"><rect x="28" y="22" width="34" height="74" rx="4" fill="#4a5258"/>${[0,1,2,3].map(i=>`<rect x="34" y="${28+i*16}" width="22" height="10" rx="2" fill="#9aa4aa"/>`).join('')}</g>
<g class="p-cpu" data-hl="map1"><rect x="100" y="38" width="56" height="56" rx="5" fill="#c9a227"/><rect x="110" y="48" width="36" height="36" rx="3" fill="#e3c25a"/>${AG.t(128,71,'CPU','#4a3b00','lb2')}</g>
<g class="p-ram" data-hl="map2">${[0,1,2,3].map(i=>`<rect x="${232+i*12}" y="26" width="7" height="86" rx="2" fill="#2f80ed"/>`).join('')}</g>
<g class="p-pwr"><rect x="294" y="34" width="14" height="66" rx="3" fill="#f2994a"/></g>
<g class="p-m2"><rect x="96" y="112" width="70" height="10" rx="3" fill="#7b61ff"/></g>
<g class="p-pci" data-hl="map3"><rect x="40" y="136" width="150" height="11" rx="3" fill="#e5485d"/><rect x="40" y="170" width="56" height="9" rx="3" fill="#e5485d"/></g>
<g class="p-chip" data-hl="chip0 chip1 chip2"><rect x="212" y="134" width="44" height="40" rx="5" fill="#8c9599"/><rect x="220" y="142" width="28" height="24" rx="3" fill="#a9b2b6"/></g>
<g class="p-sata">${[0,1,2].map(i=>`<rect x="300" y="${180+i*12}" width="28" height="8" rx="2" fill="#17b890"/>`).join('')}</g>
<g class="p-bat"><circle cx="150" cy="196" r="13" fill="#d8dee0"/></g>
<g class="cityhouses" data-hl="city1">${[[128,30,'#ffd166'],[250,18,'#7fd3ff'],[312,176,'#c3b6ff']].map(([x,y,c])=>`<path d="M${x-10} ${y+6}l10 -9l10 9v10h-20z" fill="${c}" stroke="#0b2422" stroke-width="1.5"/>`).join('')}</g>
<g class="cars" data-hl="city3">${[0,1,2,3].map(i=>`<rect class="car car${i}" width="9" height="5" rx="2" fill="${['#ffd166','#fff','#7fd3ff','#ff8a65'][i]}"/>`).join('')}</g>
${AG.ring(100,38,56,56,'r-cpu','map1')}${AG.ring(232,26,43,86,'r-ram','map2')}${AG.ring(40,136,150,43,'r-pci','map3')}${AG.ring(28,22,34,74,'r-io','map4')}${AG.ring(212,134,44,40,'r-chip','chip0 chip1 chip2')}
${AG.tag(128,118,'مقبس المعالج','tg','map1')}${AG.tag(254,130,'فتحات الرام','tg','map2')}${AG.tag(115,200,'فتحات التوسعة','tg','map3')}${AG.tag(100,112,'المنافذ الخلفية','tg','map4')}${AG.tag(234,204,'الشيبست','tg','chip0 chip1 chip2')}
<g class="cop" data-hl="chip0 chip1 chip2"><circle cx="234" cy="118" r="9" fill="#f2c79a"/><rect x="226" y="104" width="16" height="6" rx="2" fill="#1f4fb8"/><path d="M220 130l-10 -8M248 130l10 -8" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/></g>
</svg>`;
// 9) الإقلاع: زر التشغيل ← شريحة BIOS تستيقظ ← تفحص المعالج ثم الذاكرة ثم الشاشة ← تفتح الباب لنظام التشغيل
ANIM.boot=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><circle cx="46" cy="60" r="26" fill="#16504b" stroke="#17b890" stroke-width="3"/><path d="M46 44v14" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M36 50a14 14 0 1 0 20 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>${AG.t(46,104,'زر التشغيل','','lb2')}</g>
<g class="on0"><path class="flow fl0" d="M72 60H120" stroke="#ffd166" stroke-width="3" stroke-dasharray="5 7"/></g>
<g class="biosc on0"><rect x="122" y="36" width="70" height="48" rx="6" fill="#ffd166"/>${AG.t(157,65,'BIOS','#3a2c00')}</g>
${[['المعالج',1,'#c9a227'],['الذاكرة',2,'#2f80ed'],['الشاشة',3,'#f2994a']].map(([s,i,c])=>`<g class="chk${i} hl${i}"><rect x="${30+(i-1)*84}" y="128" width="70" height="50" rx="8" fill="${c}"/>${AG.t(65+(i-1)*84,158,s,'#0b2422')}<g class="on${i}"><circle cx="${94+(i-1)*84}" cy="128" r="11" fill="#17b890"/><path d="M${89+(i-1)*84} 128l4 4l7 -8" stroke="#fff" stroke-width="3" fill="none"/></g></g>`).join('')}
<g class="scan on1"><path class="flow" d="M157 84V118" stroke="#ffd166" stroke-width="3" stroke-dasharray="5 7"/></g>
<g class="door hl4"><rect x="280" y="40" width="62" height="150" rx="6" fill="#0a2d2a" stroke="#6f8c89" stroke-width="3"/><g class="leaf"><rect x="280" y="40" width="62" height="150" rx="6" fill="#8b5e34"/><circle cx="330" cy="118" r="4" fill="#ffd166"/></g><g class="on4">${AG.t(311,110,'نظام','#7fd3ff','lb2')}${AG.t(311,126,'التشغيل','#7fd3ff','lb2')}</g></g>
</svg>`;
// 10) الإقلاع الآمن: سلسلة توقيعات، والبرنامج الخبيث يُرفض
ANIM.secboot=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['UEFI',0],['محمّل الإقلاع',1],['ويندوز/لينكس',2]].map(([s,i])=>`<g class="on0"><rect x="${16+i*118}" y="70" width="92" height="56" rx="10" fill="#16504b" stroke="#17b890" stroke-width="2"/>${AG.t(62+i*118,103,s,'','lb2')}<g class="on${i}"><rect x="${50+i*118}" y="52" width="24" height="18" rx="3" fill="#17b890"/><path d="M${55+i*118} 52v-6a7 7 0 0 1 14 0v6" stroke="#17b890" stroke-width="3" fill="none"/></g></g>`).join('')}
<path d="M108 98h26M226 98h26" stroke="#17b890" stroke-width="3"/>
<g class="on1 bad"><rect x="134" y="160" width="92" height="44" rx="10" fill="#e5485d"/>${AG.t(180,187,'برنامج خبيث','#fff','lb2')}</g>
<g class="on2"><path d="M168 150l24 -24M192 150l-24 -24" stroke="#e5485d" stroke-width="5" stroke-linecap="round"/>${AG.t(180,228,'لا توقيع موثوق = لا تشغيل','#ffd166')}</g>
</svg>`;
// 11) الأنوية: مهام تنتظر، نواة واحدة بطيئة ثم ثماني أنوية تعمل معاً
ANIM.cores=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="120" y="40" width="160" height="160" rx="12" fill="#c9a227"/><rect x="132" y="52" width="136" height="136" rx="8" fill="#3a3220"/>
${[...Array(8)].map((_,i)=>`<g class="core k${i} ${i?'on2':''}"><rect x="${140+(i%4)*32}" y="${68+Math.floor(i/4)*56}" width="26" height="44" rx="4" fill="#17b890"/></g>`).join('')}
<g class="on0">${AG.t(200,226,'GHz = كم خطوة في الثانية','#ffd166','lb2')}</g>
<g class="clk on0"><circle cx="40" cy="60" r="22" fill="none" stroke="#ffd166" stroke-width="4"/><path d="M40 60V44M40 60l10 6" stroke="#ffd166" stroke-width="3" stroke-linecap="round"/></g>
<g class="tasks">${[...Array(8)].map((_,i)=>`<rect class="task t${i}" x="${20+(i%2)*26}" y="${110+Math.floor(i/2)*22}" width="20" height="14" rx="3" fill="#fff"/>`).join('')}</g>
<g class="on1 off2">${AG.t(200,30,'نواة واحدة = موظف واحد','#fff','lb2')}</g><g class="on2">${AG.t(200,30,'8 أنوية = 8 موظفين معاً','#fff','lb2')}</g>
</svg>`;
// 12) التبريد: حرارة ← معجون ← مبرد بزعانف ← مروحة تدفع الهواء
ANIM.cool=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="40" y="196" width="280" height="22" rx="4" fill="#17583a"/><rect class="hotcpu" x="140" y="176" width="80" height="20" rx="3" fill="#c9a227"/>
<g class="heat on0 off2">${[0,1,2].map(i=>`<path class="wave w${i}" d="M${158+i*22} 170q-6 -10 0 -20t0 -20" stroke="#ff6b4a" stroke-width="3" fill="none"/>`).join('')}</g>
<g class="on1"><rect x="140" y="170" width="80" height="6" rx="2" fill="#d8dee0"/>${AG.t(282,180,'معجون حراري','#d8dee0','lb2')}<path d="M230 176h14" stroke="#d8dee0"/></g>
<g class="on1"><rect x="110" y="120" width="140" height="50" rx="4" fill="#9aa4aa"/>${[...Array(9)].map((_,i)=>`<rect x="${116+i*15}" y="72" width="8" height="50" fill="#c0c8cc"/>`).join('')}${AG.t(60,112,'المبرّد','#c0c8cc','lb2')}</g>
<g class="on2">${AG.fan(180,48,30,'')}<path class="flow fl2" d="M110 40H40M250 40H320" stroke="#7fd3ff" stroke-width="4" stroke-linecap="round"/></g>
<g class="on2">${AG.t(180,232,'الحرارة تخرج والمعالج يبقى بارداً','#7fd3ff','lb2')}</g>
</svg>`;
// 13) حجم الرام: طاولة صغيرة تمتلئ ثم طاولة أكبر تتسع لبرامج أكثر
const anWin=(x,y,c,cl)=>`<g class="${cl}"><rect x="${x}" y="${y}" width="44" height="34" rx="4" fill="#fff"/><rect x="${x}" y="${y}" width="44" height="8" rx="3" fill="${c}"/></g>`;
ANIM.ramsize=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="small off1"><rect x="110" y="150" width="140" height="14" rx="4" fill="url(#anDesk)"/>${anWin(118,112,'#2f80ed','')}${anWin(166,112,'#17b890','')}${anWin(214,112,'#e5485d','shake')}${AG.t(180,196,'رام صغيرة: البرامج تتزاحم','#ffb4b4','lb2')}</g>
<g class="on1"><rect x="20" y="170" width="320" height="14" rx="4" fill="url(#anDesk)"/>${[['#2f80ed',0],['#17b890',1],['#e5485d',2],['#f2994a',3],['#7b61ff',4],['#ffd166',5]].map(([c,i])=>anWin(30+i*52,132-(i%2)*44,c,'pop p'+i)).join('')}${AG.t(180,214,'رام أكبر: برامج أكثر بلا بطء','#7fd3ff','lb2')}</g>
</svg>`;
// 14) أحجام الرام: أعمدة تكبر
ANIM.ramgb=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<path d="M30 200H330" stroke="#2c736c" stroke-width="2"/>
${[['8 GB','استخدام عادي',60,0],['16 GB','تعلّم وبرمجة',110,1],['32 GB','مختبرات افتراضية',165,2]].map(([g,s,h,i])=>`<g class="on${i}"><path class="bar" d="M${80+i*100} 200V${200-h}" stroke="${['#2f80ed','#17b890','#7b61ff'][i]}" stroke-width="60" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/>${AG.t(80+i*100,190-h,g,'#fff')}${AG.t(80+i*100,224,s,'','lb2')}</g>`).join('')}
</svg>`;
// 15) المنافذ الخلفية: كل منفذ يُضاء وكابله يدخل لحظة ذكره
ANIM.ports=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="40" y="70" width="280" height="90" rx="8" fill="#4a5258" stroke="#7d868c" stroke-width="2"/>
<g class="pt hl0"><rect x="60" y="96" width="34" height="14" rx="2" fill="#1b1f22"/><rect x="66" y="99" width="22" height="5" fill="#2f80ed"/>${AG.t(77,186,'USB','','lb')}</g>
<g class="pt hl1"><path d="M120 96h44v10l-5 6h-34l-5 -6z" fill="#1b1f22"/>${AG.t(142,186,'HDMI','','lb')}</g>
<g class="pt hl2"><rect x="186" y="90" width="40" height="34" rx="3" fill="#1b1f22"/><rect x="196" y="112" width="20" height="8" fill="#555"/>${AG.t(206,186,'RJ45','','lb')}</g>
<g class="pt hl3">${['#7cc576','#ef8bb5','#6aa6e8'].map((c,i)=>`<circle cx="${256+i*20}" cy="106" r="7" fill="${c}"/><circle cx="${256+i*20}" cy="106" r="3" fill="#1b1f22"/>`).join('')}${AG.t(276,186,'صوت','','lb')}</g>
<g class="mv0 on0 hl0" style="--a:translate(0,-40px);--b:translate(0,0)"><rect x="64" y="56" width="26" height="30" rx="3" fill="#ccd"/><path d="M77 56V20" stroke="#ccd" stroke-width="5"/></g>
<g class="mv1 on1 hl1" style="--a:translate(0,-40px);--b:translate(0,0)"><rect x="126" y="58" width="32" height="30" rx="3" fill="#222"/><path d="M142 58V20" stroke="#222" stroke-width="6"/></g>
<g class="mv2 on2 hl2" style="--a:translate(0,-40px);--b:translate(0,0)"><rect x="192" y="52" width="28" height="30" rx="3" fill="#8fd0ff" opacity=".9"/><path d="M206 52V20" stroke="#2f80ed" stroke-width="5"/></g>
<g class="mv3 on3 hl3" style="--a:translate(0,-40px);--b:translate(0,0)"><rect x="252" y="62" width="10" height="30" rx="3" fill="#7cc576"/><path d="M257 62V20" stroke="#7cc576" stroke-width="4"/></g>
</svg>`;
// 16) فلاشة مجهولة: تُوصل فيخرج منها برنامج خبيث، والحل ألا توصلها
ANIM.badusb=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="170" y="50" width="170" height="110" rx="8" fill="#1b1f22" stroke="#7d868c" stroke-width="3"/><rect x="182" y="62" width="146" height="86" rx="4" fill="#0e3a37" class="lscr"/><rect x="150" y="160" width="210" height="14" rx="4" fill="#4a5258"/>
<g class="mv0" style="--a:translate(-60px,0);--b:translate(0,0)"><rect x="60" y="150" width="60" height="26" rx="5" fill="#e5485d"/><rect x="120" y="156" width="20" height="14" rx="2" fill="#c0c8cc"/>${AG.t(90,168,'؟','#fff')}</g>
<g class="on1 bug"><circle cx="255" cy="105" r="16" fill="#e5485d"/><path d="M240 95l-10 -8M270 95l10 -8M239 110h-12M271 110h12M242 122l-9 8M268 122l9 8" stroke="#e5485d" stroke-width="3"/><circle cx="250" cy="101" r="3" fill="#fff"/><circle cx="260" cy="101" r="3" fill="#fff"/></g>
<g class="on2"><path d="M40 70l40 -14l40 14v30c0 28 -18 44 -40 54c-22 -10 -40 -26 -40 -54z" fill="#17b890"/><path d="M64 98l12 12l22 -24" stroke="#fff" stroke-width="5" fill="none"/>${AG.t(80,196,'لا توصل ما لا تعرف مصدره','#ffd166','lb2')}</g>
</svg>`;

// ===== النصوص الجديدة: كل «هنا» جملة مستقلة حتى يُشار للجزء لحظة ذكره =====
(function(){const H=SHOWS['cyber-basics~hw'];if(!H)return;
H[1]={t:'الصندوق وعامل الشكل',sc:[
 {t:'هذا هو الصندوق',v:{i:'case',l:'صندوق حاسوب Case'},x:'هذا صندوق الحاسوب. نسميه Case. هو البيت الذي تسكن فيه كل القطع.'},
 {t:'لماذا نحتاجه؟',v:{an:'pccase'},x:'للصندوق ثلاث وظائف. أولاً يحمي القطع من الغبار والضربات. ثانياً ينظّم الهواء: يدخل البارد من الأمام ويخرج الساخن من الخلف. ثالثاً يثبّت كل قطعة في مكانها بالبراغي.'},
 {t:'ما معنى عامل الشكل؟',v:{an:'formf'},x:'عامل الشكل يعني ببساطة: المقاس. أكبرها مقاس إيه تي إكس، وهو المعتاد. ثم مايكرو إيه تي إكس، وهو أصغر قليلاً. ثم ميني آي تي إكس، وهو صغير جداً. الصندوق يجب أن يتسع لمقاس اللوحة الأم. إذا تطابقا، يدخل كل شيء بسهولة.'}]};
H[2]={t:'مزود الطاقة PSU',sc:[
 {t:'قلب الكهرباء',v:{i:'psu',l:'مزود الطاقة PSU'},x:'هذه القطعة اسمها مزود الطاقة. هي التي تأخذ الكهرباء من الحائط وتوزعها على كل القطع.'},
 {t:'من الحائط إلى القطع',v:{an:'psu'},x:'الكهرباء تبدأ من مقبس الحائط. الحائط يعطي تياراً متردداً قوياً، يتأرجح ذهاباً وإياباً. مزود الطاقة يحوّله إلى تيار مستمر هادئ. ثم يوزعه على اللوحة الأم وكرت الشاشة والتخزين.'},
 {t:'كم واط أحتاج؟',v:{an:'watt'},x:'الواط هو مقدار القوة. جهاز عادي يكفيه حوالي خمسمئة واط. أما جهاز الألعاب مع كرت شاشة قوي فيحتاج سبعمئة وخمسين أو أكثر.'},
 {t:'تحذير مهم',v:{an:'psuwarn'},x:'لا تفتح مزود الطاقة أبداً. في داخله مكثفات تحتفظ بكهرباء خطيرة حتى بعد فصله.'}]};
H[3]={t:'السلامة أولاً',sc:[
 {t:'الكهرباء الساكنة',v:{an:'esd'},x:'هل لمست مقبض باب وشعرت بلسعة صغيرة؟ هذه كهرباء ساكنة، وقد تحرق قطع الحاسوب. الحل هو سوار إي إس دي: حزام على المعصم فيه قطعة معدنية، وسلك ينتهي بملقط نشبكه في هيكل الصندوق المعدني. فتمشي الكهرباء من جسمك عبر السلك إلى الهيكل، بعيداً عن القطع.'},
 {t:'قبل أن تفتح الجهاز',v:{an:'safe4'},x:'أولاً أطفئ الجهاز. ثانياً افصل سلك الكهرباء. ثالثاً البس السوار أو المس جسماً معدنياً. رابعاً أمسك القطع من أطرافها لا من دوائرها.'},
 {t:'احمِ نفسك',v:{i:'esd',l:'سوار مضاد للكهرباء الساكنة'},x:'تذكّر دائماً: سلامتك أهم من أي جهاز. لا تتسرع، ولا تعمل والكهرباء موصولة.'}]};
H[4]={t:'اللوحة الأم',sc:[
 {t:'المدينة التي تجمع الكل',v:{i:'mb',l:'اللوحة الأم Motherboard'},x:'هذه هي اللوحة الأم. أكبر لوحة في الجهاز. كل القطع تُركّب عليها.'},
 {t:'مثل شوارع المدينة',v:{an:'mb',m:'city'},x:'تخيّلها مدينة. المعالج بيت، والرام بيت، والتخزين بيت. والخطوط النحاسية على اللوحة هي الشوارع. والبيانات تسير عليها مثل السيارات بين البيوت.'},
 {t:'خريطة المدينة',v:{an:'mb',m:'map'},x:'لنتعرف على أهم الأماكن. هنا مقبس المعالج. وهنا فتحات الرام. وهنا فتحات التوسعة، ومنها فتحة كرت الشاشة. وهنا المنافذ الخلفية التي توصل بها الأجهزة.'},
 {t:'شرطي المرور',v:{an:'mb',m:'chip'},x:'وهذه الشريحة اسمها تشيب سِت. هي مثل شرطي المرور. تنظّم من يتكلم مع من على اللوحة.'}]};
H[5]={t:'BIOS و UEFI',sc:[
 {t:'أول من يستيقظ',v:{an:'boot'},x:'عندما تضغط زر التشغيل، يستيقظ برنامج صغير على اللوحة الأم اسمه بايوس. أولاً يفحص المعالج. ثم يفحص الذاكرة. ثم يفحص الشاشة. وإذا كان كل شيء سليماً، يفتح الباب لنظام التشغيل.'},
 {t:'الشكل القديم',v:{i:'bios',l:'BIOS قديم'},x:'هذه شاشة البايوس القديم. شاشة زرقاء بسيطة، تتحكم فيها بالكيبورد فقط.'},
 {t:'الشكل الحديث',v:{i:'uefi',l:'UEFI حديث'},x:'وهذه شاشة يو إي إف آي الحديثة. أجمل، وتعمل بالماوس، وأكثر أماناً. أغلب الأجهزة اليوم تستخدمها.'},
 {t:'الإقلاع الآمن',v:{an:'secboot'},x:'خاصية الإقلاع الآمن تتحقق من توقيع كل برنامج قبل تشغيله. إذا حاول برنامج خبيث أن يعمل قبل النظام، تجده بلا توقيع موثوق. فيرفض تشغيله فوراً ويحمي جهازك.'}]};
H[6]={t:'المعالج CPU',sc:[
 {t:'العقل',v:{i:'cpu',l:'المعالج CPU'},x:'هذا هو المعالج. قطعة صغيرة بحجم كف اليد تقريباً، لكنها العقل الذي ينفّذ كل شيء.'},
 {t:'الموظف السريع جداً',v:{an:'office',m:'cpu'},x:'تذكّر موظف المكتب. المعالج ينفّذ مليارات الأوامر الصغيرة في الثانية الواحدة.'},
 {t:'السرعة والأنوية',v:{an:'cores'},x:'الجيجاهيرتز تعني كم خطوة ينفذ المعالج في الثانية. والنواة مثل موظف واحد ينجز المهام واحدة بعد واحدة. ومعالج بثماني أنوية يعني ثمانية موظفين يعملون معاً، فتنتهي المهام أسرع.'},
 {t:'أين يجلس؟',v:{i:'socket',l:'المقبس Socket'},x:'يجلس المعالج في مكان خاص على اللوحة الأم اسمه المقبس. وكل معالج يحتاج مقبساً يناسبه.'},
 {t:'لا تنسَ التبريد',v:{an:'cool'},x:'المعالج يسخن كثيراً أثناء العمل. نضع فوقه طبقة معجون حراري ثم مبرّداً معدنياً بزعانف. ثم مروحة تدفع الحرارة بعيداً.'}]};
H[7]={t:'الذاكرة RAM',sc:[
 {t:'سطح المكتب',v:{i:'dimm',l:'شريحة ذاكرة RAM'},x:'هذه شريحة الرام. هي سطح المكتب الذي يضع عليه المعالج ما يحتاجه الآن.'},
 {t:'مكتب أكبر = راحة أكثر',v:{an:'ramsize'},x:'إذا كان سطح المكتب صغيراً، تتزاحم البرامج ويبطؤ الجهاز. وكلما كان أكبر، استطعت فتح برامج أكثر في نفس الوقت بدون بطء.'},
 {t:'تُمسح عند الإطفاء',v:{an:'ramssd'},x:'الرام تحمل الملفات التي تعمل عليها الآن. والتخزين يحفظ نسخة دائمة. عندما تطفئ الجهاز، تفرغ الرام. أما التخزين فيبقى كما هو. لذلك احفظ عملك دائماً.'},
 {t:'كم أحتاج؟',v:{an:'ramgb'},x:'ثمانية جيجا للاستخدام العادي. ستة عشر مريحة للتعلم والبرمجة. واثنان وثلاثون إذا أردت تشغيل مختبرات أمن سيبراني كثيرة.'}]};
H[8]={t:'بطاقات التوسعة والمنافذ',sc:[
 {t:'أضف قدرات جديدة',v:{i:'gpu',l:'كرت الشاشة GPU'},x:'بطاقات التوسعة تضيف قدرات جديدة للجهاز. أشهرها كرت الشاشة، وهو مسؤول عن الصورة والألعاب.'},
 {t:'بطاقة الشبكة',v:{i:'nic',l:'بطاقة الشبكة NIC'},x:'وهذه بطاقة الشبكة. هي باب الجهاز إلى الإنترنت. سنحتاجها كثيراً في الأمن السيبراني.'},
 {t:'المنافذ = أبواب الجهاز',v:{an:'ports'},x:'هذا منفذ يو إس بي، يوصل به كل شيء تقريباً. وهذا منفذ إتش دي إم آي، ينقل الصورة والصوت إلى الشاشة. وهذا منفذ آر جي فورتي فايف لكابل الإنترنت. وهذه منافذ الصوت للسماعات والميكروفون.'},
 {t:'لمسة أمنية',v:{an:'badusb'},x:'تخيّل أنك وجدت فلاشة لا تعرف مصدرها ووصلتها. قد يخرج منها برنامج خبيث يصيب جهازك فوراً. لذلك لا توصل أبداً فلاشة مجهولة المصدر. وبهذا أنهينا جولة العتاد. أحسنت!'}]};
})();
