// ===== أسئلة فهم مكتوبة يدوياً لكل جزء من كل شرح (نقاط التفتيش + اختبارات الوحدات) =====
// PQ[مفتاح الوحدة][رقم الجزء] = [أسئلة]. الإجابة الصحيحة في الاختيار المتعدد هي الأولى دائماً (تُخلط عند العرض).
const PQ={};
function qM(q,o,e){return {t:'mc',q,o,a:0,e}}
function qS(q,o,e){return {t:'mc',sc:1,q,o,a:0,e}}
function qT(q,a,e){return {t:'tf',q,a:!!a,e}}
function qO(q,o,e){return {t:'ord',q,o,e}}
function qI(q,a,e,ph){const keep=['رقم','ثنائي','IPv6','كلمة'];return {t:'in',q,a:Array.isArray(a)?a:[a],e,ph:keep.includes(ph)?ph:'اكتب إجابتك هنا'}}
function qX(q,p,e){return {t:'match',q,p,e}}
function pqAdd(k,parts){PQ[k]=parts}
function pqFor(k,i){return (PQ[k]&&PQ[k][i])||[]}
// تحويل سؤال الجزء إلى صيغة نقطة التفتيش [نص، خيارات، رقم الصحيح، شرح]
function pqCp(q){if(q.t==='mc')return [q.q,q.o.slice(),0,q.e||''];if(q.t==='tf')return [q.q+' <small class="cptf">صح أم خطأ؟</small>',['صح','خطأ'],q.a?0:1,q.e||''];return null}
// كل أسئلة وحدة كاملة لاختبار الوحدة
function pqMod(k){const out=[];(PQ[k]||[]).forEach((a,i)=>(a||[]).forEach((q,j)=>out.push({q,key:'p:'+k+':'+i+':'+j})));return out}
function pqByKey(k,i,j){return PQ[k]&&PQ[k][i]&&PQ[k][i][j]}
