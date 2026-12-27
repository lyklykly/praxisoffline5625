const id=location.hash.slice(1),meta=IDX.quizzes.find(q=>q.id===id),app=document.getElementById('app'),KEY='q-'+id;
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const btn=(x,c,f)=>{const b=E('button','btn '+c,x);b.type='button';b.onclick=f;return b};
let Q,S,list,pos,mode='all';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function boot(){Q=window.QUIZ;document.title=meta.title;document.getElementById('title').textContent=meta.title;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||!S.a)S={a:{},pos:0};list=Q.map((_,i)=>i);pos=Math.min(S.pos||0,Q.length);draw()}
function score(){const v=Object.values(S.a);document.getElementById('score').textContent=`정답 ${v.filter(x=>x.ok).length} · 오답 ${v.filter(x=>!x.ok).length}`}
function go(p){pos=p;if(mode==='all'){S.pos=p;save()}scrollTo(0,0);draw()}
function draw(){score();app.replaceChildren();if(pos>=list.length)return done();
const i=list[pos],q=Q[i],multi=q.o.filter(o=>o.c).length>1||q.m,ans=S.a[i];let sel=new Set(ans?ans.s:[]);
app.append(E('p','muted',`${pos+1} / ${list.length}${mode==='wrong'?' · 틀린 문제 다시 풀기':''}${multi?' · 정답을 모두 고르세요':''}`),E('p','q',q.q));
const box=E('div','opts'),bs=q.o.map((o,k)=>{const b=E('button','opt');b.type='button';b.append(E('b','','ABCDEFG'[k]+'.'));const d=E('div','',o.t);b.append(d);b.d=d;
b.onclick=()=>{if(S.a[i])return;if(!multi){sel=new Set([k]);grade()}else{sel.has(k)?sel.delete(k):sel.add(k);b.classList.toggle('sel');chk.disabled=!sel.size}};box.append(b);return b});app.append(box);
const v=E('p','verdict');v.setAttribute('role','status');app.append(v);
const chk=btn('정답 확인','p',()=>grade());chk.disabled=true;
const h=E('div','hint','힌트: '+q.h);h.hidden=true;const row=E('div','row'),hb=btn('힌트','',()=>{h.hidden=!h.hidden});
const next=btn(pos===list.length-1?'결과 보기':'다음','p',()=>go(pos+1)),prev=btn('이전','',()=>go(pos-1));prev.disabled=!pos;
if(q.h)row.append(hb);row.append(E('span','sp'),prev);if(multi&&!ans)row.append(chk);row.append(next);app.append(h,row);
function paint(){const ok=S.a[i].ok;bs.forEach((b,k)=>{const o=q.o[k],p=sel.has(k);b.disabled=true;b.classList.remove('sel');if(o.c)b.classList.add('ok');else if(p)b.classList.add('no');
if(o.c||p)b.d.append(E('em','',o.c?(p?'✓ 정답 · 내 선택':'✓ 정답'):'✗ 오답 · 내 선택'));if(o.r)b.d.append(E('p','',o.r))});v.className='verdict '+(ok?'ok':'no');v.textContent=ok?'정답이에요!':'오답이에요.';chk.remove()}
function grade(){const c=q.o.map((o,k)=>o.c?k:-1).filter(k=>k>=0);S.a[i]={s:[...sel],ok:c.length===sel.size&&c.every(k=>sel.has(k))};save();score();paint()}
if(ans)paint()}
function done(){const v=Object.values(S.a),r=v.filter(x=>x.ok).length,w=Q.map((_,i)=>i).filter(i=>S.a[i]&&!S.a[i].ok),u=Q.map((_,i)=>i).filter(i=>!S.a[i]);
app.append(E('p','q',`정답 ${r} / ${Q.length}`),E('p','muted',`틀린 문제 ${w.length}개 · 안 푼 문제 ${u.length}개`));const row=E('div','row');
if(w.length)row.append(btn('틀린 문제 다시 풀기','p',()=>{w.forEach(i=>delete S.a[i]);save();mode='wrong';list=w;go(0)}));
if(u.length)row.append(btn('안 푼 문제 풀기','',()=>{mode='all2';list=u;go(0)}));
row.append(btn('처음부터 다시','',restart));app.append(row)}
function restart(){S={a:{},pos:0};save();mode='all';list=Q.map((_,i)=>i);go(0)}
const G=x=>document.getElementById(x);
G('reset').onclick=()=>{if(!Q)return;G('askT').textContent=`이 퀴즈에서 푼 ${Object.keys(S.a).length}문항의 체크와 점수를 지우고 1번부터 다시 풀까요?`;G('ask').hidden=false;scrollTo(0,0);G('askNo').focus()};
G('askNo').onclick=()=>{G('ask').hidden=true};G('askYes').onclick=()=>{G('ask').hidden=true;restart()};
if(meta){const s=document.createElement('script');s.src=meta.file;s.onload=boot;document.body.append(s)}else location.replace('index.html');
