/* Part 1: Jay's body alarm */
window.LESSON={id:'alarm',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,room,closeBG,chip,check,STAND,SEAT,dur,E,clamp,RM}=K;
const PAD='<g transform="translate(6 -6)"><rect x="-40" y="-16" width="80" height="36" rx="17" fill="#3b3f4a"/><rect x="-40" y="-16" width="80" height="12" rx="6" fill="#4a4f5c"/><circle cx="-20" cy="2" r="7" fill="#22252c"/><circle cx="18" cy="-3" r="4.5" fill="#ffc928"/><circle cx="27" cy="6" r="4.5" fill="#3fae7c"/><circle cx="9" cy="6" r="4.5" fill="#ff7a45"/></g>';
function lounge(){
 let boards='';for(let y=740;y<900;y+=40)boards+=`<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`;
 return `<defs><linearGradient id="gLW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4e6"/><stop offset="1" stop-color="#f6dfc4"/></linearGradient></defs>
 <rect width="1600" height="900" fill="url(#gLW)"/>
 <g opacity=".5" fill="#f2d3b0">${Array.from({length:9},(_,k)=>`<rect x="${k*190-20}" y="0" width="70" height="720"/>`).join('')}</g>
 <rect y="720" width="1600" height="180" fill="#d7ae84"/><g stroke="rgba(110,60,20,.14)" stroke-width="3">${boards}</g><rect y="712" width="1600" height="14" fill="#fff"/><rect y="724" width="1600" height="6" fill="rgba(80,40,10,.12)"/>
 <g transform="translate(60 90)"><rect width="230" height="260" rx="12" fill="#fff"/><rect x="14" y="14" width="202" height="232" rx="6" fill="url(#gGlass)"/><path d="M115 14V246M14 130H216" stroke="#fff" stroke-width="9"/><path d="M-20 -10 Q20 140 -10 300 L-34 300 L-34 -10Z" fill="#ff8a65"/><path d="M250 -10 Q210 140 240 300 L264 300 L264 -10Z" fill="#ff8a65"/><rect x="-40" y="-18" width="310" height="12" rx="6" fill="#b5835a"/></g>
 <ellipse cx="640" cy="800" rx="420" ry="40" fill="#c94f4f" opacity=".25"/>
 <g><rect x="300" y="380" width="470" height="210" rx="40" fill="#5b8def"/><rect x="300" y="380" width="470" height="50" rx="25" fill="rgba(255,255,255,.12)"/>
 <rect x="270" y="470" width="80" height="230" rx="34" fill="#4f7fe0"/><rect x="300" y="560" width="470" height="140" rx="26" fill="#4a78d8"/><rect x="330" y="548" width="430" height="44" rx="20" fill="#6c9bf5"/>
 <rect x="318" y="690" width="22" height="30" rx="6" fill="#7a5233"/><rect x="730" y="690" width="22" height="30" rx="6" fill="#7a5233"/></g>
 <g transform="translate(990 600)"><ellipse cx="0" cy="0" rx="90" ry="16" fill="#c08a5a"/><rect x="-10" y="0" width="20" height="112" fill="#a8744a"/><ellipse cx="0" cy="114" rx="50" ry="9" fill="#a8744a"/></g>
 <rect x="1120" y="560" width="420" height="160" rx="16" fill="#b5835a"/><rect x="1140" y="590" width="180" height="100" rx="10" fill="#a8744a"/><rect x="1340" y="590" width="180" height="100" rx="10" fill="#a8744a"/>
 <rect x="1300" y="520" width="60" height="44" fill="#2b2f38"/>`;
}
function tvSVG(){return `<rect x="1120" y="200" width="420" height="320" rx="18" fill="#2b2f38"/><g class="scr"><rect x="1138" y="218" width="384" height="284" rx="8" fill="#7fd0ff"/><rect x="1138" y="430" width="384" height="72" fill="#5bbf6a"/>
 <circle cx="1460" cy="270" r="26" fill="#ffe27a"/><g class="coin"><circle cx="0" cy="0" r="12" fill="#ffc928" stroke="#e0a400" stroke-width="3"/></g>
 <g class="hero"><rect x="-16" y="-34" width="32" height="34" rx="8" fill="#ff7a45"/><circle cy="-44" r="14" fill="#ffd2a8"/></g></g>
 <g class="pz"><rect x="1138" y="218" width="384" height="284" rx="8" fill="rgba(0,0,0,.55)"/><rect x="1294" y="300" width="22" height="80" rx="6" fill="#fff"/><rect x="1344" y="300" width="22" height="80" rx="6" fill="#fff"/>${tx(1330,440,40,'Paused','#fff',800)}</g>`}
function tvDraw(root,P){const hero=root.querySelector('.hero'),coin=root.querySelector('.coin'),pz=root.querySelector('.pz');
 return t=>{if(P.p&&P.at==null)P.at=t;const tt=P.p?P.at:t;setT(hero,`translate(${1200+((tt*80)%260)} ${430-Math.abs(Math.sin(tt*4))*60})`);setT(coin,`translate(${1500-((tt*120)%330)} 360) scale(${Math.abs(Math.cos(tt*3))} 1)`);op(pz,P.p)}}
function alarmRings(root){const g=addG(root,[0,1,2].map(()=>`<circle r="60" fill="none" stroke="#ff7a45" stroke-width="10"/>`).join('')+`<circle r="26" fill="#ff7a45"/>${tx(0,13,38,'!','#fff')}`);const C=[...g.children];
 return(x,y,on,t)=>{C.forEach((c,k)=>{if(k>2){setT(c,`translate(${x} ${y}) scale(${on?.9+.15*Math.sin(t*10):0})`);op(c,on);return}const p=((t*.9)+k/3)%1;setT(c,`translate(${x} ${y}) scale(${.4+p*1.6})`);op(c,on*(1-p))})}}
function toiletIcon(s=1,fill='#2563eb'){return `<g transform="scale(${s})"><rect x="-40" y="-70" width="34" height="56" rx="8" fill="${fill}"/><path d="M-22 -16 H44 C44 18 22 34 2 36 L6 60 H-20 L-16 32 C-26 20 -22 0 -22 -16Z" fill="${fill}"/></g>`}

return [
K.introScene({title:"Jay's Body Alarm",sub:'Part 1: know when to go',lines:['t1','t2','t3']}),

{key:'Feel the signal',build(root,b){
 root.innerHTML=lounge();addG(root,tvSVG());const P={p:0,at:null};const tvd=tvDraw(root,P);
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,it:1,item:PAD,look:1,mouth:'smile'});
 const ring=alarmRings(root);const A={on:0};
 const lab=addG(root,`<rect x="40" y="130" width="1040" height="110" rx="26" fill="#fff" opacity=".92"/>`+['Full and heavy','Tummy rumble','Wiggly'].map((w,k)=>`<g class="ch">${chip(w,'#ff7a45',300,30)}</g>`).join(''));const CH=[...lab.querySelectorAll('.ch')];const cs=[0,0,0].map(()=>({s:0}));const LB={o:0};
 const a=b.say('a1a',.6);b.to(J,{mouth:'grin'},.3,a+.8);
 const c=b.say('a1b');b.to(A,{on:1},.4,c+.9).fx('rumble',c+.9).to(J,{shake:1,mouth:'oops',brow:1,look:-.3},.3,c+.9).to(J,{shake:0},.3,c+2.2).to(R,{brow:1,sqz:0},.3,c+1);
 const d=b.say('a1c');b.to(LB,{o:1},.4,d).to(cs[0],{s:1},.4,d+1.6,'back').fx('pop',d+1.6).to(cs[1],{s:1},.4,d+3.3,'back').fx('rumble',d+3.3).to(cs[2],{s:1},.4,d+4.6,'back').fx('boing',d+4.6).to(J,{shake:.8},.2,d+4.7).to(J,{shake:0},.3,d+6.4);
 return t=>{tvd(t);R.draw(t);J.draw(t);ring(J.x+10,J.y-50,A.on,t);op(lab,LB.o);CH.forEach((g,k)=>setT(g,`translate(${220+k*340} 185) scale(${cs[k].s})`))}}},

{key:'Pause, go now',build(root,b){
 root.innerHTML=lounge();addG(root,tvSVG());const P={p:0,at:null};const tvd=tvDraw(root,P);
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,it:1,item:PAD,look:1,mouth:'oops',brow:1});
 const ring=alarmRings(root);const A={on:1};
 const a=b.say('a2a',.5);b.set(P,{p:1},a+1.4).fx('click',a+1.4).to(J,{fa:-50,ua:-20},.4,a+2.2).set(J,{it:0},a+2.4).to(R,{sqz:1},.2,a+2.6).to(R,{sqz:0},.2,a+3.2);
 const c=b.say('a2b');b.to(J,{x:880,y:STAND.y,th:90,sh:0,pu:1,ua:8,fa:-12,lean:0,mouth:'smile',brow:0},1,c+.2,'io').fx('swish',c+.3).to(A,{on:0},.4,c+1).to(J,{walk:1},.2,c+1.5).to(J,{x:1700},2,c+1.6,'in').to(R,{hop:1,look:1},.2,c+1.6).to(R,{hop:0},.2,c+3);
 return t=>{tvd(t);R.draw(t);J.draw(t);ring(J.x+10,J.y-50,A.on,t)}}},

{key:'Say it',build(root,b){
 root.innerHTML=closeBG('#fff1e2','#f8dfc6');
 const J=jay(root,{...STAND,x:470,y:470,s:.95,mouth:'smile'});
 const bub=addG(root,`<path d="M860 120 H1460 Q1500 120 1500 160 V330 Q1500 370 1460 370 H960 L880 430 L900 370 H860 Q820 370 820 330 V160 Q820 120 860 120Z" fill="#fff" stroke="#11313a" stroke-width="6"/>${tx(1160,270,64,'"I need the toilet."')}`);const BU={s:0};
 const card=addG(root,`<rect x="-150" y="-110" width="300" height="220" rx="24" fill="#fff" stroke="#2563eb" stroke-width="8"/><g transform="translate(0 -6)">${toiletIcon(1.25)}</g>${tx(0,92,30,'Toilet','#2563eb',800)}`);const CD={s:0,y:0};
 const or=addG(root,`<circle r="56" fill="#ffc928"/>${tx(0,14,40,'or','#11313a')}`);const OR={s:0};
 const a=b.say('a3a',.4);b.to(BU,{s:1},.5,a+3,'back').fx('pop',a+3).to(J,{mouth:'open'},.2,a+3).to(J,{mouth:'grin'},.2,a+4.6);
 const c=b.say('a3b');b.to(OR,{s:1},.3,c,'back').to(J,{ua:-95,fa:-30},.5,c+.2).to(CD,{s:1},.5,c+.6,'back').fx('ding',c+.8);
 return t=>{J.draw(t);setT(bub,`translate(1160 245) scale(${BU.s}) translate(-1160 -245)`);setT(card,`translate(1160 640) scale(${CD.s})`);setT(or,`translate(1160 470) scale(${OR.s})`)}}},

{key:'Walk there',build(root,b){
 let boards='';for(let x=-100;x<1700;x+=120)boards+=`<line x1="${x}" y1="740" x2="${x-60}" y2="900"/>`;
 root.innerHTML=`<rect width="1600" height="900" fill="#e8f1fb"/><rect y="720" width="1600" height="180" fill="#c9a37b"/><g stroke="rgba(110,60,20,.12)" stroke-width="3">${boards}</g><rect y="712" width="1600" height="14" fill="#fff"/>
 ${[150,420,690,960].map(x=>`<rect x="${x}" y="120" width="160" height="110" rx="10" fill="#fff" opacity=".8"/><rect x="${x+12}" y="132" width="136" height="86" rx="6" fill="#bde3f5"/>`).join('')}
 <g><rect x="260" y="300" width="200" height="420" rx="8" fill="#b98a5e"/><circle cx="430" cy="520" r="11" fill="#e8d26a"/></g>
 <g><rect x="1240" y="290" width="230" height="430" rx="10" fill="#fff"/><rect x="1252" y="302" width="206" height="418" rx="6" fill="#8fc7e8"/><circle cx="1428" cy="520" r="12" fill="#e8d26a"/>
 <rect x="1280" y="340" width="150" height="150" rx="22" fill="#fff"/><g transform="translate(1356 440) scale(.95)">${toiletIcon(1,'#2563eb')}</g></g>`;
 const J=jay(root,{x:-100,...STAND,mouth:'smile'});
 const R=rollie(root,{x:1500,y:200,s:.45,hold:1,len:20});
 const sg=addG(root,`<circle r="100" fill="none" stroke="#ffc928" stroke-width="12"/>`);const SG={o:0};
 const a=b.say('a4a',.4);b.set(J,{walk:1},a+.2).to(J,{x:1080},4.6,a+.2,'lin');
 for(let k=0;k<11;k++)b.fx('step',a+.35+k*.35*1.2);
 const c=b.say('a4b',a+dur('a4a')+.3);b.to(SG,{o:1},.3,c+.6).fx('sparkle',c+2).set(J,{walk:0},a+4.8).to(J,{head:-8,look:1,lookY:-.5,mouth:'grin'},.4,a+4.9).to(R,{hop:1},.2,c+2).to(R,{hop:0},.2,c+3);
 return t=>{J.draw(t);R.draw(t);setT(sg,`translate(1355 415) scale(${1+.06*Math.sin(t*8)})`);op(sg,SG.o*(.7+.3*Math.sin(t*8)))}}},

{key:'Light on, door shut',build(root,b){
 const {J,R,L,drawRoom}=room(root,{j:{x:1180,f:-1,...STAND,mouth:'smile'},lid:90});
 const door=addG(root,`<rect x="1440" y="140" width="160" height="620" fill="#7a5a3a"/><g class="dp"><rect x="0" y="0" width="150" height="610" rx="4" fill="#c4976a"/><rect x="14" y="24" width="122" height="250" rx="8" fill="rgba(0,0,0,.08)"/><rect x="14" y="320" width="122" height="260" rx="8" fill="rgba(0,0,0,.08)"/><circle cx="22" cy="330" r="11" fill="#e8d26a"/></g>`);const DP=door.querySelector('.dp');
 const sw=addG(root,`<rect x="-26" y="-40" width="52" height="80" rx="10" fill="#fff" stroke="#cfd8de" stroke-width="3"/><rect class="tg" x="-10" y="-24" width="20" height="26" rx="5" fill="#ffb347"/>`);const TG=sw.querySelector('.tg');
 const dark=addG(root,`<rect width="1600" height="900" fill="#0b1a2a"/>`);
 const priv=addG(root,`<rect x="-200" y="-50" width="400" height="100" rx="26" fill="#fff"/>${tx(0,16,44,'Private place','#2563eb')}`);
 const st={d:.62,sw:0,dr:0,pv:0};
 const a=b.say('a5a',.4);b.to(J,{ua:-100,fa:-30},.5,a+1.2).set(st,{sw:1},a+1.8).fx('click',a+1.8).to(st,{d:0},.3,a+1.8).to(J,{ua:8,fa:-12,mouth:'grin'},.5,a+2.2);
 const c=b.say('a5b');b.to(J,{f:1},.35,c+.2).to(J,{ua:-60,fa:-10},.4,c+.5).to(st,{dr:1},.8,c+.7,'io').fx('door',c+1.5).to(J,{ua:8,fa:-12},.4,c+1.6).to(st,{pv:1},.4,c+1.9,'back').to(J,{f:-1},.35,c+2.6);
 return t=>{drawRoom(t);setT(DP,`translate(1445 145) scale(${.12+.88*st.dr} 1)`);setT(sw,`translate(1060 360)`);setT(TG,`translate(0 ${st.sw*22})`);op(dark,st.d);setT(priv,`translate(1060 120) scale(${st.pv})`)}}},

{key:'Lift the lid',build(root,b){
 const {J,R,L,drawRoom}=room(root,{j:{x:900,f:-1,...STAND,mouth:'smile'},lid:90});
 const ck=addG(root,check(56));const CK={s:0};
 const a=b.say('a6a',.4);b.to(J,{lean:26,ua:-70,fa:-20},.6,a+1.6).to(L,{a:-7},.9,a+2.1,'out').fx('clack',a+2.9).to(J,{lean:0,ua:8,fa:-12},.5,a+3).to(J,{look:1,lookY:1,head:10},.4,a+3.4);
 const c=b.say('a6b');b.to(CK,{s:1},.4,c+.3,'back').fx('sparkle',c+.3).to(J,{mouth:'grin',head:-4,look:0,lookY:0},.3,c+.4).to(R,{hop:1,sqz:1},.2,c+.5).to(R,{hop:0,sqz:0},.2,c+1.8);
 return t=>{drawRoom(t);setT(ck,`translate(640 470) scale(${CK.s})`)}}},

{key:'Toilet times',build(root,b){
 root.innerHTML=closeBG('#eef3ff','#dbe5fb');
 const icons=[
  `<circle cx="0" cy="-10" r="44" fill="#ffc928"/>${[0,45,90,135,180,225,270,315].map(a=>`<rect x="-5" y="-84" width="10" height="22" rx="5" fill="#ffc928" transform="rotate(${a} 0 -10)"/>`).join('')}`,
  `<ellipse cx="0" cy="0" rx="78" ry="24" fill="#fff" stroke="#cfd8de" stroke-width="5"/><ellipse cx="0" cy="-8" rx="46" ry="18" fill="#ff9d5c"/><circle cx="-14" cy="-14" r="9" fill="#3fae7c"/><circle cx="16" cy="-12" r="8" fill="#e5484d"/><rect x="-104" y="-50" width="10" height="70" rx="5" fill="#aab6bf"/><rect x="94" y="-50" width="10" height="70" rx="5" fill="#aab6bf"/>`,
  `<path d="M-60 20 C-60 -10 -40 -30 -10 -30 L10 -30 C20 0 50 0 70 4 C80 8 80 20 70 24 L-60 24Z" fill="#e5484d"/><rect x="-62" y="18" width="136" height="12" rx="6" fill="#fff"/>`,
  `<path d="M20 -60 A56 56 0 1 0 50 30 A44 44 0 1 1 20 -60Z" fill="#ffe27a"/><circle cx="58" cy="-50" r="6" fill="#ffe27a"/><circle cx="76" cy="-20" r="4" fill="#ffe27a"/>`];
 const names=['Wake up','After meals','Before going out','Before bed'],ids=['a7b','a7c','a7d','a7e'],bgs=['#fff4d6','#ffe9dc','#e6f6ec','#2b3a67'];
 const cards=addG(root,icons.map((ic,k)=>`<g><rect x="-160" y="-150" width="320" height="300" rx="30" fill="${bgs[k]}" stroke="#fff" stroke-width="8"/><g transform="translate(0 -30)">${ic}</g>${tx(0,110,names[k].length>12?28:34,names[k],k===3?'#fff':'#11313a',800)}</g>`).join(''));const CG=[...cards.children];const cs=names.map(()=>({s:0}));
 const R=rollie(root,{x:800,y:150,s:.6,len:20,hold:1});
 const tm=addG(root,`<rect x="-280" y="-70" width="560" height="140" rx="34" fill="#fff"/><g transform="translate(-200 0)"><path d="M-30 -50 H30 L4 0 L30 50 H-30 L-4 0Z" fill="#bde3f5" stroke="#4a6870" stroke-width="6" stroke-linejoin="round"/><path class="sand" d="M-16 40 H16 L0 18Z" fill="#ffb347"/></g>${tx(40,16,40,'A few minutes')}`);const TM={s:0};
 const ok=addG(root,check(50,'#3fae7c'));const OK={s:0};
 const a=b.say('a7a',.4);b.to(R,{hop:.6},.2,a).to(R,{hop:0},.2,a+1.2);
 ids.forEach((id,k)=>{const at=b.say(id,b.c,.35);b.to(cs[k],{s:1},.45,at,'back').fx('pop',at)});
 const f=b.say('a7f',b.c+.2);b.to(TM,{s:1},.4,f,'back').to(OK,{s:1},.4,f+2.6,'back').fx('ding',f+2.6);
 return t=>{R.draw(t);CG.forEach((g,k)=>setT(g,`translate(${230+k*380} ${TM.s>0?410:470}) scale(${cs[k].s*(TM.s>0?.86:1)})`));setT(tm,`translate(760 760) scale(${TM.s})`);setT(ok,`translate(1110 760) scale(${OK.s})`)}}},

K.recapScene({words:['Feel the alarm','Pause','Say it','Walk there','Light, door','Lid up','Toilet times'],ids:['r1','r2','r3','r4','r5','r6','r7'],intro:'e1',outro:['e2']})
]},
snapAt:{2:6.5,4:6},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:I.toilet,label:"Toilet time",ok:1},{pic:I.cookie,label:"Snack time"}]},
 2:{q:'q2',opts:[{pic:K.snap(2),label:"Pause and go now",ok:1},{pic:I.game,label:"Keep playing"}]},
 4:{q:'q3',opts:[{pic:K.snap(5),label:"Light on, door shut",ok:1},{pic:I.open,label:"Leave the door open"}]},
 7:{q:'q4',opts:[{pic:I.clock,label:"At my toilet times",ok:1},{pic:I.hold,label:"Only when I am bursting"}]}}}};
