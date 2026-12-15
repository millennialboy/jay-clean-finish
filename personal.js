/* Make it yours: the child's name, typed and recorded.
   Everything stays on this device (localStorage + IndexedDB). Nothing is uploaded. */
(()=>{
const KEY='jay-name',REC_MS=2600;
const idb=()=>new Promise((res,rej)=>{if(!window.indexedDB)return rej(new Error('no idb'));const r=indexedDB.open('jay-personal',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function put(k,v){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('k','readwrite');const st=t.objectStore('k');if(v==null)st.delete(k);else st.put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error)})}
async function get(k){try{const d=await idb();return await new Promise(res=>{const r=d.transaction('k').objectStore('k').get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>res(null)})}catch(e){return null}}
const listeners=[];
const P={
 name(){try{return(localStorage.getItem(KEY)||'').trim()}catch(e){return''}},
 setName(v){try{v=(v||'').trim().slice(0,20);if(v)localStorage.setItem(KEY,v);else localStorage.removeItem(KEY)}catch(e){}listeners.forEach(f=>f())},
 recording:()=>get('nameWav'),           // the parent's own recording (ArrayBuffer WAV) or null
 slug:n=>(n||'').toLowerCase().normalize('NFD').replace(/[^a-z]/g,''),
 // Rollie's own voice: each name made ahead of time for four spots in a line, names/<kind>/<slug>.mp3
 // (s = starts a sentence, m = middle, x = before "!", f = before "." or "?"; index in names/index.json)
 async rollieHas(n){const sl=P.slug(n);if(!sl)return false;if(!P._idx)P._idx=fetch('names/index.json').then(r=>r.ok?r.json():[]).then(a=>new Set(a)).catch(()=>new Set());return(await P._idx).has(sl)},
 async rollie(n,kind='f'){n=n||P.name();if(!(await P.rollieHas(n)))return null;try{const r=await fetch('names/'+kind+'/'+P.slug(n)+'.mp3');return r.ok?await r.arrayBuffer():null}catch(e){return null}},
 async rollieAll(n){const o={};for(const k of ['s','m','x','f']){const b=await P.rollie(n,k);if(!b)return null;o[k]=b}return o},
 // what Rollie says for the name: her own voice if she knows it, else the parent's recording
 async audio(){const r=await P.rollieAll();if(r)return{kinds:r,rollie:true};const w=await P.recording();return w?{buf:w,rollie:false}:null},
 onChange(f){listeners.push(f)},
 canRecord:()=>!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder),
};
window.PERSONAL=P;

// trim silence, normalise, and encode as a small mono WAV so every browser can decode it later
function toWav(buf){
 const sr=buf.sampleRate,d=buf.getChannelData(0),win=Math.floor(sr*.02);let peak=0;
 const rms=[];for(let i=0;i<d.length;i+=win){let s=0;for(let j=i;j<Math.min(d.length,i+win);j++)s+=d[j]*d[j];rms.push(Math.sqrt(s/win))}
 const mx=Math.max(...rms);if(mx<.01)return null;
 const th=Math.max(.008,mx*.12);let a=rms.findIndex(v=>v>th),b=rms.length-1-[...rms].reverse().findIndex(v=>v>th);
 a=Math.max(0,a-3)*win;b=Math.min(d.length,(b+4)*win);if(b-a<sr*.15)return null;
 for(let i=a;i<b;i++)peak=Math.max(peak,Math.abs(d[i]));const g=.89/Math.max(peak,1e-4);
 const step=Math.max(1,Math.round(sr/24000)),osr=Math.round(sr/step),n=Math.floor((b-a)/step),fade=Math.floor(osr*.02);
 const out=new DataView(new ArrayBuffer(44+n*2));const w=(o,s)=>{for(let i=0;i<s.length;i++)out.setUint8(o+i,s.charCodeAt(i))};
 w(0,'RIFF');out.setUint32(4,36+n*2,true);w(8,'WAVE');w(12,'fmt ');out.setUint32(16,16,true);out.setUint16(20,1,true);out.setUint16(22,1,true);out.setUint32(24,osr,true);out.setUint32(28,osr*2,true);out.setUint16(32,2,true);out.setUint16(34,16,true);w(36,'data');out.setUint32(40,n*2,true);
 for(let i=0;i<n;i++){let v=d[a+i*step]*g;const e=Math.min(1,i/fade,(n-1-i)/fade);v*=Math.max(0,e);out.setInt16(44+i*2,Math.max(-1,Math.min(1,v))*32767,true)}
 return out.buffer}

function ui(box){
 const q=c=>box.querySelector(c),inp=q('.me-name'),go=q('.me-go'),play=q('.me-play'),del=q('.me-del'),st=q('.me-st'),hear=q('.me-hear'),lib=q('.me-lib'),own=q('.me-own');
 inp.value=P.name();let tm;
 async function check(){const n=P.name();hear.hidden=true;if(!n){lib.textContent='';return}
  if(await P.rollieHas(n)){hear.hidden=false;lib.textContent='Rollie knows this name and will say it in her own voice.'}
  else{lib.textContent='Rollie doesn\'t know "'+n+'" yet. Try another spelling, or record the name yourself below.';if(own)own.open=true}}
 inp.oninput=()=>{P.setName(inp.value);clearTimeout(tm);tm=setTimeout(check,350)};check();
 hear.onclick=async()=>{const a=await P.rollie();if(!a)return;const u=URL.createObjectURL(new Blob([a],{type:'audio/mpeg'}));const au=new Audio(u);au.onended=()=>URL.revokeObjectURL(u);au.play().catch(()=>{})};
 const say=t=>{st.textContent=t};
 async function refresh(){const a=await P.recording();play.hidden=del.hidden=!a;go.textContent=a?'Record again':'Record the name'}
 refresh();
 if(!P.canRecord()){go.disabled=true;say("This browser can't record sound. The typed name still shows on screen. To record, open the page in Safari or Chrome.")}
 play.onclick=async()=>{const a=await P.recording();if(!a)return;const u=URL.createObjectURL(new Blob([a],{type:'audio/wav'}));const au=new Audio(u);au.onended=()=>URL.revokeObjectURL(u);au.play().catch(()=>{})};
 del.onclick=async()=>{await put('nameWav',null);refresh();say('Recording deleted.');listeners.forEach(f=>f())};
 go.onclick=async()=>{
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){say('The microphone is blocked. Allow the microphone for this page, then try again.');return}
  const chunks=[];let mr;try{mr=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());say("This browser can't record sound.");return}
  mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());go.disabled=false;box.classList.remove('rec');say('Checking...');
   try{const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});const ab=await blob.arrayBuffer();const AC=window.AudioContext||window.webkitAudioContext;const c=new AC();
    const buf=await new Promise((res,rej)=>c.decodeAudioData(ab,res,rej));c.close&&c.close();
    const wav=toWav(buf);if(!wav){say("I couldn't hear a name. Hold the phone closer and try again.");return}
    await put('nameWav',wav);await refresh();listeners.forEach(f=>f());say(lib.textContent.startsWith('Rollie knows')?'Saved. Rollie knows this name, so she will use her own voice; your recording is the backup.':'Saved! Press Play to hear it. Rollie will use it in the cartoons.');play.click()}
   catch(e){say("Sorry, that didn't work in this browser. Try Safari or Chrome.")}};
  mr.start();go.disabled=true;box.classList.add('rec');say('Say the name now, clearly, once...');setTimeout(()=>{if(mr.state!=='inactive')mr.stop()},REC_MS)};
}
// words on the page: Jay -> the child's name (the original text is kept, so clearing the name brings Jay back)
const orig=new Map();
function applyName(){const n=P.name();
 if(!orig.size){const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const p=t.parentElement;if(!p||p.closest('script,style,textarea,svg,.me'))return NodeFilter.FILTER_REJECT;return /\bJay\b/.test(t.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});let t;while((t=w.nextNode()))orig.set(t,t.nodeValue);
  if(/\bJay\b/.test(document.title))orig.set('title',document.title)}
 orig.forEach((v,t)=>{const nv=n?v.replace(/\bJay\b/g,n):v;if(t==='title')document.title=nv;else t.nodeValue=nv})}
listeners.push(applyName);
const boot=()=>{applyName();document.querySelectorAll('[data-personal]').forEach(ui)};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
