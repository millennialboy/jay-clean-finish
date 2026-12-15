/* Going on my own, Part 2: Jay stays dry */
window.LESSON={id:'dry',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,room,closeBG,hallBG,toiletIcon,chip,check,cross,confetti,STAND,dur,clamp,RM}=K;
const STAR=(r=30,f='#ffc928')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+' '+(Math.sin(a)*rr).toFixed(1)}return `<path d="${d}Z" fill="${f}" stroke="#e0a400" stroke-width="3" stroke-linejoin="round"/>`};
const card=(w,ic,fs=32)=>`<rect x="-180" y="-56" width="360" height="112" rx="30" fill="#fff"/><g transform="translate(-122 0)">${ic}</g>${tx(-82,12,fs,w,'#11313a',700,'start')}`;
const bigJay=(root,o)=>jay(root,{...STAND,x:430,y:470,s:.95,mouth:'smile',...o});
return [
K.introScene({title:'Jay Stays Dry',sub:'Going on my own, Part 2',lines:['t1','t2','t3']}),

{key:'Dry check',build(root,b){
 root.innerHTML=closeBG('#e9f6ff','#d3eafa');
 const J=bigJay(root);
 const gl=addG(root,[0,1,2].map((k)=>`<path d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6Z" fill="#fff" stroke="#7fd0ff" stroke-width="3"/>`).join(''));const GL=[...gl.children];
 const dc=addG(root,card('Dry? Yes!',check(28),36));const DC={s:0};
 const st=addG(root,`<rect x="-140" y="-56" width="280" height="112" rx="30" fill="#fff"/><g transform="translate(-62 0)">${STAR(36)}</g>${tx(10,14,40,'+1','#e0a400',800,'start')}`);const SS={s:0},G={o:0};
 const a=b.say('y1a',.4);b.to(J,{look:.3,lookY:1,head:14,brow:1,mouth:'hmm'},.5,a+1.6).to(J,{ua:-10,fa:-40},.4,a+2.2).to(G,{o:1},.3,a+3).fx('sparkle',a+3);
 const c=b.say('y1b');b.to(DC,{s:1},.4,c,'back').fx('ding',c+.1).to(J,{look:0,lookY:0,head:-4,brow:0,mouth:'grin',ua:8,fa:-12},.4,c+.4).to(SS,{s:1},.4,c+1.4,'back').fx('pop',c+1.4);
 return t=>{J.draw(t);GL.forEach((g,k)=>{const p=(t*1.2+k/3)%1;setT(g,`translate(${400+[-30,40,10][k]} ${[560,620,690][k]}) scale(${Math.sin(p*Math.PI)})`);op(g,G.o)});setT(dc,`translate(1080 300) scale(${DC.s})`);setT(st,`translate(1080 470) scale(${SS.s})`)}}},

{key:'Go early',build(root,b){
 root.innerHTML=closeBG('#eef3ff','#dbe5fb');
 const J=bigJay(root,{x:330});
 const gauge=addG(root,`<defs><linearGradient id="gG" x1="0" x2="1"><stop offset="0" stop-color="#3fae7c"/><stop offset=".5" stroke="" stop-color="#ffc928"/><stop offset="1" stop-color="#e5484d"/></linearGradient></defs>
  <rect x="660" y="120" width="820" height="420" rx="34" fill="#fff"/>${tx(1070,190,40,'How big is the feeling?')}
  <rect x="720" y="260" width="700" height="70" rx="35" fill="url(#gG)"/>${tx(720,420,32,'Small','#3fae7c',800,'start')}${tx(1420,420,32,'Bursting','#e5484d',800,'end')}`);
 const nd=addG(root,`<path d="M0 -30 L-22 -70 H22Z" fill="#11313a"/><rect x="-6" y="-30" width="12" height="100" rx="6" fill="#11313a"/>`);
 const go=addG(root,card('Go now: easy',check(28),30)),rush=addG(root,card('Too late: rush!',cross(28),30));const GO={s:0},RU={s:0};
 const st={v:.05};
 const a=b.say('y2a',.4);b.to(st,{v:.2},1,a+.6).to(GO,{s:1},.4,a+3.4,'back').fx('ding',a+3.4);
 const c=b.say('y2b');b.to(GO,{s:0},.2,c+1.6).to(st,{v:.95},1,c+1.6,'in').to(RU,{s:1},.4,c+2.2,'back').fx('buzz',c+2.2).to(J,{shake:1,mouth:'oops',brow:1},.2,c+2).to(J,{shake:0},.3,c+3.4).to(RU,{s:0},.3,c+3.6).to(st,{v:.18},.8,c+3.6,'io').to(GO,{s:1},.4,c+4.2,'back').to(J,{mouth:'grin',brow:0},.3,c+4.2).fx('sparkle',c+4.3).wait(.4);
 return t=>{J.draw(t);setT(nd,`translate(${720+st.v*700} 330)`);setT(go,`translate(1070 470) scale(${GO.s})`);setT(rush,`translate(1070 470) scale(${RU.s})`)}}},

{key:'Before going out',build(root,b){
 root.innerHTML=hallBG();
 const J=jay(root,{...STAND,x:700,f:1,mouth:'smile'});
 const seq=addG(root,`<rect x="-330" y="-80" width="660" height="160" rx="34" fill="#fff"/><g transform="translate(-200 10)">${toiletIcon(1,'#2563eb')}</g><path d="M-80 0 H60" stroke="#ff7a45" stroke-width="14" stroke-linecap="round"/><path d="M40 -26 L72 0 L40 26" fill="none" stroke="#ff7a45" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(190 0)"><rect x="-44" y="-62" width="88" height="124" rx="8" fill="#b98a5e"/><circle cx="26" cy="4" r="7" fill="#e8d26a"/></g>`);const SQ={s:0};
 const sign=addG(root,`<rect x="-150" y="-110" width="300" height="220" rx="24" fill="#2563eb"/><rect x="-130" y="-90" width="260" height="180" rx="16" fill="#fff"/><g transform="translate(-50 20) scale(.9)">${toiletIcon(1,'#2563eb')}</g><path d="M30 -6 H100 M76 -28 L102 -6 L76 16" stroke="#2563eb" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);const SG={s:0};
 const bub=addG(root,`<rect x="-300" y="-60" width="600" height="120" rx="30" fill="#fff" stroke="#11313a" stroke-width="6"/>${tx(0,16,44,'"Where is the toilet?"')}`);const BU={s:0};
 const a=b.say('y3a',.4);b.to(SQ,{s:1},.4,a+.6,'back').fx('pop',a+.6).to(J,{mouth:'grin'},.3,a+1.4);
 const c=b.say('y3b');b.to(SQ,{s:0},.3,c).to(SG,{s:1},.4,c+.6,'back').to(J,{look:1,lookY:-.6,head:-8},.4,c+.8).fx('ding',c+1.2).to(BU,{s:1},.4,c+3.2,'back').to(J,{mouth:'open'},.2,c+3.3).to(J,{mouth:'grin'},.2,c+4.6);
 return t=>{J.draw(t);setT(seq,`translate(800 160) scale(${SQ.s})`);setT(sign,`translate(1150 200) scale(${SG.s})`);setT(bub,`translate(420 140) scale(${BU.s})`)}}},

{key:'Accident? Fix it',build(root,b){
 root.innerHTML=closeBG('#fff1e2','#f8dfc6');
 const J=bigJay(root,{mouth:'oops',brow:1,look:.4,lookY:.6});
 const L=[['Tell a grown-up',`<circle r="28" fill="#ff7a45"/>${tx(0,10,30,'!','#fff')}`],['Clean up',`<rect x="-30" y="-20" width="60" height="40" rx="10" fill="#7fd0ff"/>`],['Dry clothes',`<path d="M-30 -24 L-12 -30 Q0 -22 12 -30 L30 -24 L36 -4 L22 0 L22 28 H-22 L-22 0 L-36 -4Z" fill="var(--top)"/>`]];
 const G=addG(root,L.map(([w,ic])=>`<g>${card(w,ic,w.length>12?28:32)}</g>`).join(''));const GG=[...G.children],S=L.map(()=>({s:0}));
 const nx=addG(root,`<rect x="-280" y="-56" width="560" height="112" rx="30" fill="#ff7a45"/>${tx(0,14,36,'Next time: go earlier','#fff')}`);const NX={s:0};
 const a=b.say('y4a',.4);b.to(J,{mouth:'smile',brow:0},.3,a+2.6);
 const c=b.say('y4b');[0,1,2].forEach(k=>{const at=c+[.2,1.6,2.8][k];b.to(S[k],{s:1},.4,at,'back').fx('pop',at)});
 const d=b.say('y4c');b.to(J,{mouth:'grin',look:0,lookY:0},.3,d+.4).to(NX,{s:1},.4,d+2.4,'back').fx('sparkle',d+2.4);
 return t=>{J.draw(t);GG.forEach((g,k)=>setT(g,`translate(1080 ${170+k*150}) scale(${S[k].s})`));setT(nx,`translate(1080 680) scale(${NX.s})`)}}},

{key:'Stars add up',build(root,b){
 root.innerHTML=closeBG('#fff6e0','#fbe7bf');
 const J=jay(root,{...STAND,x:1320,y:470,s:.95,f:-1,mouth:'smile'});
 addG(root,`<rect x="80" y="110" width="1060" height="220" rx="34" fill="#fff"/>`+Array.from({length:10},(_,k)=>`<circle cx="${170+k*98}" cy="220" r="40" fill="#fff6e0" stroke="#f0d48a" stroke-width="4"/>`).join(''));
 const SG=addG(root,Array.from({length:10},()=>STAR(36)).join(''));const SS=[...SG.children],sv=SS.map((_,k)=>({s:k<6?1:0}));
 const cnt=addG(root,'');cnt.innerHTML=tx(610,95,44,'','#11313a');const CT=cnt.firstChild;
 const gift=addG(root,`<g class="box"><rect x="-120" y="-90" width="240" height="180" rx="18" fill="#3fae7c"/><rect x="-20" y="-90" width="40" height="180" fill="#ffc928"/></g><g class="lid"><rect x="-136" y="-130" width="272" height="50" rx="14" fill="#4cc28d"/><rect x="-20" y="-130" width="40" height="50" fill="#ffc928"/><path d="M0 -130 C-50 -190 -90 -140 0 -130 C90 -140 50 -190 0 -130Z" fill="#ffc928"/></g>${tx(0,-200,40,'Prize!','#ff7a45')}`);const LID=gift.querySelector('.lid');const GF={s:0,open:0};
 const C=confetti(root);const st={n:6};
 const a=b.say('y5a',.4);for(let k=6;k<10;k++){const at=a+1.4+(k-6)*.5;b.to(sv[k],{s:1},.3,at,'back').fx('tick',at).set(st,{n:k+1},at)}
 const c=b.say('y5b',Math.max(b.c,a+3.6));b.fx('sparkle',c).to(GF,{s:1},.5,c+1,'back').to(GF,{open:1},.5,c+2,'out').fx('cheer',c+2).set(C.st,{cf:c+2},c+2).to(J,{jump:40,ua:-160,fa:-10},.3,c+2,'out').to(J,{jump:0},.3,c+2.3,'in').wait(1.2);
 return t=>{SS.forEach((s,k)=>setT(s,`translate(${170+k*98} 220) scale(${sv[k].s})`));CT.textContent=Math.round(st.n)+' of 10 stars';setT(gift,`translate(610 620) scale(${GF.s})`);setT(LID,`translate(${GF.open*120} ${-GF.open*90}) rotate(${GF.open*30})`);J.draw(t);C.draw()}}},

K.recapScene({words:['Check: dry?','Go early','Toilet first','Accident? Tell','Stars add up'],ids:['r1','r2','r3','r4','r5'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 2:{q:'q1',opts:[{pic:K.snap(2),label:"When the feeling is small",ok:1},{pic:I.hold,label:"When I am bursting"}]},
 3:{q:'q2',opts:[{pic:I.toilet,label:"Use the toilet",ok:1},{pic:I.shoes,label:"Shoes on and go"}]},
 4:{q:'q3',opts:[{pic:I.yes,label:"Yes",ok:1},{pic:I.no,label:"No"}]}}}};
