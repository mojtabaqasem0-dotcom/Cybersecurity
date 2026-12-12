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
  const term=m.replace(/\s*\/\w+$/,'');const [ar2,an]=String(ar).split('#');c.sc.splice(j,0,{t:term+' = '+ar2,v:an&&ANIM[an]?{an}:{s:gxCard(term,ar2)},x:tvEnglish(x),gx:1})})}})();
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
// استبدال شرح مختصر غامض (مثل SYN→SYN-ACK→ACK) بشرح كامل ورسم متحرك
(function(){const _te=tvEnsure;tvEnsure=function(k,pages,title){_te(k,pages,title);const S=SHOWS[k];if(!S||typeof REPX==='undefined'||!REPX.length)return;
 for(const i in S){const c=S[i];if(!c||!c.sc)continue;c.sc.forEach(s=>{if(!s||s._rp||!s.x)return;const r=REPX.find(([m])=>s.x.includes(m));if(r){s._rp=1;s.x=tvEnglish(r[2]);if(r[1]&&ANIM[r[1]])s.v={an:r[1]}}})}}})();
