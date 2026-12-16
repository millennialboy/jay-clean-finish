# Shared by zh_extract.py and zh_build.py: find the translatable pieces of an English page.
import re
from bs4 import BeautifulSoup, NavigableString, Comment, Doctype, Declaration, ProcessingInstruction, CData
BLOCK={'p','li','h1','h2','h3','h4','h5','td','th','figcaption','label','button','summary','dt','dd','title','option','caption','text','tspan','blockquote','legend'}
SKIP={'script','style','noscript'}
ATTRS=['alt','aria-label','placeholder','title','data-tip']
HAS=re.compile(r'[A-Za-z]{2,}')
def norm(s): return ' '.join(s.split())
def has_block_child(el):
    return any(getattr(c,'name',None) in BLOCK or getattr(c,'name',None) in ('div','ul','ol','table','section','nav','header','svg') for c in el.descendants if getattr(c,'name',None))
def units(soup):
    """yield (kind, node, key): kind 'html' = whole inner HTML of a block, 'text' = one text node, 'attr' = (el,name)."""
    seen=set()
    for t in soup.find_all(string=True):
        if isinstance(t,(Comment,Doctype,Declaration,ProcessingInstruction,CData)) or not HAS.search(t): continue
        if any(p.name in SKIP for p in t.parents): continue
        blk=None
        for p in t.parents:
            if p.name in BLOCK: blk=p;break
            if p.name in ('div','section','header','nav','body','ul','ol','table','tr','svg','g','details','figure','main','footer','html','article','aside','span','a','b','i','em','strong','small','label'):
                if p.name in ('span','a','b','i','em','strong','small','label'): continue
                break
        if blk is not None and not has_block_child(blk):
            if id(blk) in seen: continue
            seen.add(id(blk))
            key=norm(blk.decode_contents())
            if HAS.search(re.sub(r'<[^>]+>','',key)): yield ('html',blk,key)
        else:
            yield ('text',t,norm(str(t)))
    for el in soup.find_all(True):
        if any(p.name in SKIP for p in [el,*el.parents]): continue
        for a in ATTRS:
            v=el.get(a)
            if isinstance(v,str) and HAS.search(v): yield ('attr',(el,a),norm(v))
    m=soup.find('meta',attrs={'name':'description'})
    if m and m.get('content'): yield ('attr',(m,'content'),norm(m['content']))
