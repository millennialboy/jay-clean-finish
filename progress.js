/* My stars and progress: stars by day, lessons watched, and how each play-along question went.
   Everything stays on this device (localStorage). Nothing is uploaded and there are no accounts. */
(()=>{
const KEY='jay-progress',KEEP_DAYS=400;
const pad=n=>String(n).padStart(2,'0');
const dayKey=(d=new Date())=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const blank=()=>({v:1,days:{},lessons:{},q:{},order:{},goal:0,since:dayKey()});
function load(){try{const o=JSON.parse(localStorage.getItem(KEY)||'null');if(o&&o.v===1)return Object.assign(blank(),o)}catch(e){}return blank()}
function save(o){try{const cut=dayKey(new Date(Date.now()-KEEP_DAYS*864e5));for(const k in o.days)if(k<cut)delete o.days[k];localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function edit(f){const o=load();f(o);save(o);return o}
const les=(o,id)=>o.lessons[id]||(o.lessons[id]={w:0,p:0,s:0});
const qr=(o,id,k)=>o.q[id+':'+k]||(o.q[id+':'+k]={n:0,ft:0,ok:0,wr:0,sk:0});
const JP={
 dayKey,load,
 // stars earned now (n) in lesson id
 star(id,n){edit(o=>{const t=dayKey();o.days[t]=(o.days[t]||0)+n;if(id){const l=les(o,id);l.s+=n;l.last=t}})},
 // pressed Watch / watched to the end
 started(id){if(id)edit(o=>{const l=les(o,id);l.p++;l.last=dayKey()})},
 watched(id){if(id)edit(o=>{const l=les(o,id);l.w++;l.last=dayKey()})},
 // a play-along question: t = its text; first = right on the first tap; wrong = wrong taps
 answered(id,k,t,first,wrong){edit(o=>{const r=qr(o,id,k);r.t=t;r.n++;r.ok++;if(first)r.ft++;r.wr+=wrong;r.last=dayKey()})},
 skipped(id,k,t,wrong){edit(o=>{const r=qr(o,id,k);r.t=t;r.n++;r.sk++;r.wr+=wrong;r.last=dayKey()})},
 // put-the-steps-in-order game finished with this many wrong taps
 ordered(id,wrong){if(id)edit(o=>{const r=o.order[id]||(o.order[id]={n:0,wr:0,best:null});r.n++;r.wr+=wrong;r.best=r.best==null?wrong:Math.min(r.best,wrong);r.last=dayKey()})},
 setGoal(n){edit(o=>{o.goal=Math.max(0,Math.min(500,n|0))})},
 reset(){try{localStorage.removeItem(KEY);localStorage.removeItem('jay-done');const s=JSON.parse(localStorage.getItem('jay-set')||'{}');s.stars=0;localStorage.setItem('jay-set',JSON.stringify(s))}catch(e){}},
 // Monday of the week that holds date d (weeks start on Monday)
 monday(d=new Date()){const m=new Date(d.getFullYear(),d.getMonth(),d.getDate());m.setDate(m.getDate()-((m.getDay()+6)%7));return m},
 week(off=0,o=load()){const m=JP.monday();m.setDate(m.getDate()+7*off);const days=[];let total=0;
  for(let i=0;i<7;i++){const d=new Date(m);d.setDate(m.getDate()+i);const k=dayKey(d),n=o.days[k]||0;total+=n;days.push({k,d,n})}return{days,total,start:m}}
};
window.JP=JP;
})();
