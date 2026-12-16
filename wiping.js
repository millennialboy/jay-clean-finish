/* Part 4: Jay's clean finish (wiping) */
window.LESSON={id:'wiping',scenes:K=>{
const {NS,$,dur,capOf,clamp,E,RM,PORC,bathBG,closeBG,toiletSVG,lidSVG,padSVG,handUp,handG,tx,setT,op,blinkAt,addG,jay,rollie,room,STAND,SEAT,sfxLive}=K;
return [
{key:'',label:'Intro',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{x:1130,f:-1,...STAND,mouth:'smile'},r:{s:0}});
 const T=addG(root,`<rect x="60" y="72" width="900" height="200" rx="34" fill="#fff" opacity=".9"/>${tx(100,170,88,"Jay's Clean Finish",'#11313a',800,'start')}${tx(104,232,38,'A pro move in 12 steps','#2a6b6f',600,'start')}`);const TT={o:0,y:30};
 b.to(TT,{o:1,y:0},.9,.2,'out');b.fx('pop',.5).to(R,{s:.62},.6,.5,'back');
 b.say('t1',1.1);b.to(R,{spin:-8},.3,1.2).to(R,{spin:0},.4,1.5);
 const t2=b.say('t2');b.to(J,{ua:-150,fa:-20,wave:1,mouth:'grin'},.5,t2+1.2,'out').to(J,{ua:8,fa:-12,wave:0},.6,t2+3.4);
 const t3=b.say('t3');b.to(R,{hop:1},.2,t3).fx('sparkle',t3).to(J,{jump:30,mouth:'open'},.25,t3,'out').to(J,{jump:0,mouth:'grin'},.35,t3+.25,'in');b.to(R,{hop:0},.2,t3+1.2);
 return t=>{setT(T,`translate(0 ${TT.y})`);op(T,TT.o);drawRoom(t)}}},
{key:'Stay sitting',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SEAT}});
 b.say('s1a');b.to(J,{mouth:'grin',head:-6},.4,1.6).to(J,{mouth:'smile',head:0},.4,3);
 const s=b.say('s1b');b.to(J,{y:528,lean:22,th:-8,ua:10,fa:-30,mouth:'open'},.6,s+1.8,'out');b.to(R,{brow:1,spin:-10,sq:1},.25,s+2.2).to(R,{spin:10},.2,s+2.45).to(R,{spin:0,sq:0,brow:0},.25,s+2.65);
 b.to(J,{y:560,lean:0,th:0,ua:-25,fa:-58,mouth:'oops'},.6,s+2.9,'io').fx('boing',s+3.2).to(J,{mouth:'smile'},.2,s+4.4);
 return drawRoom}},
{key:'Pull 3',build(root,b){
 root.innerHTML=closeBG();
 const R=rollie(root,{x:560,y:200,s:1.4,len:30});
 const tags=addG(root,[1,2,3].map(k=>`<g><circle r="40" fill="#ff7a45"/>${tx(0,15,44,k,'#fff')}</g>`).join(''));const TG=[...tags.children];
 const H=addG(root,handG(0,0,0,1.05)).firstChild;const ts=[0,0,0].map(()=>({s:0}));const HV={o:0};
 const a=b.say('s2a');b.to(HV,{o:1},.4,a+.5);
 for(let k=1;k<=3;k++){const at=b.c;b.to(R,{len:30+108*k},.7,at,'out').fx('tick',at+.3).to(ts[k-1],{s:1},.4,at+.3,'back').to(R,{look:k%2?1:-1},.3,at+.3);b.say('n'+k,at+.3,.35)}
 const z=b.say('s2b');b.to(R,{sqz:1,look:0},.2,z+3.2).to(R,{sqz:0},.2,z+3.6);
 return t=>{R.draw(t);const ey=R.y+(52+R.len)*R.s;setT(H,`translate(${R.x} ${ey+34}) scale(1.05)`);op(H,HV.o);TG.forEach((g2,k)=>{const cy=R.y+(52+30+108*(k+.5))*R.s;setT(g2,`translate(${R.x+180} ${cy}) scale(${ts[k].s})`)})}}},
{key:'Tear',build(root,b){
 root.innerHTML=closeBG();
 const R=rollie(root,{x:560,y:200,s:1.4,len:354});
 let perf='';for(let k=1;k<3;k++)perf+=`<line x1="-64" x2="64" y1="${108*k}" y2="${108*k}" stroke="#c9d3da" stroke-width="3" stroke-dasharray="6 6"/>`;
 const S=addG(root,`<g><rect x="-64" y="0" width="128" height="325" fill="#fff"/>${perf}<path d="M-64 0 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7 l8 -7 l8 7" fill="#fff"/>${handG(0,345,0,.75)}</g>`).firstChild;
 const Ht=addG(root,handG(0,0,180,1)).firstChild;
 const st={o:0,dx:0,dy:0,r:0},ht={y:-200};
 const a=b.say('s3a');b.to(ht,{y:R.y-62*1.4-60},.6,a+1.6,'out').to(R,{sq:.6},.2,a+2.1).to(R,{sq:0},.3,a+2.3);
 const tt=a+dur('s3a')-.2;b.set(st,{o:1},tt).set(R,{len:30},tt).fx('rip',tt).to(st,{dx:70,dy:90,r:9},.45,tt,'out');
 const c=b.say('s3b',tt+.5);b.to(R,{sqz:1,hop:.6},.2,c).to(R,{sqz:0,hop:0},.3,c+2.4);
 const tag=(y,n)=>`<g class="tg" transform="translate(112 ${y})"><circle r="28" fill="#ff7a45"/>${tx(0,11,32,n,'#fff')}</g>`;
 const TW=addG(root,`<rect x="-64" y="0" width="128" height="216" fill="#fff" stroke="#d3dbe1" stroke-width="2"/><line x1="-64" x2="64" y1="108" y2="108" stroke="#c9d3da" stroke-width="3" stroke-dasharray="6 6"/>${tag(54,1)}${tag(162,2)}`);
 const ON=addG(root,`<rect x="-64" y="0" width="128" height="108" fill="#fff" stroke="#d3dbe1" stroke-width="2"/>${tag(54,3)}`);
 const H2=addG(root,handG(0,0,0,.75)).firstChild;
 const LB=addG(root,`<g>${tx(0,0,64,'Only 2?','#d64045')}</g><g>${tx(0,0,64,'3 total!','#2563eb')}</g>`);const [LA,LBb]=[...LB.children];
 const TG=[...TW.querySelectorAll('.tg'),...ON.querySelectorAll('.tg')];
 const x2={o:0},x1={o:0,p:0},lab={a:0,b:0},tg=[0,0,0].map(()=>({s:0})),h2={o:0};
 const e=b.say('s3c',b.c+.3);b.to(st,{o:0},.4,e).to(x2,{o:1},.5,e+.3,'out').to(R,{sqz:1},.2,e+.4).to(R,{sqz:0},.2,e+1.6).to(tg[0],{s:1},.3,e+2,'back').to(tg[1],{s:1},.3,e+2.4,'back').to(lab,{a:1},.4,e+2.9,'back').fx('boing',e+2.9);
 const f=b.say('s3d');b.to(h2,{o:1},.3,f+.8).to(R,{len:138},.8,f+1.2,'out');const tr=f+dur('s3d')-.1;b.set(x1,{o:1},tr).set(R,{len:30},tr).fx('rip',tr).to(h2,{o:0},.3,tr+.2).to(x1,{p:1},.9,tr+.2,'io').to(tg[2],{s:1},.3,tr+1.1,'back');
 const g2=b.say('s3e',tr+1.3);b.to(lab,{a:0},.3,g2);[0,1,2].forEach(k=>{const at=g2+1.25+k*.55;b.to(tg[k],{s:1.35},.12,at).to(tg[k],{s:1},.18,at+.12).fx('tick',at)});b.to(lab,{b:1},.4,g2+3,'back').fx('sparkle',g2+3);
 return t=>{R.draw(t);setT(S,`translate(${R.x+st.dx} ${R.y+82*R.s+st.dy}) rotate(${st.r}) scale(${R.s})`);op(S,st.o);setT(Ht,`translate(${R.x-20} ${ht.y}) rotate(180) scale(1)`);
  setT(TW,`translate(980 230) scale(1.4)`);op(TW,x2.o);
  const p=x1.p,ox=R.x+(980-R.x)*p,oy=R.y+82*R.s+(532-R.y-82*R.s)*p-Math.sin(p*Math.PI)*80;setT(ON,`translate(${ox} ${oy}) rotate(${Math.sin(p*Math.PI)*10}) scale(1.4)`);op(ON,x1.o);
  setT(H2,`translate(${R.x} ${R.y+(52+R.len)*R.s+30}) scale(.75)`);op(H2,h2.o);
  TG.forEach((g2,k)=>{const tr2=g2.getAttribute('transform').replace(/ scale\([^)]*\)/,'');g2.setAttribute('transform',`${tr2} scale(${tg[k].s})`)});
  setT(LA,`translate(1330 360) scale(${lab.a})`);setT(LBb,`translate(1330 560) scale(${lab.b})`)}}},
{key:'Fold, fold',build(root,b){
 root.innerHTML=closeBG('#fdeee2','#f6dcc8');
 const sq=(x,extra='')=>`<rect x="${x}" y="380" width="200" height="150" rx="5" fill="#fff" stroke="#d3dbe1" stroke-width="2"/>${extra}`;
 const line=x=>`<line class="ln" x1="${x}" x2="${x}" y1="384" y2="526" stroke="#ff7a45" stroke-width="4" stroke-dasharray="9 8"/>`;
 const G=addG(root,`<g>${sq(500)}<rect class="lay" x="503" y="386" width="200" height="150" rx="5" fill="#eef2f5" stroke="#d3dbe1" stroke-width="2" opacity="0"/></g><g class="f2">${sq(700)}${line(700)}<g class="f1">${sq(900)}${line(900)}</g></g>`);
 const F1=G.querySelector('.f1'),F2=G.querySelector('.f2'),LAY=G.querySelector('.lay');
 const hR=addG(root,handG(0,0,-10,.95)).firstChild,hL=addG(root,handG(0,0,10,.95)).firstChild;
 const lab=addG(root,`<g>${tx(800,300,60,'Fold on the line')}</g><g>${tx(800,300,60,'Fold on the next line')}</g><g>${tx(800,300,60,'Thick pad!')}</g>`);const LB=[...lab.children];
 const st={f1:1,f2:1,l:0,cs:1,cx:0};
 const a=b.say('s4a');b.set(st,{l:1},a).to(st,{f1:-1},1.1,a+1,'io').fx('swish',a+1.3);
 const c=b.say('s4b',Math.max(b.c,a+2.4));b.set(st,{l:2},c).to(st,{f2:-1},1.1,c+.6,'io').fx('swish',c+.9);
 const d=b.say('s4c',Math.max(b.c,c+2));b.set(st,{l:3},d).to(st,{cx:200,cs:1.5},.7,d,'back').fx('sparkle',d+.3);
 return t=>{
  setT(F1,`translate(900 0) scale(${st.f1} 1) translate(-900 0)`);setT(F2,`translate(700 0) scale(${st.f2} 1) translate(-700 0)`);
  op(LAY,st.f2<0?1:0);G.querySelectorAll('.ln').forEach(e=>op(e,st.l<3?1:0));
  setT(G,`translate(${600+st.cx} 455) scale(${st.cs}) translate(-600 -455)`);
  const rx=st.f2<1?700+200*st.f2:900+200*st.f1;setT(hR,`translate(${(rx-600)*st.cs+600+st.cx} ${455+(75*st.cs)+40}) rotate(-10) scale(.95)`);
  setT(hL,`translate(${(500-600)*st.cs+600+st.cx} ${455+(75*st.cs)+40}) rotate(10) scale(.95)`);op(hL,st.l<3?1:0);
  LB.forEach((l,k)=>op(l,st.l===k+1?1:0));
 }}},
{key:'Reach back',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SEAT,pad:1}});
 const arc=addG(root,`<path d="M650 470 C620 520 570 560 545 600" fill="none" stroke="#ff7a45" stroke-width="10" stroke-linecap="round" stroke-dasharray="22 18"/><path d="M522 584 L540 612 L560 586" fill="none" stroke="#ff7a45" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`);const AR={o:0};
 const a=b.say('s5a');b.to(J,{lean:14,head:6},.8,a+.6).to(J,{ua:-60,fa:-40},.5,a+1.4).set(J,{back:1},a+1.9).to(J,{ua:26,fa:8,look:-.6,lookY:.4},.8,a+1.9).to(AR,{o:1},.4,a+2).fx('swish',a+2.2).to(J,{mouth:'hmm'},.3,a+2.4).wait(.8);
 return t=>{drawRoom(t);op(arc,AR.o*(.6+.4*Math.sin(t*5)))}}},
{key:'Front to back',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SEAT,pad:1,lean:14,head:6,ua:26,fa:8,back:1,look:-.6,lookY:.4,mouth:'hmm'}});
 addG(root,`<rect x="1150" y="60" width="390" height="560" rx="30" fill="#fff"/><rect x="1150" y="60" width="390" height="560" rx="30" fill="none" stroke="#e1eeec" stroke-width="4"/>
 ${tx(1345,118,36,'Back','#11313a',700)}<rect x="1255" y="140" width="180" height="62" rx="16" fill="#eef3f6" stroke="${PORC}" stroke-width="3"/>
 <ellipse cx="1345" cy="370" rx="120" ry="160" fill="#fff" stroke="${PORC}" stroke-width="4"/><ellipse cx="1345" cy="384" rx="70" ry="108" fill="url(#gWater)" opacity=".85"/>
 ${tx(1345,592,36,'Front','#11313a',700)}`);
 const good=addG(root,`<path d="M1345 520 L1345 250" stroke="#ff7a45" stroke-width="18" stroke-linecap="round"/><path d="M1310 280 L1345 236 L1380 280" fill="none" stroke="#ff7a45" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`);
 const bad=addG(root,`<path d="M1345 250 L1345 520" stroke="#d64045" stroke-width="16" stroke-linecap="round"/><path d="M1310 490 L1345 534 L1380 490" fill="none" stroke="#d64045" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><path d="M1260 300 L1430 470 M1430 300 L1260 470" stroke="#d64045" stroke-width="22" stroke-linecap="round"/>`);
 const mini=addG(root,padSVG(-34,-22,68,44,0));
 const st={g:1,b:0,run:0};
 const a=b.say('s6a');b.set(st,{run:1},a+2.6);
 const c=b.say('s6b');b.to(st,{g:0,b:1},.3,c+dur('s6b')-1.4).to(st,{g:1,b:0},.3,c+dur('s6b')+.2);
 const d=b.say('s6c');b.to(J,{mouth:'grin',look:0,lookY:0},.3,d+1.4).set(st,{run:0},d+dur('s6c')+.6);
 let last=-1;
 return t=>{
  const cyc=st.run?((t%1.8)/1.8):0;let e=st.run?E.io(clamp(cyc/.7)):0;if(st.run&&cyc>.7)e=1-E.io((cyc-.7)/.3);
  J.ua=20+e*16;J.fa=e*12;
  const ci=Math.floor(t/1.8);if(st.run&&cyc>.05&&cyc<.3&&ci!==last){last=ci;sfxLive('swish')}
  drawRoom(t);op(good,st.g);op(bad,st.b);setT(mini,`translate(1345 ${520-270*(st.run&&cyc<=.7?E.io(clamp(cyc/.7)):st.run?1:0)})`);op(mini,st.run&&cyc<.8?1:0);
 }}},
{key:'Look',build(root,b){
 root.innerHTML=closeBG();
 const J=jay(root,{x:430,y:950,s:1.75,ua:-25,fa:-58,pad:1,dirt:2});
 const Q=addG(root,`<circle r="46" fill="#fff"/>${tx(0,22,64,'?','#ff7a45')}`);const q={s:0};
 const a=b.say('s7a');b.to(J,{ua:-75,fa:-75},.8,a+.4,'out').to(J,{look:1,lookY:.7,head:8,brow:1,mouth:'hmm'},.5,a+1.2).to(q,{s:1},.4,a+1.4,'back').fx('pop',a+1.4);
 b.to(J,{head:14,mouth:'grin',brow:0},.25,a+3.4).to(J,{head:4},.25,a+3.65).to(J,{head:14},.25,a+3.9).to(J,{head:8},.25,a+4.15).to(q,{s:0},.3,a+3.4).wait(.6);
 return t=>{J.draw(t);setT(Q,`translate(1010 220) scale(${q.s})`)}}},
{key:'Drop',build(root,b){
 root.innerHTML=closeBG()+`<rect x="560" y="10" width="480" height="140" rx="30" fill="#f4f7f9" stroke="${PORC}" stroke-width="5"/><ellipse cx="800" cy="500" rx="360" ry="300" fill="#fff" stroke="${PORC}" stroke-width="5"/><ellipse cx="800" cy="520" rx="250" ry="210" fill="#eef3f6"/><ellipse cx="800" cy="540" rx="190" ry="150" fill="url(#gWater)"/>`;
 const rip=addG(root,[0,1,2].map(()=>`<ellipse cx="800" cy="545" rx="70" ry="50" fill="none" stroke="#fff" stroke-width="7"/>`).join(''));const RP=[...rip.children];
 const P=addG(root,padSVG(-70,-46,140,92,2));
 const W=addG(root,tx(0,0,110,'Plop!','#ff7a45'));
 const R=rollie(root,{x:1390,y:760,s:.95,len:20});
 const st={y:-200,s:1.8,r:30,rp:0,ww:0,sink:0};
 const a=b.say('s8a');b.to(st,{y:540,s:.9,r:-8},.9,a+1.2,'in').fx('plop',a+2.1).to(st,{rp:1},1.2,a+2.1,'out').to(st,{ww:1},.35,a+2.1,'back');
 const c=b.say('s8b',a+2.5);b.to(R,{sqz:1,hop:.5},.2,c+.2).to(st,{sink:1},1.5,c+.3).to(R,{sqz:0,hop:0},.2,c+1.9);
 return t=>{setT(P,`translate(800 ${st.y}) rotate(${st.r}) scale(${st.s*(1-st.sink*.3)})`);op(P,1-st.sink*.6);RP.forEach((e,k)=>{const p=clamp(st.rp*1.6-k*.3);setT(e,`translate(800 545) scale(${.3+p*1.6}) translate(-800 -545)`);op(e,p>0&&p<1?1-p:0)});setT(W,`translate(1120 300) rotate(-8) scale(${st.ww})`);R.draw(t)}}},
{key:'Check',build(root,b){
 root.innerHTML=closeBG('#e6f5f2','#d1ece7');
 const slots=[300,800,1300];
 addG(root,slots.map((x,k)=>`<rect x="${x-210}" y="70" width="420" height="440" rx="30" fill="#fff" opacity=".85"/>${tx(x,128,34,'Round '+(k+1),'#4a6870',700)}`).join(''));
 const Pp=[2,1,0].map(d=>addG(root,padSVG(-90,-60,180,120,d)));
 const tagsG=addG(root,`<g>${tx(300,470,44,'Wipe again','#d64045')}</g><g>${tx(800,470,44,'Wipe again','#d64045')}</g><g>${tx(1300,470,44,'Clean!','#2563eb')}</g>`);const TGS=[...tagsG.children];
 const chk=addG(root,`<circle r="62" fill="#2563eb"/><path d="M-30 0 L-8 22 L34 -22" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round" stroke-linejoin="round"/>`);
 const words=['Pull 3','Tear','Fold, fold','Reach back','Wipe','Look','Drop'];const ids=['w_pull','w_tear','w_fold','w_reach','w_wipe','w_look','w_drop'];
 const chips=addG(root,words.map(w=>`<g><rect x="-100" y="-40" width="200" height="80" rx="22" fill="#ff7a45"/>${tx(0,13,32,w,'#fff',700)}</g>`).join(''));const CP=[...chips.children];
 const ps=[0,1,2].map(()=>({x:800,y:300,s:0,o:0})),tg=[0,0,0].map(()=>({s:0})),cs=words.map(()=>({s:0,p:0})),ck={s:0};
 const a=b.say('s9a');b.to(ps[0],{s:1.6,o:1},.5,a+.2,'back').fx('pop',a+.2);
 const c=b.say('s9b');b.to(ps[0],{x:300,y:290,s:1},.7,c,'io').to(tg[0],{s:1},.4,c+.6,'back');
 for(let k=0;k<7;k++){const at=b.c;b.to(cs[k],{s:1},.35,at,'back').fx('tick',at);b.say(ids[k],at,.15)}
 const d=b.say('s9c',b.c+.3);b.to(ps[1],{s:1,o:1,x:800,y:290},.6,d,'back').fx('pop',d).to(tg[1],{s:1},.4,d+.6,'back');
 let at=b.c;for(let k=0;k<7;k++){b.to(cs[k],{p:1},.12,at+k*.28).to(cs[k],{p:0},.12,at+k*.28+.18).fx('tick',at+k*.28)}
 at+=2.3;b.to(ps[2],{s:1,o:1,x:1300,y:290},.6,at,'back').fx('ding',at+.3).to(tg[2],{s:1},.4,at+.6,'back').to(ck,{s:1},.5,at+.8,'back').fx('sparkle',at+.8);
 b.say('s9d',at+1.2);
 return t=>{Pp.forEach((p,k)=>{setT(p,`translate(${ps[k].x} ${ps[k].y}) scale(${ps[k].s})`);op(p,ps[k].o)});TGS.forEach((g2,k)=>{setT(g2,`translate(${slots[k]} 470) scale(${tg[k].s}) translate(${-slots[k]} -470)`)});
  CP.forEach((g2,k)=>{setT(g2,`translate(${150+k*217} ${720-cs[k].p*16}) scale(${cs[k].s*(1+cs[k].p*.12)})`)});setT(chk,`translate(1300 380) scale(${ck.s})`)}}},
{key:'Stand up',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SEAT}});
 const a=b.say('s10a');
 b.to(J,{lean:28,ua:-40,fa:-40},.5,a+1.1).to(J,{x:830,y:471,th:90,sh:0,ua:6,fa:-20},1.1,a+1.5,'io').to(J,{lean:0},.6,a+2.3).fx('swish',a+1.6);
 b.to(J,{pu:1},1.3,a+3,'io').to(J,{fa:-35,ua:-4},.6,a+3).to(J,{ua:8,fa:-12},.4,a+4.3).fx('zip',a+3.3);
 const c=b.say('s10b',Math.max(b.c,a+4.6));b.to(J,{mouth:'grin',head:-6,lean:-4},.3,c).to(R,{sqz:1},.2,c+.1).to(R,{sqz:0},.2,c+1.1).fx('sparkle',c+.2);
 return drawRoom}},
{key:'Flush',build(root,b){
 const {J,R,L,drawRoom}=room(root,{j:{x:640,f:-1,...STAND,mouth:'smile'}});
 const wh=addG(root,`<g stroke="#5fb6dc" stroke-width="10" fill="none" stroke-linecap="round"><path d="M500 540 q-40 -30 -20 -80"/><path d="M800 540 q40 -30 20 -80"/><path d="M640 520 q0 -40 30 -60"/></g>${tx(230,500,84,'Whoosh!','#2a8fbf')}`);const W={o:0,s:.6};
 const a=b.say('s11a');b.to(J,{lean:24,ua:-80,fa:-20},.6,a+.4).to(L,{a:90},.8,a+.8,'in').fx('clack',a+1.55).to(J,{lean:34,ua:-112,fa:14},.6,a+1.9).to(L,{btn:1},.15,a+2.6).to(L,{btn:0},.25,a+2.9).fx('flush',a+2.6);
 b.to(W,{o:1,s:1},.5,a+2.7,'back');
 const c=b.say('s11b',a+3.2);b.to(J,{lean:0,ua:8,fa:-12,mouth:'grin'},.6,c).to(R,{hop:1,sqz:1},.2,c+.2).to(R,{hop:0,sqz:0},.3,c+1.8).to(W,{o:0},.6,c+1.6);
 return t=>{drawRoom(t);setT(wh,`translate(640 500) scale(${W.s}) translate(-640 -500)`);op(wh,W.o*(.75+.25*Math.sin(t*12)))}}},
{key:'Wash hands',build(root,b){
 root.innerHTML=closeBG('#e3f2fb','#cde4f2')+`<rect x="460" y="40" width="680" height="250" rx="30" fill="#cfe8f6" stroke="#fff" stroke-width="12"/><path d="M520 240 L640 90 M600 250 L720 100" stroke="#fff" stroke-width="16" opacity=".5" stroke-linecap="round"/>
 <rect x="0" y="540" width="1600" height="360" fill="#f1e2cf"/><rect x="0" y="520" width="1600" height="40" fill="#fbf6ef"/><rect x="0" y="556" width="1600" height="8" fill="rgba(0,0,0,.08)"/>
 <ellipse cx="800" cy="560" rx="300" ry="40" fill="#e1e8ec"/><path d="M500 560 Q510 760 800 770 Q1090 760 1100 560Z" fill="#fff"/><path d="M500 560 Q510 760 800 770 Q620 740 560 560Z" fill="rgba(60,90,110,.08)"/>
 <path d="M800 470 L800 400 Q800 360 840 360 L880 360" stroke="url(#gChrome)" stroke-width="34" fill="none" stroke-linecap="round"/><rect x="770" y="460" width="60" height="70" rx="12" fill="url(#gChrome)"/>
 <rect x="1180" y="420" width="70" height="104" rx="18" fill="#ffd1e0"/><rect x="1200" y="390" width="30" height="34" fill="#c98aa0"/><path d="M1200 394 H1160 V410" stroke="#c98aa0" stroke-width="12" fill="none" stroke-linecap="round"/>`;
 const water=addG(root,`<rect x="866" y="372" width="28" height="200" rx="14" fill="#9fdcf2" opacity=".85"/><path class="wl" d="M874 380 V570 M886 380 V570" stroke="#fff" stroke-width="4" stroke-dasharray="18 22" opacity=".8"/>`);const WL=water.querySelector('.wl');
 const bubbles=addG(root,Array.from({length:18},(_,k)=>`<circle r="${10+(k*7)%14}" fill="#fff" stroke="#a7d3ec" stroke-width="3"/>`).join(''));const BB=[...bubbles.children];
 const hl=addG(root,handG()).firstChild,hr=addG(root,handG()).firstChild;
 const towel=addG(root,`<path d="M-170 -110 H170 V110 Q0 130 -170 110Z" fill="#ff8a65"/><rect x="-170" y="60" width="340" height="16" fill="#fff" opacity=".55"/>`);
 const cn=addG(root,`<circle r="92" fill="#fff"/><circle class="ring" r="80" fill="none" stroke="#ff7a45" stroke-width="16" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="0 503"/><text class="num" y="28" font-size="80" font-weight="800" text-anchor="middle" fill="#11313a" font-family="Lexend,system-ui,sans-serif">0</text>`);const ring=cn.querySelector('.ring'),num=cn.querySelector('.num');
 const st={w:0,soapX:0,scrub:0,bub:0,n:0,co:0,tw:-1300,dry:0};
 const a=b.say('s12a');b.to(st,{w:1},.4,a+1.6).fx('water',a+1.6).to(st,{soapX:1},.7,a+2.6).fx('squirt',a+3.5).to(st,{soapX:0},.6,a+3.8);
 const c=b.say('s12b');b.to(st,{scrub:1,co:1},.5,c).to(st,{bub:1},1.5,c+.5);
 for(let k=1;k<=20;k++){const at=b.c;b.set(st,{n:k},at).fx('tick',at);b.say('n'+k,at,Math.max(.15,1-dur('n'+k)))}
 const d=b.say('s12c',b.c+.2);b.to(st,{bub:0},1.2,d+.6).to(st,{w:0,scrub:0},.4,d+1.9).fx('waterOff',d+1.9).to(st,{tw:0},.7,d+2.1,'out').to(st,{dry:1},.2,d+2.6).to(st,{co:0},.4,d+2.2);
 const e=b.c+.6;b.to(st,{dry:0,tw:1000},.7,e,'in').fx('ding',e+.7).wait(1.4);
 return t=>{
  op(water,st.w);setT(WL,`translate(0 ${(t*160)%40})`);
  const sc=st.scrub&&!RM?Math.sin(t*10)*34:0,dr=st.dry&&!RM?Math.sin(t*9)*40:0;
  const sx=st.soapX;setT(hr,`translate(${930+sc*.6+dr+sx*260} ${520-sx*80}) rotate(${-28+sx*28}) scale(.9)`);setT(hl,`translate(${830-sc*.6-dr} 520) rotate(28) scale(-.9 .9)`);
  BB.forEach((c2,k)=>{const ph=(t*.45+k*.137)%1;const x=880+Math.sin(k*2.3+t)*120;const y=470-ph*200;setT(c2,`translate(${x} ${y})`);op(c2,st.bub*(1-ph))});
  setT(towel,`translate(${880+st.tw+dr*.3} 500)`);
  setT(cn,`translate(250 230) scale(${st.co})`);ring.setAttribute('stroke-dasharray',`${(st.n/20*503).toFixed(1)} 503`);num.textContent=Math.round(st.n);
 }}},
{key:'You did it!',label:'Done',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{x:1300,...STAND,mouth:'grin'}});
 const rec=['Stay sitting','Pull 3','Tear','Fold, fold','Reach back','Front to back','Look','Drop','Again till white','Stand up','Flush','Wash'];const ids=['r1','w_pull','w_tear','w_fold','w_reach','w_wipe','w_look','w_drop','r9','r10','r11','r12'];
 const panel=addG(root,`<rect x="60" y="40" width="1080" height="300" rx="30" fill="#fff" opacity=".92"/>`+rec.map(w=>`<g class="rc"><rect x="-82" y="-36" width="164" height="72" rx="18" fill="#ff7a45"/>${tx(0,9,w.length>11?19:24,w,'#fff',700)}</g>`).join(''));const RC=[...panel.querySelectorAll('.rc')];const pp={o:0};
 const conf=addG(root,Array.from({length:70},(_,k)=>`<rect x="-7" y="-12" width="14" height="24" rx="3" fill="${['#ff7a45','#ffc928','#2563eb','#3fae7c','#ff8fa0'][k%5]}"/>`).join(''));const CF=[...conf.children];
 const rs=rec.map(()=>({s:0})),st={cf:-1};
 const a=b.say('e1');b.to(J,{ua:-165,fa:-10,jump:40},.4,a+.2,'out').to(J,{jump:0},.35,a+.6,'in').fx('cheer',a+.2).set(st,{cf:a+.2},a+.2).to(pp,{o:1},.4,a+1.6);
 for(let k=0;k<12;k++){const at=b.c;b.to(rs[k],{s:1},.35,at,'back');b.say(ids[k],at,.25)}
 const e=b.say('e2',b.c+.3);b.to(J,{ua:-150,fa:-20,wave:1},.4,e+.5).to(R,{hop:1},.2,e+1.6).to(R,{spin:360},1.2,e+4.2,'io').fx('sparkle',e+4.2).set(st,{cf:e+4.2},e+4.2).to(J,{jump:40,wave:0},.3,e+4.2,'out').to(J,{jump:0},.3,e+4.5,'in').to(R,{hop:0},.2,e+5.6).wait(1.6);
 return t=>{drawRoom(t);op(panel,pp.o);RC.forEach((g2,k)=>{setT(g2,`translate(${170+(k%6)*172} ${k<6?130:250}) scale(${rs[k].s})`)});
  const ct=st.cf<0?-1:K.sceneT-st.cf;CF.forEach((c2,k)=>{if(ct<0||ct>4||RM){op(c2,0);return}const x=(k*97)%1600,v=260+(k*53)%220,y=-30+ct*v-((k*31)%200);setT(c2,`translate(${x+Math.sin(ct*3+k)*30} ${y}) rotate(${ct*200+k*40})`);op(c2,1)})}}}
];
},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:I.yes,label:"Yes"},{pic:I.no,label:"No",ok:1}]},
 2:{q:'q2',opts:[{pic:I.paper3,label:"Three",ok:1},{pic:I.pile,label:"The whole roll"}]},
 6:{q:'q3',opts:[{pic:I.down,label:"Front to back",ok:1},{pic:I.up,label:"Back to front"}]},
 8:{q:'q4',opts:[{pic:I.toilet,label:"In the toilet",ok:1},{pic:I.none,label:"On the floor"}]},
 12:{q:'q5',opts:[{pic:I.soap,label:"Wash my hands",ok:1},{pic:I.game,label:"Go and play"}]}}},
onReady:K=>{const {$,closeBG,padSVG,handUp,addStar,sfx}=K;
let q=2;
function newQ(){let n;do{n=Math.floor(Math.random()*3)}while(n===q&&Math.random()<.6);q=n;$('qpaper').innerHTML=`<svg viewBox="0 0 800 450" role="img" aria-label="A folded piece of toilet paper">${closeBG()}${padSVG(250,90,300,200,q)}<g transform="translate(400 380) scale(1.1)">${handUp()}</g></svg>`}
function answer(wipe){const right=(q>0)===wipe;
 if(right){addStar(1);$('fb').textContent=K.T(q===0?'Yes! White paper means clean. Star!':(q===1?'Yes! Even a little brown means wipe again. Star!':'Yes! Brown means wipe again. Star!'));sfx('ding')}
 else $('fb').textContent=K.T(q===0?'Look again. The paper is white, so it is clean.':'Look again. I see brown, so wipe again.');
 setTimeout(newQ,right?1400:2400)}
$('qa').onclick=()=>answer(true);$('qb').onclick=()=>answer(false);
newQ();
}};
