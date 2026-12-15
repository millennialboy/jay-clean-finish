# Generate voice clips -> <lesson>-audio.js (window.CLIPS). Usage: python3 voices.py <lesson> [model_dir]
import sys,re,json,base64,subprocess,io,os
import numpy as np, soundfile as sf
sys.path.insert(0,os.path.dirname(__file__))
from scripts import L
from kokoro_onnx import Kokoro
name=sys.argv[1]; md=sys.argv[2] if len(sys.argv)>2 else '/home/user/tts'
k=Kokoro(f'{md}/kokoro-v1.0.onnx',f'{md}/voices-v1.0.bin')
V={'R':('af_heart',0.95),'S':('am_puck',1.0)}
out={}
cache=f'/home/user/tts/cache_{name}.json'
old=json.load(open(cache)) if os.path.exists(cache) else {}
def trim(a,sr,th=0.01):
    idx=np.where(np.abs(a)>th)[0]
    if len(idx)==0: return a
    return a[max(0,idx[0]-int(.03*sr)):idx[-1]+int(.08*sr)]
for key,val in L[name].items():
    spk,text=(val if isinstance(val,tuple) else ('R',val))
    sig=f'{spk}|{text}'
    if key in old and old[key]['sig']==sig: out[key]=old[key]; continue
    voice,speed=V[spk]
    parts=[p for p in re.split(r'(?<=[.!?:])\s+',text) if p]
    pcs=[];sr=24000
    for p in parts:
        s,sr=k.create(p,voice=voice,speed=speed,lang='en-us'); pcs.append(trim(s,sr)); pcs.append(np.zeros(int(.3*sr),dtype=np.float32))
    a=np.concatenate(pcs[:-1]) if len(pcs)>1 else pcs[0]
    a=a/max(1e-6,np.abs(a).max())*0.89
    buf=io.BytesIO(); sf.write(buf,a,sr,format='WAV'); 
    mp3=subprocess.run(['ffmpeg','-loglevel','error','-f','wav','-i','-','-ac','1','-ar','24000','-b:a','48k','-f','mp3','-'],input=buf.getvalue(),capture_output=True).stdout
    out[key]={'d':round(len(a)/sr,2),'c':text,'s':'data:audio/mpeg;base64,'+base64.b64encode(mp3).decode(),'sig':sig,'v':spk}
    print(key,out[key]['d'],flush=True)
json.dump(out,open(cache,'w'))
clips={k2:dict({'d':v['d'],'c':v['c'],'s':v['s']},**({'v':'S'} if v['sig'].startswith('S|') else {})) for k2,v in out.items()}
open(f'/home/user/repo/{name}-audio.js','w').write('window.CLIPS='+json.dumps(clips,separators=(',',':'))+';\n')
