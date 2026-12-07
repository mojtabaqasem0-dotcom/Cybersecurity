"""يولّد ملف صوت MP3 لكل جملة شرح في tools/tts.json باستخدام Piper (مفتوح المصدر).
العربية بصوت عربي، والمصطلحات الإنجليزية داخل الجملة بصوت إنجليزي، ثم تُدمج في ملف واحد."""
import json, os, re, subprocess, wave, io, sys
from piper import PiperVoice
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'docs','tts');os.makedirs(OUT,exist_ok=True)
M=os.path.join(ROOT,'.models')
AR=PiperVoice.load(os.path.join(M,'ar.onnx'));EN=PiperVoice.load(os.path.join(M,'en.onnx'))
LAT=re.compile(r'[A-Za-z][A-Za-z0-9+#./\-]*(?:\s+[A-Za-z0-9][A-Za-z0-9+#./\-]*)*')
def synth(v,text):
    buf=io.BytesIO()
    with wave.open(buf,'wb') as w:
        if hasattr(v,'synthesize_wav'):v.synthesize_wav(text,w)
        else:v.synthesize(text,w)
    buf.seek(0)
    with wave.open(buf,'rb') as r:return r.getparams(),r.readframes(r.getnframes())
items=json.load(open(os.path.join(ROOT,'tools','tts.json'),encoding='utf-8'))
done=0
for i,(k,text) in enumerate(items.items()):
    dst=os.path.join(OUT,k+'.mp3')
    if os.path.exists(dst):continue
    parts=[];pos=0
    for m in LAT.finditer(text):
        if m.start()>pos:parts.append(('ar',text[pos:m.start()]))
        parts.append(('en',m.group(0)));pos=m.end()
    if pos<len(text):parts.append(('ar',text[pos:]))
    frames=b'';params=None
    for lang,t in parts:
        t=t.strip(' ،,')
        if not re.search(r'[\w]',t):continue
        p,f=synth(EN if lang=='en' else AR,t)
        if params is None:params=p
        if p.framerate!=params.framerate:continue
        frames+=f
    if not frames:continue
    tmp=dst[:-4]+'.wav'
    with wave.open(tmp,'wb') as w:w.setparams(params);w.writeframes(frames)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-ac','1','-b:a','40k',dst],check=True);os.remove(tmp);done+=1
    if done%100==0:print(done,flush=True)
keep=set(items);[os.remove(os.path.join(OUT,f)) for f in os.listdir(OUT) if f.endswith('.mp3') and f[:-4] not in keep]
print('generated',done,'total',len(os.listdir(OUT)))
