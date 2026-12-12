"""Build a minimal signed APK (WebView app) without the Android SDK.
Usage: python mkapk.py classes.dex web_dir icon.png keystore_dir out.apk
Writes binary AndroidManifest.xml + resources.arsc by hand, zips, and signs with APK Signature Scheme v2."""
import struct, sys, os, zipfile, hashlib, io, datetime

PKG = 'com.qursan.dir3'
LABEL = 'درع'
VERSION_CODE, VERSION_NAME = 17, "4.4.1"
MIN_SDK, TARGET_SDK = 24, 34
ICON_ID = 0x7f010000
ANDROID_NS = 'http://schemas.android.com/apk/res/android'

# ---------- string pools ----------
def pad4(b):
    return b + b'\0' * ((4 - len(b) % 4) % 4)

def string_pool(strings, utf8=False):
    data = b''; offs = []
    for s in strings:
        offs.append(len(data))
        if utf8:
            e = s.encode('utf-8')
            def ln(n):
                return bytes([n]) if n < 0x80 else bytes([0x80 | (n >> 8), n & 0xff])
            data += ln(len(s)) + ln(len(e)) + e + b'\0'
        else:
            e = s.encode('utf-16-le')
            data += struct.pack('<H', len(e) // 2) + e + b'\0\0'
    data = pad4(data)
    hdr = 28; start = hdr + 4 * len(strings)
    body = b''.join(struct.pack('<I', o) for o in offs) + data
    size = hdr + len(body)
    return struct.pack('<HHIIIIII', 0x0001, hdr, size, len(strings), 0, 0x100 if utf8 else 0, start, 0) + body

# ---------- binary manifest ----------
T_REF, T_STR, T_DEC, T_HEX, T_BOOL = 0x01, 0x03, 0x10, 0x11, 0x12
ATTR_IDS = {'label': 0x01010001, 'icon': 0x01010002, 'name': 0x01010003, 'exported': 0x01010010,
            'configChanges': 0x0101001f, 'minSdkVersion': 0x0101020c, 'versionCode': 0x0101021b,
            'versionName': 0x0101021c, 'targetSdkVersion': 0x01010270, 'theme': 0x01010000,
            'allowBackup': 0x01010280, 'hardwareAccelerated': 0x010102d3, 'roundIcon': 0x0101052c}

def manifest():
    tree = ('manifest', [(None, 'package', T_STR, PKG), ('a', 'versionCode', T_DEC, VERSION_CODE), ('a', 'versionName', T_STR, VERSION_NAME)], [
        ('uses-sdk', [('a', 'minSdkVersion', T_DEC, MIN_SDK), ('a', 'targetSdkVersion', T_DEC, TARGET_SDK)], []),
        ('uses-permission', [('a', 'name', T_STR, 'android.permission.INTERNET')], []),
        ('queries', [], [('intent', [], [('action', [('a', 'name', T_STR, 'android.intent.action.TTS_SERVICE')], [])])]),
        ('application', [('a', 'label', T_STR, LABEL), ('a', 'icon', T_REF, ICON_ID), ('a', 'roundIcon', T_REF, ICON_ID),
                         ('a', 'allowBackup', T_BOOL, True), ('a', 'hardwareAccelerated', T_BOOL, True)], [
            ('activity', [('a', 'name', T_STR, PKG + '.MainActivity'), ('a', 'exported', T_BOOL, True),
                          ('a', 'label', T_STR, LABEL), ('a', 'theme', T_REF, 0x01030006),
                          ('a', 'configChanges', T_HEX, 0x04a0)], [
                ('intent-filter', [], [
                    ('action', [('a', 'name', T_STR, 'android.intent.action.MAIN')], []),
                    ('category', [('a', 'name', T_STR, 'android.intent.category.LAUNCHER')], [])])])])])
    # collect strings: resource attr names first (ordered), then the rest
    attr_names = [n for n in ATTR_IDS]
    used = []
    def walk(n):
        for a in n[1]:
            if a[0] and a[1] not in used: used.append(a[1])
        for c in n[2]: walk(c)
    walk(tree)
    used.sort(key=lambda n: ATTR_IDS[n])
    strings = list(used)
    def si(s):
        if s not in strings: strings.append(s)
        return strings.index(s)
    for s in ['android', ANDROID_NS]: si(s)
    out = []
    ns_uri = si(ANDROID_NS); ns_pre = si('android')
    def elem(n, line=[1]):
        name, attrs, kids = n
        line[0] += 1
        attrs = sorted(attrs, key=lambda a: ATTR_IDS.get(a[1], 0x7fffffff) if a[0] else -1)
        ab = b''
        for ns, an, t, v in attrs:
            nsi = ns_uri if ns else 0xffffffff
            ani = strings.index(an) if ns else si(an)
            if t == T_STR:
                raw = si(v); data = raw
            elif t == T_BOOL:
                raw = 0xffffffff; data = 0xffffffff if v else 0
            else:
                raw = 0xffffffff; data = v
            ab += struct.pack('<IIIHBBI', nsi, ani, raw, 8, 0, t, data)
        hdr = struct.pack('<HHIII', 0x0102, 16, 36 + len(ab), line[0], 0xffffffff)
        out.append(hdr + struct.pack('<IIHHHHHH', 0xffffffff, si(name), 20, 20, len(attrs), 0, 0, 0) + ab)
        for k in kids: elem(k)
        out.append(struct.pack('<HHIIIII', 0x0103, 16, 24, line[0], 0xffffffff, 0xffffffff, si(name)))
    # build body first to finalize strings
    elem(tree)
    ns_start = struct.pack('<HHIIIII', 0x0100, 16, 24, 1, 0xffffffff, ns_pre, ns_uri)
    ns_end = struct.pack('<HHIIIII', 0x0101, 16, 24, 1, 0xffffffff, ns_pre, ns_uri)
    sp = string_pool(strings)
    rmap = struct.pack('<HHI', 0x0180, 8, 8 + 4 * len(used)) + b''.join(struct.pack('<I', ATTR_IDS[n]) for n in used)
    body = sp + rmap + ns_start + b''.join(out) + ns_end
    return struct.pack('<HHI', 0x0003, 8, 8 + len(body)) + body

# ---------- resources.arsc ----------
def resources():
    gpool = string_pool(['res/drawable/icon.png'], utf8=True)
    tpool = string_pool(['drawable'], utf8=True)
    kpool = string_pool(['icon'], utf8=True)
    spec = struct.pack('<HHIBBHI', 0x0202, 16, 16 + 4, 1, 0, 0, 1) + struct.pack('<I', 0)
    config = struct.pack('<I', 64) + b'\0' * 60
    hdr_size = 20 + len(config)
    entries = struct.pack('<HHI', 8, 0, 0) + struct.pack('<HBBI', 8, 0, 0x03, 0)
    offsets = struct.pack('<I', 0)
    start = hdr_size + len(offsets)
    ttype = struct.pack('<HHIBBHII', 0x0201, hdr_size, start + len(entries), 1, 0, 0, 1, start) + config + offsets + entries
    name = PKG.encode('utf-16-le').ljust(256, b'\0')
    phdr = 288
    type_off = phdr; key_off = phdr + len(tpool)
    pbody = tpool + kpool + spec + ttype
    package = struct.pack('<HHII', 0x0200, phdr, phdr + len(pbody), 0x7f) + name + struct.pack('<IIIII', type_off, 1, key_off, 1, 0) + pbody
    body = gpool + package
    return struct.pack('<HHII', 0x0002, 12, 12 + len(body), 1) + body

# ---------- zip ----------
def build_zip(dex, webdir, icon):
    buf = io.BytesIO()
    z = zipfile.ZipFile(buf, 'w')
    def add(name, data, store=False):
        zi = zipfile.ZipInfo(name, (2024, 1, 1, 0, 0, 0))
        zi.compress_type = zipfile.ZIP_STORED if store else zipfile.ZIP_DEFLATED
        if store:  # 4-byte align data with extra field padding
            hdr_len = 30 + len(name.encode())
            off = buf.tell() + hdr_len
            zi.extra = b'\0' * ((4 - off % 4) % 4)
        z.writestr(zi, data)
    add('AndroidManifest.xml', manifest())
    add('resources.arsc', resources(), store=True)
    add('classes.dex', open(dex, 'rb').read())
    add('res/drawable/icon.png', open(icon, 'rb').read(), store=True)
    for root, _, files in os.walk(webdir):
        for f in sorted(files):
            p = os.path.join(root, f)
            rel = os.path.relpath(p, webdir).replace(os.sep, '/')
            add('assets/' + rel, open(p, 'rb').read(), store=f.endswith('.png'))
    z.close()
    return buf.getvalue()

# ---------- v2 signing ----------
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography import x509
from cryptography.x509.oid import NameOID

def load_key(kdir):
    kp, cp = os.path.join(kdir, 'key.pem'), os.path.join(kdir, 'cert.der')
    if not os.path.exists(kp):
        os.makedirs(kdir, exist_ok=True)
        key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        nm = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, 'Dir3 Cyber Academy')])
        now = datetime.datetime(2026, 1, 1)
        cert = (x509.CertificateBuilder().subject_name(nm).issuer_name(nm).public_key(key.public_key())
                .serial_number(x509.random_serial_number()).not_valid_before(now)
                .not_valid_after(now + datetime.timedelta(days=365 * 30)).sign(key, hashes.SHA256()))
        open(kp, 'wb').write(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
        open(cp, 'wb').write(cert.public_bytes(serialization.Encoding.DER))
    key = serialization.load_pem_private_key(open(kp, 'rb').read(), None)
    return key, open(cp, 'rb').read()

lp = lambda b: struct.pack('<I', len(b)) + b

def sign_v2(apk, kdir):
    eocd = apk.rfind(b'PK\x05\x06')
    cd_off, = struct.unpack('<I', apk[eocd + 16:eocd + 20])
    entries, cd, eo = apk[:cd_off], apk[cd_off:eocd], bytearray(apk[eocd:])
    def chunks(b):
        return [b[i:i + 1048576] for i in range(0, len(b), 1048576)]
    allc = chunks(entries) + chunks(cd) + chunks(bytes(eo))
    top = hashlib.sha256(b'\x5a' + struct.pack('<I', len(allc)) + b''.join(
        hashlib.sha256(b'\xa5' + struct.pack('<I', len(c)) + c).digest() for c in allc)).digest()
    key, cert = load_key(kdir)
    alg = 0x0103
    signed = lp(lp(struct.pack('<I', alg) + lp(top))) + lp(lp(cert)) + lp(b'')
    sig = key.sign(signed, padding.PKCS1v15(), hashes.SHA256())
    pub = key.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    signer = lp(signed) + lp(lp(struct.pack('<I', alg) + lp(sig))) + lp(pub)
    value = lp(lp(signer))
    pair = struct.pack('<Q', 4 + len(value)) + struct.pack('<I', 0x7109871a) + value
    size = len(pair) + 8 + 16
    block = struct.pack('<Q', size) + pair + struct.pack('<Q', size) + b'APK Sig Block 42'
    struct.pack_into('<I', eo, 16, cd_off + len(block))
    return entries + block + cd + bytes(eo)

if __name__ == '__main__':
    dex, web, icon, kdir, out = sys.argv[1:6]
    open(out, 'wb').write(sign_v2(build_zip(dex, web, icon), kdir))
    print('wrote', out, os.path.getsize(out))
