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
const li=(role,who,h,b,body,end)=>`<li class="${end?'end':''}"><span>${role}${h?' · '+h:''}</span><b>${who}${b?': '+b.toLowerCase():''}</b>${body}</li>`;
function people(){const x=E[e],d=D[e],n=cur(),o=own(e),v=OPIN[e],ok=n<d.p;let h='';
 if(!ok&&n!==3)h='<p class="wait">Ещё думают</p>';
 else if(n===3)h=`<h3>Кто думал</h3><p class="wait">Каждый ответил сам, до того как увидел остальных</p><ol class="say">${v.list.slice(0,ok?3:1).map(([w,k,t,z,at],i)=>li(i?'Продолжил':'Начал',w,at,x.opts[k],`<p>${t}</p><p class="wait">Не знает: ${z[0].toLowerCase()+z.slice(1)}</p>`)).join('')}</ol>${!ok?'<p class="wait">Продолжают работать</p>':`
  <h3>Что возразили</h3>${v.spor.length?kv(v.spor):'<p class="wait">Возражений не было</p>'}
  <div class="out"><span>Завершил · ${v.at} · вывод Советника</span><b>${x.opts[0]}</b><p>${v.why}</p><p>${v.took}</p>${v.no?`<p><strong>Остался при своём:</strong> ${v.no}</p>`:''}</div>`}`;
 else if(n===5)h=`<div class="out"><span>Решил за мозг · Советник</span><b>${x.opts[0]}</b></div><p class="wait">Почему так, видно на этапе «Подготовка». Настоящее решение за вами.</p>`;
 else if(n===6)h='<p>Никто: в обучении мозг ничего не исполняет.</p>';
 else if(n===7){if(!o)h=SAID[e][7]?`<p>${SAID[e][7][0][2]} Сравнивать не с чем.</p>`:'<h3>Ваше решение</h3><p class="wait">Его ещё нет. Когда решите в обычном месте, оно появится здесь само.</p>';
  else{const a=v.list.filter(q=>q[1]===o.k).map(q=>q[0]),z=v.list.filter(q=>q[1]!==o.k).map(q=>q[0]);
   h=`<div class="out"><span>Решил Owner</span><b>${x.opts[o.k]}</b>${o.why?`<p>${o.why}</p>`:''}</div><h3>Кто был ближе к вам</h3>${kv([['Решили так же',a.join(', ')||'никто'],['Решили иначе',z.join(', ')||'никто']])}`}}
 else{const t=SAID[e][n];h=t?`<h3>Кто думал</h3><ol class="say">${t.map(([w,at,q])=>li('Решил сам',w,at,'',`<p>${q}</p>`,1)).join('')}</ol>`:'<p>Всё сделала программа, думать не пришлось.</p>'}
 return`<h2>Участники и решения</h2>${n===0?`<dl class="who"><div><dt>От кого поступило</dt><dd>${x.from}</dd></div></dl>`:''}${h}`}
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
