if('serviceWorker'in navigator&&navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>location.reload());
const $=i=>document.getElementById(i),load=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const add=(box,href,t,s)=>{const a=document.createElement('a');a.href=href;const b=document.createElement('b');b.textContent=t;const c=document.createElement('span');c.textContent=s;a.append(b,c);$(box).append(a)};
IDX.quizzes.forEach(q=>{const s=load('q-'+q.id),n=s?Object.keys(s.a).length:0,r=s?Object.values(s.a).filter(x=>x.ok).length:0;add('quizzes','quiz.html#'+q.id,q.title,n?`${n}/${q.n} 풀이 · 정답 ${r}`:`${q.n}문항`)});
IDX.days.forEach(d=>add('days',d.file,`Day ${d.day}`,d.title));
$('qn').textContent=`${IDX.quizzes.length}세트 · ${IDX.quizzes.reduce((a,q)=>a+q.n,0)}문항`;
function show(c,t,s,p){$('off').className='off '+c;$('offT').textContent=t;$('offS').textContent=s;$('offB').style.width=p+'%'}
async function check(){const c=await caches.open(IDX.cache);const k=new Set((await c.keys()).map(r=>new URL(r.url).pathname));const base=new URL('./',location).pathname;return IDX.files.filter(f=>k.has(new URL(f,location).pathname)).length}
(async()=>{if(!('serviceWorker'in navigator)||!window.caches){show('no','이 브라우저에서는 오프라인 저장이 안 돼요','사파리에서 열어 홈 화면에 추가해 주세요.',0);return}
let fail='';navigator.serviceWorker.register('sw.js').then(r=>r.update().catch(()=>{})).catch(e=>{if(navigator.onLine)fail=e.message});
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
for(let i=0;i<600;i++){const n=await check(),t=IDX.files.length;
if(n===t&&(await navigator.serviceWorker.getRegistration())?.active){show('ok','✓ 오프라인 저장 완료','비행기 모드에서도 모든 퀴즈와 Day 1–30을 열 수 있어요.',100);return}
show(fail?'no':'',fail?'저장하지 못했어요':'오프라인 저장 중…',fail?'인터넷을 확인하고 앱을 다시 열어 주세요.':`${n} / ${t} · 끝날 때까지 화면을 켜 두세요.`,n/t*100);await new Promise(r=>setTimeout(r,500))}
show('no','저장이 끝나지 않았어요','인터넷을 확인하고 앱을 다시 열어 주세요.',0)})();
