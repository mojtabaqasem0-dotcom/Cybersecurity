// v4.5: شرح من الصفر لكل مصطلح قبل أول مرة يُذكر فيها (مولّد من tools/gaps بواسطة tools/gaps2js.py)
const GAPX={};
const ITEMX={};
// رسومات عدة الفني: الكيس الفضي، سجادة ESD، مفك فيليبس، علبة الهواء المضغوط
ANIM.esdtools_0=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}<defs><linearGradient id="bagG" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#e6ecef"/><stop offset=".45" stop-color="#9eabb2"/><stop offset=".7" stop-color="#d7dfe3"/><stop offset="1" stop-color="#7f8c93"/></linearGradient></defs>${AG.bg()}
<g class="hl0" filter="url(#anSh)"><path d="M92 42h150l8 168h-166z" fill="url(#bagG)" stroke="#6f7c83" stroke-width="2"/>
<rect x="92" y="42" width="150" height="14" fill="#b8c4ca" stroke="#6f7c83"/><path d="M96 49h142" stroke="#6f7c83" stroke-width="2" stroke-dasharray="6 3"/>
<rect x="112" y="80" width="112" height="70" rx="6" fill="#e5485d" opacity=".18"/><text x="168" y="186" text-anchor="middle" style="fill:#e5485d;font-size:11px;font-weight:800">ESD</text>
<path d="M150 170l8 -12l8 12z" fill="none" stroke="#e5485d" stroke-width="2"/></g>
<g class="on1 hl1"><rect x="120" y="96" width="96" height="26" rx="3" fill="#1f7a4c" opacity=".85"/>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="${126+i*11}" y="100" width="8" height="12" rx="1" fill="#1b1f22"/>`).join('')}<rect x="122" y="119" width="92" height="3" fill="#c9a227"/>${AG.t(168,140,'ذاكرة RAM داخل الكيس','#fff','lb2')}</g>
<g class="on2 hl2"><path d="M292 70l-14 18l10 0l-12 20" stroke="#ffd166" stroke-width="3.5" fill="none" stroke-linejoin="round"/><path d="M250 120q10 -40 0 -78" stroke="#ffd166" stroke-width="2.5" fill="none" stroke-dasharray="5 6" class="flow"/>${AG.t(300,140,'الكهرباء تمشي','#ffd166','lb2')}${AG.t(300,158,'على السطح','#ffd166','lb2')}</g>
<g class="on3 hl3">${AG.t(180,228,'لا تخرجها إلا لحظة التركيب','#9ff0d8','lb2')}</g></svg>`;
ANIM.esdtools_1=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
<rect class="keep" x="0" y="168" width="360" height="72" fill="url(#anDesk)"/>
<g class="hl0" filter="url(#anSh)"><path d="M40 150h280l24 40h-328z" fill="#2f6fe0"/><path d="M16 190h328v8h-328z" fill="#1d4fb0"/>
<g stroke="#5b8ff0" stroke-width="1" opacity=".5">${[0,1,2,3,4].map(i=>`<path d="M${70+i*50} 152l-8 36"/>`).join('')}</g></g>
<g class="on1 hl1"><rect x="130" y="128" width="100" height="30" rx="4" fill="#20292c" stroke="#56646a"/><circle cx="160" cy="143" r="10" fill="#121a1c" stroke="#56646a"/><circle cx="200" cy="143" r="10" fill="#121a1c" stroke="#56646a"/>${AG.t(180,118,'كرت شاشة على السجادة','#fff','lb2')}</g>
<g class="on2 hl2"><circle cx="304" cy="176" r="6" fill="#c3ccd1" stroke="#7d868c" stroke-width="2"/><path d="M304 182c10 14 24 18 40 24" stroke="#2fbf71" stroke-width="3" fill="none"/>${AG.t(300,226,'سلك الأرضي','#9ff0d8','lb2')}</g>
<g class="on3 hl3"><circle cx="56" cy="176" r="6" fill="#c3ccd1" stroke="#7d868c" stroke-width="2"/><path d="M56 170c-6 -30 -2 -60 12 -90" stroke="#e5485d" stroke-width="3" fill="none"/><rect x="56" y="58" width="28" height="22" rx="7" fill="#2f6fe0"/>${AG.t(96,48,'سوار ESD','#ffd166','lb2')}</g></svg>`;
ANIM.esdtools_2=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}<defs><linearGradient id="sdH" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#ffd166"/><stop offset="1" stop-color="#d9a21c"/></linearGradient><linearGradient id="sdS" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e8ecef"/><stop offset="1" stop-color="#8d989d"/></linearGradient></defs>${AG.bg()}
<g class="hl0" filter="url(#anSh)"><rect x="20" y="96" width="96" height="34" rx="16" fill="url(#sdH)"/><rect x="26" y="104" width="84" height="4" rx="2" fill="#fff" opacity=".35"/><rect x="34" y="96" width="4" height="34" fill="#c58f12"/><rect x="52" y="96" width="4" height="34" fill="#c58f12"/><rect x="70" y="96" width="4" height="34" fill="#c58f12"/>
<rect x="114" y="106" width="112" height="14" rx="3" fill="url(#sdS)"/><path d="M226 106l16 4v6l-16 4z" fill="#9aa4aa"/></g>
<g class="on1 hl1"><circle cx="292" cy="80" r="40" fill="#14322f" stroke="#ffd166" stroke-width="2.5"/><path d="M292 54v52M266 80h52" stroke="#c3ccd1" stroke-width="9" stroke-linecap="round"/>${AG.t(292,140,'الرأس بشكل +','#ffd166','lb2')}</g>
<g class="on2 hl2"><circle cx="292" cy="190" r="24" fill="#8d989d" stroke="#5d686d" stroke-width="2"/><path d="M292 176v28M278 190h28" stroke="#2a3336" stroke-width="5" stroke-linecap="round"/>${AG.t(200,196,'برغي الحاسوب','#fff','lb2')}</g>
<g class="on3 hl3">${AG.t(80,176,'PH2 للحاسوب المكتبي','#9ff0d8','lb2')}${AG.t(80,198,'PH0 / PH1 للمحمول','#9ff0d8','lb2')}</g></svg>`;
ANIM.esdtools_3=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}<defs><linearGradient id="caG" x1="0" x2="1"><stop offset="0" stop-color="#17b890"/><stop offset=".5" stop-color="#4fe0bb"/><stop offset="1" stop-color="#0f8a6b"/></linearGradient></defs>${AG.bg()}
<g class="hl0" filter="url(#anSh)"><rect x="60" y="70" width="56" height="140" rx="10" fill="url(#caG)"/><rect x="66" y="52" width="44" height="22" rx="6" fill="#c3ccd1"/><rect x="80" y="40" width="20" height="16" rx="3" fill="#2a3336"/><path d="M100 46h82" stroke="#e5485d" stroke-width="4" stroke-linecap="round"/>
<rect x="68" y="110" width="40" height="44" rx="4" fill="#fff" opacity=".85"/><text x="88" y="136" text-anchor="middle" direction="ltr" style="fill:#0f8a6b;font-size:10px;font-weight:800">AIR</text></g>
<g class="on1 hl1"><path d="M186 46q20 -6 34 4M186 46q22 6 30 18M186 46q24 -18 40 -10" stroke="#9ff0d8" stroke-width="2.5" fill="none" stroke-dasharray="5 5" class="flow"/>${[[236,40],[246,62],[230,74],[252,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4" fill="#a68a64" opacity=".8"/>`).join('')}${AG.t(250,98,'الغبار يطير','#fff','lb2')}</g>
<g class="on2 hl2"><circle cx="270" cy="170" r="34" fill="#121a1c" stroke="#56646a" stroke-width="2"/>${[0,1,2,3,4].map(i=>`<path transform="rotate(${i*72} 270 170)" d="M270 170q6 -22 22 -26q-4 18 -22 26z" fill="#8aa1a6"/>`).join('')}<circle cx="270" cy="170" r="6" fill="#56646a"/><path d="M300 150q16 -4 22 8" stroke="#f6d2ad" stroke-width="9" stroke-linecap="round" fill="none"/>${AG.t(270,224,'أمسك المروحة بإصبعك','#ffd166','lb2')}</g>
<g class="on3 hl3"><g transform="translate(150 200)"><rect x="-26" y="-12" width="52" height="24" rx="6" fill="#e5485d"/><path d="M-14 -6l28 12M14 -6l-28 12" stroke="#fff" stroke-width="3"/></g>${AG.t(150,176,'لا تقلب العلبة','#ff9aa6','lb2')}</g></svg>`;

function gxCard(term,ar){const e=s=>String(s).replace(/&/g,'&amp;').replace(/\x3c/g,'&lt;');const fs=term.length>16?26:term.length>10?32:40;
 return `<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}
 <g transform="translate(180 34)"><rect x="-52" y="-14" width="104" height="28" rx="14" fill="#ffd166"/><text x="0" y="5" text-anchor="middle" style="fill:#3a2a00;font-size:13px;font-weight:800">مصطلح جديد</text></g>
 <rect x="36" y="62" width="288" height="128" rx="16" fill="#123f3b" stroke="#17b890" stroke-width="2" filter="url(#anSh)"/>
 <rect x="36" y="62" width="288" height="8" rx="4" fill="#17b890"/>
 <text x="180" y="${118+fs/4}" text-anchor="middle" direction="ltr" style="fill:#fff;font-size:${fs}px;font-weight:800">${e(term)}</text>
 <line x1="110" y1="140" x2="250" y2="140" stroke="#2c6e66" stroke-width="2"/>
 <text x="180" y="170" text-anchor="middle" style="fill:#9ff0d8;font-size:${ar.length>24?14:ar.length>16?17:20}px;font-weight:700">${e(ar)}</text>
 <g transform="translate(64 214)" opacity=".8"><rect x="-14" y="-10" width="28" height="20" rx="3" fill="none" stroke="#9ff0d8" stroke-width="2"/><path d="M0 -10v20" stroke="#9ff0d8" stroke-width="2"/></g>
 <text x="190" y="219" text-anchor="middle" style="fill:#cfe;font-size:12px">نفهمه أولاً ثم نكمل</text></svg>`}
(function(){const _te=tvEnsure;tvEnsure=function(k,pages,title){_te(k,pages,title);const L=GAPX[k],S=SHOWS[k];if(!L||!S)return;
 L.forEach(([p,m,ar,x])=>{const c=S[p];if(!c||!c.sc)return;c._gx=c._gx||{};if(c._gx[m])return;c._gx[m]=1;
  let j=c.sc.findIndex(s=>s&&!s.gx&&String(s.x||'').includes(m));if(j<0)j=0;
  const term=m.replace(/\s*\/\w+$/,'');c.sc.splice(j,0,{t:term+' = '+ar,v:{s:gxCard(term,ar)},x:tvEnglish(x),gx:1})})}})();
// شرح مفصل لكل عنصر في مشاهد القوائم: بعد مشهد القائمة يأتي مشهد مستقل لكل عنصر
function gxItem(en,ar,col){return gxCard(en,ar).replace('مصطلح جديد','بالتفصيل')}
(function(){const _te=tvEnsure;tvEnsure=function(k,pages,title){_te(k,pages,title);const S=SHOWS[k];if(!S||typeof ITEMX==='undefined')return;
 for(const i in S){const c=S[i];if(!c||!c.sc||c._ix)continue;c._ix=1;
  for(let j=c.sc.length-1;j>=0;j--){const s=c.sc[j],an=s&&s.v&&s.v.an;const L=an&&ITEMX[an];if(!L||s.ix)continue;
   const add=L.map(([n,en,ar,x])=>({t:en+' = '+ar,v:ANIM[an+'_'+n]?{an:an+'_'+n}:{s:gxItem(en,ar)},x:tvEnglish(x),ix:1}));c.sc.splice(j+1,0,...add)}}}})();
// آخر خطوة: كل مشهد (حتى المضاف لاحقاً في ملفات التعميق) يمر على تحويل المصطلحات إلى الإنكليزية مرة واحدة
(function(){const _te=tvEnsure;tvEnsure=function(k,pages,title){_te(k,pages,title);const S=SHOWS[k];if(!S)return;for(const i in S){const c=S[i];if(c&&c.sc)c.sc.forEach(s=>{if(s&&s.x&&!s._en2){s._en2=1;s.x=tvEnglish(s.x)}})}}})();
// لا رموز تعبيرية في أي نص ظاهر (طلب المستخدم): تُحذف من كل نص يظهر في التطبيق
(function(){const RX=typeof EMORX!=='undefined'?EMORX:/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu;
 const clean=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){const v=n.nodeValue;if(v&&RX.test(v)){RX.lastIndex=0;n.nodeValue=v.replace(RX,'').replace(/^\s+(?=\S)/,'')}RX.lastIndex=0}};
 const go=()=>{try{clean(document.body)}catch(e){}};
 try{new MutationObserver(ms=>{for(const m of ms)for(const a of m.addedNodes){if(a.nodeType===3){if(RX.test(a.nodeValue)){RX.lastIndex=0;a.nodeValue=a.nodeValue.replace(RX,'')}RX.lastIndex=0}else if(a.nodeType===1)clean(a)}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
 if(document.readyState!=='loading')go();else document.addEventListener('DOMContentLoaded',go)})();
