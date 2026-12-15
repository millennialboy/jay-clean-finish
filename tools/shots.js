// node tools/shots.js <page> <outdir> "k:t,k:t,..."   (t omitted = end of scene)
const {chromium}=require('playwright');
(async()=>{const [pg,out,spec]=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1280,height:900}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto('http://localhost:8765/'+pg);await p.waitForTimeout(800);
 require('fs').mkdirSync(out,{recursive:true});
 for(const it of spec.split(',')){const [k,t]=it.split(':');
  await p.evaluate(([k,t])=>{const s=window.__snap(+k,t===undefined?undefined:+t);document.getElementById('scr').outerHTML=s.replace('<svg','<svg id="scr"');document.getElementById('start').classList.add('hide');document.getElementById('cap').textContent=''},[k,t]);
  await (await p.$('#stage')).screenshot({path:`${out}/s${k}_${t||'end'}.jpg`,type:'jpeg',quality:70});}
 console.log(errs.join('\n')||'no errors');await b.close()})();
