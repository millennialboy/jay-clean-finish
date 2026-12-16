# Fit every name clip in zh/names/ to the pitch and loudness the voice really has at that spot in a line.
# The clips are said in carrier sentences (names_zh.py), but a name (above all an English one, which has no
# Mandarin tones) comes out several semitones higher and a little louder than 小杰 inside the real lines.
# Targets = median pitch / loudness of 小杰 cut from every real line, per spot (measured by tools/zh/names_fit.py
# --measure, which writes tools/zh/name-targets.json). Pitch is shifted with rubberband (formants kept), so the
# timbre stays 卷卷's. Usage: python3 tools/zh/names_fit.py [--measure] [slug,slug...]
import sys,os,io,json,subprocess,glob,re
import numpy as np
from multiprocessing import Pool
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(os.path.dirname(HERE))
NAMES=f'{ROOT}/zh/names';SR=24000;TARGETS=f'{HERE}/name-targets.json'
def f0(x):
    x=x-x.mean();n=len(x);ac=np.correlate(x,x,'full')[n-1:];lo,hi=int(SR/400),int(SR/80)
    if ac[0]<=0: return None
    k=lo+int(np.argmax(ac[lo:hi]));return (12*np.log2(SR/k/100),ac[k]/ac[0])
def stats(x):
    """(median loudness dB of voiced frames, median pitch in semitones re 100 Hz)"""
    w=int(.04*SR);fr=[x[i:i+w] for i in range(0,len(x)-w,w//2)]
    if not fr: return -99,None
    rms=np.array([np.sqrt(np.mean(f*f)) for f in fr]);v=rms>max(.02,rms.max()*.25)
    p=[q for q in (f0(f) for f,m in zip(fr,v) if m) if q];p=[a for a,c in p if c>.4]
    return float(20*np.log10(np.median(rms[v])+1e-9)) if v.any() else -99,float(np.median(p)) if p else None
def dec(raw):
    return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i','-','-ac','1','-ar',str(SR),'-f','f32le','-'],input=raw,capture_output=True).stdout,np.float32)
def run(a,af,fmt='f32le'):
    return subprocess.run(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af',af,'-ac','1','-ar','24000']+(['-f','f32le','-'] if fmt=='f32le' else ['-b:a','40k','-f','mp3','-']),input=a.astype(np.float32).tobytes(),capture_output=True).stdout
def fit(job):
    kind,slug,tgt=job;fn=f'{NAMES}/{kind}/{slug}.mp3'
    raw=open(fn,'rb').read();a=dec(raw)
    if len(a)<2400: return slug,0,0
    db,p=stats(a)
    st=0 if p is None else max(-8,min(8,tgt['f0']-p))
    if abs(st)>=.5:   # pitch only; the level is measured again afterwards (shifting changes it)
        b=np.frombuffer(run(a,f'rubberband=pitch={2**(st/12):.5f}:formant=preserved:transients=smooth'),np.float32)
        if len(b)>2400: a=b;db,_=stats(a)
        else: st=0
    gain=max(-9,min(9,tgt['db']-db))
    if abs(st)<.5 and abs(gain)<.7: return slug,0,0
    a=np.clip(a*10**(gain/20),-1,1)
    out=run(a,'anull','mp3')
    if len(out)>500: open(fn,'wb').write(out)
    return slug,st,gain
if __name__=='__main__':
    if '--measure' in sys.argv:
        sys.path.insert(0,HERE);sys.path.insert(0,os.path.dirname(HERE))
        sys.argv=['x','alarm'];src=open(f'{HERE}/voices_zh.py').read().split('NPARTS={}')[0]
        g={'__file__':f'{HERE}/voices_zh.py'};exec(src,g);import collections;by=collections.defaultdict(list)
        from scripts_zh import Z
        for les in Z:
            for key,val in Z[les].items():
                spk='R'
                if isinstance(val,tuple): spk,val=val
                if spk!='R' or g['NAME'] not in val: continue
                a,p,pos=g['take'](val,*g['V']['R']);a=a/max(1e-6,np.abs(a).max())*0.89;sp=g['syllable_spans'](val,p)
                for m in re.finditer(g['NAME'],val):
                    t0=sp[m.start()][0];t1=sp[m.end()-1][1];s=0 if not g['HAN'].search(val[:m.start()]) else pos(t0);e=pos(t1,True)
                    d,q=stats(a[s:e])
                    if q is not None: by[g['slot'](val[:m.start()],val[m.end():])].append((d,q))
        json.dump({k:{'db':float(np.median([x[0] for x in v])),'f0':float(np.median([x[1] for x in v])),'n':len(v)} for k,v in by.items()},open(TARGETS,'w'),indent=1);print(open(TARGETS).read());sys.exit()
    T=json.load(open(TARGETS));only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
    jobs=[(k,s[:-4],T[k]) for k in 'smxf' for s in sorted(os.listdir(f'{NAMES}/{k}')) if s.endswith('.mp3') and (not only or s[:-4] in only)]
    with Pool(4) as pool:
        n=0
        for i,(slug,st,gain) in enumerate(pool.imap_unordered(fit,jobs,chunksize=16)):
            n+=st!=0 or gain!=0
            if i%1000==0: print(i,len(jobs),n,flush=True)
    print('fitted',n,'of',len(jobs))
