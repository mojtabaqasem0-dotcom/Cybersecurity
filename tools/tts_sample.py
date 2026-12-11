"""عينات أصوات: نفس جمل الدرس، والصوت نفسه يقرأ العربي والإنجليزي (بلا تبديل صوت)."""
import asyncio,os,traceback
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
TEXT=('هل تعرف من يفكّر داخل حاسوبك؟ إنه المعالج، واسمه بالإنجليزية CPU. '
 'لكن حتى أسرع HDD أبطأ بكثير من SSD، لأن SSD لا ينتظر دوراناً أصلاً! '
 'وشهادة CompTIA A+ هي أول خطوة في طريقك إلى الأمن السيبراني.')
SAY=TEXT.replace('A+','A plus')
VOICES=[('1-Andrew','en-US-AndrewMultilingualNeural'),('2-Brian','en-US-BrianMultilingualNeural'),('3-Florian','de-DE-FlorianMultilingualNeural'),
 ('4-Remy','fr-FR-RemyMultilingualNeural'),('5-Giuseppe','it-IT-GiuseppeMultilingualNeural'),('6-Hamed-alone','ar-SA-HamedNeural'),
 ('7-Bassel-Iraq','ar-IQ-BasselNeural'),('8-Shakir-Egypt','ar-EG-ShakirNeural'),('9-Hamdan-UAE','ar-AE-HamdanNeural')]
async def main():
    d=os.path.join(mk.ROOT,'samples','voices');os.makedirs(d,exist_ok=True)
    for name,v in VOICES:
        try:
            a=await mk.edge(SAY,v,'+0%');mk.save(os.path.join(d,name+'.mp3'),[a]);print('ok',name,flush=True)
        except Exception:traceback.print_exc()
asyncio.run(main())
