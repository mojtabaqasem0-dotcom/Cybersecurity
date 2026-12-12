"""يولّد ملف MP3 لكل جملة شرح وكل مصطلح إنكليزي في tools/tts.json.
- الصوت الأساسي: أصوات Microsoft Edge العصبية المجانية (حزمة edge-tts):
  صوت واحد للعربي والإنكليزي: حمدان (ar-AE-HamdanNeural)، بأسلوب 7b الذي اختاره المستخدم:
  تسجيل جملة جملة وجزءاً جزءاً (عند الفاصلة)، بنبرة للسؤال والتحذير والتعجب، ووقفات قصيرة.
- احتياط عند الفشل: Piper بصوتي رجل (ar_JO-kareem و en_US-ryan).
- صوت رجل واحد فقط في كل التطبيق."""
import json, os, re, subprocess, asyncio, io, wave
import numpy as np
GEN='8'  # غيّره لإعادة توليد كل الملفات
REDO=[]  # (وسم، نمط): يعيد تسجيل الجمل المطابقة مرة واحدة
AR_V='ar-AE-HamdanNeural'; EN_V=os.environ.get('TTS_EN','en-GB-RyanNeural'); AR_RATE='+0%'; EN_RATE='+0%'
LIVELY=os.environ.get('TTS_LIVELY','1')=='1'  # تنويع النبرة جملةً جملة
SR=24000
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT=os.path.join(ROOT,'docs','tts');os.makedirs(OUT,exist_ok=True)
M=os.path.join(ROOT,'.models')
LAT=re.compile(r'[A-Za-z][A-Za-z0-9+#./\-]*(?:\s+[A-Za-z0-9][A-Za-z0-9+#./\-]*)*')
LET={c:n for c,n in zip('abcdefghijklmnopqrstuvwxyz',['ay','bee','see','dee','ee','eff','jee','aych','eye','jay','kay','el','em','en','oh','pee','cue','are','ess','tee','you','vee','double you','ex','why','zee'])}
WORDS={k.lower():v for k,v in {
 'COOKIE':'cookie','CompTIA':'comp tee eye ay','CySA':'sigh sa','C++':'see plus plus','Cat6a':'cat six a','Cat6':'cat six','Cat5e':'cat five e','PATH':'path','MAC':'mac','AAAA':'quad ay','APIPA':'ay pippa','C#':'see sharp','USER':'user','MEM':'mem','STREAM':'stream','SOCK':'sock','OR':'or','AND':'and','NOT':'not','GET':'get','POST':'post','PUT':'put','DELETE':'delete','INET':'eye net','INET6':'eye net six','DGRAM':'dee gram',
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
# اختصارات تُلفظ ككلمة لا كحروف (المستخدم: PIN تُقال «بِن» لا P-I-N)
WORDS.update({k.lower():v for k,v in {'PIN':'pin','SIM':'sim','LAN':'lan','WAN':'wan','VLAN':'vee lan','WLAN':'double-u lan','CAPTCHA':'captcha','SCADA':'scada','NIST':'nist','OWASP':'oh wasp','GUI':'gooey','JSON':'jay son','ASCII':'askee','MITRE':'miter','ISO':'eye so','CORS':'cors','CSRF':'sea surf','WAF':'waff','NAC':'nack','PAM':'pam','SAML':'sam el','IMAP':'eye map','POP3':'pop three','TOTP':'tee oh tee pee','HOTP':'aitch oh tee pee','DoS':'doss','DDoS':'dee doss','SOAR':'soar','SAST':'sast','DAST':'dast','ARP':'arp','ROM':'rom','SOC':'sock','NOC':'knock','CISO':'see so','CERT':'cert','OAuth':'oh auth','SQL':'sequel','NoSQL':'no sequel','MySQL':'my sequel','YAML':'yamel','RAM':'ram','NAT':'nat','RAID':'raid','SIEM':'seem','BIOS':'bye oss','WEP':'wep','WPA':'double-u pee ay','ATM':'ay tee em','SPAM':'spam','LOLBAS':'lol bass','LOLBins':'lol bins','GPO':'gee pee oh','SMB':'ess em bee','SAM':'sam','LSASS':'el sass','NTLM':'en tee el em','DACL':'dackle','MAC':'mack','ACL':'ay see el','IAM':'eye ay em','DMZ':'dee em zed','UEFI':'you ee eff eye','NVMe':'en vee em ee','ECC':'ee see see','TPM':'tee pee em','UAC':'you ay see','DLL':'dee el el','EXE':'ee ex ee','ISP':'eye ess pee','URL':'you are el','HTML':'aitch tee em el','PHP':'pee aitch pee','API':'ay pee eye','CVE':'see vee ee','CVSS':'see vee ess ess','PII':'pee eye eye','PCI':'pee see eye','KPI':'kay pee eye'}.items()})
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
def feel(sent,ci,n):
    """أسلوب 7b: نبرة لكل جزء من الجملة. النبرة لا تتجاوز +2Hz."""
    s=sent.strip();last=ci==n-1
    if not LIVELY:return dict(rate=AR_RATE,pitch='+0Hz',volume='+0%')
    if ci==0 and re.match(r'^(انتبه|احذر|تحذير|مهم)',s):return dict(rate='-8%',pitch='+2Hz',volume='+15%')
    if last and s.endswith(('؟','?')):return dict(rate='-4%',pitch='+2Hz',volume='+10%')
    if last and s.endswith('!'):return dict(rate='-6%',pitch='+2Hz',volume='+14%')
    if ci==0:return dict(rate='+2%',pitch='+1Hz',volume='+6%')
    return dict(rate='+9%',pitch='+0Hz',volume='+3%')
def prosody(sent,idx):return feel(sent,0,1)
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
    """قائمة جمل؛ كل جملة قائمة أجزاء (عند الفاصلة أو بعد علامة التعجب)؛ كل جزء قائمة مقاطع (لغة، نص، نبرة)."""
    out=[]
    for sent in [x for x in re.split(r'(?<=[.!؟?])\s+',text) if x.strip()]:
        cl=[c for c in re.split(r'(?<=[،!؛])\s*',sent) if re.search(r'\w',c)]
        out.append([[(lang,t,feel(sent,ci,len(cl))) for lang,t in split1(c)] for ci,c in enumerate(cl)])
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
PAUSE_C=np.zeros(int(.2*SR),dtype=np.float32);PAUSE_S=np.zeros(int(.35*SR),dtype=np.float32)
async def render(sents,eng):
    chunks=[]
    for si,cls in enumerate(sents):
        if si:chunks.append(PAUSE_S)
        for ci,segs in enumerate(cls):
            if ci:chunks.append(PAUSE_C)
            first=True
            for lang,t,pr in segs:
                a=await eng(lang,t,pr)
                if len(a):chunks+=([] if first else [GAP])+[a];first=False
    return chunks
def pcm_raw(mp3bytes):
    r=subprocess.run(['ffmpeg','-loglevel','error','-i','pipe:0','-f','s16le','-ac','1','-ar',str(SR),'pipe:1'],input=mp3bytes,capture_output=True,check=True)
    return np.frombuffer(r.stdout,dtype=np.int16).astype(np.float32)
def trim(a):
    nz=np.where(np.abs(a)>300)[0]
    return a[max(0,nz[0]-int(.02*SR)):nz[-1]+int(.06*SR)] if len(nz) else a[:0]
async def edge_wb(text,voice,rate,pitch,volume):
    """صوت الجملة كاملة مع توقيت كل كلمة (WordBoundary)."""
    for t in range(5):
        try:
            b=b'';wb=[]
            async for ch in edge_tts.Communicate(text,voice,rate=rate,pitch=pitch,volume=volume,boundary='WordBoundary').stream():
                if ch['type']=='audio':b+=ch['data']
                elif ch['type']=='WordBoundary':wb.append((int(ch['offset']*SR/1e7),int(ch['duration']*SR/1e7),ch['text']))
            if b:return pcm_raw(b),wb
        except Exception as e:err=e
        await asyncio.sleep(1.5*(t+1))
    raise RuntimeError('edge failed')
def feel_s(sent,idx):
    """نبرة الجملة كاملة (أسلوب 7b): تحذير، سؤال، تعجب؛ النبرة لا تتجاوز +2Hz."""
    s=sent.strip()
    if not LIVELY:return dict(rate=AR_RATE,pitch='+0Hz',volume='+0%')
    if re.match(r'^(انتبه|احذر|تحذير|مهم)',s):return dict(rate='-5%',pitch='+2Hz',volume='+14%')
    if s.endswith(('؟','?')):return dict(rate='-2%',pitch='+2Hz',volume='+9%')
    if s.endswith('!'):return dict(rate='-3%',pitch='+1Hz',volume='+12%')
    return dict(rate=['+3%','+0%','+6%','+2%'][idx%4],pitch=['+1Hz','+0Hz','+0Hz','+1Hz'][idx%4],volume=['+5%','+3%','+6%','+2%'][idx%4])
LATW=re.compile(r'[A-Za-z]')
def fade(a,n=int(.006*SR)):
    a=a.copy()
    if len(a)>2*n:a[:n]*=np.linspace(0,1,n);a[-n:]*=np.linspace(1,0,n)
    return a
async def sentence(sent,idx,eng_ar,eng_en):
    """الجملة العربية تُسجَّل كاملة (فيبقى المعنى والتشكيل صحيحين)، ثم يُستبدل كل مصطلح إنجليزي بصوت إنجليزي أصلي في مكانه."""
    pr=feel_s(sent,idx);segs=split1(sent)
    if not segs:return None
    ens=[t for lang,t in segs if lang=='en']
    # مصطلحات إنجليزية متتالية بلا عربي بينها (تفصلها علامات فقط) = مجموعة واحدة
    clus=[]
    for i,(lang,t) in enumerate(segs):
        if lang!='en':continue
        if i>0 and segs[i-1][0]=='en':clus[-1].append(t)
        else:clus.append([t])
    if not any(lang=='ar' for lang,_ in segs):
        parts=[await eng_en(t,pr) for t in ens];out=[]
        for a in parts:out+=([GAP] if out else [])+[a]
        return np.concatenate(out) if out else None
    if not ens:return trim(await eng_ar(arfix(sent),pr))
    raw,wb=await edge_wb(arfix(sent),AR_V,pr['rate'],pr['pitch'],pr['volume'])
    groups=[];prev=False
    for off,dur,w in wb:
        lat=bool(LATW.search(w));cont=prev and re.fullmatch(r'[\d.+#/\-]+',w) is not None
        if lat or cont:
            if prev:groups[-1][1]=off+dur
            else:groups.append([off,off+dur])
            prev=True
        else:prev=False
    if len(groups)!=len(clus):
        print('splice-fallback',len(groups),len(clus),sent[:50],flush=True)
        out=[]
        for lang,t in segs:
            a=await (eng_en(t,pr) if lang=='en' else eng_ar(t,pr))
            if len(a):out+=([GAP] if out else [])+[a]
        return np.concatenate(out) if out else None
    out=[];pos=0;sil=np.zeros(int(.05*SR),dtype=np.float32)
    for (st,en),cl in zip(groups,clus):
        ea=[]
        for t in cl:ea+=([GAP] if ea else [])+[await eng_en(t,pr)]
        out+=[fade(raw[pos:st]),sil,np.concatenate(ea),sil];pos=min(len(raw),en)
    out.append(fade(raw[pos:]))
    return trim(np.concatenate(out))
async def render_item(text,eng_ar,eng_en):
    chunks=[]
    for si,sent in enumerate([x for x in re.split(r'(?<=[.!؟?])\s+',text) if x.strip()]):
        a=await sentence(sent,si,eng_ar,eng_en)
        if a is not None and len(a):chunks+=([PAUSE_S] if chunks else [])+[a]
    return chunks
async def one(k,text,sem):
    dst=os.path.join(OUT,k+'.mp3')
    if os.path.exists(dst):return
    if not split1(text):return
    async with sem:
        try:
            chunks=await render_item(text,lambda t,pr:edge(t,AR_V,pr['rate'],pr['pitch'],pr['volume']),lambda t,pr:edge(t,EN_V,EN_RATE,'+0Hz',pr['volume']));stats['edge']+=1
        except Exception as e:
            print('fallback',k,e,flush=True)
            async def pa(t,pr):return piper('ar',t)
            async def pe(t,pr):return piper('en',t)
            async def par(t,pr):return piper('ar',t)
            chunks=[]
            for lang,t in split1(text):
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
    # نُبقي تسجيلات النسخة السابقة دورة واحدة، حتى لا تفقد صفحة قديمة مخزنة صوتها فتلجأ لصوت الهاتف
    pf=os.path.join(OUT,'PREV.json');prev=set(json.load(open(pf))) if os.path.exists(pf) else set()
    keep=set(items)|prev;[os.remove(os.path.join(OUT,f)) for f in os.listdir(OUT) if f.endswith('.mp3') and f[:-4] not in keep]
    json.dump(sorted(items),open(pf,'w'))
    print('done',stats,'total',len([f for f in os.listdir(OUT) if f.endswith('.mp3')]))
if __name__=="__main__":asyncio.run(main())
