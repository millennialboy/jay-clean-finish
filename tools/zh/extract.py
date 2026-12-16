# List every English text piece of the site pages that has no Chinese yet -> tools/zh/todo.json
import sys,os,json,glob
sys.path.insert(0,os.path.dirname(__file__))
from units import units
from bs4 import BeautifulSoup
R=os.path.join(os.path.dirname(__file__),'..','..')
from build import tr
have={}
todo={};where={}
for f in sorted(glob.glob(f'{R}/*.html')):
    s=BeautifulSoup(open(f).read(),'html.parser')
    for kind,node,key in units(s):
        if tr(key) is None and key not in todo: todo[key]='';where[key]=os.path.basename(f)
json.dump(todo,open(f'{R}/tools/zh/todo.json','w'),ensure_ascii=False,indent=0)
print(len(todo),sum(len(k) for k in todo))
from collections import Counter;print(Counter(where.values()).most_common())
