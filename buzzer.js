/* Going on my own, Part 1: Jay's toilet buzzer */
window.LESSON={id:'buzzer',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,room,closeBG,lounge,hallBG,toiletIcon,chip,check,STAND,SEAT,dur,clamp,RM}=K;
const PAD='<g transform="translate(10 -12) rotate(-6)"><path d="M-50 -32 L0 -24 L50 -32 L50 30 L0 38 L-50 30Z" fill="#ff7a45"/><path d="M-44 -26 L0 -19 L0 32 L-44 25Z" fill="#fff"/><path d="M44 -26 L0 -19 L0 32 L44 25Z" fill="#f4f7f9"/><path d="M-36 -12 L-8 -8 M-36 0 L-8 4 M-36 12 L-8 16 M8 -8 L36 -12 M8 4 L36 0 M8 16 L36 12" stroke="#aab6bf" stroke-width="3"/></g>';
const STAR=(r=30,f='#ffc928')=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;d+=(i?'L':'M')+(Math.cos(a)*rr).toFixed(1)+' '+(Math.sin(a)*rr).toFixed(1)}return `<path d="${d}Z" fill="${f}" stroke="#e0a400" stroke-width="3" stroke-linejoin="round"/>`};
function watchPanel(root){
 const g=addG(root,`<circle r="230" fill="#fff"/><path d="M-200 150 L-40 -40 L60 40 L-80 230Z" fill="var(--skin)"/><path d="M-260 260 L-150 90 L-30 200 L-110 300Z" fill="var(--top)"/>
  <g transform="translate(10 0) rotate(40)"><rect x="-38" y="-150" width="76" height="300" rx="20" fill="#3b3f4a"/><rect x="-92" y="-92" width="184" height="184" rx="44" fill="#22252c"/><rect x="-78" y="-78" width="156" height="156" rx="34" fill="#7fd0ff"/>
  <g transform="rotate(-40) translate(4 6) scale(.9)">${toiletIcon(1,'#11313a')}</g></g>
  <g class="vib" stroke="#ff7a45" stroke-width="10" stroke-linecap="round" fill="none"><path d="M-150 -120 q-20 20 0 40"/><path d="M-180 -150 q-30 35 0 70"/><path d="M160 90 q20 -20 0 -40"/><path d="M190 120 q30 -35 0 -70"/></g>
  ${tx(0,-170,44,'Toilet time!','#ff7a45')}`);
 const V=g.querySelector('.vib');return (s,on,t)=>{setT(g,`translate(1180 300) scale(${s}) rotate(${on&&!RM?Math.sin(t*50)*2:0})`);op(V,on)}}
function bodyRings(root){const g=addG(root,[0,1,2].map(()=>`<circle r="60" fill="none" stroke="#ff7a45" stroke-width="10"/>`).join('')+`<circle r="26" fill="#ff7a45"/>${tx(0,13,38,'!','#fff')}`);const C=[...g.children];
 return(x,y,on,t)=>{C.forEach((c,k)=>{if(k>2){setT(c,`translate(${x} ${y}) scale(${on?.9+.15*Math.sin(t*10):0})`);op(c,on);return}const p=((t*.9)+k/3)%1;setT(c,`translate(${x} ${y}) scale(${.4+p*1.6})`);op(c,on*(1-p))})}}
const chips3=(root,list,y=150)=>{const g=addG(root,list.map(([w,ok])=>`<g><rect x="-170" y="-48" width="340" height="96" rx="26" fill="#fff"/><g transform="translate(-118 0)">${ok?check(26):''}</g>${tx(-80,12,list.some(l=>l[0].length>14)?24:30,w,'#11313a',700,'start')}</g>`).join(''));const G=[...g.children],S=list.map(()=>({s:0}));
 return{S,draw:()=>G.forEach((c,k)=>setT(c,`translate(${430+k*370} ${y}) scale(${S[k].s})`))}};

return [
K.introScene({title:"Jay's Toilet Buzzer",sub:'Going on my own, Part 1',lines:['t1','t2','t3']}),

{key:'Buzz! Toilet time',build(root,b){
 root.innerHTML=lounge();
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,it:1,item:PAD,look:.6,lookY:1,head:8,mouth:'smile'});
 const W=watchPanel(root);const st={s:0,on:0};
 const a=b.say('o1a',.5);b.to(st,{s:1},.4,a+2.2,'back').set(st,{on:1},a+2.4).fx('buzz',a+2.4).fx('buzz',a+3.1).to(J,{look:1,lookY:0,head:0,mouth:'open',brow:1,shake:.5},.3,a+2.5).to(J,{shake:0,brow:0},.3,a+3.4).to(R,{hop:1},.2,a+2.6).to(R,{hop:0},.2,a+3.6);
 const c=b.say('o1b');b.set(st,{on:0},c+.4).to(J,{mouth:'grin'},.3,c+2).fx('buzz',c+3.6).set(st,{on:1},c+3.6).set(st,{on:0},c+4.4);
 return t=>{R.draw(t);J.draw(t);W(st.s,st.on,t)}}},

{key:'Stop and go',build(root,b){
 root.innerHTML=lounge();
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,it:1,item:PAD,mouth:'smile'});
 const pad=addG(root,`<g transform="translate(470 560) rotate(-6)">${PAD}</g>`);const PD={o:0};
 const a=b.say('o2a',.5);b.to(J,{ua:-20,fa:-40},.5,a+1.6).set(J,{it:0},a+2.1).set(PD,{o:1},a+2.1).fx('tick',a+2.1).to(J,{ua:-25,fa:-58},.4,a+2.3);
 const c=b.say('o2b');b.to(J,{x:860,y:STAND.y,th:90,sh:0,pu:1,ua:8,fa:-12,mouth:'grin'},1,c+.3,'io').fx('swish',c+.4).set(J,{walk:1},c+1.5).to(J,{x:1750},2.4,c+1.5,'in').to(R,{hop:1,look:1},.2,c+1.6).to(R,{hop:0},.2,c+3);
 return t=>{R.draw(t);J.draw(t);op(pad,PD.o)}}},

{key:'Go by yourself',build(root,b){
 root.innerHTML=hallBG();
 const J=jay(root,{x:-100,...STAND,mouth:'smile'});
 const R=rollie(root,{x:1500,y:200,s:.45,hold:1,len:20});
 const C=chips3(root,[['Light on',1],['Door shut',1],['Lid up',1]],140);
 const a=b.say('o3a',.4);b.set(J,{walk:1},a+.2).to(J,{x:1080},4.4,a+.2,'lin').set(J,{walk:0},a+4.6).to(J,{mouth:'grin',head:-6},.3,a+4.7);
 const c=b.say('o3b',Math.max(b.c,a+4.4));[0,1,2].forEach(k=>{const at=c+[.1,1,1.9][k];b.to(C.S[k],{s:1},.35,at,'back').fx('tick',at)});b.to(R,{hop:1},.2,c+2.4).to(R,{hop:0},.2,c+3.4);
 return t=>{J.draw(t);R.draw(t);C.draw()}}},

{key:'Sit and try',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{x:816,...STAND,mouth:'smile'}});
 const A=chips3(root,[['Came out? Great!',1],['Nothing? You tried!',1]],120),Bc=chips3(root,[['Wipe',1],['Flush',1],['Wash',1]],120);
 const st={a:1,b:0};
 const a=b.say('o4a',.4);b.to(J,{lean:24,ua:12,fa:-14,pu:.42},.9,a+1,'io').to(J,{lean:26,ua:-30,fa:-40},.3,a+1.9).to(J,{x:600,y:560,th:0,sh:88},1,a+2.2,'io').to(J,{lean:12,ua:-44,fa:-38,mouth:'calm'},.6,a+3);
 const c=b.say('o4b',Math.max(b.c,a+3.4));b.to(A.S[0],{s:1},.35,c+.3,'back').fx('ding',c+.4).to(A.S[1],{s:1},.35,c+2.6,'back').fx('pop',c+2.6).to(J,{mouth:'grin'},.3,c+1);
 const d=b.say('o4c');b.set(st,{a:0,b:1},d);[0,1,2].forEach(k=>{const at=d+2+k*.55;b.to(Bc.S[k],{s:1},.3,at,'back').fx('tick',at)});
 return t=>{drawRoom(t);A.draw();Bc.draw();A.S.forEach(s=>{if(!st.a)s.s=0})}}},

{key:'Get a star',build(root,b){
 root.innerHTML=closeBG('#fff6e0','#fbe7bf');
 const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],filled=[[1,1,0,1],[1,1,1,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]];
 let cells='';days.forEach((d,i)=>{cells+=tx(620+i*120,190,28,d,'#4a6870',700);for(let r=0;r<4;r++){cells+=`<rect x="${570+i*120}" y="${215+r*110}" width="100" height="96" rx="16" fill="#fff" stroke="#f0d48a" stroke-width="4"/>`;if(filled[i][r])cells+=`<g transform="translate(${620+i*120} ${263+r*110})">${STAR(32)}</g>`}});
 addG(root,`<rect x="540" y="90" width="890" height="600" rx="34" fill="#fffaf0" stroke="#ffc928" stroke-width="8"/>${tx(985,150,44,'My star chart')}${cells}`);
 const J=jay(root,{...STAND,x:330,y:470,s:.95,mouth:'smile',f:1});
 const S=addG(root,STAR(40,'#ffd84a'));const st={x:400,y:330,s:0,gold:0};
 const glow=addG(root,`<circle r="70" fill="#ffe27a" opacity=".6"/>`);
 const a=b.say('o5a',.4);b.to(J,{ua:-120,fa:-20},.5,a+1.6).to(st,{s:1},.3,a+1.8,'back').to(st,{x:860,y:373},.8,a+2.2,'io').fx('pop',a+3).to(J,{ua:8,fa:-12},.5,a+3);
 const c=b.say('o5b');b.to(st,{gold:1,s:1.3},.3,c+.8,'back').fx('sparkle',c+.8).to(st,{s:1},.3,c+1.2).to(J,{mouth:'grin',jump:30},.25,c+1,'out').to(J,{jump:0},.3,c+1.25,'in');
 return t=>{J.draw(t);setT(S,`translate(${st.x} ${st.y}) scale(${st.s}) rotate(${RM?0:Math.sin(t*3)*6})`);setT(glow,`translate(${st.x} ${st.y}) scale(${st.gold*(1+.1*Math.sin(t*6))})`);op(glow,st.gold*.8)}}},

{key:'Body alarm too',build(root,b){
 root.innerHTML=lounge();
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,it:1,item:PAD,look:.6,lookY:1,head:8,mouth:'smile'});
 const ring=bodyRings(root);const A={on:0};
 const lab=addG(root,`<rect x="-330" y="-56" width="660" height="112" rx="30" fill="#fff"/>${tx(0,16,42,'Body alarm = toilet time','#ff7a45')}`);const LB={s:0};
 const a=b.say('o6a',.5);b.to(R,{hop:.6},.2,a+.4).to(R,{hop:0},.2,a+1.4);
 const c=b.say('o6b');b.to(A,{on:1},.4,c).fx('rumble',c).to(J,{shake:1,mouth:'oops',brow:1,look:0,lookY:0,head:0},.3,c).to(J,{shake:0},.3,c+1.3).to(LB,{s:1},.4,c+1,'back')
  .set(J,{it:0},c+2.4).to(J,{x:860,y:STAND.y,th:90,sh:0,pu:1,ua:8,fa:-12,mouth:'grin',brow:0},1,c+2.6,'io').to(A,{on:0},.3,c+3.2).set(J,{walk:1},c+3.6).to(J,{x:1750},2,c+3.6,'in');
 return t=>{R.draw(t);J.draw(t);ring(J.x+10,J.y-50,A.on,t);setT(lab,`translate(800 150) scale(${LB.s})`)}}},

K.recapScene({words:['Buzz = go','Stop and go','Go by yourself','Sit and try','Get a star','Body alarm too'],ids:['r1','r2','r3','r4','r5','r6'],intro:'e1',outro:['e2']})
]},
snapAt:{2:5,6:7},
order:1,
quiz:K=>{
 const ic=b=>`<svg viewBox="-34 0 268 150" aria-hidden="true">${b}</svg>`;
 const toilet=ic(`<rect x="-34" y="0" width="268" height="150" fill="#e3f4f1"/><rect x="62" y="20" width="76" height="40" rx="10" fill="#fff" stroke="#9fb7c0" stroke-width="4"/><path d="M48 66 H152 Q150 104 112 110 L118 134 H82 L88 110 Q50 104 48 66Z" fill="#fff" stroke="#9fb7c0" stroke-width="4"/><ellipse cx="100" cy="68" rx="44" ry="9" fill="#cfe7ef"/>`);
 const cookie=ic(`<rect x="-34" width="268" height="150" fill="#fff4e0"/><circle cx="100" cy="75" r="50" fill="#d79a52"/><circle cx="80" cy="60" r="8" fill="#5b3a1e"/><circle cx="118" cy="70" r="7" fill="#5b3a1e"/><circle cx="92" cy="96" r="7" fill="#5b3a1e"/><circle cx="122" cy="98" r="5" fill="#5b3a1e"/>`);
 const wait=ic(`<rect x="-34" width="268" height="150" fill="#f1ecfa"/><circle cx="70" cy="48" r="22" fill="#d9a37a"/><path d="M36 140 Q36 80 70 76 Q104 80 104 140Z" fill="#2f9e6e"/><circle cx="148" cy="66" r="34" fill="#fff" stroke="#6b5aa6" stroke-width="7"/><path d="M148 66 V44 M148 66 L164 74" stroke="#6b5aa6" stroke-width="7" stroke-linecap="round"/><text x="148" y="134" font-size="30" font-weight="800" text-anchor="middle" fill="#6b5aa6" font-family="Lexend,sans-serif">...</text>`);
 const thumb=ic(`<rect x="-34" width="268" height="150" fill="#e6f6ea"/><path d="M62 128 V74 H84 L108 26 Q124 26 122 46 L116 70 H150 Q164 72 160 88 L150 120 Q146 130 134 130 Z" fill="#ffc928" stroke="#d99a00" stroke-width="5" stroke-linejoin="round"/><rect x="38" y="72" width="26" height="60" rx="6" fill="#3f7cf4"/>`);
 const sad=ic(`<rect x="-34" width="268" height="150" fill="#fde8e8"/><circle cx="100" cy="75" r="52" fill="#ffd36b"/><circle cx="82" cy="64" r="7" fill="#11313a"/><circle cx="118" cy="64" r="7" fill="#11313a"/><path d="M76 104 Q100 84 124 104" stroke="#11313a" stroke-width="7" fill="none" stroke-linecap="round"/>`);
 const star=ic(`<rect x="-34" width="268" height="150" fill="#fff6d6"/><path d="M100 16l17 37 40 4-30 27 9 40-36-21-36 21 9-40-30-27 40-4z" fill="#ffc928" stroke="#e0a400" stroke-width="5" stroke-linejoin="round"/>`);
 const none=ic(`<rect x="-34" width="268" height="150" fill="#eef1f4"/><circle cx="100" cy="75" r="46" fill="none" stroke="#9aa6b2" stroke-width="10"/><path d="M68 107 L132 43" stroke="#9aa6b2" stroke-width="10" stroke-linecap="round"/>`);
 const watch=ic(`<rect x="-34" width="268" height="150" fill="#eef4ff"/><rect x="80" y="6" width="40" height="138" rx="12" fill="#2b2f38"/><rect x="62" y="38" width="76" height="76" rx="20" fill="#2b2f38"/><rect x="70" y="46" width="60" height="60" rx="14" fill="#9fd3ff"/><circle cx="100" cy="76" r="14" fill="#fff"/>`);
 return {
  1:{q:'q1',opts:[{pic:toilet,label:'Toilet time',ok:1},{pic:cookie,label:'Snack time'}]},
  2:{q:'q2',opts:[{pic:K.snap(3,5),label:'Go now, by myself',ok:1},{pic:wait,label:'Wait for a grown-up'}]},
  4:{q:'q3',opts:[{pic:thumb,label:'Yes! I tried.',ok:1},{pic:sad,label:'No, I did it wrong'}]},
  5:{q:'q4',opts:[{pic:star,label:'A gold star',ok:1},{pic:none,label:'Nothing'}]},
  6:{q:'q5',opts:[{pic:toilet,label:'Go to the toilet now',ok:1},{pic:watch,label:'Wait for the buzzer'}]}}}};
