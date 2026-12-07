"""عينة صوت سريعة: تولّد بضع جمل في samples/ للاستماع قبل التسجيل الكامل."""
import asyncio,os,sys
sys.argv=[sys.argv[0]]
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
S=['الموظف في مكتبنا هو المعالج، واسمه CPU. هو الذي ينفّذ كل الأوامر، أمراً بعد أمر، بسرعة مليارات الأوامر في الثانية.',
'سطح المكتب هو الذاكرة RAM: يضع عليه الموظف الأوراق التي يعمل عليها الآن، فهو سريع وقريب.',
'هذا قرص SSD من نوع NVMe. لا يوجد فيه شيء يدور. البيانات محفوظة في شرائح، مثل الفلاشة لكن أسرع بكثير.',
'الجدار الناري (Firewall) مثل حارس على البوابة معه قائمة. يقرأ عنوان كل طرد ومنفذه، ثم يسمح له بالمرور.',
'Motherboard']
async def main():
    os.makedirs(os.path.join(mk.ROOT,'samples'),exist_ok=True)
    for i,t in enumerate(S):
        ch=[]
        for lang,x in mk.split(t):
            a=await mk.edge(x,mk.EN_V if lang=='en' else mk.AR_V,mk.EN_RATE if lang=='en' else mk.AR_RATE);ch+=([mk.GAP] if ch else [])+[a]
        mk.save(os.path.join(mk.ROOT,'samples','sample%d.mp3'%(i+1)),ch);print('ok',i+1)
asyncio.run(main())
