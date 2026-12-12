# يحوّل tools/gaps/*.txt إلى src/data68.js (شرح المصطلحات قبل أول ذكر لها)
import glob,json,re,sys
items={}
for f in sorted(g for g in glob.glob('tools/gaps/*.txt') if not g.split('/')[-1].startswith(('items_','repl_'))):
    for ln in open(f,encoding='utf-8'):
        ln=ln.strip()
        if not ln or ln.startswith('#'):continue
        k,p,m,ar,x=ln.split('|',4)
        assert '</' not in x and '<' not in x, ln
        items.setdefault(k,[]).append([int(p),m,ar,x])
items2={}
for f in sorted(glob.glob('tools/gaps/items_*.txt')):
    for ln in open(f,encoding='utf-8'):
        ln=ln.strip()
        if not ln or ln.startswith('#'):continue
        an,n,en,ar,x=ln.split('|',4)
        assert '<' not in x, ln
        items2.setdefault(an,[]).append([int(n),en,ar,x])
if '--empty' in sys.argv: items={};items2={}
draw=''.join(open(f,encoding='utf-8').read() for f in sorted(glob.glob('tools/gaps/draw_*.js'),key=lambda f:(0 if 'draw_lib' in f else 1,f)))
repl=[]
for f in sorted(glob.glob('tools/gaps/repl_*.txt')):
    for ln in open(f,encoding='utf-8'):
        ln=ln.strip()
        if not ln or ln.startswith('#'):continue
        m,an,x=ln.split('|',2)
        assert '<' not in x, ln
        repl.append([m,an,x])
if '--empty' in sys.argv: repl=[]
js='// v4.5: شرح من الصفر لكل مصطلح قبل أول مرة يُذكر فيها (مولّد من tools/gaps بواسطة tools/gaps2js.py)\nconst GAPX='+json.dumps(items,ensure_ascii=False)+';\nconst ITEMX='+json.dumps(items2,ensure_ascii=False)+';\nconst REPX='+json.dumps(repl,ensure_ascii=False)+';\n'+draw+'\n'+open('tools/gaps_engine.js',encoding='utf-8').read()
import sys
open(([a for a in sys.argv[1:] if not a.startswith('--')] or ['src/data68.js'])[0],'w',encoding='utf-8').write(js)
print(sum(len(v) for v in items.values()),'terms in',len(items),'units;',sum(len(v) for v in items2.values()),'list items in',len(items2),'lists')
