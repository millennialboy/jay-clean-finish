# Builds index.html (all series), routine.html and own.html (series hubs), own-plan.html and own-chart.html.
import re,html,sys,os
sys.path.insert(0,os.path.dirname(__file__))
from page import PANEL,INTERACTIVE,PARTS,OWN,AWAY,DRESS,HYG,DAY,TRICKY,SERIES,css,EXTRA_CSS,series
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
TAIL='''<script src="personal.js"></script>
<script src="progress.js"></script>
<script>try{{const d=JSON.parse(localStorage.getItem('jay-done')||'{{}}');document.querySelectorAll('.card[data-id]').forEach(c=>{{if(d[c.dataset.id])c.querySelector('.done').hidden=false}})}}catch(e){{}}</script>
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
WM_JS='''<script>addEventListener('DOMContentLoaded',function(){if(!window.JP)return;const w=JP.week(0),t=JP.dayKey();document.getElementById('wmN').textContent=w.total;
document.getElementById('wmD').innerHTML=w.days.map(d=>`<i class="${d.n?'y':''}${d.k===t?' t':''}" title="${d.n} stars">${d.d.toLocaleDateString('en-GB',{weekday:'narrow'})}</i>`).join('')})</script>
'''
WM_CSS='''.wkmini{display:flex;flex-wrap:wrap;align-items:center;gap:10px 18px;background:var(--panel);border:3px solid var(--star);border-radius:18px;padding:10px 16px;margin:0 0 6px;text-decoration:none;color:var(--ink);font-weight:700}
.wkmini svg{width:30px;height:30px;vertical-align:-8px;margin-right:6px}.wm-t b{font-size:26px;margin-right:4px}
.wm-d{display:flex;gap:5px}.wm-d i{font-style:normal;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--bg);color:var(--soft);font-size:14px}
.wm-d i.y{background:var(--star);color:#11313a}.wm-d i.t{outline:3px solid var(--accent)}
.wm-go{margin-left:auto;color:var(--accent)}
.mystars svg{vertical-align:-3px}
'''
write('index.html',"Jay & Rollie toilet lessons","Cartoon lessons that teach toileting step by step, with Jay and Rollie the talking toilet roll.",f'''<header class="band"><div class="wrap">
<h1>Jay &amp; Rollie toilet lessons</h1>
{INSTALL}
<p>Short cartoons with Jay and Rollie, the talking toilet roll, that teach toileting one small step at a time. Turn the sound on and pick a series.</p>
<div class="play-note"><b>New: play along!</b> Every cartoon now stops a few times for Rollie's questions. Tap the right picture to earn a star. Under each cartoon there is a game: put the steps in order. You can also <a href="#mine">record your child's name</a> so Rollie says it.</div>
<a class="wkmini" href="progress.html" id="wkMini"><span class="wm-t"><svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg><b id="wmN">0</b> stars this week</span><span class="wm-d" id="wmD"></span><span class="wm-go">My stars &rarr;</span></a>
<div class="cards big">
{card('routine.html','wiping','5 cartoons',"Jay's toilet routine","The whole routine, from noticing the body signal to washing hands.")}
{card('own.html','buzzer','2 cartoons + plan + chart','Going on my own','Going to the toilet by himself, when the buzzer says or his body tells him, and staying dry.',alt=True)}
{card('away.html','out','2 cartoons + cards','Toilets away from home','Finding and using the toilet at the shops, school or anywhere: signs, asking, stalls, loud dryers.')}
{card('dressing.html','dress','2 cartoons + checklist','Dressing myself','Getting dressed in order, the right way round, plus zips, buttons and straps.',alt=True)}
{card('hygiene.html','shower','2 cartoons + charts','Shower and hygiene','Showering alone, step by step, and staying fresh every day.')}
{card('day.html','morning','2 cartoons + schedules','Morning and bedtime','The same calm steps every morning and every night, including the toilet trips.',alt=True)}
{card('tricky.html','ask','4 stories + cards','Tricky moments','Social stories for the hard bits: asking in class, after an accident, busy toilets, being ill or travelling.')}
{card('carers.html','carers','For adults · Print','Guide for teachers, family and carers','The same words and steps for everyone who helps: school arrangements, accidents, a quick card and a home-school log.',alt=True)}
</div>
<div class="me-card" id="mine"><h2>Make it yours</h2>{PANEL}</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <p><b>Start with the <a href="carers.html">guide for teachers, family and carers</a>.</b> Print it and share it, so home and school use the same words, steps and toilet times.</p>
 <div class="cols"><div><ul>
  <li><b>Toilet routine</b> teaches what to do once he is in the bathroom.</li>
  <li><b>Going on my own</b> teaches him to get there by himself, on time. Start it alongside the routine if accidents are the main problem.</li>
  <li><b>Toilets away from home</b> takes the routine out of the house, once it is going well at home.</li>
  <li><b>Dressing myself</b> covers getting dressed alone, which also makes toilet trips quicker.</li>
  <li><b>Shower and hygiene</b> covers showering alone and the daily jobs of a growing teen.</li>
  <li><b>Morning and bedtime</b> puts it all together into two daily routines.</li>
  <li><b>Tricky moments</b> are social stories for the times that go wrong or feel hard: asking in class, accidents, busy toilets, illness and trips.</li>
 </ul></div><div><ul>
  <li>Stars are shared across all lessons and saved on this device only. <a href="progress.html">My stars</a> shows the stars for each week, which cartoons have been watched and which play-along questions are still hard.</li>
  <li>Each cartoon also comes as an MP4 video for sharing.</li>
 </ul></div></div>
</div></section>
'''+WM_JS,extra=WM_CSS)

# routine hub
cards=''.join(card(f'{pid}.html',pid,f'Part {i}'+(' · Play along' if pid in INTERACTIVE else ''),t,d,did=pid) for i,(pid,t,d) in enumerate(PARTS,1))
write('routine.html',"Jay's toilet routine","A five-part cartoon series that teaches the whole toilet routine, step by step.",f'''<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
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
oc=''.join(card(f'{pid}.html',pid,f'Part {i}'+(' · Play along' if pid in INTERACTIVE else ''),t,d,did=pid) for i,(pid,t,d) in enumerate(OWN,1))
oc+=card('own-plan.html','plan','For you','Parent plan','The day-by-day plan: log, toilet times, buzzer, prompts, rewards, accidents.',alt=True)
oc+=card('own-chart.html','chart','Print','Star chart','A week of toilet trips. Tap or colour a star for each success.',alt=True)
write('own.html','Going on my own',"Cartoons, a parent plan and a star chart for going to the toilet independently.",f'''<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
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
<p>A plan for when the main problem is not getting to the toilet on time, so accidents keep happening. It works best when everyone who looks after him (home, school, carers) uses the same times, the same words and the same rewards. Print it and share it, together with the <a href="carers.html">guide for teachers, family and carers</a>.</p>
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
 <p>Set a vibrating watch or a phone in his pocket to buzz at each toilet time. Watch <a href="buzzer.html">Jay's toilet buzzer</a> together first. When it buzzes, say only "Buzz means go". Then step back one level at a time:</p>
 <table class="ladder"><tbody>
  <tr><td>1</td><td>Walk with him to the toilet, your hand on his shoulder.</td></tr>
  <tr><td>2</td><td>Walk a few steps behind him.</td></tr>
  <tr><td>3</td><td>Stay where you are. Point and say "Buzz means go".</td></tr>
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

# away hub
ac=''.join(card(f'{pid}.html',pid,f'Part {i}'+(' · Play along' if pid in INTERACTIVE else ''),t,d,did=pid) for i,(pid,t,d) in enumerate(AWAY,1))
ac+=card('away-cards.html','cards','Print','Cards and checklist','Pocket cards he can show, toilet signs to learn, and an outing checklist for you.',alt=True)
write('away.html','Toilets away from home',"Cartoons and printable cards for using toilets in shops, school and other public places.",f'''<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
<h1>Toilets away from home</h1>
{INSTALL}
<p>For taking the toilet routine out of the house: shops, school, the park. Two cartoons for him, plus pocket cards and an outing checklist.</p>
<div class="cards">{ac}</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <div class="cols"><div><ul>
  <li>Start once the routine is going well at home. Public toilets add noise, strangers and new locks, so take it slowly.</li>
  <li>Watch the cartoon in the car or right outside, then go in and do it for real.</li>
 </ul></div><div><ul>
  <li>Practice in the same quiet place a few times before trying new places.</li>
  <li>The <a href="away-cards.html">cards page</a> has a step-by-step plan for helping less each time.</li>
 </ul></div></div>
</div></section>
''')

# away cards
TI=lambda c='#1f4fbf':f'<svg viewBox="-60 -80 120 150" width="90" height="110" aria-hidden="true"><g fill="{c}"><rect x="-40" y="-70" width="34" height="56" rx="8"/><path d="M-22 -16 H44 C44 18 22 34 2 36 L6 60 H-20 L-16 32 C-26 20 -22 0 -22 -16Z"/></g></svg>'
MAN='<g><circle cx="0" cy="-62" r="15"/><path d="M-22 -42 H22 Q30 -42 30 -32 V4 Q30 10 24 10 L18 10 L16 66 H3 L0 18 L-3 66 H-16 L-18 10 L-24 10 Q-30 10 -30 4 V-32 Q-30 -42 -22 -42Z"/></g>'
WOM='<g><circle cx="0" cy="-62" r="15"/><path d="M-16 -42 H16 Q24 -42 27 -32 L40 18 H16 L14 66 H3 L0 22 L-3 66 H-14 L-16 18 H-40 L-27 -32 Q-24 -42 -16 -42Z"/></g>'
MW=f'<svg viewBox="-110 -90 220 170" width="130" height="100" aria-hidden="true"><g fill="#fff"><g transform="translate(-45 0)">{MAN}</g><g transform="translate(45 0)">{WOM}</g></g></svg>'
CARDS_CSS='''.pc{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin:16px 0}
.pcard{background:#fff;color:#11313a;border:4px dashed #9fb0bb;border-radius:22px;padding:18px;display:flex;gap:16px;align-items:center;min-height:150px;break-inside:avoid}
.pcard b{font-size:30px;line-height:1.15}.pcard .ic{flex:none;display:grid;place-items:center;width:120px;height:120px;border-radius:18px;background:#e8f0ff}
.signs{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px;margin:12px 0}
.sg{background:#1f4fbf;color:#fff;border-radius:18px;min-height:130px;display:grid;place-items:center;text-align:center;font-weight:800;font-size:30px;padding:10px}
.sg small{display:block;font-size:15px;font-weight:600;opacity:.9}
.box{background:var(--panel);border-radius:20px;padding:6px 22px 14px;margin:18px 0}
.ladder{border-collapse:collapse;width:100%;background:#fff;color:#11313a}.ladder td{border:1.5px solid #c9e2de;padding:8px 10px}.ladder td:first-child{font-weight:800;color:var(--accent);width:3em;text-align:center}
.printbtn{background:var(--accent);color:#fff}
@media print{.series,.printbtn,#inst,#instTip{display:none!important}body{background:#fff;color:#000;font-size:13px}.band{padding:6px 0}.box{break-inside:avoid;border:1px solid #ccc}.pc{grid-template-columns:1fr 1fr}.sg{-webkit-print-color-adjust:exact;print-color-adjust:exact}.pcard .ic{-webkit-print-color-adjust:exact;print-color-adjust:exact}.p2{break-before:page}}'''
write('away-cards.html','Toilets away from home: cards and checklist',"Printable pocket cards, toilet signs and an outing checklist for using public toilets.",f'''<header class="band"><div class="wrap">
{series('away-cards.html')}
<div hidden>{INSTALL}</div>
<h1>Cards and outing checklist</h1>
<p>Print this page. Cut out the pocket cards and keep them in his wallet or on a keyring. He can show a card if speaking is hard, or read it out.</p>
<button class="printbtn" onclick="print()">Print</button>
<h2>Pocket cards</h2>
<div class="pc">
 <div class="pcard"><span class="ic">{TI()}</span><b>I need the toilet.</b></div>
 <div class="pcard"><span class="ic" style="background:#1f4fbf">{MW}</span><b>Excuse me, where is the toilet, please?</b></div>
 <div class="pcard"><span class="ic" style="font-size:64px">&#9203;</span><b>Please wait for me outside. I'll be right back.</b></div>
 <div class="pcard"><span class="ic" style="font-size:64px">&#128075;</span><b>I need help, please.</b></div>
</div>
<h2>Toilet signs to know</h2>
<p>Play "spot the sign" on every outing. These all mean toilets:</p>
<div class="signs">
 <div class="sg">{TI('#fff')}</div>
 <div class="sg">{MW}</div>
 <div class="sg">Toilets<small>or Restrooms, Washroom</small></div>
 <div class="sg">WC</div>
 <div class="sg" style="background:#3f7cf4"><svg viewBox="-60 -90 120 170" width="70" height="100" aria-hidden="true"><g fill="#fff">{MAN}</g></svg><small>Men: this is his door</small></div>
 <div class="sg" style="background:#3fae9c">Everyone<small>accessible or family toilet</small></div>
</div>
<div class="p2">
<div class="box"><h2>Before you go out</h2><ul>
 <li>Toilet stop at home right before leaving.</li>
 <li>In his bag: spare underwear and trousers, wipes, a plastic bag for wet clothes, his pocket cards, and ear defenders if loud dryers bother him.</li>
 <li>Watch <a href="out.html">Find the toilet</a> or <a href="stall.html">Stall pro</a> together, in the car or right outside.</li>
</ul></div>
<div class="box"><h2>When you arrive</h2><ul>
 <li>Find the toilets together first, so he knows where they are.</li>
 <li>Agree on one meeting spot, right outside the toilet door. He comes straight back to you there.</li>
 <li>Keep his buzzer times going, and go after meals and before leaving.</li>
</ul></div>
<div class="box"><h2>Helping less, step by step</h2>
<p>Move to the next step after a few outings that go well. Go back a step for a while if needed. That is normal.</p>
<table class="ladder"><tbody>
 <tr><td>1</td><td>Use the "everyone" (accessible or family) toilet together. You help with the lock, the tap and the dryer.</td></tr>
 <tr><td>2</td><td>Same toilet, but you only point and remind. He does every step.</td></tr>
 <tr><td>3</td><td>He goes into the men's toilet alone. You wait right by the door. (A trusted man can go in with him the first few times.)</td></tr>
 <tr><td>4</td><td>He finds the sign himself, and you walk a few steps behind.</td></tr>
 <tr><td>5</td><td>He asks a staff member where the toilet is, with you nearby.</td></tr>
 <tr><td>6</td><td>He goes on his own and meets you at the agreed spot.</td></tr>
</tbody></table></div>
<div class="box"><h2>Rules to practice every time</h2><ul>
 <li>Pants down only inside a locked stall. Pants all the way up before unlocking.</li>
 <li>Use a stall, not a urinal, while learning.</li>
 <li>Straight back to the meeting spot. If he can't find you, he stays there, or shows the "I need help" card to a staff member.</li>
</ul></div>
</div>
</div></header>
''',extra=CARDS_CSS)

# dressing hub
dc=''.join(card(f'{pid}.html',pid,f'Part {i}'+(' · Play along' if pid in INTERACTIVE else ''),t,d,did=pid) for i,(pid,t,d) in enumerate(DRESS,1))
dc+=card('dress-chart.html','dresschart','Print','Dressing checklist','A picture checklist for the wardrobe door, with a tick for each day.',alt=True)
write('dressing.html','Dressing myself',"Cartoons and a picture checklist for getting dressed independently.",f'''<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
<h1>Dressing myself</h1>
{INSTALL}
<p>Getting dressed alone, in the right order and the right way round. Two cartoons for him, plus a picture checklist for the wardrobe door.</p>
<div class="cards">{dc}</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <div class="cols"><div><ul>
  <li>Start with Part 1. Part 2 is the fiddly finger work, so practise it a little each day at a calm time.</li>
  <li>Easy clothes make a big difference while learning: elastic waists, wide necks, strap shoes.</li>
 </ul></div><div><ul>
  <li>Teach from the end: you do everything except the last step, and he finishes. Then the last two steps, and so on.</li>
  <li>Allow extra time in the morning, so nobody has to rush him.</li>
 </ul></div></div>
</div></section>
''')
steps=['Lay it out','Underwear: tag at the back','Sit for trousers','Socks: heel on heel','T-shirt: head, arm, arm','Inside out? Flip it','Hoodie, then smiley shoes','Mirror check']
dh=''.join(f'<th>{d}</th>' for d in days)
rowsd=''.join(f'<tr><th><img src="thumbs/steps/dress-{k}.jpg" alt="" width="160" height="90"><span><b>{k}</b> {w}</span></th>'+'<td><span class="tk"></span></td>'*7+'</tr>' for k,w in enumerate(steps,1))
DC_CSS='''.dc{border-collapse:separate;border-spacing:4px;width:100%}.dc th,.dc td{text-align:center}.dc thead th{font-weight:800}
.dc tbody th{display:flex;align-items:center;gap:12px;text-align:left;background:#fff;color:#11313a;border-radius:14px;padding:6px;font-size:18px}
.dc img{border-radius:10px;width:160px;height:auto;flex:none}.dc b{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;margin-right:4px}
.dc td{background:#fff;border-radius:12px;min-width:40px}.tk{display:inline-block;width:30px;height:30px;border:3px solid #9fb0bb;border-radius:8px}
.printbtn{background:var(--accent);color:#fff}
@media(max-width:700px){.dc img{width:90px}.dc tbody th{font-size:14px}.tk{width:20px;height:20px}}
@media print{@page{size:A4 portrait;margin:10mm}.series,.printbtn,#inst,#instTip{display:none!important}body{background:#fff;color:#000}.band{padding:0}.dc tbody th{font-size:14px;padding:3px;border:1px solid #ccc}.dc td{border:1px solid #ccc}.dc img{width:120px}}'''
write('dress-chart.html','Dressing checklist',"A printable picture checklist for getting dressed.",f'''<header class="band"><div class="wrap">
{series('dress-chart.html')}
<div hidden>{INSTALL}</div>
<h1>My dressing checklist</h1>
<p>Print it and stick it inside the wardrobe door. He points to or ticks each step as he goes. Tick a box for each day he gets dressed by himself.</p>
<button class="printbtn" onclick="print()">Print</button>
<table class="dc"><thead><tr><th></th>{dh}</tr></thead><tbody>{rowsd}</tbody></table>
</div></header>
''',extra=DC_CSS)

# hygiene hub
hc=''.join(card(f'{pid}.html',pid,f'Part {i}'+(' · Play along' if pid in INTERACTIVE else ''),t,d,did=pid) for i,(pid,t,d) in enumerate(HYG,1))
hc+=card('hygiene-chart.html','hygchart','Print','Shower steps and fresh chart','Shower steps for the bathroom wall, and a weekly fresh chart.',alt=True)
write('hygiene.html','Shower and hygiene',"Cartoons and charts for showering independently and daily teen hygiene.",f"""<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
<h1>Shower and hygiene</h1>
{INSTALL}
<p>Showering alone, and the daily jobs that keep a growing teen fresh. Two cartoons with Rollie and Sudsy, plus a shower steps sheet and a weekly chart.</p>
<div class="cards">{hc}</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <div class="cols"><div><ul>
  <li>Make the water safe first: a lower water-heater setting and a "just right" sticker on the tap.</li>
  <li>Stay close while he learns, then step back a little at a time, the same way as with the toilet.</li>
 </ul></div><div><ul>
  <li>The cartoons never show nudity. Jay is behind the curtain or in a bathrobe.</li>
  <li>Private parts are named plainly. Use the words your family uses.</li>
 </ul></div></div>
</div></section>
""")
hsteps=['Get ready: towel, clothes, shampoo','Water: warm, not hot','Shampoo, eyes shut, rinse','Soap top to bottom, rinse','Dry off, top to bottom','Clean clothes on']
hrows=''.join(f'<div class="hs"><img src="thumbs/steps/shower-{k}.jpg" alt="" width="200" height="113"><span><b>{k}</b> {w}</span></div>' for k,w in enumerate(hsteps,1))
jobs=['Shower','Deodorant','Clean underwear','Clean socks','Hair brushed']
fh=''.join(f'<th>{d}</th>' for d in days)
frows=''.join(f'<tr><th>{j}</th>'+'<td><span class="tk"></span></td>'*7+'</tr>' for j in jobs)
HC_CSS="""
.hsgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:12px 0}
.hs{background:#fff;color:#11313a;border-radius:16px;padding:8px;display:flex;flex-direction:column;gap:6px;font-weight:700;font-size:20px;break-inside:avoid}
.hs img{width:100%;height:auto;border-radius:10px}.hs b{display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--accent);color:#fff;margin-right:4px}
.fc{border-collapse:separate;border-spacing:4px;width:100%}.fc th,.fc td{text-align:center}.fc tbody th{background:#fff;color:#11313a;border-radius:12px;padding:8px 12px;text-align:left;font-size:18px}
.fc td{background:#fff;border-radius:12px;height:48px}.tk{display:inline-block;width:30px;height:30px;border:3px solid #9fb0bb;border-radius:8px}
.printbtn{background:var(--accent);color:#fff}
@media print{@page{size:A4 portrait;margin:10mm}.series,.printbtn,#inst,#instTip{display:none!important}body{background:#fff;color:#000}.band{padding:0}.hsgrid{grid-template-columns:1fr 1fr}.hs{border:1px solid #ccc;font-size:14px}.fc td,.fc tbody th{border:1px solid #ccc}.p2{break-before:page}}"""
write('hygiene-chart.html','Shower steps and fresh chart',"A printable shower steps sheet and a weekly hygiene chart.",f"""<header class="band"><div class="wrap">
{series('hygiene-chart.html')}
<div hidden>{INSTALL}</div>
<h1>Shower steps</h1>
<p>Print this page. Put the shower steps in a plastic sleeve on the bathroom wall, outside the shower.</p>
<button class="printbtn" onclick="print()">Print</button>
<div class="hsgrid">{hrows}</div>
<div class="p2">
<h1>My fresh chart</h1>
<p>A tick for each job, every day.</p>
<table class="fc"><thead><tr><th></th>{fh}</tr></thead><tbody>{frows}</tbody></table>
</div>
</div></header>
""",extra=HC_CSS)

# day hub
yc=''.join(card(f'{pid}.html',pid,f'Part {i}'+(' · Play along' if pid in INTERACTIVE else ''),t,d,did=pid) for i,(pid,t,d) in enumerate(DAY,1))
yc+=card('day-chart.html','daychart','Print','Picture schedules','Morning and bedtime picture schedules with a tick for each step.',alt=True)
write('day.html','Morning and bedtime',"Cartoons and picture schedules for morning and bedtime routines.",f"""<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
<h1>Morning and bedtime</h1>
{INSTALL}
<p>Two daily routines that bring it all together: toilet, washing, dressing and teeth, in the same order every day. Two cartoons, plus picture schedules for his door.</p>
<div class="cards">{yc}</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <div class="cols"><div><ul>
  <li>Same steps, same order, same time. Routines free him from having to remember, and you from having to remind.</li>
  <li>Point to the picture schedule instead of saying the next step. Then he is following the schedule, not you.</li>
 </ul></div><div><ul>
  <li>Both routines include a toilet trip: first thing in the morning and last thing at night.</li>
  <li>Change the schedule to match your family: add medicine, a shower, or packing a lunch.</li>
 </ul></div></div>
</div></section>
""")
def sched(id_,names,n):
    return ''.join(f'<div class="hs"><img src="thumbs/steps/{id_}-{k}.jpg" alt="" width="200" height="113"><span><b>{k}</b> {w}</span><span class="tk"></span></div>' for k,w in enumerate(names,1))
mn=['Alarm: up you get','Toilet first','Wash your face','Get dressed','Breakfast','Brush your teeth','Check schedule and bag']
bn=['Screens off','Pyjamas on','Brush your teeth','Last toilet trip','Lay out tomorrow','Lights out']
write('day-chart.html','Picture schedules',"Printable morning and bedtime picture schedules.",f"""<header class="band"><div class="wrap">
{series('day-chart.html')}
<div hidden>{INSTALL}</div>
<h1>Morning schedule</h1>
<p>Print this page and stick the schedules on his bedroom door. He ticks each step, or moves a peg along.</p>
<button class="printbtn" onclick="print()">Print</button>
<div class="hsgrid">{sched('morning',mn,7)}</div>
<div class="p2"><h1>Bedtime schedule</h1>
<div class="hsgrid">{sched('bedtime',bn,6)}</div></div>
</div></header>
""",extra=HC_CSS+".hs .tk{align-self:flex-end}@media print{.hsgrid{grid-template-columns:1fr 1fr 1fr}}")

# tricky moments hub (social stories)
tc=''.join(card(f'{pid}.html',pid,f'Story {i}'+(' · Play along' if pid in INTERACTIVE else ''),t,d,did=pid) for i,(pid,t,d) in enumerate(TRICKY,1))
tc+=card('tricky-stories.html','trickystories','Print','Stories and cards to print','The four stories in his own words ("I can..."), with pictures, plus pocket cards with the words to say.',alt=True)
write('tricky.html','Tricky moments',"Social stories with Jay and Rollie for tricky toilet moments: asking in class, after an accident, busy toilets, being ill or travelling.",f"""<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
<h1>Tricky moments</h1>
{INSTALL}
<p>Social stories for the moments that make going on his own hard: needing to ask in class, an accident at school, busy and noisy toilets, and being ill or away from home. Each one shows what happens, how it might feel, and exactly what he can do and say.</p>
<div class="cards">{tc}</div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents and teachers</h2>
 <div class="cols"><div>
  <h3>What a social story is</h3><ul>
   <li>A short, calm story that describes a situation, what other people do and feel, and what he can do. It prepares him before the moment, so the moment is less scary.</li>
   <li>Read or watch the story <b>before</b> the situation, at a calm time: the night before school, in the car before a trip. Not in the middle of a hard moment.</li>
   <li>Each story ends well. Keep reactions in real life the same: calm, kind and brief.</li>
  </ul></div><div>
  <h3>Using them</h3><ul>
   <li>Pick the story that matches what is hard for him now. One story a week is plenty.</li>
   <li>Print the <a href="tricky-stories.html">first-person versions</a> ("I can put my hand up...") and read them together. Share the school stories with his teacher, so everyone uses the same words. The <a href="carers.html">guide for teachers, family and carers</a> has the school arrangements and a home-school log.</li>
   <li>Cut out the pocket cards. He can show a card if speaking is hard in the moment.</li>
  </ul></div></div>
</div></section>
""")
STORIES={
 'ask':("Asking to go",["Sometimes I need the toilet in the middle of a lesson. That is okay. Everyone needs the toilet sometimes.",
  "I don't wait. Going now keeps my pants dry. The lesson will still be there when I come back.",
  "I put my hand up and wait quietly until my teacher looks at me.",
  "I say: May I go to the toilet, please? Or I show my toilet card.",
  "If my teacher says \"just a minute\", I wait a little. If I really can't wait, I say: I need to go now. It's urgent.",
  "I go to the toilet, do my routine and wash my hands. Then I walk straight back to class. My teacher is glad I asked."]),
 'oops':("After an accident",["Sometimes I have an accident. My pants get wet or dirty. I might feel worried or embarrassed. That is a normal feeling.",
  "I stop and take a big breath. I am not in trouble. Accidents happen while I am learning.",
  "I quietly tell a grown-up I trust: I had an accident. Or I show my card.",
  "I get my spare clothes bag. It has clean underwear, trousers, socks, wipes and a plastic bag.",
  "I go into the toilet and lock the door. I take off the wet clothes, clean my skin with wipes, and put on clean clothes.",
  "The wet clothes go in the plastic bag, tied up tight. Then I wash my hands.",
  "I go back to class. If someone asks, I can say: I'm fine, thanks. Next time, I try to go a little earlier."]),
 'busy':("Busy toilets",["Sometimes there is a queue for the toilet. I go to the end of the line and wait my turn.",
  "A red lock means someone is inside. I wait for a green one. I don't knock or look under the doors.",
  "Busy toilets can be noisy. I can wear my ear defenders or cover my ears, and take a slow breath.",
  "If someone knocks on my door, I say: Someone's in here. Then I carry on and take my time.",
  "If it is too much, I can ask my grown-up for a quieter toilet. I don't hold it in for long.",
  "When I'm done: pants up, flush, wash my hands, and back to my grown-up."]),
 'trip':("Ill or travelling",["Sometimes my tummy feels poorly. The feeling can come fast, so I go to the toilet straight away.",
  "I tell a grown-up: My tummy hurts. Being ill is not my fault. An accident when I am ill is not my fault either.",
  "I wash my hands really well every time, and I sip some water.",
  "Before a long trip, I use the toilet first, even if I don't feel I need to.",
  "On the way, I tell my grown-up early: I need the toilet soon. Then they have time to find a place to stop.",
  "Train and plane toilets are tiny, and they wobble. I lock the door, hold the rail and take my time. The flush is loud. That's okay."])}
def story(pid):
    t,lines=STORIES[pid]
    return f'<section class="story"><h2>{t}</h2><div class="hsgrid">'+''.join(f'<div class="hs"><img src="thumbs/steps/{pid}-{k}.jpg" alt="" width="400" height="225"><span>{html.escape(w)}</span></div>' for k,w in enumerate(lines,1))+'</div></section>'
SAY=[("May I go to the toilet, please?",TI()),("I need to go now. It's urgent.",TI('#d64045')),("I had an accident.",'<span style="font-size:64px">&#128167;</span>'),("My tummy hurts.",'<span style="font-size:64px">&#128547;</span>'),
     ("I need the toilet soon.",TI()),("Someone's in here!",'<span style="font-size:64px">&#128274;</span>'),("Can we find a quiet toilet?",'<span style="font-size:64px">&#127911;</span>')]
ST_CSS=HC_CSS+CARDS_CSS+""".story{break-inside:auto}.story h2{margin-top:28px}.hs span{font-weight:600;font-size:19px;line-height:1.35}
.bagl{font-size:20px;line-height:1.7}.bagl .tk{vertical-align:middle;margin-right:10px}
@media print{.story{break-before:page}.story:first-of-type{break-before:auto}.hs span{font-size:13px}.story .hsgrid{grid-template-columns:1fr 1fr 1fr}.pcard{min-height:110px;padding:10px}.pcard b{font-size:24px}.pcard .ic{width:90px;height:90px}.box{margin:10px 0}}"""
write('tricky-stories.html','Tricky moments: stories and cards to print',"Printable first-person social stories and pocket cards for tricky toilet moments.",f"""<header class="band"><div class="wrap">
{series('tricky-stories.html')}
<div hidden>{INSTALL}</div>
<h1>My tricky moments stories</h1>
<p>Print this page. Read one story together at a calm time, before the moment it is about. Cut out the pocket cards for his wallet, keyring or school bag.</p>
<button class="printbtn" onclick="print()">Print</button>
{''.join(story(p) for p in STORIES)}
<div class="p2">
<h1>Pocket cards: what I can say</h1>
<p>He can read a card out, or just show it.</p>
<div class="pc">{''.join(f'<div class="pcard"><span class="ic">{ic}</span><b>{html.escape(w)}</b></div>' for w,ic in SAY)}</div>
<div class="box"><h2>Spare clothes bag (keep one at school)</h2><div class="bagl">{''.join(f'<div><span class="tk"></span>{w}</div>' for w in ['Clean underwear','Clean trousers','Clean socks','Wipes','Two plastic bags for wet clothes','The "I had an accident" card'])}</div></div>
</div>
</div></header>
""",extra=ST_CSS)

# progress: the child's stars by week, and a parent view of lessons and play-along questions (all on this device)
import json
LESSONS=json.dumps([dict(name=v['name'],hub=v['hub'],parts=[dict(id=p,t=t) for p,t,_ in v['parts']]) for v in SERIES.values()])
PG_CSS='''
.wk{display:flex;flex-wrap:wrap;gap:14px 28px;align-items:center;background:var(--panel);border-radius:24px;padding:18px 22px;box-shadow:0 10px 30px rgba(10,40,45,.12)}
.wk-big{display:flex;align-items:center;gap:12px}.wk-big svg{width:64px;height:64px}.wk-big b{font-size:56px;line-height:1;font-weight:800}
.wk-big small{display:block;font-size:16px;color:var(--soft);font-weight:600}
.wk-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:8px;flex:1;min-width:280px}
.wd{background:var(--bg);border-radius:16px;padding:8px 4px 10px;text-align:center;border:3px solid transparent}
.wd.today{border-color:var(--accent)}.wd.future{opacity:.45}
.wd i{display:block;font-style:normal;font-weight:700;font-size:14px;color:var(--soft)}
.wd svg{width:34px;height:34px;display:block;margin:4px auto}.wd b{font-size:20px}
.wd.zero svg path{fill:var(--line)}
.wk-nav{display:flex;gap:8px;align-items:center;margin:14px 0 0}.wk-nav span{font-weight:700;min-width:12ch;text-align:center}
.goal{width:100%;margin-top:4px}.goal-bar{height:22px;border-radius:12px;background:var(--bg);overflow:hidden}.goal-bar i{display:block;height:100%;background:linear-gradient(90deg,#ffc928,#ff7a45);border-radius:12px;transition:width .5s}
.goal p{margin:6px 0 0;font-weight:700}
.sum{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px;margin:12px 0 8px}
.sum div{background:var(--bg);border-radius:16px;padding:12px 16px}.sum b{display:block;font-size:26px;font-weight:800}.sum span{color:var(--soft);font-weight:600}
.hq{list-style:none;padding:0;margin:10px 0;display:grid;gap:10px}
.hq li{background:var(--bg);border-radius:16px;padding:12px 16px;border-left:6px solid #d64045}.hq li.ok{border-left-color:#3fae7c}.hq li.mid{border-left-color:#ffc928}
.hq q{display:block;font-weight:700;font-size:18px;quotes:none}.hq small{display:block;margin-top:2px}
.hq a{color:var(--ok);font-weight:600}
.ls{display:grid;gap:8px;margin:8px 0 18px}
.lr{display:grid;grid-template-columns:96px minmax(0,1fr);gap:12px;align-items:center;background:var(--bg);border-radius:16px;padding:8px;text-decoration:none;color:var(--ink)}
.lr img{width:96px;height:54px;border-radius:10px;object-fit:cover;display:block}
.lr b{display:block}.lr span{color:var(--soft);font-size:15px}
.chip{display:inline-block;font-size:13px;font-weight:700;padding:1px 8px;border-radius:8px;margin-right:6px;background:var(--line);color:var(--ink)}
.chip.y{background:#3fae7c;color:#fff}.chip.s{background:#ffc928;color:#11313a}
.tools{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:12px 0}
.tools input{font:inherit;font-size:18px;width:6em;padding:8px 10px;border:2px solid var(--line);border-radius:12px;background:var(--panel);color:var(--ink)}
.tools button.warn{background:#d64045;color:#fff}
.priv{background:#e6f7ee;color:#11313a;border-radius:16px;padding:10px 16px;font-weight:600}
.guide .tools button{background:var(--line);color:var(--ink)}.guide .tools button.warn{background:#d64045;color:#fff}
@media print{.series,#inst,#instTip,.wk-nav,.tools,.noprint{display:none!important}body{background:#fff}.band{padding:8px 0}.wk,.lr,.hq li,.sum div{box-shadow:none;break-inside:avoid}}
'''
write('progress.html','My stars',"Stars earned this week, lessons watched and which play-along questions are hard. Saved on this device only.",'''<header class="band"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars on" href="progress.html" aria-current="page">My stars</a></nav>
<h1 id="ttl">My stars</h1>
__INSTALL__
<p>Every right answer, every finished cartoon and every steps game earns stars. Here are the stars for this week.</p>
<div class="wk" id="wk" aria-live="polite"></div>
<div class="wk-nav"><button id="prevW" aria-label="Week before">&larr; Week before</button><span id="wkName">This week</span><button id="nextW" aria-label="Week after">Week after &rarr;</button></div>
</div></header>
<section class="band guide"><div class="wrap">
 <h2>For parents: progress</h2>
 <p class="priv">Saved only on this phone or computer. Nothing is sent anywhere and there is no account. Another phone, another browser, or clearing the browser's data starts fresh. Inside WeChat the stars are kept apart from the phone's own browser, so use the same one each time.</p>
 <div class="sum" id="sum"></div>
 <h3>Questions that are hard right now</h3>
 <p id="hqLead">Questions where the first tap was wrong, or that were skipped. Watch that part again together, pause before the question and talk about the pictures.</p>
 <ul class="hq" id="hq"></ul>
 <details id="allQ"><summary><b>All questions answered</b></summary><ul class="hq" id="hqAll"></ul></details>
 <h3>Lessons</h3>
 <div id="les"></div>
 <h3>Weekly goal</h3>
 <div class="tools"><label for="goalIn">Stars to aim for each week</label><input id="goalIn" type="number" min="0" max="500" inputmode="numeric" placeholder="e.g. 20"><button id="goalSet">Save goal</button><small>0 or empty means no goal. Agree a small reward for reaching it.</small></div>
 <div class="tools"><button id="prn">Print or save as PDF</button><button id="rst">Clear all stars and progress</button><span id="rstMsg" aria-live="polite"></span></div>
</div></section>
<script>
addEventListener('DOMContentLoaded',function(){
const LESSONS=__LESSONS__;const JP=window.JP,$=id=>document.getElementById(id);if(!JP)return;
const STAR='<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg>';
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const nm=()=>{try{return(window.PERSONAL&&PERSONAL.name())||''}catch(e){return''}};
const withName=s=>nm()?s.replace(/\\bJay\\b/g,nm()):s;
const fmt=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})};
const allStars=()=>{try{return JSON.parse(localStorage.getItem('jay-set')||'{}').stars||0}catch(e){return 0}};
const legacy=()=>{try{return JSON.parse(localStorage.getItem('jay-done')||'{}')}catch(e){return{}}};
let off=0;
function week(){const o=JP.load(),w=JP.week(off,o),today=JP.dayKey();
 $('ttl').textContent=nm()?nm()+"'s stars":'My stars';
 $('wkName').textContent=off===0?'This week':off===-1?'Last week':'Week of '+fmt(JP.dayKey(w.start));$('nextW').disabled=off>=0;
 const g=o.goal||0;
 $('wk').innerHTML=`<div class="wk-big">${STAR}<div><b>${w.total}</b><small>${off===0?'stars this week':'stars that week'}</small></div></div>
 <div class="wk-days">${w.days.map(d=>`<div class="wd${d.k===today?' today':''}${d.k>today?' future':''}${d.n?'':' zero'}"><i>${d.d.toLocaleDateString('en-GB',{weekday:'short'})}</i>${STAR}<b>${d.k>today?'':d.n}</b></div>`).join('')}</div>
 ${g?`<div class="goal"><div class="goal-bar"><i style="width:${Math.min(100,Math.round(w.total/g*100))}%"></i></div><p>${w.total>=g?'Goal reached! '+g+' stars. Well done!':(g-w.total)+' more star'+(g-w.total>1?'s':'')+' to reach the goal of '+g+'.'}</p></div>`:''}`}
function parent(){const o=JP.load(),L=legacy(),all=LESSONS.flatMap(s=>s.parts);
 const tw=JP.week(0,o),lw=JP.week(-1,o);
 const seen=id=>{const l=o.lessons[id];return l?l.w>0:!!L[id]};const watched=all.filter(p=>seen(p.id)).length;
 const qs=Object.entries(o.q).map(([k,r])=>{const[id,sc]=k.split(':');return{id,sc:+sc,...r}});
 const ft=qs.reduce((a,r)=>a+r.ft,0),tries=qs.reduce((a,r)=>a+r.n,0);
 $('sum').innerHTML=[[tw.total,'stars this week'],[lw.total,'stars last week'],[allStars(),'stars in all'],[watched+' of '+all.length,'cartoons watched to the end'],[tries?Math.round(ft/tries*100)+'%':'–','questions right on the first tap'],[tw.days.filter(d=>d.n).length+' of 7','days with stars this week']]
  .map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
 const title=id=>{for(const s of LESSONS){const i=s.parts.findIndex(p=>p.id===id);if(i>=0)return s.name+', part '+(i+1)+': '+s.parts[i].t}return id};
 const score=r=>r.n?(r.n-r.ft)/r.n:0;
 const row=r=>{const sc=score(r),cls=sc>=.5?'':sc>0?'mid':'ok';
  return `<li class="${cls}"><q>${esc(withName(r.t||'Question'))}</q><small>Right on the first tap ${r.ft} of ${r.n} time${r.n>1?'s':''}${r.wr?' · '+r.wr+' wrong tap'+(r.wr>1?'s':''):''}${r.sk?' · skipped '+r.sk+'×':''} · last ${fmt(r.last)}</small><small><a href="${r.id}.html">${esc(withName(title(r.id)))}</a></small></li>`};
 const hard=qs.filter(r=>score(r)>0).sort((a,b)=>score(b)-score(a)||b.n-a.n||(b.last>a.last?1:-1));
 $('hq').innerHTML=hard.slice(0,8).map(row).join('')||`<li class="ok"><q>${qs.length?'None right now. Every question answered so far was right on the first tap.':'No questions answered yet.'}</q><small>${qs.length?'Try a new part, or turn the questions back on if they are off.':'Watch a cartoon with "Questions on" and tap the pictures when Rollie asks.'}</small></li>`;
 $('hqLead').hidden=!hard.length;
 $('allQ').hidden=!qs.length;
 $('hqAll').innerHTML=[...qs].sort((a,b)=>a.id===b.id?a.sc-b.sc:title(a.id)<title(b.id)?-1:1).map(row).join('');
 $('les').innerHTML=LESSONS.map(s=>`<h4 style="margin:14px 0 4px"><a href="${s.hub}">${esc(withName(s.name))}</a></h4><div class="ls">${s.parts.map((p,i)=>{const l=o.lessons[p.id],og=o.order[p.id];
   const q=qs.filter(r=>r.id===p.id),qf=q.reduce((a,r)=>a+r.ft,0),qn=q.reduce((a,r)=>a+r.n,0);
   const st=l&&l.w?`<span class="chip y">Watched ${l.w}×</span>`:!l&&L[p.id]?'<span class="chip y">Watched</span>':l?'<span class="chip s">Started</span>':'<span class="chip">Not yet</span>';
   const bits=[];if(l&&l.s)bits.push(l.s+' stars');if(qn)bits.push('questions right first time '+qf+' of '+qn);if(og)bits.push('steps game done '+og.n+'×'+(og.best===0?', no mistakes':''));if(l&&l.last)bits.push('last '+fmt(l.last));
   return `<a class="lr" href="${p.id}.html"><img src="thumbs/${p.id}.jpg" alt="" width="96" height="54" loading="lazy"><div><b>Part ${i+1}: ${esc(withName(p.t))}</b>${st}<span>${bits.join(' · ')||'Nothing yet'}</span></div></a>`}).join('')}</div>`).join('');
 $('goalIn').value=o.goal||''}
function all(){week();parent()}
$('prevW').onclick=()=>{off--;week()};$('nextW').onclick=()=>{if(off<0){off++;week()}};
$('goalSet').onclick=()=>{JP.setGoal(+$('goalIn').value||0);all();$('goalSet').textContent='Saved';setTimeout(()=>$('goalSet').textContent='Save goal',1500)};
$('prn').onclick=()=>{$('allQ').open=true;print()};
let arm=0;$('rst').onclick=()=>{if(!arm){arm=1;$('rst').classList.add('warn');$('rst').textContent='Tap again to clear everything';$('rstMsg').textContent='This removes all stars and progress on this device. The name and recording are kept.';setTimeout(()=>{if(arm){arm=0;$('rst').classList.remove('warn');$('rst').textContent='Clear all stars and progress';$('rstMsg').textContent=''}},5000);return}
 arm=0;JP.reset();$('rst').classList.remove('warn');$('rst').textContent='Clear all stars and progress';$('rstMsg').textContent='Cleared.';off=0;all()};
addEventListener('pageshow',all);addEventListener('storage',all);all();
});
</script>
'''.replace('__LESSONS__',LESSONS).replace('__INSTALL__',INSTALL),extra=PG_CSS)
