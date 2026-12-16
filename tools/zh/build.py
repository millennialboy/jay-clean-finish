# Build the Simplified Chinese site in zh/ from the English pages, and add the language switch to both.
# Run from the repo root after any English page is rebuilt:  python3 tools/zh/build.py
#  - page words: tools/zh/pages.json (English piece -> Chinese), pieces found by tools/zh/units.py
#  - cartoon words (drawn in the SVG, scene names, quiz answers): tools/zh/cartoon.tsv -> zh/i18n.js
#  - voice and captions: zh/<lesson>-audio.js from tools/zh/voices_zh.py
# English pieces with no Chinese yet are listed (and stay English) so nothing is silently lost:
# run tools/zh/extract.py to get them in tools/zh/todo.json.
import os,re,sys,json,glob,html
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from units import units
from bs4 import BeautifulSoup
R=os.path.dirname(os.path.dirname(HERE));Z=f'{R}/zh'
os.makedirs(Z,exist_ok=True)
PAGES=json.load(open(f'{HERE}/pages.json',encoding='utf-8'))
DAYS=dict(zip('Mon Tue Wed Thu Fri Sat Sun'.split(),'周一 周二 周三 周四 周五 周六 周日'.split()))
PATTERNS=[(r'^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) trip (\d+)$',lambda m:f'{DAYS[m[1]]}第{m[2]}次')]
def tr(key):
    if key in PAGES: return PAGES[key]
    for p,f in PATTERNS:
        m=re.match(p,key)
        if m: return f(m)
    return None
FONT='Lexend,"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans SC","Noto Sans CJK SC","Source Han Sans SC","WenQuanYi Micro Hei",sans-serif'
ZH_CSS=f'''body,button,input,select,textarea{{font-family:{FONT}}}
body{{word-break:normal;line-break:strict}}
'''
SW_CSS='''.langsw{display:inline-flex;align-items:center;gap:4px;justify-content:center;min-width:92px;box-sizing:border-box;text-decoration:none;font-weight:700;font-size:15px;min-height:40px;padding:5px 14px;border-radius:999px;border:2px solid var(--line,#cfe0e4);background:var(--panel,#fff);color:var(--ink,#11313a)}
.langsw.float{position:absolute;top:10px;right:12px;z-index:30}
@media (max-width:760px){body{padding-top:44px}.langsw.float{top:6px}}
body.fsopen .langsw{display:none}
@media print{.langsw{display:none}}
'''
# Chinese for strings inside the pages' own scripts (and personal.js): exact code fragments -> replacement
JS=[
 # progress page
 ("toLocaleDateString('en-GB'","toLocaleDateString('zh-CN'"),
 ("""nm()+"'s stars":'My stars'""","""nm()+'的星星':'我的星星'"""),
 ("""off===0?'This week':off===-1?'Last week':'Week of '+fmt(JP.dayKey(w.start))""","""off===0?'本周':off===-1?'上周':fmt(JP.dayKey(w.start))+' 那一周'"""),
 ("""off===0?'stars this week':'stars that week'""","""off===0?'本周星星':'那一周的星星'"""),
 ("""'Goal reached! '+g+' stars. Well done!':(g-w.total)+' more star'+(g-w.total>1?'s':'')+' to reach the goal of '+g+'.'""","""'达到目标了！'+g+'颗星星。真棒！':'再得'+(g-w.total)+'颗星星，就能达到'+g+'颗的目标。'"""),
 ("""[[tw.total,'stars this week'],[lw.total,'stars last week'],[allStars(),'stars in all'],[watched+' of '+all.length,'cartoons watched to the end'],[tries?Math.round(ft/tries*100)+'%':'–','questions right on the first tap'],[tw.days.filter(d=>d.n).length+' of 7','days with stars this week']]""",
  """[[tw.total,'本周星星'],[lw.total,'上周星星'],[allStars(),'全部星星'],[watched+' / '+all.length,'看完的动画'],[tries?Math.round(ft/tries*100)+'%':'–','第一次就答对的问题'],[tw.days.filter(d=>d.n).length+' / 7','本周有星星的天数']]"""),
 ("""return s.name+', part '+(i+1)+': '+s.parts[i].t""","""return s.name+'，第'+(i+1)+'集：'+s.parts[i].t"""),
 ("""r.t||'Question'""","""r.t||'问题'"""),
 ("""Right on the first tap ${r.ft} of ${r.n} time${r.n>1?'s':''}${r.wr?' · '+r.wr+' wrong tap'+(r.wr>1?'s':''):''}${r.sk?' · skipped '+r.sk+'×':''} · last ${fmt(r.last)}""",
  """第一次就答对 ${r.ft}/${r.n} 次${r.wr?' · 点错 '+r.wr+' 次':''}${r.sk?' · 跳过 '+r.sk+' 次':''} · 最近 ${fmt(r.last)}"""),
 ("""'None right now. Every question answered so far was right on the first tap.':'No questions answered yet.'""","""'现在没有。到目前为止，每个问题第一次就答对了。':'还没有回答过问题。'"""),
 ("""'Try a new part, or turn the questions back on if they are off.':'Watch a cartoon with "Questions on" and tap the pictures when Rollie asks.'""","""'试试新的一集；如果关掉了问题，可以重新打开。':'在“问题：开”的状态下看一部动画，卷卷提问时点图片。'"""),
 ("""`<span class="chip y">Watched ${l.w}×</span>`:!l&&L[p.id]?'<span class="chip y">Watched</span>':l?'<span class="chip s">Started</span>':'<span class="chip">Not yet</span>'""",
  """`<span class="chip y">看完 ${l.w} 次</span>`:!l&&L[p.id]?'<span class="chip y">看完了</span>':l?'<span class="chip s">看过一部分</span>':'<span class="chip">还没看</span>'"""),
 ("""bits.push(l.s+' stars')""","""bits.push(l.s+' 颗星星')"""),
 ("""bits.push('questions right first time '+qf+' of '+qn)""","""bits.push('第一次答对 '+qf+'/'+qn)"""),
 ("""bits.push('steps game done '+og.n+'×'+(og.best===0?', no mistakes':''))""","""bits.push('排序游戏完成 '+og.n+' 次'+(og.best===0?'，没有出错':''))"""),
 ("""bits.push('last '+fmt(l.last))""","""bits.push('最近 '+fmt(l.last))"""),
 ("""<b>Part ${i+1}: ${esc(withName(p.t))}</b>""","""<b>第${i+1}集：${esc(withName(p.t))}</b>"""),
 ("""bits.join(' · ')||'Nothing yet'""","""bits.join(' · ')||'还没有'"""),
 ("""textContent='Saved';setTimeout(()=>$('goalSet').textContent='Save goal'""","""textContent='保存好了';setTimeout(()=>$('goalSet').textContent='保存目标'"""),
 ("""'Tap again to clear everything'""","""'再点一次，全部清除'"""),
 ("""'This removes all stars and progress on this device. The name and recording are kept.'""","""'这会清除这台设备上的所有星星和进展。名字和录音会保留。'"""),
 ("""'Clear all stars and progress'""","""'清除所有星星和进展'"""),
 ("""'Cleared.'""","""'已清除。'"""),
 ("""s.replace(/\\bJay\\b/g,nm())""","""s.replace(/小杰/g,nm())"""),
 ('title="${d.n} stars"','title="${d.n} 颗星星"'),
 # star chart
 ("""`${all} stars! Prize time!`:`${all} of ${g} stars`""","""`${all}颗星星！可以领奖品啦！`:`${all} / ${g} 颗星星`"""),
 # install help
 ("""'To install: tap ··· at the top right, choose "Open in browser", then tap Install app.'""","""'安装方法：点右上角的 ···，选择“在浏览器中打开”，再点“安装应用”。'"""),
 ("""'Installed! Open "Jay" from your home screen.'""","""'安装好了！从手机桌面打开“Jay”。'"""),
 ("""'Tap the Share button (square with an arrow), then "Add to Home Screen".'""","""'点“分享”按钮（带箭头的方框），再点“添加到主屏幕”。'"""),
 ("""'Open the browser menu (⋮) and choose "Install app" or "Add to Home screen".'""","""'打开浏览器菜单（⋮），选择“安装应用”或“添加到主屏幕”。'"""),
 ("""register('sw.js')""","""register('../sw.js')"""),
]
PJS=[  # personal.js, Chinese copy in zh/. 卷卷 says the name from her own library (zh/names/, tools/zh/names_zh.py);
       # a parent's recording (saved on the English pages, same storage) is never played here.
 ("""const listeners=[];""","""const listeners=[];
// a name typed in Chinese characters is matched by its pinyin (明明 -> mingming), from tools/zh/hanzi-map.json
const HZ={};Object.entries(HZMAP).forEach(([p,cs])=>{for(const c of cs)HZ[c]=p});const HZRE=/[\\u4e00-\\u9fff]/;"""),
 ("""slug:n=>(n||'').toLowerCase().normalize('NFD').replace(/[^a-z]/g,''),""","""slug:n=>{n=n||'';if(HZRE.test(n))n=[...n].map(c=>HZ[c]||c).join('');return n.toLowerCase().normalize('NFD').replace(/[^a-z]/g,'')},
 // which library name to use: the whole name, else without a surname (王浩然 -> haoran), else the first word
 async key(n){n=(n||'').trim();if(!P._idx)P._idx=fetch('names/index.json').then(r=>r.ok?r.json():[]).then(a=>new Set(a)).catch(()=>new Set());const ix=await P._idx;
  const ch=[...n],c=[P.slug(n)];if(HZRE.test(n)&&ch.length>1)c.push(P.slug(ch.slice(1).join('')));c.push(P.slug(n.split(/\\s+/)[0]));return c.find(x=>x&&ix.has(x))||''},"""),
 ("""async rollieHas(n){const sl=P.slug(n);if(!sl)return false;if(!P._idx)P._idx=fetch('names/index.json').then(r=>r.ok?r.json():[]).then(a=>new Set(a)).catch(()=>new Set());return(await P._idx).has(sl)},""","""async rollieHas(n){return!!(await P.key(n))},"""),
 ("""const r=await fetch('names/'+kind+'/'+P.slug(n)+'.mp3')""","""const r=await fetch('names/'+kind+'/'+(await P.key(n))+'.mp3')"""),
 ("""async audio(){const r=await P.rollieAll();if(r)return{kinds:r,rollie:true};const w=await P.recording();return w?{buf:w,rollie:false}:null},""","""async audio(){const r=await P.rollieAll();return r?{kinds:r,rollie:true}:null},"""),
 ("""lib.textContent='Rollie knows this name and will say it in her own voice.'""","""lib.textContent='卷卷会用她自己的声音说这个名字。按“听卷卷说”听一听。'"""),
 ("""lib.textContent='Rollie doesn\\'t know "'+n+'" yet. Try another spelling, or record the name yourself below.';if(own)own.open=true""","""lib.textContent='卷卷还不会说“'+n+'”。屏幕上会显示这个名字，卷卷说话时还是说“小杰”。可以试试拼音或英文拼写，比如 Mingming。'"""),
 ("""play.hidden=del.hidden=!a;""","""play.hidden=del.hidden=!a;go.hidden=true;if(own)own.hidden=!a;"""),
 ("""a?'Record again':'Record the name'""","""a?'重新录':'录下名字'"""),
 ("""say("This browser can't record sound. The typed name still shows on screen. To record, open the page in Safari or Chrome.")""","""say('')"""),
 ("""say('Recording deleted.')""","""say('录音已删除。')"""),
 ("""say('The microphone is blocked. Allow the microphone for this page, then try again.')""","""say('麦克风被禁止了。请允许这个页面使用麦克风，然后再试一次。')"""),
 ("""say("This browser can't record sound.")""","""say('这个浏览器不能录音。')"""),
 ("""say('Checking...')""","""say('正在检查……')"""),
 ("""say("I couldn't hear a name. Hold the phone closer and try again.")""","""say('没有听到名字。请把手机拿近一点，再试一次。')"""),
 ("""say(lib.textContent.startsWith('Rollie knows')?'Saved. Rollie knows this name, so she will use her own voice; your recording is the backup.':'Saved! Press Play to hear it. Rollie will use it in the cartoons.')""","""say('保存好了！按“播放”听一听。动画里卷卷说到“小杰”的地方，会换成这段录音。')"""),
 ("""say("Sorry, that didn't work in this browser. Try Safari or Chrome.")""","""say('抱歉，这个浏览器不行。请试试 Safari 或 Chrome。')"""),
 ("""say('Say the name now, clearly, once...')""","""say('现在清楚地说一遍名字……')"""),
 ("""/\\bJay\\b/.test(t.nodeValue)""","""/小杰/.test(t.nodeValue)"""),
 ("""if(/\\bJay\\b/.test(document.title))""","""if(/小杰/.test(document.title))"""),
 ("""v.replace(/\\bJay\\b/g,n)""","""v.replace(/小杰/g,n)"""),
]
# Words the engine writes on lesson pages (controls, quiz, games)
UI={'Colour':'颜色','Watch':'观看','Watch again':'再看一遍','Play':'播放','Pause':'暂停','Exit':'退出','Full screen':'全屏','Music on':'音乐：开','Music off':'音乐：关',
    'Intro':'开始','Done':'完成','Step {a} of {b}':'第{a}步，共{b}步','Your turn':'轮到你了',', ':'，','!':'！','Hear the question again':'再听一遍问题','Skip':'跳过',
    'Questions on':'问题：开','Questions off':'问题：关','Put the steps in order':'把步骤排好顺序','Tap the pictures in order. What does Jay do first?':'按顺序点图片。小杰先做什么？',
    'Play again':'再玩一次','All in order':'全部排对了','! 3 stars!':'！三颗星！','Yes':'对啦','! Step {a}. What comes next?':'！第{a}步。下一步是什么？',
    'Not that one yet. Which step is number {a}?':'还不是这个。第{a}步是哪一张？','Yes! After "{a}" comes "{b}". Star!':'对啦！“{a}”之后是“{b}”。得一颗星星！',
    'Not yet. Look again: what does Jay do right after "{a}"?':'还不对。再看看：“{a}”之后，小杰马上做什么？',
    # wiping.js: the "Clean, or wipe again?" practice under the cartoon
    'Yes! White paper means clean. Star!':'对啦！纸是白的，就是干净了。得一颗星星！','Yes! Even a little brown means wipe again. Star!':'对啦！只要有一点咖啡色，就要再擦一次。得一颗星星！',
    'Yes! Brown means wipe again. Star!':'对啦！有咖啡色，就要再擦一次。得一颗星星！','Look again. The paper is white, so it is clean.':'再看一看。纸是白的，所以已经干净了。',
    'Look again. I see brown, so wipe again.':'再看一看。我看到咖啡色了，所以要再擦一次。'}
# drawn words that change while a scene plays (regex on the English, JS replacement string)
RE=[[r'^(\d+) of 10 stars$','10颗星星有了$1颗']]
def i18n_js():
    t={}
    for l in open(f'{HERE}/cartoon.tsv',encoding='utf-8'):
        if l.strip(): a,b=l.rstrip('\n').split('\t');t[a]=b
    return 'window.I18N='+json.dumps({'lang':'zh-CN','jay':'小杰','t':t,'ui':UI,'re':RE},ensure_ascii=False,separators=(',',':'))+';\n'
LOCAL={'i18n.js','personal.js','quiz-audio.js'}|{os.path.basename(f) for f in glob.glob(f'{Z}/*-audio.js')}
def rel(v,tag):
    """an English page's link, as seen from zh/"""
    if not v or v.startswith(('#','http:','https:','data:','mailto:','tel:','javascript:','//','/')): return v
    path=v.split('#')[0].split('?')[0]
    if path in ('','./'): return v
    if path.endswith('.html') and os.path.exists(f'{R}/{path}'): return v   # Chinese page of the same name
    if path in LOCAL or os.path.exists(f'{Z}/{path}'): return v   # a Chinese copy exists (audio, thumbnails)
    return '../'+v
def fix_css(s): return re.sub(r'url\((?![\'"]?(?:data:|https?:|/))([\'"]?)([^)\'"]+)\1\)',lambda m:f'url({m[1]}../{m[2]}{m[1]})',s)
def switch(soup,href,label,lang):
    a=soup.new_tag('a',href=href,attrs={'class':'langsw','hreflang':lang,'lang':lang});a.string=label
    a['class']='langsw float';soup.body.insert(0,a)   # top right corner on every page, like the landing page
    st=soup.new_tag('style');st.string=SW_CSS;soup.head.append(st)
def english_switch(f):
    """add (or refresh) the 中文 link on an English page"""
    s=open(f,encoding='utf-8').read();name=os.path.basename(f)
    s=re.sub(r'\n?<a class="langsw[^"]*"[^>]*>中文</a>','',s);s=re.sub(r'<style>\.langsw\{.*?</style>\n?','',s,flags=re.S)
    # keep the file's original bytes: only insert the link and its style
    css=f'<style>{SW_CSS}</style>'
    link=f'<a class="langsw float" href="zh/{name}" hreflang="zh-CN" lang="zh-CN">中文</a>'   # top right on every page
    i=s.index('<body');j=s.index('>',i)+1;s=s[:j]+'\n'+link+s[j:]
    s=s.replace('</head>',css+'\n</head>',1)
    open(f,'w',encoding='utf-8').write(s)
MISSING={}
def build(f):
    name=os.path.basename(f)
    s=open(f,encoding='utf-8').read()
    s=re.sub(r'<a class="langsw[^"]*"[^>]*>中文</a>','',s);s=re.sub(r'<style>\.langsw\{.*?</style>\n?','',s,flags=re.S)
    soup=BeautifulSoup(s,'html.parser')
    for kind,node,key in list(units(soup)):
        z=tr(key)
        if z is None: MISSING.setdefault(key,name);continue
        if kind=='html':
            node.clear()
            for c in list(BeautifulSoup(z,'html.parser').contents): node.append(c)
        elif kind=='text':
            raw=str(node);lead=raw[:len(raw)-len(raw.lstrip())];trail=raw[len(raw.rstrip()):]
            node.replace_with(lead+z+trail)
        else:
            el,a=node;el[a]=z
    soup.html['lang']='zh-CN'
    for el in soup.find_all(['script','img','link','a','source','iframe']):
        for a in ('src','href'):
            if el.get(a): el[a]=rel(el[a],el.name)
    for st in soup.find_all('style'):
        if st.string: st.string=fix_css(st.string)
    for el in soup.find_all(style=True): el['style']=fix_css(el['style'])
    for sc in soup.find_all('script'):
        if sc.string:
            t=sc.string
            for a,b in JS: t=t.replace(a,b)
            # lesson and series names in page data (progress page): "name": "Going on my own", "t": "Body alarm"
            t=re.sub(r'"(name|t)": "((?:[^"\\]|\\.)*)"',lambda m:f'"{m[1]}": "{PAGES.get(json.loads(chr(34)+m[2]+chr(34)),json.loads(chr(34)+m[2]+chr(34)))}"' if PAGES.get(json.loads(chr(34)+m[2]+chr(34))) else m[0],t)
            sc.string=t
    # lesson pages: the words in the cartoon come from i18n.js, loaded before everything else
    first=soup.find('script',src=True)
    if first is not None:
        i=soup.new_tag('script',src='i18n.js');first.insert_before(i)
    st=soup.new_tag('style');st.string=ZH_CSS;soup.head.append(st)
    switch(soup,f'../{name}','English','en')
    m=soup.find('meta',attrs={'name':'apple-mobile-web-app-title'})
    out=str(soup)
    out=out.replace('Jay & Rollie','小杰和卷卷')
    open(f'{Z}/{name}','w',encoding='utf-8').write(out)
if __name__=='__main__':
    open(f'{Z}/i18n.js','w',encoding='utf-8').write(i18n_js())
    p=open(f'{R}/personal.js',encoding='utf-8').read()
    for a,b in PJS:
        assert a in p,('personal.js changed:',a[:60]);p=p.replace(a,b)
    p=p.replace('HZMAP',open(f'{HERE}/hanzi-map.json',encoding='utf-8').read().strip())
    open(f'{Z}/personal.js','w',encoding='utf-8').write(p)
    pages=sorted(glob.glob(f'{R}/*.html'))
    for f in pages:
        build(f);english_switch(f)
    # every script fragment must have matched somewhere, or the page code changed
    alltxt=''.join(open(f,encoding='utf-8').read() for f in pages)
    for a,b in JS:
        if a not in alltxt: print('JS fragment not found:',a[:70])
    print(len(pages),'pages ->',Z)
    if MISSING:
        print(len(MISSING),'pieces still in English:')
        for k,v in list(MISSING.items())[:40]: print(' ',v,'|',k[:100])
