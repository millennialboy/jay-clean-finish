# Mandarin text -> Kokoro v1.1-zh phonemes (misaki), with fixes for characters the dictionary reads
# with the wrong tone in these lines (干 dry = gān, 只 as a measure word = zhī, 数 count = shǔ, ...).
import re, warnings
warnings.filterwarnings('ignore')
import logging; logging.getLogger('jieba').setLevel(logging.ERROR)
import jieba; jieba.setLogLevel(logging.ERROR)
from misaki import zh as _zh
_G=_zh.ZHG2P(version='1.1')
HAN=re.compile(r'[一-鿿]')
# Said differently from how it is written (captions keep the written text).
SAY={'又长又':'又常又','重头戏':'众头戏','露在':'漏在','露出':'漏出','T恤':'体恤','W C':'达不溜西','WC':'达不溜西'}
# (pattern, offset of the character inside the match, tone)
TONES=[(r'干',0,1),(r'(?<=[一两另每哪])只',0,1),(r'只(?=[脚手鞋胳])',0,1),(r'(?<!算)数(?=[到一。！，])',0,3),(r'(?<=数一)数',0,3),
       (r'卷卷',0,3),(r'卷卷',1,5),(r'(?<=一)卷',0,3),(r'一(?=卷)',0,4),
       (r'(?<=[做坐穿洗撕来傲])得',0,5),(r'晃',0,4),(r'转(?=一圈)',0,4),(r'[嗨哇]',0,1)]
SYL=re.compile(r'[^\s/,.!?:;…“”"\'()\d]+?[1-5]')
def phon(text):
    for a,b in SAY.items(): text=text.replace(a,b)
    p,_=_G(text)
    hz=[m.start() for m in HAN.finditer(text)]
    sy=list(SYL.finditer(p))
    if len(sy)!=len(hz):   # erhua: 儿 joins the syllable before it (that, na4 -> naR4)
        er=[i for i in hz if text[i]=='儿']
        if len(hz)-len(er)==len(sy) and sum('R' in m.group() for m in sy)>=len(er): hz=[i for i in hz if text[i]!='儿']
        else: return p,False
    fix={}
    for pat,off,tone in TONES:
        for m in re.finditer(pat,text):
            if m.start()+off in hz: fix[hz.index(m.start()+off)]=tone
    if not fix: return p,True
    out=[];last=0
    for i,m in enumerate(sy):
        if i in fix:
            out.append(p[last:m.end()-1]+str(fix[i]));last=m.end()
    out.append(p[last:]);return ''.join(out),True
if __name__=='__main__':
    import sys,os;sys.path.insert(0,os.path.join(os.path.dirname(__file__),'..'))
    from zh.scripts_zh import Z
    bad=0
    for l,d in Z.items():
        for k,t in d.items():
            p,ok=phon(t if isinstance(t,str) else t[1])
            if not ok: bad+=1;print('ALIGN',l,k,t,p)
    print('misaligned',bad)
