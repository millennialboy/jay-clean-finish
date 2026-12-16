// Chinese thumbnails: the same cartoon frame as the English thumbnail, with the Chinese words.
// node tools/zh/thumbs.js cand <lesson> <dir>        -> candidate frames of the English page (to find the frame used)
// node tools/zh/thumbs.js make <lesson> <k> <t> <out> [w h]  -> that frame from zh/<lesson>.html
const {chromium}=require('playwright');
const [mode,id,...a]=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:700}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 const shot=async(k,t,path,w,h)=>{await p.evaluate(([k,t,w,h])=>{let d=document.getElementById('__th');if(!d){d=document.createElement('div');d.id='__th';d.style.cssText=`position:fixed;left:0;top:0;width:${w}px;height:${h}px;z-index:99999;overflow:hidden;background:#fff`;document.body.appendChild(d)}
   d.innerHTML=window.__snap(k,t==null?undefined:t).replace('<svg','<svg style="width:100%;height:100%;display:block"')},[k,t,w,h]);
   await (await p.$('#__th')).screenshot({path,type:path.endsWith('.png')?'png':'jpeg',...(path.endsWith('.png')?{}:{quality:82})})};
 if(mode==='cand'){await p.goto(`http://localhost:8765/${id}.html`);await p.waitForTimeout(600);const n=await p.evaluate(()=>window.__n);
  for(let k=0;k<n;k++)for(const t of [null,1,2,3,4,5,6,8,10,12,15,18,22,26,30])await shot(k,t,`${a[0]}/${k}_${t}.png`,160,90)}
 else if(mode==='end'){await p.goto(`http://localhost:8765/${a[0]||''}${id}.html`);await p.waitForTimeout(600);console.log(JSON.stringify(await p.evaluate(()=>[...Array(window.__n).keys()].map(k=>window.__end(k)))))}
 else if(mode==='steps'){ // zh step pictures: same scene and same point in it as the English snapAt (scaled to the Chinese timing)
  const en=await b.newPage();await en.goto(`http://localhost:8765/${id}.html`);await en.waitForTimeout(600);
  const E=await en.evaluate(()=>({n:window.__n,end:[...Array(window.__n).keys()].map(k=>window.__end(k)),at:window.LESSON.snapAt||{}}));
  await p.goto(`http://localhost:8765/zh/${id}.html`);await p.waitForTimeout(600);const Zend=await p.evaluate(()=>[...Array(window.__n).keys()].map(k=>window.__end(k)));
  for(const k of a[1].split(',')){const t=E.at[k];await shot(+k,t==null?null:t/E.end[k]*Zend[k],`${a[0]}/${id}-${k}.jpg`,320,180)}}
 else{const [k,t,out,w,h,enEnd]=a;await p.goto(`http://localhost:8765/zh/${id}.html`);await p.waitForTimeout(600);
  let tt=t==='null'?null:+t;if(tt!=null&&enEnd){const ze=await p.evaluate(k=>window.__end(k),+k);tt=tt/(+enEnd)*ze}
  await shot(+k,tt,out,+(w||800),+(h||450))}
 if(errs.length)console.error(errs.join('\n'));await b.close()})();
