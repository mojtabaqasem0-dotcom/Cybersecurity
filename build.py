"""يجمع ملفات src في صفحة واحدة داخل docs/ (تُنشر كموقع ويب وتُضمَّن في APK)."""
import json,os,shutil
d=os.path.dirname(os.path.abspath(__file__));src=os.path.join(d,'src');ic=os.path.join(d,'icons');out=os.path.join(d,'docs')
r=lambda f:open(os.path.join(src,f),encoding='utf-8').read()
VER='4.3'  # رقم الإصدار: غيّره مع كل تحديث
IM=json.load(open(os.path.join(d,'tools','images.json'))) if os.path.exists(os.path.join(d,'tools','images.json')) else {}
IMGMAP={u:n for u,n in IM.items() if os.path.exists(os.path.join(out,'img',n))}
print('local images',len(IMGMAP))
TD=os.path.join(out,'tts');TT=sorted(f[:-4] for f in os.listdir(TD) if f.endswith('.mp3')) if os.path.isdir(TD) else []
print('tts',len(TT))
import zlib
def _h(f):
  with open(os.path.join(TD,f+'.mp3'),'rb') as fh:return format(zlib.crc32(fh.read())&0xffffff,'x').rjust(6,'0')[-4:]
TTSV=''.join(_h(f) for f in TT)
# الخطوط محلية حتى يعمل التطبيق بدون إنترنت
FD=os.path.join(d,'fonts');FONTS=sorted(f for f in os.listdir(FD)) if os.path.isdir(FD) else []
os.makedirs(os.path.join(out,'fonts'),exist_ok=True)
for f in FONTS:shutil.copy(os.path.join(FD,f),os.path.join(out,'fonts',f))
js="const APPVER='"+VER+"';\nconst TTSSET="+json.dumps(TT)+";\nconst TTSV='"+TTSV+"';\nconst FONTFILES="+json.dumps(FONTS)+";\nconst IMGMAP="+json.dumps(IMGMAP)+";\n"+'const TOOLS='+json.dumps(json.loads(r('tools.json')),ensure_ascii=False)+';\n'+r('icons.js')+r('data1.js')+r('data2.js')+r('data3.js')+r('data4.js')+r('data5.js')+r('data6.js')+r('data7.js')+r('data8.js')+r('data9.js')+r('data10.js')+''.join(r('data%d.js'%i) for i in range(11,90) if os.path.exists(os.path.join(src,'data%d.js'%i)))+r('app.js')
html=r('template.html').replace('/*__DATA__*/',js.replace('</','<\\/'))
os.makedirs(out,exist_ok=True);open(os.path.join(out,'index.html'),'w',encoding='utf-8').write(html)
man={"name":"درع: تعلم الأمن السيبراني","short_name":"درع","description":"تعلم الأمن السيبراني مع دورات أكاديمية القراصنة العرب واختبارات ممتعة","lang":"ar","dir":"rtl","start_url":"./index.html","scope":"./","display":"standalone","background_color":"#eef5f3","theme_color":"#17b890","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}
json.dump(man,open(os.path.join(out,'manifest.webmanifest'),'w',encoding='utf-8'),ensure_ascii=False,indent=1)
for f in ['icon-192.png','icon-512.png','apple-touch-icon.png','icon.svg']:shutil.copy(os.path.join(ic,f),out)
open(os.path.join(out,'sw.js'),'w',encoding='utf-8').write(r('sw.js').replace('__VER__',VER).replace('__FONTS__',json.dumps(['./fonts/'+f for f in FONTS])))
json.dump({"version":VER},open(os.path.join(out,'version.json'),'w'))
print('built docs/index.html',len(html))
