# Generate voice clips -> <lesson>-audio.js (window.CLIPS). Usage: python3 voices.py <lesson> [model_dir]
import sys,re,json,base64,subprocess,io,os
import numpy as np, soundfile as sf
sys.path.insert(0,os.path.dirname(__file__))
from scripts import L
from kokoro_onnx import Kokoro
name=sys.argv[1]; md=sys.argv[2] if len(sys.argv)>2 else '/home/user/tts'
k=Kokoro(f'{md}/kokoro-v1.0.onnx',f'{md}/voices-v1.0.bin')
V={'R':('af_heart',0.9),'S':('am_puck',0.95),'H':('am_michael',0.95)}
out={}
cache=f'/home/user/tts/cache_{name}.json'
old=json.load(open(cache)) if os.path.exists(cache) else {}
def trim(a,sr,th=0.01):
    idx=np.where(np.abs(a)>th)[0]
    if len(idx)==0: return a
    return a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.12*sr)]
REPORT=[]
HOP=240  # 10 ms at 24 kHz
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
# Words the voice misreads: spelled by sound for the voice only (captions keep the real spelling).
SOUNDS={r'\bwind down\b':'wined down'}
def say(text,voice,speed):
    for pat,rep in SOUNDS.items(): text=re.sub(pat,rep,text)
    a,sr=k.create(text,voice=voice,speed=speed,lang='en-us'); return trim(a,sr,0.004)
def build(text,voice,speed):
    # Pauses go ONLY where the voice already paused at a punctuation mark. Each sentence end is located
    # by timing each sentence on its own (accurate to ~0.2 s) and needs a real silence of >=0.12 s there;
    # gaps inside phrases or words ("favourite book", the t in "shut") are shorter and never touched.
    # If the voice ran two sentences together, the line is split there and the parts joined with a pause.
    sents=[x for x in re.split(r'(?<=[.!?:;])\s+',text.strip()) if x]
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
        for n_ in split: parts.append(' '.join(sents[st:n_+1]));st=n_+1
        parts.append(' '.join(sents[st:]))
        REPORT.append(('SPLIT',text,' || '.join(parts)))
        out=[]
        for i,pt in enumerate(parts):
            if i: out.append(np.zeros(int(24000*.45),dtype=np.float32))
            out.append(build(pt,voice,speed))
        return np.concatenate(out)
    # commas: lengthen a little, only at a real >=0.15 s gap near the comma's place within its sentence
    ins=[((g[0]+g[1])//2*HOP,.42) for g in found]
    bounds=[0]+[(g[0]+g[1])/2 for g in found]+[D]
    G=gaps_of(a,15);off=0
    for si,x in enumerate(sents):
        t0,t1=bounds[si],bounds[si+1]
        for m in re.finditer(r',(?=\s)',x):
            exp=t0+(t1-t0)*(m.start()+1)/len(x)
            c=[g for g in G if g not in found and abs((g[0]+g[1])/2-exp)<=max(20,.1*(t1-t0))]
            if c: g=max(c,key=lambda g:g[1]-g[0]);found.append(g);ins.append(((g[0]+g[1])//2*HOP,.12));REPORT.append(('comma',x[:m.start()+1]+'|'+x[m.start()+1:],g[1]-g[0]))
    for g in found[:len(sents)-1]: REPORT.append(('sent',text,g[1]-g[0]))
    out=[];last=0
    for mid,sec in sorted(ins):
        out.append(a[last:mid]);out.append(np.zeros(int(24000*sec),dtype=a.dtype));last=mid
    out.append(a[last:]);return np.concatenate(out)
def gen(key,spk,text):
    said=text
    for pat,rep in SOUNDS.items(): said=re.sub(pat,rep,said)
    sig=f'{spk}|{text}|aligned-pauses3'+('' if said==text else '|'+said)
    if key in old and old[key]['sig']==sig: out[key]=old[key]; return
    voice,speed=V[spk]
    # whole line in one take: natural pauses and intonation between sentences
    a=build(text,voice,speed); sr=24000
    a=a/max(1e-6,np.abs(a).max())*0.89
    buf=io.BytesIO(); sf.write(buf,a,sr,format='WAV')
    mp3=subprocess.run(['ffmpeg','-loglevel','error','-f','wav','-i','-','-ac','1','-ar','24000','-b:a','48k','-f','mp3','-'],input=buf.getvalue(),capture_output=True).stdout
    out[key]={'d':round(len(a)/sr,2),'c':text,'s':'data:audio/mpeg;base64,'+base64.b64encode(mp3).decode(),'sig':sig,'v':spk}
    print(key,out[key]['d'],flush=True)
# A line that says "Jay" is also said once more in one take and cut around Jay (tools/namecut.py), so the
# web page can drop the child's name into that gap with the same flow ('n' lists the pieces;
# 'NAME:<kind>' = the name said for that spot: s start, m middle, x before "!", f before "." or "?").
_NC=None
def gen_pieces(key,text):
    global _NC
    said=text
    for pat,rep in SOUNDS.items(): said=re.sub(pat,rep,said)
    sig=f'onetake3|{said}';seq=[];j=0
    mk='_n:'+key
    if mk in old and old[mk]['sig']==sig and all(k2 in old for k2 in old[mk]['seq'] if not k2.startswith('NAME')):
        out[mk]=old[mk]
        for k2 in old[mk]['seq']:
            if not k2.startswith('NAME'): out[k2]=old[k2]
        return old[mk]['seq']
    if _NC is None: import namecut as _m; _NC=_m
    for p in _NC.line_pieces(said):
        if isinstance(p,tuple): seq.append('NAME:'+p[1]);continue
        j+=1;pk=f'{key}~{j}'
        buf=io.BytesIO(); sf.write(buf,p,24000,format='WAV')
        mp3=subprocess.run(['ffmpeg','-loglevel','error','-f','wav','-i','-','-ac','1','-ar','24000','-b:a','48k','-f','mp3','-'],input=buf.getvalue(),capture_output=True).stdout
        q=np.where(np.abs(p)>0.002)[0]
        out[pk]={'d':round(len(p)/24000,3),'z':int(q[0]) if len(q) else 0,'N':len(p),'c':'','s':'data:audio/mpeg;base64,'+base64.b64encode(mp3).decode(),'sig':'R|piece'}
        seq.append(pk)
    out[mk]={'sig':sig,'seq':seq}
    print(key,seq,flush=True)
    return seq
NPARTS={}
for key,val in L[name].items():
    spk,text=(val if isinstance(val,tuple) else ('R',val))
    gen(key,spk,text)
    if spk=='R' and re.search(r'\bJay\b',text):
        NPARTS[key]=gen_pieces(key,text)
json.dump(out,open(cache,'w'))
open(f'/tmp/fix/report_{name}.txt','w').write('\n'.join('\t'.join(map(str,r)) for r in REPORT))
clips={k2:dict({'d':v['d'],'c':v['c'],'s':v['s']},**{x:v[x] for x in ('z','N') if x in v},**({'v':v['sig'][0]} if v['sig'][0] not in 'R' else {}),**({'n':NPARTS[k2]} if k2 in NPARTS else {})) for k2,v in out.items() if not k2.startswith('_')}
open(f'/home/user/repo/{name}-audio.js','w').write(('window.QCLIPS=' if name=='quiz' else 'window.CLIPS=')+json.dumps(clips,separators=(',',':'))+';\n')
