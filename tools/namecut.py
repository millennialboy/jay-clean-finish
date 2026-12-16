# Cut a name out of a sentence using the voice model's own per-sound timings, so a child's
# name can be dropped into Rollie's lines with the intonation of the place it sits in.
# Uses a copy of kokoro-v1.0.onnx with the duration tensor exposed (see make_dur_model).
import numpy as np, onnxruntime as ort, os, re
from kokoro_onnx import Kokoro
HOP=600; SR=24000
MD='/home/user/tts'
def make_dur_model(src=f'{MD}/kokoro-v1.0.onnx',dst=f'{MD}/kokoro-dur.onnx'):
    if os.path.exists(dst): return dst
    import onnx
    m=onnx.load(src);m.graph.output.append(onnx.helper.make_tensor_value_info('/encoder/Round_output_0',onnx.TensorProto.FLOAT,None));onnx.save(m,dst);return dst
K=Kokoro(f'{MD}/kokoro-v1.0.onnx',f'{MD}/voices-v1.0.bin')
_o=ort.SessionOptions()
if os.environ.get('NC_THREADS'): _o.intra_op_num_threads=int(os.environ['NC_THREADS']);_o.inter_op_num_threads=1
S=ort.InferenceSession(make_dur_model(),_o,providers=['CPUExecutionProvider'])
_ST={}
def STYLE(v):   # loaded once into memory (the voices file is a zip; shared handles break under fork)
    if v not in _ST: _ST[v]=np.array(K.get_voice_style(v))
    return _ST[v]
STYLE('af_heart')
def ph(text): return K.tokenizer.phonemize(text,'en-us').strip()
def run(parts,voice='af_heart',speed=0.9):
    """parts: list of phoneme strings, joined with spaces. Returns audio, per-part (first,last+1) token
    indexes, the tokens and edge (token i of toks is heard from edge[i+1] to edge[i+2]; edge[1] = after the pad)."""
    toks=[];spans=[]
    for i,p in enumerate(parts):
        if i: toks+=K.tokenizer.tokenize(' ')
        t=K.tokenizer.tokenize(p);spans.append((len(toks),len(toks)+len(t)));toks+=t
    style=STYLE(voice)[len(toks)]
    a,d=S.run(None,{'tokens':np.array([[0,*toks,0]],dtype=np.int64),'style':style,'speed':np.array([speed],dtype=np.float32)})
    d=d.ravel().astype(int);edge=(np.concatenate([[0],np.cumsum(d)])*HOP).astype(int)
    return a.astype(np.float32),spans,toks,edge
# The voice starts each sound about 40 ms before its timing says (measured on s, m, g onsets), so every cut
# moves 50 ms earlier (a little spare). Without this a name lost its first sound and the piece before it kept Jay's "j".
LEAD=int(.05*SR)
def name_span(parts,i,kind,spans,toks,edge):
    """Samples (start,end) of the name in part i. A name that opens the line starts at 0 (the voice begins its
    first sound inside the lead-in); one before . ! ? keeps that mark's sound (the end of the name's own tone);
    Jay's stops before the z."""
    t0,t1=spans[i]
    if parts[i].endswith('z') and parts[i]=='dʒˈeɪz': t1=t0+len(K.tokenizer.tokenize('dʒˈeɪ'))
    elif kind in 'xf' and i+1<len(parts):
        m=re.match(r'[.!?]+',parts[i+1])
        if m: t1=spans[i+1][0]+len(m.group(0))
    return (0 if t0==0 else max(0,int(edge[t0+1])-LEAD)),max(0,int(edge[t1+1])-LEAD)
def fade(x,ms=8):
    n=min(len(x)//2,int(SR*ms/1000))
    if n>0: x=x.copy();x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    return x
# Where a name sits in a line, and a short sentence that says it with that intonation (picked by
# measuring pitch and length against the name said inside every real line; see tools/names_gen.py).
# (A name before a comma uses 's'; a possessive uses 'm' and keeps the line's own "'s" sound.)
CARRIERS={'s':"Jay is sitting.",'m':"Now Jay gets to pick.",'x':"You did it, Jay!",'f':"Nice work, Jay."}
def slot(pre,post,poss):
    if poss: return 'm'
    pre=pre.rstrip();nx=post.lstrip()[:1]
    if pre=='' or pre[-1] in '.!?:': return 's'
    if nx=='!': return 'x'
    if nx in '.?': return 'f'
    return 'm'
def poss_ph(n):
    last=n.rstrip('ˈˌː')[-1:]
    return n+('ɪz' if last in 'szʃʒ' or n.endswith(('tʃ','dʒ')) else 's' if last in 'ptkfθ' else 'z')
def split(text,name_ph):
    """Phoneme parts of a line with name_ph where Jay is. Returns parts, [(part index, kind)]."""
    segs=re.split(r"\b(Jay(?:'s)?)\b",text);parts=[];where=[]
    for i,sg in enumerate(segs):
        if i%2:
            poss=sg.endswith("'s");where.append((len(parts),slot(''.join(segs[:i]),''.join(segs[i+1:]),poss)))
            parts.append(poss_ph(name_ph) if poss else name_ph)
        elif sg.strip(): parts.append(ph(sg.strip()))
    return parts,where
def name_clip(name_ph,kind):
    parts,where=split(CARRIERS[kind],name_ph)
    a,spans,toks,edge=run(parts)
    a=a/max(1e-6,np.abs(a).max())*0.89
    i=where[0][0];s,e=name_span(parts,i,kind,spans,toks,edge);x=a[s:e]
    q=np.where(np.abs(x)>0.003)[0]
    if len(q): x=x[max(0,q[0]-int(.01*SR)):q[-1]+int(.02*SR)]
    return fade(x,3)
INV={v:k for k,v in K.tokenizer.vocab.items()}
def pad_pauses(a,toks,edge):
    """Longer breaths after sentence ends, a touch after commas (same feel as the whole-line clips).
    Returns new audio and a function mapping old sample positions to new ones."""
    ins=[]
    for i,t in enumerate(toks):
        c=INV.get(t,'')
        if i<len(toks)-2 and c in '.!?:': ins.append((int(edge[i+2]),0.38))
        elif i<len(toks)-2 and c==',': ins.append((int(edge[i+2]),0.1))
    out=[];last=0;shift=[]
    for pos,sec in ins:
        out.append(a[last:pos]);out.append(np.zeros(int(SR*sec),np.float32));last=pos;shift.append((pos,int(SR*sec)))
    out.append(a[last:])
    return np.concatenate(out),(lambda x,end=False:x+sum(n for p,n in shift if (p<x if end else p<=x)))
def line_pieces(text):
    """Say a line in one take with Jay in it, then cut Jay out. Returns [audio | ('NAME',kind), ...]."""
    parts,where=split(text,'dʒˈeɪ')
    a,spans,toks,edge=run(parts)
    a,mv=pad_pauses(a,toks,edge)
    a=a/max(1e-6,np.abs(a).max())*0.89
    out=[];last=0
    for i,kd in where:
        s,e=name_span(parts,i,kd,spans,toks,edge);s,e=mv(s),mv(e,True)
        if s>last: out.append(fade(a[last:s],4))
        out.append(('NAME',kd));last=e
    if last<len(a) and np.abs(a[last:]).max()>0.004: out.append(fade(a[last:],4))
    # trim the silence the voice leaves before the first and after the last word
    if not isinstance(out[0],tuple):
        i=np.where(np.abs(out[0])>0.004)[0];out[0]=out[0][max(0,i[0]-int(.03*SR)):]
    if not isinstance(out[-1],tuple):
        i=np.where(np.abs(out[-1])>0.004)[0];out[-1]=out[-1][:i[-1]+int(.12*SR)]
    return out
