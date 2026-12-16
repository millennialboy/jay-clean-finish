/* Tricky moments, Part 2: After an accident (a social story) */
window.LESSON={id:'oops',scenes:K=>{
const {tx,addG,setT,op,jay,closeBG,handG,classroomBG,restroomBG,desk,kid,person,bubble,rollieInset,check,cross,STAND,dur,RM}=K;
const pop=(root,html,x=0,y=0)=>{const g=addG(root,html);const S={s:0,x,y};return{S,draw(){setT(g,`translate(${S.x} ${S.y}) scale(${S.s})`)}}};
const card=(w,ic,fs=32,W=440)=>`<rect x="${-W/2}" y="-56" width="${W}" height="112" rx="30" fill="#fff"/><g transform="translate(${-W/2+62} 0)">${ic}</g>${tx(-W/2+112,12,fs,w,'#11313a',700,'start')}`;
const BAG=`<path d="M-22 -40 Q0 -70 22 -40" stroke="#2b2f38" stroke-width="8" fill="none"/><rect x="-46" y="-42" width="92" height="96" rx="20" fill="#3fae9c"/><rect x="-30" y="0" width="60" height="34" rx="10" fill="#2f8f7f"/>`;
/* a dark patch on the trousers: the plain sign of a wet accident */
const wet=(root,J)=>{const g=addG(root,`<ellipse rx="20" ry="34" fill="#0c1630" opacity=".35"/>`);return t=>{setT(g,`translate(${J.x+J.f*12} ${J.y+36})`);op(g,(J.wet||0)*J.o)}};
const ICON={
 undies:`<path d="M-40 -26 H40 V-8 Q22 0 14 30 H-14 Q-22 0 -40 -8Z" fill="#fff" stroke="#9fb7c0" stroke-width="5" stroke-linejoin="round"/>`,
 pants:`<path d="M-30 -40 H30 L38 40 H10 L0 -6 L-10 40 H-38Z" fill="#2f4572"/><rect x="-30" y="-40" width="60" height="10" fill="#263a61"/>`,
 socks:`<path d="M-30 -40 H-6 V10 Q-6 30 -26 30 H-44 Q-50 16 -36 12 L-30 8Z" fill="#ff7a45"/><path d="M8 -40 H32 V10 Q32 30 12 30 H-6 Q-12 16 2 12 L8 8Z" fill="#ffc928"/>`,
 wipes:`<rect x="-42" y="-28" width="84" height="56" rx="14" fill="#7fd1c3"/><rect x="-20" y="-34" width="40" height="14" rx="6" fill="#fff"/>${tx(0,14,18,'WIPES','#fff',800)}`,
 plastic:`<path d="M-30 -34 L-20 -44 L-10 -34 L10 -34 L20 -44 L30 -34 L36 36 H-36Z" fill="#e8f1ff" stroke="#9fb7c0" stroke-width="4" stroke-linejoin="round"/>`};
return [
K.introScene({title:'After an Accident',sub:'Tricky moments, Part 2',lines:['t1','t2','t3']}),

{key:'Uh oh',build(root,b){
 root.innerHTML=classroomBG();
 const J=jay(root,{...STAND,x:760,f:1,mouth:'smile',wet:0});const W=wet(root,J);
 const fc=pop(root,card('Worried? Embarrassed?',`<circle r="36" fill="#ffd36b"/><circle cx="-12" cy="-8" r="5" fill="#11313a"/><circle cx="12" cy="-8" r="5" fill="#11313a"/><path d="M-14 18 Q0 6 14 18" stroke="#11313a" stroke-width="5" fill="none" stroke-linecap="round"/>`,30,520),1180,520);
 const nm=pop(root,`<rect x="-260" y="-46" width="520" height="92" rx="26" fill="#ffc928"/>${tx(0,12,32,'That feeling is normal','#11313a',800)}`,1180,660);
 const a=b.say('o1a',.4);b.to(J,{wet:1},1.2,a+1.6).to(J,{mouth:'oops',brow:1,lookY:1,look:.3,head:14},.4,a+2.2);
 const c=b.say('o1b');b.to(fc.S,{s:1},.4,c+1.8,'back').fx('pop',c+1.8).to(nm.S,{s:1},.4,c+dur('o1b')-1.6,'back').fx('ding',c+dur('o1b')-1.6).to(J,{lookY:0,head:0,brow:0,mouth:'calm'},.4,c+dur('o1b')-1.2);
 return t=>{J.draw(t);W(t);fc.draw();nm.draw()}}},

{key:'Stop and breathe',build(root,b){
 root.innerHTML=closeBG('#e9f6ff','#d3eafa');
 const J=jay(root,{...STAND,x:430,y:470,s:.95,mouth:'calm',brow:1});
 const ring=addG(root,`<circle r="150" fill="#bfe3ff" opacity=".6"/><circle r="110" fill="#7fc8ea" opacity=".7"/>`);const RG={s:.6};
 const lab=addG(root,'');lab.innerHTML=tx(1080,300,64,'','#11313a',800);const LB=lab.firstChild;const st={w:0};
 const ok=pop(root,card('You are not in trouble',check(30),32,520),1080,640);
 const a=b.say('o2a',.4);b.fx('inhale',a+2).to(RG,{s:1.3},1.6,a+2,'io').set(st,{w:1},a+2).to(J,{lean:-4,head:-6},1.6,a+2,'io').fx('exhale',a+3.8).to(RG,{s:.6},1.8,a+3.8,'io').set(st,{w:2},a+3.8).to(J,{lean:0,head:0,brow:0,mouth:'smile'},1.6,a+3.8,'io');
 const c=b.say('o2b',Math.max(b.c,a+5.8));b.set(st,{w:0},c).to(ok.S,{s:1},.4,c+.4,'back').fx('ding',c+.4).to(J,{mouth:'grin'},.3,c+1);
 return t=>{J.draw(t);setT(ring,`translate(1080 300) scale(${RG.s})`);LB.textContent=['','In...','Out...'][st.w];ok.draw()}}},

{key:'Tell a grown-up',build(root,b){
 root.innerHTML=classroomBG();
 const P=person(root,{x:1180,y:744,s:.86,f:1,badge:0,shirt:'#2f9e6e',pants:'#3a4250',hair:'#5a3a22',look:-1});
 const J=jay(root,{...STAND,x:300,f:1,mouth:'calm',wet:1});const W=wet(root,J);
 const BB=bubble(root,'I had an accident.',-1);BB.S.x=740;BB.S.y=150;
 const cd=pop(root,`<rect x="-160" y="-80" width="320" height="160" rx="22" fill="#fff" stroke="#ff7a45" stroke-width="8"/>${tx(0,-10,30,'I had an','#11313a',800)}${tx(0,32,30,'accident','#11313a',800)}`,560,360);
 const a=b.say('o3a',.4);b.set(J,{walk:1},a+.2).to(J,{x:860},2.4,a+.2,'lin').set(J,{walk:0},a+2.6).to(BB.S,{s:1},.4,a+3,'back').fx('pop',a+3).to(J,{mouth:'open'},.2,a+3.1).to(J,{mouth:'calm'},.2,a+4.2)
  .to(cd.S,{s:1},.4,a+dur('o3a')-1.4,'back').to(J,{ua:-80,fa:-10},.4,a+dur('o3a')-1.4);
 const c=b.say('o3b');b.to(BB.S,{s:0},.3,c).to(cd.S,{s:0},.3,c).to(J,{ua:8,fa:-12,mouth:'smile'},.4,c+.2).to(P,{pa:.7},.5,c+.4,'out').to(P,{pa:0},.5,c+2.4);
 return t=>{P.draw(t);J.draw(t);W(t);BB.draw();cd.draw()}}},

{key:'Spare clothes bag',build(root,b){
 root.innerHTML=closeBG('#eef3ff','#dbe5fb');
 const J=jay(root,{...STAND,x:300,y:470,s:.95,mouth:'smile',it:1,item:BAG,ua:-40,fa:-60});
 addG(root,`<rect x="620" y="120" width="900" height="560" rx="40" fill="#fff"/>${tx(1070,200,42,'My spare clothes bag','#11313a',800)}`);
 const items=[['Underwear',ICON.undies],['Trousers',ICON.pants],['Socks',ICON.socks],['Wipes',ICON.wipes],['Plastic bag',ICON.plastic]];
 const P=items.map(([w,ic],k)=>pop(root,`<rect x="-130" y="-90" width="260" height="180" rx="24" fill="#f2f6fb"/><g transform="translate(0 -20) scale(1.3)">${ic}</g>${tx(0,66,26,w,'#11313a',700)}`,[790,1070,1350,930,1210][k],[340,340,340,550,550][k]));
 const a=b.say('o4a',.4);const ts=[2.6,3.7,4.6,5.3,6.3].map(x=>x*dur('o4a')/7.9);
 P.forEach((p,k)=>b.to(p.S,{s:1},.35,a+ts[k],'back').fx('tick',a+ts[k]));b.to(J,{mouth:'grin'},.3,a+dur('o4a')-.4);
 return t=>{J.draw(t);P.forEach(p=>p.draw())}}},

{key:'Change in the toilet',build(root,b){
 root.innerHTML=restroomBG();
 const J=jay(root,{...STAND,x:1300,f:-1,mouth:'calm',it:1,item:BAG,wet:1});const W=wet(root,J);
 const ind=root.querySelector('.ind0');const L={lock:0};
 const R=rollieInset(root,1470,170,0);
 const steps=[['Wet clothes off',`<circle r="28" fill="#7fc8ea"/>`],['Wipes: front to back',`<g transform="scale(.7)">${ICON.wipes}</g>`],['Clean clothes on',`<g transform="scale(.8)">${ICON.pants}</g>`]];
 const C=steps.map(([w,ic],k)=>pop(root,card(w,ic,28,480),1170,[300,440,580][k]));
 const a=b.say('o5a',.4);b.set(J,{walk:1},a+.4).to(J,{x:220},3,a+.4,'lin').set(J,{walk:0},a+3.4).fx('door',a+3.5).to(J,{o:0},.4,a+3.5).set(L,{lock:1},a+3.9).fx('click',a+3.9)
  .to(C[0].S,{s:1},.4,a+Math.max(4.2,dur('o5a')-1.4),'back').fx('pop',a+Math.max(4.2,dur('o5a')-1.4));
 const c=b.say('o5b',Math.max(b.c,a+4.6));b.to(C[1].S,{s:1},.4,c+.4,'back').fx('pop',c+.4).to(C[2].S,{s:1},.4,c+2.8,'back').fx('pop',c+2.8).to(R,{hop:1},.2,c+3).to(R,{hop:0},.2,c+4);
 return t=>{ind.setAttribute('fill',L.lock?'#e5484d':'#3fbf6a');J.draw(t);W(t);R.draw(t);C.forEach(x=>x.draw())}}},

{key:'Bag it, wash hands',build(root,b){
 root.innerHTML=closeBG('#e3f2fb','#cde4f2');
 addG(root,`<rect x="80" y="110" width="660" height="620" rx="40" fill="#fff" opacity=".85"/><rect x="860" y="110" width="660" height="620" rx="40" fill="#fff" opacity=".85"/>`);
 const bag=addG(root,`<path class="pb" d="M-150 -120 L-110 -170 L-70 -120 L70 -120 L110 -170 L150 -120 L170 170 H-170Z" fill="#e8f1ff" stroke="#9fb7c0" stroke-width="6" stroke-linejoin="round"/><g class="knot" opacity="0"><path d="M-40 -150 Q0 -190 40 -150 Q0 -120 -40 -150Z" fill="#e8f1ff" stroke="#9fb7c0" stroke-width="6"/></g>`);
 const clothes=addG(root,`<g transform="scale(1.6)">${ICON.pants}</g>`);const CL={y:-240,o:1},BG={tie:0,x:410,s:1};
 const KN=bag.querySelector('.knot'),PB=bag.querySelector('.pb');
 const sch=addG(root,`<g transform="scale(2.2)">${BAG}</g>`);const SB={o:0};
 /* the sink, close up */
 addG(root,`<rect x="900" y="470" width="580" height="34" rx="10" fill="#f4f7f9"/><path d="M1010 500 Q1020 650 1190 656 Q1360 650 1370 500Z" fill="#fff" stroke="#d3dbe1" stroke-width="4"/><path d="M1150 470 V380 Q1150 350 1180 350 H1230 V372" stroke="url(#gChrome)" stroke-width="28" fill="none" stroke-linecap="round"/>
  <g transform="translate(1400 400)"><rect x="-40" y="-70" width="80" height="110" rx="16" fill="#7fd1c3"/><rect x="-10" y="-96" width="20" height="28" fill="#9aa6b2"/></g>${tx(1190,200,42,'Wash your hands','#11313a',800)}`);
 const water=addG(root,`<rect x="1220" y="380" width="20" height="130" rx="10" fill="#9fdcf2" opacity=".85"/>`);const WS={w:0,scrub:0};
 const hl=addG(root,handG()).firstChild,hr=addG(root,handG()).firstChild;
 const a=b.say('o6a',.4);b.to(CL,{y:20},1,a+1.4,'in').fx('swish',a+2.2).to(CL,{o:0},.2,a+2.4).to(BG,{tie:1},.6,a+3.2).fx('zip',a+3.2).to(SB,{o:1},.3,a+4).to(BG,{x:560,s:.45},.8,a+4.2,'io').fx('plop',a+5);
 const c=b.say('o6b',Math.max(b.c,a+5.2));b.to(WS,{w:1},.3,c).fx('water',c).to(WS,{scrub:1},.1,c+.8).to(WS,{scrub:0,w:0},.2,c+dur('o6b')+.2).fx('waterOff',c+dur('o6b')+.2);
 return t=>{setT(clothes,`translate(${BG.x} ${300+CL.y})`);op(clothes,CL.o);setT(bag,`translate(${BG.x} ${450}) scale(${BG.s})`);op(KN,BG.tie);
  setT(sch,`translate(560 560)`);op(sch,SB.o);
  op(water,WS.w);
  const sc=WS.scrub&&!RM?Math.sin(t*10)*24:0;setT(hl,`translate(${1180-sc*.5} 520) rotate(28) scale(-.7 .7)`);setT(hr,`translate(${1280+sc*.5} 520) rotate(-28) scale(.7)`)}}},

{key:'Back to class',build(root,b){
 root.innerHTML=classroomBG()+`<g>${kid(1060,568,'#8a5cf6','#1b1410','#c98e62')}</g>${desk(1100,540,300)}`;
 const J=jay(root,{...STAND,x:-120,f:1,mouth:'smile',it:1,item:BAG});
 const KB=bubble(root,'Are you okay?',1);KB.S.x=880;KB.S.y=170;
 const BB=bubble(root,"I'm fine, thanks.",-1);BB.S.x=640;BB.S.y=160;
 const nx=pop(root,`<rect x="-330" y="-56" width="660" height="112" rx="30" fill="#ff7a45"/>${tx(0,14,36,'Next time: go a little earlier','#fff',800)}`,800,800);
 const a=b.say('o7a',.4);b.set(J,{walk:1},a).to(J,{x:620},3,a,'lin').set(J,{walk:0},a+3).to(KB.S,{s:1},.4,a+2.8,'back').fx('pop',a+2.8).to(KB.S,{s:0},.3,a+4.2).to(BB.S,{s:1},.4,a+4.4,'back').fx('pop',a+4.4).to(J,{mouth:'grin'},.3,a+4.4);
 const c=b.say('o7b',Math.max(b.c,a+5));b.to(BB.S,{s:0},.3,c).to(nx.S,{s:1},.4,c+1,'back').fx('sparkle',c+1);
 return t=>{J.draw(t);KB.draw();BB.draw();nx.draw()}}},

K.recapScene({words:['Breathe','Tell a grown-up','Get your bag','Change in toilet','Bag it, wash','Back to class'],ids:['r1','r2','r3','r4','r5','r6'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 2:{q:'q1',opts:[{pic:K.snap(2),label:"Stop and breathe",ok:1},{pic:I.none,label:"Hide it"}]},
 3:{q:'q2',opts:[{pic:K.snap(3),label:"A grown-up I trust",ok:1},{pic:I.no,label:"Nobody"}]},
 6:{q:'q3',opts:[{pic:K.snap(6),label:"In a plastic bag, tied up",ok:1},{pic:I.none,label:"Leave them on the floor"}]}}}};
