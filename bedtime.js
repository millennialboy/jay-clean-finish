/* Morning and bedtime, Part 2: Bedtime routine */
window.LESSON={id:'bedtime',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,closeBG,lounge,hallBG,bedroomBG,rollieInset,handG,check,STAND,RM,dur,clamp}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0,r:0};return{g,S,draw(){setT(g,`translate(${S.x} ${S.y}) rotate(${S.r}) scale(${S.s})`)}}};
const label=(root,w,x,y,c='#ff7a45')=>{const p=pop(root,`<rect x="${-w.length*12-40}" y="-46" width="${w.length*24+80}" height="92" rx="24" fill="${c}"/>${tx(0,13,38,w,'#fff')}`);p.S.x=x;p.S.y=y;return p};
const pyj=J=>{J.g.style.setProperty('--top','#9ad8c8');J.g.querySelectorAll('[fill="#2f4572"],[fill="#263a61"]').forEach(e=>e.setAttribute('fill','#7cc4b4'));J.g.querySelectorAll('.j-shoe').forEach(e=>e.style.display='none')};
const PAD='<g transform="translate(10 -12) rotate(-6)"><rect x="-56" y="-38" width="112" height="76" rx="10" fill="#2b2f38"/><rect x="-48" y="-30" width="96" height="60" rx="6" fill="#7fd0ff"/></g>';
const BRUSH='<g transform="translate(0 -6) rotate(-70)"><rect x="-6" y="-10" width="12" height="90" rx="6" fill="#3f7cf4"/><rect x="-9" y="-34" width="18" height="28" rx="5" fill="#fff"/><path d="M-9 -34 V-6" stroke="#9fdcf2" stroke-width="6"/></g>';
const dark=root=>{const g=addG(root,`<rect width="1600" height="900" fill="#0d1b3a"/>`);return v=>op(g,v)};

return [
K.introScene({title:'Bedtime',sub:'Morning and bedtime, Part 2',lines:['t1','t2','t3']}),

{key:'Screens off',build(root,b){
 root.innerHTML=lounge();
 const R=rollie(root,{x:990,y:548,s:.55,hold:0,len:20});
 const J=jay(root,{x:560,y:556,pu:1,ua:-52,fa:-78,it:1,item:PAD,look:.6,lookY:1,head:8,mouth:'smile'});
 const pad=addG(root,`<g transform="translate(990 586)">${PAD}</g>`);const PD={o:0};
 const moon=pop(root,`<circle r="80" fill="#fff"/><path d="M20 -50 A56 56 0 1 0 20 50 A44 44 0 1 1 20 -50Z" fill="#ffc928"/>${tx(0,130,32,'30 minutes before bed','#11313a',700)}`);moon.S.x=1300;moon.S.y=220;
 const a=b.say('b1a',.4);b.to(moon.S,{s:1},.4,a+1.2,'back').fx('ding',a+1.2);
 const c=b.say('b1b');b.to(J,{ua:-20,fa:-40,look:0,lookY:0,head:0},.5,c+.8).set(J,{it:0},c+1.3).set(PD,{o:1},c+1.3).fx('click',c+1.3).to(J,{ua:-52,fa:-78,mouth:'grin'},.4,c+1.5).to(R,{hop:1},.2,c+1.6).to(R,{hop:0},.2,c+2.8);
 return t=>{R.draw(t);J.draw(t);op(pad,PD.o);moon.draw()}}},

{key:'Pyjamas on',build(root,b){
 root.innerHTML=bedroomBG();
 const J=jay(root,{x:820,...STAND,mouth:'smile'});
 const basket=addG(root,`<g transform="translate(560 660)"><path d="M-110 -40 H110 L90 60 H-90Z" fill="#c99566"/><rect x="-118" y="-52" width="236" height="22" rx="8" fill="#b5835a"/></g>`);
 const flash=addG(root,`<rect width="1600" height="900" fill="#fff"/>`);const F={o:0};
 const R=rollieInset(root,1470,200);
 const a=b.say('b2a',.4);b.to(F,{o:1},.3,a+1.2).call(()=>pyj(J),a+1.5).fx('sparkle',a+1.5).to(F,{o:0},.4,a+1.5);
 const c=b.say('b2b');b.to(J,{ua:-60,fa:-60},.4,c+.6).fx('plop',c+1.3).to(J,{ua:8,fa:-12,mouth:'grin'},.4,c+1.6);
 return t=>{J.draw(t);op(flash,F.o);R.draw(t)}}},

{key:'Brush your teeth',build(root,b){
 root.innerHTML=closeBG('#e3f2fb','#cde4f2');
 addG(root,`<defs><clipPath id="mclip5"><ellipse cx="460" cy="430" rx="280" ry="380"/></clipPath></defs><ellipse cx="460" cy="430" rx="302" ry="402" fill="#e0b27a"/><ellipse cx="460" cy="430" rx="280" ry="380" fill="#d6f1fb"/>`);
 const mg=addG(root,'');mg.setAttribute('clip-path','url(#mclip5)');
 const F=K.brushFace(mg,{x:460,y:380,s:.9,shirt:'#9ad8c8'});
 const pea=pop(root,`<rect x="-120" y="-26" width="270" height="52" rx="22" fill="#3f7cf4"/><path d="M-120 -16 L-150 -10 V10 L-120 16Z" fill="#fff"/><circle cx="-178" cy="0" r="15" fill="#7fe0c8"/>${tx(0,80,30,'pea size','#11313a',700)}`);pea.S.x=1170;pea.S.y=140;
 const zones=['Top, outside','Top, inside','Bottom, outside','Bottom, inside','Chewing tops'];
 const Z=zones.map((w,k)=>pop(root,`<rect class="zb" x="-200" y="-36" width="400" height="72" rx="20" fill="#fff"/><g transform="translate(-164 0)"><circle r="22" fill="#3fae7c"/>${tx(0,9,24,String(k+1),'#fff')}</g>${tx(-130,11,30,w,'#11313a',700,'start')}`));Z.forEach((z,k)=>{z.S.x=1150;z.S.y=280+k*88});
 const spit=pop(root,`<rect x="-220" y="-46" width="440" height="92" rx="24" fill="#2563eb"/>${tx(0,13,36,'Spit. Rinse the brush.','#fff')}`);spit.S.x=1150;spit.S.y=760;
 const st={on:-1};
 const a=b.say('b3a',.4);b.to(pea.S,{s:1},.35,a+1.2,'back').to(F.S,{paste:1},.4,a+1.8,'back').fx('squirt',a+1.8);
 const c=b.say('b3b');b.set(F.S,{scrub:1},c+.6);const at=[2.2,3.4,5.3,6.5,8.2].map(v=>v*dur('b3b')/9.1);
 Z.forEach((z,k)=>{F.zone(b,k,c+at[k]-.35,.4);b.to(z.S,{s:1},.3,c+at[k],'back').set(st,{on:k},c+at[k]).fx('tick',c+at[k])});
 const d=b.say('b3c');b.set(F.S,{scrub:0,glow:0,row:-1},d).set(F.S,{c:1},d+.5).set(st,{on:-1},d).to(F.S,{by:330,bx:150,o:0},.5,d+.2).to(spit.S,{s:1},.35,d+.6,'back').fx('water',d+1.4).fx('waterOff',d+2.6);
 return t=>{F.draw(t);pea.draw();Z.forEach((z,k)=>{z.draw();z.g.querySelector('.zb').setAttribute('fill',k===st.on?'#dff5ea':'#fff')});spit.draw()}}},

{key:'Last toilet trip',build(root,b){
 root.innerHTML=hallBG();
 const J=jay(root,{x:-100,...STAND,mouth:'smile'});pyj(J);
 const R=rollie(root,{x:1500,y:200,s:.45,hold:1,len:20});const D=dark(root);const st={d:.35};
 const a=b.say('b4a',.4);b.set(J,{walk:1},a+.2).to(J,{x:1080},4,a+.2,'lin').set(J,{walk:0},a+4.2).to(R,{hop:1},.2,a+1).to(R,{hop:0},.2,a+2.4);
 const c=b.say('b4b',Math.max(b.c,a+4.3));b.to(J,{mouth:'grin'},.3,c+.4).to(J,{o:0},.6,c+dur('b4b')-.2);
 return t=>{J.draw(t);R.draw(t);D(st.d)}}},

{key:'Lay out tomorrow',build(root,b){
 root.innerHTML=bedroomBG();
 const J=jay(root,{x:250,...STAND,mouth:'smile'});pyj(J);
 const items=[`<path d="M-100 -60 H100 L92 0 Q50 10 26 64 H-26 Q-50 10 -92 0Z" fill="#fff" stroke="#c9d3da" stroke-width="5"/><rect x="-102" y="-66" width="204" height="24" rx="8" fill="#5b8def"/>`,`<path d="M-90 -120 H90 L108 130 H24 L0 -10 L-24 130 H-108Z" fill="#2f4572"/>`,`<path d="M-30 -110 H30 V30 Q30 60 60 64 L110 70 Q140 76 136 104 Q132 126 100 124 L-10 120 Q-40 116 -40 80 Z" fill="#ff7a45"/>`,`<path d="M-60 -100 L-125 -72 L-160 -8 L-108 14 L-92 -18 V115 H92 V-18 L108 14 L160 -8 L125 -72 L60 -100 Q0 -50 -60 -100Z" fill="#ffc928"/>`];
 const P=items.map(h=>pop(root,`<g transform="scale(.6)">${h}</g>`));P.forEach((p,k)=>{p.S.x=560+k*160;p.S.y=500});
 const L=label(root,'Ready for the morning',1000,200);
 const a=b.say('b5a',.4);P.forEach((p,k)=>{b.to(p.S,{s:1},.35,a+1.2+k*.5,'back').fx('pop',a+1.2+k*.5)});
 const c=b.say('b5b');b.to(L.S,{s:1},.35,c+.3,'back').fx('ding',c+.3).to(J,{mouth:'grin'},.3,c+.5);
 return t=>{J.draw(t);P.forEach(p=>p.draw());L.draw()}}},

{key:'Lights out',build(root,b){
 root.innerHTML=bedroomBG();
 const lay=addG(root,'');setT(lay,'translate(610 490) rotate(-90)');
 const J=jay(lay,{x:0,y:0,th:90,sh:0,pu:1,ua:8,fa:-12,mouth:'smile',breathe:.5});pyj(J);
 J.g.querySelectorAll('[stroke="#2b2b3a"]').forEach(e=>e.style.display='none');addG(root,`<path d="M520 500 Q800 470 1110 540 L1120 650 H520Z" fill="#8fb8f5"/><path d="M520 500 Q800 470 1110 540" stroke="#6f9be0" stroke-width="8" fill="none"/>`);
 const D=dark(root);const st={d:0,z:0};
 const nl=addG(root,`<circle cx="1250" cy="660" r="26" fill="#ffd86b"/><circle cx="1250" cy="660" r="80" fill="#ffd86b" opacity=".25"/>`);
 const zz=addG(root,`${tx(0,0,60,'z','#fff')}${tx(50,-60,80,'z','#fff')}${tx(110,-140,100,'Z','#fff')}`);
 const R=rollieInset(root,1470,200);
 const a=b.say('b6a',.4);b.to(st,{d:.7},1.2,a+1.4).fx('click',a+1.4);
 const c=b.say('b6b');b.to(J,{mouth:'calm'},.3,c+.4).set(st,{z:1},c+1.4);
 return t=>{J.draw(t);if(st.z)J.g.querySelectorAll('.j-eye').forEach(e=>e.setAttribute('transform','scale(1 .08)'));D(st.d);op(nl,st.d>.3?1:0);setT(zz,`translate(330 ${250-(RM?0:(t*20)%20)})`);op(zz,st.z);R.draw(t)}}},

K.recapScene({words:['Screens off','Pyjamas on','Brush teeth','Last toilet','Lay out clothes','Lights out'],ids:['r1','r2','r3','r4','r5','r6'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 1:{q:'q1',opts:[{pic:K.snap(1),label:"Screens off",ok:1},{pic:I.game,label:"One more game"}]},
 3:{q:'q2',opts:[{pic:I.yes,label:"Yes",ok:1},{pic:I.no,label:"No"}]},
 4:{q:'q3',opts:[{pic:I.toilet,label:"A toilet trip",ok:1},{pic:I.cookie,label:"A snack"}]},
 5:{q:'q4',opts:[{pic:I.shirt,label:"My clothes",ok:1},{pic:I.none,label:"Nothing"}]}}}};
