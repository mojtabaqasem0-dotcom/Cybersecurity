// ================= v2.6: مشاهد متحركة حقيقية تتزامن مع الكلام =================
// v:{an:'اسم'} — كل جملة تُقال تضيف للمشهد صنفاً st1, st2 ... فتتحرك العناصر في لحظتها
const ANIM={};
const AN_DEF=`<defs><linearGradient id="anDesk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8b5e34"/><stop offset="1" stop-color="#6b4423"/></linearGradient><filter id="anSh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".35"/></filter></defs>`;
const anPaper=(c,x,y)=>`<g class="${c}" transform="translate(${x} ${y})"><rect width="26" height="32" rx="3" fill="#fff" filter="url(#anSh)"/><path d="M5 9h16M5 15h16M5 21h10" stroke="#9fb3b1" stroke-width="2"/></g>`;
// المكتب: صندوق وارد (إدخال) ← موظف على مكتب (معالج + ذاكرة) ← صندوق صادر (إخراج) + خزانة (تخزين)
ANIM.office=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}
<rect x="0" y="0" width="360" height="240" rx="18" fill="#0e3a37"/>
<rect x="0" y="176" width="360" height="64" fill="#0a2d2a"/>
<g class="an-in"><rect x="14" y="120" width="64" height="40" rx="6" fill="#2f80ed"/><text x="46" y="176" text-anchor="middle" class="lb">الوارد</text><text x="46" y="192" text-anchor="middle" class="lb2">إدخال</text></g>
<g class="an-out"><rect x="282" y="120" width="64" height="40" rx="6" fill="#f2994a"/><text x="314" y="176" text-anchor="middle" class="lb">الصادر</text><text x="314" y="192" text-anchor="middle" class="lb2">إخراج</text></g>
<g class="an-cab"><rect x="290" y="12" width="56" height="64" rx="6" fill="#7b61ff"/><rect x="297" y="21" width="42" height="20" rx="3" fill="#9d8bff"/><rect x="297" y="47" width="42" height="20" rx="3" fill="#9d8bff"/><circle cx="318" cy="31" r="2.5" fill="#fff"/><circle cx="318" cy="57" r="2.5" fill="#fff"/><text x="318" y="92" text-anchor="middle" class="lb">الأرشيف</text><text x="318" y="106" text-anchor="middle" class="lb2">تخزين</text></g>
<g class="an-desk"><rect x="104" y="146" width="152" height="14" rx="4" fill="url(#anDesk)"/><rect x="114" y="160" width="10" height="34" fill="#6b4423"/><rect x="236" y="160" width="10" height="34" fill="#6b4423"/><text x="180" y="214" text-anchor="middle" class="lb2">سطح المكتب = الذاكرة</text></g>
<g class="an-man"><circle cx="180" cy="104" r="15" fill="#ffd166"/><path d="M156 146c2-18 12-26 24-26s22 8 24 26z" fill="#17b890"/><circle cx="175" cy="102" r="2" fill="#0f3d3a"/><circle cx="186" cy="102" r="2" fill="#0f3d3a"/><path d="M175 110q5 4 10 0" stroke="#0f3d3a" stroke-width="2" fill="none"/></g>
<text x="180" y="232" text-anchor="middle" class="lb an-mantag">الموظف = المعالج</text>
${anPaper('an-p1',32,104)}${anPaper('an-p2',32,104)}
<g class="an-pwr"><rect x="0" y="0" width="360" height="240" rx="18" fill="#000"/><text x="180" y="124" text-anchor="middle" class="lb">انقطع التيار</text></g>
</svg>`;
// دورة إدخال ← معالجة ← إخراج: حرف يُكتب على لوحة المفاتيح، يمر بالمعالج، ويظهر على الشاشة ويُحفظ
ANIM.ipo=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}
<rect x="0" y="0" width="360" height="240" rx="18" fill="#0e3a37"/>
<g class="an-kb"><rect x="14" y="132" width="92" height="40" rx="8" fill="#2f80ed"/>${[0,1,2,3].map(i=>`<rect x="${22+i*21}" y="140" width="16" height="10" rx="2" fill="#9cc3ff"/>`).join('')}<rect class="an-key" x="43" y="154" width="37" height="10" rx="2" fill="#9cc3ff"/><text x="60" y="194" text-anchor="middle" class="lb">إدخال</text></g>
<g class="an-cpu"><rect x="140" y="118" width="80" height="68" rx="10" fill="#17b890"/><rect x="160" y="136" width="40" height="32" rx="4" fill="#0f6e59"/><text x="180" y="157" text-anchor="middle" class="lb">CPU</text>${[0,1,2,3].map(i=>`<path d="M${150+i*20} 118v-8M${150+i*20} 186v8" stroke="#17b890" stroke-width="3"/>`).join('')}<text x="180" y="214" text-anchor="middle" class="lb">معالجة</text></g>
<g class="an-scr"><rect x="254" y="110" width="92" height="62" rx="6" fill="#f2994a"/><rect x="260" y="116" width="80" height="50" rx="3" fill="#20120a"/><text class="an-A" x="300" y="150" text-anchor="middle" font-size="30" fill="#ffd166" font-weight="700">A</text><rect x="292" y="172" width="16" height="10" fill="#f2994a"/><text x="300" y="200" text-anchor="middle" class="lb">إخراج</text></g>
<g class="an-dsk"><rect x="150" y="22" width="60" height="44" rx="8" fill="#7b61ff"/><text x="180" y="50" text-anchor="middle" class="lb">SSD</text><text x="180" y="84" text-anchor="middle" class="lb2">تخزين</text></g>
<circle class="an-bit b1" cx="106" cy="152" r="7" fill="#ffd166"/><circle class="an-bit b2" cx="220" cy="152" r="7" fill="#ffd166"/><circle class="an-bit b3" cx="180" cy="118" r="7" fill="#ffd166"/>
</svg>`;
// الذاكرة تُمسح والتخزين يبقى: مفتاح كهرباء
ANIM.ramssd=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}
<rect x="0" y="0" width="360" height="240" rx="18" fill="#0e3a37"/>
<g class="an-ram"><rect x="24" y="70" width="140" height="46" rx="6" fill="#17b890"/>${[0,1,2,3,4,5].map(i=>`<rect x="${34+i*21}" y="78" width="14" height="22" rx="2" fill="#0f6e59"/>`).join('')}<text x="94" y="140" text-anchor="middle" class="lb">الذاكرة RAM</text>
${[0,1,2].map(i=>`<g class="an-f f${i}" transform="translate(${36+i*40} 22)"><rect width="30" height="36" rx="3" fill="#fff"/><path d="M6 10h18M6 17h18M6 24h12" stroke="#9fb3b1" stroke-width="2"/></g>`).join('')}</g>
<g class="an-ssd"><rect x="196" y="70" width="140" height="46" rx="8" fill="#7b61ff"/><text x="266" y="99" text-anchor="middle" class="lb">SSD</text><text x="266" y="140" text-anchor="middle" class="lb">التخزين</text>
${[0,1,2].map(i=>`<g class="an-s s${i}" transform="translate(${208+i*40} 22)"><rect width="30" height="36" rx="3" fill="#fff"/><path d="M6 10h18M6 17h18M6 24h12" stroke="#9fb3b1" stroke-width="2"/></g>`).join('')}</g>
<g class="an-sw" transform="translate(150 168)"><rect width="60" height="34" rx="17" fill="#2a4b48"/><circle class="an-knob" cx="43" cy="17" r="13" fill="#ffd166"/><text x="30" y="56" text-anchor="middle" class="lb2 an-on">الجهاز يعمل</text><text x="30" y="56" text-anchor="middle" class="lb2 an-off">الجهاز مطفأ</text></g>
</svg>`;
// استبدال تشبيه المطبخ بتشبيه المكتب، مع مشاهد تتحرك مع كل جملة
SHOWS['cyber-basics~hw'][0]={t:'كيف يعمل أي حاسوب؟',sc:[
 {t:'الحاسوب مثل مكتب صغير',v:{an:'office'},x:'تخيّل أن الحاسوب مكتب صغير فيه موظف واحد نشيط جداً. تصل ورقة طلب إلى صندوق الوارد. يأخذها الموظف ويضعها على سطح مكتبه ويعمل عليها. ثم يضع النتيجة في صندوق الصادر، ويحفظ نسخة منها في خزانة الأرشيف.'},
 {t:'ثلاث خطوات في كل حاسوب',v:{an:'ipo'},x:'هكذا يعمل كل حاسوب في العالم. أولاً الإدخال: تضغط حرفاً على لوحة المفاتيح. ثانياً المعالجة: يصل الحرف إلى المعالج فيفهمه. ثالثاً الإخراج: يظهر الحرف على الشاشة. وإذا ضغطت حفظ، يُكتب في التخزين.'},
 {t:'الموظف هو المعالج',v:{an:'office',m:'cpu'},x:'الموظف في مكتبنا هو المعالج، واسمه سي بي يو. هو الذي ينفّذ كل الأوامر، أمراً بعد أمر، بسرعة مليارات الأوامر في الثانية.'},
 {t:'سطح المكتب هو الذاكرة، والخزانة هي التخزين',v:{an:'ramssd'},x:'سطح المكتب هو الذاكرة رام: يضع عليه الموظف الأوراق التي يعمل عليها الآن، فهو سريع وقريب. والخزانة هي التخزين: أبطأ قليلاً، لكنها تحفظ الملفات. والآن نطفئ الجهاز. انظر: الأوراق على المكتب اختفت، لأن الذاكرة تُمسح عند انقطاع الكهرباء. أما الخزانة فما زالت تحفظ كل شيء.'},
 {t:'تذكّر هذه الأربعة',v:{k:['المعالج CPU: الموظف الذي يفكّر وينفّذ','الذاكرة RAM: سطح المكتب، للشغل الحالي، تُمسح عند الإطفاء','التخزين SSD: الخزانة، يحفظ بعد الإطفاء','اللوحة الأم: المبنى الذي يربط الجميع']},x:'إذا تذكرت هذه الأربعة فقد فهمت قلب الحاسوب. المعالج هو الموظف الذي يفكر. والذاكرة سطح المكتب للشغل الحالي. والتخزين الخزانة التي تحفظ. واللوحة الأم هي المبنى الذي يربطهم جميعاً.'}]};
// أي ذكر للطباخ في بقية الوحدة يتحول إلى تشبيه المكتب
(function(){const s=SHOWS['cyber-basics~hw'];for(const i in s){if(+i===0)continue;s[i].sc.forEach(c=>{const f=t=>typeof t==='string'?t.replace(/الطباخين/g,'الموظفين').replace(/طباخين/g,'موظفين').replace(/الطباخ/g,'الموظف').replace(/طباخ/g,'موظف').replace(/مطبخنا/g,'مكتبنا').replace(/المطبخ/g,'المكتب').replace(/مطبخ/g,'مكتب').replace(/طاولة العمل/g,'سطح المكتب').replace(/الطاولة/g,'سطح المكتب').replace(/الثلاجة/g,'الخزانة').replace(/يطبخ/g,'يعمل'):t;c.x=f(c.x);c.t=f(c.t);if(c.v&&c.v.a)c.v.a=c.v.a.map(x=>x==='👨‍🍳'?'🧑‍💼':x==='🍽️'?'🗂️':x==='🧊'?'🗄️':f(x));if(c.v&&c.v.k)c.v.k=c.v.k.map(f);if(c.v&&c.v.l)c.v.l=f(c.v.l)})}})();

SHOWS['cyber-basics~hw'][0].q=['بأي ترتيب يعمل أي حاسوب؟',['إدخال ثم معالجة ثم إخراج','إخراج ثم إدخال ثم معالجة','معالجة ثم تخزين فقط','تخزين ثم إدخال ثم إخراج'],0,'كل حاسوب يعمل بالدورة نفسها: إدخال ثم معالجة ثم إخراج، ومعها تخزين يحفظ النتائج.'];
