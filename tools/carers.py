# Builds carers.html: the guide for teachers, family and carers (same words, same steps),
# with a one-page quick card and a home-school log. Cue words come straight from scripts.py.
import html,sys,os
sys.path.insert(0,os.path.dirname(__file__))
import hubs
from hubs import write,INSTALL,TI,STAR,days
from scripts import L
from page import PARTS,OWN,AWAY,DRESS,HYG,DAY,TRICKY

def cues(pid):
    if pid=='wiping':  # the wiping review is said as w_ lines inside the lesson; use the same words in order
        return ["Stay sitting.","Pull three.","Tear.","Fold, fold.","Reach back.","Wipe, front to back.","Look.","Drop.","Again, until it's white.","Stand up.","Flush.","Wash."]
    v=L[pid];ks=sorted([k for k in v if k[0]=='r' and k[1:].isdigit()],key=lambda k:int(k[1:]))
    return [v[k] if isinstance(v[k],str) else v[k][1] for k in ks]

# The adult's part for each lesson: one or two lines, taken from the lesson guides.
TIP={
 'alarm':"Sit him at set toilet times, even with no signal. When you see his signs (wiggling, going quiet, holding himself), say calmly: \"Body alarm. Toilet time.\"",
 'sit':"Pants to the knees, not the floor. A step stool under his feet. He pees sitting down while he is learning.",
 'go':"About 3 minutes on the toilet, then up, even if nothing came. Never keep him sitting as a punishment.",
 'wiping':"Three squares, folded into a pad, front to back. He looks at the paper and goes again until it is white.",
 'fresh':"Underwear up before trousers. Hands are washed while counting to twenty, before the mirror check.",
 'buzzer':"When the watch or phone buzzes, say only \"Buzz means go.\" Then help less over time (see Helping less).",
 'dry':"Quick dry checks at each toilet time: dry pants earn a star too. Toilet before going out, every time.",
 'out':"Find the toilets together when you arrive. He uses the men's door or the accessible toilet, and a stall.",
 'stall':"Pants down only inside a locked stall, all the way up before unlocking. Then straight back to his grown-up.",
 'dress':"Easy clothes while learning: elastic waists, wide necks, strap shoes. Allow extra time.",
 'zip':"Practise buttons and zips at a calm time, not when he is bursting to go.",
 'shower':"Water warm, not hot. Stay close at first, then step back a little at a time.",
 'clean':"Deodorant, clean underwear and socks every day. A quick fresh check, not a telling-off.",
 'morning':"Point to the picture schedule instead of saying the next step. Toilet first, every morning.",
 'bedtime':"Last toilet trip comes after teeth, right before bed.",
 'ask':"He may always go when he asks. \"It's urgent\" means go now, no questions.",
 'oops':"Calm, brief and private. He gets his spare clothes bag and changes in a locked toilet.",
 'busy':"A quieter toilet (often the accessible one) is a good plan, not a failure. Ear defenders help.",
 'trip':"Toilet before every trip. Teach \"I need the toilet soon\" so he tells you early.",
}
GROUPS=[("Jay's toilet routine",'routine.html',PARTS,"What he does once he is in the bathroom, in five parts."),
        ("Going on my own",'own.html',OWN,"Getting there by himself, on time, and staying dry."),
        ("Toilets away from home",'away.html',AWAY,"Shops, school, the park: finding the toilet and using a stall."),
        ("Dressing myself",'dressing.html',DRESS,"Getting dressed alone also makes toilet trips quicker."),
        ("Shower and hygiene",'hygiene.html',HYG,"Showering alone and staying fresh every day."),
        ("Morning and bedtime",'day.html',DAY,"Two daily routines, each with a toilet trip."),
        ("Tricky moments",'tricky.html',TRICKY,"Social stories for asking in class, accidents, busy toilets, illness and trips.")]

def skill(pid,title):
    c=''.join(f'<li>{html.escape(w)}</li>' for w in cues(pid))
    return f'''<div class="sk"><a class="skh" href="{pid}.html"><img src="thumbs/{pid}.jpg" alt="" width="160" height="90" loading="lazy"><span>{html.escape(title)}</span></a>
<ol class="cue">{c}</ol><p class="tip"><b>Your part:</b> {html.escape(TIP[pid])}</p></div>'''
skills=''.join(f'<section class="grp"><h3>{n} <a href="{hub}">open</a></h3><p class="gd">{d}</p><div class="sks">'+''.join(skill(p,t) for p,t,_ in parts)+'</div></section>' for n,hub,parts,d in GROUPS)

WORDS=[("It is a toilet time, or the buzzer goes","","Buzz means go. (Or: Toilet time.)"),
 ("You see his signs: wiggling, going quiet, holding himself","","Body alarm. Toilet time."),
 ("He needs to go","I need the toilet. (Or he shows his toilet card.)","Thanks for telling me. Off you go."),
 ("In a lesson","May I go to the toilet, please? (Hand up, or toilet card on the desk.)","Yes. (Always.)"),
 ("He can't wait","I need to go now. It's urgent.","Go now. (No questions, no waiting.)"),
 ("After an accident","I had an accident. (Or he shows the card.)","Thank you for telling me. You had an accident. Let's get changed."),
 ("Out and about","Excuse me, where is the toilet, please?","Let's look for the sign together."),
 ("Someone knocks on his stall","Someone's in here.",""),
 ("Busy or noisy toilet","Can we find a quiet toilet?","Yes. Let's find a quieter one."),
 ("Feeling ill","My tummy hurts.","Thank you for telling me. Let's go to the toilet now."),
 ("On a trip","I need the toilet soon.","Thanks for telling me early. We'll stop soon."),
 ("He went on his own","","You went on your own! Pro move! (And a gold star.)")]
wt='<table class="tb words"><thead><tr><th>When</th><th>He says or shows</th><th>You say</th></tr></thead><tbody>'+''.join(f'<tr><td>{html.escape(a)}</td><td><b>{html.escape(b)}</b></td><td>{html.escape(c)}</td></tr>' for a,b,c in WORDS)+'</tbody></table>'

def blank(label,wide=False):
    return f'<div class="fill{" w" if wide else ""}"><span>{label}</span><i></i></div>'
AGREE=''.join(blank(x) for x in ["His words for pee and poop","How he asks (words, card, sign)","His toilet times at school","Toilet he uses at school","Adults he can tell (one or two)","Where his spare clothes bag is kept","Who refills the bag, and when","How far he goes alone now (Helping less, step 1 to 5)","Who to call if there is a worry"])

logdays=['Mon','Tue','Wed','Thu','Fri','Sat','Sun']
logcols=['Toilet trips<br><small>tally, ★ = on his own</small>','Dry checks<br><small>dry ✓ / wet ✗</small>','Accidents<br><small>time and what was happening</small>','Spare bag<br><small>used? needs refill?</small>','What went well','Note from school','Note from home']
logt='<table class="tb log"><thead><tr><th></th>'+''.join(f'<th>{c}</th>' for c in logcols)+'</tr></thead><tbody>'+''.join(f'<tr><th>{d}</th>'+'<td></td>'*len(logcols)+'</tr>' for d in logdays)+'</tbody></table>'

CSS='''.cg h2{margin-top:36px}.cg .box{background:var(--panel);border-radius:20px;padding:6px 22px 16px;margin:18px 0}
.rules{counter-reset:r;list-style:none;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.rules li{background:var(--panel);border-radius:18px;padding:14px 16px 14px 62px;position:relative;min-height:56px}
.rules li::before{counter-increment:r;content:counter(r);position:absolute;left:14px;top:14px;width:36px;height:36px;border-radius:50%;background:var(--accent);color:#fff;font-weight:800;display:grid;place-items:center;font-size:20px}
.rules b{display:block;font-size:19px}
.tb{border-collapse:collapse;width:100%;background:#fff;color:#11313a}.tb th,.tb td{border:1.5px solid #c9e2de;padding:7px 9px;text-align:left;vertical-align:top}
.tb thead th{background:#e6f5f2}
.grp h3{margin:26px 0 2px;font-size:24px}.grp h3 a{font-size:15px;font-weight:600;margin-left:8px}.gd{margin:0 0 8px;color:var(--soft)}
.sks{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:12px}
.sk{background:var(--panel);border-radius:18px;padding:10px 14px 12px;break-inside:avoid}
.skh{display:flex;gap:10px;align-items:center;text-decoration:none;color:var(--ink);font-weight:800;font-size:19px}.skh img{width:96px;height:auto;border-radius:8px;flex:none}
.cue{margin:8px 0 6px;padding-left:1.6em;font-weight:700}.cue li{margin:2px 0}
.tip{margin:6px 0 0;font-size:15px;color:var(--soft)}
.ladder td:first-child{font-weight:800;color:var(--accent);width:3em;text-align:center}
.fill{display:flex;gap:10px;align-items:flex-end;margin:10px 0}.fill span{flex:none;max-width:55%}.fill i{flex:1;border-bottom:2px dotted #9fb0bb;height:1.3em}
.bag{columns:2;font-size:18px;line-height:1.8}.bag .tk{display:inline-block;width:22px;height:22px;border:3px solid #9fb0bb;border-radius:6px;vertical-align:middle;margin-right:8px}
.do{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.do>div{border-radius:16px;padding:4px 18px 10px}.do .y{background:#e3f6ea;color:#11313a}.do .n{background:#fde8e3;color:#11313a}
.printbtns{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.printbtns button{background:var(--accent);color:#fff}.printbtns button.s{background:var(--panel);color:var(--ink)}
.toc{columns:2;margin:10px 0}.toc a{font-weight:600}
/* quick card */
.qc{background:#fff;color:#11313a;border:4px solid var(--accent);border-radius:24px;padding:16px 22px;margin:18px 0}
.qc h2{margin:0 0 4px;font-size:30px}.qc h3{margin:12px 0 4px;font-size:19px;color:#c4501f}
.qcg{display:grid;grid-template-columns:1fr 1fr;gap:4px 26px}.qc ul{margin:0;padding-left:1.2em}.qc li{margin:2px 0}
.qc .say{font-weight:800}.qc .rt{font-weight:700;line-height:1.5}.qc .rt span{white-space:nowrap}
@media(max-width:700px){.qcg{grid-template-columns:1fr}}
.logpage h2{margin-top:10px}.log td{height:58px}.log th{font-size:14px}.log tbody th{width:3em}
@page{size:A4 portrait;margin:11mm}@page land{size:A4 landscape;margin:9mm}
@media print{.series,.printbtns,#inst,#instTip,.toc,.webonly{display:none!important}body{background:#fff;color:#000;font-size:12.5px}.band{padding:0}
 .cg h2{margin-top:16px;font-size:22px;break-after:avoid}.box h3{break-after:avoid}.cg h1{font-size:28px}.box,.sk,.rules li,.qc,.do>div,.tb thead th{-webkit-print-color-adjust:exact;print-color-adjust:exact}
 .box{border:1px solid #ccc;break-inside:avoid;margin:10px 0}.rules li{border:1px solid #ccc;break-inside:avoid;padding:8px 10px 8px 52px}.rules li::before{-webkit-print-color-adjust:exact;print-color-adjust:exact;top:8px;left:10px;width:30px;height:30px;font-size:17px}
 .rules{grid-template-columns:1fr 1fr 1fr;gap:6px}.rules b{font-size:15px}
 .sks{grid-template-columns:1fr 1fr 1fr;gap:6px}.sk{border:1px solid #ccc;padding:6px 8px}.skh{font-size:14px}.skh img{width:64px}.cue{font-size:12px;margin:4px 0}.tip{font-size:11px}
 .grp{break-inside:avoid}.grp h3{font-size:17px;margin-top:10px}.grp h3 a{display:none}.gd{font-size:12px}
 .tb th,.tb td{padding:4px 6px}.words{font-size:12px}
 .pb{break-before:page}.qcpage{break-before:page;break-after:page}.qc{margin:0;border-width:3px;font-size:15.5px}.qc h2{font-size:28px}.qc h3{font-size:19px;margin-top:14px}
 .logpage{page:land;break-before:page}.log td{height:64px}
 body.only-qc .cg .wrap>*:not(.qcpage){display:none!important}body.only-log .cg .wrap>*:not(.logpage){display:none!important}body.only-qc .qcpage,body.only-log .logpage{break-before:auto}
 a{color:inherit;text-decoration:none}}'''

def qc():
    rt=' · '.join(f'<span>{html.escape(w.rstrip("."))}</span>' for w in ["Feel the alarm","Pause","Say it","Walk there","Light on, door shut","Lid up","Turn around","Pants to your knees","Sit all the way back","Feet on the stool","Point it down","Relax","Let the pee out","Stay sitting","Pull three","Fold, fold","Wipe, front to back","Again, until it's white","Underwear up","Pants up","Flush","Water and soap","Scrub for twenty","Rinse and dry","Check your clothes","Light off"])
    return f'''<div class="qcpage"><div class="qc">
<h2>Quick card: same words, same steps</h2>
<p>Keep this by the toilet, in the classroom and in his bag. Everyone who helps him uses these words.</p>
<div class="qcg"><div>
<h3>Toilet times</h3><ul><li>When he wakes up, 20 to 30 minutes after meals, before going out, before bed.</li><li>In between: every 60 to 90 minutes, when his buzzer goes.</li><li>About 3 minutes on the toilet. Nothing came? That's okay, he tried.</li></ul>
<h3>Words we say</h3><ul>
<li>Buzzer: <span class="say">"Buzz means go."</span></li>
<li>His signs: <span class="say">"Body alarm. Toilet time."</span></li>
<li>He went alone: <span class="say">"You went on your own! Pro move!"</span></li></ul>
<h3>Words he may use</h3><ul>
<li class="say">"I need the toilet."</li><li class="say">"May I go to the toilet, please?"</li><li class="say">"I need to go now. It's urgent."</li><li class="say">"I had an accident."</li><li class="say">"My tummy hurts."</li></ul>
</div><div>
<h3>"It's urgent" means go now</h3><ul><li>He may always go when he asks. Never make him wait when he says it's urgent.</li><li>A toilet card on the desk counts as asking.</li></ul>
<h3>After an accident</h3><ul><li>Calm, quiet, private: <span class="say">"Thank you for telling me. Let's get changed."</span></li><li>Spare clothes bag, locked toilet, he does as much as he can.</li><li>Wet clothes in a tied bag. Wash hands. Back to class.</li><li>No scolding, no fuss, no taking stars away. Write it in the log.</li></ul>
<h3>Help less, one step at a time</h3><ul><li>Walk with him, then behind him, then point, then a card, then nothing.</li><li>Praise fast. A star for each toilet success, gold when he went without a reminder.</li></ul>
</div></div>
<h3>The routine, in Rollie's words</h3><p class="rt">{rt}</p>
</div></div>'''

body=f'''<header class="band cg"><div class="wrap">
<nav class="series"><a class="home" href="./">All series</a><a class="home mystars" href="progress.html"><svg viewBox="0 0 40 40" width="18" height="18" aria-hidden="true"><path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#ffc928"/></svg> My stars</a></nav>
<div hidden>{INSTALL}</div>
<h1>Guide for teachers, family and carers</h1>
<p>This guide is for everyone who helps him with the toilet: family, teachers, teaching assistants and carers. He learns fastest when every adult uses <b>the same words, the same steps and the same calm response</b>, at home and at school. The words here are the exact words Rollie uses in the cartoons, so what he hears from you matches what he has watched.</p>
<p>He is a teenager. Talk to him, not about him, keep toilet talk private and low-key, and give him as much say as you can.</p>
<div class="printbtns"><button onclick="print()">Print the whole guide</button><button class="s" data-only="qc">Print the quick card</button><button class="s" data-only="log">Print the home-school log</button></div>
<div class="toc webonly"><a href="#rules">Five things everyone does</a><br><a href="#words">The words we all use</a><br><a href="#times">Toilet times and the buzzer</a><br><a href="#less">Helping less</a><br><a href="#skills">Every skill, step by step</a><br><a href="#play">Play-along lessons and star charts</a><br><a href="#school">The school arrangements</a><br><a href="#oops">When an accident happens</a><br><a href="#dignity">Privacy and dignity</a><br><a href="#doctor">When to get medical advice</a><br><a href="#quick">Quick card</a><br><a href="#log">Home-school log</a></div>

<h2 id="rules">Five things everyone does</h2>
<ol class="rules">
<li><b>Same short words.</b>Use Rollie's cue words below, every time. Fewer words work better than more.</li>
<li><b>He may always go.</b>When he asks, the answer is yes. "It's urgent" means go now.</li>
<li><b>Same toilet times.</b>Home and school keep the same times and the same buzzer.</li>
<li><b>Point, don't tell, and help less.</b>Help only as much as he needs, then a little less each week.</li>
<li><b>Calm about accidents.</b>Brief, private and kind. No scolding, no fuss. Praise him for telling.</li>
</ol>

<h2 id="words">The words we all use</h2>
<p>His side of each line is also on the printable pocket cards in <a href="tricky-stories.html">Tricky moments</a> and <a href="away-cards.html">Toilets away from home</a>. He can say the words or show the card.</p>
{wt}
<p><small>The cartoons say "pee" and "poop", and the stories also say "wee" and "poo". Use the words his family uses, and write them on the agreement page so school uses them too.</small></p>

<h2 id="times">Toilet times and the buzzer</h2>
<div class="box"><ul>
<li><b>Fixed times:</b> when he wakes up, 20 to 30 minutes after each meal, before going out, and before bed.</li>
<li><b>In between:</b> every 60 to 90 minutes, a little shorter than his usual dry time. A vibrating watch or a phone in his pocket buzzes at each toilet time, at home and at school.</li>
<li><b>Each sit is short:</b> about 3 minutes. If nothing comes, that's fine, he tried. Never keep him sitting as a punishment.</li>
<li><b>When it buzzes,</b> say only "Buzz means go." He stops what he is doing and goes. If his body alarm rings between buzzes, that is toilet time too.</li>
<li><b>Stretching the gaps:</b> after 3 dry days in a row, add 15 minutes between buzzer times. If accidents keep happening at the same time of day, add a buzzer time 15 minutes before.</li>
<li>The full day-by-day plan, with a week-1 log, is in the <a href="own-plan.html">parent plan</a>.</li>
</ul></div>

<h2 id="less">Helping less</h2>
<p>Move to the next step after 3 days that go well. If accidents come back, go back one step for a few days. That is normal, not failure. Write the step he is on in the log, so home and school help at the same level.</p>
<table class="tb ladder"><tbody>
<tr><td>1</td><td>Walk with him to the toilet, your hand on his shoulder.</td></tr>
<tr><td>2</td><td>Walk a few steps behind him.</td></tr>
<tr><td>3</td><td>Stay where you are. Point and say "Buzz means go".</td></tr>
<tr><td>4</td><td>Just point, or show the toilet card. No words.</td></tr>
<tr><td>5</td><td>Nothing. The buzzer is his only reminder.</td></tr>
</tbody></table>
<p>Inside the bathroom it works the same way: hand over hand, then a tap on the elbow, then pointing at the picture, then nothing. Many families teach from the end: he finishes the last step himself, then the last two, and so on.</p>

<h2 id="skills" class="pb">Every skill, step by step</h2>
<p>These are the cue words Rollie says at the end of each cartoon, in order. Say them the same way when you help. Each title opens the cartoon.</p>
{skills}

<h2 id="play">Play-along lessons and star charts</h2>
<div class="box"><h3>Watching a lesson together</h3><ul>
<li>Watch at a calm time, with the sound on. Repeats are how it sinks in.</li>
<li>Each cartoon stops a few times for Rollie's question. He taps the right picture to earn a star. If he picks a wrong one, Rollie says "Try again", with no penalty. Let him answer himself; point only if he is stuck.</li>
<li>Under each cartoon there is a game: put the steps in order. It is a good check before a real toilet visit.</li>
<li>Right before a real toilet visit, replay the step he finds hardest, then do it for real straight away.</li>
<li>Stars and "Watched" ticks are saved on the device he uses. They do not travel between home and school devices, so share progress with the log.</li>
</ul></div>
<div class="box"><h3>The star chart</h3><ul>
<li>Use the <a href="own-chart.html">star chart</a> on a tablet, or print it. On screen: tap once for a toilet success, twice for a gold star, a third time to clear.</li>
<li><b>A star</b> for each time he uses the toilet. <b>A gold star</b> when he went without any reminder from a person. A star for dry pants at dry checks too.</li>
<li>Praise within a few seconds, naming what he did: "You went on your own! Pro move!"</li>
<li>He picks a prize for a set number of stars (start with 5 to 10). At school, agree whether school stars count toward the home prize, and send the count home in the log.</li>
<li>Never take stars away. Accidents just don't earn one.</li>
</ul></div>

<h2 id="school" class="pb">The school arrangements</h2>
<div class="box"><h3>The "It's urgent" agreement</h3><ul>
<li>He may <b>always</b> go when he asks, and asking is praised. Many accidents at school happen because a pupil is afraid to ask, or is told to wait.</li>
<li>He asks with his hand up: "May I go to the toilet, please?" Or he puts his toilet card on the desk, so he doesn't have to speak in front of the class.</li>
<li>If the answer is "just a minute", he can wait a little. If he says <b>"I need to go now. It's urgent."</b>, he goes straight away, with no questions.</li>
<li>He uses the agreed toilet and walks straight back to class afterwards.</li>
<li>Tell every adult who teaches him, including supply staff, and the lunch and break-time staff.</li>
</ul></div>
<div class="box"><h3>The spare clothes bag</h3><p>A named bag that stays at school, in an agreed place he can reach. Refill it the same day it comes home.</p>
<div class="bag">{''.join(f'<div><span class="tk"></span>{w}</div>' for w in ['Clean underwear','Clean trousers','Clean socks','Wipes','Two plastic bags for wet clothes','The "I had an accident" card'])}</div></div>
<div class="box"><h3>Our agreement (fill in together)</h3>{AGREE}</div>

<h2 id="oops">When an accident happens</h2>
<div class="box"><ol>
<li><b>Stay calm.</b> Quiet voice, few words: "Thank you for telling me. You had an accident. Let's get changed."</li>
<li><b>Keep it private.</b> Speak to him quietly, away from other pupils. Don't announce it or explain it to the class.</li>
<li><b>Spare clothes bag.</b> He takes it to the agreed toilet, locks the door, takes off the wet clothes, cleans his skin with wipes and puts on clean clothes. Help as much as he needs, then hand over one step at a time.</li>
<li><b>Bag and wash.</b> Wet clothes go in the plastic bag, tied up tight. He washes his hands.</li>
<li><b>Back to normal.</b> He goes back to class or the activity. If he wants, a short "Next time, try to go a little earlier." Then move on.</li>
<li><b>Write it down.</b> Time, what was happening, and whether the bag needs refilling, in the log.</li>
</ol></div>
<div class="do"><div class="y"><h3>Do</h3><ul><li>Praise him for telling you.</li><li>Give him a private way to tell: a quiet word or the card.</li><li>Treat it like any small spill: fix it and move on.</li></ul></div>
<div class="n"><h3>Don't</h3><ul><li>Scold, tease, sigh or lecture.</li><li>Take away stars, play time or rewards.</li><li>Make a big fuss, even a kind one.</li><li>Talk about it in front of others.</li></ul></div></div>
<p>Hiding accidents usually comes from fear of the reaction. The <a href="oops.html">After an accident</a> story tells him he is not in trouble; make sure that is true everywhere.</p>

<h2 id="dignity">Privacy and dignity</h2>
<div class="box"><ul>
<li>The bathroom is a private place. Knock and wait before going in. Door closed, and in public toilets the stall door locked.</li>
<li>Pants down only inside a locked stall. Pants all the way up before unlocking. He uses a stall, not a urinal, while learning.</li>
<li>Name body parts plainly and without fuss. Use the words his family uses.</li>
<li>At school, follow the school's intimate care policy. Where possible, a man helps with personal care in the men's toilets; the accessible toilet is fine for changing.</li>
<li>Keep logs and notes in a closed folder or his bag, not on display. Talk about progress with him, not over his head.</li>
</ul></div>

<h2 id="doctor">When to get medical advice</h2>
<div class="box"><ul>
<li>Poops are hard, painful, or less than every 2 to 3 days. Constipation is a very common hidden cause of accidents.</li>
<li>Peeing hurts, is very frequent, smells strong, or there is blood.</li>
<li>He was doing well and suddenly has many accidents.</li>
<li>With a tummy bug: he can't keep drinks down, has a high fever, blood in his poo, or is very sleepy.</li>
</ul><p><small>Night-time dryness develops separately and usually later. This guide is for the daytime.</small></p></div>

<div id="quick"></div>{qc()}

<div class="logpage" id="log"><h2>Home-school log &nbsp;<small style="font-weight:600">Week of ______________ &nbsp; Helping less step: ____ &nbsp; Stars this week: ____</small></h2>
<p style="margin:2px 0 6px">This sheet travels in his bag every day. School fills in the day, home reads it and adds a note. Keep it private.</p>
{logt}</div>
</div></header>
<script>document.querySelectorAll('[data-only]').forEach(b=>b.onclick=()=>{{const c='only-'+b.dataset.only;document.body.classList.add(c);print();document.body.classList.remove(c)}})</script>
'''
write('carers.html','Guide for teachers, family and carers',"One shared guide for school staff, family and carers: the same words, steps and calm responses as the Jay and Rollie toilet lessons, with a quick card and a home-school log.",body,extra=CSS)
print('wrote carers.html')
