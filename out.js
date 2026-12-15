/* Toilets away from home, Part 1: Find the toilet */
window.LESSON={id:'out',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,toiletIcon,manIcon,womanIcon,wheelIcon,arrowIcon,toiletSign,mallBG,corridorBG,restroomBG,rollieInset,bubble,person,check,cross,STAND,RM,dur}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0};return{S,draw(){setT(g,`translate(${S.x} ${S.y}) scale(${S.s})`)}}};
const watchPop=root=>pop(root,`<circle r="120" fill="#fff" stroke="#ff7a45" stroke-width="8"/><rect x="-62" y="-62" width="124" height="124" rx="30" fill="#22252c"/><rect x="-52" y="-52" width="104" height="104" rx="24" fill="#7fd0ff"/><g transform="translate(4 8) scale(.6)">${toiletIcon(1,'#11313a')}</g>
 <g stroke="#ff7a45" stroke-width="8" stroke-linecap="round" fill="none"><path d="M-86 -40 q-14 14 0 28"/><path d="M86 12 q14 -14 0 -28"/></g>${tx(0,-80,30,'Toilet time!','#ff7a45')}`);
const hang=(root,x,y,dir=1,w=420)=>{const g=addG(root,`<g transform="translate(${x} ${y})"><path d="M${-w/2+40} -150 V-70 M${w/2-40} -150 V-70" stroke="#9aa5ad" stroke-width="6"/>${toiletSign(dir,w)}</g>`);return g};
const glow=(root,x,y,w,h)=>{const g=addG(root,`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="30" fill="none" stroke="#ffc928" stroke-width="12"/>`);return v=>op(g,v)};

return [
K.introScene({title:'Find the Toilet',sub:'Toilets away from home, Part 1',lines:['t1','t2','t3']}),

{key:'At the shops',build(root,b){
 root.innerHTML=mallBG();
 const J=jay(root,{x:-150,...STAND,mouth:'smile'});
 const R=rollieInset(root,1470,200,1);
 const W=watchPop(root);W.S.x=1000;W.S.y=330;
 const a=b.say('m1a',.4);b.set(J,{walk:1},a).to(J,{x:640},3.6,a,'lin').set(J,{walk:0},a+3.6).to(J,{head:-6,look:1,mouth:'grin'},.3,a+3.7).to(R,{hop:1},.2,a+.5).to(R,{hop:0},.2,a+2);
 const c=b.say('m1b',Math.max(b.c,a+3.9));b.to(W.S,{s:1},.4,c+.2,'back').fx('buzz',c+.3).fx('buzz',c+.9).to(J,{ua:-60,fa:-90,head:10,lookY:1,mouth:'open',brow:1,shake:.4},.3,c+.4).to(J,{shake:0},.2,c+1.2).to(J,{brow:0,mouth:'calm'},.3,c+2.4);
 return t=>{J.draw(t);R.draw(t);W.draw()}}},

{key:'Look for the sign',build(root,b){
 root.innerHTML=mallBG();
 hang(root,1150,190,1);const G=glow(root,1150,190,460,180);
 const J=jay(root,{x:640,...STAND,mouth:'calm'});
 const R=rollieInset(root,170,200,1);
 const P=pop(root,`<rect x="-560" y="-130" width="1120" height="260" rx="30" fill="#fff" opacity=".96"/>
  <g transform="translate(-370 0)"><rect x="-120" y="-90" width="240" height="180" rx="20" fill="#1f4fbf"/><g transform="translate(10 18) scale(.95)">${toiletIcon(1,'#fff')}</g></g>
  <g transform="translate(0 0)"><rect x="-120" y="-90" width="240" height="180" rx="20" fill="#1f4fbf"/><g transform="translate(-40 10) scale(.85)">${manIcon('#fff')}</g><g transform="translate(40 10) scale(.85)">${womanIcon('#fff')}</g></g>
  <g transform="translate(370 0)"><rect x="-120" y="-90" width="240" height="180" rx="20" fill="#1f4fbf"/>${tx(0,-6,50,'Toilets','#fff')}${tx(0,58,54,'WC','#ffc928')}</g>`);P.S.x=800;P.S.y=560;
 const AR={s:0};const ar=addG(root,`<g>${arrowIcon('#ffc928',1,1.6)}</g>`);
 const a=b.say('m2a',.4);b.to(J,{head:-14,lookY:-1,look:1},.6,a+.5);const gl={v:0};b.to(gl,{v:1},.4,a+1.6).to(gl,{v:.3},.4,a+2.2).to(gl,{v:1},.4,a+2.6).fx('ding',a+1.6).to(J,{mouth:'grin'},.3,a+1.8);
 const c=b.say('m2b');b.to(P.S,{s:1},.4,c,'back').fx('pop',c);b.to(gl,{v:0},.3,c);
 const d=b.say('m2c');b.to(P.S,{s:0},.3,d,'in').to(gl,{v:1},.3,d+.2).to(AR,{s:1},.4,d+.6,'back').fx('tick',d+.6);
 return t=>{G(gl.v);J.draw(t);R.draw(t);P.draw();setT(ar,`translate(${1150+(RM?0:Math.sin(t*6)*14)} 330) scale(${AR.s})`)}}},

{key:'Follow the arrows',build(root,b){
 root.innerHTML=mallBG();
 hang(root,520,190,1,380);hang(root,1100,190,1,380);
 const fl=addG(root,[300,700,1100].map(x=>`<g transform="translate(${x} 820) scale(1 .45)">${arrowIcon('#1f4fbf',1,1.4)}</g>`).join(''));op(fl,0);const F={o:0};
 const J=jay(root,{x:-150,...STAND,mouth:'smile'});
 const R=rollieInset(root,1470,200,1);
 const a=b.say('m3a',.4);b.set(J,{walk:1},a+.3).to(J,{x:1750},6.4,a+.3,'lin').to(F,{o:1},.5,a+.8).to(J,{head:-8,lookY:-1},.3,a+1).to(J,{head:0,lookY:0},.3,a+3.2).to(R,{hop:1},.2,a+1).to(R,{hop:0},.2,a+2.4);
 b.wait(Math.max(0,a+6.8-b.c));
 return t=>{op(fl,F.o);J.draw(t);R.draw(t)}}},

{key:'Ask for help',build(root,b){
 root.innerHTML=mallBG();
 const P=person(root,{x:1200,y:744,s:.85,f:-1});
 const J=jay(root,{x:560,...STAND,mouth:'smile'});
 const R=rollieInset(root,170,200,1);
 const B1=bubble(root,'Excuse me, where is the toilet, please?',-1);B1.S.x=760;B1.S.y=90;
 const B2=bubble(root,'Thank you!',-1);B2.S.x=560;B2.S.y=100;
 const sign=addG(root,`<g transform="translate(1020 520)"><rect x="-60" y="-26" width="120" height="52" rx="10" fill="#fff" stroke="#ffc928" stroke-width="5"/>${tx(0,10,26,'Name badge','#11313a',700)}</g>`);const SG={o:0};
 const a=b.say('m4a',.4);b.to(SG,{o:1},.4,a+2.4).to(P,{look:-1},.3,a+2);
 const c=b.say('m4b');b.to(SG,{o:0},.3,c).to(B1.S,{s:1},.4,c+.6,'back').fx('pop',c+.6).to(J,{ua:-40,fa:-50,mouth:'open'},.4,c+.6).to(J,{ua:8,fa:-12,mouth:'smile'},.4,c+3.6);
 const d=b.say('m4c');b.to(B1.S,{s:0},.3,d,'in').to(P,{pa:1},.5,d+.6,'out').to(J,{head:-4,look:1},.3,d+1);
 const e=b.say('m4d');b.to(P,{pa:0},.5,e).to(B2.S,{s:1},.4,e+.8,'back').fx('pop',e+.8).to(J,{mouth:'grin',ua:-150,fa:-20,wave:1},.4,e+.9).to(J,{ua:8,fa:-12,wave:0},.4,e+2.6).to(B2.S,{s:0},.3,e+2.8);
 return t=>{op(sign,SG.o);P.draw(t);J.draw(t);R.draw(t);B1.draw();B2.draw()}}},

{key:'The right door',build(root,b){
 root.innerHTML=corridorBG();
 const marks=[[300,1],[800,0],[1300,1]].map(([x,ok])=>pop(root,ok?check(54,'#2563eb'):cross(54)));marks.forEach((m,k)=>{m.S.x=[300,800,1300][k]+110;m.S.y=290});
 const J=jay(root,{x:1750,f:-1,...STAND,mouth:'smile'});
 const R=rollieInset(root,170,200,1);
 const a=b.say('m5a',.4);b.set(J,{walk:1},a).to(J,{x:1050},3,a,'lin').set(J,{walk:0},a+3);
 const c=b.say('m5b',Math.max(b.c,a+3.1));b.to(marks[0].S,{s:1},.4,c+.6,'back').fx('ding',c+.6).to(marks[1].S,{s:1},.4,c+1.6,'back').fx('boing',c+1.6).set(J,{walk:1},c+1.8).to(J,{x:330},2.8,c+1.8,'lin').set(J,{walk:0},c+4.6).to(J,{mouth:'grin'},.3,c+4.6);
 const d=b.say('m5c',Math.max(b.c,c+4.8));b.to(marks[2].S,{s:1},.4,d+.8,'back').fx('ding',d+.8).to(J,{o:0},.6,d+dur('m5c')+.2);
 return t=>{marks.forEach(m=>m.draw());J.draw(t);R.draw(t)}}},

{key:'Pick a free stall',build(root,b){
 root.innerHTML=restroomBG();
 const inds=[0,1,2].map(k=>root.querySelector('.ind'+k));const st={a:0,b:0,c:0};
 const marks=[0,1,2].map(k=>pop(root,k===1?check(46,'#2563eb'):cross(46)));marks.forEach((m,k)=>{m.S.x=210+k*260;m.S.y=250});
 const ex=addG(root,`<g><rect x="-300" y="-46" width="600" height="92" rx="24" fill="#fff"/><circle cx="-230" cy="0" r="24" fill="#3fbf6a"/>${tx(-120,13,34,'free','#11313a',700)}<circle cx="40" cy="0" r="24" fill="#e5484d"/>${tx(170,13,34,'someone inside','#11313a',700)}</g>`);const EX={s:0};
 const J=jay(root,{x:1750,f:-1,...STAND,mouth:'smile'});
 const R=rollieInset(root,1470,200,1);
 const a=b.say('m6a',.4);b.set(J,{walk:1},a).to(J,{x:1000},3.4,a,'lin').set(J,{walk:0},a+3.4).set(st,{a:1,c:1},a+.1);
 const c=b.say('m6b',Math.max(b.c,a+3.5));b.to(EX,{s:1},.4,c+.3,'back').to(marks[0].S,{s:1},.4,c+2.6,'back').to(marks[2].S,{s:1},.4,c+2.9,'back').fx('boing',c+2.6).to(marks[1].S,{s:1},.4,c+3.6,'back').fx('ding',c+3.6)
  .set(J,{walk:1},c+4).to(J,{x:560},2.2,c+4,'lin').set(J,{walk:0},c+6.2).to(J,{mouth:'grin',head:-4},.3,c+6.2);
 return t=>{inds.forEach((el,k)=>el.setAttribute('fill',[st.a,st.b,st.c][k]?'#e5484d':'#3fbf6a'));setT(ex,`translate(560 100) scale(${EX.s})`);marks.forEach(m=>m.draw());J.draw(t);R.draw(t)}}},

K.recapScene({words:['Look for the sign','Follow the arrows','Ask for help','The right door','Green stall'],ids:['r1','r2','r3','r4','r5'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 2:{q:'q1',opts:[{pic:I.sign,label:"This one",ok:1},{pic:I.exit,label:"This one"}]},
 4:{q:'q2',opts:[{pic:I.ask,label:"Ask: where is the toilet?",ok:1},{pic:I.sad,label:"Just wait"}]},
 5:{q:'q3',opts:[{pic:I.man,label:"Men",ok:1},{pic:I.woman,label:"Women"}]},
 6:{q:'q4',opts:[{pic:I.green,label:"Green: free",ok:1},{pic:I.red,label:"Red: busy"}]}}}};
