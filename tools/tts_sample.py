"""عينات حمدان (الصوت 7): نفس الصوت للعربي والإنجليزي. a = ثابت جملة جملة، b = مشاعر أكثر، c = مشاعر أكثر مع نطق المصطلحات الإنجليزية بشكل أسلس."""
import asyncio,os,re,traceback
import numpy as np
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
V='ar-AE-HamdanNeural'
S=['هل تعرف من يفكّر داخل حاسوبك؟','إنه المعالج، واسمه بالإنجليزية CPU.',
 'لكن حتى أسرع HDD أبطأ بكثير من SSD، لأن SSD لا ينتظر دوراناً أصلاً!',
 'انتبه! لا تضغط على الذاكرة بقوة، لأن الفتحة قد تنكسر.',
 'وشهادة CompTIA A+ هي أول خطوة في طريقك إلى الأمن السيبراني.']
PH={'CompTIA A+':'كومب تيا، إيه بلس','CompTIA':'كومب تيا','CPU':'سي بي يو','HDD':'إتش دي دي','SSD':'إس إس دي'}
def plain(t):return t.replace('A+','A plus')
def phon(t):
    for k in sorted(PH,key=len,reverse=True):t=t.replace(k,PH[k])
    return t
P1=np.zeros(int(.2*mk.SR),dtype=np.float32);P2=np.zeros(int(.5*mk.SR),dtype=np.float32)
def feel(s,ci,n):
    last=ci==n-1
    if re.match(r'^(انتبه|احذر)',s) and ci==0:return dict(rate='-8%',pitch='+2Hz',volume='+15%')
    if last and s.endswith(('؟','?')):return dict(rate='-4%',pitch='+2Hz',volume='+10%')
    if last and s.endswith('!'):return dict(rate='-6%',pitch='+2Hz',volume='+14%')
    if ci==0:return dict(rate='+2%',pitch='+1Hz',volume='+6%')
    return dict(rate='+9%',pitch='+0Hz',volume='+3%')
async def build(name,fix,lively):
    ch=[]
    for s in S:
        s=fix(s)
        if lively:
            cl=[c for c in re.split(r'(?<=[،!])\s*',s) if c.strip()]
            for ci,c in enumerate(cl):
                pr=feel(s,ci,len(cl));ch.append(await mk.edge(c,V,pr['rate'],pr['pitch'],pr['volume']))
                if ci<len(cl)-1:ch.append(P1)
        else:ch.append(await mk.edge(s,V,'+0%'))
        ch.append(P2)
    mk.save(os.path.join(mk.ROOT,'samples','hamdan',name+'.mp3'),ch);print('ok',name,flush=True)
async def main():
    os.makedirs(os.path.join(mk.ROOT,'samples','hamdan'),exist_ok=True)
    for a in [('7a-steady',plain,False),('7b-more-feeling',plain,True),('7c-more-feeling-smooth-english',phon,True)]:
        try:await build(*a)
        except Exception:traceback.print_exc()
asyncio.run(main())
