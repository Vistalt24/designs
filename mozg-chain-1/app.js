'use strict';
const $=s=>document.querySelector(s),KEY='mkchain1',TICK=2600;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let m={miss:'',s:{}};try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.s)m=x}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(_){}};
// p — этап, который идёт сейчас (8 — цепочка пройдена). Цепочка учебная: никого не ждёт
const D=E.map((_,i)=>({p:i===1?0:8}));
let page='journal',e=0,sel=null,paused=false;
function status(i){const d=D[i];return d.p>=8?['done','Цепочка пройдена']:['now','Идёт сама: '+S[d.p].t.toLowerCase()]}
const own=i=>D[i].p>=8?OWN[i]:null;
const cntNo=i=>OPIN[i].no?'есть несогласный':'несогласных нет';
function step(i,n){const o=OWN[i],f=FACT[i][n];
 if(n===3)return{act:ACT[3],out:`Три мнения и общий вывод, ${cntNo(i)}`,rec:f[1]};
 if(n<5)return{act:ACT[n],out:f[0],rec:f[1]};
 if(n===5)return{act:'Мозг принимает учебное решение, как если бы права у него были.',out:'Учебное решение записано',rec:[]};
 if(n===6)return{act:'Прав пока нет, поэтому ничего не отправляется и не меняется.',out:DO[i],rec:[]};
 return{act:'Решение мозга сравнивается с вашим. Если вашего ещё нет, цепочка его не ждёт.',out:!o?'Сравнивать пока не с чем':o.k?'Мозг решил иначе, чем вы':'Мозг решил так же, как вы',rec:[]}}
setInterval(()=>{if(paused)return;const ch=D.map(d=>d.p<8&&!!++d.p);if(page==='journal'?ch.some(Boolean)&&!busy():page==='card'&&ch[e])render()},TICK);
const kv=a=>`<dl class="kv">${a.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>`;
const cur=()=>sel===null?Math.min(D[e].p,7):sel;
function chain(){const d=D[e],c=cur();
 return S.map((s,n)=>{const past=n<d.p,now=n===d.p;
  const t=now?'идёт сейчас':'';
  return`<button type="button" data-i="${n}" class="${past?'past':now?'now':''}" ${n===c?'aria-current="step"':''} ${n>d.p?'disabled':''}><i>${past?'✓':n+1}</i><b>${s.t}</b>${t?`<small>${t}</small>`:''}</button>`}).join('')}
function info(){const x=E[e],d=D[e],n=cur(),s=step(e,n),g=S[n],ok=n<d.p;
 const all=S.slice(0,d.p).flatMap((q,k)=>[[q.t,step(e,k).out],...step(e,k).rec]);
 return`<h2>Информация · ${n+1}. ${g.t}</h2>
 <dl class="flow"><div><dt>Что поступило</dt><dd>${n?step(e,n-1).out:'Сигнал от источника'}</dd></div><div><dt>Обработка</dt><dd>${s.act}</dd></div>
 <div class="res"><dt>${n===4?'Чего ждёт мозг':n===6?'Что сделал бы мозг':'Что получено'}</dt><dd${ok?'':' class="wait"'}>${ok?s.out:'В работе'}</dd></div>${ok?s.rec.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join(''):''}
 <div><dt>Что передаётся дальше</dt><dd${ok?'':' class="wait"'}>${ok?g.pass[0].toUpperCase()+g.pass.slice(1):'Пока ничего'}</dd></div></dl>
 ${n===7&&ok?`<details data-d="all"><summary>Всё дело целиком</summary>${kv(all)}</details>`:''}
 <details data-d="rule"><summary>Правило этапа</summary>${kv([['Правило',g.rule],['Если не вышло',g.back],['Мозгу на будущее',g.learn]])}</details>`}
// Запись об участнике одинакова на всех этапах: роль · время / имя: решение / собственные слова
const say=(role,at,who,b,words,unknown,end)=>`<li class="${end?'end':''}"><span>${role}${at?' · '+at:''}</span><b>${who}${b?': '+b.toLowerCase():''}</b>${words?`<p>${words}</p>`:''}${unknown?`<p class="wait">Не знает: ${unknown[0].toLowerCase()+unknown.slice(1)}</p>`:''}</li>`;
const plus=(t,k)=>{const[h,q]=t.split(':').map(Number),x=h*60+q+k;return`${String(x/60|0).padStart(2,'0')}:${String(x%60).padStart(2,'0')}`};
const list=a=>`<ol class="say">${a.join('')}</ol>`;
function voices(n){const x=E[e],v=OPIN[e],t=SAID[e][n],o=own(e),first=SAID[e][0]?.[0][1]||SAID[e][1]?.[0][1]||v.list[0][4];
 if(n===0)return[t?say('Сообщил',t[0][1],t[0][0],'',t[0][2]):say('Передал',plus(first,-4),x.from,'',''),say('Сделала сама',plus(first,t?1:-3),'Программа','',e===6?'Похоже на дело 001. Завела отдельно, чтобы проверить.':'Такого дела в журнале ещё нет, завела новое.','',1)];
 if(n===5)return[say('Решил за мозг',plus(v.at,2),'Советник',x.opts[0],`Беру свой вывод с этапа «Подготовка».${v.no?` С ним не согласен ${v.no}, это остаётся в деле.`:''}`,'',1)];
 if(n===6)return[say('Сделала сама',plus(v.at,2),'Программа','','Прав пока нет. Действие только записала, не выполняла.','',1)];
 if(n===7&&!t)return[say('Сделала сама',plus(v.at,3),'Программа','',o?'Ваше решение взяла из обычного места.':'Вашего решения ещё нет. Дело закончила, ваше решение допишу, когда оно появится.','',!o),...(o?[say('Решил','','Owner',x.opts[o.k],o.why?o.why+'.':'Причину не указал.','',1)]:[])];
 if(t)return t.map(([w,at,q])=>say(w==='Программа'?'Сделала сама':'Решил один',at,w,'',q,'',1));
 if(n===4)return[say('Решил один',plus(v.at,1),'Советник','',WAIT[e],'',1)];
 const rule=FACT[e][2][1].find(r=>r[0]==='Правило');
 return[say('Сделала сама',plus(first,SAID[e][0]?n:n-3),'Программа','',n===1?'Суть понятна из текста, уточнять не нужно.':rule&&rule[1]!=='нет'?'Правило подошло. Пока идёт обучение, всё равно спрашиваю троих.':'Точного правила нет. Передаю участникам то, что нашла.','',1)]}
function people(){const x=E[e],n=cur(),o=own(e),v=OPIN[e],ok=n<D[e].p;let h;
 if(n===3){h=list(v.list.slice(0,ok?3:1).map(([w,k,t,z,at])=>say('Мнение до обсуждения',at,w,x.opts[k],t,z)));
  h+=ok?`<h3>Что возразили</h3>${v.spor.length?kv(v.spor):'<p class="wait">Возражений не было</p>'}
  <div class="out"><span>Завершил · ${v.at}</span><b>Советник: ${x.opts[0].toLowerCase()}</b><p>${v.why}</p><p>${v.took}</p>${v.no?`<p><strong>Остался при своём:</strong> ${v.no}</p>`:''}</div>`:'<p class="wait">Остальные ещё думают</p>'}
 else h=ok?list(voices(n)):'<p class="wait">Ещё думают</p>';
 if(n===7&&o){const who=f=>v.list.filter(f).map(q=>q[0]).join(', ')||'никто';h+=`<h3>Кто был ближе к вам</h3>${kv([['Решили так же',who(q=>q[1]===o.k)],['Решили иначе',who(q=>q[1]!==o.k)]])}`}
 return`<h2>Участники и решения</h2>${h}`}
function card(){const x=E[e],[c,t]=status(e);
 return`<button class="lnk" type="button" data-go="journal">← Журнал вопросов и решений</button>
 <div class="head"><h1>${x.q}</h1><button class="lnk" type="button" data-reset>Пройти сначала</button></div>
 <div class="state ${c}" role="status"><span>${t} · <b>обучение</b>: мозг ничего не исполняет и никого не ждёт</span>${sel!==null&&sel!==Math.min(D[e].p,7)?'<button class="lnk" type="button" data-live>К текущему этапу</button>':''}</div>
 <div class="three"><section class="col"><h2>Цепочка</h2><div id="chain">${chain()}</div></section><section class="col">${info()}</section><section class="col people ">${people()}</section></div>`}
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
function route(){const h=location.hash.slice(1),k=/^delo-([1-8])$/.exec(h);sel=null;seenNow.clear();ask=null;
 if(k){page='card';e=k[1]-1;if(D[e].p>7)sel=3}else if(['journal','growth','library'].includes(h))page=h;else page='journal'
 render();scrollTo(0,0)}
const side=o=>{$('#menu007').classList.toggle('q4-open',o);$('#burger').setAttribute('aria-expanded',o);(o?$('.fold'):$('#burger')).focus()};
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('#menu007').classList.contains('q4-open'))side(false)});
addEventListener('hashchange',()=>{if($('#menu007').classList.contains('q4-open'))side(false);route()});
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const q=b.dataset;
 if('e'in q)location.hash='delo-'+(+q.e+1);
 else if(q.go)location.hash=q.go;
 else if('i'in q){sel=+q.i===D[e].p?null:+q.i;render();$(`[data-i="${q.i}"]`).focus()}
 else if('live'in q){sel=null;render()}
 else if('reset'in q){D[e]={p:0};sel=null;render()}
 else if(q.v){const n=cur(),r=m.s[n]||{};sel=n;m.s[n]={...r,v:r.v===q.v?'':q.v};if(q.v==='ok')m.s[n].t='';save();render();if(m.s[n].v==='no')$('#txt').focus()}
 else if(b.id==='pause'){paused=!paused;b.textContent=paused?'Продолжить':'Пауза'}
 else if(q.themeSet){document.documentElement.dataset.theme=q.themeSet;document.querySelectorAll('[data-theme-set]').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})}
 else if(b.matches('.fold')){if(innerWidth<=760)side(false);else{const c=$('#menu007').classList.toggle('collapsed');b.title=c?'Развернуть меню':'Свернуть меню';b.setAttribute('aria-label',b.title)}}
 else if(b.matches('.grp')){const o=b.parentElement.classList.toggle('open');b.parentElement.classList.toggle('uopen',o);b.setAttribute('aria-expanded',o)}
 else if(b.id==='burger')side(true)
 else if(b.id==='copy')copy()});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='miss'){m.miss=t.value;save()}if(t.id==='txt'){const n=cur();sel=n;m.s[n]={...(m.s[n]||{}),t:t.value};save()}});
function copy(){const a=S.map((s,i)=>{const r=m.s[i]||{},t=(r.t||'').trim();return r.v||t?`${i+1}. ${s.t}: ${r.v==='ok'?'верно':'изменить'}${t?' — '+t:''}`:''}).filter(Boolean);
 if(m.miss.trim())a.push('Не хватает: '+m.miss.trim());if(!a.length){$('#cp').textContent='Пометок пока нет.';return}
 const s='Пометки к карточке дела\n'+a.join('\n'),fail=()=>{const f=$('#fallback');f.hidden=false;f.value=s;f.focus();f.select();$('#cp').textContent='Скопируйте текст ниже.'};
 navigator.clipboard?navigator.clipboard.writeText(s).then(()=>{$('#cp').textContent='Скопировано. Вставьте в чат.'},fail):fail()}
$('#miss').value=m.miss;addEventListener('DOMContentLoaded',route);
