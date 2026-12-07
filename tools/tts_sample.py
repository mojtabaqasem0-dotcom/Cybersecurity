"""عينات مقارنة لأصوات رجال مختلفة (مجانية) في samples/."""
import asyncio,os,sys
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
T='الموظف في مكتبنا هو المعالج (CPU). يعمل مع الذاكرة RAM والقرص SSD، والجدار الناري (Firewall) يحمي الشبكة.'
AR=['ar-SA-HamedNeural','ar-IQ-BasselNeural','ar-EG-ShakirNeural','ar-AE-HamdanNeural','ar-JO-TaimNeural','ar-SY-LaithNeural','ar-KW-FahedNeural','ar-LB-RamiNeural']
EN=['en-US-AndrewNeural','en-US-GuyNeural','en-US-BrianNeural','en-GB-RyanNeural']
async def make(name,arv,env,whole=None):
    ch=[]
    if whole:
        a=await mk.edge(T,whole,'+0%');ch=[a]
    else:
        for lang,x in mk.split(T):
            a=await mk.edge(x,env if lang=='en' else arv,'+0%' if lang=='en' else mk.AR_RATE);ch+=([mk.GAP] if ch else [])+[a]
    mk.save(os.path.join(mk.ROOT,'samples',name+'.mp3'),ch);print('ok',name,flush=True)
async def main():
    os.makedirs(os.path.join(mk.ROOT,'samples'),exist_ok=True)
    for v in AR:
        try:await make('ar-'+v.split('-')[1]+'-'+v.split('-')[2].replace('Neural',''),v,'en-US-AndrewNeural')
        except Exception as e:print('skip',v,e)
    for v in EN:
        try:await make('en-'+v.split('-')[2].replace('Neural',''),'ar-SA-HamedNeural',v)
        except Exception as e:print('skip',v,e)
    for v in ['en-US-AndrewMultilingualNeural','en-US-BrianMultilingualNeural']:
        try:await make('one-voice-'+v.split('-')[2].replace('MultilingualNeural',''),None,None,whole=v)
        except Exception as e:print('skip',v,e)
asyncio.run(main())
