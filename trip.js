/* Tricky moments, Part 4: Ill or travelling (a social story) */
window.LESSON={id:'trip',scenes:K=>{
const {tx,addG,setT,op,jay,closeBG,hallBG,lounge,bedroomBG,handG,person,bubble,rollieInset,toiletIcon,carScene,trainLoo,check,STAND,dur,RM}=K;
const pop=(root,html,x=0,y=0)=>{const g=addG(root,html);const S={s:0,x,y};return{S,draw(){setT(g,`translate(${S.x} ${S.y}) scale(${S.s})`)}}};
const card=(w,ic,fs=32,W=440)=>`<rect x="${-W/2}" y="-56" width="${W}" height="112" rx="30" fill="#fff"/><g transform="translate(${-W/2+62} 0)">${ic}</g>${tx(-W/2+112,12,fs,w,'#11313a',700,'start')}`;
const CUP='<g transform="translate(6 -14)"><path d="M-20 -34 H20 L16 18 H-16Z" fill="#dff3fb" stroke="#fff" stroke-width="4"/><path d="M-18 -14 H18 L16 18 H-16Z" fill="#7fc8ea"/></g>';
const CASE='<g><rect x="-70" y="-110" width="140" height="190" rx="18" fill="#ff7a45"/><rect x="-30" y="-140" width="60" height="34" rx="10" fill="none" stroke="#2b2f38" stroke-width="10"/><path d="M-70 -30 H70" stroke="#e5632f" stroke-width="8"/><circle cx="-44" cy="88" r="12" fill="#2b2f38"/><circle cx="44" cy="88" r="12" fill="#2b2f38"/></g>';
const CAR='<g transform="scale(.5)"><path d="M-160 40 V-10 Q-150 -40 -100 -44 L-60 -110 H70 L130 -44 Q170 -40 170 0 V40Z" fill="#e5484d"/><path d="M-50 -44 L-26 -96 H0 V-44Z M20 -44 V-96 H60 L100 -44Z" fill="#bfe6ff"/><circle cx="-90" cy="44" r="34" fill="#2b2f38"/><circle cx="100" cy="44" r="34" fill="#2b2f38"/></g>';
/* tummy ache: little wiggles by his tummy */
function ache(root){const g=addG(root,[0,1,2].map(k=>`<path d="M0 0 q10 -12 20 0 t20 0" stroke="#3fae7c" stroke-width="7" fill="none" stroke-linecap="round"/>`).join(''));const C=[...g.children];
 return(x,y,on,t)=>C.forEach((c,k)=>{setT(c,`translate(${x+30+k*8} ${y-40+k*36+(RM?0:Math.sin(t*6+k)*6)})`);op(c,on)})}
return [
K.introScene({title:'Ill or Travelling',sub:'Tricky moments, Part 4',lines:['t1','t2','t3']}),

{key:'Ill? Go straight away',build(root,b){
 root.innerHTML=bedroomBG();
 const J=jay(root,{...STAND,x:700,f:1,mouth:'calm'});const A=ache(root);const st={on:0};
 const go=pop(root,card('Go straight away!',check(28),32,460),1060,200);
 const a=b.say('v1a',.4);b.to(J,{ua:-30,fa:-110,mouth:'oops',brow:1,lean:8,head:8},.5,a+1.2).to(st,{on:1},.3,a+1.4).fx('rumble',a+1.6);
 const c=b.say('v1b');b.to(go.S,{s:1},.4,c+3,'back').fx('ding',c+3).to(st,{on:0},.3,c+dur('v1b')-1.2).to(J,{ua:8,fa:-12,lean:0,head:0,brow:0,mouth:'calm'},.4,c+dur('v1b')-1.2)
  .set(J,{walk:1},c+dur('v1b')-.8).to(J,{x:1750},1.6,c+dur('v1b')-.8,'lin');
 return t=>{J.draw(t);A(J.x,J.y+(-60),st.on,t);go.draw()}}},

{key:'Tell a grown-up',build(root,b){
 root.innerHTML=lounge();
 const P=person(root,{x:1200,y:744,s:.86,f:1,badge:0,shirt:'#8a5cf6',pants:'#2b2f38',hair:'#1b1410',talk:0,look:-1});
 const J=jay(root,{...STAND,x:-150,f:1,mouth:'calm',brow:1});
 const BB=bubble(root,'My tummy hurts.',-1);BB.S.x=860;BB.S.y=130;
 const nf=pop(root,card('Not your fault',check(28),32,420),480,170);
 const a=b.say('v2a',.4);b.set(J,{walk:1},a).to(J,{x:860},2.6,a,'lin').set(J,{walk:0},a+2.6).to(J,{ua:-30,fa:-110},.4,a+2.6).to(BB.S,{s:1},.4,a+2.8,'back').fx('pop',a+2.8).to(J,{mouth:'open'},.2,a+2.9).to(J,{mouth:'calm'},.2,a+4.2).to(P,{pa:.55},.6,a+4.4,'out');
 const c=b.say('v2b');b.to(BB.S,{s:0},.3,c).to(nf.S,{s:1},.4,c+1,'back').fx('ding',c+1).to(J,{ua:8,fa:-12,brow:0,mouth:'smile'},.4,c+1.4);
 return t=>{P.draw(t);J.draw(t);BB.draw();nf.draw()}}},

{key:'Wash well, sip water',build(root,b){
 root.innerHTML=closeBG('#e3f2fb','#cde4f2');
 addG(root,`<rect x="60" y="110" width="760" height="620" rx="40" fill="#fff" opacity=".85"/>${tx(440,190,40,'Wash really well','#11313a',800)}
  <rect x="120" y="470" width="640" height="34" rx="10" fill="#f4f7f9"/><path d="M270 500 Q280 650 440 656 Q600 650 610 500Z" fill="#fff" stroke="#d3dbe1" stroke-width="4"/><path d="M400 470 V380 Q400 350 430 350 H480 V372" stroke="url(#gChrome)" stroke-width="28" fill="none" stroke-linecap="round"/>`);
 const water=addG(root,`<rect x="470" y="380" width="20" height="130" rx="10" fill="#9fdcf2" opacity=".85"/>`);
 const germs=addG(root,[[330,440],[560,420],[380,560],[520,580],[450,500]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="16" fill="#7bc96f"/><circle cx="-5" cy="-3" r="3" fill="#11313a"/><circle cx="5" cy="-3" r="3" fill="#11313a"/></g>`).join(''));
 const hl=addG(root,handG()).firstChild,hr=addG(root,handG()).firstChild;const W={w:0,scrub:0,g:1};
 const J=jay(root,{...STAND,x:1220,y:520,s:.85,f:-1,mouth:'smile',it:0,item:CUP});
 const sip=pop(root,card('Sip water',`<circle r="30" fill="#57b0ff"/>`,32,340),1220,110);
 const a=b.say('v3a',.4);b.to(W,{w:1},.3,a+.6).fx('water',a+.6).to(W,{scrub:1},.1,a+1).to(W,{g:0},2.4,a+1.4).to(W,{scrub:0,w:0},.2,a+dur('v3a')).fx('waterOff',a+dur('v3a')).fx('sparkle',a+3.8);
 const c=b.say('v3b');b.to(sip.S,{s:1},.4,c+.2,'back').fx('pop',c+.2).set(J,{it:1},c+.6).to(J,{ua:-60,fa:-120,head:-10},.6,c+.6).to(J,{ua:8,fa:-12,head:0,mouth:'grin'},.6,c+dur('v3b')-.2);
 return t=>{op(water,W.w);op(germs,W.g);const sc=W.scrub&&!RM?Math.sin(t*10)*24:0;setT(hl,`translate(${400-sc*.5} 520) rotate(28) scale(-.7 .7)`);setT(hr,`translate(${500+sc*.5} 520) rotate(-28) scale(.7)`);J.draw(t);sip.draw()}}},

{key:'Toilet before the trip',build(root,b){
 root.innerHTML=hallBG();
 addG(root,`<g transform="translate(980 640)">${CASE}</g>`);
 const J=jay(root,{...STAND,x:760,f:1,mouth:'smile'});
 const seq=pop(root,`<rect x="-330" y="-80" width="660" height="160" rx="34" fill="#fff"/><g transform="translate(-200 10)">${toiletIcon(1,'#2563eb')}</g><path d="M-80 0 H60" stroke="#ff7a45" stroke-width="14" stroke-linecap="round"/><path d="M40 -26 L72 0 L40 26" fill="none" stroke="#ff7a45" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(200 10)">${CAR}</g>`,700,150);
 const ok=pop(root,card('Toilet first',check(28),32,380),700,330);
 const a=b.say('v4a',.4);b.to(seq.S,{s:1},.4,a+2.4,'back').fx('pop',a+2.4).set(J,{walk:1},a+3.4).to(J,{x:1330},1.8,a+3.4,'lin').set(J,{walk:0},a+5.2).fx('door',a+5.2).to(J,{o:0},.3,a+5.2)
  .fx('flush',a+6.4).set(J,{f:-1},a+7.4).to(J,{o:1},.3,a+7.4).to(ok.S,{s:1},.4,a+7.6,'back').fx('ding',a+7.6).to(J,{mouth:'grin'},.3,a+7.8).wait(1.6);
 return t=>{J.draw(t);seq.draw();ok.draw()}}},

{key:'Tell early on the way',build(root,b){
 const {J,P,S,draw}=carScene(root,{jay:{mouth:'smile'}});
 const BB=bubble(root,'I need the toilet soon.',-1);BB.S.x=560;BB.S.y=120;
 const a=b.say('v5a',.4);b.to(J,{mouth:'calm',brow:1},.3,a+1).to(BB.S,{s:1},.4,a+dur('v5a')-2,'back').fx('pop',a+dur('v5a')-2).to(J,{mouth:'open',brow:0},.2,a+dur('v5a')-1.9).to(J,{mouth:'smile'},.2,a+dur('v5a')-.4);
 const c=b.say('v5b');b.to(BB.S,{s:0},.3,c).to(P,{look:-1},.3,c+.2).to(S,{sign:1},2.4,c+.6,'lin').fx('ding',c+2.8).to(S,{v:.25},1.6,c+3,'io').to(J,{mouth:'grin'},.3,c+3);
 return t=>{draw(t);BB.draw()}}},

{key:'Tiny toilet? Hold the rail',build(root,b){
 const {J,L,S,draw}=trainLoo(root,{j:{x:1060,f:1,mouth:'open'}});
 const R=rollieInset(root,1470,780,0);
 const wh=pop(root,`${tx(0,0,100,'WHOOSH!','#2a8fbf',800)}`,760,220);
 const ok=pop(root,card("That's okay",check(28),32,380),760,360);
 const a=b.say('v6a',.4);b.to(J,{mouth:'smile'},.3,a+2.6).to(J,{shake:.4},.2,a+dur('v6a')-1).to(J,{shake:0},.2,a+dur('v6a'));
 const c=b.say('v6b');b.to(J,{ua:-80,fa:-8},.4,c+.2).to(L,{lock:1},.3,c+.8).fx('click',c+.9).to(J,{ua:8,fa:-12},.4,c+1.3).set(J,{f:-1},c+1.6).set(J,{walk:1},c+1.6).to(J,{x:470},1.6,c+1.6,'lin').set(J,{walk:0},c+3.2).to(J,{ua:-70,fa:-14},.4,c+3.2)
  .fx('bigflush',c+dur('v6b')-3.6).to(wh.S,{s:1},.4,c+dur('v6b')-3.6,'back').to(J,{jump:24,mouth:'open',brow:1},.2,c+dur('v6b')-3.5,'out').to(J,{jump:0},.3,c+dur('v6b')-3.3,'in')
  .to(wh.S,{s:0},.3,c+dur('v6b')-1.6).to(ok.S,{s:1},.4,c+dur('v6b')-1.4,'back').fx('ding',c+dur('v6b')-1.4).to(J,{mouth:'grin',brow:0},.3,c+dur('v6b')-1.2).to(R,{hop:1},.2,c+dur('v6b')-1.2).to(R,{hop:0},.2,c+dur('v6b'));
 return t=>{draw(t);R.draw(t);wh.draw();ok.draw()}}},

K.recapScene({words:['Ill? Go fast','Tell a grown-up','Wash, sip water','Toilet first','Tell early','Hold the rail'],ids:['r1','r2','r3','r4','r5','r6'],intro:'e1',outro:['e2']})
]},
snapAt:{1:11},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:K.snap(1,11),label:"Go straight away",ok:1},{pic:I.wait,label:"Wait a while"}]},
 4:{q:'q2',opts:[{pic:I.toilet,label:"Use the toilet",ok:1},{pic:I.none,label:"Just get in the car"}]},
 5:{q:'q3',opts:[{pic:K.snap(5),label:"Tell my grown-up early",ok:1},{pic:I.none,label:"Say nothing"}]}}}};
