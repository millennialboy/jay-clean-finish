/* Tricky moments, Part 1: Asking to go (a social story) */
window.LESSON={id:'ask',scenes:K=>{
const {tx,addG,setT,op,jay,closeBG,hallBG,classroomBG,desk,kid,person,bubble,rollieInset,toiletIcon,check,cross,STAND,dur,RM}=K;
function bodyRings(root){const g=addG(root,[0,1,2].map(()=>`<circle r="60" fill="none" stroke="#ff7a45" stroke-width="10"/>`).join('')+`<circle r="26" fill="#ff7a45"/>${tx(0,13,38,'!','#fff')}`);const C=[...g.children];
 return(x,y,on,t)=>{C.forEach((c,k)=>{if(k>2){setT(c,`translate(${x} ${y}) scale(${on?.9+.15*Math.sin(t*10):0})`);op(c,on);return}const p=((t*.9)+k/3)%1;setT(c,`translate(${x} ${y}) scale(${.4+p*1.6})`);op(c,on*(1-p))})}}
const pop=(root,html,x=0,y=0)=>{const g=addG(root,html);const S={s:0,x,y};return{S,draw(){setT(g,`translate(${S.x} ${S.y}) scale(${S.s})`)}}};
const CARD=`<rect x="-150" y="-100" width="300" height="200" rx="24" fill="#fff" stroke="#ff7a45" stroke-width="8"/><g transform="translate(0 -12) scale(.8)">${toiletIcon(1,'#2563eb')}</g>${tx(0,80,28,'I need the toilet','#11313a',800)}`;
/* the classroom: a classmate, Jay at his desk, the teacher at the board */
const SITD={y:568,th:0,sh:88,pu:1,ua:-58,fa:-38};
function classroom(root,o={}){
 root.innerHTML=classroomBG()+`<g>${kid(230,568,'#3fae7c','#2a1a10','#e8b48a')}</g>${desk(270,540,280)}
  <g><rect x="530" y="420" width="18" height="300" rx="6" fill="#5b8def"/><rect x="530" y="574" width="150" height="18" rx="6" fill="#5b8def"/><rect x="660" y="590" width="16" height="130" rx="6" fill="#4a78d8"/></g>`;
 const P=person(root,Object.assign({x:1300,y:744,s:.86,f:1,look:0,badge:0,shirt:'#2f9e6e',pants:'#3a4250',hair:'#5a3a22'},o.p||{}));
 const J=jay(root,Object.assign({x:600,...SITD,mouth:'smile',look:1},o.j||{}));
 addG(root,desk(680,540,300));
 return{J,P,draw:t=>{P.draw(t);J.draw(t)}};
}
return [
K.introScene({title:'Asking to Go',sub:'Tricky moments, Part 1',lines:['t1','t2','t3']}),

{key:'In class',build(root,b){
 const {J,P,draw}=classroom(root);const ring=bodyRings(root);const st={on:0};
 const a=b.say('k1a',.4);b.to(P,{pa:.8},.5,a+.6).to(P,{pa:0},.5,a+3.4);
 const c=b.say('k1b');b.fx('rumble',c+.2).to(J,{shake:.8,mouth:'oops',brow:1,look:.2,lookY:.8,head:10},.3,c+.3).to(J,{shake:0},.3,c+1.4).to(st,{on:1},.3,c+.4).fx('rumble',c+1.6);
 return t=>{draw(t);ring(650,560,st.on,t)}}},

{key:"Don't wait",build(root,b){
 root.innerHTML=closeBG('#eef3ff','#dbe5fb');
 const J=jay(root,{...STAND,x:400,y:470,s:.95,mouth:'calm'});
 const c1=pop(root,`<rect x="-320" y="-70" width="640" height="140" rx="34" fill="#fff"/><g transform="translate(-250 0)">${check(40)}</g>${tx(-190,14,40,'Go now: pants stay dry','#11313a',800,'start')}`,1060,220);
 const c2=pop(root,`<rect x="-320" y="-70" width="640" height="140" rx="34" fill="#fff"/><g transform="translate(-250 0)">${cross(40)}</g>${tx(-190,14,40,'Wait: it gets harder','#11313a',800,'start')}`,1060,400);
 const c3=pop(root,`<rect x="-320" y="-70" width="640" height="140" rx="34" fill="#ffc928"/>${tx(0,14,36,'The lesson will still be there','#11313a',800)}`,1060,600);
 const a=b.say('k2a',.4);b.to(J,{mouth:'smile'},.3,a+1).to(c1.S,{s:1},.4,a+2.2,'back').fx('ding',a+2.2);
 const c=b.say('k2b');b.to(c2.S,{s:1},.4,c+.3,'back').fx('boing',c+.3).to(J,{mouth:'grin'},.3,c+1.6).to(c3.S,{s:1},.4,c+dur('k2b')-2.6,'back').fx('pop',c+dur('k2b')-2.6);
 return t=>{J.draw(t);c1.draw();c2.draw();c3.draw()}}},

{key:'Hand up',build(root,b){
 const {J,P,draw}=classroom(root,{j:{mouth:'calm'}});
 const a=b.say('k3a',.4);b.to(J,{ua:-168,fa:-6,mouth:'smile'},.6,a+1.2,'out').to(P,{look:-1},.3,a+3.2).to(J,{mouth:'grin'},.3,a+3.4);
 return t=>draw(t)}},

{key:'Ask',build(root,b){
 const {J,P,draw}=classroom(root,{j:{ua:-168,fa:-6,mouth:'smile'},p:{look:-1}});
 const BB=bubble(root,'May I go to the toilet, please?',-1);BB.S.x=820;BB.S.y=110;
 const cd=pop(root,CARD,990,380);
 const a=b.say('k4a',.4);b.to(J,{ua:-58,fa:-38},.5,a+.8).to(BB.S,{s:1},.4,a+1.6,'back').fx('pop',a+1.6).to(J,{mouth:'open'},.2,a+1.7).to(J,{mouth:'smile'},.2,a+3.2);
 const c=b.say('k4b');b.to(P,{pa:.9},.5,c+.2,'out').to(BB.S,{s:0},.3,c+.2).to(J,{mouth:'grin'},.3,c+.6).to(P,{pa:0},.5,c+2);
 const d=b.say('k4c');b.to(cd.S,{s:1},.4,d+1,'back').fx('pop',d+1).to(J,{ua:-120,fa:-20},.5,d+1);
 return t=>{draw(t);BB.draw();cd.draw()}}},

{key:"Can't wait? Say so",build(root,b){
 const {J,P,draw}=classroom(root,{j:{mouth:'smile'},p:{look:-1}});
 const TB=bubble(root,'Just a minute.',1);TB.S.x=1090;TB.S.y=150;
 const BB=bubble(root,"I need to go now. It's urgent.",-1);BB.S.x=820;BB.S.y=110;
 const a=b.say('k5a',.4);b.to(TB.S,{s:1},.4,a+1.6,'back').fx('pop',a+1.6).to(J,{mouth:'calm'},.3,a+2);
 const c=b.say('k5b');b.to(TB.S,{s:0},.3,c).to(J,{shake:.6,brow:1,mouth:'oops'},.3,c+.4).to(J,{shake:0},.3,c+1.6).to(BB.S,{s:1},.4,c+2.2,'back').fx('pop',c+2.2).to(J,{mouth:'open',brow:0},.2,c+2.3);
 const d=b.say('k5c');b.to(BB.S,{s:0},.3,d).to(P,{pa:.9},.5,d+.2,'out').to(J,{mouth:'grin'},.3,d+.5).to(P,{pa:0},.5,d+2.2);
 return t=>{draw(t);TB.draw();BB.draw()}}},

{key:'Go, then come straight back',build(root,b){
 root.innerHTML=hallBG();
 addG(root,`<rect x="290" y="330" width="140" height="56" rx="10" fill="#fff"/>${tx(360,370,30,'CLASS','#b5835a',800)}`);
 const J=jay(root,{...STAND,x:470,f:1,mouth:'smile'});
 const R=rollieInset(root,170,170,0);
 const ch=[pop(root,`<rect x="-200" y="-46" width="400" height="92" rx="24" fill="#fff"/><g transform="translate(-150 0)">${check(28)}</g>${tx(-110,12,30,'Usual routine','#11313a',800,'start')}`,800,140),
  pop(root,`<rect x="-200" y="-46" width="400" height="92" rx="24" fill="#fff"/><g transform="translate(-150 0)">${check(28)}</g>${tx(-110,12,30,'Wash hands','#11313a',800,'start')}`,800,250)];
 const a=b.say('k6a',.4);b.set(J,{walk:1},a+.6).to(J,{x:1330},2.6,a+.6,'lin').set(J,{walk:0},a+3.2).fx('door',a+3.3).to(J,{o:0},.4,a+3.3)
  .to(ch[0].S,{s:1},.4,a+3.6,'back').fx('ding',a+3.6).to(ch[1].S,{s:1},.4,Math.max(a+4.4,a+dur('k6a')-1),'back').fx('ding',Math.max(a+4.4,a+dur('k6a')-1));
 const c=b.say('k6b',Math.max(b.c,a+5));b.fx('door',c+.2).set(J,{f:-1},c+.2).to(J,{o:1},.3,c+.2).set(J,{walk:1},c+.5).to(J,{x:420},2.6,c+.5,'lin').set(J,{walk:0},c+3.1).to(J,{mouth:'grin'},.3,c+3.1).to(R,{hop:1},.2,c+3.2).to(R,{hop:0},.2,c+4.2);
 return t=>{J.draw(t);R.draw(t);ch.forEach(x=>x.draw())}}},

K.recapScene({words:["Don't wait",'Hand up','Ask or show card','Urgent? Say so','Straight back'],ids:['r1','r2','r3','r4','r5'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 2:{q:'q1',opts:[{pic:K.snap(3),label:"Ask to go now",ok:1},{pic:I.clock,label:"Wait until home time"}]},
 4:{q:'q2',opts:[{pic:K.snap(4),label:"Hand up, then ask",ok:1},{pic:I.none,label:"Shout across the room"}]},
 6:{q:'q3',opts:[{pic:K.snap(6),label:"Straight back to class",ok:1},{pic:I.none,label:"Wander around"}]}}}};
