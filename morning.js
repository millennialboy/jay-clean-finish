/* Morning and bedtime, Part 1: Morning routine */
window.LESSON={id:'morning',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,sudsy,closeBG,lounge,hallBG,bedroomBG,sinkBG,rollieInset,handG,chip,check,STAND,RM,dur,clamp,toiletIcon}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0,r:0};return{g,S,draw(){setT(g,`translate(${S.x} ${S.y}) rotate(${S.r}) scale(${S.s})`)}}};
const label=(root,w,x,y,c='#ff7a45')=>{const p=pop(root,`<rect x="${-w.length*12-40}" y="-46" width="${w.length*24+80}" height="92" rx="24" fill="${c}"/>${tx(0,13,38,w,'#fff')}`);p.S.x=x;p.S.y=y;return p};
const pyj=J=>{J.g.style.setProperty('--top','#9ad8c8');J.g.querySelectorAll('[fill="#2f4572"],[fill="#263a61"]').forEach(e=>e.setAttribute('fill','#7cc4b4'));J.g.querySelectorAll('.j-shoe').forEach(e=>e.style.display='none')};
const BRUSH='<g transform="translate(0 -6) rotate(-70)"><rect x="-6" y="-10" width="12" height="90" rx="6" fill="#3f7cf4"/><rect x="-9" y="-34" width="18" height="28" rx="5" fill="#fff"/><path d="M-9 -34 V-6" stroke="#9fdcf2" stroke-width="6"/></g>';
const clock=(root)=>pop(root,`<circle r="70" fill="#ff7a45"/><circle r="56" fill="#fff"/><path d="M0 0 V-40 M0 0 L26 12" stroke="#11313a" stroke-width="8" stroke-linecap="round"/><circle cx="-50" cy="-60" r="20" fill="#ff7a45"/><circle cx="50" cy="-60" r="20" fill="#ff7a45"/><path d="M-40 60 L-50 80 M40 60 L50 80" stroke="#ff7a45" stroke-width="10" stroke-linecap="round"/>`);
const blanket=root=>addG(root,`<path d="M380 560 Q600 520 1110 560 L1120 650 H380Z" fill="#8fb8f5"/><path d="M380 560 Q600 520 1110 560" stroke="#6f9be0" stroke-width="8" fill="none"/>`);

return [
K.introScene({title:'Good Morning!',sub:'Morning and bedtime, Part 1',lines:['t1','t2','t3']}),

{key:'Alarm: up you get',build(root,b){
 root.innerHTML=bedroomBG();
 const J=jay(root,{x:600,y:560,th:0,sh:88,pu:1,lean:6,ua:-10,fa:-20,mouth:'calm'});pyj(J);
 blanket(root);
 const C=clock(root);C.S.x=130;C.S.y=620;C.S.s=1;
 const R=rollieInset(root,1470,200);const st={ring:0};
 const a=b.say('g1a',.4);b.set(st,{ring:1},a+1).fx('ding',a+1).fx('ding',a+1.4).fx('ding',a+1.8).to(J,{mouth:'oops',brow:1,shake:.6},.3,a+1).to(J,{shake:0},.3,a+2).set(st,{ring:0},a+2.6);
 const c=b.say('g1b');b.to(J,{ua:-160,fa:-30,mouth:'open',brow:0},.6,c+.4).to(J,{ua:-10,fa:-20,mouth:'smile'},.6,c+1.6).fx('inhale',c+.4).to(J,{x:1200,y:STAND.y,th:90,sh:0,lean:0,ua:8,fa:-12,mouth:'grin'},1.2,c+2.4,'io');
 return t=>{J.draw(t);C.S.r=st.ring&&!RM?Math.sin(t*40)*10:0;C.draw();R.draw(t)}}},

{key:'Toilet first',build(root,b){
 root.innerHTML=hallBG();
 const J=jay(root,{x:-100,...STAND,mouth:'smile'});pyj(J);
 const R=rollie(root,{x:1500,y:200,s:.45,hold:1,len:20});
 const a=b.say('g2a',.4);b.set(J,{walk:1},a+.2).to(J,{x:1080},4,a+.2,'lin').set(J,{walk:0},a+4.2).to(J,{mouth:'grin'},.3,a+4.3).to(R,{hop:1},.2,a+1).to(R,{hop:0},.2,a+2.4);
 const c=b.say('g2b',Math.max(b.c,a+4.3));b.to(J,{o:0},.6,c+dur('g2b')-.2);
 return t=>{J.draw(t);R.draw(t)}}},

{key:'Wash your face',build(root,b){
 root.innerHTML=sinkBG();
 const water=addG(root,`<rect x="866" y="372" width="28" height="200" rx="14" fill="#9fdcf2" opacity=".85"/>`);const W={o:0};
 const hl=addG(root,handG()).firstChild,hr=addG(root,handG()).firstChild;const st={y:0,splash:0};
 const drops=addG(root,Array.from({length:12},(_,k)=>`<circle r="${8+k%3*4}" fill="#9fdcf2"/>`).join(''));const D=[...drops.children];
 const L1=label(root,'Splash, splash',1300,140),L2=label(root,'Pat dry',1300,260,'#2563eb');
 const R=rollieInset(root,170,200);
 const a=b.say('g3a',.4);b.to(W,{o:1},.3,a+.8).fx('water',a+.8).to(st,{y:1},.6,a+1.6).to(st,{y:0},.5,a+2.4);
 const c=b.say('g3b');b.to(L1.S,{s:1},.35,c,'back').to(st,{y:-1,splash:1},.35,c+.4).fx('swish',c+.6).to(st,{y:0,splash:0},.4,c+1).to(st,{y:-1,splash:1},.35,c+1.4).fx('swish',c+1.6).to(st,{y:0,splash:0},.4,c+2).to(W,{o:0},.3,c+2.6).fx('waterOff',c+2.6).to(L2.S,{s:1},.35,c+3,'back');
 return t=>{op(water,W.o);const y=600-st.y*200;setT(hl,`translate(830 ${y}) rotate(20) scale(-.9 .9)`);setT(hr,`translate(930 ${y}) rotate(-20) scale(.9)`);
  D.forEach((d,k)=>{const an=k/12*Math.PI*2,r=st.splash*(80+(k%4)*30);setT(d,`translate(${880+Math.cos(an)*r} ${y-120+Math.sin(an)*r})`);op(d,st.splash)});[L1,L2].forEach(l=>l.draw());R.draw(t)}}},

{key:'Get dressed',build(root,b){
 root.innerHTML=bedroomBG();
 const J=jay(root,{x:300,...STAND,mouth:'smile'});pyj(J);const st={c:0};
 const flash=addG(root,`<rect width="1600" height="900" fill="#fff"/>`);const F={o:0};
 const L=label(root,'Lay out, then dress',1080,470);
 const a=b.say('g4a',.4);b.to(L.S,{s:1},.35,a+.6,'back').set(J,{walk:1},a+1).to(J,{x:620},1.6,a+1,'lin').set(J,{walk:0},a+3);
 const c=b.say('g4b',Math.max(b.c,a+3.1));b.to(F,{o:1},.3,c+.6).call(s=>{J.g.style.removeProperty('--top');J.g.querySelectorAll('[fill="#7cc4b4"]').forEach(e=>e.setAttribute('fill','#2f4572'));J.g.querySelectorAll('.j-shoe').forEach(e=>e.style.display='')},c+.9).fx('sparkle',c+.9).to(F,{o:0},.4,c+.9).to(J,{ua:-150,fa:-20,wave:1,mouth:'grin'},.4,c+1.4).to(J,{ua:8,fa:-12,wave:0},.4,c+3);
 return t=>{J.draw(t);op(flash,F.o);L.draw()}}},

{key:'Breakfast',build(root,b){
 root.innerHTML=lounge();
 const J=jay(root,{x:560,y:556,pu:1,ua:-60,fa:-100,it:1,item:'<rect x="-4" y="-50" width="8" height="60" rx="4" fill="#aab6bf"/><ellipse cx="0" cy="-52" rx="12" ry="8" fill="#aab6bf"/>',mouth:'smile'});
 addG(root,`<g transform="translate(900 560)"><rect x="-200" y="0" width="400" height="24" rx="10" fill="#c08a5a"/><rect x="-180" y="24" width="20" height="150" fill="#a8744a"/><rect x="160" y="24" width="20" height="150" fill="#a8744a"/><path d="M-120 0 Q-120 -60 -40 -60 H40 Q120 -60 120 0Z" fill="#fff"/><ellipse cx="0" cy="-58" rx="80" ry="10" fill="#ffe2a8"/><rect x="60" y="-80" width="50" height="80" rx="10" fill="#9fdcf2" opacity=".8"/></g>`);
 const R=rollieInset(root,1470,200);
 const a=b.say('g5a',.4);b.to(J,{ua:-90,fa:-110,mouth:'open'},.3,a+1).to(J,{ua:-60,fa:-100,mouth:'smile'},.3,a+1.5).to(J,{ua:-90,fa:-110,mouth:'open'},.3,a+2.2).to(J,{ua:-60,fa:-100,mouth:'grin'},.3,a+2.7);
 return t=>{J.draw(t);R.draw(t)}}},

{key:'Brush your teeth',build(root,b){
 root.innerHTML=closeBG('#e3f2fb','#cde4f2');
 addG(root,`<defs><clipPath id="mclip4"><ellipse cx="560" cy="430" rx="300" ry="390"/></clipPath></defs><ellipse cx="560" cy="430" rx="322" ry="412" fill="#e0b27a"/><ellipse cx="560" cy="430" rx="300" ry="390" fill="#d6f1fb"/>`);
 const mg=addG(root,'');mg.setAttribute('clip-path','url(#mclip4)');
 const F=K.brushFace(mg,{x:560,y:380,s:.95});F.S.paste=1;
 const cn=addG(root,`<circle r="100" fill="#fff"/><circle class="ring" r="86" fill="none" stroke="#3fae7c" stroke-width="18" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="0 541"/><text class="num" y="20" font-size="56" font-weight="800" text-anchor="middle" fill="#11313a" font-family="Lexend,system-ui,sans-serif">2:00</text>`);const ring=cn.querySelector('.ring'),num=cn.querySelector('.num');
 const L=label(root,'Morning and night',1180,580,'#2563eb');
 const st={p:0};const T=dur('g6a')+1.8;
 const a=b.say('g6a',.4);b.to(L.S,{s:1},.35,a+2,'back').set(F.S,{scrub:1},a+1.5).to(st,{p:1},T,a+1.5,'lin');
 for(let k=0;k<5;k++)F.zone(b,k,a+1+k*T/5,.45);
 b.set(F.S,{scrub:0,glow:0,row:-1},a+1.5+T).set(F.S,{c:1},a+2+T).to(F.S,{by:330,bx:150,o:0},.5,a+1.5+T).fx('ding',a+1.5+T).wait(.6);
 return t=>{F.draw(t);setT(cn,'translate(1180 300) scale(1.3)');ring.setAttribute('stroke-dasharray',`${st.p*541} 541`);const sec=Math.round(120*(1-st.p));num.textContent=`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;L.draw()}}},

{key:'Check the schedule',build(root,b){
 root.innerHTML=closeBG('#fff8e1','#fbecc0');
 const steps=['Up','Toilet','Face','Dressed','Breakfast','Teeth','Bag'];
 const S=steps.map((w,k)=>pop(root,`<rect x="-90" y="-90" width="180" height="180" rx="26" fill="#fff"/>${tx(0,-20,30,String(k+1),'#ff7a45')}${tx(0,30,28,w,'#11313a',700)}<g class="ck" transform="translate(60 -64)">${check(26)}</g>`));
 S.forEach((s2,k)=>{s2.S.x=240+k*190;s2.S.y=330;s2.S.s=1});const CK=S.map(s2=>s2.g.querySelector('.ck'));const st={n:0};
 const bag=pop(root,`<rect x="-110" y="-120" width="220" height="250" rx="50" fill="#ff7a45"/><rect x="-70" y="10" width="140" height="80" rx="20" fill="#e5632f"/><path d="M-60 -120 Q0 -190 60 -120" stroke="#2b2f38" stroke-width="16" fill="none"/>`);bag.S.x=800;bag.S.y=660;
 const R=rollieInset(root,170,760);
 const a=b.say('g7a',.4);b.to(bag.S,{s:.9},.4,a+1.2,'back').fx('pop',a+1.2);
 const c=b.say('g7b');for(let k=0;k<7;k++)b.to(st,{n:k+1},.01,c+.4+k*.45).fx('tick',c+.4+k*.45);b.to(R,{hop:1},.2,c+3.6).to(R,{hop:0},.2,c+4.8);
 return t=>{S.forEach(s2=>s2.draw());CK.forEach((c2,k)=>op(c2,k<st.n?1:0));bag.draw();R.draw(t)}}},

K.recapScene({words:['Alarm: up','Toilet first','Wash face','Get dressed','Breakfast','Brush teeth','Check schedule'],ids:['r1','r2','r3','r4','r5','r6','r7'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:K.snap(1),label:"Get up",ok:1},{pic:I.bed,label:"Stay in bed"}]},
 2:{q:'q2',opts:[{pic:I.toilet,label:"Go to the toilet",ok:1},{pic:I.game,label:"Play a game"}]},
 6:{q:'q3',opts:[{pic:I.clock,label:"Two minutes",ok:1},{pic:I.none,label:"Two seconds"}]},
 7:{q:'q4',opts:[{pic:K.snap(7),label:"My schedule",ok:1},{pic:I.screen,label:"The TV"}]}}}};
