# Mandarin voice clips -> zh/<lesson>-audio.js (window.CLIPS / window.QCLIPS), from tools/zh/scripts_zh.py.
# Usage (repo root): python3 tools/zh/voices_zh.py <lesson> [model_dir]
# Same rules as tools/voices.py: each line is said in ONE take so it flows; pauses are lengthened only where
# the voice already paused at a sentence end (0.42 s) or comma (0.12 s). Rollie's lines that say 小杰 are
# also cut around the name (clip.n), so a parent's recording of the child's name can drop into that spot.
import sys,os,re,json,base64,subprocess,io
import numpy as np, soundfile as sf, onnxruntime as ort
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE);sys.path.insert(0,os.path.dirname(HERE))
from scripts import L as LEN
from scripts_zh import Z
from g2p import phon, HAN
from kokoro_onnx import Kokoro
name=sys.argv[1]; md=sys.argv[2] if len(sys.argv)>2 else '/home/user/tts'
ROOT=os.path.dirname(os.path.dirname(HERE))
MODEL=f'{md}/kokoro-v1.1-zh.onnx'
k=Kokoro(MODEL,f'{md}/voices-v1.1-zh.bin')
_o=ort.SessionOptions()
if os.environ.get('NC_THREADS'): _o.intra_op_num_threads=int(os.environ['NC_THREADS']);_o.inter_op_num_threads=1
S=ort.InferenceSession(MODEL,_o,providers=['CPUExecutionProvider'])
# Rollie: warm, bright female voice. Sudsy: lively young male. Grown-up (teacher, shop staff): calm adult male.
V={'R':('zf_093',0.9),'S':('zm_020',0.95),'H':('zm_033',0.95)}
SR=24000;HOP=240
cache=f'{md}/zhcache_{name}.json'
old=json.load(open(cache)) if os.path.exists(cache) else {}
out={};REPORT=[]
_ST={}
def style(v):
    if v not in _ST: _ST[v]=np.array(k.get_voice_style(v))
    return _ST[v]
def synth(p,voice,speed):
    """phonemes -> audio, token edges in samples (token i is heard from edge[i+1] to edge[i+2])."""
    toks=k.tokenizer.tokenize(p)
    assert len(toks)==len(p),('dropped phonemes',p)
    st=style(voice)[min(len(toks),509)]
    a,d=S.run(None,{'input_ids':np.array([[0,*toks,0]],dtype=np.int64),'style':st,'speed':np.array([speed],dtype=np.float32)})
    edge=(np.concatenate([[0],np.cumsum(d.ravel().astype(int))])*600).astype(int)
    return a.astype(np.float32),edge
def trim(a,th=0.004):
    idx=np.where(np.abs(a)>th)[0]
    if len(idx)==0: return a
    return a[max(0,idx[0]-int(.03*SR)):idx[-1]+int(.12*SR)]
def say(text,voice,speed):
    p,ok=phon(text)
    if not ok: REPORT.append(('ALIGN',text))
    return trim(synth(p,voice,speed)[0])
def gaps_of(a,minf):
    e=np.array([np.sqrt(np.mean(a[i:i+HOP]**2)) for i in range(0,len(a)-HOP,HOP)])
    q=e<max(.004,e.max()*.03);g=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]: j+=1
            if i>5 and j<len(q)-5 and j-i>=minf: g.append((i,j))
            i=j
        else: i+=1
    return g
END='。！？：；…'
def sents_of(text): return [x for x in re.findall(r'[^。！？：；…]+[。！？：；…]*',text.strip()) if x.strip()]
def build(text,voice,speed):
    sents=sents_of(text)
    a=say(text,voice,speed);D=len(a)//HOP
    found=[];split=[]
    if len(sents)>1:
        ds=[len(say(x,voice,speed)) for x in sents];cum=np.cumsum(ds)[:-1]/sum(ds)*D
        G=gaps_of(a,12);win=max(25,.05*D);lo=-1
        for n_,b in enumerate(cum):
            c=[g for g in G if g[0]>lo and abs((g[0]+g[1])/2-b)<=win]
            if c: g=max(c,key=lambda g:(g[1]-g[0])-.5*abs((g[0]+g[1])/2-b));found.append(g);lo=g[1]
            else: split.append(n_)
    if split:
        parts=[];st=0
        for n_ in split: parts.append(''.join(sents[st:n_+1]));st=n_+1
        parts.append(''.join(sents[st:]))
        REPORT.append(('SPLIT',text,' || '.join(parts)))
        o=[]
        for i,pt in enumerate(parts):
            if i: o.append(np.zeros(int(SR*.45),dtype=np.float32))
            o.append(build(pt,voice,speed))
        return np.concatenate(o)
    ins=[((g[0]+g[1])//2*HOP,.42) for g in found]
    bounds=[0]+[(g[0]+g[1])/2 for g in found]+[D]
    G=gaps_of(a,15)
    for si,x in enumerate(sents):
        t0,t1=bounds[si],bounds[si+1]
        for m in re.finditer(r'[，、]',x):
            exp=t0+(t1-t0)*(m.start()+1)/len(x)
            c=[g for g in G if g not in found and abs((g[0]+g[1])/2-exp)<=max(20,.1*(t1-t0))]
            if c: g=max(c,key=lambda g:g[1]-g[0]);found.append(g);ins.append(((g[0]+g[1])//2*HOP,.12))
    o=[];last=0
    for mid,sec in sorted(ins):
        o.append(a[last:mid]);o.append(np.zeros(int(SR*sec),dtype=a.dtype));last=mid
    o.append(a[last:]);return np.concatenate(o)
def mp3(a):
    buf=io.BytesIO(); sf.write(buf,a,SR,format='WAV')
    return subprocess.run(['ffmpeg','-loglevel','error','-f','wav','-i','-','-ac','1','-ar','24000','-b:a','48k','-f','mp3','-'],input=buf.getvalue(),capture_output=True).stdout
def gen(key,spk,text):
    sig=f'{spk}|{text}|{V[spk]}|zh1'
    if key in old and old[key]['sig']==sig: out[key]=old[key]; return
    voice,speed=V[spk]
    a=build(text,voice,speed)
    a=a/max(1e-6,np.abs(a).max())*0.89
    out[key]={'d':round(len(a)/SR,2),'c':text,'s':'data:audio/mpeg;base64,'+base64.b64encode(mp3(a)).decode(),'sig':sig,'v':spk}
    print(key,out[key]['d'],flush=True)
# ---- cut a Rollie line around 小杰 ----
NAME='小杰'
# The voice starts a sound before its timing says: the x of 小 is heard from ~70 ms before its edge (measured on
# high-frequency energy), while 杰 fades out ~30 ms before the next edge. So cuts move 80 ms / 30 ms earlier.
LEAD=int(.08*SR);LEAD_END=int(.03*SR)
def slot(pre,post):
    pre=pre.rstrip();nx=post.lstrip()[:1]
    if pre=='' or pre[-1] in END: return 's'
    if nx in '！!': return 'x'
    if nx in '。？.?': return 'f'
    return 'm'
def fade(x,ms=8):
    n=min(len(x)//2,int(SR*ms/1000))
    if n>0: x=x.copy();x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    return x
def syllable_spans(text,p):
    """(start,end) in p of each hanzi's syllable, keyed by hanzi index in text"""
    from g2p import SYL
    hz=[m.start() for m in HAN.finditer(text)];sy=list(SYL.finditer(p))
    if len(sy)!=len(hz): hz=[i for i in hz if text[i]!='儿']
    assert len(sy)==len(hz),text
    return {h:(m.start(),m.end()) for h,m in zip(hz,sy)}
def gen_pieces(key,text):
    sig=f'zhcut2|{text}|{V["R"]}';mk='_n:'+key
    if mk in old and old[mk]['sig']==sig and all(k2 in old for k2 in old[mk]['seq'] if not k2.startswith('NAME')):
        out[mk]=old[mk]
        for k2 in old[mk]['seq']:
            if not k2.startswith('NAME'): out[k2]=old[k2]
        return old[mk]['seq']
    p,ok=phon(text);sp=syllable_spans(text,p)
    a,edge=synth(p,*V['R']);a=a/max(1e-6,np.abs(a).max())*0.89
    cuts=[]
    for m in re.finditer(NAME,text):
        t0=sp[m.start()][0];t1=sp[m.end()-1][1]
        s=0 if t0==0 else max(0,int(edge[t0+1])-LEAD);e=max(0,int(edge[t1+1])-LEAD_END)
        cuts.append((s,e,slot(text[:m.start()],text[m.end():])))
    seq=[];last=0;j=0
    def piece(x):
        nonlocal j
        j+=1;pk=f'{key}~{j}';q=np.where(np.abs(x)>0.002)[0]
        out[pk]={'d':round(len(x)/SR,3),'z':int(q[0]) if len(q) else 0,'N':len(x),'c':'','s':'data:audio/mpeg;base64,'+base64.b64encode(mp3(x)).decode(),'sig':'R|piece'}
        seq.append(pk)
    for s,e,kind in cuts:
        if s>last: piece(fade(a[last:s],4) if last else a[last:s])
        seq.append('NAME:'+kind);last=e
    tail=a[last:];q=np.where(np.abs(tail)>0.003)[0]
    if len(q) and len(tail)>int(.05*SR): piece(tail[:q[-1]+int(.12*SR)])
    out[mk]={'sig':sig,'seq':seq}
    print(key,seq,flush=True)
    return seq
NPARTS={}
for key,val in Z[name].items():
    e=LEN[name][key];spk=e[0] if isinstance(e,tuple) else 'R'
    if isinstance(val,tuple): spk,val=val
    gen(key,spk,val)
    if spk=='R' and NAME in val: NPARTS[key]=gen_pieces(key,val)
json.dump(out,open(cache,'w'))
if REPORT: open(f'/tmp/zhreport_{name}.txt','w').write('\n'.join('\t'.join(map(str,r)) for r in REPORT))
clips={k2:dict({'d':v['d'],'c':v['c'],'s':v['s']},**{x:v[x] for x in ('z','N') if x in v},**({'v':v['sig'][0]} if v['sig'][0]!='R' else {}),**({'n':NPARTS[k2]} if k2 in NPARTS else {})) for k2,v in out.items() if not k2.startswith('_')}
os.makedirs(f'{ROOT}/zh',exist_ok=True)
open(f'{ROOT}/zh/{name}-audio.js','w').write(('window.QCLIPS=' if name=='quiz' else 'window.CLIPS=')+json.dumps(clips,separators=(',',':'),ensure_ascii=False)+';\n')
