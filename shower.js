/* Shower and teen hygiene, Part 1: Shower time */
window.LESSON={id:'shower',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,sudsy,closeBG,rollieInset,handG,chip,check,cross,STAND,RM,dur,clamp}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0,r:0};return{g,S,draw(){setT(g,`translate(${S.x} ${S.y}) rotate(${S.r}) scale(${S.s})`)}}};
const SKINTOP=J=>{J.g.querySelectorAll('[stroke="#2b2b3a"]').forEach(e=>e.style.display='none');J.g.style.setProperty('--top','var(--skin)');J.g.querySelectorAll('.j-torso path[fill="#fff"],.j-torso circle[fill="#fff"]').forEach(e=>e.style.display='none')};
const robe=J=>{J.g.style.setProperty('--top','#7fc8ea');J.g.querySelectorAll('[fill="#2f4572"],[fill="#263a61"]').forEach(e=>e.setAttribute('fill','#7fc8ea'));J.g.querySelectorAll('.j-shoe').forEach(e=>e.style.display='none');J.g.querySelectorAll('.j-torso path[fill="#fff"],.j-torso circle[fill="#fff"]').forEach(e=>e.style.display='none')};
function showerBG(){
 let tl='';for(let x=0;x<1600;x+=90)tl+=`<line x1="${x}" y1="0" x2="${x}" y2="760"/>`;for(let y=90;y<760;y+=90)tl+=`<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`;
 return `<rect width="1600" height="900" fill="#d6eef0"/><g stroke="#bfe0e3" stroke-width="4">${tl}</g><rect y="760" width="1600" height="140" fill="#9fc9cf"/><rect y="752" width="1600" height="12" fill="#86b6bd"/>
 <path d="M980 80 V130 Q980 150 960 150 H900" stroke="url(#gChrome)" stroke-width="16" fill="none" stroke-linecap="round"/><ellipse cx="880" cy="160" rx="60" ry="22" fill="#c6d0d7"/><ellipse cx="880" cy="170" rx="50" ry="12" fill="#8796a6"/>
 <rect x="420" y="96" width="900" height="12" rx="6" fill="#aab6bf"/>
 <g transform="translate(1440 420)"><rect x="-60" y="-60" width="120" height="120" rx="60" fill="#e8eef2" stroke="#c6d0d7" stroke-width="6"/><path d="M0 -40 V-8" stroke="#2b2f38" stroke-width="10" stroke-linecap="round" class="dial"/><circle r="10" fill="#2b2f38"/><path d="M-50 70 H-10" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/><path d="M10 70 H50" stroke="#e5484d" stroke-width="10" stroke-linecap="round"/></g>`;
}
/* curtain: drawn on top of Jay; open = 0 closed, 1 pulled aside */
function curtain(root){const g=addG(root,`<g class="cv">${Array.from({length:9},(_,k)=>`<path d="M${k*80} 0 Q${k*80+40} 20 ${k*80+80} 0 V600 Q${k*80+40} 620 ${k*80} 600Z" fill="${k%2?'#ffb3c7':'#ffc6d4'}"/>`).join('')}${Array.from({length:10},(_,k)=>`<circle cx="${k*80}" cy="-4" r="10" fill="none" stroke="#8796a6" stroke-width="5"/>`).join('')}<g fill="#fff" opacity=".7">${[[100,180],[300,320],[520,140],[620,420],[200,480],[420,560]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="16"/>`).join('')}</g></g>`);
 const C={o:0};return{C,draw(){setT(g,`translate(${460} ${340}) scale(${1-C.o*.8} 1)`)}}}
function spray(root){const g=addG(root,`<g stroke="#9fdcf2" stroke-width="6" stroke-linecap="round" opacity=".8">${[-50,-30,-10,10,30,50].map(x=>`<path class="sp" d="M${880+x*.6} 180 L${880+x*1.8} 420" stroke-dasharray="18 22"/>`).join('')}</g>`);const W={o:0};const S=[...g.querySelectorAll('.sp')];return{W,draw(t){op(g,W.o);S.forEach(s=>setT(s,`translate(0 ${(t*200)%40})`))}}}
const foam=root=>{/* sits on Jay's head (scale .72) */const g=addG(root,[[-60,-20,40],[-20,-50,46],[30,-44,42],[66,-14,36],[0,-10,38],[-40,10,30],[44,16,30]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#cfe9f5" stroke-width="4"/>`).join(''));const F={s:0};return{F,draw(J,t){setT(g,`translate(${J.x+16} ${J.y-250}) scale(${F.s*.9*(1+.03*Math.sin(t*6))})`);op(g,F.s>0?1:0)}}};

return [
K.introScene({title:'Shower Time',sub:'Shower and hygiene, Part 1',lines:['t1','t2','t3'],sudsy:{x:1450,y:690,s:.75}}),

{key:'Get ready',build(root,b){
 root.innerHTML=showerBG();
 const items=[`<rect x="-90" y="-60" width="180" height="120" rx="16" fill="#ff8a65"/><rect x="-90" y="10" width="180" height="16" fill="#fff" opacity=".6"/>`,
  `<path d="M-60 -70 L-110 -50 L-130 0 L-96 10 L-84 -14 V70 H84 V-14 L96 10 L130 0 L110 -50 L60 -70 Q0 -36 -60 -70Z" fill="#ffc928"/>`,
  `<rect x="-36" y="-80" width="72" height="140" rx="18" fill="#8a5cf6"/><rect x="-20" y="-104" width="40" height="30" rx="8" fill="#5b3fb8"/>${tx(0,0,20,'SHAMPOO','#fff',800)}`];
 const names=['Towel','Clean clothes','Shampoo'];
 const P=items.map((h,k)=>pop(root,`<circle r="120" fill="#fff"/>${h}${tx(0,104,26,names[k],'#11313a',700)}`));P.forEach((p,k)=>{p.S.x=330+k*330;p.S.y=330});
 const lk=pop(root,`<rect x="-260" y="-46" width="520" height="92" rx="24" fill="#2563eb"/>${tx(0,13,36,'Door shut. Private time.','#fff')}`);lk.S.x=660;lk.S.y=640;
 const S=sudsy(root,{x:1300,y:620,s:.8});
 const a=b.say('h1a',.4);[0,1,2].forEach(k=>{b.to(P[k].S,{s:1},.35,a+1.4+k*.9,'back').fx('pop',a+1.4+k*.9)});b.to(S,{hop:1},.2,a).to(S,{hop:0},.2,a+1.2);
 const c=b.say('h1b');b.to(lk.S,{s:1},.4,c+.4,'back').fx('door',c+.4);
 return t=>{P.forEach(p=>p.draw());lk.draw();S.draw(t)}}},

{key:'Warm, not hot',build(root,b){
 root.innerHTML=closeBG('#e3f2fb','#cde4f2');
 const dial=addG(root,`<circle r="150" fill="#e8eef2" stroke="#c6d0d7" stroke-width="10"/><path d="M-120 110 A160 160 0 0 1 -150 0" stroke="#2563eb" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M-150 -20 A160 160 0 0 1 20 -150" stroke="#ffb347" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M40 -150 A160 160 0 0 1 150 -40" stroke="#e5484d" stroke-width="26" fill="none" stroke-linecap="round"/>${tx(-190,140,30,'cold','#2563eb',800)}${tx(-150,-170,30,'warm','#e08a1e',800)}${tx(190,-100,30,'hot','#e5484d',800)}<g class="nd"><rect x="-12" y="-120" width="24" height="120" rx="12" fill="#2b2f38"/></g><circle r="30" fill="#2b2f38"/>`);
 const nd=dial.querySelector('.nd');const st={a:-120,w:0};
 const water=addG(root,`<g stroke="#9fdcf2" stroke-width="10" stroke-linecap="round">${[-40,-15,10,35].map(x=>`<path class="sp" d="M${1150+x} 160 L${1150+x*1.6} 470" stroke-dasharray="22 24"/>`).join('')}</g>`);const SP=[...water.querySelectorAll('.sp')];
 const hd=addG(root,handG(0,0,0,1));
 const ok=pop(root,`<rect x="-210" y="-50" width="420" height="100" rx="26" fill="#3fae7c"/>${tx(0,14,40,'Warm. Just right!','#fff')}`);ok.S.x=1150;ok.S.y=720;
 const S=sudsy(root,{x:200,y:700,s:.7});
 const a=b.say('h2a',.4);b.to(st,{a:-60},.8,a+1.2,'io').to(st,{w:1},.3,a+1.8).fx('water',a+1.8);
 const c=b.say('h2b');b.to(st,{a:20},.6,c+.4,'io').to(S,{brow:1,hop:1},.2,c+.6).to(S,{hop:0},.2,c+1.4).to(st,{a:-40},.6,c+2.4,'io').to(S,{brow:0},.3,c+2.6).to(ok.S,{s:1},.4,c+3.2,'back').fx('ding',c+3.2).fx('waterOff',c+dur('h2b')+.4);
 return t=>{setT(dial,'translate(560 470)');setT(nd,`rotate(${st.a})`);op(water,st.w);SP.forEach(s=>setT(s,`translate(0 ${(t*200)%46})`));
  const hot=clamp((st.a+10)/30);water.setAttribute('stroke',hot>.5?'#ffb3a7':'#9fdcf2');setT(hd,`translate(1150 ${560-(RM?0:Math.sin(t*3)*6)}) scale(1.1)`);ok.draw();S.draw(t)}}},

{key:'Shampoo hair',build(root,b){
 root.innerHTML=showerBG();
 const J=jay(root,{x:880,...STAND,y:498,s:.72,mouth:'smile'});SKINTOP(J);
 const FO=foam(root);const SP=spray(root);const CU=curtain(root);
 const bot=pop(root,`<rect x="-36" y="-80" width="72" height="140" rx="18" fill="#8a5cf6"/><rect x="-20" y="-104" width="40" height="30" rx="8" fill="#5b3fb8"/>`);bot.S.x=1330;bot.S.y=300;
 const coin=pop(root,`<circle r="60" fill="#fff"/><circle r="22" fill="#d9a3ff"/>${tx(0,96,28,'coin size','#11313a',700)}`);coin.S.x=1330;coin.S.y=560;
 const ey=pop(root,`<rect x="-200" y="-46" width="400" height="92" rx="24" fill="#2563eb"/>${tx(0,13,36,'Eyes closed','#fff')}`);ey.S.x=330;ey.S.y=200;
 const a=b.say('h3a',.4);b.to(SP.W,{o:1},.3,a+.3).fx('water',a+.3).to(bot.S,{s:1},.35,a+1.6,'back').to(coin.S,{s:1},.35,a+2.6,'back');
 const EY={c:0};const c=b.say('h3b');b.set(EY,{c:1},c+1.6).set(EY,{c:0},c+dur('h3b')+dur('h3c')+1.4);b.to(J,{ua:-165,fa:-40,mouth:'calm'},.5,c+.2).to(FO.F,{s:1},1,c+.6,'out').to(ey.S,{s:1},.35,c+1.6,'back').fx('squirt',c+.6);
 const d=b.say('h3c');b.to(FO.F,{s:0},1.6,d+.8,'in').to(J,{ua:8,fa:-12,mouth:'grin'},.5,d+2.6).fx('waterOff',d+dur('h3c')+.3);
 return t=>{const rub=J.ua<-120&&!RM?Math.sin(t*10)*8:0;J.fa=J.ua<-120?-40+rub:J.fa;J.draw(t);if(EY.c)J.g.querySelectorAll('.j-eye').forEach(e=>e.setAttribute('transform','scale(1 .08)'));FO.draw(J,t);SP.draw(t);CU.draw();bot.draw();coin.draw();ey.draw()}}},

{key:'Soap, top to bottom',build(root,b){
 root.innerHTML=showerBG();
 const J=jay(root,{x:880,...STAND,y:498,s:.72,mouth:'smile'});SKINTOP(J);
 const SP=spray(root);const CU=curtain(root);
 const parts=['Face','Neck','Armpits','Arms','Tummy','Private parts','Bottom','Legs','Feet'];
 const L=parts.map((w,k)=>pop(root,`<rect x="-175" y="-34" width="350" height="68" rx="20" fill="#fff"/><g transform="translate(-140 0)"><circle r="22" fill="#ff7a45"/>${tx(0,9,24,String(k+1),'#fff')}</g>${tx(-106,12,34,w,'#11313a',700,'start')}`));L.forEach((l,k)=>{l.S.x=230;l.S.y=150+k*74});
 const S=sudsy(root,{x:1440,y:640,s:.7});const st={rub:0};
 const a=b.say('h4a',.4);b.to(S,{pump:1,sq:1},.15,a+.8).fx('squirt',a+.8).to(S,{pump:0,sq:0},.25,a+1).to(st,{rub:1},.2,a+1.4);
 const c=b.say('h4b');const at=[.2,.6,1.0,1.6,2.0,2.6,3.2,3.8,4.2];parts.forEach((w,k)=>{b.to(L[k].S,{s:1},.3,c+at[k],'back').fx('tick',c+at[k])});
 const d=b.say('h4c');b.to(S,{hop:1},.2,d).to(S,{hop:0},.2,d+1.2);
 const e=b.say('h4d');b.to(SP.W,{o:1},.3,e+.2).fx('water',e+.2).to(st,{rub:0},.2,e+.2).fx('waterOff',e+dur('h4d')+.2);
 return t=>{J.ua=st.rub&&!RM?-40+Math.sin(t*6)*30:J.ua;J.fa=st.rub&&!RM?-70+Math.sin(t*9)*20:J.fa;J.draw(t);SP.draw(t);CU.draw();L.forEach(l=>l.draw());S.draw(t)}}},

{key:'Dry off',build(root,b){
 root.innerHTML=showerBG();
 const J=jay(root,{x:560,...STAND,mouth:'grin'});robe(J);
 const towel=addG(root,`<path d="M-100 -50 Q0 -90 100 -50 L110 40 Q0 10 -110 40Z" fill="#ff8a65"/><rect x="-110" y="20" width="220" height="16" fill="#fff" opacity=".5"/>`);const TW={o:0};
 const parts=['Hair','Face','Body','Legs','Between toes'];
 const L=parts.map((w,k)=>pop(root,`<rect x="-170" y="-34" width="340" height="68" rx="20" fill="#fff"/><g transform="translate(-136 0)">${check(18)}</g>${tx(-104,11,30,w,'#11313a',700,'start')}`));L.forEach((l,k)=>{l.S.x=1240;l.S.y=180+k*92});
 const R=rollieInset(root,170,200);
 const a=b.say('h5a',.4);b.to(TW,{o:1},.3,a+1).to(J,{ua:-160,fa:-40},.5,a+1);
 const c=b.say('h5b');const at=[.2,1,1.6,2.2,3];parts.forEach((w,k)=>{b.to(L[k].S,{s:1},.3,c+at[k],'back').fx('tick',c+at[k])});b.to(TW,{o:0},.3,c+1).to(J,{ua:8,fa:-12},.5,c+1);
 return t=>{J.draw(t);setT(towel,`translate(${J.x+20+(RM?0:Math.sin(t*9)*14)} ${J.y-300})`);op(towel,TW.o);L.forEach(l=>l.draw());R.draw(t)}}},

{key:'Clean clothes on',build(root,b){
 root.innerHTML=closeBG('#f3ecff','#e4d9fb');
 const basket=addG(root,`<path d="M-160 -60 H160 L130 160 H-130Z" fill="#c99566"/><g stroke="#a8744a" stroke-width="6">${[-100,-40,20,80].map(x=>`<path d="M${x} -50 L${x*0.85} 150"/>`).join('')}<path d="M-150 20 H150 M-140 90 H140"/></g><rect x="-170" y="-76" width="340" height="30" rx="12" fill="#b5835a"/>${tx(0,220,30,'Laundry','#11313a',700)}`);
 const used=[`<path d="M-80 -50 H80 L74 0 Q40 8 20 50 H-20 Q-40 8 -74 0Z" fill="#e8e8e8"/>`,`<path d="M-24 -80 H24 V20 Q24 44 48 48 L86 52 Q110 56 106 78 Q102 96 78 94 L-8 92 Q-32 88 -32 60Z" fill="#c9c9c9"/>`].map(h=>pop(root,h));
 const fresh=[`<path d="M-80 -50 H80 L74 0 Q40 8 20 50 H-20 Q-40 8 -74 0Z" fill="#fff" stroke="#5b8def" stroke-width="6"/>`,`<path d="M-24 -80 H24 V20 Q24 44 48 48 L86 52 Q110 56 106 78 Q102 96 78 94 L-8 92 Q-32 88 -32 60Z" fill="#ff7a45"/>`].map(h=>pop(root,h));
 const sp=pop(root,`${tx(0,0,46,'Fresh!','#3fae7c')}`);sp.S.x=1150;sp.S.y=180;
 const S=sudsy(root,{x:200,y:700,s:.7});
 used.forEach((u,k)=>{u.S.x=440+k*220;u.S.y=330;u.S.s=1});fresh.forEach((f,k)=>{f.S.x=1050+k*230;f.S.y=420});
 const a=b.say('h6a',.4);used.forEach((u,k)=>{b.to(u.S,{x:560,y:560,s:.6,r:40},.7,a+1.4+k*.6,'in').fx('plop',a+2.1+k*.6).to(u.S,{s:0},.1,a+2.1+k*.6)});
 const c=b.say('h6b');fresh.forEach((f,k)=>{b.to(f.S,{s:1},.35,c+.4+k*.5,'back').fx('pop',c+.4+k*.5)});b.to(sp.S,{s:1},.4,c+1.8,'back').fx('sparkle',c+1.8).to(S,{hop:1},.2,c+1.8).to(S,{hop:0},.2,c+3);
 return t=>{setT(basket,'translate(560 600)');used.forEach(u=>u.draw());fresh.forEach(f=>f.draw());sp.draw();S.draw(t)}}},

K.recapScene({words:['Get ready','Warm, not hot','Shampoo, eyes shut','Soap top to bottom','Rinse it all','Dry off','Clean clothes'],ids:['r1','r2','r3','r4','r5','r6','r7'],intro:'e1',outro:['e2'],sudsy:{x:1060,y:680,s:.75}})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 2:{q:'q1',opts:[{pic:I.warm,label:"Warm",ok:1},{pic:I.hot,label:"Very hot"}]},
 3:{q:'q2',opts:[{pic:I.yes,label:"Yes",ok:1},{pic:I.no,label:"No"}]},
 4:{q:'q3',opts:[{pic:I.down,label:"Top to bottom",ok:1},{pic:I.none,label:"Skip some parts"}]},
 6:{q:'q4',opts:[{pic:I.shirt,label:"Clean clothes",ok:1},{pic:I.dirty,label:"Yesterday's clothes"}]}}}};
