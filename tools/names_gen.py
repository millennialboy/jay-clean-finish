# Rollie says each name in four sentence positions -> names/<kind>/<slug>.mp3 (+ names/index.json).
# Each name is said inside a short carrier sentence (namecut.CARRIERS) and cut out with the voice's
# own timings, so it carries the pitch and pace of that spot in a line.
# Usage: python3 names_gen.py [limit]   (pinyin names from pinyin.py, English from names-en.txt)
import sys,os,re,json,subprocess,io,time
from multiprocessing import Pool
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
OUT=os.path.join(HERE,'..','names');KINDS='smxf'
def mp3(a):
    import soundfile as sf
    b=io.BytesIO();sf.write(b,a,24000,format='WAV')
    return subprocess.run(['ffmpeg','-loglevel','error','-f','wav','-i','-','-ac','1','-ar','24000','-b:a','40k','-f','mp3','-'],input=b.getvalue(),capture_output=True).stdout
def work(item):
    slug,nph=item
    import namecut as N
    for k in KINDS:
        fn=f'{OUT}/{k}/{slug}.mp3'
        if os.path.exists(fn): continue
        a=N.name_clip(nph,k)
        if len(a)<240: return None
        open(fn,'wb').write(mp3(a))
    return slug
if __name__=='__main__':
    os.environ.setdefault('NC_THREADS','1')
    from pinyin import NAMES as PY,ipa
    import namecut as N0
    for k in KINDS: os.makedirs(f'{OUT}/{k}',exist_ok=True)
    en=open(os.path.join(HERE,'names-en.txt')).read().split()[:4000]
    items=[];seen=set()
    for n,is_py in [(n,True) for n in PY]+[(n,False) for n in en]:
        slug=re.sub(r'[^a-z]','',n.lower())
        if not slug or slug in seen: continue
        p=ipa(n) if is_py else N0.ph(n)
        if not p: continue
        seen.add(slug);items.append((slug,p))
    lim=int(sys.argv[1]) if len(sys.argv)>1 else 0
    items=items[:lim or None];t0=time.time();done=[]
    with Pool(4) as pool:
        for i,s in enumerate(pool.imap_unordered(work,items,chunksize=8)):
            if s: done.append(s)
            if i%200==0: print(i,len(items),round(time.time()-t0),flush=True)
    json.dump(sorted(done),open(f'{OUT}/index.json','w'),separators=(',',':'))
    print(len(done),'names',round(time.time()-t0,1),'s')
