'use strict';
const $=s=>document.querySelector(s),KEY='mkchain1',TICK=2600;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let m={miss:'',s:{}};try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.s)m=x}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(_){}};
// p — этап, который идёт сейчас (8 — цепочка пройдена). Цепочка учебная: никого не ждёт
const D=E.map((_,i)=>({p:i===1?0:8}));
let page='journal',e=0,sel=null,paused=false;
function status(i){const d=D[i];return d.p>=8?['done','Цепочка пройдена']:['now','Идёт сама: '+S[d.p].t.toLowerCase()]}
const own=i=>D[i].p>=8?OWN[i]:null,last=i=>ALONE[i].length?'Советник':'Правило';
function step(i,n){const x=E[i],o=OWN[i],b=x.opts[0];
 if(n===5)return{who:last(i),act:'Принимает учебное решение, как если бы права были.',out:'Решение мозга: '+b.toLowerCase(),rec:[['Решение мозга',b],['Последнее слово',last(i)],['Права','Пока нет, решает Owner']]};
 if(n===6)return{who:'Программа',act:'Прав нет, поэтому мозг ничего не отправляет и не меняет.',out:DO[i],rec:[['Сделал бы',DO[i]],['На самом деле','Ничего: это обучение']]};
 if(n===7)return{who:'Программа',act:'Сравнивает с вашим решением, если оно уже есть. Ничего не ждёт.',out:!o?'Цепочка пройдена, вашего решения пока нет':o.k?'Не совпало с вашим решением':'Совпало с вашим решением',rec:!o?[['Ваше решение','Ещё нет, добавится само']]:[['Ваше решение',x.opts[o.k]],['Совпало',o.k?'нет':'да'],...(o.why?[['Почему вы решили иначе',o.why]]:[])]};
 const[who,act,out,rec]=x.s[n];return{who,act,out,rec}}
setInterval(()=>{if(paused)return;const ch=D.map(d=>d.p<8&&!!++d.p);if(page==='journal'?ch.some(Boolean):page==='card'&&ch[e])render()},TICK);
const kv=a=>`<dl class="kv">${a.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const cur=()=>sel===null?Math.min(D[e].p,7):sel;
function chain(){const d=D[e],c=cur();
 return S.map((s,n)=>{const past=n<d.p,now=n===d.p;
  const t=past?'пройден':now?'идёт сейчас':'впереди';
  return`<button type="button" data-i="${n}" class="${past?'past':now?'now':''}" ${n===c?'aria-current="step"':''} ${n>d.p?'disabled':''}><i>${past?'✓':n+1}</i><b>${s.t}</b><small>${t}</small></button>`}).join('')}
function info(){const x=E[e],d=D[e],n=cur(),s=step(e,n),g=S[n],ok=n<d.p,top=Math.max(...x.lvl);
 const run='В работе';
 const all=x.s.slice(0,d.p).flatMap((_,k)=>step(e,k).rec);
 return`<h2>Информация · ${n+1}. ${g.t}</h2>${n===3||n===5||n===7?views(n):''}
 <dl class="flow"><div><dt>Что поступило</dt><dd>${n===5?x.s[3][2]+'<br>'+x.s[4][2]:n?step(e,n-1).out:x.src}</dd></div><div><dt>Обработка</dt><dd>${s.act}</dd></div>
 <div class="res"><dt>Что получено</dt><dd${ok?'':' class="wait"'}>${ok?s.out:run}</dd></div><div><dt>Что передаётся дальше</dt><dd${ok?'':' class="wait"'}>${ok?(n<7?`На этап «${S[n+1].t}»: ${g.pass}`:g.pass[0].toUpperCase()+g.pass.slice(1)):'Пока ничего'}</dd></div></dl>
 ${n===3?`<div><p class="wait">Чего хватило бы для ответа</p><ol class="ladder">${L.map((t,k)=>`<li class="${k===top?'on':x.lvl.includes(k)?'was':''}">${t}</li>`).join('')}</ol></div>`:''}
 ${ok&&s.rec.length?`<div><h3>Записано в дело</h3>${kv(s.rec)}</div>`:''}
 <details data-d="all"><summary>Всё дело целиком</summary>${all.length?kv(all):'<p class="wait">Пока пусто</p>'}</details>
 <details data-d="rule"><summary>Правило этапа</summary>${kv([['Правило',g.rule],['Если не вышло',g.back],['Мозгу на будущее',g.learn]])}</details>`}
const shown=new Set();
function talk(n){const d=D[e];let t=TALK[e][n]||[];
 if(n===3){const o=OPIN[e];t=[...o.list.map(a=>[a[0],a[4],E[e].opts[a[1]]+'. '+a[2]]),['Советник',o.at,E[e].opts[0]+'. '+o.why]]}
 if(n===5)t=[[last(e),'',OPIN[e].why]];
 if(n===6)t=[['Программа','',DO[e]+'. Прав нет, ничего не сделано.']];
 if(n===7)t=[['Программа','',step(e,7).out+'.'],...(OWN[e]?[['Owner','',OWN[e].why||'Решил так же.']]:[])];
 const live=n===d.p;if(live)t=t.slice(0,1);const end=t.length-1;
 return`<div><h3>Кто вёл этап</h3>${t.length?`<ol class="say">${t.map(([w,h,x],k)=>{const key=e+'-'+n+'-'+k,long=x.length>240&&!shown.has(key);
  const r=n===5?'Решил за мозг':live?'Начал':t.length===1?'Сделал один':k===0?'Начал':k===end?(n===7?'Ваше решение':'Завершил'):'Продолжил';
  return`<li class="${k===end&&!live?'end':''}"><span>${r}${h?' · '+h:''}</span><b>${w}</b><p>${esc(long?x.slice(0,200).replace(/\s\S*$/,'')+'…':x)}</p>${long?`<button class="lnk" type="button" data-full="${key}">Полностью</button>`:''}</li>`}).join('')}</ol>`:`<p class="wait">Ещё не начали</p>`}${live&&t.length?'<p class="wait">Продолжают работать</p>':''}</div>`}
function alone(){const x=E[e],o=own(e),a=ALONE[e];if(a.length<2||D[e].p<4)return'';
 const rows=[...a,['Вместе',0]];
 return`<div><h3>Кто как решил бы один</h3><div class="mini"><table><thead><tr><th>Кто</th><th>Решил бы</th><th>Как вы?</th></tr></thead><tbody>${rows.map(([w,k])=>`<tr${w==='Вместе'?' class="sum"':''}><td>${w}</td><td>${x.opts[k]}</td><td>${o?(k===o.k?'да':'нет'):'вы ещё не решили'}</td></tr>`).join('')}</tbody></table></div></div>`}
function views(n){const x=E[e],o=OPIN[e];if(D[e].p<4)return'';
 return`<div class="views"><h3>Кто что решил и почему</h3><p class="wait">Каждый ответил сам, до того как увидел остальных</p>
 <div class="ops">${o.list.map(([w,k,t,z])=>`<article><span>${w}</span><b>${x.opts[k]}</b><p><strong>Почему.</strong> ${t}</p><p><strong>Не знает.</strong> ${z}</p></article>`).join('')}</div>
 <h4>Что возразили друг другу</h4><dl class="kv">${o.spor.map(([w,t])=>`<dt>${w}</dt><dd>${t}</dd>`).join('')}</dl>
 <div class="out"><span>Вывод · Советник · ${o.at}</span><b>${x.opts[0]}</b><p><strong>Почему.</strong> ${o.why}</p><p>${o.took}</p><p>${o.no?`<strong>Не согласен.</strong> ${o.no}`:'Несогласных нет.'}</p></div></div>`}
function people(){const x=E[e],d=D[e],n=cur(),o=own(e);
 return`<h2>Участники и решения</h2><dl class="who">
 <div><dt>От кого поступило</dt><dd>${n?x.s[n-1][0]:x.from}</dd></div>
 <div><dt>Кто проводит исследование</dt><dd${d.p>=3?'':' class="wait"'}>${d.p>=3?x.research:'Станет ясно после классификации'}</dd></div></dl>
 ${talk(n)}${n>2?alone():''}
 <dl class="who line"><div class="dec"><dt>Решение мозга · учебное${ALONE[e].length?' · последнее слово за Советником':' · по правилу'}</dt><dd${d.p>3?'':' class="wait"'}>${d.p>3?x.opts[0]:'Ещё думает'}</dd></div>
 <div class="dec"><dt>Ваше решение · из обычного места</dt><dd${o?'':' class="wait"'}>${o?`${x.opts[o.k]} <span class="pill ${o.k?'bad':'ok'}">${o.k?'не совпало':'совпало'}</span>`:'Ещё нет. Добавится само'}</dd></div></dl>`}
function card(){const x=E[e],[c,t]=status(e);
 return`<button class="lnk" type="button" data-go="journal">← Журнал вопросов и решений</button>
 <div class="head"><h1>${x.q}</h1><button class="lnk" type="button" data-reset>Пройти сначала</button></div>
 <div class="state ${c}" role="status"><span>${t} · <b>обучение</b>: мозг ничего не исполняет и никого не ждёт</span>${sel!==null&&sel!==Math.min(D[e].p,7)?'<button class="lnk" type="button" data-live>К текущему этапу</button>':''}</div>
 <div class="three"><section class="col"><h2>Цепочка</h2><div id="chain">${chain()}</div></section><section class="col">${info()}</section><section class="col people ">${people()}</section></div>`}
function journal(){return`<h1>Журнал вопросов и решений</h1><div class="scroll"><table><thead><tr><th>Дата</th><th>Вопрос</th><th>Откуда</th><th>Мнения</th><th>Решение мозга</th><th>Ваше решение</th><th>Совпало</th><th>Состояние</th></tr></thead><tbody>${E.map((x,i)=>{const d=D[i],o=own(i),[c,t]=status(i);
 return`<tr><td>${x.day}</td><td><button class="lnk" type="button" data-e="${i}">${x.short}</button></td><td>${x.from}</td><td>${x.opts.map((t,k)=>[t,OPIN[i].list.filter(a=>a[1]===k).map(a=>a[0])]).filter(a=>a[1].length).map(([t,w])=>`${w.join(', ')}: ${t.toLowerCase()}`).join('<br>')}</td><td>${d.p>5?x.opts[0]:'—'}</td><td>${o?x.opts[o.k]:'ещё нет'}</td><td>${o?`<span class="pill ${o.k?'bad':'ok'}">${o.k?'нет':'да'}</span>`:'—'}</td><td><span class="pill ${c==='done'?'ok':'run'}">${t}</span></td></tr>`}).join('')}</tbody></table></div>`}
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
function route(){const h=location.hash.slice(1),k=/^delo-([1-4])$/.exec(h);sel=null;
 if(k){page='card';e=k[1]-1;if(D[e].p>7)sel=3}else if(['journal','growth','library'].includes(h))page=h;else{page='card';e=2;sel=3}
 render();scrollTo(0,0)}
addEventListener('hashchange',route);
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const q=b.dataset;
 if('e'in q)location.hash='delo-'+(+q.e+1);
 else if(q.go)location.hash=q.go;
 else if('i'in q){sel=+q.i===D[e].p?null:+q.i;render();$(`[data-i="${q.i}"]`).focus()}
 else if('live'in q){sel=null;render()}
 else if('reset'in q){D[e]={p:0};sel=null;render()}
 else if(q.full){shown.add(q.full);render()}
 else if(q.v){const n=cur(),r=m.s[n]||{};sel=n;m.s[n]={...r,v:r.v===q.v?'':q.v};if(q.v==='ok')m.s[n].t='';save();render();if(m.s[n].v==='no')$('#txt').focus()}
 else if(b.id==='pause'){paused=!paused;b.textContent=paused?'Продолжить':'Пауза'}
 else if(b.id==='theme'){const d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;b.textContent=t==='dark'?'Светлый вид':'Тёмный вид'}
 else if(b.id==='copy')copy()});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='miss'){m.miss=t.value;save()}if(t.id==='txt'){const n=cur();sel=n;m.s[n]={...(m.s[n]||{}),t:t.value};save()}});
function copy(){const a=S.map((s,i)=>{const r=m.s[i]||{},t=(r.t||'').trim();return r.v||t?`${i+1}. ${s.t}: ${r.v==='ok'?'верно':'изменить'}${t?' — '+t:''}`:''}).filter(Boolean);
 if(m.miss.trim())a.push('Не хватает: '+m.miss.trim());if(!a.length){$('#cp').textContent='Пометок пока нет.';return}
 const s='Пометки к карточке дела\n'+a.join('\n'),fail=()=>{const f=$('#fallback');f.hidden=false;f.value=s;f.focus();f.select();$('#cp').textContent='Скопируйте текст ниже.'};
 navigator.clipboard?navigator.clipboard.writeText(s).then(()=>{$('#cp').textContent='Скопировано. Вставьте в чат.'},fail):fail()}
$('#miss').value=m.miss;route();
