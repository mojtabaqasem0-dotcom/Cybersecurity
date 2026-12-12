"""عينات صوت واحد يقرأ العربية والإنجليزية معاً (أصوات Multilingual)، للمقارنة مع حمدان + رايان الحالي."""
import asyncio,os,json
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
import edge_tts
S=['وشهادة CompTIA A+ هي أول خطوة في طريقك إلى الأمن السيبراني، وبعدها Security+.',
 'هل تعرف من يفكّر داخل حاسوبك؟ إنه المعالج، واسمه CPU.',
 'انتبه! لا تفتح رابطاً في رسالة Phishing، حتى لو بدا من Microsoft أو PayPal.',
 'أدخل رمز PIN المكوّن من ستة أرقام، ثم اضغط Enter.',
 'السرعة: في TCP أبطأ، بينما في UDP أسرع.',
 'المصادقة متعددة العوامل (MFA) تحمي حسابك حتى لو سُرقت كلمة المرور.']
WANT=['en-US-AndrewMultilingualNeural','en-US-BrianMultilingualNeural','en-AU-WilliamMultilingualNeural','fr-FR-RemyMultilingualNeural','de-DE-FlorianMultilingualNeural','it-IT-GiuseppeMultilingualNeural','en-US-AvaMultilingualNeural','en-US-EmmaMultilingualNeural']
async def main():
    d=os.path.join(mk.ROOT,'samples','one-voice');os.makedirs(d,exist_ok=True)
    have={v['ShortName'] for v in await edge_tts.list_voices()}
    print('multilingual available:',sorted(v for v in have if 'Multilingual' in v),flush=True)
    n=0
    for v in WANT:
        if v not in have:print('skip',v);continue
        n+=1;ch=[]
        for s in S:
            t=' '.join(mk.say_en(w) if (w.isascii() and any(c.isalpha() for c in w)) else w for w in s.split())
            ch+=[await mk.edge(t,v,'+0%','+0Hz','+0%'),mk.PAUSE_S,mk.PAUSE_S]
        name='%d-%s.mp3'%(n,v.split('-')[2].replace('MultilingualNeural',''))
        mk.save(os.path.join(d,name),ch);print('ok',name,flush=True)
    AR=lambda t,pr:mk.edge(t,mk.AR_V,pr['rate'],pr['pitch'],pr['volume'])
    EN=lambda t,pr:mk.edge(t,mk.EN_V,'+0%','+0Hz',pr['volume'])
    ch=[]
    for s in S:ch+=await mk.render_item(s,AR,EN)+[mk.PAUSE_S,mk.PAUSE_S]
    mk.save(os.path.join(d,'0-current-Hamdan-Ryan.mp3'),ch);print('ok current',flush=True)
asyncio.run(main())
