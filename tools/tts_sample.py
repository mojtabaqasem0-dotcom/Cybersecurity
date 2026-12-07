"""عينة «قبل وبعد»: نفس الفكرة بصوت حامد، مرة كما هي الآن، ومرة بأسلوب حيّ ونبرة متغيرة."""
import asyncio,os
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
BEFORE='الموظف في مكتبنا هو المعالج، واسمه CPU. هو الذي ينفّذ كل الأوامر، أمراً بعد أمر، بسرعة مليارات الأوامر في الثانية.'
AFTER='هل تعرف من يفكّر داخل حاسوبك؟ إنه المعالج (CPU)! تخيّله موظفاً نشيطاً جداً لا يتعب أبداً. يأخذ أمراً، ينفّذه، ثم يأخذ الذي بعده. وكم أمراً في الثانية؟ مليارات! نعم، مليارات الأوامر في ثانية واحدة.'
BEFORE2='انتبه: الضربة وهو يعمل قد تتلفه.'
AFTER2='لكن انتبه! القرص الصلب حساس جداً. ضربة واحدة وهو يعمل قد تتلفه، وتضيع ملفاتك. فهل تحمله وهو يعمل؟ أبداً!'
async def make(name,text,lively):
    mk.LIVELY=lively;ch=[]
    for lang,x,pr in mk.split(text):
        a=await (mk.edge(x,mk.EN_V,mk.EN_RATE) if lang=='en' else mk.edge(x,mk.AR_V,pr['rate'],pr['pitch'],pr['volume']));ch+=([mk.GAP] if ch else [])+[a]
    mk.save(os.path.join(mk.ROOT,'samples',name+'.mp3'),ch);print('ok',name,flush=True)
async def main():
    os.makedirs(os.path.join(mk.ROOT,'samples'),exist_ok=True)
    await make('before-1',BEFORE,False);await make('after-1',AFTER,True)
    await make('before-2',BEFORE2,False);await make('after-2',AFTER2,True)
asyncio.run(main())
