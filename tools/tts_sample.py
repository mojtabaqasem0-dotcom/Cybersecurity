"""عينة فحص للتسجيل النهائي: جمل حقيقية من الدروس بنفس كود make_tts (حمدان 7b، المصطلحات الإنكليزية بنطق إنكليزي)."""  # v2
import asyncio,os
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
S=['وشهادة CompTIA A+ هي أول خطوة في طريقك إلى الأمن السيبراني، وبعدها Security+.',
 'هل تعرف من يفكّر داخل حاسوبك؟ إنه المعالج، واسمه CPU.',
 'لكن حتى أسرع HDD أبطأ بكثير من SSD، لأن SSD لا ينتظر دوراناً أصلاً!',
 'انتبه! لا تفتح رابطاً في رسالة Phishing، حتى لو بدا من Microsoft أو PayPal.',
 'في Linux نكتب الأمر sudo apt update، ثم نفحص الشبكة بأداة Nmap و Wireshark.',
 'المصادقة متعددة العوامل (MFA) تحمي حسابك حتى لو سُرقت كلمة المرور.']
async def main():
    d=os.path.join(mk.ROOT,'samples','hamdan');os.makedirs(d,exist_ok=True);ch=[]
    for s in S:
        ch+=await mk.render(mk.split(s),lambda lang,t,pr:mk.edge(t,mk.AR_V,pr['rate'],pr['pitch'],pr['volume']))+[mk.PAUSE_S,mk.PAUSE_S]
    mk.save(os.path.join(d,'7b-final-check.mp3'),ch);print('ok')
asyncio.run(main())
