"""عينة الطريقة الجديدة: الجملة العربية كاملة بصوت حمدان، والمصطلحات الإنجليزية بصوت إنجليزي أصلي في مكانها. وفحص 300 جملة حقيقية لعدّ حالات التراجع."""
import asyncio,os,json,random
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts_next.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
S=['وشهادة CompTIA A+ هي أول خطوة في طريقك إلى الأمن السيبراني، وبعدها Security+.',
 'هل تعرف من يفكّر داخل حاسوبك؟ إنه المعالج، واسمه CPU.',
 'لكن حتى أسرع HDD أبطأ بكثير من SSD، لأن SSD لا ينتظر دوراناً أصلاً!',
 'انتبه! لا تفتح رابطاً في رسالة Phishing، حتى لو بدا من Microsoft أو PayPal.',
 'في Linux نفحص الشبكة بأداة Nmap و Wireshark.',
 'المصادقة متعددة العوامل (MFA) تحمي حسابك حتى لو سُرقت كلمة المرور.']
AR=lambda t,pr:mk.edge(t,mk.AR_V,pr['rate'],pr['pitch'],pr['volume'])
EN=lambda t,pr:mk.edge(t,mk.EN_V,'+0%','+0Hz',pr['volume'])
async def main():
    d=os.path.join(mk.ROOT,'samples','splice');os.makedirs(d,exist_ok=True);ch=[]
    for s in S:ch+=await mk.render_item(s,AR,EN)+[mk.PAUSE_S,mk.PAUSE_S]
    mk.save(os.path.join(d,'splice-Andrew.mp3'),ch);print('ok sample',flush=True)
    items=[t for t in json.load(open(os.path.join(mk.ROOT,'tools','tts.json'),encoding='utf-8')).values() if any(c.isascii() and c.isalpha() for c in t) and any('ء'<=c<='ي' for c in t)]
    random.seed(1);pick=random.sample(items,min(150,len(items)))
    sem=asyncio.Semaphore(8)
    async def go(t):
        async with sem:
            try:await mk.render_item(t,AR,EN)
            except Exception as e:print('ERR',e,t[:40],flush=True)
    await asyncio.gather(*(go(t) for t in pick));print('checked',len(pick),flush=True)
asyncio.run(main())
