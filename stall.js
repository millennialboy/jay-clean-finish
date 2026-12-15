/* Toilets away from home, Part 2: Stall pro */
window.LESSON={id:'stall',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,toiletSVG,lidSVG,closeBG,mallBG,stallBG,rollieInset,person,bubble,handG,chip,check,cross,STAND,RM,dur,NS}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0};return{S,draw(){setT(g,`translate(${S.x} ${S.y}) scale(${S.s})`)}}};
const BAG='<g transform="translate(0 30)"><path d="M-22 -40 Q0 -70 22 -40" stroke="#2b2f38" stroke-width="8" fill="none"/><rect x="-46" y="-42" width="92" height="96" rx="20" fill="#ff7a45"/><rect x="-30" y="0" width="60" height="34" rx="10" fill="#e5632f"/></g>';
/* the stall: background, toilet, lid, Rollie on the holder, Jay, lock + bag on hook */
function stall(root,o={}){
 root.innerHTML=stallBG()+toiletSVG();
 const lidG=document.createElementNS(NS,'g');root.appendChild(lidG);lidG.innerHTML=lidSVG();const lid=lidG.firstChild,btn=root.querySelector('.t-btn');
 const ind=root.querySelector('.lockInd'),bolt=root.querySelector('.lockBolt');
 const hook=addG(root,`<g transform="translate(1400 262)">${BAG}</g>`);
 const R=rollie(root,Object.assign({x:980,y:470,s:.55},o.r||{}));const J=jay(root,o.j);
 const L={a:-7,btn:0,lock:0,bag:0};Object.assign(L,o.l||{});
 const draw=t=>{setT(lid,`translate(494 570) rotate(${L.a})`);setT(btn,`translate(0 ${L.btn*6})`);
  ind.setAttribute('fill',L.lock>.5?'#e5484d':'#3fbf6a');bolt.setAttribute('x',1236+L.lock*36);op(hook,L.bag);R.draw(t);J.draw(t)};
 return{J,R,L,draw};
}
const sitDown=(b,J,at)=>{b.to(J,{lean:24,ua:12,fa:-14,pu:.42},.9,at,'io').to(J,{lean:26,ua:-30,fa:-40},.3,at+.9).to(J,{x:600,y:560,th:0,sh:88},1,at+1.2,'io').to(J,{lean:12,ua:-44,fa:-38,mouth:'calm'},.6,at+2)};
const chips=(root,list,y=120,x0=430,gap=370)=>{const g=addG(root,list.map(w=>`<g>${chip(w,'#ff7a45',300,34)}</g>`).join(''));const G=[...g.children],S=list.map(()=>({s:0}));return{S,draw:()=>G.forEach((c,k)=>setT(c,`translate(${x0+k*gap} ${y}) scale(${S[k].s})`))}};
const SEATED={x:600,y:560,th:0,sh:88,pu:.42,lean:12,ua:-44,fa:-38};
/* public sink close-up: sensor tap, wall soap, hands */
function pubSink(root,st){
 root.innerHTML=closeBG('#e3eef3','#d0e0e8')+`<rect x="340" y="40" width="920" height="260" rx="20" fill="#cfe8f6" stroke="#fff" stroke-width="12"/><path d="M420 260 L540 80 M500 270 L620 90" stroke="#fff" stroke-width="16" opacity=".5" stroke-linecap="round"/>
 <rect x="0" y="540" width="1600" height="360" fill="#dfe6ea"/><rect x="0" y="520" width="1600" height="40" fill="#f4f7f9"/><rect x="0" y="556" width="1600" height="8" fill="rgba(0,0,0,.08)"/>
 <ellipse cx="880" cy="560" rx="300" ry="40" fill="#c9d3da"/><path d="M580 560 Q590 760 880 770 Q1170 760 1180 560Z" fill="#fff"/>
 <path d="M760 530 V400 Q760 340 820 340 H880 V372" stroke="url(#gChrome)" stroke-width="36" fill="none" stroke-linecap="round"/><circle cx="760" cy="470" r="9" fill="#22313a"/><circle class="sensor" cx="760" cy="470" r="5" fill="#e5484d"/>
 <g transform="translate(1340 300)"><rect x="-70" y="-110" width="140" height="190" rx="24" fill="#f4f7f9" stroke="#c9d3da" stroke-width="4"/><rect x="-46" y="-80" width="92" height="70" rx="12" fill="#ff9ec0" opacity=".7"/><rect x="-14" y="80" width="28" height="24" rx="6" fill="#c9d3da"/>${tx(0,40,22,'SOAP','#8aa0ad',800)}</g>`;
 const water=addG(root,`<rect x="866" y="372" width="28" height="200" rx="14" fill="#9fdcf2" opacity=".85"/><path class="wl" d="M874 380 V570 M886 380 V570" stroke="#fff" stroke-width="4" stroke-dasharray="18 22" opacity=".8"/>`);const WL=water.querySelector('.wl');
 const drop=addG(root,`<ellipse rx="16" ry="20" fill="#ff9ec0"/>`);
 const sensor=root.querySelector('.sensor');
 const hl=addG(root,handG()).firstChild,hr=addG(root,handG()).firstChild;
 Object.assign(st,Object.assign({w:0,hx:0,soap:0,scrub:0,d:0},st));
 return t=>{op(water,st.w);setT(WL,`translate(0 ${(t*160)%40})`);sensor.setAttribute('fill',st.w>.5?'#3fbf6a':'#e5484d');
  const sc=st.scrub&&!RM?Math.sin(t*10)*30:0;
  const bx=560+st.hx*290+st.soap*780,by=640-st.hx*120-st.soap*170;
  setT(hl,`translate(${bx-50-sc*.5} ${by}) rotate(${28}) scale(-.9 .9)`);setT(hr,`translate(${bx+50+sc*.5} ${by}) rotate(${-28}) scale(.9)`);
  setT(drop,`translate(1340 ${404+st.d*70})`);op(drop,st.d>0&&st.d<1?1:0)}}
function dryer(root,st){
 root.innerHTML=closeBG('#e3eef3','#d0e0e8')+`<rect x="0" y="760" width="1600" height="140" fill="#dfe6ea"/>
 <g transform="translate(700 250)"><rect x="-200" y="-140" width="400" height="250" rx="40" fill="#f4f7f9" stroke="#c9d3da" stroke-width="6"/><rect x="-200" y="60" width="400" height="50" rx="20" fill="#dfe6ea"/><rect x="-90" y="104" width="180" height="22" rx="10" fill="#8aa0ad"/>${tx(0,-30,36,'HAND DRYER','#8aa0ad',800)}<circle class="dl" cx="140" cy="-90" r="10" fill="#e5484d"/></g>
 <g transform="translate(1320 300)"><rect x="-110" y="-140" width="220" height="220" rx="20" fill="#f4f7f9" stroke="#c9d3da" stroke-width="6"/><rect x="-70" y="70" width="140" height="16" rx="6" fill="#8aa0ad"/><path d="M-50 80 L-50 150 L50 150 L50 80" fill="#fff" stroke="#e1e8ec" stroke-width="3"/>${tx(0,-60,26,'PAPER','#8aa0ad',800)}${tx(0,-24,26,'TOWELS','#8aa0ad',800)}</g>
 <g transform="translate(1320 640)"><path d="M-80 -110 H80 L64 120 H-64Z" fill="#8aa0ad"/><rect x="-90" y="-124" width="180" height="22" rx="8" fill="#6f8796"/></g>`;
 const air=addG(root,`<g stroke="#9fdcf2" stroke-width="8" stroke-linecap="round" fill="none">${[-60,-20,20,60].map(x=>`<path class="al" d="M${700+x} 390 V560" stroke-dasharray="20 26"/>`).join('')}</g>${tx(380,520,80,'ROAR!','#2a8fbf')}`);
 const dl=root.querySelector('.dl');
 const hl=addG(root,handG()).firstChild,hr=addG(root,handG()).firstChild;
 const towel=addG(root,`<rect x="-55" y="-70" width="110" height="140" rx="8" fill="#fff" stroke="#e1e8ec" stroke-width="3"/>`);
 Object.assign(st,Object.assign({on:0,hx:0,rub:0,tw:0,tx2:0},st));
 return t=>{op(air,st.on*(.7+.3*Math.sin(t*20)));[...air.querySelectorAll('.al')].forEach(a=>setT(a,`translate(0 ${(t*300)%46})`));dl.setAttribute('fill',st.on>.5?'#3fbf6a':'#e5484d');
  const r=st.rub&&!RM?Math.sin(t*10)*30:0,bx=560+st.hx*140,by=700-st.hx*140;
  setT(hl,`translate(${bx-50-r*.5} ${by}) rotate(28) scale(-.9 .9)`);setT(hr,`translate(${bx+50+r*.5} ${by}) rotate(-28) scale(.9)`);
  setT(towel,`translate(${1320-st.tx2*0} ${330+st.tw*120}) rotate(${st.tw*8})`);op(towel,st.tw>0?1:0)}}

return [
K.introScene({title:'Stall Pro',sub:'Toilets away from home, Part 2',lines:['t1','t2','t3']}),

{key:'Lock the door',build(root,b){
 const {J,R,L,draw}=stall(root,{j:{x:1210,f:1,...STAND,mouth:'smile',it:1,item:BAG}});
 const ok=pop(root,`<rect x="-150" y="-46" width="300" height="92" rx="24" fill="#fff"/><g transform="translate(-92 0)">${check(28)}</g>${tx(26,13,36,'Locked!','#11313a',800)}`);ok.S.x=1330;ok.S.y=600;
 const a=b.say('p1a',.4);b.fx('door',a+.3).to(J,{ua:-140,fa:-10},.5,a+2.2).set(J,{it:0},a+2.8).set(L,{bag:1},a+2.8).fx('tick',a+2.8).to(J,{ua:8,fa:-12},.5,a+3.1).set(J,{walk:1},a+3.6).to(J,{x:1110},.7,a+3.6,'lin').set(J,{walk:0},a+4.3);
 const c=b.say('p1b',Math.max(b.c,a+4.4));b.to(J,{ua:-80,fa:-8},.5,c+.3).to(L,{lock:1},.3,c+1.6).fx('click',c+1.7).to(J,{mouth:'grin'},.3,c+1.8);
 const d=b.say('p1c');b.to(J,{ua:-86,fa:0},.15,d+.5).to(J,{ua:-80,fa:-8},.15,d+.7).fx('clack',d+.6).to(ok.S,{s:1},.4,d+.9,'back').fx('ding',d+.9).to(J,{ua:8,fa:-12},.5,d+2)
  .to(ok.S,{s:0},.3,d+3.4,'in').set(J,{f:-1},d+3.4).set(J,{walk:1},d+3.4).to(J,{x:816},1.8,d+3.4,'lin').set(J,{walk:0},d+5.2).to(R,{hop:1},.2,d+4).to(R,{hop:0},.2,d+5);
 return t=>{draw(t);ok.draw()}}},

{key:'Check the seat',build(root,b){
 root.innerHTML=closeBG('#e3eef3','#d0e0e8');
 const seat=(x,wet)=>`<g transform="translate(${x} 470)"><ellipse rx="230" ry="150" fill="#fff" stroke="#c9d3da" stroke-width="8"/><ellipse rx="150" ry="90" fill="#bfe2f0"/><ellipse rx="150" ry="90" fill="none" stroke="#e1e8ec" stroke-width="10"/>${wet?`<g class="drops" fill="#7fc8ea">${[[-180,-40],[-150,60],[170,10],[120,-100],[0,120]].map(([dx,dy])=>`<ellipse cx="${dx}" cy="${dy}" rx="16" ry="12"/>`).join('')}</g>`:''}</g>`;
 addG(root,`<rect x="80" y="160" width="660" height="620" rx="40" fill="#fff" opacity=".7"/><rect x="860" y="160" width="660" height="620" rx="40" fill="#fff" opacity=".7"/>${seat(410,0)}${seat(1190,1)}`);
 const drops=root.querySelector('.drops');
 const lab=[pop(root,`${check(44)}`),pop(root,`${tx(0,14,40,'Clean and dry? Sit.','#11313a',800)}`),pop(root,`${cross(44)}`),pop(root,`${tx(0,14,40,'Wet? Wipe it first.','#11313a',800)}`)];
 [[410,240],[410,700],[1190,240],[1190,700]].forEach(([x,y],k)=>{lab[k].S.x=x;lab[k].S.y=y});
 const pad=addG(root,`<rect x="-60" y="-40" width="120" height="80" rx="8" fill="#fff" stroke="#d3dbe1" stroke-width="4"/><path d="M-50 -20 H50 M-50 20 H50" stroke="#eef2f5" stroke-width="4" stroke-dasharray="3 7"/>`);const P={x:1900,y:1100,o:0,wipe:0},D={o:1};
 const R=rollieInset(root,170,200,0);
 const a=b.say('p2a',.4);b.to(lab[0].S,{s:1},.4,a+1.4,'back').fx('ding',a+1.4).to(lab[1].S,{s:1},.4,a+1.7,'back');
 const c=b.say('p2b');b.to(lab[2].S,{s:1},.4,c+.2,'back').fx('boing',c+.2).to(lab[3].S,{s:1},.4,c+.5,'back').to(P,{o:1,x:1190,y:470},.7,c+1.2,'out').to(P,{wipe:1},.3,c+1.9).to(D,{o:0},1.4,c+2,'lin').to(P,{wipe:0},.3,c+3.4).to(P,{x:1900,y:1100},.6,c+3.8,'in').fx('swish',c+1.9);
 b.to(lab[2].S,{s:0},.3,c+3.6).call(()=>{},c+3.6);
 const ck2=pop(root,check(44));ck2.S.x=1190;ck2.S.y=240;b.to(ck2.S,{s:1},.4,c+3.9,'back').fx('ding',c+3.9);
 return t=>{op(drops,D.o);lab.forEach(l=>l.draw());ck2.draw();const w=P.wipe&&!RM?Math.sin(t*9)*120:0;setT(pad,`translate(${P.x+w} ${P.y+(P.wipe?Math.cos(t*9)*40:0)})`);op(pad,P.o);R.draw(t)}}},

{key:'Your usual routine',build(root,b){
 const {J,R,L,draw}=stall(root,{j:{x:816,...STAND,mouth:'smile'},l:{lock:1,bag:1}});
 const C=chips(root,['Sit','Go','Wipe'],110,560,330);
 const a=b.say('p3a',.4);sitDown(b,J,a+1.6);
 const c=b.say('p3b',Math.max(b.c,a+3.2));[0,1,2].forEach(k=>{const at=c+[.1,.6,1.1][k];b.to(C.S[k],{s:1},.35,at,'back').fx('tick',at)});b.to(J,{mouth:'grin'},.3,c+1.5).to(R,{hop:1},.2,c+2).to(R,{hop:0},.2,c+3);
 return t=>{draw(t);C.draw()}}},

{key:'Pants up, then flush',build(root,b){
 const {J,R,L,draw}=stall(root,{j:{...SEATED,mouth:'calm'},l:{lock:1,bag:1}});
 const wh=addG(root,`<g stroke="#5fb6dc" stroke-width="10" fill="none" stroke-linecap="round"><path d="M500 540 q-40 -30 -20 -80"/><path d="M800 540 q40 -30 20 -80"/><path d="M640 520 q0 -40 30 -60"/></g>${tx(250,470,100,'WHOOSH!','#2a8fbf')}`);const W={o:0,s:.6};
 const safe=pop(root,`<rect x="-260" y="-50" width="520" height="100" rx="26" fill="#fff"/>${tx(0,14,38,'Just noise. You\'re safe.','#11313a',800)}`);safe.S.x=1000;safe.S.y=120;
 const a=b.say('p4a',.4);b.to(J,{x:816,y:STAND.y,th:90,sh:0,lean:20,ua:12,fa:-14},1,a+.9,'io').to(J,{pu:1,lean:0,ua:8,fa:-12},.9,a+2,'io').fx('zip',a+2.3).set(J,{f:-1},a+3.2).to(J,{x:700},.4,a+3.2).to(J,{lean:24,ua:-80,fa:-20},.5,a+3.7).to(L,{btn:1},.15,a+4.3).to(L,{btn:0},.25,a+4.6);
 const c=b.say('p4b',Math.max(b.c,a+4.4));b.fx('bigflush',c-.1).to(W,{o:1,s:1},.4,c-.1,'back').to(J,{lean:-6,ua:8,fa:-12,mouth:'open',brow:1,shake:.8,jump:24},.2,c,'out').to(J,{jump:0,shake:0},.3,c+.3,'in').to(R,{hop:1,sqz:1},.2,c+.1).to(R,{hop:0,sqz:0},.3,c+1.6).to(W,{o:0},.8,c+2.2).to(safe.S,{s:1},.4,c+2.6,'back').to(J,{brow:0,mouth:'smile'},.3,c+3);
 const d=b.say('p4c');b.to(J,{ua:120,fa:55,head:6,mouth:'calm'},.5,d+.4).to(J,{ua:8,fa:-12,head:0,mouth:'grin'},.5,d+dur('p4c')+.1);
 return t=>{draw(t);setT(wh,`translate(640 500) scale(${W.s}) translate(-640 -500)`);op(wh,W.o*(.75+.25*Math.sin(t*12)));safe.draw()}}},

{key:'Hands under the tap',build(root,b){
 const st={};const draw=pubSink(root,st);
 const R=rollieInset(root,170,200,0);
 const a=b.say('p5a',.4);b.to(st,{hx:.35},.6,a+.8);
 const c=b.say('p5b');b.to(st,{hx:1},.8,c+1.6,'io').to(st,{w:1},.3,c+2.4).fx('water',c+2.4).to(R,{hop:1},.2,c+2.5).to(R,{hop:0},.2,c+3.6)
  .to(st,{w:0},.2,c+4.4).fx('waterOff',c+4.4).to(st,{soap:1,hx:0},.8,c+4.6,'io').to(st,{d:1},.5,c+5.6,'in').fx('squirt',c+5.6);
 const e=b.say('p5c');b.to(st,{soap:0,hx:1},.8,e,'io').to(st,{scrub:1},.1,e+.8).to(st,{w:1},.2,e+2.4).fx('water',e+2.4).to(st,{scrub:0},.1,e+3.4).to(st,{w:0},.3,e+dur('p5c')+.2).fx('waterOff',e+dur('p5c')+.2);
 return t=>{draw(t);R.draw(t)}}},

{key:'Dry your hands',build(root,b){
 const st={};const draw=dryer(root,st);
 const R=rollieInset(root,170,200,0);
 const a=b.say('p6a',.4);b.to(st,{hx:1},.8,a+1.4,'io').to(st,{on:1},.2,a+2.2).fx('dryer',a+2.2).to(st,{rub:1},.1,a+2.4).to(R,{hop:1,sqz:1},.2,a+2.4).to(R,{hop:0,sqz:0},.2,a+3.6);
 const c=b.say('p6b',Math.max(b.c,a+3.4));b.fx('dryer',c).to(st,{on:0,rub:0},.2,c+2.6).to(st,{hx:0},.6,c+2.8).to(st,{tw:1},.6,c+3.6,'out').fx('swish',c+3.6).to(st,{tw:2.4},.6,c+dur('p6b')-.6,'in').fx('plop',c+dur('p6b'));
 return t=>{draw(t);R.draw(t)}}},

{key:'Back to your grown-up',build(root,b){
 root.innerHTML=mallBG();
 const P=person(root,{x:1250,y:744,s:.95,f:-1,badge:0,shirt:'#8a5cf6',pants:'#2b2f38',hair:'#1b1410',talk:0});
 const J=jay(root,{x:-150,...STAND,mouth:'smile',it:1,item:BAG});
 const R=rollieInset(root,170,200,1);const BB=bubble(root,'All done!',1);BB.S.x=760;BB.S.y=110;
 const a=b.say('p7a',.4);b.set(J,{walk:1},a).to(J,{x:860},3.2,a,'lin').set(J,{walk:0},a+3.2).to(BB.S,{s:1},.4,a+3.4,'back').fx('pop',a+3.4).to(J,{ua:-150,fa:-20,mouth:'grin',wave:1},.4,a+3.4).to(P,{pa:.9},.5,a+3.6,'out').fx('sparkle',a+3.8);
 const c=b.say('p7b',Math.max(b.c,a+3.6));b.to(J,{ua:8,fa:-12,wave:0},.5,c+1).to(P,{pa:0},.5,c+1).to(BB.S,{s:0},.3,c+1.2).to(R,{hop:1},.2,c).to(R,{hop:0},.2,c+1.4);
 return t=>{P.draw(t);J.draw(t);R.draw(t);BB.draw()}}},

K.recapScene({words:['Lock: red','Check the seat','Usual routine','Pants up, flush','Hands under tap','Dry your hands','Back to grown-up'],ids:['r1','r2','r3','r4','r5','r6','r7'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:I.lock,label:"Lock the door",ok:1},{pic:I.open,label:"Leave it open"}]},
 4:{q:'q2',opts:[{pic:K.snap(4),label:"Pants up, then flush",ok:1},{pic:I.none,label:"Flush, then pants up"}]},
 6:{q:'q3',opts:[{pic:I.yes,label:"Yes",ok:1},{pic:I.no,label:"No"}]},
 7:{q:'q4',opts:[{pic:K.snap(7),label:"Back to my grown-up",ok:1},{pic:I.none,label:"Wander off"}]}}}};
