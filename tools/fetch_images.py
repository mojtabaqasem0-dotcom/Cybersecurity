# يحمّل كل صور الدروس مرة واحدة ويحفظها داخل التطبيق (docs/img) بصيغة WebP صغيرة
import json,os,io,time,urllib.request
from PIL import Image
m=json.load(open('tools/images.json'));os.makedirs('docs/img',exist_ok=True);ok=0;bad=[]
for u,name in m.items():
    out='docs/img/'+name
    if os.path.exists(out):ok+=1;continue
    srcs=[u.replace('https://thumb.wikimedia.org/','https://upload.wikimedia.org/'),u]
    err=''
    for t in range(6):
        try:
            r=urllib.request.urlopen(urllib.request.Request(srcs[t%2],headers={'User-Agent':'Dir3EduApp/1.0 (educational app; https://github.com/mojtabaqasem0-dotcom/Cybersecurity)'}),timeout=60).read()
            im=Image.open(io.BytesIO(r));im.load()
            if im.mode not in('RGB','RGBA'):im=im.convert('RGBA')
            im.thumbnail((720,720));im.save(out,'WEBP',quality=78);ok+=1;break
        except Exception as e:
            err=str(e);time.sleep(3*(t+1))
    else:bad.append((u,err))
    time.sleep(0.5)
print('ok',ok,'bad',len(bad))
for u,e in bad:print('BAD',u,e)
