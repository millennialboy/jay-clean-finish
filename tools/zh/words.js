const {chromium}=require('playwright');
const L=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage();const all={};
for(const id of L){await p.goto(`http://localhost:8765/${id}.html`);await p.waitForFunction(()=>window.__words);all[id]=await p.evaluate(()=>window.__words());}
console.log(JSON.stringify(all));await b.close()})();
