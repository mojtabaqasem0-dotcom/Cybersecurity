"""يولّد ملف MP3 لكل جملة شرح وكل مصطلح إنكليزي في tools/tts.json.
- الصوت الأساسي: أصوات Microsoft Edge العصبية المجانية (حزمة edge-tts):
  العربية بصوت رجل (ar-SA-HamedNeural)، والمصطلحات الإنكليزية بصوت رجل إنكليزي (en-US-AndrewNeural).
- احتياط عند الفشل: Piper بصوتي رجل (ar_JO-kareem و en_US-ryan).
- صوت رجل واحد فقط في كل التطبيق."""
import json, os, re, subprocess, asyncio, io, wave
import numpy as np
GEN='6'  # غيّره لإعادة توليد كل الملفات
REDO=[('plus1',r'[A-Za-z0-9]\+(?![A-Za-z0-9])'),('comptia1',r'CompTIA|CySA')]  # (وسم، نمط): يعيد تسجيل الجمل المطابقة مرة واحدة
AR_V='ar-SA-HamedNeural'; EN_V='en-US-AndrewNeural'; AR_RATE='+4%'; EN_RATE='+0%'
LIVELY=os.environ.get('TTS_LIVELY','1')=='1'  # تنويع النبرة جملةً جملة
SR=24000
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'docs','tts');os.makedirs(OUT,exist_ok=True)
M=os.path.join(ROOT,'.models')
LAT=re.compile(r'[A-Za-z][A-Za-z0-9+#./\-]*(?:\s+[A-Za-z0-9][A-Za-z0-9+#./\-]*)*')
LET={c:n for c,n in zip('abcdefghijklmnopqrstuvwxyz',['ay','bee','see','dee','ee','eff','jee','aych','eye','jay','kay','el','em','en','oh','pee','cue','are','ess','tee','you','vee','double you','ex','why','zee'])}
WORDS={k.lower():v for k,v in {
 'COOKIE':'cookie','CompTIA':'comp tia','CySA':'sigh sa','C++':'see plus plus','Cat6a':'cat six a','Cat6':'cat six','Cat5e':'cat five e','PATH':'path','MAC':'mac','AAAA':'quad ay','APIPA':'ay pippa','C#':'see sharp','USER':'user','MEM':'mem','STREAM':'stream','SOCK':'sock','OR':'or','AND':'and','NOT':'not','GET':'get','POST':'post','PUT':'put','DELETE':'delete','INET':'eye net','INET6':'eye net six','DGRAM':'dee gram',
 'mkdir':'make dir','rmdir':'remove dir','whatis':'what is','uniq':'unique','systemd':'system dee','crontab':'cron tab','netstat':'net stat','updatedb':'update dee bee','iname':'eye name','mtime':'em time',
 'SIGTERM':'sig term','SIGKILL':'sig kill','SIGHUP':'sig hup','SIGINT':'sig int','SIGSTOP':'sig stop','SIGTSTP':'sig tee stop','nohup':'no hup','autoremove':'auto remove','resolv':'resolve',
 'PermitRootLogin':'permit root login','PasswordAuthentication':'password authentication','AllowUsers':'allow users','fi':'eff eye','lastb':'last bee','rsyslog':'are sys log','syslog':'sys log',
 'logrotate':'log rotate','HISTFILE':'hist file','Colab':'co lab','hashlib':'hash lib','os':'oh ess','sys':'sis','re':'are ee','chr':'char','ord':'ord','Masscan':'mass scan','iframe':'eye frame','href':'aitch ref',
 'txt':'text','jpg':'jay peg','etc':'ee tee see','GNU':'guh new','Pi':'pie','DDoS':'dee doss','db8':'dee bee eight','apache2':'apache two','python3':'python three','www':'double you double you double you',
 'sudoers':'sue doers','visudo':'vee sue doo','zsh':'zee shell','pacman':'pac man','dnf':'dee en eff','Jupyter':'jupiter','gobuster':'go buster','Burp':'burp','proto':'proto','neigh':'neighbor',
 'RAM':'ram','ROM':'rom','LAN':'lan','WAN':'wan','VLAN':'vee lan','VLANs':'vee lans','NAT':'nat','SIEM':'seem','SOC':'sock',
 'OWASP':'oh wasp','GUI':'gooey','JSON':'jay son','BIOS':'Bios','SaaS':'sass','PaaS':'pass','IaaS':'eye as','DOM':'dom',
 'CIDR':'cider','RAID':'raid','ASCII':'ask ee','MySQL':'my ess cue el','sudo':'sue doo','visudo':'vee sue doo','nmap':'en map',
 'chmod':'change mod','systemctl':'system control','journalctl':'journal control','ifconfig':'eye eff config','nslookup':'en ess lookup',
 'wget':'double you get','gzip':'gee zip','gunzip':'gun zip','umask':'you mask','passwd':'password','tmp':'temp','usr':'user',
 'sbin':'ess bin','nologin':'no login','bashrc':'bash are see','htop':'aych top','sshd':'ess ess aych dee','dpkg':'dee package',
 'apt':'apt','pip':'pip','vim':'vim','nano':'nano','grep':'grep','dev':'dev','proc':'proc','cpuinfo':'see pee you info',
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
    if t in ('C++','C#'):return WORDS[t.lower()]
    if '/' in t:return ' slash '.join(say_tok(p) for p in t.split('/') if p)
    if '+' in t and len(t)>1:
        r=' plus '.join(say_tok(p) for p in t.split('+') if p)
        return (r+' plus' if t.endswith('+') else r) if r else 'plus'
    if re.fullmatch(r'[\d.]+',t):return t.replace('.',' dot ')
    if len(t)==1:return LET.get(k,t)
    m=re.fullmatch(r'([A-Za-z]+?)(\d+)',t)
    if m:return say_tok(m.group(1))+' '+m.group(2)
    if '-' in t:return ' '.join(say_tok(p) for p in t.split('-') if p)
    if re.search(r'[a-z][A-Z]',t):return ' '.join(say_tok(p) for p in re.sub(r'([a-z])([A-Z])',r'\1 \2',t).split())
    if t.isupper():return t                                            # الصوت العصبي يلفظ الاختصارات صحيحاً
    if len(t)<=4 and not re.search('[aeiouy]',k):return letters(t)     # ls, cd, pwd, rm
    return t
def say_en(s):return re.sub(r'\s+',' ',' '.join(say_tok(w) for w in s.split())).strip()

import edge_tts
def pcm(mp3bytes):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-f','s16le','-ac','1','-ar',str(SR),'pipe:1'],input=mp3bytes,capture_output=True,check=True)
    a=np.frombuffer(r.stdout,dtype=np.int16).astype(np.float32)
    nz=np.where(np.abs(a)>300)[0]
    return a[max(0,nz[0]-int(.02*SR)):nz[-1]+int(.06*SR)] if len(nz) else a[:0]
def prosody(sent,idx):
    """نبرة الجملة: السؤال أعلى، والتعجب والتنبيه أقوى، والجمل العادية تتناوب قليلاً حتى لا يبدو الكلام آلياً."""
    if not LIVELY:return dict(rate=AR_RATE,pitch='+0Hz',volume='+0%')
    s=sent.strip()
    if s.endswith(('؟','?')):return dict(rate='+1%',pitch='+2Hz',volume='+6%')
    if s.endswith('!') or re.match(r'^(انتبه|مهم|تخيّل|تخيل|انظر|لاحظ|احذر|هل|إذن|لكن|والأخطر|والأهم)',s):return dict(rate='-2%',pitch='+1Hz',volume='+10%')
    return dict(rate=['+6%','+1%','+10%','+4%'][idx%4],pitch='+0Hz',volume=['+0%','+4%','+0%','+2%'][idx%4])
async def edge(text,voice,rate,pitch='+0Hz',volume='+0%'):
    for t in range(5):
        try:
            b=b''
            async for ch in edge_tts.Communicate(text,voice,rate=rate,pitch=pitch,volume=volume).stream():
                if ch['type']=='audio':b+=ch['data']
            if b:return pcm(b)
        except Exception as e:
            err=e
        await asyncio.sleep(1.5*(t+1))
    raise RuntimeError('edge failed: %r'%(text[:40],))
PIPER={}
def piper(lang,text):
    try:
        from piper import PiperVoice, SynthesisConfig
    except ImportError:
        from piper_tts import PiperVoice, SynthesisConfig
    if lang not in PIPER:PIPER[lang]=PiperVoice.load(os.path.join(M,lang+'.onnx'))
    v=PIPER[lang];buf=io.BytesIO()
    with wave.open(buf,'wb') as w:v.synthesize_wav(text,w,syn_config=SynthesisConfig(length_scale=.7 if lang=='ar' else .9))
    buf.seek(0)
    with wave.open(buf,'rb') as r:sr=r.getframerate();a=np.frombuffer(r.readframes(r.getnframes()),dtype=np.int16).astype(np.float32)
    return np.interp(np.linspace(0,len(a)-1,int(len(a)*SR/sr)),np.arange(len(a)),a) if len(a) else a
def split(text):
    out=[]
    for si,sent in enumerate([x for x in re.split(r'(?<=[.!؟?])\s+',text) if x.strip()]):
        for lang,t in split1(sent):out.append((lang,t,prosody(sent,si)))
    return out
AR_FIX={'كرت':'كَرْت','بيت':'بَيْت','بيتك':'بَيْتِك','بيتي':'بَيْتِي','بيتها':'بَيْتِها','بيتنا':'بَيْتِنا','بيتكم':'بَيْتِكُم','البيت':'البَيْت'}
AR_RX=re.compile(r'(?<![\u0621-\u064A])([وبفلك]?)('+'|'.join(sorted(AR_FIX,key=len,reverse=True))+r')(?![\u0621-\u064A])')
def arfix(t):return AR_RX.sub(lambda m:m.group(1)+AR_FIX[m.group(2)],t)
def split1(text):
    parts=[];pos=0
    for m in LAT.finditer(text):
        if m.start()>pos:parts.append(('ar',text[pos:m.start()]))
        parts.append(('en',m.group(0)));pos=m.end()
    if pos<len(text):parts.append(('ar',text[pos:]))
    out=[]
    for lang,t in parts:
        t=t.strip(' ،,:()')
        if re.search(r'\w',t):out.append((lang,say_en(t) if lang=='en' else arfix(t)))
    return out
GAP=np.zeros(int(.08*SR),dtype=np.float32)
def save(dst,chunks):
    a=np.clip(np.concatenate(chunks),-32768,32767).astype(np.int16)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(SR),'-ac','1','-i','pipe:0','-b:a','48k',dst],input=a.tobytes(),check=True)
stats={'edge':0,'piper':0}
async def one(k,text,sem):
    dst=os.path.join(OUT,k+'.mp3')
    if os.path.exists(dst):return
    segs=split(text)
    if not segs:return
    async with sem:
        chunks=[]
        try:
            for lang,t,pr in segs:
                a=await (edge(t,EN_V,EN_RATE) if lang=='en' else edge(t,AR_V,pr['rate'],pr['pitch'],pr['volume']))
                if len(a):chunks+=([GAP] if chunks else [])+[a]
            stats['edge']+=1
        except Exception as e:
            print('fallback',k,e,flush=True);chunks=[]
            for lang,t,pr in segs:
                a=piper(lang,t)
                if len(a):chunks+=([GAP] if chunks else [])+[a]
            stats['piper']+=1
        if chunks:save(dst,chunks)
        n=stats['edge']+stats['piper']
        if n%200==0:print(n,stats,flush=True)
async def main():
    items=json.load(open(os.path.join(ROOT,'tools','tts.json'),encoding='utf-8'))
    vf=os.path.join(OUT,'GEN')
    if not os.path.exists(vf) or open(vf).read().strip()!=GEN:
        for f in os.listdir(OUT):
            if f.endswith('.mp3'):os.remove(os.path.join(OUT,f))
    # إعادة تسجيل جمل محددة بعد إصلاح نطق (دون إعادة كل الملفات)
    rf=os.path.join(OUT,'REDO');done=set(open(rf).read().split()) if os.path.exists(rf) else set()
    for tag,rx in REDO:
        if tag in done:continue
        n=0
        for k,t in items.items():
            if re.search(rx,t) and os.path.exists(os.path.join(OUT,k+'.mp3')):os.remove(os.path.join(OUT,k+'.mp3'));n+=1
        print('redo',tag,n);done.add(tag)
    open(rf,'w').write(' '.join(sorted(done)))
    sem=asyncio.Semaphore(int(os.environ.get('TTS_PAR','8')))
    await asyncio.gather(*(one(k,t,sem) for k,t in items.items()))
    open(vf,'w').write(GEN)
    keep=set(items);[os.remove(os.path.join(OUT,f)) for f in os.listdir(OUT) if f.endswith('.mp3') and f[:-4] not in keep]
    print('done',stats,'total',len([f for f in os.listdir(OUT) if f.endswith('.mp3')]))
if __name__=="__main__":asyncio.run(main())
