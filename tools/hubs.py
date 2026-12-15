# Builds index.html (all series), routine.html and own.html (series hubs), own-plan.html and own-chart.html.
import re,html,sys,os
sys.path.insert(0,os.path.dirname(__file__))
from page import PARTS,OWN,css,EXTRA_CSS,series
src=open('wiping.html').read()
inst=re.search(r'(<script>\n\(function\(\)\{const b=document.getElementById\(\'inst\'\).*?</script>)',src,re.S).group(1)
HEAD='''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<style>@font-face{{font-family:Lexend;font-style:normal;font-weight:400 800;font-display:swap;src:url(fonts/lexend.woff2) format('woff2')}}</style>
<link rel="manifest" href="manifest.webmanifest">
<meta name="theme-color" content="#0f2a30">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Jay">
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" href="icon-192.png">
<style>
'''+css.replace('{','{{').replace('}','}}')+EXTRA_CSS.replace('{','{{').replace('}','}}')+'''
.cards{{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:18px;margin-top:20px}}
.cards.big{{grid-template-columns:repeat(auto-fill,minmax(320px,1fr))}}
.card{{display:flex;flex-direction:column;background:var(--panel);border-radius:22px;overflow:hidden;text-decoration:none;color:var(--ink);box-shadow:0 10px 30px rgba(10,40,45,.12);border:3px solid transparent;transition:transform .2s}}
.card:hover{{transform:translateY(-3px);border-color:var(--accent)}}
.card:focus-visible{{outline:3px solid var(--accent);outline-offset:3px}}
.card img{{display:block;width:100%;height:auto;aspect-ratio:16/9}}
.ct{{padding:14px 18px 18px}}.ct h2{{font-size:26px;margin:4px 0 4px}}.ct p{{margin:0;color:var(--soft)}}
.no{{display:inline-block;background:var(--accent);color:#fff;font-weight:800;font-size:14px;padding:2px 10px;border-radius:8px}}
.no.alt{{background:#2563eb}}
.done{{display:inline-block;margin-top:10px;color:#fff;background:var(--ok);font-weight:700;font-size:14px;padding:2px 10px;border-radius:8px}}
.done[hidden]{{display:none}}
{extra}
</style>
</head>
<body>
'''
TAIL='''<script>try{{const d=JSON.parse(localStorage.getItem('jay-done')||'{{}}');document.querySelectorAll('.card[data-id]').forEach(c=>{{if(d[c.dataset.id])c.querySelector('.done').hidden=false}})}}catch(e){{}}</script>
<script>if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{{}})</script>
'''+inst.replace('{','{{').replace('}','}}')+'''
</body>
</html>
'''
def card(href,img,tag,title,desc,did=None,alt=False):
    return f'''<a class="card" href="{href}"{f' data-id="{did}"' if did else ''}><img src="thumbs/{img}.jpg" alt="" width="800" height="450" loading="lazy"><div class="ct"><span class="no{' alt' if alt else ''}">{tag}</span><h2>{title}</h2><p>{desc}</p>{'<span class="done" hidden>Watched ✓</span>' if did else ''}</div></a>'''
def write(fn,title,desc,body,extra=''):
    open(fn,'w').write(HEAD.format(title=html.escape(title),desc=html.escape(desc),extra=extra)+body+TAIL.format())
INSTALL='''<button id="inst" hidden style="background:var(--accent);color:#fff;margin:0 0 12px">Install app</button>
<div id="instTip" hidden style="background:var(--panel);border-radius:14px;padding:10px 14px;margin:0 0 12px;font-weight:600"></div>'''

# landing
write('index.html',"Jay & Rollie toilet lessons","Cartoon lessons that teach toileting step by step, with Jay and Rollie the talking toilet roll.",f'''<header class="band"><div class="wrap">
<h1>Jay &amp; Rollie toilet lessons</h1>
{INSTALL}
<p>Short cartoons with Jay and Rollie, the talking toilet roll, that teach toileting one small step at a time. Turn the sound on and pick a series.</p>
<div class="cards big">
{card('routine.html','wiping','5 cartoons',"Jay's toilet routine","The whole routine, from noticing the body signal to washing hands.")}
{card('own.html','buzzer','2 cartoons + plan + chart','Going on my own','Going to the toilet by himself, when the buzzer says or his body tells him, and staying dry.',alt=True)}
</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <div class="cols"><div><ul>
  <li><b>Toilet routine</b> teaches what to do once he is in the bathroom.</li>
  <li><b>Going on my own</b> teaches him to get there by himself, on time. Start it alongside the routine if accidents are the main problem.</li>
 </ul></div><div><ul>
  <li>Stars are shared across all lessons and saved on this device.</li>
  <li>Each cartoon also comes as an MP4 video for sharing.</li>
 </ul></div></div>
</div></section>
''')

# routine hub
cards=''.join(card(f'{pid}.html',pid,f'Part {i}',t,d,did=pid) for i,(pid,t,d) in enumerate(PARTS,1))
write('routine.html',"Jay's toilet routine","A five-part cartoon series that teaches the whole toilet routine, step by step.",f'''<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a></nav>
<h1>Jay's toilet routine</h1>
{INSTALL}
<p>Five short cartoons with Jay and Rollie. Together they cover the whole routine, from noticing the body signal to washing hands. Turn the sound on and pick a part.</p>
<div class="cards">{cards}</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <div class="cols"><div>
  <h3>Which part first?</h3><ul>
   <li>Watch the parts in order a few times, so he sees how the whole routine fits together.</li>
   <li>Then focus on the part he is learning now. Watch it right before a real toilet visit.</li>
   <li>Many families start teaching from the end: he finishes the last step himself (washing hands), then the last two, and so on. Every visit then ends with something he did on his own.</li>
  </ul></div><div>
  <h3>Same words everywhere</h3><ul>
   <li>Each part has a picture checklist you can print, and a "What comes next?" game.</li>
   <li>Use Rollie's short cue words at home too. Repeating the same words is what helps them stick.</li>
  </ul></div></div>
</div></section>
''')

# own hub
oc=''.join(card(f'{pid}.html',pid,f'Part {i}',t,d,did=pid) for i,(pid,t,d) in enumerate(OWN,1))
oc+=card('own-plan.html','plan','For you','Parent plan','The day-by-day plan: log, toilet times, buzzer, prompts, rewards, accidents.',alt=True)
oc+=card('own-chart.html','chart','Print','Star chart','A week of toilet trips. Tap or colour a star for each success.',alt=True)
write('own.html','Going on my own',"Cartoons, a parent plan and a star chart for going to the toilet independently.",f'''<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a></nav>
<h1>Going on my own</h1>
{INSTALL}
<p>For when the hard part is getting to the toilet on time, without being told. Two cartoons for him, plus a plan and a star chart for you.</p>
<div class="cards">{oc}</div>
</div></header>
''')

# parent plan
times=['7:00','8:00','9:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00','19:00','20:00','21:00']
days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
logt='<table class="log"><thead><tr><th>Time</th>'+''.join(f'<th>{d}</th>' for d in days)+'</tr></thead><tbody>'+''.join(f'<tr><th>{t}</th>'+'<td></td>'*7+'</tr>' for t in times)+'</tbody></table>'
PLAN_CSS='''.plan h2{margin-top:34px}.plan ol>li{margin:8px 0}
.stage{background:var(--panel);border-radius:20px;padding:6px 22px 14px;margin:18px 0}
.stage h2{margin-top:14px}.stage h2 b{display:inline-grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--accent);color:#fff;margin-right:10px;font-size:22px;vertical-align:3px}
table{border-collapse:collapse;width:100%;background:#fff;color:#11313a}
th,td{border:1.5px solid #c9e2de;padding:6px 8px;text-align:left}
.log td{height:30px}.log th{font-size:14px}
.ladder td:first-child{font-weight:800;color:var(--accent);width:3em;text-align:center}
.keybox{background:var(--bg);border-radius:14px;padding:10px 16px}
.printbtn{background:var(--accent);color:#fff}
@media print{.series,.printbtn,#inst,#instTip{display:none!important}body{background:#fff;color:#000;font-size:13px}.band{padding:8px 0}.stage{break-inside:avoid;border:1px solid #ccc}.logpage{break-before:page}}'''
write('own-plan.html','Going on my own: parent plan',"A step-by-step plan to help a teen with developmental delay go to the toilet independently and reduce accidents.",f'''<header class="band plan"><div class="wrap">
{series('own-plan.html')}
<div hidden>{INSTALL}</div>
<h1>Going on my own: the parent plan</h1>
<p>A plan for when the main problem is not getting to the toilet on time, so accidents keep happening. It works best when everyone who looks after him (home, school, carers) uses the same times, the same words and the same rewards. Print it and share it.</p>
<button class="printbtn" onclick="print()">Print this plan</button>

<div class="stage"><h2><b>1</b>Week 1: watch and write it down</h2>
 <p>Don't change anything yet. For one week, check about every 30 minutes and write a letter in the log below:</p>
 <p class="keybox"><b>D</b> dry &nbsp; <b>W</b> wet &nbsp; <b>S</b> soiled (poop) &nbsp; <b>T</b> used the toilet &nbsp; <b>M</b> meal or big drink</p>
 <p>After a week you will see his pattern: how long he stays dry, and the times accidents happen (often 30 to 60 minutes after meals and drinks).</p></div>

<div class="stage"><h2><b>2</b>Set his toilet times</h2><ul>
 <li>Pick a gap a little shorter than his usual dry time. For most learners that is every 60 to 90 minutes.</li>
 <li>Add the fixed times: when he wakes up, 20 to 30 minutes after each meal, before going out, and before bed.</li>
 <li>Each sit is short: about 3 minutes. If nothing comes, that's fine, he tried. Never keep him sitting as a punishment.</li>
</ul></div>

<div class="stage"><h2><b>3</b>The toilet buzzer, and fading your help</h2>
 <p>Set a vibrating watch or a phone in his pocket to buzz at each toilet time. Watch <a href="buzzer.html">Jay's toilet buzzer</a> together first. When it buzzes, say only "Buzz means toilet". Then step back one level at a time:</p>
 <table class="ladder"><tbody>
  <tr><td>1</td><td>Walk with him to the toilet, your hand on his shoulder.</td></tr>
  <tr><td>2</td><td>Walk a few steps behind him.</td></tr>
  <tr><td>3</td><td>Stay where you are. Point and say "Buzz means toilet".</td></tr>
  <tr><td>4</td><td>Just point, or show the toilet card. No words.</td></tr>
  <tr><td>5</td><td>Nothing. The buzzer is his only reminder.</td></tr>
 </tbody></table>
 <p>Move to the next level after 3 days that go well. If accidents come back, go back one level for a few days. That is normal, not failure.</p></div>

<div class="stage"><h2><b>4</b>Rewards that work</h2><ul>
 <li><b>Fast.</b> Praise within a few seconds of success, naming it: "You went on your own! Pro move!"</li>
 <li><b>A star for each success</b> on the <a href="own-chart.html">star chart</a>. A <b>gold star</b> when he went without any reminder from a person.</li>
 <li><b>A star for dry pants</b> at dry checks, too.</li>
 <li><b>A prize he chooses</b> after a set number of stars (start with 5 to 10). Ideas: extra game time, a favourite snack, a trip, choosing dinner.</li>
 <li>Never take stars away. Rewards are only for success. Accidents just don't earn one.</li>
</ul></div>

<div class="stage"><h2><b>5</b>When accidents happen</h2><ul>
 <li>Stay calm and use few words: "You had an accident. Let's get changed."</li>
 <li>He helps as much as he can: takes off wet clothes, puts them in the wash, puts on dry ones. Neutral, not as a punishment.</li>
 <li>No scolding, and no extra fuss or attention either. Praise him for telling you.</li>
 <li>Write it in the log. If accidents keep happening at the same time, add a buzzer time 15 minutes before.</li>
 <li>Watch <a href="dry.html">Jay stays dry</a> together for what to do.</li>
</ul></div>

<div class="stage"><h2><b>6</b>Stretch the gaps</h2><ul>
 <li>After 3 dry days in a row, add 15 minutes between buzzer times.</li>
 <li>Every time he goes because of his own body signal, without the buzzer, make it a big celebration. That is the real goal.</li>
 <li>Over weeks, the buzzer becomes a backup, then can stop.</li>
</ul></div>

<div class="stage"><h2>Talk to his doctor if</h2><ul>
 <li>Poops are hard, painful, or less than every 2 to 3 days (constipation is a very common hidden cause of accidents).</li>
 <li>Peeing hurts, is very frequent, smells strong, or there is blood.</li>
 <li>He was doing well and suddenly has many accidents.</li>
</ul><p><small>Night-time dryness develops separately and usually later. This plan is for daytime.</small></p></div>

<div class="logpage"><h2>Week 1 log</h2><p>D dry, W wet, S soiled, T used the toilet, M meal or big drink.</p>{logt}</div>
</div></header>
''',extra=PLAN_CSS)

# star chart
rows=8
STAR='<svg viewBox="-34 -34 68 68" aria-hidden="true"><path d="M0 -30 L8.8 -12.1 L28.5 -9.3 L14.3 4.6 L17.6 24.3 L0 15 L-17.6 24.3 L-14.3 4.6 L-28.5 -9.3 L-8.8 -12.1Z"/></svg>'
grid='<div style="overflow-x:auto"><table class="starchart"><thead><tr><th></th>'+''.join(f'<th>{d}</th>' for d in days)+'</tr></thead><tbody>'+''.join(f'<tr><th>Trip {r+1}</th>'+''.join(f'<td><button class="st" data-k="{d}-{r}" aria-label="{days[d]} trip {r+1}">{STAR}</button></td>' for d in range(7))+'</tr>' for r in range(rows))+'<tr class="tot"><th>Stars</th>'+''.join(f'<td id="tot{d}">0</td>' for d in range(7))+'</tr></tbody></table></div>'
CHART_CSS='''.starchart{border-collapse:separate;border-spacing:6px;width:100%;background:none}
.starchart th,.starchart td{border:0;padding:0;text-align:center}.starchart thead th{font-weight:800;font-size:18px}.starchart tbody th{font-size:14px;color:var(--soft);white-space:nowrap;padding-right:6px}
.st{width:100%;min-height:54px;padding:6px;background:#fffaf0;border:3px solid #f0d48a;border-radius:14px}
.st:hover{background:#fff3d1}.st svg{width:38px;height:38px;display:block;margin:auto}.st path{fill:none;stroke:#e0b84a;stroke-width:4;stroke-linejoin:round}
.st[data-v="1"] path{fill:#ffc928;stroke:#e0a400}.st[data-v="2"]{background:#fff0b3;border-color:#e0a400}.st[data-v="2"] path{fill:#ffb000;stroke:#b07a00;stroke-width:3}
.tot td{font-weight:800;font-size:20px}
.namebox{font-size:clamp(28px,4vw,44px);font-weight:800;margin:0 0 6px}
.namebox input,.goal input{font:inherit;color:inherit;border:0;border-bottom:3px dashed var(--line);background:none;width:8em}
.goal{background:var(--panel);border-radius:18px;padding:12px 18px;margin:14px 0;font-weight:700;font-size:20px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.goal input{width:auto;flex:1;min-width:8em}.goal input.n{flex:none;width:3em;text-align:center}
.legend{display:flex;gap:18px;flex-wrap:wrap;margin:10px 0;color:var(--soft)}
.legend span{display:inline-flex;gap:6px;align-items:center}.legend .st{width:44px;min-height:40px;padding:2px;pointer-events:none}.legend .st svg{width:26px;height:26px}
@media(max-width:600px){.starchart{border-spacing:3px}.st{min-height:40px;padding:3px;border-radius:10px}.st svg{width:24px;height:24px}.starchart thead th{font-size:13px}.starchart tbody th{font-size:11px}}
.btns{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.btns .p{background:var(--accent);color:#fff}
@media print{@page{size:A4 landscape;margin:10mm}.series,.btns,#inst,#instTip,.note{display:none!important}body{background:#fff;color:#000}.band{padding:0}.st{min-height:30px;padding:2px}.st svg{width:24px;height:24px}.starchart{border-spacing:4px}#sum{display:none}.namebox{font-size:30px}input::placeholder{color:transparent}.goal{border:2px solid #ccc;margin:6px 0}}'''
write('own-chart.html',"Star chart","A printable and tappable toilet star chart for a week.",f'''<header class="band"><div class="wrap">
{series('own-chart.html')}
<div hidden>{INSTALL}</div>
<p class="namebox"><input id="nm" aria-label="Name" placeholder="Name">'s star chart</p>
<div class="goal">When I get <input class="n" id="gn" inputmode="numeric" aria-label="Number of stars" value="10"> stars, I get: <input id="gp" aria-label="Prize" placeholder="my prize"></div>
<div class="legend"><span><span class="st" data-v="1">{STAR}</span> Used the toilet</span><span><span class="st" data-v="2">{STAR}</span> Went on my own (gold)</span></div>
{grid}
<p id="sum" style="font-weight:800;font-size:22px;margin-top:14px"></p>
<div class="btns"><button class="p" onclick="print()">Print</button><button id="clr">Start a new week</button></div>
<p class="note"><small>Tap a star once for a toilet success, twice for a gold star (he went without being reminded), a third time to clear it. It saves on this device. Or print it and colour the stars in.</small></p>
</div></header>
<script>
(function(){{const K='jay-chart';let S={{c:{{}},nm:'',gn:'10',gp:''}};try{{Object.assign(S,JSON.parse(localStorage.getItem(K)||'{{}}'))}}catch(e){{}}
const save=()=>{{try{{localStorage.setItem(K,JSON.stringify(S))}}catch(e){{}}}};const $=id=>document.getElementById(id);
function paint(){{let all=0;for(let d=0;d<7;d++){{let n=0;document.querySelectorAll(`.starchart .st[data-k^="${{d}}-"]`).forEach(b=>{{const v=S.c[b.dataset.k]||0;b.dataset.v=v;if(v)n++}});$('tot'+d).textContent=n;all+=n}}
 const g=parseInt(S.gn)||10;$('sum').textContent=all>=g?`${{all}} stars! Prize time!`:`${{all}} of ${{g}} stars`}}
document.querySelectorAll(".starchart .st").forEach(b=>b.onclick=()=>{{const k=b.dataset.k;S.c[k]=((S.c[k]||0)+1)%3;save();paint()}});
['nm','gn','gp'].forEach(id=>{{$(id).value=S[id];$(id).oninput=()=>{{S[id]=$(id).value;save();paint()}}}});
$('clr').onclick=()=>{{S.c={{}};save();paint()}};paint()}})();
</script>
''',extra=CHART_CSS)
