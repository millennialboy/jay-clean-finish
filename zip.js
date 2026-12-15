/* Dressing myself, Part 2: Zips and buttons */
window.LESSON={id:'zip',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,closeBG,lounge,rollieInset,handG,chip,check,STAND,RM,dur,clamp}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0,r:0};return{g,S,draw(){setT(g,`translate(${S.x} ${S.y}) rotate(${S.r}) scale(${S.s})`)}}};
const label=(root,w,x,y,c='#ff7a45')=>{const p=pop(root,`<rect x="${-w.length*12-40}" y="-46" width="${w.length*24+80}" height="92" rx="24" fill="${c}"/>${tx(0,13,38,w,'#fff')}`);p.S.x=x;p.S.y=y;return p};
const hand=(root)=>addG(root,handG()).firstChild;
const DEN='#2f4572',DEN2='#3b5585';

return [
K.introScene({title:'Zips and Buttons',sub:'Dressing myself, Part 2',lines:['t1','t2','t3']}),

{key:'Stretch and pull',build(root,b){
 root.innerHTML=closeBG('#eef6ff','#d9e9fb');
 const band=addG(root,`<path d="M-300 -40 H300 V700 H-300Z" fill="#6c7a89"/><rect x="-310" y="-70" width="620" height="80" rx="24" fill="#5a6776"/><path d="M-300 -30 H300" stroke="#8796a6" stroke-width="6" stroke-dasharray="14 10"/><path d="M-280 -6 H280" stroke="#8796a6" stroke-width="6" stroke-dasharray="14 10"/>`);
 const hl=hand(root),hr=hand(root);const st={w:0,y:0};
 const L1=label(root,'Thumbs in, stretch',1270,200),L2=label(root,'Pull up',1270,320,'#2563eb'),L3=label(root,'Check the back',1270,440,'#3fae7c');
 const R=rollieInset(root,170,200);
 const a=b.say('z1a',.4);b.to(L1.S,{s:1},.35,a+.8,'back').to(st,{w:1},.6,a+1.4,'out').fx('boing',a+1.4).to(L2.S,{s:1},.35,a+2.8,'back').to(st,{y:1},1,a+3,'io').fx('swish',a+3).to(st,{w:0},.4,a+4);
 const c=b.say('z1b');b.to(L3.S,{s:1},.35,c+.3,'back').fx('tick',c+.3);
 return t=>{const sx=1+st.w*.18,Y=560-st.y*220;setT(band,`translate(560 ${Y}) scale(${sx*.85} 1)`);
  setT(hl,`translate(${560-280*sx} ${Y+30}) rotate(-20) scale(-1 1)`);setT(hr,`translate(${560+280*sx} ${Y+30}) rotate(20)`);[L1,L2,L3].forEach(l=>l.draw());R.draw(t)}}},

{key:'Push the button',build(root,b){
 root.innerHTML=closeBG('#eef6ff','#d9e9fb');
 const BTN='<circle r="40" fill="#c9a26a" stroke="#9c7a45" stroke-width="6"/><circle r="22" fill="none" stroke="#9c7a45" stroke-width="4"/>';
 const left=addG(root,`<path d="M-320 -150 H0 V500 H-320Z" fill="${DEN}"/><rect x="-320" y="-150" width="320" height="90" fill="${DEN2}"/><g transform="translate(-90 -105)">${BTN}</g>`);
 const right=addG(root,`<path d="M0 -150 H320 V500 H0Z" fill="${DEN}"/><rect x="0" y="-150" width="320" height="90" fill="${DEN2}"/><rect class="hole" x="40" y="-116" width="70" height="22" rx="11" fill="#1b2a46"/><path d="M0 -150 V500" stroke="#ffc928" stroke-width="5" stroke-dasharray="12 10"/><g class="thru" transform="translate(75 -105)">${BTN}</g>`);
 const thru=right.querySelector('.thru'),hole=right.querySelector('.hole');
 const hl=hand(root),hr=hand(root);const st={p:0};
 const L1=label(root,'Hold the button',1290,200),L2=label(root,'Half through',1290,320,'#2563eb'),L3=label(root,'Pull the hole over',1290,440,'#3fae7c');
 const click=pop(root,`${tx(0,0,70,'Click!','#ff7a45')}`);click.S.x=470;click.S.y=300;
 const R=rollieInset(root,170,200);
 const a=b.say('z2a',.4);b.to(L1.S,{s:1},.35,a+.8,'back');
 const c=b.say('z2b');b.to(L2.S,{s:1},.35,c+.2,'back').to(st,{p:.55},.8,c+.6,'io').to(L3.S,{s:1},.35,c+2.4,'back').to(st,{p:1},.8,c+2.6,'io').fx('click',c+3.4).to(click.S,{s:1},.3,c+3.4,'back').to(R,{hop:1},.2,c+3.5).to(R,{hop:0},.2,c+4.6);
 return t=>{const rx=860-st.p*465;setT(left,`translate(560 560)`);setT(right,`translate(${rx} 560)`);op(thru,st.p>.97?1:0);op(hole,st.p>.97?0:1);
  setT(hl,`translate(440 600) rotate(-25) scale(-.9 .9)`);setT(hr,`translate(${rx+200} 600) rotate(15) scale(.9)`);[L1,L2,L3].forEach(l=>l.draw());click.draw();R.draw(t)}}},

{key:'Zip up slowly',build(root,b){
 root.innerHTML=closeBG('#eef6ff','#d9e9fb');
 let teeth='';for(let y=0;y<420;y+=18)teeth+=`<rect x="-20" y="${y}" width="18" height="10" rx="3" fill="#d6dde3"/><rect x="2" y="${y+9}" width="18" height="10" rx="3" fill="#d6dde3"/>`;
 addG(root,`<g transform="translate(560 200)"><path d="M-320 -60 H320 V640 H-320Z" fill="${DEN}"/><rect x="-320" y="-60" width="640" height="80" fill="${DEN2}"/><circle cx="0" cy="-20" r="22" fill="#c9a26a" stroke="#9c7a45" stroke-width="5"/><path d="M-40 20 V470 Q-40 520 -80 540" stroke="#1b2a46" stroke-width="6" fill="none"/>${teeth}</g>`);
 const gap=addG(root,`<path fill="#1b2a46"/>`).firstChild;
 const tab=addG(root,`<rect x="-26" y="-20" width="52" height="40" rx="10" fill="#aab6bf"/><rect x="-12" y="16" width="24" height="56" rx="10" fill="#c6d0d7"/>`);
 const hl=hand(root),hr=hand(root);const st={z:0};
 const L1=label(root,'Hold the top still',1270,200),L2=label(root,'Zip up slowly',1270,320,'#2563eb'),L3=label(root,'Zip check!',1270,500,'#3fae7c');
 const R=rollieInset(root,170,200);
 const a=b.say('z3a',.4);b.to(L1.S,{s:1},.35,a+.6,'back').to(L2.S,{s:1},.35,a+2.6,'back').to(st,{z:1},2.2,a+3,'io').fx('zip',a+3).fx('zip',a+4);
 const c=b.say('z3b');b.to(L3.S,{s:1},.35,c+.2,'back').fx('ding',c+.2);
 return t=>{const zy=620-st.z*400;gap.setAttribute('d',`M552 220 L${560-30} ${zy} L${560+30} ${zy} L568 220Z`);op(gap,zy-220>8?1:0);
  setT(tab,`translate(560 ${zy})`);setT(hr,`translate(590 ${zy+120}) rotate(-8) scale(.85)`);setT(hl,`translate(380 250) rotate(30) scale(-.85 .85)`);[L1,L2,L3].forEach(l=>l.draw());R.draw(t)}}},

{key:'Pin in the box',build(root,b){
 root.innerHTML=closeBG('#eef6ff','#d9e9fb');
 const rib=w=>Array.from({length:Math.floor(w/22)},(_,k)=>`<line x1="${k*22}" y1="0" x2="${k*22}" y2="70"/>`).join('');
 const left=addG(root,`<path d="M-300 -520 H-10 V20 H-300Z" fill="#3f7cf4"/><g transform="translate(-300 20)"><rect width="290" height="70" fill="#2f66d6"/><g stroke="#2556bd" stroke-width="5">${rib(290)}</g></g><rect x="-30" y="-520" width="20" height="610" fill="#d6dde3"/><rect x="-32" y="60" width="24" height="90" rx="6" fill="#8796a6"/>${tx(-120,240,36,'pin','#11313a',700)}<path d="M-90 228 L-30 150" stroke="#11313a" stroke-width="4"/>`);
 const right=addG(root,`<path d="M10 -520 H300 V20 H10Z" fill="#3f7cf4"/><g transform="translate(10 20)"><rect width="290" height="70" fill="#2f66d6"/><g stroke="#2556bd" stroke-width="5">${rib(290)}</g></g><rect x="10" y="-520" width="20" height="610" fill="#d6dde3"/><rect x="-6" y="70" width="56" height="90" rx="10" fill="#5a6776"/><rect x="2" y="80" width="22" height="70" rx="4" fill="#2b2f38"/>${tx(140,240,36,'box','#11313a',700)}<path d="M110 228 L50 160" stroke="#11313a" stroke-width="4"/>`);
 const tab=addG(root,`<rect x="-26" y="-20" width="52" height="40" rx="10" fill="#aab6bf"/><rect x="-12" y="16" width="24" height="56" rx="10" fill="#c6d0d7"/>`);
 const hl=hand(root),hr=hand(root);const st={pin:0,z:0};
 const L1=label(root,'Pin into the box',1280,200),L2=label(root,'Hold the bottom',1280,320,'#2563eb'),L3=label(root,'Zzzip!',1280,440,'#3fae7c');
 const R=rollieInset(root,170,200);
 const a=b.say('z4a',.4);b.to(L1.S,{s:1},.35,a+.6,'back').to(st,{pin:1},1.2,a+2.2,'io').fx('click',a+3.4);
 const c=b.say('z4b');b.to(L2.S,{s:1},.35,c+.2,'back').to(L3.S,{s:1},.35,c+2.4,'back').to(st,{z:1},1.6,c+2.6,'io').fx('zip',c+2.6).to(R,{hop:1},.2,c+3.6).to(R,{hop:0},.2,c+4.6);
 return t=>{const p=st.pin,lx=560-90*(1-p)+4*p,ly=560-140*(1-p);setT(left,`translate(${lx} ${ly})`);setT(right,`translate(560 560)`);
  const ty=640-st.z*560;setT(tab,`translate(560 ${ty})`);
  setT(hr,`translate(600 760) rotate(-15) scale(.85)`);setT(hl,st.z>0?`translate(520 ${ty+110}) rotate(10) scale(-.85 .85)`:`translate(${lx-60} ${ly+190}) rotate(10) scale(-.85 .85)`);[L1,L2,L3].forEach(l=>l.draw());R.draw(t)}}},

{key:'Pull and press',build(root,b){
 root.innerHTML=closeBG('#fff3e6','#f6e1c7');
 addG(root,`<g transform="translate(740 520) scale(3.4)"><path d="M-70 -30 C-70 -56 -30 -62 -6 -50 L56 -26 C82 -18 84 16 62 22 L-70 22Z" fill="#e5484d"/><rect x="-74" y="16" width="150" height="14" rx="7" fill="#fff"/><path d="M-40 -46 L-30 -58 M-24 -50 L-14 -60" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`);
 const strap=addG(root,`<rect x="0" y="-26" width="300" height="52" rx="22" fill="#2b2f38"/><rect x="190" y="-20" width="100" height="40" rx="16" fill="#3a404c"/><path d="M200 -12 H280 M200 0 H280 M200 12 H280" stroke="#555d6b" stroke-width="3"/>`);
 const hr=hand(root);const st={a:-70};
 const L1=label(root,'Pull it tight',1270,200),L2=label(root,'Press it down',1270,320,'#2563eb');
 const R=rollieInset(root,170,200);
 const a=b.say('z5a',.4);b.to(L1.S,{s:1},.35,a+.6,'back').to(st,{a:-20},.6,a+1.6,'io').to(L2.S,{s:1},.35,a+2.4,'back').to(st,{a:6},.4,a+2.8,'in').fx('clack',a+3.2);
 const c=b.say('z5b');b.to(st,{a:-60},.4,c+.2,'out').fx('rip',c+.2).to(st,{a:6},.5,c+1.8,'in').fx('clack',c+2.3).to(R,{hop:1},.2,c+2.4).to(R,{hop:0},.2,c+3.4);
 return t=>{setT(strap,`translate(560 380) rotate(${st.a})`);const ang=st.a*Math.PI/180;setT(hr,`translate(${560+Math.cos(ang)*260} ${380+Math.sin(ang)*260-40}) rotate(${st.a+20}) scale(.9)`);[L1,L2].forEach(l=>l.draw());R.draw(t)}}},

{key:'Practice, no rush',build(root,b){
 root.innerHTML=lounge();
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,it:1,item:'<g transform="translate(14 -6) rotate(-20) scale(.36)"><path d="M-62 -100 L-130 -70 L-175 120 L-128 128 L-96 -10 V120 H96 V-10 L128 128 L175 120 L130 -70 L62 -100Z" fill="#ff7a45"/><path d="M0 -90 V120" stroke="#dfe6ea" stroke-width="10"/></g>',mouth:'calm'});
 const st={n:0};
 const stars=addG(root,[0,1,2,3,4].map(k=>`<g transform="translate(${1120+k*90} 170)"><path d="M0 -34 l10 22 l24 3 l-18 16 l5 24 l-21 -12 l-21 12 l5 -24 l-18 -16 l24 -3z" fill="#ffc928" stroke="#e0a400" stroke-width="3"/></g>`).join(''));const SS=[...stars.children];
 const a=b.say('z6a',.4);b.to(J,{ua:-30,fa:-90,mouth:'hmm'},.4,a+.6).to(J,{ua:-40,fa:-70},.3,a+1.2).to(J,{ua:-30,fa:-90},.3,a+1.6).to(J,{ua:-40,fa:-70},.3,a+2);
 const c=b.say('z6b');[0,1,2,3,4].forEach(k=>b.to(st,{n:k+1},.01,c+.4+k*.5).fx('pop',c+.4+k*.5));b.to(J,{mouth:'grin',jump:30},.25,c+3,'out').to(J,{jump:0},.3,c+3.25,'in').to(R,{hop:1},.2,c+3).to(R,{hop:0},.2,c+4.2);
 return t=>{R.draw(t);J.draw(t);SS.forEach((s2,k)=>{op(s2,k<st.n?1:0)})}}},

K.recapScene({words:['Stretch and pull','Push the button','Zip up slowly','Pin in the box','Pull and press','Practice, no rush'],ids:['r1','r2','r3','r4','r5','r6'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 3:{q:'q1',opts:[{pic:K.snap(3),label:"Slowly",ok:1},{pic:I.sad,label:"Fast and yank it"}]},
 4:{q:'q2',opts:[{pic:K.snap(4),label:"Into the box",ok:1},{pic:I.none,label:"Nowhere, just pull"}]},
 6:{q:'q3',opts:[{pic:I.yes,label:"Breathe and try again",ok:1},{pic:I.sad,label:"Pull really hard"}]}}}};
