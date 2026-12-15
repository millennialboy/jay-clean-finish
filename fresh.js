/* Part 5: Jay's fresh finish */
window.LESSON={id:'fresh',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,sudsy,room,closeBG,sinkBG,handG,chip,check,STAND,SEAT,dur,clamp,RM}=K;
const SUD={x:1220,y:440,s:.85};
function sink(root,st){
 root.innerHTML=sinkBG();
 const S=sudsy(root,SUD);
 const water=addG(root,`<rect x="866" y="372" width="28" height="200" rx="14" fill="#9fdcf2" opacity=".85"/><path class="wl" d="M874 380 V570 M886 380 V570" stroke="#fff" stroke-width="4" stroke-dasharray="18 22" opacity=".8"/>`);const WL=water.querySelector('.wl');
 const bubbles=addG(root,Array.from({length:22},(_,k)=>`<circle r="${10+(k*7)%14}" fill="#fff" stroke="#a7d3ec" stroke-width="3"/>`).join(''));const BB=[...bubbles.children];
 const hl=addG(root,handG()).firstChild,hr=addG(root,handG()).firstChild;
 const towel=addG(root,`<path d="M-170 -110 H170 V110 Q0 130 -170 110Z" fill="#ff8a65"/><rect x="-170" y="60" width="340" height="16" fill="#fff" opacity=".55"/>`);
 Object.assign(st,Object.assign({w:0,soapX:0,scrub:0,m:0,bub:0,tw:-1300,dry:0},st));
 const draw=t=>{
  S.draw(t);op(water,st.w);setT(WL,`translate(0 ${(t*160)%40})`);
  const R0=RM?0:1,sc=st.scrub*R0*Math.sin(t*10)*34,dr=st.dry*R0*Math.sin(t*9)*40,cx=st.scrub*R0*Math.cos(t*8),sy=st.scrub*R0*Math.sin(t*8);
  let L=[830-sc*.6-dr,520,28],Rr=[930+sc*.6+dr,520,-28];
  if(st.scrub){const m=st.m;
   if(m===1){L=[840,540,12];Rr=[870+cx*22,470+sy*14,-14]}
   if(m===2){L=[835,520+sy*18,40];Rr=[885,520-sy*18,-40]}
   if(m===3){L=[830,530,24];Rr=[900,480,-80+sy*22]}
   if(m===4){L=[830,530,24];Rr=[905+cx*10,470+sy*8,-60]}}
  const sx=st.soapX;setT(hr,`translate(${Rr[0]+sx*290} ${Rr[1]-sx*90}) rotate(${Rr[2]+sx*28}) scale(.9)`);setT(hl,`translate(${L[0]} ${L[1]}) rotate(${L[2]}) scale(-.9 .9)`);
  BB.forEach((c2,k)=>{const ph=(t*.45+k*.137)%1;const x=880+Math.sin(k*2.3+t)*130;const y=480-ph*220;setT(c2,`translate(${x} ${y})`);op(c2,st.bub*(1-ph))});
  setT(towel,`translate(${880+st.tw+dr*.3} 500)`);
 };
 return{S,draw};
}
const mirrorJay=(root,init)=>{const cp=`<clipPath id="mclip"><ellipse cx="600" cy="420" rx="300" ry="380"/></clipPath>`;addG(root,`<defs>${cp}</defs><ellipse cx="600" cy="420" rx="322" ry="402" fill="#e0b27a"/><ellipse cx="600" cy="420" rx="300" ry="380" fill="#d6f1fb"/>`);
 const g=addG(root,'');g.setAttribute('clip-path','url(#mclip)');addG(g,`<path d="M380 120 L520 60 M420 220 L620 80" stroke="#fff" stroke-width="20" opacity=".5" stroke-linecap="round"/>`);return jay(g,init)};

return [
K.introScene({title:"Jay's Fresh Finish",sub:'Part 5: flush, dress, wash',lines:['t1','t2','t3'],sudsy:{x:300,y:690,s:.8}}),

{key:'Underwear, then pants',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SEAT,pu:.42}});
 const c1=addG(root,`<rect x="-190" y="-50" width="380" height="100" rx="26" fill="#fff"/><g transform="translate(-130 0)">${check(28)}</g>${tx(-90,13,34,'Underwear','#11313a',700,'start')}`),c2=addG(root,`<rect x="-190" y="-50" width="380" height="100" rx="26" fill="#fff"/><g transform="translate(-130 0)">${check(28)}</g>${tx(-90,13,34,'Then pants','#11313a',700,'start')}`);const C1={s:0},C2={s:0};
 const a=b.say('d1a',.4);b.to(J,{lean:28,ua:-40,fa:-40},.5,a+1).to(J,{x:830,y:471,th:90,sh:0,ua:6,fa:-20},1.1,a+1.4,'io').to(J,{lean:0},.6,a+2.2).fx('swish',a+1.5).to(J,{pu:.8,fa:-35,ua:-4},1.2,a+3,'io').to(C1,{s:1},.4,a+4.2,'back').fx('tick',a+4.2);
 const c=b.say('d1b',Math.max(b.c,a+4.6));b.to(J,{pu:1},.8,c+.4,'io').fx('zip',c+.6).to(J,{ua:8,fa:-12,mouth:'grin'},.4,c+1.2).to(C2,{s:1},.4,c+1.2,'back').fx('ding',c+1.3).wait(.5);
 return t=>{drawRoom(t);setT(c1,`translate(1220 160) scale(${C1.s})`);setT(c2,`translate(1220 290) scale(${C2.s})`)}}},

{key:'Flush',build(root,b){
 const {J,R,L,drawRoom}=room(root,{j:{x:640,f:-1,...STAND,mouth:'smile'}});
 const wh=addG(root,`<g stroke="#5fb6dc" stroke-width="10" fill="none" stroke-linecap="round"><path d="M500 540 q-40 -30 -20 -80"/><path d="M800 540 q40 -30 20 -80"/><path d="M640 520 q0 -40 30 -60"/></g>${tx(230,500,84,'Whoosh!','#2a8fbf')}`);const W={o:0,s:.6};
 const a=b.say('d2a',.4);b.to(J,{lean:24,ua:-80,fa:-20},.6,a+.6).to(L,{a:90},.8,a+1,'in').fx('clack',a+1.75).to(J,{lean:34,ua:-112,fa:14},.6,a+2).to(L,{btn:1},.15,a+2.6).to(L,{btn:0},.25,a+2.9).fx('flush',a+2.6);
 b.to(W,{o:1,s:1},.5,a+2.7,'back');
 const c=b.say('d2b',a+3.3);b.to(J,{lean:0,ua:8,fa:-12,mouth:'grin'},.6,c).to(R,{hop:1,sqz:1},.2,c+.2).to(R,{hop:0,sqz:0},.3,c+1.6).to(W,{o:0},.6,c+1.4);
 return t=>{drawRoom(t);setT(wh,`translate(640 500) scale(${W.s}) translate(-640 -500)`);op(wh,W.o*(.75+.25*Math.sin(t*12)))}}},

{key:'Water and soap',build(root,b){
 const st={};const {S,draw}=sink(root,st);
 const a=b.say('d4a',.4);b.to(S,{hop:1},.2,a).to(S,{hop:0},.2,a+1.2).to(st,{w:1},.4,a+2.2).fx('water',a+2.2);
 const c=b.say('d4b');b.to(st,{soapX:1},.7,c+.6).to(S,{pump:1,sq:1},.15,c+1.4).fx('squirt',c+1.4).to(S,{pump:0,sq:0},.25,c+1.6).to(st,{soapX:0},.6,c+1.9).to(S,{brow:1},.2,c+1.9).to(S,{brow:0},.3,c+2.6);
 return draw}},

{key:'Scrub everywhere',build(root,b){
 const st={w:1};const {S,draw}=sink(root,st);
 const words=['Palms','Backs','Between fingers','Thumbs','Fingertips'],ids=['d5a','d5b','d5c','d5d'];
 const lab=addG(root,words.map(w=>`<g>${chip(w,'#ff7a45',w.length>10?330:230,34)}</g>`).join(''));const LB=[...lab.children];
 const cn=addG(root,`<circle r="92" fill="#fff"/><circle class="ring" r="80" fill="none" stroke="#ff7a45" stroke-width="16" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="0 503"/><text class="num" y="28" font-size="80" font-weight="800" text-anchor="middle" fill="#11313a" font-family="Lexend,system-ui,sans-serif">0</text>`);const ring=cn.querySelector('.ring'),num=cn.querySelector('.num');
 Object.assign(st,{lab:-1,n:0,co:0});
 b.set(st,{scrub:1,m:0,lab:0},.4).to(st,{bub:1},1.5,.6);
 const a=b.say('d5a',.4);
 const b1=b.say('d5b');b.set(st,{m:1,lab:1},b1);
 const b2=b.say('d5c');b.set(st,{m:2,lab:2},b2);
 const b3=b.say('d5d');b.set(st,{m:3,lab:3},b3).set(st,{m:4,lab:4},b3+.9);
 const e=b.say('d5e');b.set(st,{m:0,lab:-1},e).to(st,{co:1},.4,e+.3,'back');
 const ms=[0,1,2,3,4];
 for(let k=1;k<=20;k++){const at=b.c;b.set(st,{n:k},at).fx('tick',at);if(k%4===1)b.set(st,{m:ms[Math.floor(k/4)%5]},at);b.say('n'+k,at,Math.max(.15,1-dur('n'+k)))}
 b.to(S,{hop:1},.2,b.c).to(S,{hop:0},.2,b.c+1).fx('ding',b.c).wait(.6);
 return t=>{draw(t);LB.forEach((g,k)=>{setT(g,`translate(800 120) scale(${st.lab===k?1:0})`)});setT(cn,`translate(250 230) scale(${st.co})`);ring.setAttribute('stroke-dasharray',`${(st.n/20*503).toFixed(1)} 503`);num.textContent=Math.round(st.n)}}},

{key:'Rinse and dry',build(root,b){
 const st={w:1,bub:1};const {S,draw}=sink(root,st);
 const a=b.say('d6a',.4);b.set(st,{scrub:1,m:0},.4).to(st,{bub:0},1.4,a+.4).to(st,{w:0,scrub:0},.4,a+2.6).fx('waterOff',a+2.6).fx('click',a+2.6);
 const c=b.say('d6b');b.to(st,{tw:0},.7,c+.2,'out').to(st,{dry:1},.2,c+.8).to(st,{dry:0},.2,c+2.6).to(st,{tw:1000},.7,c+2.8,'in').fx('ding',c+3.5).to(S,{hop:1},.2,c+3.5).to(S,{hop:0},.2,c+4.5).wait(.4);
 return draw}},

{key:'Check clothes',build(root,b){
 root.innerHTML=closeBG('#f3ecff','#e4d9fb');
 const J=mirrorJay(root,{...STAND,x:600,y:390,s:.85,mouth:'smile'});
 const items=['Pants all the way up','Shirt straight'];
 const CK=addG(root,items.map(w=>`<g><rect x="-280" y="-50" width="560" height="100" rx="26" fill="#fff"/><g class="c" transform="translate(-220 0)">${check(28)}</g>${tx(-180,12,32,w,'#11313a',700,'start')}</g>`).join(''));const CG=[...CK.children],cs=items.map(()=>({o:0,c:0}));
 const lg=addG(root,`<rect x="-230" y="-56" width="460" height="112" rx="30" fill="#ff7a45"/>${tx(0,16,44,'Looking good!','#fff')}`);const LG={s:0};
 const a=b.say('d3a',.4);b.to(J,{look:1,lookY:1,head:10},.4,a+.6).to(cs[0],{o:1},.3,a+2.2).to(cs[0],{c:1},.3,a+2.8).fx('tick',a+2.8).to(J,{ua:-40,fa:-60},.4,a+3.2).to(cs[1],{o:1},.3,a+3.6).to(cs[1],{c:1},.3,a+4.2).fx('tick',a+4.2).to(J,{ua:8,fa:-12,look:0,lookY:0,head:0},.4,a+4.4);
 const c=b.say('d3b');b.to(J,{mouth:'grin',head:-6},.3,c+1.2).to(LG,{s:1},.4,c+1.3,'back').fx('sparkle',c+1.3).to(J,{ua:-150,fa:-20,wave:1},.4,c+1.5).to(J,{ua:8,fa:-12,wave:0},.4,c+3);
 return t=>{J.draw(t);CG.forEach((g,k)=>{setT(g,`translate(1220 ${240+k*140})`);op(g,cs[k].o);setT(g.querySelector('.c'),`translate(-220 0) scale(${cs[k].c})`)});setT(lg,`translate(1220 640) scale(${LG.s})`)}}},

{key:'Last look',build(root,b){
 const {J,R,L,drawRoom}=room(root,{j:{x:1000,f:-1,...STAND,mouth:'smile'},lid:90});
 const door=addG(root,`<rect x="1440" y="140" width="160" height="620" fill="#7a5a3a"/><g class="dp"><rect x="0" y="0" width="150" height="610" rx="4" fill="#c4976a"/><rect x="14" y="24" width="122" height="250" rx="8" fill="rgba(0,0,0,.08)"/><rect x="14" y="320" width="122" height="260" rx="8" fill="rgba(0,0,0,.08)"/><circle cx="22" cy="330" r="11" fill="#e8d26a"/></g>`);const DP=door.querySelector('.dp');
 const cks=addG(root,`<g>${check(40)}</g><g>${check(40)}</g>`);const CK=[...cks.children];const ck=[{s:0},{s:0}];
 const dark=addG(root,`<rect width="1600" height="900" fill="#0b1a2a"/>`);
 const st={dr:1,d:0};
 const a=b.say('d7a',.4);b.to(J,{look:1,lookY:.5,head:8},.4,a+.6).to(ck[0],{s:1},.4,a+2.4,'back').fx('tick',a+2.4).to(ck[1],{s:1},.4,a+3.6,'back').fx('tick',a+3.6);
 const c=b.say('d7b');b.to(J,{f:1,look:0,lookY:0,head:0},.4,c+.2).to(J,{ua:-60,fa:-10},.3,c+.6).to(st,{dr:.12},.6,c+.8,'io').fx('door',c+.9).to(J,{ua:8,fa:-12},.3,c+1.2).set(J,{walk:1},c+1.3).to(J,{x:1650},1.4,c+1.3,'in').fx('click',c+2.8).to(st,{d:.7},.25,c+2.8).to(R,{sqz:1},.2,c+3).wait(1.2);
 return t=>{drawRoom(t);setT(DP,`translate(1445 145) scale(${st.dr} 1)`);setT(CK[0],`translate(495 245) scale(${ck[0].s})`);setT(CK[1],`translate(650 510) scale(${ck[1].s})`);op(dark,st.d)}}},

K.recapScene({words:['Underwear up','Pants up','Flush','Water, soap','Scrub for 20','Rinse, dry','Check clothes','Light off'],ids:['r1','r2','r3','r4','r5','r6','r7','r8'],intro:'e1',outro:['e2','e3'],sudsy:{x:1060,y:680,s:.75}})
]},
snapAt:{7:6},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:I.undies,label:"Underwear",ok:1},{pic:I.pants,label:"Trousers"}]},
 3:{q:'q2',opts:[{pic:I.soap,label:"Water and soap",ok:1},{pic:I.drop,label:"Just water"}]},
 6:{q:'q3',opts:[{pic:I.yes,label:"Yes",ok:1},{pic:I.no,label:"No"}]}}}};
