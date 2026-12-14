'use strict';
const $=s=>document.querySelector(s),KEY='mkchain2',TICK=2600,DEC=6,LAST=S.length-1;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let m={miss:'',s:{}};try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.s)m=x}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(_){}};
// p — этап, который идёт сейчас (9 — запись закрыта); pick — выбор Owner (-1 — отклонено); act — действие в журнале
const fresh=r=>({p:r.dup?0:0,pick:null,why:'',w:0,back:[],act:null});
const D=R.map(fresh);D[1].p=DEC; // сложная запись открывается там, где ждут Owner
D[2].p=LAST+1;D[2].pick=0;D[3].p=7;D[3].pick=0; // одна закрыта, одна применяется
let page='growth',e=1,sel=null,paused=false,ask=null,askText='',askErr='';
const closed=i=>D[i].p>LAST||D[i].pick===-1;
function status(i){const x=R[i],d=D[i];
 if(x.dup)return d.act==='deleted'?['done','Удалено вами']:d.act==='kept'?['done','Оставлено вами в архиве']:['you','Дубль '+x.dup+': мозг предлагает удалить'];
 if(d.pick===-1)return['done','Отклонено вами: гипотеза ушла в архив с вашей причиной'];
 if(d.p>LAST)return['done',x.fin];
 if(d.p===DEC&&d.pick===null)return['you','Ждёт вашего утверждения'];
 if(d.p===LAST)return['wait','Оценка: ждём срок из гипотезы'];
 return['now','Идёт сам: '+S[d.p].t.toLowerCase()];}
function step(i,n){const x=R[i],d=D[i];let[who,act,out,rec]=x.s[n];
 if(n===4&&d.back.length)rec=[...rec,...d.back.map(t=>['Вернули на доработку',esc(t)])];
 if(n===DEC&&d.pick!==null){const c=d.pick===-1?'Отклонить':x.opts[d.pick];out=d.pick===-1?'Отклонено':'Решение: '+c.toLowerCase();
  rec=[['Предлагал мозг',x.opts[0]],['Решил Owner',c],...(d.pick?[['Почему',esc(d.why)]]:[]),...rec]}
 return{who,act,out,rec};}
function advance(i){const x=R[i],d=D[i],st=status(i)[0];
 if(x.dup||st==='done'||st==='you')return false;
 if(d.p===LAST){if(++d.w<2)return false;d.p++;return true}
 d.p++;return true;}
setInterval(()=>{if(paused)return;const ch=D.map((_,i)=>advance(i));if(page==='growth'?ch.some(Boolean):page==='card'&&ch[e])render()},TICK);
const kv=a=>`<dl class="kv">${a.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const topN=()=>Math.min(D[e].p,R[e].s.length-1);
const cur=()=>sel===null?topN():sel;
function chain(){const d=D[e],st=status(e)[0],c=cur(),n0=R[e].s.length;
 return S.map((s,n)=>{const past=n<d.p||(st==='done'&&n<=topN()),now=n===d.p&&st!=='done';
  const t=R[e].dup&&n>0?'не будет':d.pick===-1&&n>DEC?'не будет':past?'пройден':now?(st==='you'?'ждёт вас':st==='wait'?'ждём срок':'идёт сейчас'):'впереди';
  return`<button type="button" data-i="${n}" class="${past?'past':now?(st==='you'?'you':'now'):''}" ${n===c?'aria-current="step"':''} ${n>topN()||n>=n0?'disabled':''}><i>${past?'✓':n+1}</i><b>${s.t}</b><small>${t}</small></button>`}).join('')}
function caps(){const x=R[e];return`<div><p class="wait">Какую способность развивает</p><div class="cap">${CAPS.map((c,k)=>`<span class="${x.caps.includes(k)?'on':''}">${c}</span>`).join('')}</div></div>`}
function goes(){const x=R[e];if(!x.goes.length)return'';return`<div><h3>Куда уйдёт знание</h3><div class="goes">${x.goes.map(([w,t])=>`<div><span>${w}</span>${t}</div>`).join('')}</div></div>`}
function ba(){const x=R[e];return`<div><h3>«До» и «после»</h3><div class="ba">${x.ba.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div></div>`}
function info(){const x=R[e],d=D[e],n=cur(),s=step(e,n),g=S[n],ok=n<d.p||closed(e);
 const run=status(e)[0]==='you'&&n===d.p?'Ждёт вас':n===LAST&&n===d.p?'Ждём срок оценки':'В работе';
 const all=x.s.slice(0,Math.min(d.p,x.s.length)).flatMap((_,k)=>step(e,k).rec);
 const got=n===0?(x.fromCase?`Закрытое дело «${x.fromCase}»`:x.from):n===DEC?x.s[5][2]:step(e,n-1).out;
 return`<h2>Информация · ${n+1}. ${g.t}</h2>
 <dl class="flow"><div><dt>Что поступило</dt><dd>${got}</dd></div><div><dt>Обработка</dt><dd>${s.act}</dd></div>
 <div class="res"><dt>Что получено</dt><dd${ok?'':' class="wait"'}>${ok?s.out:run}</dd></div><div><dt>Что передаётся дальше</dt><dd${ok?'':' class="wait"'}>${ok&&!x.dup?(n<LAST?`На этап «${S[n+1].t}»: ${g.pass}`:'Итог уходит в Библиотеку и в новый сбор'):x.dup?'Ничего: запись дублирует '+x.dup:'Пока ничего'}</dd></div></dl>
 ${n===1&&!x.dup?caps():''}${n===4?views():''}${(n===5||n===DEC)&&!x.dup?goes():''}${n===LAST&&ok?ba():''}
 ${ok&&s.rec.length?`<div><h3>Записано в запись развития</h3>${kv(s.rec)}</div>`:''}
 ${n===DEC&&!ok?`<div><h3>Что уже известно</h3>${kv(all)}</div>`:`<details data-d="all"><summary>Вся запись целиком</summary>${all.length?kv(all):'<p class="wait">Пока пусто</p>'}</details>`}
 <details data-d="rule"><summary>Правило этапа</summary>${kv([['Правило',g.rule],['Если не вышло',g.back],['Мозгу на будущее',g.learn]])}</details>`}
function views(){const o=OPIN[e];if(!o||D[e].p<4)return'';
 return`<div class="views"><h3>Консилиум</h3><p class="wait">Каждый ответил сам, до того как увидел остальных</p>
 <div class="ops">${o.list.map(([w,k,t])=>`<article><span>${w}</span><b>${k}</b><p>${t}</p></article>`).join('')}</div>
 <h4>Что возразили друг другу</h4><dl class="kv">${o.spor.map(([w,t])=>`<dt>${w}</dt><dd>${t}</dd>`).join('')}</dl>
 ${D[e].p>4?`<div class="out"><span>Вывод · Стивен</span><b>подтверждена частично</b><p>${o.why}</p><p>${o.took}</p><p>${o.no?'<strong>Не согласен.</strong> '+o.no:'Несогласных нет.'}</p></div>`:''}</div>`}
const shown=new Set();
function talk(n){const d=D[e];let t=TALK[e][n]||[];
 if(n===DEC)t=d.pick!==null?[['Owner','',d.pick===-1?'Отклонил: '+d.why:d.pick?R[e].opts[d.pick]+'. '+d.why:'Утверждаю.']]:[];
 if(n===4&&d.back.length&&d.p>4)t=[...t,...d.back.flatMap(w=>[['Owner','','Вернул на доработку: '+w],['Советник','','Учёл вопрос, проверку дополнил.']])];
 const live=n===d.p&&!closed(e);if(live)t=n>=7?[]:t.slice(0,1);
 const last=t.length-1;
 return`<div><h3>Кто вёл этап</h3>${t.length?`<ol class="say">${t.map(([w,h,x],k)=>{const key=e+'-'+n+'-'+k,long=x.length>240&&!shown.has(key);
  const r=n===DEC?'Решил':live?'Начал':t.length===1?'Сделал один':k===0?'Начал':k===last?'Завершил':'Продолжил';
  return`<li class="${k===last&&!live?'end':''}"><span>${r}${h?' · '+h:''}</span><b>${w}</b><p>${esc(long?x.slice(0,200).replace(/\s\S*$/,'')+'…':x)}</p>${long?`<button class="lnk" type="button" data-full="${key}">Полностью</button>`:''}</li>`}).join('')}</ol>`:`<p class="wait">${n===DEC?'Ждёт вас':n===LAST?'Ждём срок':'Ещё не начали'}</p>`}${live&&t.length?'<p class="wait">Продолжают работать</p>':''}</div>`}
function people(){const x=R[e],d=D[e],n=cur(),made=d.pick!==null;
 if(x.dup)return`<h2>Участники и решения</h2><dl class="who"><div><dt>От кого поступило</dt><dd>${x.from}</dd></div></dl>${talk(0)}${dupAct()}`;
 return`<h2>Участники и решения</h2><dl class="who">
 <div><dt>От кого поступило</dt><dd>${n?x.s[n-1][0]:x.from}</dd></div>
 <div><dt>Кто проверяет</dt><dd${d.p>=4?'':' class="wait"'}>${d.p>=4?x.research:'Станет ясно после гипотезы'}</dd></div></dl>
 ${talk(n)}
 <dl class="who line"><div class="dec"><dt>Предлагает мозг</dt><dd${d.p>=DEC?'':' class="wait"'}>${d.p>=DEC?x.opts[0]:'Ещё проверяет'}</dd></div>
 <div class="dec"><dt>Решает Owner</dt><dd${made?'':' class="wait"'}>${made?(d.pick===-1?'Отклонить':x.opts[d.pick]):'Ещё не решено'}</dd></div>
 ${d.p>LAST?`<div class="dec"><dt>Оценка</dt><dd>${x.fin}</dd></div>`:''}</dl>${action()}`}
function dupAct(){const d=D[e];if(d.act)return'';
 return`<div class="act" id="act"><h3>Ваше решение</h3><button class="btn primary" type="button" data-dup="deleted">Удалить дубль</button><button class="btn" type="button" data-dup="kept">Оставить в архиве</button></div>`}
function action(){const x=R[e],d=D[e];if(status(e)[0]!=='you')return'';
 if(ask!==null)return`<form class="act" id="act"><h3>${ask==='back'?'Что доработать?':ask===-1?'Почему отклоняете?':'Почему «'+x.opts[ask]+'»?'}</h3><textarea id="why" aria-label="Ваш ответ">${esc(askText)}</textarea>${askErr?`<p class="err" role="alert">${askErr}</p>`:''}<button class="btn primary" type="submit">${ask==='back'?'Вернуть на доработку':'Принять решение'}</button><button class="btn" type="button" data-cancel>Отмена</button></form>`;
 const opts=x.opts.map((o,k)=>[o,k]).filter(([o])=>o!=='Отклонить');
 return`<div class="act" id="act"><h3>Ваше решение</h3>${opts.map(([o,k])=>`<button class="btn ${k?'':'primary'}" type="button" data-opt="${k}">${o}${k?'':' · предлагает мозг'}</button>`).join('')}<button class="btn" type="button" data-opt="-1">Отклонить</button><button class="lnk" type="button" data-opt="back">Вернуть на доработку</button></div>`}
function card(){const x=R[e],[c,t]=status(e);
 return`<button class="lnk" type="button" data-go="growth">← Журнал развития</button>
 <div class="head"><h1>${x.n} · ${x.q}</h1><button class="lnk" type="button" data-reset>Пройти сначала</button></div>
 <div class="state ${c}" role="status"><span>${t}</span>${sel!==null&&sel!==topN()?'<button class="lnk" type="button" data-live>К текущему этапу</button>':''}</div>
 <div class="three"><section class="col"><h2>Цепочка развития</h2><div id="chain">${chain()}</div></section><section class="col">${info()}</section><section class="col people ${c==='you'?'hot':''}">${people()}</section></div>`}
// журнал: действие — мозг сам держит в работе или убирает в архив; удаление и утверждение — за Owner
const SV=d=>`<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const I_ARCH=SV('<rect x="2" y="3" width="12" height="3" rx="1"/><path d="M3 6v7h10V6M6.5 9h3"/>'),I_WORK=SV('<path d="M5 3.5v9l7-4.5z"/>'),I_TRASH=SV('<path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5"/>');
const IB=(cls,data,title,icon)=>`<button class="ic ${cls}" type="button" ${data} title="${title}" aria-label="${title}">${icon}</button>`;
function where(i){const d=D[i];if(d.act==='deleted')return'del';if(d.act)return d.act==='kept'?'arch':d.act;return R[i].dup?'dup':closed(i)?'arch':'work'}
function actCell(i){const w=where(i),x=R[i],[c,t]=status(i);
 const lab={work:['В работе','run'],arch:['В архиве','ok'],dup:['Предлагает удалить','warn'],del:['Удалено','bad']}[w];
 let b='';if(w==='work')b=IB('',`data-act="${i}:arch"`,'В архив: остановить работу, запись сохранится',I_ARCH);
 if(w==='arch')b=IB('',`data-act="${i}:work"`,'В работу: вернуть запись в работу',I_WORK);
 if(w==='dup')b=IB('danger',`data-act="${i}:deleted"`,'Удалить дубль (необратимо)',I_TRASH)+IB('',`data-act="${i}:kept"`,'Оставить в архиве',I_ARCH);
 const why=w==='dup'?'дубль '+x.dup:w==='arch'&&!D[i].act?(D[i].pick===-1?'отклонено вами':'закрыто — знание в Библиотеке'):D[i].act?'изменено вами':'';
 return`<td class="acts"><span class="pill ${lab[1]}">${lab[0]}</span>${b}${why?`<small>${why}</small>`:''}</td>`}
function growth(){return`<h1>Журнал развития</h1><p class="wait">Одна строка — одно наблюдение и его путь до нового знания. Карточка открывается по названию.</p><div class="scroll"><table><thead><tr><th>№</th><th>Дата</th><th>Наблюдение</th><th>Откуда</th><th>Способность</th><th>Проверка</th><th>Знание → куда</th><th>Решение Owner</th><th>Оценка</th><th>Состояние</th><th>Действие</th></tr></thead><tbody>${R.map((x,i)=>{const d=D[i],[c,t]=status(i);
 return`<tr class="${where(i)==='del'?'dim':''}"><td>${x.n}</td><td>${x.day}</td><td><button class="lnk" type="button" data-e="${i}">${x.short}</button></td><td>${x.from}</td><td>${x.caps.map(k=>CAPS[k]).join(', ')}</td><td>${d.p>4&&!x.dup?x.s[4][2].split(':')[0]:'—'}</td><td>${d.p>5&&x.goes.length?x.goes.map(g=>g[0]).join('; '):'—'}</td><td>${d.pick===null?'—':d.pick===-1?'отклонено':x.opts[d.pick]}</td><td>${d.p>LAST?x.fin:'—'}</td><td><span class="pill ${c==='done'?'ok':c==='you'?'warn':'run'}">${t}</span></td>${actCell(i)}</tr>`}).join('')}</tbody></table></div>`}
function render(){
 const open=[...document.querySelectorAll('details[open]')].map(x=>x.dataset.d);
 $('#app').innerHTML=page==='card'?card():growth();
 open.forEach(k=>{const x=$(`details[data-d="${k}"]`);if(x)x.open=true});
 document.querySelectorAll('.top a').forEach(a=>{a.hash==='#growth'?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $('#notes').hidden=page!=='card';if(page==='card')notes()}
let noteAt=-1;
function notes(){const n=cur(),r=m.s[n]||{};$('#nt').textContent=`Этап «${S[n].t}»:`;
 document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',r.v===b.dataset.v));
 $('#txt').hidden=!(r.v==='no'||r.t);if(noteAt!==n||document.activeElement!==$('#txt'))$('#txt').value=r.t||'';noteAt=n}
function route(){const h=location.hash.slice(1),k=/^r-([1-5])$/.exec(h);sel=null;ask=null;
 if(k){page='card';e=k[1]-1}else if(h==='growth')page='growth';else{page='card';e=1}
 render();scrollTo(0,0)}
addEventListener('hashchange',route);
function decide(k,why){const d=D[e];if(k==='back'){d.back.push(why);d.p=4}else{d.pick=k;d.why=why;if(k!==-1)d.p=DEC+1}ask=null;sel=null;render()}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const q=b.dataset;
 if('e'in q)location.hash='r-'+(+q.e+1);
 else if(q.go)location.hash=q.go;
 else if('i'in q){sel=+q.i===topN()?null:+q.i;render();$(`[data-i="${q.i}"]`).focus()}
 else if('live'in q){sel=null;render()}
 else if('reset'in q){D[e]=fresh(R[e]);sel=null;ask=null;render()}
 else if('opt'in q){if(q.opt==='0')return decide(0,'');ask=q.opt==='back'?'back':+q.opt;askText='';askErr='';render();$('#why').focus()}
 else if(q.dup){if(q.dup==='deleted'&&!confirm('Удалить запись '+R[e].n+'? Действие необратимо.'))return;D[e].act=q.dup;render()}
 else if(q.act){const[i,v]=q.act.split(':');if(v==='deleted'&&!confirm('Удалить запись '+R[i].n+'? Действие необратимо.'))return;D[i].act=v;render()}
 else if(q.full){shown.add(q.full);render()}
 else if('cancel'in q){ask=null;render()}
 else if(q.v){const n=cur(),r=m.s[n]||{};sel=n;m.s[n]={...r,v:r.v===q.v?'':q.v};if(q.v==='ok')m.s[n].t='';save();render();if(m.s[n].v==='no')$('#txt').focus()}
 else if(b.id==='pause'){paused=!paused;b.textContent=paused?'Продолжить':'Пауза'}
 else if(b.id==='theme'){const d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;b.textContent=t==='dark'?'Светлый вид':'Тёмный вид'}
 else if(b.id==='copy')copy()});
document.addEventListener('submit',ev=>{ev.preventDefault();const t=askText.trim();if(!t){askErr=ask==='back'?'Напишите, что доработать.':'Напишите причину: на ней мозг учится.';render();$('#why').focus();return}decide(ask,t)});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='why')askText=t.value;if(t.id==='miss'){m.miss=t.value;save()}if(t.id==='txt'){const n=cur();sel=n;m.s[n]={...(m.s[n]||{}),t:t.value};save()}});
function copy(){const a=S.map((s,i)=>{const r=m.s[i]||{},t=(r.t||'').trim();return r.v||t?`${i+1}. ${s.t}: ${r.v==='ok'?'верно':'изменить'}${t?' — '+t:''}`:''}).filter(Boolean);
 if(m.miss.trim())a.push('Не хватает: '+m.miss.trim());if(!a.length){$('#cp').textContent='Пометок пока нет.';return}
 const s='Пометки к карточке развития\n'+a.join('\n'),fail=()=>{const f=$('#fallback');f.hidden=false;f.value=s;f.focus();f.select();$('#cp').textContent='Скопируйте текст ниже.'};
 navigator.clipboard?navigator.clipboard.writeText(s).then(()=>{$('#cp').textContent='Скопировано. Вставьте в чат.'},fail):fail()}
$('#miss').value=m.miss;route();
