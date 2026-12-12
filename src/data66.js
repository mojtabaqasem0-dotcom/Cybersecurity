// v4.4: المراجعة بالفيديو + فيديو شرح لكل مصطلح
// 1) فهرس الشرح المسموع: كل مشهد في كل جزء من كل وحدة
let NARIDX=null;
function narIndex(){if(NARIDX)return NARIDX;NARIDX=[];try{for(const l in MODS)(MODS[l]||[]).forEach(m=>{const k=l+'~'+m.id;tvEnsure(k,m.pages);const S=SHOWS[k]||{};Object.keys(S).map(Number).sort((a,b)=>a-b).forEach(i=>{const ch=S[i];tvEnglishShow(ch);(ch.sc||[]).forEach((c,j)=>{if(c.x)NARIDX.push({l,m,k,i,j,x:String(c.x),lo:String(c.x).toLowerCase(),n:glNorm(String(c.x).replace(/\s*\([^)]*[A-Za-z][^)]*\)/g,"").toLowerCase())})})})});if(typeof READ!=='undefined')for(const id in READ){const k='read~'+id;tvEnsure(k,READ[id]);const S=SHOWS[k]||{};const m={id:'read',t:'',pages:READ[id]};Object.keys(S).map(Number).forEach(i=>{const ch=S[i];tvEnglishShow(ch);(ch.sc||[]).forEach((c,j)=>{if(c.x)NARIDX.push({l:id,m,k,i,j,x:String(c.x),lo:String(c.x).toLowerCase(),n:glNorm(String(c.x).replace(/\s*\([^)]*[A-Za-z][^)]*\)/g,"").toLowerCase())})})})}}catch(e){console.log('narIndex',e)}return NARIDX}
function termKeys(t,ar){const a=[];const s=String(t||'').replace(/\s*\(.*\)$/,'').trim();if(s)a.push(s);const ac=/^([A-Z][A-Z0-9]{1,})\s+\S/.exec(s);if(ac)a.push(ac[1]);if(ar)a.push(String(ar).replace(/\s*\(.*\)$/,'').trim());return [...new Set(a.filter(x=>x&&x.length>1))]}
function narHit(o,keys){return keys.some(k=>{const kl=k.toLowerCase();if(/^[a-z0-9]/i.test(k)){const i=o.lo.indexOf(kl);if(i<0)return false;const b=o.lo[i-1]||' ',a=o.lo[i+kl.length]||' ';return !/[a-z0-9]/.test(b)&&!/[a-z0-9]/.test(a)}return kl.length>2&&o.n.includes(glNorm(kl))})}
function narFind(t,ar,max){const keys=termKeys(t,ar);const out=[];for(const o of narIndex()){if(narHit(o,keys)){out.push(o);if(out.length>=(max||40))break}}return out}
// «أين شُرح؟» يشمل الآن الشرح المسموع أيضاً (كان يبحث في النص المكتوب فقط)
const _glWhere0=glWhere;glWhere=function(e){const out=_glWhere0(e);const seen=new Set(out.map(o=>o.key+'|'+o.i));for(const o of narFind(e.t,e.ar,60)){const id=o.k+'|'+o.i;if(seen.has(id))continue;seen.add(id);const p=(o.m.pages||[])[o.i]||{};out.push({key:o.k,i:o.i,lesson:o.l,mod:o.m,mi:0,page:p.h||(SHOWS[o.k][o.i]||{}).t||''})}return out};
// 2) فيديو شرح لمصطلح: التعريف، ثم كل مشاهد الدروس التي شرحته (بنفس الرسوم والصوت)، ثم الخلاصة
function termShow(t,d,ar,key){const K='term~'+key;if(SHOWS[K]&&SHOWS[K][0])return K;let hits=narFind(t,ar,40);const pre=/^([^:：]{4,40})[:：]/.exec(String(d||''));if(pre&&pre[1].split(/\s+/).length<=5){const more=narFind(pre[1],'',40).filter(o=>!hits.includes(o));hits=hits.concat(more)}if(hits.length<3){const lat=(String(t).match(/[A-Za-z][A-Za-z0-9+#.\-]*(?: [A-Za-z][A-Za-z0-9+#.\-]*)*/g)||[]);lat.forEach(w=>{if(w.length>1)narFind(w,'',40).forEach(o=>{if(!hits.some(h=>h.k===o.k&&h.i===o.i&&h.j===o.j))hits.push(o)})})}
 const sc=[];
 const def=tvEnglish((ar?ar+'. ':'')+d);sc.push({t:t,v:{k:[t,ar||''].filter(Boolean)},x:def});
 const used=new Set();for(const o of hits){const id=o.k+'|'+o.i;const ch=SHOWS[o.k][o.i];if(!ch)continue;
  // المشهد الذي ذُكر فيه المصطلح، مع المشهد الذي قبله والذي بعده إن وُجدا (ليكتمل الشرح)
  for(const j of [o.j-1,o.j,o.j+1]){const c=ch.sc[j];if(!c||used.has(id+'|'+j)||used.has('x:'+c.x))continue;used.add(id+'|'+j);used.add('x:'+c.x);sc.push({t:c.t||ch.t,v:c.v,x:c.x})}
  if(sc.length>=14)break}
 // الخلاصة فقط إذا كان هناك شرح بين التعريف والخلاصة، حتى لا يتكرر نفس الكلام مرتين
 // لا خلاصة تكرر التعريف: المستخدم لاحظ أن الفيديو يعيد نفس الكلام مرتين
 SHOWS[K]={0:{t:t+(ar?' · '+ar:''),sc,term:1}};return K}
window.termShow=termShow;
// زر «شاهد شرحه بالفيديو» لأي مصطلح
const termKey=t=>String(t).replace(/[^A-Za-z0-9\u0621-\u064A]+/g,'_').slice(0,60);
function termVidBtn(t,d,ar){const key=termKey(t);const K=termShow(t,d,ar,key);const n=SHOWS[K][0].sc.length;return `<button class="btn pri termvid" data-tv="${K}|0">${ti('play',18,2)} شاهد شرحه بالفيديو <small>(${n} مشاهد)</small></button>`}
window.termVidBtn=termVidBtn;
// 3) المراجعة: كل المنهج بالفيديو، بنفس الشرح المفصّل أول مرة
window.reviewCurriculum=function(isOpen){let h='';try{LEVELS.forEach(L=>{const ls=L.lessons.filter(s=>MODS[s.id]&&MODS[s.id].length);if(!ls.length)return;
 h+=`<details class="rvlv"><summary>${ti('layers',18,2)} ${L.title}</summary>`;
 ls.forEach(s=>{h+=`<details class="rvls"><summary>${s.title}</summary>`;(MODS[s.id]||[]).forEach(m=>{const k=s.id+'~'+m.id;const open=isOpen(k);
  h+=`<div class="rvmod ${open?'':'lock'}"><b>${m.t}</b>${open?`<div class="rvparts">${(m.pages||[]).map((p,i)=>`<button class="chip" data-tv="${k}|${i}" data-tvwarm="${k}">${ti('play',14,2)} ${i+1}. ${p.h||'الجزء '+(i+1)}</button>`).join('')}</div>`:`<small>${ti('padlock',14,2)} تُفتح عندما تصل إليها في التعلم</small>`}</div>`});h+='</details>'});h+='</details>'})}catch(e){}
 return `<h2 class="subh">راجع المنهج كله بالفيديو</h2><p class="lead">اختر أي جزء درسته لتشاهد شرحه المفصّل كاملاً بالرسوم والصوت، كما شاهدته أول مرة.</p><div class="rvcur">${h}</div>`};
// قبل فتح جزء من المراجعة: جهّز مشاهد الوحدة
document.addEventListener('click',e=>{const t=e.target.closest('[data-tvwarm]');if(!t)return;const k=t.dataset.tvwarm;const [l,id]=k.split('~');const m=(MODS[l]||[]).find(x=>x.id===id);if(m)tvEnsure(k,m.pages)},true);
// كل فيديوهات المصطلحات (للتصدير إلى التسجيل الصوتي)
window.allTermShows=function(){const ks=[];try{glxAll().forEach(e=>ks.push(termShow(e.t,e.d,e.ar,termKey(e.t))));LEVELS.forEach(l=>l.lessons.forEach(s=>(s.concepts||[]).forEach(c=>ks.push(termShow(c[0],c[1],'',termKey(c[0]))))))}catch(e){}return [...new Set(ks)]};
