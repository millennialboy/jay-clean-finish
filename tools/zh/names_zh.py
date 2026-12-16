# 卷卷 (Rollie's Mandarin voice) says each child's name in four sentence positions -> zh/names/<kind>/<slug>.mp3
# (+ zh/names/index.json), the same way tools/names_gen.py does it for the English site.
# Each name is said inside a short Mandarin carrier sentence and cut out with the voice's own timings, so it
# has the pitch and pace of that spot in a line and blends with the pieces cut around 小杰 (voices_zh.py).
# Same names as the English library: English names keep their English pronunciation; pinyin names
# (Mingming, Haoran...) are said in Mandarin from common characters (hanzi_names.py).
# Usage (repo root): python3 tools/zh/names_zh.py [limit] [only-slugs,comma,separated]
import sys,os,re,json,subprocess,io,time
from multiprocessing import Pool
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));TOOLS=os.path.dirname(HERE)
sys.path.insert(0,HERE);sys.path.insert(0,TOOLS)
OUT=os.path.join(TOOLS,'..','zh','names');KINDS='smxf';MD='/home/user/tts'
SR=24000
VOICE,SPEED='zf_093',0.9          # 卷卷, as in voices_zh.py V['R']
# Carriers modelled on how lines use 小杰: s = opens a sentence, m = mid-sentence (after a comma or a word),
# x = before ！, f = before 。
CARRIERS={'s':'小杰在看书。','m':'现在，小杰可以挑了。','x':'做得好，小杰！','f':'晚安，小杰。'}
# A name that starts the line is said after a lead-in that is cut off (like voices_zh.py PRE): said from
# silence, the voice opens with a low hum/murmur (up to ~100 ms, mostly below 1 kHz) that sat in front of the
# name. The take keeps the voice style of the plain carrier and is set to the plain take's loudness, so pitch
# and level stay as they were (measured on 100 names: median within 0.4 semitones and 0.2 dB).
CARRIERS['S']='好，我们来说下一个。'+CARRIERS['s']
NAME='小杰'
LEAD=int(.08*SR);LEAD_END=int(.03*SR)   # same lead as voices_zh.py cuts
_S=None;_K=None;_ST=None;_PH={}
def init():
    global _S,_K,_ST
    if _S: return
    import onnxruntime as ort
    from kokoro_onnx import Kokoro
    m=f'{MD}/kokoro-v1.1-zh.onnx';_K=Kokoro(m,f'{MD}/voices-v1.1-zh.bin')
    o=ort.SessionOptions();o.intra_op_num_threads=int(os.environ.get('NC_THREADS','1'));o.inter_op_num_threads=1
    _S=ort.InferenceSession(m,o,providers=['CPUExecutionProvider']);_ST=np.array(_K.get_voice_style(VOICE))
def carrier_parts():
    """(phonemes before the name, phonemes after it) for each kind"""
    from g2p import phon
    out={}
    for k,t in CARRIERS.items():
        p,ok=phon(t);assert ok,t
        i=p.index('ㄒ要3ㄐㄝ2');out[k]=(p[:i],p[i+len('ㄒ要3ㄐㄝ2'):])
    return out
def level(x):
    """median loudness of the voiced 40 ms frames (louder than a quarter of the loudest)"""
    w=int(.04*SR);r=np.array([np.sqrt(np.mean(x[i:i+w]**2)) for i in range(0,max(1,len(x)-w),w//2)])
    return float(np.median(r[r>=r.max()*.25])) if len(r) and r.max()>0 else 0.0
def lead_in(plain,lead):
    """the lead-in take, set to the loudness of the plain take"""
    if len(plain)<240 or len(lead)<240: return lead if len(lead)>=240 else plain
    g=min(level(plain)/max(1e-9,level(lead)),.95/max(1e-9,np.abs(lead).max()))   # never clip
    return (lead*g).astype(np.float32)
def name_clip(nph,kind,parts):
    if kind=='s': return lead_in(_name_clip(nph,'s',parts),_name_clip(nph,'S',parts,parts['s']))
    return _name_clip(nph,kind,parts)
def _name_clip(nph,kind,parts,style_from=None):
    init()
    pre,post=parts[kind]
    pre=pre.rstrip('/');post=post.lstrip('/')
    a_=(pre+' ' if pre and not pre.endswith(' ') else pre);b_=(' ' if post and post[0] not in ' ,.!?' else '')
    p=a_+nph+b_+post
    toks=_K.tokenizer.tokenize(p);ns=len(toks)
    if style_from:   # voice style = token count of the plain carrier with this name
        sp,so=style_from;sp=sp.rstrip('/');so=so.lstrip('/')
        ns=len(sp+(' ' if sp and not sp.endswith(' ') else ''))+len(nph)+len(' ' if so and so[0] not in ' ,.!?' else '')+len(so)
    if len(toks)!=len(p): return np.zeros(0,np.float32)   # a sound the voice does not know
    t0=len(a_);t1=t0+len(nph)
    if kind in 'xf':                 # keep the mark's sound: the end of the name's own tone
        m=re.match(r'[.!?]+',post)
        if m: t1+=len(b_)+len(m.group(0))
    a,d=_S.run(None,{'input_ids':np.array([[0,*toks,0]],dtype=np.int64),'style':_ST[min(ns,509)],'speed':np.array([SPEED],dtype=np.float32)})
    a=a.astype(np.float32).ravel();edge=(np.concatenate([[0],np.cumsum(d.ravel().astype(int))])*600).astype(int)
    a=a/max(1e-6,np.abs(a).max())*0.89
    s=0 if t0==0 else max(0,int(edge[t0+1])-LEAD);e=max(0,int(edge[t1+1])-LEAD_END)
    x=a[s:e];q=np.where(np.abs(x)>0.003)[0]
    if len(q): x=x[max(0,q[0]-int(.01*SR)):q[-1]+int(.02*SR)]
    if kind in 'xf' and len(x)>int(.4*SR):
        # an English name at a sentence end trails off in a long breathy vowel that reads as an extra
        # syllable ("Ethan-ne"); end it 80 ms sooner with a 40 ms fade
        x=x[:len(x)-int(.08*SR)].copy();m=int(.04*SR);x[-m:]*=np.linspace(1,0,m)
    n=min(len(x)//2,int(SR*.003))
    if n>0: x=x.copy();x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    return x
def name_clip_zh(hz,kind):
    """a name written in hanzi, said in Mandarin inside the carrier and cut out the same way voices_zh.py cuts 小杰"""
    if kind=='s':
        from g2p import phon
        init();n=len(_K.tokenizer.tokenize(phon(CARRIERS['s'].replace(NAME,hz))[0]))
        return lead_in(_name_clip_zh(hz,'s'),_name_clip_zh(hz,'S',n))
    return _name_clip_zh(hz,kind)
def _name_clip_zh(hz,kind,style_len=None):
    init()
    from g2p import phon,HAN,SYL
    t=CARRIERS[kind].replace(NAME,hz);p,ok=phon(t)
    hzi=[m.start() for m in HAN.finditer(t)];sy=list(SYL.finditer(p))
    if not ok or len(hzi)!=len(sy): return np.zeros(0,np.float32)
    i0=CARRIERS[kind].index(NAME);idx=[hzi.index(i) for i in range(i0,i0+len(hz))]
    t0=sy[idx[0]].start();t1=sy[idx[-1]].end()
    toks=_K.tokenizer.tokenize(p)
    a,d=_S.run(None,{'input_ids':np.array([[0,*toks,0]],dtype=np.int64),'style':_ST[min(style_len or len(toks),509)],'speed':np.array([SPEED],dtype=np.float32)})
    a=a.astype(np.float32).ravel();edge=(np.concatenate([[0],np.cumsum(d.ravel().astype(int))])*600).astype(int)
    a=a/max(1e-6,np.abs(a).max())*0.89
    s_=0 if t0==0 else max(0,int(edge[t0+1])-LEAD);e=max(0,int(edge[t1+1])-LEAD_END)
    x=a[s_:e];q=np.where(np.abs(x)>0.003)[0]
    if len(q): x=x[max(0,q[0]-int(.01*SR)):q[-1]+int(.02*SR)]
    n=min(len(x)//2,int(SR*.003))
    if n>0: x=x.copy();x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    return x
def mp3(a):
    import soundfile as sf
    b=io.BytesIO();sf.write(b,a,SR,format='WAV')
    return subprocess.run(['ffmpeg','-loglevel','error','-f','wav','-i','-','-ac','1','-ar','24000','-b:a','40k','-f','mp3','-'],input=b.getvalue(),capture_output=True).stdout
PARTS=None
def work(item):
    slug,nph=item
    for k in KINDS:
        fn=f'{OUT}/{k}/{slug}.mp3'
        if os.path.exists(fn): continue
        a=name_clip_zh(nph[3:],k) if nph.startswith('ZH:') else name_clip(nph,k,PARTS)
        if len(a)<240: return None
        open(fn,'wb').write(mp3(a))
    return slug
def items():
    """(slug, IPA) for every name in the English library, same order and spelling rules as names_gen.py"""
    from pinyin import NAMES as PY
    from hanzi_names import HZ
    from kokoro_onnx import Kokoro
    K=Kokoro(f'{MD}/kokoro-v1.0.onnx',f'{MD}/voices-v1.0.bin')
    en=open(os.path.join(TOOLS,'names-en.txt')).read().split()[:4000]
    out=[];seen=set()
    for n,is_py in [(n,True) for n in PY]+[(n,False) for n in en]:
        slug=re.sub(r'[^a-z]','',n.lower())
        if not slug or slug in seen: continue
        p='ZH:'+HZ[n] if is_py else K.tokenizer.phonemize(n,'en-us').strip()   # pinyin names: Mandarin
        if not p: continue
        seen.add(slug);out.append((slug,p))
    return out
if __name__=='__main__':
    PARTS=carrier_parts()
    for k in KINDS: os.makedirs(f'{OUT}/{k}',exist_ok=True)
    it=items()
    lim=int(sys.argv[1]) if len(sys.argv)>1 else 0
    if len(sys.argv)>2: only=set(sys.argv[2].split(','));it=[x for x in it if x[0] in only]
    it=it[:lim or None];t0=time.time();done=[]
    with Pool(4) as pool:
        for i,s in enumerate(pool.imap_unordered(work,it,chunksize=8)):
            if s: done.append(s)
            if i%200==0: print(i,len(it),round(time.time()-t0),flush=True)
    idx=f'{OUT}/index.json'
    prev=set(json.load(open(idx))) if os.path.exists(idx) and len(sys.argv)>2 else set()
    json.dump(sorted(prev|set(done)),open(idx,'w'),separators=(',',':'))
    print(len(done),'names',round(time.time()-t0,1),'s')
