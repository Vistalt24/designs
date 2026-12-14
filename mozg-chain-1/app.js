'use strict';
const $=s=>document.querySelector(s),KEY='mkchain1',TICK=2600;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let m={miss:'',s:{}};try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.s)m=x}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(_){}};
// p — этап, который идёт сейчас (8 — дело закрыто); pick — выбор Owner; extra — записи, которых нет в примере
const fresh=()=>({p:0,pick:null,why:'',sent:false,w:0,back:[]});
const D=E.map(fresh);D[2].p=5; // сложное дело открывается сразу там, где ждут Owner
let page='journal',e=0,sel=null,paused=false,ask=null,askText='',askErr='';
const other=d=>d.pick!==null&&d.pick>0;
function status(i){const x=E[i],d=D[i];
 if(d.p>=8)return['done','Дело закрыто'];
 if(d.p===5&&d.pick===null)return['you','Ждёт вашего решения'];
 if(d.p===6&&x.act&&!d.sent)return['you','Решение принято. Ждёт, когда вы отправите'];
 if(d.p===7)return['wait','Ждём результата'];
 return['now','Идёт сам: '+S[d.p].t.toLowerCase()];}
// что видно на этапе с учётом выбора Owner
function step(i,n){const x=E[i],d=D[i],s=x.s[n];let[who,act,out,rec]=s;
 if(n===3&&d.back.length)rec=[...rec,...d.back.map(t=>['Вернули на доработку',esc(t)])];
 if(n===5&&d.pick!==null){const c=x.opts[d.pick],same=d.pick===0;out='Решение: '+c.toLowerCase();
  rec=[['Решил бы мозг',x.opts[0]],['Решил Owner',c],['Совпало',same?'да':'нет'],...(same?[]:[['Почему иначе',esc(d.why)]]),...rec.filter(r=>r[0]==='Что видел Owner')];
  if(!same)act='Вы решили иначе, чем мозг, и сказали почему.'}
 if(other(d)&&n>=5){const c=x.opts[d.pick];
  if(n===6){out='Исполнено: '+c.toLowerCase();rec=[['Сделано',c]]}
  if(n===7){act='Ждёт результата вашего варианта.';out='Итога пока нет';rec=[]}}
 return{who,act,out,rec};}
function advance(i){const x=E[i],d=D[i],st=status(i)[0];
 if(st==='done'||st==='you')return false;
 if(d.p===7){if(other(d)||++d.w<2)return false;d.p=8;return true}
 d.p++;return true;}
setInterval(()=>{if(paused)return;const ch=D.map((_,i)=>advance(i));if(page==='journal'?ch.some(Boolean):page==='card'&&ch[e])render()},TICK);
const kv=a=>`<dl class="kv">${a.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const cur=()=>sel===null?Math.min(D[e].p,7):sel;
function chain(){const d=D[e],st=status(e)[0],c=cur();
 return S.map((s,n)=>{const past=n<d.p,now=n===d.p;
  const t=past?'пройден':now?(st==='you'?'ждёт вас':st==='wait'?'ждём результата':'идёт сейчас'):'впереди';
  return`<button type="button" data-i="${n}" class="${past?'past':now?(st==='you'?'you':'now'):''}" ${n===c?'aria-current="step"':''} ${n>d.p?'disabled':''}><i>${past?'✓':n+1}</i><b>${s.t}</b><small>${t}</small></button>`}).join('')}
function info(){const x=E[e],d=D[e],n=cur(),s=step(e,n),g=S[n],ok=n<d.p,top=Math.max(...x.lvl);
 const run=status(e)[0]==='you'&&n===d.p?'Ждёт вас':n===7&&n===d.p?'Итога пока нет':'В работе';
 const all=x.s.slice(0,d.p).flatMap((_,k)=>step(e,k).rec);
 return`<h2>Информация · ${n+1}. ${g.t}</h2>${n===5?views(n):''}
 <dl class="flow"><div><dt>Что поступило</dt><dd>${n===5?x.s[3][2]+'<br>'+x.s[4][2]:n?step(e,n-1).out:x.src}</dd></div><div><dt>Обработка</dt><dd>${s.act}</dd></div>
 <div class="res"><dt>Что получено</dt><dd${ok?'':' class="wait"'}>${ok?s.out:run}</dd></div><div><dt>Что передаётся дальше</dt><dd${ok?'':' class="wait"'}>${ok?(n<7?`На этап «${S[n+1].t}»: ${g.pass}`:g.pass[0].toUpperCase()+g.pass.slice(1)):'Пока ничего'}</dd></div></dl>
 ${n!==5?views(n):''}
 ${n===3?`<div><p class="wait">Сколько понадобилось думать</p><ol class="ladder">${L.map((t,k)=>`<li class="${k===top?'on':x.lvl.includes(k)?'was':''}">${t}</li>`).join('')}</ol></div>`:''}
 ${ok&&s.rec.length?`<div><h3>Записано в дело</h3>${kv(s.rec)}</div>`:''}
 ${n===5&&!ok&&!OPIN[e]?`<div><h3>Что уже известно по делу</h3>${kv(all)}</div>`:`<details data-d="all"><summary>Всё дело целиком</summary>${all.length?kv(all):'<p class="wait">Пока пусто</p>'}</details>`}
 <details data-d="rule"><summary>Правило этапа</summary>${kv([['Правило',g.rule],['Если не вышло',g.back],['Мозгу на будущее',g.learn]])}</details>`}
const shown=new Set();
function talk(n){const d=D[e];let t=TALK[e][n]||[];
 if(n===5)t=d.p>5?[['Owner','',d.pick?d.why:'Согласен: '+E[e].opts[0].toLowerCase()+'.']]:[];
 if(n===6&&other(d)&&d.p>6)t=[['Программа','','Исполнено: '+E[e].opts[d.pick].toLowerCase()+'.']];
 if(n===7&&other(d))t=[];
 if(n===3&&d.back.length&&d.p>3)t=[...t,...d.back.flatMap(w=>[['Owner','','Вернул на доработку: '+w],['Советник','','Учёл замечание. Предложение то же, доводы дополнены.']])];
 const live=n===d.p;if(live)t=n===7||n===6?[]:t.slice(0,1);
 const last=t.length-1;
 return`<div><h3>Кто вёл этап</h3>${t.length?`<ol class="say">${t.map(([w,h,x],k)=>{const key=e+'-'+n+'-'+k,long=x.length>240&&!shown.has(key);
  const r=n===5?'Решил':live?'Начал':t.length===1?'Сделал один':k===0?'Начал':k===last?'Завершил':'Продолжил';
  return`<li class="${k===last&&!live?'end':''}"><span>${r}${h?' · '+h:''}</span><b>${w}</b><p>${esc(long?x.slice(0,200).replace(/\s\S*$/,'')+'…':x)}</p>${long?`<button class="lnk" type="button" data-full="${key}">Полностью</button>`:''}</li>`}).join('')}</ol>`:`<p class="wait">${n===5?'Ждёт вас':n===7?'Ждём итога':'Ещё не начали'}</p>`}${live&&t.length?'<p class="wait">Продолжают работать</p>':''}</div>`}
function alone(){const x=E[e],d=D[e],a=ALONE[e],made=d.p>5,end=d.p>7;if(!a.length||!made)return'';
 const res=o=>end&&o===d.pick?RES[e]:end?'не проверяли':'—';
 const rows=[...a,...(a.length>1?[['Вместе',0]]:[])];
 return`<div><h3>Если бы решал один</h3><p class="wait">Записано до обсуждения</p><div class="mini"><table><thead><tr><th>Кто</th><th>Решил бы</th><th>Как вы?</th><th>Итог</th></tr></thead><tbody>${rows.map(([w,o])=>`<tr${w==='Вместе'?' class="sum"':''}><td>${w}</td><td>${x.opts[o]}</td><td>${made?(o===d.pick?'да':'нет'):'—'}</td><td>${res(o)}</td></tr>`).join('')}</tbody></table></div></div>`}
function views(n){const x=E[e],o=OPIN[e];if(n<3||D[e].p<4)return'';
 if(!o)return`<div class="views"><h3>Мнения и вывод</h3><p>Мнения не понадобились: есть правило «ручной ввод не берём».</p></div>`;
 const many=o.list.length>1;
 return`<div class="views"><h3>${many?'Мнения и вывод':'Мнение одного участника'}</h3>${many?'<p class="wait">Каждый ответил сам, до того как увидел остальных</p>':''}
 <div class="ops">${o.list.map(([w,k,t])=>`<article><span>${w}</span><b>${x.opts[k]}</b><p>${t}</p></article>`).join('')}</div>
 ${many?`<h4>Что возразили друг другу</h4><dl class="kv">${o.spor.map(([w,t])=>`<dt>${w}</dt><dd>${t}</dd>`).join('')}</dl>
 <div class="out"><span>Вывод · Советник</span><b>${x.opts[0]}</b><p>${o.why}</p><p>${o.took}</p>${o.no?`<p><strong>Не согласен.</strong> ${o.no}</p>`:'<p>Несогласных нет.</p>'}</div>`:''}</div>`}
function people(){const x=E[e],d=D[e],n=cur(),made=d.p>5;
 return`<h2>Участники и решения</h2><dl class="who">
 <div><dt>От кого поступило</dt><dd>${n?x.s[n-1][0]:x.from}</dd></div>
 <div><dt>Кто проводит исследование</dt><dd${d.p>=3?'':' class="wait"'}>${d.p>=3?x.research:'Станет ясно после классификации'}</dd></div></dl>
 ${talk(n)}${n>2?alone():''}
 <dl class="who line"><div class="dec"><dt>Решил бы мозг${ALONE[e].length?' · последним говорил Советник':' · по правилу'}</dt><dd${d.p>3?'':' class="wait"'}>${d.p>3?x.opts[0]:'Ещё думает'}</dd></div>
 <div class="dec"><dt>Решает Owner</dt><dd${made?'':' class="wait"'}>${made?`${x.opts[d.pick]} <span class="pill ${d.pick?'bad':'ok'}">${d.pick?'не совпало':'совпало'}</span>`:'Ещё не решено'}</dd></div></dl>${action()}`}
function action(){const x=E[e],d=D[e];if(status(e)[0]!=='you')return'';
 if(d.p===6)return`<div class="act" id="act"><h3>Решение принято</h3><button class="btn primary" type="button" data-send>${x.act}</button></div>`;
 if(ask!==null)return`<form class="act" id="act"><h3>${ask==='back'?'Что доработать?':'Почему «'+x.opts[ask]+'»?'}</h3><textarea id="why" aria-label="Ваш ответ">${esc(askText)}</textarea>${askErr?`<p class="err" role="alert">${askErr}</p>`:''}<button class="btn primary" type="submit">${ask==='back'?'Вернуть на доработку':'Принять решение'}</button><button class="btn" type="button" data-cancel>Отмена</button></form>`;
 return`<div class="act" id="act"><h3>Ваше решение</h3>${x.opts.map((o,k)=>`<button class="btn ${k?'':'primary'}" type="button" data-opt="${k}">${o}${k?'':' · так решил бы мозг'}</button>`).join('')}<button class="lnk" type="button" data-opt="back">Вернуть на доработку</button></div>`}
function card(){const x=E[e],[c,t]=status(e);
 return`<button class="lnk" type="button" data-go="journal">← Журнал вопросов и решений</button>
 <div class="head"><h1>${x.q}</h1><button class="lnk" type="button" data-reset>Пройти сначала</button></div>
 <div class="state ${c}" role="status"><span>${t}${c==='wait'&&other(D[e])?'. В макете итог показан только для варианта, который выбрал бы мозг':''}</span>${sel!==null&&sel!==Math.min(D[e].p,7)?'<button class="lnk" type="button" data-live>К текущему этапу</button>':''}</div>
 <div class="three"><section class="col"><h2>Цепочка</h2><div id="chain">${chain()}</div></section><section class="col">${info()}</section><section class="col people ${c==='you'?'hot':''}">${people()}</section></div>`}
function journal(){return`<h1>Журнал вопросов и решений</h1><div class="scroll"><table><thead><tr><th>Дата</th><th>Вопрос</th><th>Откуда</th><th>Мнений</th><th>Решил бы мозг</th><th>Ваше решение</th><th>Совпало</th><th>Чем закончилось</th><th>Состояние</th></tr></thead><tbody>${E.map((x,i)=>{const d=D[i],[c,t]=status(i);
 return`<tr><td>${x.day}</td><td><button class="lnk" type="button" data-e="${i}">${x.short}</button></td><td>${x.from}</td><td>${OPIN[i]?OPIN[i].list.length:'по правилу'}</td><td>${d.p>3?x.opts[0]:'—'}</td><td>${d.p>5?x.opts[d.pick]:'—'}</td><td>${d.p>5?`<span class="pill ${d.pick?'bad':'ok'}">${d.pick?'нет':'да'}</span>`:'—'}</td><td>${d.p>7?x.s[7][2]:'—'}</td><td><span class="pill ${c==='done'?'ok':c==='you'?'warn':'run'}">${t}</span></td></tr>`}).join('')}</tbody></table></div>`}
function render(){
 const open=[...document.querySelectorAll('details[open]')].map(x=>x.dataset.d);
 $('#app').innerHTML=page==='card'?card():page==='journal'?journal():`<h1>${page==='growth'?'Развитие':'Библиотека'}</h1><p class="wait">Разберём после карточки дела.</p>`;
 open.forEach(k=>{const x=$(`details[data-d="${k}"]`);if(x)x.open=true});
 document.querySelectorAll('.top a').forEach(a=>{const on=a.hash==='#'+(page==='card'?'journal':page);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $('#notes').hidden=page!=='card';if(page==='card')notes()}
let noteAt=-1;
function notes(){const n=cur(),r=m.s[n]||{};$('#nt').textContent=`Этап «${S[n].t}»:`;
 document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',r.v===b.dataset.v));
 $('#txt').hidden=!(r.v==='no'||r.t);if(noteAt!==n||document.activeElement!==$('#txt'))$('#txt').value=r.t||'';noteAt=n}
function route(){const h=location.hash.slice(1),k=/^delo-([1-4])$/.exec(h);sel=null;ask=null;
 if(k){page='card';e=k[1]-1}else if(['journal','growth','library'].includes(h))page=h;else{page='card';e=2}
 render();scrollTo(0,0)}
addEventListener('hashchange',route);
function decide(k,why){const d=D[e];if(k==='back'){d.back.push(why);d.p=3}else{d.pick=k;d.why=why;d.p=6}ask=null;sel=null;render()}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const q=b.dataset;
 if('e'in q)location.hash='delo-'+(+q.e+1);
 else if(q.go)location.hash=q.go;
 else if('i'in q){sel=+q.i===D[e].p?null:+q.i;render();$(`[data-i="${q.i}"]`).focus()}
 else if('live'in q){sel=null;render()}
 else if('reset'in q){D[e]=fresh();sel=null;ask=null;render()}
 else if('opt'in q){if(q.opt==='0')return decide(0,'');ask=q.opt==='back'?'back':+q.opt;askText='';askErr='';render();$('#why').focus()}
 else if(q.full){shown.add(q.full);render()}
 else if('cancel'in q){ask=null;render()}
 else if('send'in q){D[e].sent=true;D[e].p=7;sel=null;render()}
 else if(q.v){const n=cur(),r=m.s[n]||{};sel=n;m.s[n]={...r,v:r.v===q.v?'':q.v};if(q.v==='ok')m.s[n].t='';save();render();if(m.s[n].v==='no')$('#txt').focus()}
 else if(b.id==='pause'){paused=!paused;b.textContent=paused?'Продолжить':'Пауза'}
 else if(b.id==='theme'){const d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;b.textContent=t==='dark'?'Светлый вид':'Тёмный вид'}
 else if(b.id==='copy')copy()});
document.addEventListener('submit',ev=>{ev.preventDefault();const t=askText.trim();if(!t){askErr=ask==='back'?'Напишите, что доработать.':'Напишите причину: на ней мозг учится.';render();$('#why').focus();return}decide(ask,t)});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='why')askText=t.value;if(t.id==='miss'){m.miss=t.value;save()}if(t.id==='txt'){const n=cur();sel=n;m.s[n]={...(m.s[n]||{}),t:t.value};save()}});
function copy(){const a=S.map((s,i)=>{const r=m.s[i]||{},t=(r.t||'').trim();return r.v||t?`${i+1}. ${s.t}: ${r.v==='ok'?'верно':'изменить'}${t?' — '+t:''}`:''}).filter(Boolean);
 if(m.miss.trim())a.push('Не хватает: '+m.miss.trim());if(!a.length){$('#cp').textContent='Пометок пока нет.';return}
 const s='Пометки к карточке дела\n'+a.join('\n'),fail=()=>{const f=$('#fallback');f.hidden=false;f.value=s;f.focus();f.select();$('#cp').textContent='Скопируйте текст ниже.'};
 navigator.clipboard?navigator.clipboard.writeText(s).then(()=>{$('#cp').textContent='Скопировано. Вставьте в чат.'},fail):fail()}
$('#miss').value=m.miss;route();
