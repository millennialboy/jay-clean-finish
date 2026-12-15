/* Part 3: Jay lets it go */
window.LESSON={id:'go',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,room,closeBG,chip,check,cross,STAND,dur,clamp,RM,PORC}=K;
const SITTING={x:600,y:560,th:-10,sh:88,ua:-44,fa:-38,lean:14,head:4,pu:.42,mouth:'calm'};
const POOP='<path d="M-64 12 C-66 -16 -30 -26 -6 -18 C18 -32 60 -22 64 6 C66 30 -60 36 -64 12Z" fill="#8b5a2b"/><path d="M-40 -8 C-20 -16 10 -14 30 -10" stroke="#a87444" stroke-width="7" fill="none" stroke-linecap="round"/>';
const glass=`<path d="M-30 -50 H30 L4 0 L30 50 H-30 L-4 0Z" fill="#bde3f5" stroke="#4a6870" stroke-width="6" stroke-linejoin="round"/>`;
function bowl(root,tint){
 root.innerHTML=closeBG()+`<rect x="560" y="10" width="480" height="140" rx="30" fill="#f4f7f9" stroke="${PORC}" stroke-width="5"/><ellipse cx="800" cy="500" rx="360" ry="300" fill="#fff" stroke="${PORC}" stroke-width="5"/><ellipse cx="800" cy="520" rx="250" ry="210" fill="#eef3f6"/><ellipse cx="800" cy="540" rx="190" ry="150" fill="url(#gWater)"/>`;
 const tg=addG(root,`<ellipse cx="800" cy="540" rx="190" ry="150" fill="#f2d34f"/>`);
 const rip=addG(root,[0,1,2].map(()=>`<ellipse cx="800" cy="545" rx="70" ry="50" fill="none" stroke="#fff" stroke-width="7"/>`).join(''));const RP=[...rip.children];
 return{tg,ripple:(p)=>RP.forEach((e,k)=>{const q=clamp(p*1.6-k*.3);setT(e,`translate(800 545) scale(${.3+q*1.6}) translate(-800 -545)`);op(e,q>0&&q<1?1-q:0)})};
}
return [
K.introScene({title:'Jay Lets It Go',sub:'Part 3: pee and poop in the toilet',lines:['t1','t2','t3']}),

{key:'Wait and relax',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SITTING}});
 const hg=addG(root,`<rect x="-110" y="-110" width="220" height="220" rx="40" fill="#fff"/><g transform="scale(1.4)">${glass}<path class="top" d="M-20 -40 H20 L4 -8 L-4 -8Z" fill="#ffb347"/><path class="bot" d="M-20 40 H20 L0 10Z" fill="#ffb347"/></g>`);const TP=hg.querySelector('.top'),BT=hg.querySelector('.bot');const HG={s:0};
 const a=b.say('c1a',.4);b.to(HG,{s:1},.4,a+2.6,'back').fx('pop',a+2.6).to(J,{breathe:2.5},.4,a+1);
 const c=b.say('c1b');b.to(R,{sqz:1},.2,c+.3).to(R,{sqz:0},.2,c+1.6).wait(.6);
 return t=>{drawRoom(t);setT(hg,`translate(1180 230) scale(${HG.s}) rotate(${RM?0:Math.sin(t*1.5)*4})`);const p=(t*.25)%1;setT(TP,`translate(0 ${-0}) scale(1 ${1-p})`);setT(BT,`scale(1 ${p})`)}}},

{key:'Let the pee out',build(root,b){
 const B0=bowl(root);const tg=B0.tg;
 const stream=addG(root,`<rect x="-9" y="-360" width="18" height="360" rx="9" fill="#f2d34f"/><path d="M0 -350 V-10" stroke="#fff6c4" stroke-width="5" stroke-dasharray="20 26"/>`);const SL=stream.lastChild;
 const drops=addG(root,[0,1,2].map(()=>`<path d="M0 -16 C9 -2 11 7 0 14 C-11 7 -9 -2 0 -16Z" fill="#f2d34f"/>`).join(''));const DR=[...drops.children];
 const word=addG(root,tx(0,0,92,'Tinkle, tinkle!','#e0a400'));
 const ck=addG(root,check(56));
 const R=rollie(root,{x:1390,y:760,s:.95,len:20});
 const st={s:0,tint:0,w:0,dr:0,ck:0,rp:0};
 const a=b.say('c2a',.4);b.to(st,{s:1},.4,a+2.4).fx('trickle',a+2.4).to(st,{tint:.35},6,a+2.4,'lin');
 const c=b.say('c2b');b.to(st,{w:1},.4,c+.2,'back').to(R,{hop:1,sqz:1},.2,c+1).to(R,{hop:0,sqz:0},.2,c+2.4);
 const d=b.say('c2c');b.to(st,{w:0},.3,d).to(st,{s:0},.5,d+1.2).fx('waterOff',d+1.6).set(st,{dr:1},d+1.6).set(st,{dr:0},d+3.4).to(st,{ck:1},.4,d+3.6,'back').fx('ding',d+3.6);
 return t=>{op(tg,st.tint);op(stream,st.s);setT(stream,`translate(800 540) scale(1 ${st.s})`);setT(SL,`translate(0 ${(t*200)%46})`);
  DR.forEach((e,k)=>{const p=((t*1.1)+k/3)%1;setT(e,`translate(800 ${200+p*330})`);op(e,st.dr*(p<.9?1:0))});
  B0.ripple(st.s>.5?(t*1.2)%1:0);setT(word,`translate(800 150) rotate(-4) scale(${st.w})`);setT(ck,`translate(1150 300) scale(${st.ck})`);R.draw(t)}}},

{key:'Lean and breathe',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SITTING}});
 const bl=addG(root,`<path d="M0 96 C-8 140 12 180 0 230" stroke="#4a6870" stroke-width="5" fill="none"/><path d="M-12 100 L12 100 L0 86Z" fill="#e0602d"/><ellipse rx="78" ry="94" fill="#ff7a45"/><ellipse cx="-26" cy="-38" rx="16" ry="26" fill="#fff" opacity=".45"/>`);
 const pn=addG(root,`<rect x="-260" y="-60" width="520" height="120" rx="30" fill="#fff"/><g transform="translate(-180 0)">${check(28)}</g>${tx(-140,12,34,'Gentle push','#11313a',700,'start')}`);const PN={o:0};
 const pn2=addG(root,`<rect x="-260" y="-60" width="520" height="120" rx="30" fill="#fff"/><g transform="translate(-180 0)">${cross(28)}</g>${tx(-140,12,34,'No big squeeze','#11313a',700,'start')}`);const PN2={o:0};
 const st={bl:.25,bo:0};
 const a=b.say('c3a',.4);b.to(J,{lean:30,ua:-62,fa:-60,head:-4,mouth:'smile'},.9,a+1.8,'io');
 const c=b.say('c3b');b.to(st,{bo:1},.3,c).fx('inhale',c+.2).to(J,{breathe:3},.3,c+.2).to(J,{breathe:1,mouth:'puff'},.3,c+1.6).fx('exhale',c+1.7).to(st,{bl:.7},1.6,c+1.7,'out').to(J,{mouth:'calm'},.3,c+3.4).fx('inhale',c+3.6).fx('exhale',c+5).to(J,{mouth:'puff'},.3,c+5).to(st,{bl:1},1.6,c+5,'out').to(J,{mouth:'calm'},.3,c+6.6);
 const d=b.say('c3c',Math.max(b.c,c+6.2));b.to(PN,{o:1},.3,d+.2).to(PN2,{o:1},.3,d+1.2).fx('pop',d+.2);
 return t=>{drawRoom(t);setT(bl,`translate(1180 ${300-st.bl*30}) scale(${st.bl})`);op(bl,st.bo);setT(pn,'translate(1180 560)');op(pn,PN.o);setT(pn2,'translate(1180 700)');op(pn2,PN2.o)}}},

{key:'Plop!',build(root,b){
 const B0=bowl(root);op(B0.tg,0);
 const P=addG(root,POOP);const W=addG(root,tx(0,0,120,'Plop!','#ff7a45'));
 const R=rollie(root,{x:1390,y:760,s:.95,len:20});
 const hg=addG(root,`<rect x="-200" y="-60" width="400" height="120" rx="30" fill="#fff"/><g transform="translate(-130 0) scale(.9)">${glass}</g>${tx(30,14,36,'+1 minute','#11313a',800)}`);const HG={s:0};
 const st={y:-200,r:20,rp:0,ww:0};
 const a=b.say('c4a',.4);b.to(st,{y:560,r:-6},.6,.5,'in').fx('plop',1.1).to(st,{rp:1},1.2,1.1,'out').to(st,{ww:1},.35,1.1,'back').to(R,{hop:1,sqz:1},.2,1.4).to(R,{hop:0,sqz:0},.2,2.6);
 const c=b.say('c4b');b.to(st,{ww:0},.3,c).to(HG,{s:1},.4,c+.6,'back');
 return t=>{setT(P,`translate(800 ${st.y}) rotate(${st.r}) scale(1.1)`);B0.ripple(st.rp);setT(W,`translate(1130 300) rotate(-8) scale(${st.ww})`);setT(hg,`translate(560 120) scale(${HG.s})`);R.draw(t)}}},

{key:'Give it time',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SITTING}});
 const cn=addG(root,`<circle r="112" fill="#fff"/><circle class="ring" r="92" fill="none" stroke="#2563eb" stroke-width="18" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="578 578"/><text class="num" y="20" font-size="58" font-weight="800" text-anchor="middle" fill="#11313a" font-family="Lexend,system-ui,sans-serif">3:00</text>`);const ring=cn.querySelector('.ring'),num=cn.querySelector('.num');
 const ok=addG(root,`<rect x="-220" y="-56" width="440" height="112" rx="30" fill="#fff"/><g transform="translate(-150 0)">${check(30,'#3fae7c')}</g>${tx(-104,13,36,"That's okay!",'#11313a',800,'start')}`);const OK={s:0};
 const lt=addG(root,`<rect x="-220" y="-56" width="440" height="112" rx="30" fill="#fff"/><g transform="translate(-150 0)"><circle r="32" fill="#ffc928"/><path d="M0 -18 V0 L14 10" stroke="#11313a" stroke-width="6" fill="none" stroke-linecap="round"/></g>${tx(-104,13,32,'Try again later','#11313a',800,'start')}`);const LT={s:0};
 const st={p:0,co:0};
 const a=b.say('c5a',.4);b.to(st,{co:1},.4,a,'back').to(J,{look:.3,lookY:.6,mouth:'hmm'},.3,a+1).to(OK,{s:1},.4,a+2.6,'back').fx('ding',a+2.6).to(J,{mouth:'smile',look:0,lookY:0},.3,a+2.8);
 const c=b.say('c5b');b.to(st,{p:1},4,c,'lin').to(LT,{s:1},.4,c+3.2,'back').fx('pop',c+3.2);
 const d=b.say('c5c');b.to(R,{hop:1,sqz:1},.2,d+.3).to(R,{hop:0,sqz:0},.2,d+2).to(J,{mouth:'grin'},.3,d+.5);
 return t=>{drawRoom(t);setT(cn,`translate(1200 220) scale(${st.co})`);ring.setAttribute('stroke-dasharray',`${(578*(1-st.p)).toFixed(1)} 578`);const s=Math.round(180*(1-st.p));num.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');setT(ok,`translate(1200 470) scale(${OK.s})`);setT(lt,`translate(1200 610) scale(${LT.s})`)}}},

{key:"What's next",build(root,b){
 root.innerHTML=closeBG('#eef3ff','#dbe5fb');
 const L=addG(root,`<rect x="80" y="90" width="680" height="640" rx="36" fill="#fff"/>${tx(420,170,52,'Did a poop?')}<rect x="280" y="380" width="280" height="210" rx="26" fill="#d8f2ed"/>${K.padSVG(320,420,200,130,0)}${tx(420,650,40,'Clean finish (Part 4)','#ff7a45',800)}`);
 const R=rollie(root,{x:420,y:280,s:.8,len:20});
 const Rt=addG(root,`<rect x="840" y="90" width="680" height="640" rx="36" fill="#fff"/>${tx(1180,170,52,'Only pee?')}${[0,1,2].map(k=>`<path transform="translate(${1120+k*60} ${330+(k%2)*30})" d="M0 -26 C14 -4 18 10 0 22 C-18 10 -14 -4 0 -26Z" fill="#f2d34f"/>`).join('')}<g transform="translate(1180 520)">${check(56)}</g>${tx(1180,650,40,'Then stand up','#2563eb',800)}`);
 const st={l:.35,r:.35,ls:1,rs:1};
 const a=b.say('c6a',.4);b.to(st,{l:1,r:1},.4,a+.5);
 const c=b.say('c6b');b.to(st,{r:.3,ls:1.04},.3,c).to(R,{hop:1},.2,c+1.3).to(R,{hop:0},.2,c+2.4).fx('sparkle',c+1.3);
 const d=b.say('c6c');b.to(st,{r:1,l:.3,ls:1,rs:1.04},.3,d).fx('ding',d+2.4);
 return t=>{op(L,st.l);setT(L,`translate(420 410) scale(${st.ls}) translate(-420 -410)`);R.o=st.l;R.draw(t);op(Rt,st.r);setT(Rt,`translate(1180 410) scale(${st.rs}) translate(-1180 -410)`)}}},

{key:'Accident? Tell someone',build(root,b){
 root.innerHTML=closeBG('#fff1e2','#f8dfc6');
 const J=jay(root,{...STAND,x:430,y:470,s:.95,mouth:'oops',brow:1,look:.4,lookY:.6});
 const bub=addG(root,`<path d="M800 110 H1460 Q1500 110 1500 150 V290 Q1500 330 1460 330 H900 L820 390 L840 330 H800 Q760 330 760 290 V150 Q760 110 800 110Z" fill="#fff" stroke="#11313a" stroke-width="6"/>${tx(1130,240,56,'"I had an accident."')}`);const BU={s:0};
 const items=[['Clean up',`<rect x="-50" y="-34" width="100" height="68" rx="16" fill="#7fd0ff"/><path d="M-30 -10 H30 M-30 10 H20" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`],['Change clothes',`<path d="M-50 -40 L-20 -50 Q0 -36 20 -50 L50 -40 L60 -6 L36 0 L36 46 H-36 L-36 0 L-60 -6Z" fill="var(--top)"/>`],['No big deal',`<path d="M0 40 C-60 0 -56 -46 -24 -46 C-10 -46 0 -36 0 -26 C0 -36 10 -46 24 -46 C56 -46 60 0 0 40Z" fill="#ff7a8a"/>`]];
 const IG=addG(root,items.map(([n,ic])=>`<g><rect x="-115" y="-110" width="230" height="230" rx="30" fill="#fff"/><g transform="translate(0 -20)">${ic}</g>${tx(0,90,n.length>11?24:28,n,'#11313a',800)}</g>`).join(''));const IC=[...IG.children];const is=items.map(()=>({s:0}));
 const a=b.say('c7a',.4);b.to(BU,{s:1},.5,a+3.6,'back').fx('pop',a+3.6).to(J,{mouth:'open',brow:0},.2,a+3.7).to(J,{mouth:'smile'},.2,a+5.2);
 const c=b.say('c7b');[0,1,2].forEach(k=>b.to(is[k],{s:1},.4,c+[.2,1.4,3.2][k],'back').fx('pop',c+[.2,1.4,3.2][k]));b.to(J,{mouth:'grin',look:0,lookY:0},.3,c+3.3).fx('sparkle',c+3.4);
 return t=>{J.draw(t);setT(bub,`translate(1130 220) scale(${BU.s}) translate(-1130 -220)`);IC.forEach((g,k)=>setT(g,`translate(${880+k*260} 590) scale(${is[k].s})`))}}},

K.recapScene({words:['Wait, relax','Let pee out','Lean, breathe','Push gently','Plop!','Give it time','Tell if accident'],ids:['r1','r2','r3','r4','r5','r6','r7'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:I.yes,label:"Yes"},{pic:I.no,label:"No",ok:1}]},
 3:{q:'q2',opts:[{pic:K.snap(3),label:"Lean forward and breathe",ok:1},{pic:I.hold,label:"Hold my breath"}]},
 5:{q:'q3',opts:[{pic:I.clock,label:"Give it a little time",ok:1},{pic:I.none,label:"Give up straight away"}]},
 6:{q:'q4',opts:[{pic:K.snap(6),label:"Tell a grown-up",ok:1},{pic:I.sad,label:"Hide it"}]}}}};
