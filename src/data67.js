// v4.5: تحسين الرسومات في كل التطبيق
// 1) لمسة عامة لكل المشاهد المرسومة: خلفية متدرجة بعمق، شبكة نقاط خفيفة، إضاءة من الأعلى، وظلال ناعمة للعناصر
(function(){
const DEF='<defs><radialGradient id="pBg" cx="50%" cy="35%" r="75%"><stop offset="0" stop-color="#17504b"/><stop offset=".6" stop-color="#0e3a37"/><stop offset="1" stop-color="#082725"/></radialGradient>'
 +'<pattern id="pDot" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#ffffff" opacity=".05"/></pattern>'
 +'<linearGradient id="pTop" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>'
 +'<filter id="pGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>';
const BG=/<rect class="keep" x="0" y="0" width="360" height="240" rx="18" fill="(#0e3a37)?"\/>/;
const BGNEW='<rect class="keep" x="0" y="0" width="360" height="240" rx="18" fill="url(#pBg)"/><rect class="keep" x="0" y="0" width="360" height="240" rx="18" fill="url(#pDot)"/><rect class="keep" x="0" y="0" width="360" height="240" rx="18" fill="url(#pTop)"/>';
const _tv=tvVisual;
tvVisual=function(v,c){let h=_tv(v,c);if(typeof h!=='string'||h.indexOf('class="ansvg"')<0)return h;
 h=h.replace(/(<svg[^>]*class="ansvg"[^>]*>)/,'$1'+DEF);if(BG.test(h))h=h.replace(BG,BGNEW);return h};
})();
// 2) مشهد الكهرباء الساكنة مرسوم من جديد بتفاصيل حقيقية:
// يد بأصابع، سوار ESD بشريط مطاطي ومقبس، سلك حلزوني، مشبك تمساح على معدن الهيكل، وصندوق حاسوب مفتوح بلوحة أم وذاكرة ومروحة
ANIM.esd=`<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}<defs>
<linearGradient id="eSkin" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f6d2ad"/><stop offset="1" stop-color="#d9a77c"/></linearGradient>
<linearGradient id="eMetal" x1="0" x2="1"><stop offset="0" stop-color="#5d686d"/><stop offset=".5" stop-color="#8d989d"/><stop offset="1" stop-color="#4b5559"/></linearGradient>
<linearGradient id="ePcb" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#1f7a4c"/><stop offset="1" stop-color="#145637"/></linearGradient>
<linearGradient id="eBand" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2f6fe0"/><stop offset="1" stop-color="#1a43a0"/></linearGradient>
<linearGradient id="eClip" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e8ecef"/><stop offset="1" stop-color="#9aa4aa"/></linearGradient>
<radialGradient id="eSpark"><stop offset="0" stop-color="#fff8d0"/><stop offset=".4" stop-color="#ffd166"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient></defs>
${AG.bg()}
<rect class="keep" x="0" y="196" width="360" height="44" fill="url(#anDesk)"/><rect class="keep" x="0" y="196" width="360" height="4" fill="#a8743f" opacity=".6"/>
<g filter="url(#anSh)">
 <rect x="214" y="26" width="132" height="176" rx="9" fill="url(#eMetal)"/>
 <rect x="222" y="34" width="116" height="160" rx="6" fill="#20292c"/>
 <rect x="230" y="42" width="84" height="112" rx="4" fill="url(#ePcb)" stroke="#2c9a62" stroke-width="1.2"/>
 <g stroke="#7fd8a4" stroke-width=".8" opacity=".55" fill="none"><path d="M236 150v-30h14M246 150v-18h22v-30M300 150v-40h-10M240 48h20v14"/></g>
 <rect x="256" y="60" width="28" height="28" rx="3" fill="#c9a227" class="chip"/><rect x="261" y="65" width="18" height="18" rx="2" fill="#a88518"/>
 <g class="chip"><rect x="291" y="52" width="5" height="52" rx="1.5" fill="#2f80ed"/><rect x="299" y="52" width="5" height="52" rx="1.5" fill="#2f80ed"/></g>
 <rect x="238" y="118" width="62" height="8" rx="2" fill="#e5485d"/><rect x="238" y="132" width="62" height="6" rx="2" fill="#3b4447"/>
 <circle cx="327" cy="62" r="12" fill="#121a1c" stroke="#56646a" stroke-width="1.5"/><g class="spin" style="transform-origin:327px 62px">${[0,1,2,3,4].map(i=>`<path transform="rotate(${i*72} 327 62)" d="M327 62q3 -8 9 -9q-2 6 -9 9z" fill="#8aa1a6"/>`).join('')}</g>
 <rect x="320" y="150" width="14" height="40" rx="2" fill="#2a3336"/>
 <rect x="214" y="158" width="10" height="34" rx="2" fill="#c3ccd1" stroke="#8d989d"/>
</g>
${AG.t(280,216,'هيكل معدني','#ffe9c7','lb2')}
<g class="arm" filter="url(#anSh)">
 <rect x="-10" y="108" width="84" height="48" rx="20" fill="url(#eSkin)" stroke="#c08a5e" stroke-width="1.2"/>
 <path d="M66 110q20 -4 40 0q8 2 10 10v26q-2 10 -12 12q-20 4 -38 -2z" fill="url(#eSkin)" stroke="#c08a5e" stroke-width="1.2"/>
 <rect x="100" y="110" width="50" height="11" rx="5.5" fill="url(#eSkin)" stroke="#c08a5e" stroke-width="1.1"/>
 <rect x="102" y="123" width="44" height="11" rx="5.5" fill="url(#eSkin)" stroke="#c08a5e" stroke-width="1.1"/>
 <rect x="102" y="136" width="38" height="10.5" rx="5.2" fill="url(#eSkin)" stroke="#c08a5e" stroke-width="1.1"/>
 <rect x="100" y="148" width="30" height="9.5" rx="4.8" fill="url(#eSkin)" stroke="#c08a5e" stroke-width="1.1"/>
 <path d="M80 112q6 -14 22 -18q10 -2 12 4q1 5 -8 8q-10 4 -14 12z" fill="url(#eSkin)" stroke="#c08a5e" stroke-width="1.1"/>
 <g fill="#fbe7d4" opacity=".9"><rect x="141" y="112" width="7" height="7" rx="3"/><rect x="137" y="125" width="7" height="7" rx="3"/><rect x="131" y="138" width="7" height="6.5" rx="3"/><rect x="121" y="150" width="7" height="5.5" rx="2.5"/></g>
 <g stroke="#c08a5e" stroke-width=".8" opacity=".7"><path d="M124 111v10M122 124v10M120 137v9"/></g>
</g>
<g class="on0 off1 spark">
 <circle cx="176" cy="114" r="22" fill="url(#eSpark)" opacity=".9"/>
 <path d="M152 116l10 -4l-3 8l12 -5l-4 9l16 -6" stroke="#fff3b0" stroke-width="3" fill="none" stroke-linejoin="round" filter="url(#pGlow)"/>
 <path d="M190 110l24 -6" stroke="#ffd166" stroke-width="2.5" stroke-dasharray="4 4" class="flow"/>
 ${AG.t(170,92,'شرارة لا تراها','#ffd166','lb2')}
</g>
<g class="on1">
 <rect x="44" y="100" width="26" height="62" rx="9" fill="url(#eBand)" filter="url(#anSh)"/>
 <g stroke="#6f9bf0" stroke-width="1" opacity=".6">${[0,1,2,3,4,5].map(i=>`<path d="M47 ${108+i*9}h20"/>`).join('')}</g>
 <rect x="49" y="120" width="16" height="20" rx="4" fill="url(#eClip)" stroke="#7d868c"/><circle cx="57" cy="130" r="3.2" fill="#5d686d"/>
 <path class="coil" d="M57 140c0 12 8 16 14 22s12 6 16 12s10 8 16 10s12 4 18 10s12 6 18 8s12 2 20 6s12 4 20 2s12 -2 18 -4" stroke="#e5485d" stroke-width="3.2" fill="none" stroke-linecap="round"/>
 <path class="coil" d="M62 150c4 4 10 6 14 10M92 176c4 4 10 6 14 8M124 194c6 2 12 4 18 4M164 204c6 0 12 -1 18 -3" stroke="#ff9aa6" stroke-width="1.3" fill="none"/>
 <g transform="translate(200 198) rotate(-28)" filter="url(#anSh)"><path d="M0 -4h24l10 -7l3 4l-9 7l9 7l-3 4l-10 -7h-24z" fill="url(#eClip)" stroke="#7d868c" stroke-width="1"/><circle cx="4" cy="0" r="3" fill="#5d686d"/></g>
 ${AG.t(58,88,'سوار ESD','#ffd166')}
</g>
<g class="on2">
 <path class="flow fl2" d="M57 140c0 12 8 16 14 22s12 6 16 12s10 8 16 10s12 4 18 10s12 6 18 8s12 2 20 6s12 4 20 2s12 -2 18 -4" stroke="#ffd166" stroke-width="3" fill="none" stroke-dasharray="3 9"/>
 <g class="hl2"><circle cx="270" cy="74" r="26" fill="none" stroke="#17b890" stroke-width="3"/><circle cx="270" cy="74" r="26" fill="none" stroke="#17b890" stroke-width="8" opacity=".25"/></g>
 <g transform="translate(286 16)"><rect x="-46" y="-2" width="92" height="22" rx="11" fill="#17b890"/><text x="0" y="13" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:800">القطع بأمان</text></g>
</g>
</svg>`;
