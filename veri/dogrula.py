# Kur'an metni ve yazım farklarını yok sayan karşılaştırma
import json,re,unicodedata
import os
KOK=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
K=json.load(open(os.path.join(KOK,'src','kuran.json')))
Q={(i+1,j+1):v for i,t in enumerate(K['t']) for j,v in enumerate(t.split('\n'))}
def skel(t):
    t=t.replace('\u0670','ا') # dagger alef -> alef (tolerant)
    t=unicodedata.normalize('NFD',t)
    out=[]
    for ch in t:
        if ch in 'ٱأإآٰ':ch='ا'
        if ch=='ى' or ch=='ي':ch='ي'
        if ch=='ة':ch='ه'
        if ch=='ؤ':ch='و'
        if ch=='ئ':ch='ي'
        if 'ء'<=ch<='ي' and ch!='ـ' : out.append(ch)
        elif ch==' ':out.append(' ')
    s=''.join(out)
    s=s.replace('ء','')
    s=re.sub('ا','',s)   # alef yazım farklarını yok say
    s=re.sub('و','',s); s=re.sub('ي','',s)
    return s
def words(t):
    w=[(x,skel(x)) for x in t.split()]
    return [(a,b) for a,b in w if b or re.search('[ء-ي]',a)]
