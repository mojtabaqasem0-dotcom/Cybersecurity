"""عينات: العربي بصوت حمدان (7b)، والمصطلحات الإنجليزية بصوت إنجليزي أصلي. نفس الجمل في كل عينة، صوت إنجليزي مختلف."""
import asyncio,os,traceback
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
S=['وشهادة CompTIA A+ هي أول خطوة في طريقك إلى الأمن السيبراني، وبعدها Security+.',
 'هل تعرف من يفكّر داخل حاسوبك؟ إنه المعالج، واسمه CPU.',
 'لكن حتى أسرع HDD أبطأ بكثير من SSD، لأن SSD لا ينتظر دوراناً أصلاً!',
 'انتبه! لا تفتح رابطاً في رسالة Phishing، حتى لو بدا من Microsoft أو PayPal.',
 'في Linux نفحص الشبكة بأداة Nmap و Wireshark.']
EN=[('1-Andrew','en-US-AndrewNeural'),('2-Guy','en-US-GuyNeural'),('3-Christopher','en-US-ChristopherNeural'),('4-Brian','en-US-BrianNeural'),('5-Ryan-British','en-GB-RyanNeural')]
async def main():
    d=os.path.join(mk.ROOT,'samples','english');os.makedirs(d,exist_ok=True)
    for name,v in EN:
        try:
            ch=[]
            for s in S:
                ch+=await mk.render(mk.split(s),lambda lang,t,pr,v=v:(mk.edge(t,v,'+0%','+0Hz',pr['volume']) if lang=='en' else mk.edge(t,mk.AR_V,pr['rate'],pr['pitch'],pr['volume'])))+[mk.PAUSE_S,mk.PAUSE_S]
            mk.save(os.path.join(d,name+'.mp3'),ch);print('ok',name,flush=True)
        except Exception:traceback.print_exc()
asyncio.run(main())
