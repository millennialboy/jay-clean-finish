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
 audio:()=>get('nameWav'),               // ArrayBuffer (WAV) or null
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
 const q=c=>box.querySelector(c),inp=q('.me-name'),go=q('.me-go'),play=q('.me-play'),del=q('.me-del'),st=q('.me-st');
 inp.value=P.name();inp.oninput=()=>P.setName(inp.value);
 const say=t=>{st.textContent=t};
 async function refresh(){const a=await P.audio();play.hidden=del.hidden=!a;go.textContent=a?'Record again':'Record the name'}
 refresh();
 if(!P.canRecord()){go.disabled=true;say("This browser can't record sound. The typed name still shows on screen. To record, open the page in Safari or Chrome.")}
 play.onclick=async()=>{const a=await P.audio();if(!a)return;const u=URL.createObjectURL(new Blob([a],{type:'audio/wav'}));const au=new Audio(u);au.onended=()=>URL.revokeObjectURL(u);au.play().catch(()=>{})};
 del.onclick=async()=>{await put('nameWav',null);refresh();say('Recording deleted.');listeners.forEach(f=>f())};
 go.onclick=async()=>{
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}})}catch(e){say('The microphone is blocked. Allow the microphone for this page, then try again.');return}
  const chunks=[];let mr;try{mr=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());say("This browser can't record sound.");return}
  mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());go.disabled=false;box.classList.remove('rec');say('Checking...');
   try{const blob=new Blob(chunks,{type:mr.mimeType||'audio/webm'});const ab=await blob.arrayBuffer();const AC=window.AudioContext||window.webkitAudioContext;const c=new AC();
    const buf=await new Promise((res,rej)=>c.decodeAudioData(ab,res,rej));c.close&&c.close();
    const wav=toWav(buf);if(!wav){say("I couldn't hear a name. Hold the phone closer and try again.");return}
    await put('nameWav',wav);await refresh();listeners.forEach(f=>f());say('Saved! Press Play to hear it. Rollie will say it in the questions.');play.click()}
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
