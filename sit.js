/* Part 2: Jay's toilet sit */
window.LESSON={id:'sit',scenes:K=>{
const {tx,addG,setT,op,room,closeBG,chip,check,cross,STAND,SEAT,dur,clamp,RM}=K;
const ringSVG=(r=70,c='#ffc928')=>`<circle r="${r}" fill="none" stroke="${c}" stroke-width="10"/>`;
const SITTING={x:600,y:560,th:0,sh:88,ua:-25,fa:-58,lean:0};
return [
K.introScene({title:"Jay's Toilet Sit",sub:'Part 2: pants down, sit down',lines:['t1','t2','t3']}),

{key:'Turn around',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{x:1150,f:-1,...STAND,mouth:'smile'}});
 const rg=addG(root,ringSVG(64));const RG={o:0};
 const ar=addG(root,`<path d="M0 0 H-120" stroke="#ff7a45" stroke-width="16" stroke-linecap="round"/><path d="M-90 -34 L-128 0 L-90 34" fill="none" stroke="#ff7a45" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>${tx(-60,-40,34,'back up','#ff7a45',800)}`);const AR={o:0};
 const a=b.say('b1a',.4);b.set(J,{walk:1},a+.2).to(J,{x:880},1.6,a+.2,'out').set(J,{walk:0},a+1.8).to(J,{f:1},.5,a+2.8,'io').fx('swish',a+2.9).to(J,{mouth:'grin'},.3,a+3.4);
 const c=b.say('b1b');b.to(AR,{o:1},.3,c).to(J,{x:816},1,c+.6,'io').fx('step',c+.8).fx('step',c+1.3).to(RG,{o:1},.3,c+1.6).fx('ding',c+1.7).to(AR,{o:0},.3,c+1.8).to(J,{mouth:'smile',jump:6},.15,c+1.6).to(J,{jump:0},.2,c+1.75);
 return t=>{drawRoom(t);setT(rg,`translate(790 600) scale(${1+.08*Math.sin(t*8)})`);op(rg,RG.o);setT(ar,`translate(${J.x+180} 380)`);op(ar,AR.o)}}},

{key:'Pants down',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{x:816,...STAND,mouth:'smile'}});
 const rg=addG(root,ringSVG(58));const RG={o:0};
 const lab=addG(root,`<g transform="translate(1100 610)"><rect x="-150" y="-46" width="300" height="92" rx="24" fill="#fff"/>${tx(0,14,40,'To the knees','#2563eb')}</g><path d="M948 610 H890" stroke="#2563eb" stroke-width="10" stroke-linecap="round"/>`);const LB={o:0};
 const cmp=addG(root,`<g transform="translate(1110 150)"><rect x="-210" y="-70" width="420" height="140" rx="30" fill="#fff"/><g transform="translate(-110 0)"><g transform="translate(0 -6)">${cross(28)}</g>${tx(0,52,26,'Floor','#d64045',700)}</g><g transform="translate(110 0)"><g transform="translate(0 -6)">${check(28)}</g>${tx(0,52,26,'Knees','#2563eb',700)}</g></g>`);const CM={s:0};
 const a=b.say('b2a',.4);b.to(J,{ua:-2,fa:-40,look:.4,lookY:1,head:10},.6,a+1).to(J,{fa:-46},.2,a+2.6).to(J,{fa:-40},.2,a+2.8).fx('tick',a+2.7);
 const c=b.say('b2b');b.to(J,{lean:24,ua:12,fa:-14,pu:.42},1.3,c+.2,'io').fx('zip',c+.4).to(J,{lean:0,ua:8,fa:-12,look:0,lookY:0,head:0},.6,c+1.7).to(RG,{o:1},.3,c+1.8).to(LB,{o:1},.3,c+1.9);
 const d=b.say('b2c');b.to(CM,{s:1},.4,d+.2,'back').fx('pop',d+.3).to(J,{mouth:'grin'},.3,d+1.8).fx('sparkle',d+2);
 return t=>{drawRoom(t);setT(rg,`translate(816 604) scale(${1+.06*Math.sin(t*8)})`);op(rg,RG.o);op(lab,LB.o);setT(cmp,`translate(1290 150) scale(${CM.s}) translate(-1110 -150)`)}}},

{key:'Sit back',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{x:816,...STAND,pu:.42,mouth:'smile'}});
 const bad=addG(root,cross(40)),good=addG(root,check(40));const BD={s:0},GD={s:0};
 const hole=addG(root,`<ellipse rx="110" ry="20" fill="none" stroke="#2563eb" stroke-width="8" stroke-dasharray="16 12"/>`);const HO={o:0};
 const a=b.say('b3a',.4);b.to(J,{lean:26,ua:-30,fa:-40},.4,a+.8).to(J,{x:600,y:560,th:0,sh:88},1.1,a+1.1,'io').to(J,{lean:0,ua:-25,fa:-58},.6,a+1.9).fx('swish',a+1.2).fx('boing',a+2.2);
 const c=b.say('b3b');b.to(J,{x:700,lean:6,mouth:'oops'},.6,c+.3,'io').to(BD,{s:1},.3,c+.6,'back').fx('buzz',c+.7).to(BD,{s:0},.3,c+2.2).to(J,{x:600,lean:0,mouth:'grin'},.7,c+2.3,'io').to(HO,{o:1},.3,c+2.6).to(GD,{s:1},.4,c+2.9,'back').fx('ding',c+3);
 return t=>{drawRoom(t);setT(bad,`translate(780 400) scale(${BD.s})`);setT(good,`translate(780 400) scale(${GD.s})`);setT(hole,`translate(630 578)`);op(hole,HO.o*(.6+.4*Math.sin(t*6)))}}},

{key:'Feet on stool',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SITTING,pu:.42}});
 const rg=addG(root,`<ellipse rx="110" ry="44" fill="none" stroke="#ffc928" stroke-width="10"/>`);const RG={o:0};
 const pnl=addG(root,`<rect x="980" y="60" width="520" height="300" rx="30" fill="#fff"/>
  <g transform="translate(1080 140)">${check(26)}</g>${tx(1130,152,36,'Feet flat','#11313a',700,'start')}
  <g transform="translate(1080 250)">${check(26)}</g>${tx(1130,262,36,'Knees up high','#11313a',700,'start')}`);const PN={o:0};
 const ar=addG(root,`<path d="M0 30 V-30" stroke="#ff7a45" stroke-width="12" stroke-linecap="round"/><path d="M-22 -8 L0 -32 L22 -8" fill="none" stroke="#ff7a45" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`);const AR={o:0};
 const a=b.say('b4a',.4);b.to(RG,{o:1},.3,a+1.2).fx('tick',a+1.3).to(J,{th:-10},.8,a+2.8,'io').to(AR,{o:1},.3,a+2.8).to(PN,{o:1},.4,a+1.6);
 const c=b.say('b4b');b.to(J,{mouth:'grin',head:-4},.3,c+.5).to(R,{hop:1},.2,c+.8).to(R,{hop:0},.2,c+2).fx('sparkle',c+.8);
 return t=>{drawRoom(t);setT(rg,`translate(745 726) scale(${1+.05*Math.sin(t*8)})`);op(rg,RG.o);setT(ar,`translate(735 ${470+Math.sin(t*6)*8})`);op(ar,AR.o)}}},

{key:'Point it down',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SITTING,th:-10,pu:.42}});
 const pnl=addG(root,`<rect x="980" y="50" width="580" height="560" rx="34" fill="#fff"/>${tx(1240,118,44,'Point it down','#11313a')}
  <path d="M1050 300 Q1050 470 1240 480 Q1430 470 1430 300Z" fill="#eef3f6" stroke="#8fa6b3" stroke-width="6"/><rect x="1030" y="282" width="420" height="26" rx="13" fill="#fff" stroke="#8fa6b3" stroke-width="5"/>
  <ellipse cx="1240" cy="420" rx="120" ry="34" fill="url(#gWater)"/><path class="arr" d="M1240 160 V250" stroke="#2563eb" stroke-width="18" stroke-linecap="round"/><path d="M1206 226 L1240 262 L1274 226" fill="none" stroke="#2563eb" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`);const PN={o:0};
 const drops=addG(root,[0,1,2,3].map(()=>`<path d="M0 -14 C8 -2 10 6 0 12 C-10 6 -8 -2 0 -14Z" fill="#f2d34f"/>`).join(''));const DR=[...drops.children];
 const rows=addG(root,`<g transform="translate(1030 530)">${cross(22)}</g>${tx(1062,540,24,'Seat','#d64045',700,'start')}<g transform="translate(1170 530)">${cross(22)}</g>${tx(1202,540,24,'Pants','#d64045',700,'start')}<g transform="translate(1320 530)">${check(22)}</g>${tx(1352,540,24,'Bowl','#2563eb',700,'start')}`);const RW={o:0};
 const st={dr:0};
 const a=b.say('b5a',.4);b.to(PN,{o:1},.4,a+.3).to(R,{brow:1},.3,a+.5);
 const c=b.say('b5b');b.to(J,{ua:-14,fa:-74,lean:8,look:.3,lookY:1,head:12},.6,c+.3).fx('tick',c+1.6).set(st,{dr:1},c+1.8);
 const d=b.say('b5c');b.to(RW,{o:1},.4,d+.4);
 const e=b.say('b5d');b.to(J,{mouth:'grin',look:0,lookY:0,head:0},.3,e).fx('ding',e+.3).to(R,{brow:0,sqz:1},.2,e+.3).to(R,{sqz:0},.2,e+1.4);
 return t=>{drawRoom(t);op(pnl,PN.o);DR.forEach((d2,k)=>{const p=((t*1.3)+k/4)%1;setT(d2,`translate(${1240+Math.sin(k*2)*8} ${280+p*130})`);op(d2,st.dr*(p<.85?1:0))});op(rows,RW.o)}}},

{key:'Relax',build(root,b){
 const {J,R,drawRoom}=room(root,{j:{...SITTING,th:-10,pu:.42}});
 const bc=addG(root,`<circle r="190" fill="#fff" opacity=".85"/><circle r="120" fill="#bde3f5" opacity=".6"/><circle r="120" fill="none" stroke="#2563eb" stroke-width="8"/>`);const lb=addG(root,`<g>${`<rect x="-150" y="-36" width="300" height="72" rx="24" fill="#fff"/>`+tx(0,14,40,'Breathe in','#2563eb')}</g><g>${`<rect x="-150" y="-36" width="300" height="72" rx="24" fill="#fff"/>`+tx(0,14,40,'Breathe out','#2563eb')}</g>`);const LB=[...lb.children];
 const st={bs:.5,o:0,w:0};
 const a=b.say('b6a',.4);b.to(J,{lean:16,ua:-44,fa:-38,head:4,mouth:'calm'},.9,a+1.6,'io');
 const c=b.say('b6b',a+dur('b6a')+.4);b.to(st,{o:1},.3,c).set(st,{w:1},c).to(st,{bs:1},1.4,c+.6,'io').fx('inhale',c+.6).set(st,{w:2},c+2.1).to(st,{bs:.5},1.6,c+2.1,'io').fx('exhale',c+2.1).to(J,{breathe:3},.4,c+.6).to(J,{breathe:1},.4,c+3.6).wait(1.2);
 b.to(J,{mouth:'smile'},.3,c+3.8);
 return t=>{drawRoom(t);setT(bc,`translate(1200 330) scale(${st.bs})`);op(bc,st.o);LB.forEach((l,k)=>{setT(l,'translate(1200 600)');op(l,st.w===k+1?1:0)})}}},

K.recapScene({words:['Turn around','Pants to knees','Sit back','Feet on stool','Point down','Relax'],ids:['r1','r2','r3','r4','r5','r6'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 2:{q:'q1',opts:[{pic:K.snap(2),label:"To my knees",ok:1},{pic:I.pants,label:"All the way off"}]},
 4:{q:'q2',opts:[{pic:I.yes,label:"Yes"},{pic:I.no,label:"No",ok:1}]},
 6:{q:'q3',opts:[{pic:K.snap(6),label:"Breathe slowly and relax",ok:1},{pic:I.sad,label:"Rush and push hard"}]}}}};
