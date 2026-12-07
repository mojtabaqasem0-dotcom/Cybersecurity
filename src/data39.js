// ================= v3.2: وحدتا «شبكات A+» و«أمن A+» مشاهد مرسومة متحركة =================
// مولّدات عامة يعاد استخدامها في باقي الوحدات
const ASTEPS=(list,cols)=>{cols=cols||3;const rows=Math.ceil(list.length/cols),gy=rows>1?(200/rows):0;return `<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}${list.map((s,i)=>{const x=i%cols,y=Math.floor(i/cols),cx=300-x*(240/(cols-1||1)),cy=rows>1?50+y*gy:100;return `<g class="on${i} hl${i}"><circle cx="${cx}" cy="${cy}" r="24" fill="${i===list.length-1?'#ffd166':'#17b890'}"/><text x="${cx}" y="${cy+7}" text-anchor="middle" style="fill:#0b2422;font:800 18px Readex Pro">${i+1}</text>${AG.t(cx,cy+44,s,'#fff','lb2')}${x<cols-1&&i<list.length-1?`<path d="M${cx-30} ${cy}h-${240/(cols-1)-60}" stroke="#7fa19d" stroke-width="3" stroke-dasharray="6 5"/>`:''}</g>`}).join('')}</svg>`};
const ATERM=(lines,prompt)=>`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}<rect x="10" y="14" width="340" height="212" rx="10" fill="#0c0c0c" stroke="#4a5958"/><rect x="10" y="14" width="340" height="20" rx="10" fill="#2b3b3a"/><circle cx="26" cy="24" r="4" fill="#e5485d"/><circle cx="40" cy="24" r="4" fill="#ffd166"/><circle cx="54" cy="24" r="4" fill="#17b890"/>
${lines.map((r,i)=>`<g class="on${i} hl${i}"><text x="20" y="${60+i*(170/lines.length)}" direction="ltr" text-anchor="start" style="fill:#7fd1a6;font:700 13px monospace">${prompt||'$'} <tspan fill="#ffd166">${r[0]}</tspan></text><text x="20" y="${78+i*(170/lines.length)}" direction="ltr" text-anchor="start" style="fill:#e6e6e6;font:12px monospace">${r[1]}</text></g>`).join('')}</svg>`;
const ABOX=(x,y,w,h,c,t,cl)=>`<g class="${cl||''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#1d2b2a" stroke="${c}" stroke-width="3"/>${AG.t(x+w/2,y+h/2+5,t,'#fff','lb2')}</g>`;
const APC=(x,y,c,s)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><rect x="-22" y="-18" width="44" height="30" rx="3" fill="#2b3b3a" stroke="${c||'#7fa19d'}" stroke-width="2"/><rect x="-18" y="-14" width="36" height="22" fill="${c||'#2f80ed'}" opacity=".6"/><rect x="-8" y="12" width="16" height="6" fill="#4a5958"/></g>`;
// ---------- شبكات A+ ----------
ANIM.ipaddr=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-ipaddr .env{transform:translate(0,0);transition:transform 1.6s}.an-ipaddr.st0 .env{transform:translate(210px,0)}')}
<g class="hl0">${[[60,'192.168.1.5'],[270,'192.168.1.9']].map(([x,a])=>`<path d="M${x-40} 140l40-34 40 34v60h-80z" fill="#2f80ed"/>${APC(x,170,'#cfe3ff',.8)}<rect x="${x-50}" y="210" width="100" height="22" rx="6" fill="#ffd166"/><text x="${x}" y="226" text-anchor="middle" direction="ltr" style="fill:#0b2422;font:700 12px monospace">${a}</text>`).join('')}</g>
<g class="env"><rect x="44" y="60" width="44" height="30" rx="3" fill="#fff"/><path d="M44 60l22 16 22-16" stroke="#8a9496" stroke-width="2" fill="none"/><text x="66" y="54" text-anchor="middle" direction="ltr" style="fill:#ffd166;font:700 10px monospace">to .9</text></g>
</svg>`;
ANIM.iprange=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><path d="M20 120l80-60 80 60v100h-160z" fill="#1d2b2a" stroke="#17b890" stroke-width="3"/>${APC(70,160,'#17b890',.8)}${APC(130,160,'#17b890',.8)}<text x="100" y="206" text-anchor="middle" direction="ltr" style="fill:#17b890;font:700 12px monospace">192.168.x.x</text>${AG.t(100,108,'داخل البيت','#fff','lb2')}</g>
<g class="hl0 on1 hl1"><rect x="196" y="40" width="70" height="30" rx="6" fill="#2b3b3a" stroke="#ffd166" stroke-width="2"/>${AG.t(231,60,'الراوتر','#ffd166','lb2')}<path d="M180 150L231 70" stroke="#7fa19d" stroke-width="3"/></g>
<g class="on1 hl1"><circle cx="310" cy="120" r="40" fill="#2f80ed"/><path d="M270 120h80M310 80v80M282 96q28 10 56 0M282 144q28-10 56 0" stroke="#cfe3ff" stroke-width="2" fill="none"/><path d="M266 55L290 92" stroke="#7fa19d" stroke-width="3"/>${AG.t(310,186,'الإنترنت يرى','#fff','lb2')}${AG.t(310,204,'العنوان العام فقط','#ffd166','lb2')}</g>
</svg>`;
ANIM.aptports=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="60" y="20" width="160" height="200" rx="6" fill="#4a5958"/><rect x="60" y="20" width="160" height="26" fill="#2f80ed"/><text x="140" y="38" text-anchor="middle" direction="ltr" style="fill:#fff;font:700 12px monospace">IP 93.184.216.34</text></g>
${[['22','SSH'],['80','HTTP'],['443','HTTPS'],['53','DNS']].map((r,i)=>`<g class="on1 hl1"><rect x="${74+(i%2)*74}" y="${58+Math.floor(i/2)*80}" width="60" height="66" rx="4" fill="#33403f"/><rect x="${92+(i%2)*74}" y="${84+Math.floor(i/2)*80}" width="24" height="40" fill="#8a6b4a"/><text x="${104+(i%2)*74}" y="${76+Math.floor(i/2)*80}" text-anchor="middle" style="fill:#ffd166;font:800 13px monospace">${r[0]}</text></g>`).join('')}
<g class="hl0">${AG.t(290,90,'العمارة = العنوان','#fff','lb2')}</g><g class="on1">${AG.t(290,130,'الشقة = المنفذ','#ffd166','lb2')}${AG.t(290,160,'كل خدمة في شقة','#9fb3b1','lb2')}</g>
</svg>`;
ANIM.portlist=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['22','دخول آمن SSH','#17b890'],['80','ويب عادي','#8a9496'],['443','ويب مشفّر','#2f80ed'],['53','أسماء المواقع DNS','#ffd166']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="20" y="${18+i*54}" width="320" height="44" rx="22" fill="#1d2b2a" stroke="${r[2]}" stroke-width="3"/><rect x="250" y="${22+i*54}" width="86" height="36" rx="18" fill="${r[2]}"/><text x="293" y="${46+i*54}" text-anchor="middle" style="fill:#0b2422;font:800 17px monospace">${r[0]}</text>${AG.t(135,46+i*54,r[1],'#fff')}${i===2?`<path d="M42 ${30+i*54}h14v-4a7 7 0 0 1 14 0v4" stroke="#2f80ed" stroke-width="3" fill="none"/><rect x="40" y="${30+i*54}" width="32" height="16" rx="3" fill="#2f80ed"/>`:''}</g>`).join('')}
</svg>`;
ANIM.netdev=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${APC(40,190,0,.8)}${APC(110,190,0,.8)}${APC(180,190,0,.8)}<rect x="60" y="120" width="110" height="26" rx="5" fill="#2b3b3a" stroke="#17b890" stroke-width="2"/>${[0,1,2,3,4,5].map(i=>`<rect x="${70+i*16}" y="128" width="10" height="10" fill="#17b890"/>`).join('')}<path class="fl0" d="M40 172L80 146M110 172V146M180 172L150 146" stroke="#17b890" stroke-width="3" stroke-dasharray="6 5"/>${AG.t(115,110,'سويتش: داخل البيت','#17b890','lb2')}</g>
<g class="on1 hl1"><rect x="200" y="120" width="70" height="26" rx="5" fill="#2b3b3a" stroke="#ffd166" stroke-width="2"/><path d="M215 120v-14M255 120v-14" stroke="#ffd166" stroke-width="3"/><path class="fl1" d="M170 133H200M270 133h30" stroke="#ffd166" stroke-width="3" stroke-dasharray="6 5"/><circle cx="326" cy="133" r="24" fill="#2f80ed"/><path d="M302 133h48M326 109v48" stroke="#cfe3ff" stroke-width="2"/>${AG.t(260,96,'راوتر: البيت بالعالم','#ffd166','lb2')}</g>
<g class="on2 hl2"><rect x="250" y="30" width="56" height="18" rx="9" fill="#2b3b3a" stroke="#9b5de5" stroke-width="2"/>${[0,1,2].map(i=>`<path d="M${278-10-i*8} ${28-i*6}q${10+i*8} -${10+i*4} ${20+i*16} 0" stroke="#9b5de5" stroke-width="3" fill="none"/>`).join('')}${AG.t(150,40,'نقطة وصول: واي فاي','#9b5de5','lb2')}</g>
</svg>`;
ANIM.share=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><path d="M140 90h30l10 10h40v60h-80z" fill="#ffd166"/>${AG.t(180,186,'مجلد مشترك','#ffd166','lb2')}</g>
${[[50,60],[50,190],[310,60],[310,190]].map(([x,y])=>`${APC(x,y,0,.9)}<path class="fl0" d="M${x<180?x+24:x-24} ${y}L${x<180?140:220} ${y<120?100:150}" stroke="#7fa19d" stroke-width="2.5" stroke-dasharray="6 5"/>`).join('')}
</svg>`;
ANIM.strict=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${ABOX(20,40,140,60,'#17b890','المشاركة: تعديل')}${ABOX(200,40,140,60,'#e5485d','الملف: قراءة فقط')}</g>
<g class="on1 hl1"><path d="M90 104l90 40M270 104l-90 40" stroke="#7fa19d" stroke-width="3"/><rect x="110" y="146" width="140" height="56" rx="12" fill="#e5485d"/><path d="M128 166h10v-4a6 6 0 0 1 12 0v4" stroke="#fff" stroke-width="3" fill="none"/><rect x="126" y="166" width="26" height="16" rx="3" fill="#fff"/>${AG.t(200,180,'قراءة فقط','#fff')}${AG.t(180,226,'الأشد تقييداً يفوز','#ffd166')}</g>
</svg>`;
ANIM.vmdoll=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-vmdoll .in{transform:scale(0);transform-box:fill-box;transform-origin:center;transition:transform .8s}.an-vmdoll.st0 .in{transform:scale(1)}.an-vmdoll .in2{transition-delay:.6s}')}
<rect x="20" y="20" width="320" height="200" rx="10" fill="#1d2b2a" stroke="#2f80ed" stroke-width="3"/>${AG.t(180,40,'حاسوبك','#2f80ed','lb2')}
<g class="in hl0"><rect x="60" y="54" width="240" height="150" rx="8" fill="#0c0c0c" stroke="#17b890" stroke-width="3"/>${AG.t(180,74,'جهاز افتراضي','#17b890','lb2')}</g>
<g class="in in2 hl0"><rect x="110" y="90" width="140" height="100" rx="6" fill="#2b3b3a" stroke="#ffd166" stroke-width="2"/><circle cx="180" cy="130" r="18" fill="#fff"/><circle cx="174" cy="126" r="3" fill="#000"/><circle cx="186" cy="126" r="3" fill="#000"/><path d="M174 136l6 6 6-6z" fill="#ffd166"/>${AG.t(180,176,'نظام كامل يعمل','#fff','lb2')}</g>
</svg>`;
ANIM.vmlab=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="10" y="14" width="340" height="212" rx="8" fill="#0a5bd8"/><rect x="10" y="206" width="340" height="20" fill="#0b2422"/>
<g class="hl0">${AWIN(40,30,280,160,'VirtualBox: Linux','#4a5958')}<rect x="48" y="56" width="264" height="126" fill="#0c0c0c"/><text x="58" y="84" direction="ltr" style="fill:#7fd1a6;font:700 13px monospace">$ <tspan fill="#ffd166">practice</tspan></text><path d="M150 150l20 -20 20 20-20 20z" fill="#e5485d"/><path d="M110 120h140v50h-140z" fill="none" stroke="#17b890" stroke-width="3" stroke-dasharray="7 5"/></g>
<g class="on0">${AG.t(180,112,'تجربة معزولة','#17b890','lb2')}</g>
<g class="on1 hl1">${AG.t(180,220,'جهازك الأصلي بأمان','#fff','lb2')}</g>
</svg>`;
ANIM.printsec=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><rect x="100" y="80" width="160" height="80" rx="10" fill="#c9cfd1"/><rect x="120" y="50" width="120" height="34" fill="#fff"/><rect x="120" y="150" width="120" height="40" fill="#fff"/><rect x="130" y="96" width="50" height="24" rx="3" fill="#0b2422"/><circle cx="236" cy="108" r="6" fill="#17b890"/>${AG.t(180,214,'الطابعة حاسوب صغير في الشبكة','#fff','lb2')}<path class="fl0" d="M100 120H40M260 120h60" stroke="#7fa19d" stroke-width="3" stroke-dasharray="6 5"/></g>
<g class="on1 hl1"><rect x="20" y="20" width="110" height="34" rx="8" fill="#17b890"/>${AG.t(75,42,'حدّثها','#0b2422')}<rect x="230" y="20" width="120" height="34" rx="8" fill="#ffd166"/>${AG.t(290,42,'غيّر كلمة مرورها','#0b2422','lb2')}</g>
</svg>`;
// ---------- أمن A+ ----------
ANIM.physical=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0">${APC(240,130,'#2f80ed',2)}<path d="M150 150q30-10 50-20" stroke="#f2c9a0" stroke-width="14" stroke-linecap="round"/>${APER(110,170,'#33403f',1.4)}<rect x="94" y="114" width="32" height="10" rx="3" fill="#0b2422"/><path d="M196 174l30-4" stroke="#ffd166" stroke-width="5"/><rect x="226" y="166" width="20" height="10" rx="2" fill="#ffd166"/>${AG.t(180,220,'وصل إليه بيده: تسقط أغلب الحمايات','#e5485d','lb2')}</g>
<g class="on1 hl1"><rect x="290" y="20" width="56" height="70" rx="6" fill="#1d2b2a" stroke="#17b890" stroke-width="3"/><path d="M304 56h14v-6a7 7 0 0 1 14 0" stroke="#17b890" stroke-width="3" fill="none"/>${AG.t(318,108,'احمِ المكان','#17b890','lb2')}</g>
</svg>`;
ANIM.malfam=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['فيروس','يحتاج من يشغّله','#e5485d','<circle r="16" fill="#e5485d"/>'+[0,1,2,3,4,5,6,7].map(a=>`<path d="M0 0L${Math.round(24*Math.cos(a*.785))} ${Math.round(24*Math.sin(a*.785))}" stroke="#e5485d" stroke-width="3"/>`).join('')],['دودة','تنتشر وحدها','#ffd166','<path d="M-24 4q8-14 16 0t16 0 16 0" stroke="#ffd166" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="24" cy="2" r="7" fill="#ffd166"/>'],['حصان طروادة','يتنكر كبرنامج مفيد','#9b5de5','<path d="M-18 20v-26l8-14h14l8 8-6 6-6-2v28z" fill="#9b5de5"/><rect x="-22" y="20" width="40" height="6" fill="#9b5de5"/>'],['فدية','تقفل ملفاتك وتطلب مالاً','#2f80ed','<rect x="-16" y="-4" width="32" height="24" rx="4" fill="#2f80ed"/><path d="M-9 -4v-8a9 9 0 0 1 18 0v8" stroke="#2f80ed" stroke-width="5" fill="none"/><text y="14" text-anchor="middle" style="fill:#fff;font:800 14px Readex Pro">$</text>']].map((r,i)=>`<g class="on${i} hl${i}"><rect x="${(i%2?190:20)}" y="${i<2?16:126}" width="150" height="100" rx="14" fill="#1d2b2a" stroke="${r[2]}" stroke-width="2"/><g transform="translate(${(i%2?190:20)+75} ${i<2?50:160})">${r[3]}</g>${AG.t((i%2?190:20)+75,i<2?92:202,r[0],'#fff','lb2')}${AG.t((i%2?190:20)+75,i<2?108:218,r[1],r[2],'lb2')}</g>`).join('')}
</svg>`;
ANIM.malsigns=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="on0 hl0"><rect x="246" y="40" width="100" height="120" rx="12" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/><path d="M270 120q26-40 52 0z" fill="#5b8c3e"/><ellipse cx="296" cy="120" rx="30" ry="8" fill="#3d5f2a"/><circle cx="330" cy="114" r="7" fill="#5b8c3e"/><rect x="262" y="70" width="68" height="10" rx="5" fill="#33403f"/><rect x="262" y="70" width="14" height="10" rx="5" fill="#e5485d"/>${AG.t(296,184,'بطء مفاجئ','#e5485d','lb2')}</g>
<g class="on1 hl1"><rect x="130" y="40" width="100" height="120" rx="12" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/><rect x="140" y="60" width="80" height="50" rx="6" fill="#ffd166"/>${AG.t(180,90,'اربح جائزة!','#0b2422','lb2')}<rect x="150" y="118" width="60" height="28" rx="6" fill="#e5485d"/>${AG.t(180,137,'إعلان','#fff','lb2')}${AG.t(180,184,'إعلانات غريبة','#e5485d','lb2')}</g>
<g class="on2 hl2"><rect x="14" y="40" width="100" height="120" rx="12" fill="#1d2b2a" stroke="#e5485d" stroke-width="2"/><path d="M46 70h26l10 10v40h-36z" fill="none" stroke="#9fb3b1" stroke-width="3" stroke-dasharray="6 5"/><text x="64" y="108" text-anchor="middle" style="fill:#e5485d;font:800 22px Readex Pro">؟</text>${AG.t(64,184,'ملفات اختفت','#e5485d','lb2')}</g>
<g class="on3 hl3">${AG.t(180,222,'كلها علامات تستحق الفحص','#ffd166')}</g>
</svg>`;
ANIM.isolate=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-isolate .plug{transform:translateX(0);transition:transform 1s .4s}.an-isolate.st0 .plug{transform:translateX(50px)}')}
<g class="hl0">${APC(90,110,'#e5485d',2.2)}<circle cx="90" cy="100" r="12" fill="#e5485d"/>${AG.t(90,180,'جهاز مصاب','#e5485d','lb2')}<path d="M140 120h40" stroke="#ffd166" stroke-width="6"/><g class="plug"><rect x="180" y="112" width="24" height="16" rx="3" fill="#ffd166"/><path d="M204 120h120" stroke="#ffd166" stroke-width="6"/></g>${APC(320,80,0,.8)}${APC(320,160,0,.8)}${AG.t(260,216,'افصله عن الشبكة أولاً','#ffd166','lb2')}</g>
</svg>`;
ANIM.malsteps=ASTEPS(['تأكد','اعزل','عطّل الاستعادة','نظّف','حدّث','علّم المستخدم']);
ANIM.wifilocks=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${[['WEP','قفل مكسور','#e5485d',1],['WPA2','قفل جيد','#2f80ed',0],['WPA3','الأحدث والأقوى','#17b890',0]].map((r,i)=>`<g class="on${i} hl${i}"><g transform="translate(${300-i*120} 100)"><path d="M-18 -10v-14a18 18 0 0 1 36 0${r[3]?'':'v14'}" stroke="${r[2]}" stroke-width="7" fill="none"/><rect x="-28" y="-10" width="56" height="46" rx="8" fill="${r[2]}"/>${r[3]?'<path d="M-10 0l8 12-6 10" stroke="#0b2422" stroke-width="3" fill="none"/>':''}</g><text x="${300-i*120}" y="170" text-anchor="middle" style="fill:${r[2]};font:800 17px monospace">${r[0]}</text>${AG.t(300-i*120,196,r[1],'#fff','lb2')}</g>`).join('')}
</svg>`;
ANIM.routerfix=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect x="120" y="150" width="120" height="40" rx="8" fill="#2b3b3a" stroke="#7fa19d" stroke-width="2"/><path d="M140 150v-30M220 150v-30" stroke="#7fa19d" stroke-width="4"/>${[0,1,2].map(i=>`<circle cx="${150+i*20}" cy="170" r="4" fill="#17b890"/>`).join('')}
${[['غيّر كلمة المرور','#ffd166',20],['عطّل WPS','#e5485d',130],['حدّث الراوتر','#17b890',240]].map((r,i)=>`<g class="on${i} hl${i}"><rect x="${r[2]}" y="30" width="100" height="44" rx="10" fill="#1d2b2a" stroke="${r[1]}" stroke-width="3"/>${AG.t(r[2]+50,57,r[0],'#fff','lb2')}<path d="M${r[2]+50} 74L180 148" stroke="${r[1]}" stroke-width="2" stroke-dasharray="5 4"/></g>`).join('')}
</svg>`;
ANIM.passlen=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-passlen .bar{transform:scaleX(0);transform-box:fill-box;transform-origin:right;transition:transform 1.4s}.an-passlen.st0 .bar{transform:scaleX(1)}')}
<g class="hl0"><rect x="20" y="40" width="320" height="34" rx="8" fill="#1d2b2a"/><text x="180" y="63" text-anchor="middle" direction="ltr" style="fill:#e5485d;font:700 15px monospace">P@ss1</text><rect class="bar" x="300" y="80" width="40" height="14" rx="7" fill="#e5485d"/>${AG.t(240,114,'تُكسر بسرعة','#e5485d','lb2')}
<rect x="20" y="130" width="320" height="34" rx="8" fill="#1d2b2a"/><text x="180" y="153" text-anchor="middle" direction="ltr" style="fill:#17b890;font:700 14px monospace">tamr-nahr-qamar-sayf</text><rect class="bar" x="20" y="170" width="320" height="14" rx="7" fill="#17b890"/>${AG.t(180,212,'عبارة طويلة: قرون لكسرها','#17b890','lb2')}</g>
</svg>`;
ANIM.penguin=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<g class="hl0"><ellipse cx="120" cy="140" rx="54" ry="74" fill="#111"/><ellipse cx="120" cy="156" rx="38" ry="56" fill="#fff"/><circle cx="106" cy="104" r="7" fill="#fff"/><circle cx="134" cy="104" r="7" fill="#fff"/><circle cx="106" cy="104" r="3" fill="#000"/><circle cx="134" cy="104" r="3" fill="#000"/><path d="M110 116h20l-10 10z" fill="#ffd166"/><ellipse cx="96" cy="212" rx="18" ry="7" fill="#ffd166"/><ellipse cx="144" cy="212" rx="18" ry="7" fill="#ffd166"/></g>
<g class="hl0"><rect x="200" y="60" width="140" height="100" rx="8" fill="#0c0c0c" stroke="#4a5958"/><text x="210" y="92" direction="ltr" style="fill:#7fd1a6;font:700 13px monospace">$ _</text>${AG.t(270,190,'نظام المحترفين','#fff','lb2')}</g>
</svg>`;
ANIM.lincmd=ATERM([['ls','Desktop  Documents  notes.txt'],['pwd','/home/ali'],['sudo apt update','[sudo] password for ali:']]);
(function(){
const Z=(k,i,j,v,x)=>{const H=SHOWS[k];if(H&&H[i]&&H[i].sc[j]){H[i].sc[j].v=v;if(x)H[i].sc[j].x=x}};
const N='cyber-basics~aplus-net',E='cyber-basics~aplus-sec';
Z(N,0,0,{an:'ipaddr'},'كل جهاز في الشبكة له عنوان، مثل عنوان بيتك، حتى تصله الرسائل.');
Z(N,0,1,{an:'iprange'},'عناوين مثل مئة واثنين وتسعين ستة عشر ثمانية تُستخدم داخل البيت فقط. أما الإنترنت فيرى عنواناً عاماً واحداً لبيتك.');
Z(N,1,0,{an:'aptports'},'إذا كان عنوان آي بي هو عنوان العمارة، فالمنفذ هو رقم الشقة. وكل خدمة تسكن في شقة.');
Z(N,1,1,{an:'portlist'},'احفظ: اثنان وعشرون للدخول الآمن. وثمانون للويب العادي. وأربعمئة وثلاثة وأربعون للويب المشفر. وثلاثة وخمسون لأسماء المواقع.');
Z(N,2,1,{an:'netdev'},'السويتش يوصل الأجهزة داخل البيت. والراوتر يوصل البيت بالعالم. ونقطة الوصول تضيف الواي فاي.');
Z(N,3,0,{an:'share'},'يمكنك مشاركة مجلد ليفتحه زملاؤك من أجهزتهم.');
Z(N,3,1,{an:'strict'},'إذا اجتمع نوعان من الصلاحيات على ملف واحد. فالأشد تقييداً هو الذي يُطبّق، وهذا يحمي الملفات.');
Z(N,4,0,{an:'vmdoll'},'الجهاز الافتراضي مثل الدمية الروسية: حاسوب كامل يعمل داخل حاسوبك.');
Z(N,4,1,{an:'vmlab'},'ستستخدم هذا كثيراً: تشغّل لينكس داخل ويندوز لتتدرب بأمان. ولا تؤذي جهازك الأصلي مهما حدث داخله.');
Z(N,5,2,{an:'printsec'},'الطابعة في الشبكة حاسوب صغير. لذلك حدّثها، وغيّر كلمة مرورها الافتراضية.');
Z(E,0,0,{an:'physical'},'إذا وصل المهاجم إلى جهازك بيده، تسقط أغلب الحمايات. لذلك نحمي المكان أولاً.');
Z(E,1,0,{an:'malfam'},'الفيروس يحتاج من يشغّله. والدودة تنتشر وحدها. وحصان طروادة يتنكر كبرنامج مفيد. وبرنامج الفدية يقفل ملفاتك ويطلب مالاً.');
Z(E,1,1,{an:'malsigns'},'بطء مفاجئ في الجهاز. وإعلانات غريبة تظهر فجأة. وملفات اختفت دون سبب. كلها علامات تستحق الفحص.');
Z(E,2,0,{an:'isolate'},'أول شيء: اعزل الجهاز عن الشبكة، تماماً كما نعزل مريضاً معدياً.');
Z(E,2,1,{an:'malsteps'},'تأكد من الأعراض. ثم اعزل الجهاز. ثم عطّل نقاط الاستعادة مؤقتاً. ثم نظّف بالفحص. ثم حدّث وأعد الاستعادة. ثم علّم المستخدم كيف لا يتكرر ذلك.');
Z(E,3,0,{an:'wifilocks'},'دبليو إي بي قفل مكسور لا تستخدمه. ودبليو بي إيه تو قفل جيد. ودبليو بي إيه ثري الأحدث والأقوى.');
Z(E,3,1,{an:'routerfix'},'غيّر كلمة مرور لوحة الراوتر. ثم عطّل خاصية دبليو بي إس. ثم حدّث الراوتر.');
Z(E,4,0,{an:'passlen'},'عبارة طويلة من كلمات عشوائية أقوى بكثير من كلمة قصيرة معقدة.');
Z(E,5,0,{an:'penguin'},'في آخر الدورة تتعرف على لينكس، نظام المحترفين في الأمن، وسنتعمق فيه لاحقاً.');
Z(E,5,1,{an:'lincmd'},'ابدأ بثلاثة أوامر: إل إس لعرض الملفات. وبي دبليو دي لمعرفة مكانك. وسودو للتنفيذ كمسؤول.');
})();
