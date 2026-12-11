"""عينة للمقارنة: نفس الجمل من الدرس بصوت حامد، مرة كما هي الآن، ومرة بمشاعر أكثر (تنويع السرعة والقوة داخل الجملة الواحدة، النبرة لا تتجاوز +2Hz)."""
import asyncio,os,re
import numpy as np
import importlib.util
spec=importlib.util.spec_from_file_location('mk',os.path.join(os.path.dirname(__file__),'make_tts.py'));mk=importlib.util.module_from_spec(spec);spec.loader.exec_module(mk)
TEXT=['لكن ماذا لو كانت الشاشة هي المعطلة، فلا يستطيع أن يكتب لك شيئاً؟',
 'فلا تدخل DDR5 في فتحة DDR4 أبداً، ولا تضغط بقوة لأن الفتحة تنكسر!',
 'لكن حتى أسرع HDD أبطأ بكثير من SSD، لأن SSD لا ينتظر دوراناً أصلاً!']
PAUSE=np.zeros(int(.22*mk.SR),dtype=np.float32);SENT=np.zeros(int(.45*mk.SR),dtype=np.float32)
async def now():
    ch=[]
    for t in TEXT:
        for lang,x,pr in mk.split(t):
            a=await (mk.edge(x,mk.EN_V,mk.EN_RATE) if lang=='en' else mk.edge(x,mk.AR_V,pr['rate'],pr['pitch'],pr['volume']));ch+=([mk.GAP] if ch else [])+[a]
        ch.append(SENT)
    mk.save(os.path.join(mk.ROOT,'samples','hamed-now.mp3'),ch);print('ok now',flush=True)
def feel(sent,ci,n):
    last=ci==n-1
    if last and sent.endswith('!'):return dict(rate='-7%',pitch='+2Hz',volume='+14%')
    if last and sent.endswith(('؟','?')):return dict(rate='-3%',pitch='+2Hz',volume='+10%')
    if ci==0:return dict(rate='+3%',pitch='+1Hz',volume='+6%')
    return dict(rate='+11%',pitch='+0Hz',volume='+2%')
async def more():
    ch=[]
    for t in TEXT:
        cl=[c for c in re.split(r'،\s*',t) if c.strip()]
        for ci,c in enumerate(cl):
            pr=feel(t,ci,len(cl))
            for lang,x in mk.split1(c):
                a=await (mk.edge(x,mk.EN_V,mk.EN_RATE) if lang=='en' else mk.edge(x,mk.AR_V,pr['rate'],pr['pitch'],pr['volume']));ch+=([mk.GAP] if ch else [])+[a]
            if ci<len(cl)-1:ch.append(PAUSE)
        ch.append(SENT)
    mk.save(os.path.join(mk.ROOT,'samples','hamed-more-feeling.mp3'),ch);print('ok more',flush=True)
async def main():
    os.makedirs(os.path.join(mk.ROOT,'samples'),exist_ok=True)
    await now();await more()
asyncio.run(main())
