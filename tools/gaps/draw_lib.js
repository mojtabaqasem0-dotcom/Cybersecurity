// مكتبة رسوم متحركة قابلة لإعادة الاستخدام: كل خطوة تظهر وتضيء مع الجملة التي تشرحها (onN/hlN)
const GXI={laptop:(c)=>`<rect x="-26" y="-20" width="52" height="34" rx="4" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/><rect x="-21" y="-15" width="42" height="24" rx="2" fill="#2c6e66"/><path d="M-34 16h68l-6 6h-56z" fill="${c}"/>`,
 server:(c)=>`<rect x="-22" y="-30" width="44" height="60" rx="5" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/>${[0,1,2].map(i=>`<rect x="-16" y="${-24+i*18}" width="32" height="12" rx="2" fill="#2c3a39"/><circle cx="10" cy="${-18+i*18}" r="2.5" fill="#17b890"/>`).join('')}`,
 router:(c)=>`<rect x="-28" y="-10" width="56" height="22" rx="6" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/><path d="M-16 -10l-6 -16M16 -10l6 -16" stroke="${c}" stroke-width="3" stroke-linecap="round"/>${[0,1,2].map(i=>`<circle cx="${-12+i*10}" cy="1" r="2.5" fill="#17b890"/>`).join('')}`,
 phone:(c)=>`<rect x="-14" y="-26" width="28" height="52" rx="6" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/><rect x="-10" y="-19" width="20" height="36" rx="2" fill="#2c6e66"/>`,
 db:(c)=>`<ellipse cx="0" cy="-18" rx="24" ry="8" fill="#2c3a39" stroke="${c}" stroke-width="2.5"/><path d="M-24 -18v34c0 5 11 9 24 9s24 -4 24 -9v-34" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/><path d="M-24 -2c0 5 11 9 24 9s24 -4 24 -9" fill="none" stroke="${c}" stroke-width="1.5"/>`,
 cloud:(c)=>`<path d="M-26 12h52a14 14 0 0 0 0 -28a20 20 0 0 0 -38 -4a14 14 0 0 0 -14 32z" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/>`,
 user:(c)=>`<circle cx="0" cy="-14" r="11" fill="#f6d2ad"/><path d="M-20 22c0 -16 9 -24 20 -24s20 8 20 24z" fill="${c}"/>`,
 shield:(c)=>`<path d="M0 -26l22 8v14c0 16 -10 26 -22 30c-12 -4 -22 -14 -22 -30v-14z" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/>`,
 doc:(c)=>`<path d="M-18 -24h26l10 10v38h-36z" fill="#eef3f2" stroke="${c}" stroke-width="2"/>${[0,1,2].map(i=>`<rect x="-12" y="${-8+i*9}" width="24" height="3" rx="1.5" fill="#9fb3b1"/>`).join('')}`,
 lock:(c)=>`<rect x="-18" y="-4" width="36" height="28" rx="5" fill="${c}"/><path d="M-11 -4v-8a11 11 0 0 1 22 0v8" fill="none" stroke="${c}" stroke-width="4"/>`,
 alert:(c)=>`<path d="M0 -24l24 42h-48z" fill="${c}"/><rect x="-2.5" y="-8" width="5" height="14" rx="2" fill="#1b1f22"/><circle cx="0" cy="11" r="3" fill="#1b1f22"/>`,
 eye:(c)=>`<path d="M-26 0q26 -24 52 0q-26 24 -52 0z" fill="#1d2b2a" stroke="${c}" stroke-width="2.5"/><circle r="8" fill="${c}"/>`,
 bug:(c)=>`<ellipse rx="14" ry="18" fill="${c}"/><path d="M-14 -6h-10M14 -6h10M-14 6h-10M14 6h10M-6 -18l-6 -8M6 -18l6 -8" stroke="${c}" stroke-width="3"/>`};
const gxE=s=>String(s).replace(/&/g,'&amp;').replace(/\x3c/g,'&lt;');
const gxTxt=(x,y,t,c,sz,ltr)=>`<text x="${x}" y="${y}" text-anchor="middle"${ltr?' direction="ltr"':''} style="fill:${c||'#fff'};font-size:${sz||12}px;font-weight:700">${gxE(t)}</text>`;
const gxNode=(x,y,ic,label,c,cls)=>`<g class="${cls||''}" transform="translate(${x} ${y})" filter="url(#anSh)">${(GXI[ic]||GXI.doc)(c||'#17b890')}</g>${gxTxt(x,y+48,label,'#cfe',12)}`;
// تبادل رسائل بين طرفين: steps=[[اتجاه 1 من اليسار لليمين أو -1، نص الرسالة، شرح صغير]]
function gxSeq(L,R,steps){const n=steps.length,top=112,gap=Math.min(40,118/n);
 // يبدأ الطرف الأول من اليمين (اتجاه القراءة العربية)
 return `<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}<g transform="translate(0 -14)">${gxNode(312,60,L[0],L[1],'#2f80ed','hl0')}${gxNode(48,60,R[0],R[1],'#17b890','hl0')}</g>
 <path d="M312 104v130M48 104v130" stroke="#2c6e66" stroke-width="2" stroke-dasharray="4 5"/>
 ${steps.map(([d,lab,sub],i)=>{const y=top+18+i*gap,x1=d>0?300:60,x2=d>0?60:300,col=d>0?'#ffd166':'#9ff0d8';return `<g class="on${i+1} hl${i+1}"><path d="M${x1} ${y}H${x2}" stroke="${col}" stroke-width="3"/><path d="M${x2} ${y}l${d>0?10:-10} -6v12z" fill="${col}"/><rect x="${(x1+x2)/2-48}" y="${y-17}" width="96" height="15" rx="7.5" fill="${col}"/>${gxTxt((x1+x2)/2,y-6,lab,'#1b1f22',10.5,1)}${sub&&n<4?gxTxt((x1+x2)/2,y+12,sub,col,9.5):''}</g>`}).join('')}</svg>`}
// سلسلة محطات تنتقل عبرها البيانات: nodes=[[أيقونة، اسم]]
function gxChain(nodes,foot){const n=nodes.length,w=330/n,sc=n>4?.8:1;
 return `<svg viewBox="0 0 360 240" class="ansvg">${AN_DEF}${AG.bg()}${nodes.map(([ic,lab],i)=>{const x=345-w*i-w/2;return `<g class="on${i+1} hl${i+1}"><g transform="translate(${x} 104) scale(${sc}) translate(${-x} -104)">${gxNode(x,104,ic,lab,['#2f80ed','#ffd166','#17b890','#e5485d','#9b6bff','#f29e4c'][i%6])}</g>${i<n-1?`<path d="M${x-28*sc} 104H${x-w+28*sc}" stroke="#9ff0d8" stroke-width="3" stroke-dasharray="5 5" class="flow"/><path d="M${x-w+28*sc} 104l8 -5v10z" fill="#9ff0d8"/>`:''}</g>`}).join('')}${foot?`<g class="on${n+1} hl${n+1}">${gxTxt(180,214,foot,'#ffd166',13)}</g>`:''}</svg>`}
