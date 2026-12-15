/* Dressing myself, Part 1: Get dressed */
window.LESSON={id:'dress',scenes:K=>{
const {tx,addG,setT,op,jay,rollie,closeBG,rollieInset,handG,chip,check,cross,STAND,RM,dur,clamp}=K;
const pop=(root,html)=>{const g=addG(root,html);const S={s:0,x:0,y:0,r:0};return{g,S,draw(){setT(g,`translate(${S.x} ${S.y}) rotate(${S.r}) scale(${S.s})`)}}};
const mix=(a,b,p)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16));const A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*clamp(p)).toString(16).padStart(2,'0')).join('')};
const PJ='#9ad8c8',TEE='#ffc928',HOOD='#3f7cf4';
/* clothes, drawn flat, centred on 0,0 */
const TAG='<rect x="-14" y="-96" width="28" height="22" rx="4" fill="#fff" stroke="#c9d3da" stroke-width="3"/>';
const tee=(c,o={})=>`<path d="M-60 -100 L-125 -72 L-160 -8 L-108 14 L-92 -18 V115 H92 V-18 L108 14 L160 -8 L125 -72 L60 -100 Q0 -50 -60 -100Z" fill="${c}" stroke="rgba(0,0,0,.12)" stroke-width="4"/>${o.inside?`<g stroke="rgba(0,0,0,.35)" stroke-width="4" stroke-dasharray="10 8" fill="none"><path d="M-80 -14 V108 M80 -14 V108 M-60 -96 L-120 -68 M60 -96 L120 -68 M-140 -14 L-104 8 M140 -14 L104 8"/></g>${TAG}`:`<path d="M-40 -96 Q0 -62 40 -96" stroke="rgba(0,0,0,.15)" stroke-width="8" fill="none"/>${o.tag?TAG:''}${o.star?`<path d="M0 0 l12 24 l26 4 l-19 18 l5 26 l-24 -13 l-24 13 l5 -26 l-19 -18 l26 -4z" fill="#fff" opacity=".8"/>`:''}`}`;
const pants=(c='#2f4572')=>`<path d="M-90 -120 H90 L108 130 H24 L0 -10 L-24 130 H-108Z" fill="${c}"/><rect x="-92" y="-128" width="184" height="26" rx="8" fill="${c}" stroke="rgba(0,0,0,.2)" stroke-width="4"/><path d="M0 -102 V-40" stroke="rgba(0,0,0,.25)" stroke-width="4"/>`;
const under=(c='#fff',tag=1)=>`<path d="M-100 -60 H100 L92 0 Q50 10 26 64 H-26 Q-50 10 -92 0Z" fill="${c}" stroke="#c9d3da" stroke-width="5"/><rect x="-102" y="-66" width="204" height="24" rx="8" fill="#5b8def"/>${tag?'<rect x="-14" y="-44" width="28" height="22" rx="4" fill="#fff" stroke="#c9d3da" stroke-width="3"/>':''}`;
const sock=(c='#ff7a45')=>`<path d="M-30 -110 H30 V30 Q30 60 60 64 L110 70 Q140 76 136 104 Q132 126 100 124 L-10 120 Q-40 116 -40 80 Z" fill="${c}"/><rect x="-32" y="-116" width="64" height="24" rx="8" fill="#fff" opacity=".6"/><path d="M-40 70 Q-40 118 0 120 L10 120 Q-20 100 -20 66Z" fill="rgba(0,0,0,.18)"/>`;
const hoodie=c=>`<path d="M-62 -100 L-130 -70 L-175 120 L-128 128 L-96 -10 V120 H96 V-10 L128 128 L175 120 L130 -70 L62 -100Z" fill="${c}"/><path d="M-62 -100 Q-70 -150 0 -158 Q70 -150 62 -100 Q0 -70 -62 -100Z" fill="${c}" stroke="rgba(0,0,0,.15)" stroke-width="4"/><path d="M0 -90 V120" stroke="#dfe6ea" stroke-width="6"/><rect x="-70" y="40" width="140" height="50" rx="16" fill="rgba(0,0,0,.1)"/>`;
const shoe=(c='#e5484d',half=0)=>`<path d="M-70 -20 C-70 -46 -30 -52 -6 -40 L56 -16 C82 -8 84 20 62 26 L-70 26Z" fill="${c}"/><rect x="-74" y="20" width="150" height="14" rx="7" fill="#fff"/>`;
function bedroomBG(){
 let boards='';for(let y=740;y<900;y+=40)boards+=`<line x1="0" y1="${y}" x2="1600" y2="${y}"/>`;
 return `<rect width="1600" height="900" fill="#efe9fb"/><rect y="720" width="1600" height="180" fill="#d7ae84"/><g stroke="rgba(110,60,20,.14)" stroke-width="3">${boards}</g><rect y="712" width="1600" height="14" fill="#fff"/>
 <g transform="translate(1180 110)"><rect width="260" height="250" rx="12" fill="#fff"/><rect x="14" y="14" width="232" height="222" rx="6" fill="#ffe9b8"/><circle cx="180" cy="80" r="34" fill="#ffc928"/><path d="M14 190 Q80 150 140 186 T246 176 V236 H14Z" fill="#9ad8a0"/><path d="M130 14V236M14 120H246" stroke="#fff" stroke-width="9"/></g>
 <rect x="1340" y="380" width="200" height="340" rx="14" fill="#b5835a"/><rect x="1356" y="396" width="80" height="300" rx="8" fill="#c99566"/><rect x="1444" y="396" width="80" height="300" rx="8" fill="#c99566"/><circle cx="1428" cy="550" r="8" fill="#e8d26a"/><circle cx="1452" cy="550" r="8" fill="#e8d26a"/>
 <rect x="240" y="300" width="50" height="420" rx="14" fill="#8a5cf6"/><rect x="240" y="580" width="880" height="80" rx="20" fill="#fff"/><rect x="260" y="560" width="860" height="40" rx="18" fill="#cfe3ff"/><path d="M640 560 H1120 V620 Q880 640 640 620Z" fill="#8fb8f5"/><rect x="280" y="530" width="180" height="50" rx="24" fill="#fff"/>
 <rect x="270" y="650" width="26" height="70" rx="8" fill="#7a5233"/><rect x="1080" y="650" width="26" height="70" rx="8" fill="#7a5233"/>`;
}
const tint=(J,c)=>J.g.style.setProperty('--top',c);
const pyjamas=J=>J.g.querySelectorAll('[fill="#2f4572"],[fill="#263a61"]').forEach(e=>e.setAttribute('fill','#7cc4b4'));
const noShoes=J=>J.g.querySelectorAll('.j-shoe').forEach(e=>e.style.display='none');

return [
K.introScene({title:'Get Dressed',sub:'Dressing myself, Part 1',lines:['t1','t2','t3']}),

{key:'Lay it out',build(root,b){
 root.innerHTML=bedroomBG();
 const J=jay(root,{x:300,...STAND,mouth:'smile',f:1});tint(J,PJ);pyjamas(J);noShoes(J);
 const items=[under('#fff',0),pants(),`<g transform="scale(.9)">${sock()}</g>`,tee(TEE),hoodie(HOOD),`<g transform="translate(0 -10)">${shoe()}</g><g transform="translate(20 50)">${shoe()}</g>`];
 const panel=addG(root,`<rect x="520" y="60" width="1040" height="560" rx="36" fill="#fff" opacity=".95"/>`);const PP={o:0};
 const P=items.map((h,k)=>pop(root,`<g transform="scale(.62)">${h}</g><g transform="translate(-70 -110)"><circle r="28" fill="#ff7a45"/>${tx(0,11,32,String(k+1),'#fff')}</g>`));
 P.forEach((p,k)=>{p.S.x=680+(k%3)*330;p.S.y=k<3?220:470});
 const a=b.say('d1a',.4);b.to(J,{ua:-150,fa:-20,wave:1,mouth:'grin'},.4,a+.6).to(J,{ua:8,fa:-12,wave:0},.5,a+2.2);
 const c=b.say('d1b');b.to(PP,{o:1},.4,c);const at=[1.8,2.6,3.6,4.3,5.1,5.9];P.forEach((p,k)=>{b.to(p.S,{s:1},.35,c+at[k],'back').fx('pop',c+at[k])});
 return t=>{J.draw(t);op(panel,PP.o);P.forEach(p=>p.draw())}}},

{key:'Tag at the back',build(root,b){
 root.innerHTML=closeBG('#f3ecff','#e4d9fb');
 const U=pop(root,`<g transform="scale(2.4)">${under('#fff',1)}</g>`);U.S.x=620;U.S.y=420;U.S.s=1;
 const ring=addG(root,`<circle r="70" fill="none" stroke="#ffc928" stroke-width="12"/>`);const RG={o:0};
 const lab=pop(root,`<rect x="-200" y="-50" width="400" height="100" rx="26" fill="#ff7a45"/>${tx(0,14,40,'Tag = back','#fff')}`);lab.S.x=1180;lab.S.y=260;
 const feet=pop(root,`<rect x="-200" y="-50" width="400" height="100" rx="26" fill="#2563eb"/>${tx(0,14,40,'Foot in, foot in','#fff')}`);feet.S.x=1180;feet.S.y=520;
 const up=addG(root,`<path d="M0 60 V-60 M-40 -20 L0 -60 L40 -20" stroke="#2563eb" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);const UP={o:0};
 const R=rollieInset(root,170,200);
 const a=b.say('d2a',.4);b.to(RG,{o:1},.3,a+2.4).fx('ding',a+2.4).to(lab.S,{s:1},.4,a+3,'back');
 const c=b.say('d2b');b.to(RG,{o:0},.3,c).to(feet.S,{s:1},.4,c+.6,'back').fx('step',c+1.2).fx('step',c+1.8).to(UP,{o:1},.3,c+2.4).to(U.S,{y:330},.8,c+2.6,'io');
 return t=>{U.draw();setT(ring,`translate(${U.S.x} ${U.S.y-120}) scale(${1+.06*Math.sin(t*8)})`);op(ring,RG.o);lab.draw();feet.draw();setT(up,`translate(1180 ${720-(RM?0:(t*60)%30)})`);op(up,UP.o);R.draw(t)}}},

{key:'Sit for trousers',build(root,b){
 root.innerHTML=bedroomBG();
 const J=jay(root,{x:600,y:560,th:0,sh:88,pu:0,lean:16,ua:20,fa:-30,mouth:'calm'});tint(J,PJ);noShoes(J);
 const R=rollieInset(root,1470,200);
 const a=b.say('d3a',.4);b.to(J,{mouth:'smile'},.3,a+1).to(R,{hop:1},.2,a+1.6).to(R,{hop:0},.2,a+2.6);
 const c=b.say('d3b');b.to(J,{lean:30,ua:30,fa:-10},.6,c+.2).to(J,{pu:.2},.7,c+.9).fx('swish',c+.9).to(J,{pu:.42,lean:20},.8,c+1.8).to(J,{x:816,y:STAND.y,th:90,sh:0,lean:16,ua:12,fa:-14},1,c+2.8,'io').to(J,{pu:1,lean:0,ua:8,fa:-12,mouth:'grin'},.9,c+3.9,'io').fx('zip',c+4.2);
 return t=>{J.draw(t);R.draw(t)}}},

{key:'Heel on heel',build(root,b){
 root.innerHTML=closeBG('#fff3e6','#f6e1c7');
 addG(root,`<defs><clipPath id="sockclip"><rect class="sc" x="0" y="0" width="1600" height="900"/></clipPath></defs>`);
 const foot=`<path d="M-30 -110 H30 V30 Q30 60 60 64 L110 70 Q140 76 136 104 Q132 126 100 124 L-10 120 Q-40 116 -40 80 Z" fill="var(--skin)"/>`;
 const F=addG(root,`<g transform="translate(760 420) scale(2.2)">${foot}</g>`);
 const sk=addG(root,sock());const SK={p:0};
 const heel=addG(root,`<circle r="78" fill="none" stroke="#2563eb" stroke-width="12" stroke-dasharray="20 14"/>`);const HL={o:0};
 const lab=pop(root,`<rect x="-230" y="-50" width="460" height="100" rx="26" fill="#2563eb"/>${tx(0,14,40,'Heel on heel','#fff')}`);lab.S.x=1250;lab.S.y=300;
 const R=rollieInset(root,170,200);
 const a=b.say('d4a',.4);b.to(HL,{o:1},.3,a+1.4).fx('ding',a+1.4).to(lab.S,{s:1},.4,a+1.8,'back');
 const c=b.say('d4b');b.to(HL,{o:0},.3,c).to(SK,{p:.45},.8,c+1.2,'out').to(SK,{p:1},.9,c+2.4,'io').fx('swish',c+2.4).to(HL,{o:1},.3,c+3.4);
 return t=>{const sx=(1-SK.p)*520;setT(sk,`translate(${760+sx} ${420-(1-SK.p)*40}) scale(2.2)`);op(sk,SK.p>0?1:0);setT(heel,`translate(700 ${420+250})`);op(heel,HL.o);lab.draw();R.draw(t)}}},

{key:'Head, arm, arm',build(root,b){
 root.innerHTML=closeBG('#fff8e1','#fbecc0');
 const head=addG(root,`<circle r="78" fill="var(--skin)"/><path d="M-78 -6 Q-80 -86 0 -90 Q78 -86 78 -10 Q50 -50 0 -50 Q-50 -50 -78 -6Z" fill="#4a2f1d"/><circle cx="-26" cy="10" r="9" fill="#24313b"/><circle cx="26" cy="10" r="9" fill="#24313b"/><path d="M-20 40 Q0 54 20 40" stroke="#7a2e2a" stroke-width="6" fill="none" stroke-linecap="round"/>`);
 const arms=[addG(root,`<rect x="-34" y="-20" width="130" height="40" rx="20" fill="var(--skin)"/>`),addG(root,`<rect x="-96" y="-20" width="130" height="40" rx="20" fill="var(--skin)"/>`)];
 const T=addG(root,`<g transform="scale(1.7)">${tee(TEE,{tag:0})}</g>`);
 const st={hy:0,a1:0,a2:0,dn:0};
 const steps=['Tag at the back','Head through','Arm, arm','Pull it down'].map((w,k)=>pop(root,`<rect x="-200" y="-44" width="400" height="88" rx="24" fill="#fff"/><g transform="translate(-160 0)"><circle r="26" fill="#ff7a45"/>${tx(0,11,30,String(k+1),'#fff')}</g>${tx(-118,12,32,w,'#11313a',700,'start')}`));
 steps.forEach((s,k)=>{s.S.x=1260;s.S.y=200+k*130});
 const R=rollieInset(root,170,200);
 const a=b.say('d5a',.4);b.to(steps[0].S,{s:1},.35,a+1,'back').fx('tick',a+1);
 const c=b.say('d5b');b.to(steps[1].S,{s:1},.35,c,'back').fx('tick',c).to(st,{hy:1},.9,c+.3,'out').to(steps[2].S,{s:1},.35,c+2,'back').fx('tick',c+2).to(st,{a1:1},.5,c+2.3,'out').to(st,{a2:1},.5,c+3,'out').to(steps[3].S,{s:1},.35,c+3.8,'back').fx('tick',c+3.8).to(st,{dn:1},.6,c+4,'io').fx('swish',c+4.1);
 return t=>{const X=620,Y=460+st.dn*60;setT(T,`translate(${X} ${Y})`);setT(head,`translate(${X} ${Y-60-st.hy*170})`);
  setT(arms[0],`translate(${X+215} ${Y-70}) scale(${st.a1} 1)`);setT(arms[1],`translate(${X-215} ${Y-70}) scale(${st.a2} 1)`);steps.forEach(s=>s.draw());R.draw(t)}}},

{key:'Inside out? Flip it',build(root,b){
 root.innerHTML=closeBG('#fff8e1','#fbecc0');
 const out=addG(root,`<g transform="scale(1.8)">${tee('#d9b23a',{inside:1})}</g>`),good=addG(root,`<g transform="scale(1.8)">${tee(TEE,{tag:0,star:1})}</g>`);
 const st={f:0};
 const q=pop(root,`<rect x="-300" y="-50" width="600" height="100" rx="26" fill="#d64045"/>${tx(0,14,36,'Seams outside = inside out','#fff')}`);q.S.x=1200;q.S.y=240;
 const ok=pop(root,`<rect x="-200" y="-50" width="400" height="100" rx="26" fill="#2563eb"/>${tx(0,14,38,'Right way out!','#fff')}`);ok.S.x=1200;ok.S.y=420;
 const R=rollieInset(root,170,200);
 const a=b.say('d6a',.4);b.to(q.S,{s:1},.4,a+1.2,'back').fx('boing',a+1.2).to(R,{brow:1},.2,a+.6).to(R,{brow:0},.3,a+2);
 const c=b.say('d6b');b.to(st,{f:1},1,c+2.2,'io').fx('swish',c+2.6).to(ok.S,{s:1},.4,c+3.4,'back').fx('ding',c+3.4).to(R,{hop:1},.2,c+3.4).to(R,{hop:0},.2,c+4.6);
 return t=>{const sx=Math.cos(st.f*Math.PI);setT(out,`translate(620 470) scale(${Math.max(.02,Math.abs(sx))} 1)`);op(out,sx>0?1:0);setT(good,`translate(620 470) scale(${Math.max(.02,Math.abs(sx))} 1)`);op(good,sx<=0?1:0);q.draw();ok.draw();R.draw(t)}}},

{key:'Smiley shoes',build(root,b){
 root.innerHTML=closeBG('#e8f4ff','#d3e7fb');
 /* shoes seen from above (right shoe; the left shoe is its mirror). Half a smiley sticker sits on the inner edge. */
 const shoeTop=`<path d="M0 -170 C70 -170 90 -90 84 -10 C78 60 70 120 40 160 C20 186 -30 186 -50 160 C-80 120 -86 60 -82 0 C-80 -90 -70 -170 0 -170Z" fill="#e5484d" stroke="#b8323a" stroke-width="5"/><ellipse cx="0" cy="-50" rx="44" ry="78" fill="#8c1c22"/>
  <path d="M-82 20 A40 40 0 0 1 -82 100Z" fill="#ffc928"/><circle cx="-66" cy="48" r="6" fill="#11313a"/><path d="M-82 82 Q-66 82 -58 68" stroke="#11313a" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 const Ls=addG(root,`<g transform="scale(-1 1)">${shoeTop}</g>`),Rs=addG(root,shoeTop);
 const labL=pop(root,`${tx(0,0,34,'left','#11313a',700)}`),labR=pop(root,`${tx(0,0,34,'right','#11313a',700)}`);
 const st={p:0};
 const wrong=pop(root,cross(50)),right=pop(root,check(50));wrong.S.x=800;wrong.S.y=150;right.S.x=800;right.S.y=150;
 const R=rollieInset(root,170,200);
 const a=b.say('d7a',.4);b.to(wrong.S,{s:1},.4,a+2.4,'back').fx('boing',a+2.4);
 const c=b.say('d7b');b.to(wrong.S,{s:0},.3,c).to(st,{p:1},1.4,c+1.2,'io').fx('swish',c+1.2).to(right.S,{s:1},.4,c+5,'back').fx('ding',c+5).fx('sparkle',c+5.2).to(R,{hop:1},.2,c+5).to(R,{hop:0},.2,c+6.2);
 return t=>{const p=st.p,lift=Math.sin(p*Math.PI)*110;
  const lx=1000+(718-1000)*p,rx=600+(882-600)*p;
  setT(Ls,`translate(${lx} ${470-lift})`);setT(Rs,`translate(${rx} ${470+lift*.6})`);
  labL.S.s=labR.S.s=1;labL.S.x=lx;labL.S.y=700-lift;labR.S.x=rx;labR.S.y=700+lift*.6;labL.draw();labR.draw();
  wrong.draw();right.draw();R.draw(t)}}},

{key:'Mirror check',build(root,b){
 root.innerHTML=closeBG('#f3ecff','#e4d9fb');
 addG(root,`<defs><clipPath id="mclip2"><ellipse cx="560" cy="430" rx="300" ry="390"/></clipPath></defs><ellipse cx="560" cy="430" rx="322" ry="412" fill="#e0b27a"/><ellipse cx="560" cy="430" rx="300" ry="390" fill="#d6f1fb"/>`);
 const mg=addG(root,'');mg.setAttribute('clip-path','url(#mclip2)');addG(mg,`<path d="M340 130 L480 70 M380 230 L580 90" stroke="#fff" stroke-width="20" opacity=".5" stroke-linecap="round"/>`);
 const J=jay(mg,{...STAND,x:560,y:400,s:.85,mouth:'smile'});tint(J,HOOD);
 const items=['Tag at the back','Right way out','Pants all the way up','Shoes on the right feet'];
 const CK=items.map((w,k)=>pop(root,`<rect x="-280" y="-46" width="560" height="92" rx="24" fill="#fff"/><g transform="translate(-226 0)">${check(26)}</g>${tx(-186,12,30,w,'#11313a',700,'start')}`));CK.forEach((c2,k)=>{c2.S.x=1200;c2.S.y=200+k*120});
 const lg=pop(root,`<rect x="-230" y="-56" width="460" height="112" rx="30" fill="#ff7a45"/>${tx(0,16,44,'Looking sharp!','#fff')}`);lg.S.x=1200;lg.S.y=720;
 const a=b.say('d8a',.4);b.to(J,{look:1,lookY:1,head:10},.4,a+.6);
 const c=b.say('d8b');const at=[.3,1.8,3.2,4.6];CK.forEach((k2,k)=>{b.to(k2.S,{s:1},.35,c+at[k],'back').fx('tick',c+at[k])});b.to(J,{look:0,lookY:0,head:0,mouth:'grin',ua:-150,fa:-20,wave:1},.4,c+5.6).to(lg.S,{s:1},.4,c+5.8,'back').fx('sparkle',c+5.8).to(J,{ua:8,fa:-12,wave:0},.4,c+7.4);
 return t=>{J.draw(t);CK.forEach(k2=>k2.draw());lg.draw()}}},

K.recapScene({words:['Lay it out','Tag at the back','Sit for trousers','Heel on heel','Head, arm, arm','Inside out? Flip','Smiley shoes','Mirror check'],ids:['r1','r2','r3','r4','r5','r6','r7','r8'],intro:'e1',outro:['e2']})
]},
snapAt:{},
order:1,
quiz:K=>{const I=K.icons;return {
 2:{q:'q1',opts:[{pic:I.tagBack,label:"At the back",ok:1},{pic:I.tagFront,label:"At the front"}]},
 3:{q:'q2',opts:[{pic:K.snap(3),label:"Sitting down",ok:1},{pic:I.none,label:"Hopping on one leg"}]},
 5:{q:'q3',opts:[{pic:K.snap(5),label:"Head, arm, arm",ok:1},{pic:I.sad,label:"Arms first, then stuck"}]},
 7:{q:'q4',opts:[{pic:I.yes,label:"Yes",ok:1},{pic:I.no,label:"No"}]}}}};
