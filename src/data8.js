// ================= المختبرات التفاعلية والألعاب =================
// كل خطوة: goal (المهمة)، ok (أنماط الأوامر المقبولة)، out (المخرجات)، hint (الأمر المقترح)، why (ماذا تعلمت)
const LABS=[
{id:'lab-linux',lesson:'linux',title:'أول يوم على خادم لينكس',host:'student@server',
story:'دخلت لأول مرة إلى خادم الشركة. مديرك ترك لك ملاحظة وسكربتاً يجب تشغيله. تجوّل في النظام ونفّذ المهام.',
steps:[
{goal:'اعرف في أي مجلد تقف الآن.',ok:['^pwd$'],out:'/home/student',hint:'pwd',why:'pwd يطبع المسار الحالي.'},
{goal:'اعرض كل الملفات بما فيها المخفية مع التفاصيل.',ok:['^ls -(la|al)$','^ls -l -a$','^ls -a -l$'],out:'drwxr-xr-x  4 student student 4096 .\ndrwxr-xr-x  5 root    root    4096 ..\n-rw-------  1 student student  220 .bash_history\ndrwxr-xr-x  2 student student 4096 notes\n-rw-r--r--  1 student student  118 run.sh',hint:'ls -la',why:'-l للتفاصيل و -a للمخفي. لاحظ أن run.sh ليس فيه صلاحية x.'},
{goal:'ادخل إلى المجلد notes.',ok:['^cd notes/?$'],out:'',hint:'cd notes',why:'cd لتغيير المجلد.',cwd:'~/notes'},
{goal:'اعرض محتويات المجلد.',ok:['^ls( -[la]+)?$'],out:'todo.txt',hint:'ls'},
{goal:'اقرأ الملف todo.txt',ok:['^cat todo\\.txt$','^less todo\\.txt$','^more todo\\.txt$'],out:'1) ارجع للمجلد الرئيسي\n2) اجعل run.sh قابلاً للتنفيذ\n3) شغّله',hint:'cat todo.txt',why:'cat يعرض محتوى الملف.'},
{goal:'ارجع إلى المجلد الأب (المجلد الرئيسي).',ok:['^cd \\.\\./?$','^cd$','^cd ~/?$'],out:'',hint:'cd ..',cwd:'~'},
{goal:'أعطِ الملف run.sh صلاحية التنفيذ.',ok:['^chmod (\\+x|u\\+x|755|700|744|775) run\\.sh$'],out:'',hint:'chmod +x run.sh',why:'بدون x لا يمكن تشغيل السكربت.'},
{goal:'شغّل السكربت.',ok:['^\\./run\\.sh$','^bash run\\.sh$','^sh run\\.sh$'],out:'[+] تم إنشاء نسخة احتياطية بنجاح\n[+] أحسنت! أنهيت مهام اليوم الأول',hint:'./run.sh'}]},

{id:'lab-logs',lesson:'linux',title:'من يحاول اقتحام الخادم؟',host:'analyst@server',
story:'تنبيه: محاولات دخول كثيرة على SSH. ملف السجل auth.log أمامك. اكتشف المهاجم.',
steps:[
{goal:'اعرض آخر 5 أسطر من auth.log',ok:['^tail -n ?5 auth\\.log$','^tail -5 auth\\.log$'],out:'Dec 7 03:12:01 sshd: Failed password for root from 45.13.9.7\nDec 7 03:12:03 sshd: Failed password for root from 45.13.9.7\nDec 7 03:12:05 sshd: Failed password for admin from 45.13.9.7\nDec 7 03:13:40 sshd: Accepted password for student from 10.0.0.23\nDec 7 03:14:02 sshd: Failed password for root from 45.13.9.7',hint:'tail -n 5 auth.log',why:'tail يعرض نهاية الملف، وهي الأحدث في السجلات.'},
{goal:'ابحث عن كل محاولات الدخول الفاشلة.',ok:['^grep ["\']?failed password["\']? auth\\.log$','^grep -i ["\']?failed["\']? auth\\.log$','^grep ["\']?failed["\']? auth\\.log$'],out:'... 1,284 سطراً من نوع Failed password ...',hint:'grep "Failed password" auth.log'},
{goal:'عُدّ عدد المحاولات الفاشلة فقط.',ok:['^grep -c ["\']?failed( password)?["\']? auth\\.log$','^grep ["\']?failed( password)?["\']? auth\\.log \\| wc -l$'],out:'1284',hint:'grep -c "Failed password" auth.log',why:'-c يعدّ بدل أن يعرض.'},
{goal:'هل نجح المهاجم 45.13.9.7 في الدخول؟ ابحث عن Accepted مع عنوانه.',ok:['^grep ["\']?accepted["\']? auth\\.log \\| grep 45\\.13\\.9\\.7$','^grep 45\\.13\\.9\\.7 auth\\.log \\| grep -i accepted$','^grep 45\\.13\\.9\\.7 auth\\.log \\| grep accepted$'],out:'(لا توجد نتائج)\n\n[✓] المهاجم لم ينجح. الخطوة التالية: حظر العنوان وتفعيل الدخول بالمفاتيح بدل كلمات المرور.',hint:'grep Accepted auth.log | grep 45.13.9.7',why:'ربط أمرين بـ | يضيّق البحث.'}]},

{id:'lab-net',lesson:'networking',title:'افحص شبكتك',host:'you@laptop',
story:'الإنترنت لا يعمل عند زميلك. اكتشف إعدادات الشبكة وحدد المشكلة خطوة بخطوة.',
steps:[
{goal:'اعرض عناوين الجهاز.',ok:['^ip a(ddr)?( show)?$','^ifconfig$'],out:'2: wlan0: <UP> mtu 1500\n    inet 192.168.1.23/24 brd 192.168.1.255',hint:'ip a',why:'عنوانك 192.168.1.23 داخل الشبكة 192.168.1.0/24.'},
{goal:'اعرض البوابة الافتراضية (الراوتر).',ok:['^ip r(oute)?( show)?$','^route -n$','^netstat -rn$'],out:'default via 192.168.1.1 dev wlan0',hint:'ip route',why:'كل اتصال للإنترنت يمر عبر 192.168.1.1.'},
{goal:'أرسل 3 حزم ping إلى الراوتر.',ok:['^ping -c ?3 192\\.168\\.1\\.1$'],out:'3 packets transmitted, 3 received, 0% packet loss',hint:'ping -c 3 192.168.1.1',why:'الراوتر يرد، فالشبكة المحلية سليمة.'},
{goal:'جرّب الوصول للإنترنت: ping إلى 8.8.8.8 ثلاث مرات.',ok:['^ping -c ?3 8\\.8\\.8\\.8$'],out:'3 packets transmitted, 3 received, 0% packet loss',hint:'ping -c 3 8.8.8.8'},
{goal:'الإنترنت يعمل بالأرقام. جرّب ترجمة اسم: اسأل DNS عن example.com',ok:['^nslookup example\\.com$','^dig example\\.com$','^host example\\.com$'],out:';; connection timed out; no servers could be reached',hint:'nslookup example.com',why:'وجدنا المشكلة: خادم DNS لا يرد.'},
{goal:'اعرض ملف إعدادات DNS.',ok:['^cat /etc/resolv\\.conf$'],out:'nameserver 10.9.9.9   # عنوان خاطئ!\n\n[✓] الحل: تصحيح خادم DNS إلى عنوان الراوتر أو 1.1.1.1. أحسنت التشخيص طبقة بطبقة!',hint:'cat /etc/resolv.conf'}]},

{id:'lab-nmap',lesson:'pentest-basics',title:'مهمة: فحص شبكة المختبر',host:'kali@lab',
story:'لديك تصريح مكتوب لاختبار الشبكة 10.10.10.0/24. ابدأ من الصفر حتى تجد ثغرة.',
steps:[
{goal:'اكتشف الأجهزة الحية دون فحص المنافذ.',ok:['^(sudo )?nmap -sn 10\\.10\\.10\\.0/24$'],out:'Nmap scan report for 10.10.10.1\nNmap scan report for 10.10.10.5\nNmap done: 256 IP addresses (2 hosts up)',hint:'nmap -sn 10.10.10.0/24',why:'-sn = اكتشاف الأجهزة فقط (Ping Scan).'},
{goal:'افحص الهدف 10.10.10.5 مع كشف إصدارات الخدمات.',ok:['^(sudo )?nmap (-sV|-sC -sV|-sV -sC|-A)( -p-)? 10\\.10\\.10\\.5$'],out:'PORT   STATE SERVICE VERSION\n21/tcp open  ftp     vsftpd 2.3.4\n22/tcp open  ssh     OpenSSH 4.7p1\n80/tcp open  http    Apache httpd 2.2.8',hint:'nmap -sV 10.10.10.5',why:'الإصدارات القديمة كنز للمختبر.'},
{goal:'ابحث في قاعدة الاستغلالات عن vsftpd',ok:['^searchsploit vsftpd( 2\\.3\\.4)?$'],out:'vsftpd 2.3.4 - Backdoor Command Execution  | unix/remote/49757.py',hint:'searchsploit vsftpd',why:'هذا الإصدار فيه باب خلفي معروف.'},
{goal:'افتح Metasploit.',ok:['^msfconsole( -q)?$'],out:'msf6 >',hint:'msfconsole',prompt:'msf6 >'},
{goal:'ابحث عن وحدة vsftpd داخل Metasploit.',ok:['^search vsftpd$'],out:'0  exploit/unix/ftp/vsftpd_234_backdoor  excellent',hint:'search vsftpd',prompt:'msf6 >'},
{goal:'استخدم الوحدة رقم 0.',ok:['^use (0|exploit/unix/ftp/vsftpd_234_backdoor)$'],out:'',hint:'use 0',prompt:'msf6 exploit(vsftpd_234_backdoor) >'},
{goal:'حدد الهدف RHOSTS.',ok:['^set rhosts 10\\.10\\.10\\.5$'],out:'RHOSTS => 10.10.10.5',hint:'set RHOSTS 10.10.10.5',prompt:'msf6 exploit(vsftpd_234_backdoor) >'},
{goal:'نفّذ الاستغلال.',ok:['^(run|exploit)$'],out:'[*] Backdoor service has been spawned\n[+] Command shell session 1 opened\n\n[✓] حصلت على وصول! في الاختبار الحقيقي: وثّق الدليل، لا تؤذِ البيانات، واكتب الإصلاح: ترقية vsftpd.',hint:'run',prompt:'msf6 exploit(vsftpd_234_backdoor) >'}]},

{id:'lab-web',lesson:'web-pentest',title:'استكشاف موقع متجر',host:'kali@lab',
story:'تختبر متجر shop.local بتصريح. ابحث عن صفحات مخفية ومعلومات مكشوفة.',
steps:[
{goal:'اعرض هيدرات الاستجابة فقط من http://shop.local',ok:['^curl -i https?://shop\\.local/?$','^curl -I https?://shop\\.local/?$','^curl --head https?://shop\\.local/?$'],out:'HTTP/1.1 200 OK\nServer: Apache/2.4.29 (Ubuntu)\nX-Powered-By: PHP/7.2.24\nSet-Cookie: PHPSESSID=8f2a...; path=/',hint:'curl -I http://shop.local',why:'الهيدرات تكشف التقنيات وإصداراتها، ولاحظ غياب HttpOnly في الكوكي.'},
{goal:'اقرأ ملف robots.txt',ok:['^curl https?://shop\\.local/robots\\.txt$'],out:'User-agent: *\nDisallow: /backup/\nDisallow: /admin-old/',hint:'curl http://shop.local/robots.txt',why:'robots.txt يوجّه محركات البحث، لكنه يكشف مسارات حساسة للمهاجم.'},
{goal:'خمّن المجلدات بـ gobuster مستخدماً القائمة common.txt',ok:['^gobuster dir -u https?://shop\\.local/? -w common\\.txt$','^gobuster dir -w common\\.txt -u https?://shop\\.local/?$'],out:'/admin       (Status: 302)\n/backup      (Status: 200)\n/uploads     (Status: 200)\n/.git        (Status: 200)',hint:'gobuster dir -u http://shop.local -w common.txt'},
{goal:'وجدنا مجلد backup مكشوفاً. اعرض محتواه.',ok:['^curl https?://shop\\.local/backup/?$'],out:'Index of /backup\n  db_2025.sql.zip\n  config.php.bak',hint:'curl http://shop.local/backup/',why:'Directory Listing مفعّل، وملف config.php.bak قد يحتوي كلمات مرور قاعدة البيانات.'},
{goal:'اقرأ ملف config.php.bak',ok:['^curl https?://shop\\.local/backup/config\\.php\\.bak$'],out:"<?php\n$db_user = 'shop';\n$db_pass = 'Shop@2025!';\n\n[✓] ثغرة خطيرة: تسريب بيانات اعتماد. الإصلاح: حذف النسخ من مجلد الويب، تعطيل Directory Listing، وتغيير كلمة المرور.",hint:'curl http://shop.local/backup/config.php.bak'}]},

{id:'lab-crypto',lesson:'cryptography',title:'رسالة مشفرة في مسابقة CTF',host:'player@ctf',
story:'وصلتك رسالة غامضة وملف وبصمة. فكّ الألغاز لتجد العلم.',
steps:[
{goal:'فك ترميز Base64 للنص: ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259',ok:['^echo ["\']?zmxhz3tiyxnlnjrfaxnfbm90x2vuy3j5chrpb259["\']? \\| base64 (-d|--decode)$'],out:'flag{base64_is_not_encryption}',hint:'echo ZmxhZ3tiYXNlNjRfaXNfbm90X2VuY3J5cHRpb259 | base64 -d',why:'Base64 ترميز يُعكس بلا مفتاح.'},
{goal:'احسب بصمة SHA-256 للملف tool.zip',ok:['^sha256sum tool\\.zip$'],out:'9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08  tool.zip',hint:'sha256sum tool.zip'},
{goal:'البصمة المنشورة تبدأ بـ 9f86d0... هل تطابقت؟ اعرض الملف checksum.txt للمقارنة.',ok:['^cat checksum\\.txt$'],out:'9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08  tool.zip\n\n[✓] متطابقة: الملف سليم ولم يُعدّل.',hint:'cat checksum.txt'},
{goal:'وجدت بصمة كلمة مرور في hash.txt. حاول كسرها بـ John مستخدماً rockyou.txt',ok:['^john (--wordlist=rockyou\\.txt hash\\.txt|hash\\.txt --wordlist=rockyou\\.txt)( --format=raw-md5)?$','^john --format=raw-md5 --wordlist=rockyou\\.txt hash\\.txt$'],out:'Loaded 1 password hash (Raw-MD5)\nsunshine1        (?)\n\n[✓] كُسرت خلال ثانية لأنها MD5 بلا ملح وكلمة شائعة. الدرس: bcrypt + كلمة مرور طويلة.',hint:'john --wordlist=rockyou.txt hash.txt'}]},

{id:'lab-soc',lesson:'soc-ir',title:'ورديتك الأولى في SOC',host:'soc@siem',
story:'الساعة 3 فجراً، تنبيه على خادم الملفات. لديك سجل أحداث ويندوز مصدّر في security.log. حقق في الأمر.',
steps:[
{goal:'عُدّ أحداث الدخول الفاشل (4625).',ok:['^grep -c 4625 security\\.log$','^grep 4625 security\\.log \\| wc -l$','^grep -c ["\']4625["\'] security\\.log$'],out:'2317',hint:'grep -c 4625 security.log',why:'رقم ضخم في وقت قصير = تخمين كلمات مرور.'},
{goal:'هل نجح أحد في الدخول بعدها؟ ابحث عن أحداث 4624.',ok:['^grep 4624 security\\.log$','^grep ["\']4624["\'] security\\.log$'],out:'03:41:09 4624 Logon success  user=backup_svc  src=45.13.9.7',hint:'grep 4624 security.log',why:'نجاح الدخول من نفس العنوان المهاجم! الحساب backup_svc مخترق.'},
{goal:'هل أنشأ المهاجم حساباً للبقاء؟ ابحث عن 4720.',ok:['^grep 4720 security\\.log$','^grep ["\']4720["\'] security\\.log$'],out:'03:44:52 4720 User created  new=helpdesk2  by=backup_svc',hint:'grep 4720 security.log'},
{goal:'نفّذ الاحتواء: عطّل الحساب helpdesk2',ok:['^disable-user helpdesk2$','^net user helpdesk2 /active:no$'],out:'[+] تم تعطيل helpdesk2',hint:'disable-user helpdesk2',why:'في المختبر نستخدم أمراً مبسطاً، وفي ويندوز: net user helpdesk2 /active:no'},
{goal:'عطّل الحساب المخترق backup_svc أيضاً.',ok:['^disable-user backup_svc$','^net user backup_svc /active:no$'],out:'[+] تم تعطيل backup_svc\n\n[✓] احتويت الحادثة. التالي: حظر 45.13.9.7، تغيير كلمات المرور، البحث عن أنشطة أخرى، وكتابة التقرير.',hint:'disable-user backup_svc'}]},

{id:'lab-cloud',lesson:'cloud-security',title:'حاوية تخزين منسية',host:'auditor@cloud',
story:'شركة طلبت تقييماً لحسابها في AWS. أُعطيت مفاتيح للقراءة فقط. ابدأ التقييم.',
steps:[
{goal:'اعرف الهوية التي تمثلها مفاتيحك.',ok:['^aws sts get-caller-identity$'],out:'{\n  "Account": "123456789012",\n  "Arn": "arn:aws:iam::123456789012:user/auditor"\n}',hint:'aws sts get-caller-identity'},
{goal:'اعرض كل حاويات S3.',ok:['^aws s3 ls$'],out:'2024-03-01 company-website\n2023-11-12 old-backups\n2025-01-20 invoices-2025',hint:'aws s3 ls'},
{goal:'تحقق: هل يمكن قراءة old-backups بدون أي حساب؟',ok:['^aws s3 ls s3://old-backups/? --no-sign-request$'],out:'2023-11-12   customers_full.csv\n2023-11-12   db_dump.sql',hint:'aws s3 ls s3://old-backups --no-sign-request',why:'نجح الأمر بدون توقيع = الحاوية عامة للجميع!'},
{goal:'وثّق المشكلة: اعرض سياسة الحاوية.',ok:['^aws s3api get-bucket-policy --bucket old-backups$'],out:'"Principal": "*", "Action": "s3:GetObject"\n\n[✓] السبب: سياسة تسمح للجميع (*). الإصلاح: تفعيل Block Public Access وحذف النسخ القديمة.',hint:'aws s3api get-bucket-policy --bucket old-backups'}]}];

// ===== لعبة: اكشف التصيد =====
// k: sms/mail، f: المرسل، s: العنوان، b: النص، p: true إذا كانت تصيداً، w: لماذا
const PHISH=[
{k:'sms',f:'+964 771 xxx',b:'عزيزي العميل، تم تعليق بطاقتك المصرفية. لتفعيلها خلال 24 ساعة اضغط: rafidain-bank-iq.verify-card.co',p:true,w:['الاستعجال والتهديد بالإيقاف','النطاق الحقيقي هو verify-card.co وليس موقع المصرف','البنوك لا تطلب تفعيل البطاقة برابط في رسالة']},
{k:'mail',f:'no-reply@accounts.google.com',s:'تنبيه أمني: تسجيل دخول جديد',b:'تم تسجيل الدخول إلى حسابك من جهاز Windows جديد. إذا كنت أنت فلا داعي لفعل شيء. وإلا راجع النشاط من إعدادات حسابك.',p:false,w:['المرسل من نطاق google.com الحقيقي','لا يطلب كلمة مرور ولا يضغط عليك','يوجهك للإعدادات بنفسك لا لرابط غريب']},
{k:'mail',f:'support@paypa1-security.com',s:'تم تقييد حسابك',b:'لاحظنا نشاطاً غير معتاد. أكّد هويتك وأدخل بيانات بطاقتك لإزالة التقييد: paypa1-security.com/restore',p:true,w:['paypa1 فيها رقم 1 بدل حرف l','طلب بيانات البطاقة','تهديد بتقييد الحساب']},
{k:'sms',f:'Asiacell',b:'مبروك! ربحت 500 ألف دينار في سحب العملاء. أرسل رمز التحقق الذي سيصلك الآن لاستلام الجائزة.',p:true,w:['جائزة لم تشارك بها','طلب رمز التحقق = محاولة سرقة حسابك','الشركات لا تطلب الرمز أبداً']},
{k:'mail',f:'hr@yourcompany.com',s:'جدول الإجازات الرسمية 2026',b:'مرفق جدول العطل الرسمية للسنة القادمة. لأي استفسار تواصل مع قسم الموارد البشرية. المرفق: holidays-2026.pdf',p:false,w:['من نطاق شركتك المعروف','محتوى متوقع بدون طلبات حساسة','مرفق PDF عادي لا ملف تنفيذي (مع ذلك افحص المرفقات دائماً)']},
{k:'mail',f:'ceo.office@gmaiI.com',s:'عاجل وسري',b:'أنا في اجتماع ولا أستطيع الاتصال. أحتاج منك شراء بطاقات Google Play بقيمة 500$ للعملاء وإرسال الأكواد لي فوراً. لا تخبر أحداً.',p:true,w:['انتحال صفة المدير (احتيال الرئيس التنفيذي)','gmaiI بحرف I كبير بدل l','السرية والاستعجال وطلب بطاقات هدايا']},
{k:'sms',f:'Telegram',b:'رمز تسجيل الدخول: 48213. لا تعطِ هذا الرمز لأي شخص حتى لو قال إنه من Telegram.',p:false,w:['رسالة رمز طبيعية طلبتها أنت','تحذّرك من مشاركة الرمز','لا تحتوي رابطاً']},
{k:'mail',f:'it-helpdesk@yourcompany-support.net',s:'انتهاء صلاحية كلمة المرور',b:'ستنتهي صلاحية كلمة مرور بريدك اليوم. حافظ على بريدك بتسجيل الدخول هنا: yourcompany-support.net/owa',p:true,w:['نطاق يشبه نطاق الشركة لكنه مختلف','صفحة دخول مزيفة لسرقة كلمة المرور','غيّر كلمة المرور من البوابة الرسمية فقط']},
{k:'sms',f:'DHL',b:'شحنتك معلقة بسبب نقص 1.99$ رسوم جمركية. ادفع هنا: dhl-parcel-fee.top',p:true,w:['مبلغ صغير ليبدو منطقياً','نطاق .top غريب','الهدف سرقة بيانات البطاقة']},
{k:'mail',f:'noreply@github.com',s:'[GitHub] A third-party OAuth application has been added',b:'تمت إضافة تطبيق إلى حسابك. إذا لم تكن أنت، راجع التطبيقات المصرح بها من الإعدادات.',p:false,w:['النطاق github.com صحيح','تنبيه معلوماتي بدون طلب بيانات','يحيلك للإعدادات']},
{k:'mail',f:'drive-share@docs-google.co',s:'شارك أحمد معك ملفاً: رواتب الموظفين.xlsx',b:'اضغط لفتح الملف. قد تحتاج لتسجيل الدخول بحساب Google: docs-google.co/view',p:true,w:['docs-google.co ليس google.com','عنوان مغري (رواتب) لإثارة الفضول','صفحة تسجيل دخول مزيفة']},
{k:'sms',f:'+1 202 xxx',b:'مرحباً، أنا ابنك، هذا رقمي الجديد لأن هاتفي تعطل. أحتاج تحويل مبلغ عاجلاً، لا تتصل بالرقم القديم.',p:true,w:['انتحال قريب من رقم غريب','منعك من التحقق عبر الرقم القديم','طلب مال عاجل']}];

// ===== كلمات مرور شائعة (للمحاكي فقط) =====
const COMMONPW=['123456','password','123456789','12345678','12345','qwerty','111111','123123','abc123','password1','iloveyou','1234567','admin','welcome','monkey','dragon','football','letmein','sunshine','princess','qwerty123','000000','1q2w3e4r','zaq12wsx','baghdad','iraq','ali123','mohammed','ahmed123','12341234','asdfgh','superman','michael','shadow','master'];

// ===== قاموس إضافي (يُضاف إلى مفاهيم الحلقات) =====
const GLOSS=[
['Zero-Day','ثغرة لا يعرفها المطور بعد ولا يوجد لها تحديث، فتكون خطيرة جداً.'],
['Exploit','كود أو طريقة تستغل ثغرة لتحقيق شيء لم يكن مسموحاً.'],
['Payload','الجزء الذي يُنفذ بعد نجاح الاستغلال، مثل فتح Shell.'],
['Firewall','جدار ناري يسمح بالاتصالات أو يمنعها حسب قواعد.'],
['IDS / IPS','أنظمة كشف التسلل ومنعه: تراقب الشبكة وتنبّه أو تحجب الهجمات.'],
['VPN','شبكة افتراضية خاصة تشفر اتصالك عبر نفق إلى خادم آخر.'],
['Botnet','شبكة أجهزة مخترقة يتحكم بها المهاجم، تُستخدم في DDoS والرسائل المزعجة.'],
['Ransomware','برنامج فدية يشفّر ملفاتك ويطلب مالاً لفكها.'],
['Spoofing','انتحال هوية: عنوان IP أو بريد أو رقم هاتف مزيف.'],
['Sandbox','بيئة معزولة لتشغيل ملفات مشبوهة دون خطر على النظام.'],
['Bug Bounty','برامج تكافئ الباحثين مالياً على اكتشاف الثغرات والإبلاغ عنها.'],
['Red Team / Blue Team','الأحمر يحاكي المهاجمين، والأزرق يدافع ويكتشف، و Purple يجمعهما للتعلم المشترك.'],
['Hardening','تقوية النظام بإغلاق الخدمات غير الضرورية وتطبيق الإعدادات الآمنة.'],
['Patch','تحديث يصلح ثغرة أو خطأ.'],
['Social Engineering','خداع الإنسان ليكشف معلومات أو ينفذ عملاً يضره.'],
['Keylogger','برنامج يسجل ما تكتبه على لوحة المفاتيح.'],
['Rootkit','برمجية تخفي وجودها ووجود المهاجم عميقاً داخل النظام.'],
['Lateral Movement','تنقل المهاجم من جهاز لآخر داخل الشبكة بعد الدخول الأول.'],
['Persistence','أساليب المهاجم للبقاء في النظام بعد إعادة التشغيل.'],
['Exfiltration','تسريب البيانات من الشبكة إلى خارجها.'],
['Threat Intelligence','معلومات عن المهاجمين وأساليبهم ومؤشراتهم تساعد في الدفاع.'],
['Vulnerability Assessment','تقييم الثغرات: اكتشافها وترتيبها حسب الخطورة دون استغلال.']];
