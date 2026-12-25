# Çalıştırma: python3 veri/ayet-olustur.py && node build-html.js
# Eski 138 ayet + ayet-yeni.txt → tek koleksiyon. Arapça her zaman tam Kur'an metninden alınır ve doğrulanır.
import json,re,sys
sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from dogrula import Q,words,skel,KOK
AD=json.load(open(KOK+'/veri/sure-adlari.json'))
OLD=json.load(open(KOK+'/veri/ayet-ilk.json'))
T="sabir namaz sabir sabir namaz dua iman rahmet iman iman sukur namaz namaz ilim iman sabir sabir rahmet iman sabir dua iman aile dua sabir sabir sabir aile ahlak iman namaz namaz namaz dua dua namaz namaz namaz namaz namaz namaz namaz kainat namaz dua dua dua dua dua dua dua dua aile dua dua dua dua sabir iman iman iman sukur sabir sabir rahmet sabir rahmet sabir sabir sabir sabir sabir sabir sabir iman iman sabir iman sabir rahmet rahmet rahmet rahmet rahmet namaz infak sukur sukur sukur ahiret ahlak ilim namaz ahiret ahiret iman namaz iman ahiret ahiret ahiret iman iman aile ahlak ahlak ahlak ahlak ahlak ahlak infak ahlak infak infak aile aile namaz aile ahiret ahlak aile iman rahmet ahlak namaz iman iman iman iman ilim ilim iman namaz ilim namaz namaz ahiret sukur".split()
assert len(T)==138,len(T)
MARK=re.compile('[۞۩]')
def src(s,x,y): return [Q[(s,k)] for k in range(x,y+1)]
def slice_(s,x,y,typed):
    W=[];son=set()
    for v in src(s,x,y):
        W+=[(a,skel(a)) for a in v.split()];son.add(len(W)-1)
    if typed is None: return ' • '.join(MARK.sub('',v).strip() for v in src(s,x,y)),False
    want=''.join(skel(a) for a in typed.replace('•',' ').split());best=None
    for st in range(len(W)):
        if not W[st][1] and not re.search('[ء-ي]',W[st][0]): continue
        acc=''
        for en in range(st,len(W)):
            acc+=W[en][1]
            if acc==want:
                c=(st,en)
                # aynı iskeletten birden çok varsa ilk harfi tutan kelimeyi seç
                f=lambda i:re.sub('[^ء-ي]','',W[i][0].replace('ٱ','ا'))[:1]
                tf=re.sub('[^ء-ي]','',typed.split()[0].replace('أ','ا').replace('إ','ا'))[:1]
                sc=(f(st).replace('أ','ا').replace('إ','ا')==tf)
                if best is None or (sc and not best[1]): best=(c,sc)
            if len(acc)>len(want): break
    if not best: raise SystemExit(f'BULUNAMADI {s}:{x} {typed}')
    st,en=best[0]
    out=' '.join(W[i][0]+(' •' if i in son and i<en else '') for i in range(st,en+1));out=MARK.sub('',out).strip()
    out=re.sub('[ۖۗۘۙۚۛۜ]+$','',out)  # sondaki durak işaretini at
    return out,not(st==0 and en==len(W)-1)
rows=[];seen={}
def add(ref,th,tr,typed):
    m=re.match(r'(\d+):(\d+)(?:-(\d+))?$',ref);s,x,y=int(m[1]),int(m[2]),int(m[3] or m[2])
    ar,part=slice_(s,x,y,typed);nm=f"{AD[s-1]} {ref}"
    assert nm+tr not in seen; seen[nm+tr]=1
    if typed and re.sub('ۖۗۘۙۚۛ','',ar)=='' : raise SystemExit(ref)
    rows.append({'ar':ar,'tr':tr,'s':nm,'t':th,**({'p':1} if part else {})})
for a,t in zip(OLD,T):
    ref=re.search(r'\d+:\d+(-\d+)?',a['s'])[0]
    add(ref,t,a['tr'],a['ar'])
have={r['s'].split()[-1] for r in rows}
for l in open(KOK+'/veri/ayet-yeni.txt'):
    if not l.strip():continue
    p=l.rstrip('\n').split('|');add(p[0],p[1],p[2],p[3] if len(p)>3 else None)
print('toplam',len(rows));from collections import Counter
print(Counter(r['t'] for r in rows))
c=Counter(r['s'] for r in rows);print('aynı ayetten iki bölüm:',[k for k,v in c.items() if v>1])
open(KOK+'/src/js/10-veri-ayet.js','w').write("// veri/ayet-olustur.py ile üretildi. Arapça tam Kur'an metninden alınır.\nconst AYAT="+json.dumps(rows,ensure_ascii=False,separators=(',',':')).replace('},{','},\n{')+';\n')
