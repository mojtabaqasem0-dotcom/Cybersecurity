// ================= v3.8: وحدة التخزين — شرح ما تحتاجه أسئلتها =================
ANIM.rpm=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
${AS('.an-rpm .pl{transform-box:fill-box;transform-origin:center;animation:rp 1.2s linear infinite}.an-rpm.st1 .pl{animation-duration:.5s}@keyframes rp{to{transform:rotate(360deg)}}')}
<g class="hl0 hl1"><circle cx="250" cy="110" r="70" fill="#9fb3b1"/><g class="pl"><circle cx="250" cy="110" r="64" fill="#cfd8dc"/><path d="M250 46v20" stroke="#7fa19d" stroke-width="4"/></g><circle cx="250" cy="110" r="10" fill="#556"/>${AG.t(250,210,'7200 RPM = دورة في الدقيقة','#ffd166','lb2')}</g>
<g class="on2 hl2"><rect x="30" y="80" width="90" height="60" rx="8" fill="#9b5de5"/>${AG.t(75,116,'SSD','#fff')}${AG.t(75,164,'لا ينتظر دوراناً','#17b890','lb2')}</g>
</svg>`;
ANIM.ifaces=AROWS([['IDE','الأقدم: كابل عريض وبطيء','#9fb3b1','hourglass'],['SATA','أسرع، وكابلها رفيع','#2f80ed','bolt'],['NVMe عبر PCIe','الأسرع: طريق واسع مباشر','#17b890','check']]);
ANIM.prepdisk=ASTEPS(['تركيب القرص','جدول الأقسام GPT','إنشاء قسم','Format بنظام ملفات'],2);
ANIM.mbrlimit=ACARDS([['MBR','قرص 4 تيرابايت يظهر منه 2 فقط','#e5485d','stop'],['GPT','يرى القرص كله','#17b890','check']]);
ANIM.fslimit=AROWS([['FAT32','أكبر ملف 4GB فقط','#e5485d','stop'],['exFAT','ملفات كبيرة، Windows و Mac','#17b890','check'],['ext4','Linux','#ffd166','gear'],['APFS','أجهزة Apple، و FAT16 الأقدم','#2f80ed','doc']]);
ANIM.disktools=AROWS([['chkdsk','يفحص القرص ويصلح أخطاءه','#2f80ed','gear'],['TRIM','يبقي SSD سريعاً','#17b890','bolt'],['Quick Format','يمسح الفهرس فقط','#ffd166','doc'],['Degauss','مغناطيس يمحو HDD','#e5485d','shield']]);
(function(){const K='cyber-basics~storage',S=SHOWS[K];if(!S)return;
 const INS=(i,pos,t,an,x)=>{if(S[i])S[i].sc.splice(pos,0,{t,v:{an},x})};
 INS(0,2,'سرعة الدوران','rpm','سرعة دوران القرص الصلب تقاس بـ RPM، أي عدد الدورات في الدقيقة، مثل 7200 RPM. وكلما دار أسرع، وصل الذراع إلى ملفك أسرع. لكن حتى أسرع HDD أبطأ بكثير من SSD، لأن SSD لا ينتظر دوراناً أصلاً!');
 INS(1,3,'كيف يتصل القرص؟','ifaces','أقدم واجهة لتوصيل القرص اسمها IDE، بكابل عريض وبطيء. ثم جاءت SATA، أسرع بكثير وكابلها رفيع. وأسرعها NVMe، لأنه يتصل عبر PCIe بطريق واسع مباشرة.');
 INS(2,3,'تجهيز قرص جديد','prepdisk','أولاً نركّب القرص ونوصله. ثانياً ننشئ جدول الأقسام، مثل GPT. ثالثاً ننشئ قسماً. رابعاً نهيئ القسم بنظام ملفات، وهذه الخطوة اسمها Format.');
 INS(2,4,'حد MBR','mbrlimit','جدول MBR القديم لا يرى أكثر من 2 تيرابايت، فقرص 4 تيرابايت يظهر منه 2 فقط! أما GPT فيرى القرص كله، لذلك نستخدمه اليوم.');
 INS(4,2,'لماذا ترفض الفلاشة ملفاً كبيراً؟','fslimit','فلاشة فيها 30GB فارغة ترفض ملفاً حجمه 5GB، والسبب أن نظامها FAT32 القديم لا يقبل ملفاً أكبر من 4GB. والحل نظام exFAT، يقبل الملفات الكبيرة ويعمل على Windows و Mac معاً. ونظام Linux الافتراضي اسمه ext4. وأجهزة Apple تستخدم APFS، وقبل FAT32 كان هناك FAT16 الأقدم.');
 INS(5,1,'أدوات القرص','disktools','أداة chkdsk في Windows تفحص القرص وتصلح أخطاء نظام الملفات. و SSD لا يحتاج إلغاء التجزئة، بل أمراً اسمه TRIM يبقيه سريعاً. والتهيئة السريعة Quick Format تمسح الفهرس فقط، فتبقى البيانات قابلة للاسترجاع! ولأقراص HDD الحساسة نستخدم Degauss، مغناطيس قوي يمحوها، أو نتلفها تماماً.');
})();
