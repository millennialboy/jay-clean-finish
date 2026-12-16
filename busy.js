/* Tricky moments, Part 3: Busy toilets (a social story) */
window.LESSON={id:'busy',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,toiletSVG,lidSVG,closeBG,mallBG,corridorBG,restroomBG,stallBG,rollieInset,person,bubble,earDefenders,check,cross,STAND,dur,NS,RM}=K;
const pop=(root,html,x=0,y=0)=>{const g=addG(root,html);const S={s:0,x,y};return{S,draw(){setT(g,`translate(${S.x} ${S.y}) scale(${S.s})`)}}};
const card=(w,ic,fs=32,W=440)=>`<rect x="${-W/2}" y="-56" width="${W}" height="112" rx="30" fill="#fff"/><g transform="translate(${-W/2+62} 0)">${ic}</g>${tx(-W/2+112,12,fs,w,'#11313a',700,'start')}`;
const SEATED={x:600,y:560,th:0,sh:88,pu:.42,lean:12,ua:-44,fa:-38};
const PEOPLE=[{shirt:'#d64045',hair:'#2a1a10',skin:'#d9a37a'},{shirt:'#ffc928',hair:'#8a5a33',skin:'#f0c8a0',pants:'#2b2f38'},{shirt:'#2f9e6e',hair:'#1b1410',skin:'#a86b45'}];
/* the restroom with a queue of grown-ups; inds = lock colours (1 red) */
function restroom(root,inds,n=3){
 root.innerHTML=restroomBG();
 const I=[0,1,2].map(k=>root.querySelector('.ind'+k));const L={i:inds.slice()};
 const P=PEOPLE.slice(0,n).map((c,k)=>person(root,{x:980+k*170,y:744,s:.78,f:-1,badge:0,talk:0,...c}));
 return{I,L,P,draw:t=>{I.forEach((e,k)=>e.setAttribute('fill',L.i[k]>.5?'#e5484d':'#3fbf6a'));P.forEach(p=>p.draw(t))}};
}
return [
K.introScene({title:'Busy Toilets',sub:'Tricky moments, Part 3',lines:['t1','t2','t3']}),

{key:'Join the end of the line',build(root,b){
 const {L,P,draw}=restroom(root,[1,1,0]);
 const J=jay(root,{...STAND,x:1750,f:-1,mouth:'smile'});
 const R=rollieInset(root,170,140,1);
 const ok=pop(root,card('End of the line',check(28),30,420),1160,120);
 const a=b.say('u1a',.4);b.set(J,{walk:1},a).to(J,{x:1500},1.8,a,'lin').set(J,{walk:0},a+1.8).to(J,{mouth:'open',brow:1},.3,a+2.2).to(J,{mouth:'smile',brow:0},.3,a+4);
 const c=b.say('u1b');b.to(ok.S,{s:1},.4,c+1.4,'back').fx('ding',c+1.4).to(J,{mouth:'grin'},.3,c+1.6);
 const d=b.say('u1c');b.to(ok.S,{s:0},.3,d).set(P[0],{f:-1},d+.3).to(P[0],{x:690},1.4,d+.4,'io').to(P[0],{o:0},.3,d+1.8).fx('door',d+1.8).set(L.i,{2:1},d+2.1).fx('click',d+2.1);
 [1,2].forEach(k=>b.to(P[k],{x:980+(k-1)*170},.8,d+2.4,'io'));b.set(J,{walk:1},d+2.5).to(J,{x:1330},.8,d+2.5,'lin').set(J,{walk:0},d+3.3).fx('step',d+2.6).fx('step',d+3);
 return t=>{draw(t);J.draw(t);R.draw(t);ok.draw()}}},

{key:'Wait for green',build(root,b){
 const {L,draw}=restroom(root,[1,1,1],0);
 const J=jay(root,{...STAND,x:1060,f:-1,mouth:'calm'});
 const no=pop(root,card("Don't knock. Don't peek.",cross(28),28,460),1240,140);
 const a=b.say('u2a',.4);b.to(J,{look:1,head:-4},.4,a+1.4).to(J,{mouth:'smile'},.3,a+3);
 const c=b.say('u2b');b.to(no.S,{s:1},.4,c+.2,'back').fx('boing',c+.2).set(L.i,{1:0},c+dur('u2b')-2.2).fx('click',c+dur('u2b')-2.2).fx('ding',c+dur('u2b')-2).to(J,{mouth:'grin',look:0,head:0},.3,c+dur('u2b')-2).to(no.S,{s:0},.3,c+dur('u2b')-1)
  .set(J,{walk:1},c+dur('u2b')-1).to(J,{x:470},1.6,c+dur('u2b')-1,'lin').set(J,{walk:0},c+dur('u2b')+.6);
 return t=>{draw(t);J.draw(t);no.draw()}}},

{key:'Noisy? Ear defenders',build(root,b){
 root.innerHTML=closeBG('#f1ecfa','#e2d9f4');
 const J=jay(root,{...STAND,x:760,y:470,s:.95,mouth:'calm'});const ED=earDefenders(J);const E={o:0};
 const words=[['FLUSH!',300,220,'#2a8fbf',-8],['ROAR!',1250,260,'#d64045',6],['blah blah',300,600,'#8a5cf6',4],['WHOOSH!',1240,620,'#2a8fbf',-6]];
 const W=words.map(([w,x,y,c,r])=>addG(root,`<g transform="rotate(${r})">${tx(0,0,72,w,c,800)}</g>`));const N={o:0,s:1};
 const ring=addG(root,`<circle r="90" fill="none" stroke="#7fc8ea" stroke-width="14"/>`);const RG={s:0,o:0};
 const a=b.say('u3a',.4);b.to(N,{o:1},.4,a+1.2).fx('bigflush',a+1.4).fx('dryer',a+2.6).to(J,{mouth:'oops',brow:1,shake:.5},.3,a+1.5).to(J,{shake:0},.3,a+3);
 const c=b.say('u3b');b.to(E,{o:1},.4,c+1.4,'back').fx('pop',c+1.4).to(N,{s:.5,o:.25},.8,c+1.6).to(J,{brow:0,mouth:'calm'},.4,c+2)
  .to(RG,{o:1,s:1.3},1.4,c+dur('u3b')-2.4,'io').fx('inhale',c+dur('u3b')-2.4).to(RG,{s:.8},1.4,c+dur('u3b')-1,'io').fx('exhale',c+dur('u3b')-1).to(J,{mouth:'smile'},.3,c+dur('u3b'));
 return t=>{J.draw(t);op(ED,E.o);W.forEach((g,k)=>{const [w,x,y]=words[k];const j=RM?0:Math.sin(t*14+k)*6*N.s;setT(g,`translate(${x+j} ${y}) scale(${N.s})`);op(g,N.o)});setT(ring,`translate(1250 420) scale(${RG.s})`);op(ring,RG.o)}}},

{key:"Knock? Someone's in here",build(root,b){
 root.innerHTML=stallBG()+toiletSVG();
 const lidG=document.createElementNS(NS,'g');root.appendChild(lidG);lidG.innerHTML=lidSVG();setT(lidG.firstChild,'translate(494 570) rotate(-7)');
 root.querySelector('.lockInd').setAttribute('fill','#e5484d');root.querySelector('.lockBolt').setAttribute('x',1272);
 const door=root.lastChild.previousSibling;
 const R=rollie(root,{x:980,y:470,s:.55});const J=jay(root,{...SEATED,mouth:'calm'});
 const kn=addG(root,`${tx(1330,560,64,'Knock','#11313a',800)}${tx(1330,640,64,'knock!','#11313a',800)}`);const KN={o:0,sh:0};
 const BB=bubble(root,"Someone's in here!",1);BB.S.x=760;BB.S.y=170;
 const a=b.say('u4a',.4);b.to(KN,{o:1,sh:1},.1,a+dur('u4a')-1.4).fx('knock',a+dur('u4a')-1.4).to(KN,{sh:0},.1,a+dur('u4a')-.6).to(J,{mouth:'open',brow:1,look:1},.2,a+dur('u4a')-1.2).to(R,{hop:1},.2,a+dur('u4a')-1.2).to(R,{hop:0},.2,a+dur('u4a'));
 const c=b.say('u4b');b.to(KN,{o:0},.3,c).to(BB.S,{s:1},.4,c+.8,'back').fx('pop',c+.8).to(J,{mouth:'open',brow:0},.2,c+.9).to(J,{mouth:'smile',look:0},.3,c+2.4).to(BB.S,{s:0},.3,c+dur('u4b')-.4);
 return t=>{R.draw(t);J.draw(t);op(kn,KN.o);setT(kn,`translate(${KN.sh&&!RM?Math.sin(t*60)*6:0} 0)`);BB.draw()}}},

{key:'Too much? Ask for a quiet one',build(root,b){
 root.innerHTML=corridorBG();
 const P=person(root,{x:600,y:744,s:.82,f:-1,badge:0,shirt:'#8a5cf6',pants:'#2b2f38',hair:'#1b1410',talk:0,look:-1});
 const J=jay(root,{...STAND,x:330,f:1,mouth:'calm'});
 const BB=bubble(root,'Can we find a quiet toilet?',-1);BB.S.x=560;BB.S.y=76;
 const ok=pop(root,card("Don't hold it in for long",`<circle r="30" fill="#ff7a45"/>${tx(0,11,32,'!','#fff')}`,28,500),800,820);
 const a=b.say('u5a',.4);b.to(BB.S,{s:1},.4,a+1.4,'back').fx('pop',a+1.4).to(J,{mouth:'open'},.2,a+1.5).to(J,{mouth:'smile'},.2,a+3).to(BB.S,{s:0},.3,a+dur('u5a')-2.4).to(P,{pa:.9},.5,a+dur('u5a')-2.2,'out').to(J,{look:1},.3,a+dur('u5a')-2);
 const c=b.say('u5b');b.to(P,{pa:0},.5,c+.4).to(ok.S,{s:1},.4,c+.6,'back').fx('ding',c+.6).set(J,{walk:1},c+1.6).to(J,{x:1160},2,c+1.6,'lin').set(J,{walk:0},c+3.6);
 return t=>{P.draw(t);J.draw(t);BB.draw();ok.draw()}}},

{key:'Back to your grown-up',build(root,b){
 root.innerHTML=mallBG();
 const P=person(root,{x:1250,y:744,s:.95,f:-1,badge:0,shirt:'#8a5cf6',pants:'#2b2f38',hair:'#1b1410',talk:0});
 const J=jay(root,{...STAND,x:-150,mouth:'smile'});
 const R=rollieInset(root,170,170,1);const BB=bubble(root,'All done!',1);BB.S.x=760;BB.S.y=110;
 const ch=['Pants up','Flush','Wash hands'].map((w,k)=>pop(root,card(w,check(26),30,330),[420,800,1180][k],290));
 const a=b.say('u6a',.4);[0,1,2].forEach(k=>b.to(ch[k].S,{s:1},.35,a+1.4+k*.9,'back').fx('tick',a+1.4+k*.9));
 b.to(ch[0].S,{s:0},.2,a+dur('u6a')-.6).to(ch[1].S,{s:0},.2,a+dur('u6a')-.6).to(ch[2].S,{s:0},.2,a+dur('u6a')-.6)
  .set(J,{walk:1},a+dur('u6a')-.6).to(J,{x:860},3.2,a+dur('u6a')-.6,'lin').set(J,{walk:0},a+dur('u6a')+2.6).to(BB.S,{s:1},.4,a+dur('u6a')+2.8,'back').fx('pop',a+dur('u6a')+2.8).to(J,{ua:-150,fa:-20,mouth:'grin',wave:1},.4,a+dur('u6a')+2.8).to(P,{pa:.9},.5,a+dur('u6a')+3,'out').fx('sparkle',a+dur('u6a')+3.2).wait(4);
 return t=>{P.draw(t);J.draw(t);R.draw(t);BB.draw();ch.forEach(x=>x.draw())}}},

K.recapScene({words:['End of the line','Wait for green','Ear defenders','Someone\'s in here','Ask for a quiet one','Back to grown-up'],ids:['r1','r2','r3','r4','r5','r6'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:K.snap(1),label:"Join the end of the line",ok:1},{pic:I.none,label:"Push to the front"}]},
 2:{q:'q2',opts:[{pic:I.green,label:"Wait for a green one",ok:1},{pic:I.none,label:"Knock on the doors"}]},
 3:{q:'q4',opts:[{pic:K.snap(3),label:"Ear defenders on",ok:1},{pic:I.none,label:"Run out without going"}]},
 4:{q:'q3',opts:[{pic:K.snap(4),label:"Someone's in here!",ok:1},{pic:I.open,label:"Open the door"}]}}}};
