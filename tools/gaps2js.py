# يحوّل tools/gaps/*.txt إلى src/data68.js (شرح المصطلحات قبل أول ذكر لها)
import glob,json,re
items={}
for f in sorted(glob.glob('tools/gaps/*.txt')):
    for ln in open(f,encoding='utf-8'):
        ln=ln.strip()
        if not ln or ln.startswith('#'):continue
        k,p,m,ar,x=ln.split('|',4)
        assert '</' not in x and '<' not in x, ln
        items.setdefault(k,[]).append([int(p),m,ar,x])
js='// v4.5: شرح من الصفر لكل مصطلح قبل أول مرة يُذكر فيها (مولّد من tools/gaps بواسطة tools/gaps2js.py)\nconst GAPX='+json.dumps(items,ensure_ascii=False)+';\n'+open('tools/gaps_engine.js',encoding='utf-8').read()
import sys
open(sys.argv[1] if len(sys.argv)>1 else 'src/data68.js','w',encoding='utf-8').write(js)
print(sum(len(v) for v in items.values()),'terms in',len(items),'units')
