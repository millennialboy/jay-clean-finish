# Generate voice clips -> <lesson>-audio.js (window.CLIPS). Usage: python3 voices.py <lesson> [model_dir]
import sys,re,json,base64,subprocess,io,os
import numpy as np, soundfile as sf
sys.path.insert(0,os.path.dirname(__file__))
from scripts import L
from kokoro_onnx import Kokoro
name=sys.argv[1]; md=sys.argv[2] if len(sys.argv)>2 else '/home/user/tts'
k=Kokoro(f'{md}/kokoro-v1.0.onnx',f'{md}/voices-v1.0.bin')
V={'R':('af_heart',0.9),'S':('am_puck',0.95)}
out={}
cache=f'/home/user/tts/cache_{name}.json'
old=json.load(open(cache)) if os.path.exists(cache) else {}
def trim(a,sr,th=0.01):
    idx=np.where(np.abs(a)>th)[0]
    if len(idx)==0: return a
    return a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.12*sr)]
def stretch_pauses(a,sr,text):
    # Lengthen the natural gaps at sentence ends (and a little at commas) by inserting silence
    # in the middle of each already-silent gap, so there are no clicks or joins.
    n_sent=len([p for p in re.split(r'(?<=[.!?:])\s+',text.strip()) if p])-1
    n_comma=text.count(',')
    if n_sent+n_comma<=0: return a
    hop=int(sr*.01);e=np.array([np.sqrt(np.mean(a[i:i+hop]**2)) for i in range(0,len(a)-hop,hop)])
    quiet=e<max(.004,e.max()*.03)
    gaps=[];i=0
    while i<len(quiet):
        if quiet[i]:
            j=i
            while j<len(quiet) and quiet[j]: j+=1
            if i>5 and j<len(quiet)-5 and j-i>=4: gaps.append((j-i,i,j))
            i=j
        else: i+=1
    gaps.sort(reverse=True)
    pick=gaps[:n_sent+n_comma]
    longest=set(g[1] for g in gaps[:n_sent])
    out=[];last=0
    for L_,i,j in sorted(pick,key=lambda g:g[1]):
        mid=((i+j)//2)*hop
        out.append(a[last:mid]);out.append(np.zeros(int(sr*(.42 if i in longest else .12)),dtype=a.dtype));last=mid
    out.append(a[last:]);return np.concatenate(out)
for key,val in L[name].items():
    spk,text=(val if isinstance(val,tuple) else ('R',val))
    sig=f'{spk}|{text}|whole-pauses'
    if key in old and old[key]['sig']==sig: out[key]=old[key]; continue
    voice,speed=V[spk]
    # whole line in one take: natural pauses and intonation between sentences
    a,sr=k.create(text,voice=voice,speed=speed,lang='en-us'); a=trim(a,sr,0.004)
    a=stretch_pauses(a,sr,text)
    a=a/max(1e-6,np.abs(a).max())*0.89
    buf=io.BytesIO(); sf.write(buf,a,sr,format='WAV'); 
    mp3=subprocess.run(['ffmpeg','-loglevel','error','-f','wav','-i','-','-ac','1','-ar','24000','-b:a','48k','-f','mp3','-'],input=buf.getvalue(),capture_output=True).stdout
    out[key]={'d':round(len(a)/sr,2),'c':text,'s':'data:audio/mpeg;base64,'+base64.b64encode(mp3).decode(),'sig':sig,'v':spk}
    print(key,out[key]['d'],flush=True)
json.dump(out,open(cache,'w'))
clips={k2:dict({'d':v['d'],'c':v['c'],'s':v['s']},**({'v':'S'} if v['sig'].startswith('S|') else {})) for k2,v in out.items()}
open(f'/home/user/repo/{name}-audio.js','w').write('window.CLIPS='+json.dumps(clips,separators=(',',':'))+';\n')
