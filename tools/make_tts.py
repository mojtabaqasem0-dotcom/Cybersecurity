"""يولّد ملف MP3 لكل جملة شرح في tools/tts.json باستخدام Piper (مفتوح المصدر).
- العربية بصوت عربي بعد تشكيل آلي (tashkeel) مع قاموس تصحيح للكلمات الشائعة.
- المصطلحات الإنجليزية بصوت إنجليزي عالي الجودة مع قاموس نطق: الاختصارات تُقرأ حرفاً حرفاً.
- سرعة الإلقاء أعلى من الافتراضي، وتُقصّ فترات الصمت الزائدة بين المقاطع."""
import json, os, re, subprocess, wave, io
import numpy as np
try:
    from piper_tts import PiperVoice, SynthesisConfig
except ImportError:
    from piper import PiperVoice, SynthesisConfig
GEN='3'  # غيّره لإعادة توليد كل الملفات
AR_SPEED=0.78; EN_SPEED=0.92
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'docs','tts');os.makedirs(OUT,exist_ok=True)
M=os.path.join(ROOT,'.models')
HINTS=json.load(open(os.path.join(ROOT,'tools','ar_hints.json'),encoding='utf-8'))
LAT=re.compile(r'[A-Za-z][A-Za-z0-9+#./\-]*(?:\s+[A-Za-z0-9][A-Za-z0-9+#./\-]*)*')
LET={c:n for c,n in zip('abcdefghijklmnopqrstuvwxyz',['ay','bee','see','dee','ee','eff','jee','aych','eye','jay','kay','el','em','en','oh','pee','cue','are','ess','tee','you','vee','double you','ex','why','zee'])}
WORDS={k.lower():v for k,v in {
 'RAM':'ram','ROM':'rom','LAN':'lan','WAN':'wan','VLAN':'vee lan','VLANs':'vee lans','NAT':'nat','SIEM':'seem','SOC':'sock',
 'OWASP':'oh wasp','GUI':'gooey','JSON':'jay son','BIOS':'bye oss','SaaS':'sass','PaaS':'pass','IaaS':'eye as','DOM':'dom',
 'CIDR':'cider','RAID':'raid','ASCII':'ask ee','MySQL':'my ess cue el','sudo':'sue doo','visudo':'vee sue doo','nmap':'en map',
 'chmod':'change mod','systemctl':'system control','journalctl':'journal control','ifconfig':'eye eff config','nslookup':'en ess lookup',
 'wget':'double you get','gzip':'gee zip','gunzip':'gun zip','umask':'you mask','passwd':'password','tmp':'temp','usr':'user',
 'sbin':'ess bin','nologin':'no login','bashrc':'bash are see','htop':'aych top','sshd':'ess ess aych dee','dpkg':'dee package',
 'apt':'apt','pip':'pip','vim':'vim','nano':'nano','grep':'grep','etc':'et cetera','dev':'dev','proc':'proc','cpuinfo':'see pee you info',
 'IPv4':'eye pee vee four','IPv6':'eye pee vee six','WPA3':'double you pee ay three','Wi-Fi':'why fy','GHz':'gigahertz','Gbps':'gigabits per second',
 'PoE':'pee oh ee','TCP/IP':'tee see pee eye pee','SYN-ACK':'sin ack','SYN':'sin','ACK':'ack','XOR':'ex or','regex':'reg ex','regex101':'reg ex one oh one',
 'Linux':'linux','Ubuntu':'oo boon too','Kali':'kah lee','Debian':'debb ian','Fedora':'fedora','CentOS':'sent oh ess','RHEL':'are aych ee el',
 'Wireshark':'wire shark','TryHackMe':'try hack me','GitHub':'git hub','GTFOBins':'gee tee eff oh bins','OverTheWire':'over the wire',
 'JavaScript':'java script','innerHTML':'inner aych tee em el','textContent':'text content','addEventListener':'add event listener',
 'HttpOnly':'aych tee tee pee only','SameSite':'same site','X-Frame-Options':'ex frame options','f-string':'eff string',
 'macchanger':'mac changer','Proxychains':'proxy chains','fail2ban':'fail to ban','rockyou':'rock you','yescrypt':'yes crypt','bcrypt':'bee crypt',
 'Argon2':'argon two','ed25519':'ee dee two five five one nine','Impacket':'im packet','sqlmap':'ess cue el map','gobuster':'go buster','ffuf':'eff uff',
 'BloodHound':'blood hound','Hashcat':'hash cat','EIGRP':'ee eye gee are pee','OSPF':'oh ess pee eff','Pydroid':'pie droid','mypy':'my pie','Pylint':'pie lint',
 'kwargs':'keyword args','args':'args','def':'deaf','str':'string','bool':'bool','dict':'dict','int':'int','elif':'el if','venv':'vee env',
 'www-data':'double you double you double you data','kworkerds':'kay worker dee ess','vsFTPd':'vee ess eff tee pee dee','EC2':'ee see two',
 'Raspberry':'raspberry','Pi':'pie','Tux':'tux','Esc':'escape','Ctrl':'control','sV':'ess vee','sC':'ess see','p-':'pee dash','rf':'are eff',
 'tulpn':'tee you el pee en','aux':'ay you ex','hostname':'host name','sshd_config':'ess ess aych dee config','authorized':'authorized','reqeusts':'reck users',
}.items()}
def letters(t):return ' '.join(LET.get(ch.lower(),ch) for ch in t if ch.isalnum())
def say_tok(tok):
    t=tok.strip('.,:;!?()"\'')
    if not t:return ''
    if t.startswith('-') and len(t)>1:return 'dash '+letters(t.lstrip('-'))
    k=t.lower()
    if k in WORDS:return WORDS[k]
    if '/' in t:return ' slash '.join(say_tok(p) for p in t.split('/') if p)
    if '+' in t and len(t)>1:return ' plus '.join(say_tok(p) for p in t.split('+') if p) or 'plus'
    if re.fullmatch(r'[\d.]+',t):return t.replace('.',' dot ')
    if len(t)==1:return LET.get(k,t)
    m=re.fullmatch(r'([A-Za-z]+?)(\d+)',t)
    if m:return say_tok(m.group(1))+' '+m.group(2)
    if '-' in t:return ' '.join(say_tok(p) for p in t.split('-') if p)
    if t.isupper() and len(t)<=6:return letters(t)                      # CPU, SSH, DNS
    if len(t)<=4 and not re.search('[aeiouy]',k):return letters(t)     # ls, cd, pwd, rm
    return t
def say_en(s):return re.sub(r'\s+',' ',' '.join(say_tok(w) for w in s.split())).strip()
def hint_ar(s):
    def f(m):
        pre,core=m.group(1),m.group(2)
        return pre+HINTS.get(core,core)
    return re.sub(r'(?<![ء-ي])([وفبلك]?)([ء-ي]+)',lambda m:(HINTS[m.group(0)] if m.group(0) in HINTS else f(m)),s)
AR=PiperVoice.load(os.path.join(M,'ar.onnx'));EN=PiperVoice.load(os.path.join(M,'en.onnx'))
CFG={id(AR):SynthesisConfig(length_scale=AR_SPEED,noise_scale=0.8,noise_w_scale=0.95),id(EN):SynthesisConfig(length_scale=EN_SPEED,noise_scale=0.7,noise_w_scale=0.9)}
RATE=AR.config.sample_rate
def synth(v,text):
    buf=io.BytesIO()
    with wave.open(buf,'wb') as w:v.synthesize_wav(text,w,syn_config=CFG[id(v)])
    buf.seek(0)
    with wave.open(buf,'rb') as r:sr=r.getframerate();a=np.frombuffer(r.readframes(r.getnframes()),dtype=np.int16).astype(np.float32)
    if sr!=RATE and len(a):a=np.interp(np.linspace(0,len(a)-1,int(len(a)*RATE/sr)),np.arange(len(a)),a)
    nz=np.where(np.abs(a)>400)[0]
    if len(nz):a=a[max(0,nz[0]-int(.02*RATE)):nz[-1]+int(.04*RATE)]
    return a
items=json.load(open(os.path.join(ROOT,'tools','tts.json'),encoding='utf-8'))
vf=os.path.join(OUT,'GEN')
if not os.path.exists(vf) or open(vf).read().strip()!=GEN:
    for f in os.listdir(OUT):
        if f.endswith('.mp3'):os.remove(os.path.join(OUT,f))
done=0;gap=np.zeros(int(.07*RATE),dtype=np.float32)
for k,text in items.items():
    dst=os.path.join(OUT,k+'.mp3')
    if os.path.exists(dst):continue
    parts=[];pos=0
    for m in LAT.finditer(text):
        if m.start()>pos:parts.append(('ar',text[pos:m.start()]))
        parts.append(('en',m.group(0)));pos=m.end()
    if pos<len(text):parts.append(('ar',text[pos:]))
    chunks=[]
    for lang,t in parts:
        t=t.strip(' ،,:')
        if not re.search(r'\w',t):continue
        a=synth(EN,say_en(t)) if lang=='en' else synth(AR,hint_ar(t))
        if len(a):
            if chunks:chunks.append(gap)
            chunks.append(a)
    if not chunks:continue
    a=np.clip(np.concatenate(chunks),-32768,32767).astype(np.int16)
    tmp=dst[:-4]+'.wav'
    with wave.open(tmp,'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(RATE);w.writeframes(a.tobytes())
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i',tmp,'-ac','1','-b:a','48k',dst],check=True);os.remove(tmp);done+=1
    if done%100==0:print(done,flush=True)
open(vf,'w').write(GEN)
keep=set(items);[os.remove(os.path.join(OUT,f)) for f in os.listdir(OUT) if f.endswith('.mp3') and f[:-4] not in keep]
print('generated',done,'total',len(os.listdir(OUT)))
