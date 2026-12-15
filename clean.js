/* Shower and teen hygiene, Part 2: Fresh every day */
window.LESSON={id:'clean',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,sudsy,closeBG,lounge,rollieInset,handG,chip,check,cross,STAND,RM,dur,clamp}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0,r:0};return{g,S,draw(){setT(g,`translate(${S.x} ${S.y}) rotate(${S.r}) scale(${S.s})`)}}};
const label=(root,w,x,y,c='#ff7a45')=>{const p=pop(root,`<rect x="${-w.length*12-40}" y="-46" width="${w.length*24+80}" height="92" rx="24" fill="${c}"/>${tx(0,13,38,w,'#fff')}`);p.S.x=x;p.S.y=y;return p};
const DEO=`<rect x="-46" y="-120" width="92" height="220" rx="30" fill="#3fae9c"/><rect x="-46" y="-120" width="92" height="60" rx="26" fill="#2f8c7d"/><rect x="-30" y="-20" width="60" height="70" rx="10" fill="#fff" opacity=".8"/>${tx(0,24,18,'FRESH','#2f8c7d',800)}`;

return [
K.introScene({title:'Fresh Every Day',sub:'Shower and hygiene, Part 2',lines:['t1','t2','t3'],sudsy:{x:1450,y:690,s:.75}}),

{key:'Deodorant',build(root,b){
 root.innerHTML=closeBG('#e3f6f2','#cdece5');
 const d=pop(root,DEO);d.S.x=520;d.S.y=470;d.S.s=1.6;
 const L1=label(root,'After the shower',1180,200),L2=label(root,'Under each arm',1180,330,'#2563eb'),L3=label(root,'Two swipes, each side',1180,460,'#3fae7c');
 const sw=addG(root,`<path d="M-140 0 Q0 -60 140 0" stroke="#9fe3d6" stroke-width="16" fill="none" stroke-linecap="round" stroke-dasharray="30 20"/>`);const SW={o:0};
 const R=rollieInset(root,170,200);
 const a=b.say('c1a',.4);b.to(L1.S,{s:1},.35,a+1,'back').fx('pop',a+1).to(R,{hop:1},.2,a+.6).to(R,{hop:0},.2,a+1.6);
 const c=b.say('c1b');b.to(L2.S,{s:1},.35,c+.6,'back').to(L3.S,{s:1},.35,c+2.4,'back').to(SW,{o:1},.3,c+2.6).to(d.S,{r:-14},.25,c+2.8).to(d.S,{r:14},.25,c+3.05).to(d.S,{r:-14},.25,c+3.3).to(d.S,{r:0},.25,c+3.55).fx('swish',c+2.8).fx('swish',c+3.3).to(SW,{o:0},.3,c+3.8);
 return t=>{d.draw();setT(sw,'translate(520 210)');op(sw,SW.o);[L1,L2,L3].forEach(l=>l.draw());R.draw(t)}}},

{key:'Clean underwear and socks',build(root,b){
 root.innerHTML=closeBG('#f3ecff','#e4d9fb');
 const cal=addG(root,`<rect x="-360" y="-90" width="720" height="180" rx="26" fill="#fff"/>`+['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map((d,k)=>`<g transform="translate(${-300+k*100} 0)"><rect x="-42" y="-60" width="84" height="120" rx="14" fill="#f3ecff"/>${tx(0,-28,22,d,'#11313a',700)}<path d="M-30 4 H30 L27 24 Q14 28 8 44 H-8 Q-14 28 -27 24Z" fill="#5b8def" class="u"/></g>`).join(''));
 const U=[...cal.querySelectorAll('.u')];const st={n:0};
 const big=pop(root,`${tx(0,0,48,'New every day!','#8a5cf6')}`);big.S.x=800;big.S.y=700;
 const S=sudsy(root,{x:1440,y:660,s:.7});
 const a=b.say('c2a',.4);for(let k=0;k<7;k++)b.to(st,{n:k+1},.01,a+1.6+k*.35).fx('tick',a+1.6+k*.35);
 const c=b.say('c2b');b.to(big.S,{s:1},.4,c+.4,'back').fx('ding',c+.4).to(S,{hop:1},.2,c+.4).to(S,{hop:0},.2,c+1.6);
 return t=>{setT(cal,'translate(800 330) scale(1.6)');U.forEach((u,k)=>op(u,k<st.n?1:.12));big.draw();S.draw(t)}}},

{key:'Brush your hair',build(root,b){
 root.innerHTML=closeBG('#fff8e1','#fbecc0');
 addG(root,`<defs><clipPath id="mclip3"><ellipse cx="560" cy="430" rx="300" ry="390"/></clipPath></defs><ellipse cx="560" cy="430" rx="322" ry="412" fill="#e0b27a"/><ellipse cx="560" cy="430" rx="300" ry="390" fill="#d6f1fb"/>`);
 const mg=addG(root,'');mg.setAttribute('clip-path','url(#mclip3)');
 const J=jay(mg,{...STAND,x:560,y:520,s:1.05,mouth:'oops',it:1,item:'<g transform="translate(0 -10) rotate(-30)"><rect x="-10" y="-10" width="20" height="70" rx="10" fill="#8a5cf6"/><rect x="-24" y="-60" width="48" height="56" rx="16" fill="#b39af7"/></g>'});
 const messy=addG(mg,`<g fill="#4a2f1d" stroke="#6e4a30" stroke-width="4">${[[-60,-20],[-30,-40],[0,-48],[30,-40],[60,-24],[80,0]].map(([x,y],k)=>`<path d="M${x-14} ${y+12} L${x+(k%2?-10:12)} ${y-34} L${x+14} ${y+10}Z"/>`).join('')}</g>`);const M={o:1};
 const L1=label(root,'Top to bottom',1200,260),L2=label(root,'Gently on knots',1200,390,'#2563eb');
 const R=rollieInset(root,1460,760);
 const a=b.say('c3a',.4);b.to(J,{look:1,lookY:-1},.3,a+.6);
 const c=b.say('c3b');b.to(L1.S,{s:1},.35,c+.3,'back').to(J,{ua:-160,fa:-60,mouth:'calm'},.5,c+.4).to(L2.S,{s:1},.35,c+2,'back').to(M,{o:0},1.8,c+.9,'lin').fx('swish',c+1).fx('swish',c+1.8).to(J,{ua:8,fa:-12,mouth:'grin',it:0,look:0,lookY:0},.5,c+3.2);
 return t=>{if(J.ua<-120&&!RM)J.fa=-60+Math.sin(t*7)*18;J.draw(t);setT(messy,`translate(${J.x+14} ${J.y-372}) scale(1.4)`);op(messy,M.o);[L1,L2].forEach(l=>l.draw());R.draw(t)}}},

{key:'Short, clean nails',build(root,b){
 root.innerHTML=closeBG('#fff3e6','#f6e1c7');
 const nails=[-19,-6,7,20].map((x,k)=>`<rect class="nl" x="${x-6}" y="${-82+(k===0||k===3?6:0)}" width="12" height="16" rx="5" fill="#fff" stroke="#c9b9a6" stroke-width="2"/>`).join('');
 const H=addG(root,`<g transform="translate(620 520) scale(2.6)">${handG()}<g>${nails}</g></g>`);const NL=[...H.querySelectorAll('.nl')];
 const clip=addG(root,`<rect x="-20" y="-60" width="40" height="120" rx="14" fill="#aab6bf"/><rect x="-30" y="-90" width="60" height="40" rx="12" fill="#8796a6"/>`);const C={x:1100,y:300,o:0};
 const L1=label(root,'Once a week',1200,560),L2=label(root,'Ask for help',1200,690,'#2563eb');
 const S=sudsy(root,{x:200,y:700,s:.7});const st={n:0};
 const a=b.say('c4a',.4);b.to(S,{hop:1},.2,a).to(S,{hop:0},.2,a+1);
 const c=b.say('c4b');b.to(C,{o:1},.3,c).to(L1.S,{s:1},.35,c+.4,'back').to(C,{x:640,y:280},.7,c+.6,'io');for(let k=0;k<4;k++){b.to(st,{n:k+1},.01,c+1.4+k*.5).fx('click',c+1.4+k*.5)}b.to(C,{x:1100,y:300,o:0},.6,c+3.6).to(L2.S,{s:1},.35,c+3.4,'back');
 return t=>{NL.forEach((n,k)=>{n.setAttribute('height',k<st.n?4:16);n.setAttribute('y',(k===0||k===3?-76:-82)+(k<st.n?12:0))});setT(clip,`translate(${C.x+(C.o&&st.n<4?Math.sin(t*10)*6:0)} ${C.y}) rotate(-20)`);op(clip,C.o);[L1,L2].forEach(l=>l.draw());S.draw(t)}}},

{key:'Fresh check',build(root,b){
 root.innerHTML=lounge();
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,mouth:'smile'});
 const items=['Shower','Deodorant','Clean underwear','Clean socks','Hair brushed'];
 const CK=items.map((w,k)=>pop(root,`<rect x="-200" y="-36" width="400" height="72" rx="20" fill="#fff"/><g transform="translate(-164 0)">${check(20)}</g>${tx(-130,11,30,w,'#11313a',700,'start')}`));CK.forEach((c2,k)=>{c2.S.x=1300;c2.S.y=110+k*90});
 const a=b.say('c5a',.4);b.to(R,{hop:1},.2,a).to(R,{hop:0},.2,a+1);
 const c=b.say('c5b');const at=[.2,.9,1.6,2.6,3.4];CK.forEach((k2,k)=>{b.to(k2.S,{s:1},.3,c+at[k],'back').fx('tick',c+at[k])});b.to(J,{mouth:'grin',jump:30},.25,c+4.2,'out').to(J,{jump:0},.3,c+4.45,'in').fx('sparkle',c+4.2);
 return t=>{R.draw(t);J.draw(t);CK.forEach(k2=>k2.draw())}}},

K.recapScene({words:['Deodorant','Clean every day','Brush hair','Short nails','Fresh check'],ids:['r1','r2','r3','r4','r5'],intro:'e1',outro:['e2'],sudsy:{x:1060,y:680,s:.75}})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:K.snap(1),label:"Under my arms",ok:1},{pic:I.none,label:"On my face"}]},
 2:{q:'q2',opts:[{pic:I.yes,label:"Yes"},{pic:I.no,label:"No",ok:1}]},
 4:{q:'q3',opts:[{pic:K.snap(4),label:"Cut them short",ok:1},{pic:I.sad,label:"Leave them"}]}}}};
