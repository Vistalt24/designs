'use strict';
const STI={"s-done": "<svg class=\"q-st q-st--ok\" focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M16,2A14,14,0,1,0,30,16,14,14,0,0,0,16,2ZM14,21.5908l-5-5L10.5906,15,14,18.4092,21.41,11l1.5957,1.5859Z\"/><path fill=\"none\" d=\"M14 21.591 9 16.591 10.591 15 14 18.409 21.41 11 23.005 12.585 14 21.591z\" data-icon-path=\"inner-path\"/></svg>", "s-wait": "<svg class=\"q-st q-st--part\" focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M16,2C8.3,2,2,8.3,2,16s6.3,14,14,14s14-6.3,14-14C30,8.3,23.7,2,16,2z M14.9,8h2.2v11h-2.2V8z M16,25\tc-0.8,0-1.5-0.7-1.5-1.5S15.2,22,16,22c0.8,0,1.5,0.7,1.5,1.5S16.8,25,16,25z\"/><path fill=\"none\" d=\"M17.5,23.5c0,0.8-0.7,1.5-1.5,1.5c-0.8,0-1.5-0.7-1.5-1.5S15.2,22,16,22\tC16.8,22,17.5,22.7,17.5,23.5z M17.1,8h-2.2v11h2.2V8z\" data-icon-path=\"inner-path\" opacity=\"0\"/></svg>", "s-err": "<svg class=\"q-st q-st--no\" focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"16\" height=\"16\" fill=\"currentColor\"><path fill=\"none\" d=\"M14.9 7.2H17.1V24.799H14.9z\" data-icon-path=\"inner-path\" transform=\"rotate(-45 16 16)\"/><path d=\"M16,2A13.914,13.914,0,0,0,2,16,13.914,13.914,0,0,0,16,30,13.914,13.914,0,0,0,30,16,13.914,13.914,0,0,0,16,2Zm5.4449,21L9,10.5557,10.5557,9,23,21.4448Z\"/></svg>", "s-skip": "<svg class=\"q-st q-st--na\" focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M8 15H24V17H8z\"/></svg>"},STODO="<svg class=\"q-st q-st--todo\" focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M7.7,4.7a14.7,14.7,0,0,0-3,3.1L6.3,9A13.26,13.26,0,0,1,8.9,6.3Z\"/><path d=\"M4.6,12.3l-1.9-.6A12.51,12.51,0,0,0,2,16H4A11.48,11.48,0,0,1,4.6,12.3Z\"/><path d=\"M2.7,20.4a14.4,14.4,0,0,0,2,3.9l1.6-1.2a12.89,12.89,0,0,1-1.7-3.3Z\"/><path d=\"M7.8,27.3a14.4,14.4,0,0,0,3.9,2l.6-1.9A12.89,12.89,0,0,1,9,25.7Z\"/><path d=\"M11.7,2.7l.6,1.9A11.48,11.48,0,0,1,16,4V2A12.51,12.51,0,0,0,11.7,2.7Z\"/><path d=\"M24.2,27.3a15.18,15.18,0,0,0,3.1-3.1L25.7,23A11.53,11.53,0,0,1,23,25.7Z\"/><path d=\"M27.4,19.7l1.9.6A15.47,15.47,0,0,0,30,16H28A11.48,11.48,0,0,1,27.4,19.7Z\"/><path d=\"M29.2,11.6a14.4,14.4,0,0,0-2-3.9L25.6,8.9a12.89,12.89,0,0,1,1.7,3.3Z\"/><path d=\"M24.1,4.6a14.4,14.4,0,0,0-3.9-2l-.6,1.9a12.89,12.89,0,0,1,3.3,1.7Z\"/><path d=\"M20.3,29.3l-.6-1.9A11.48,11.48,0,0,1,16,28v2A21.42,21.42,0,0,0,20.3,29.3Z\"/></svg>";
const TAGC={'s-done':'green','s-wait':'blue','s-err':'red','s-you':'purple','s-skip':'gray'};
const tag=(c,txt)=>`<span class="cds--tag cds--tag--sm cds--tag--${TAGC[c]||'gray'}"><span class="cds--tag__label">${txt}</span></span>`;
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const KEY='mkbirzhi1';let m={s:{},miss:''};try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.s)m=x}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(_){}};
let page='j',stage=3,e=0,cs=3,part=0,empty=false,flt='all',lflt='all',pv=false;
const L4=r=>LET[r.n]||{st:'none',steps:[],th:[],note:'Повода для письма нет.'};
const OPEN=['draft','exec','late','owner'];
const O5=r=>ORD[r.n],C6=r=>CLS[r.n];
const ob=(T,k)=>{const[i,l,c]=T[empty?'none':k];return tag(c,l)};
const IK={ok:['✓','s-done'],wait:['…','s-wait'],late:['⏰','s-err'],todo:['·','s-skip'],you:['➤','s-you']};
const HSTAGE=[[2,'П1','П2'],[3,'П3','П8'],[4,'П9','П11'],[5,'П12','П16'],[6,'П17','П18']];
const hn=x=>+x.slice(1);
const EVC={'передано':'s-wait','получено':'s-wait','начато':'s-done','напоминание':'s-you','эскалация':'s-err'};
let hv='map';
const CHEV="<svg class=\"cds--select__arrow\" focusable=\"false\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 32 32\" width=\"16\" height=\"16\" fill=\"currentColor\"><path d=\"M16 22 6 12 7.4 10.6 16 19.2 24.6 10.6 26 12z\"/></svg>";
let hflt='all',hsel=null;
const HSTI={ok:STI['s-done'],part:STI['s-wait'],no:STI['s-err']},HLBL={ok:'Есть',part:'Частично',no:'Нет'};
const EVT={'передано':'blue','получено':'cyan','начато':'green','напоминание':'purple','эскалация':'red'};
function logTable(L,showReq){return`<div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt"><thead><tr><th>Время</th>${showReq?'<th>Заявка</th>':''}<th>Переход</th><th>Событие</th><th>Кто</th><th>Что</th></tr></thead><tbody>
 ${L.map(x=>{const h=HAND.find(h=>h[0]===x[2]);return`<tr><td>${x[0]}</td>${showReq?`<td>${x[1]}</td>`:''}<td><b>${x[2]}</b> · ${esc(h[1])} → ${esc(h[2])}</td><td><span class="cds--tag cds--tag--sm cds--tag--${EVT[x[3]]||'gray'}"><span class="cds--tag__label">${x[3]}</span></span></td><td>${esc(x[4])}</td><td class="pre">${esc(x[5])}</td></tr>`}).join('')||'<tr><td colspan="6" class="wait">Передач по этой заявке в примере нет.</td></tr>'}</tbody></table></div>`}
function handoffs(){
 const cnt=k=>HAND.filter(h=>h[8][0]===k).length,show=h=>hflt==='all'||h[8][0]===hflt;
 const tabs=`<div class="cds--tabs q-htabs"><div class="cds--tab--list" role="tablist" aria-label="Разделы">${[['map','Карта переходов'],['log','Общий журнал передач']].map(([k,t])=>`<button type="button" role="tab" data-hv="${k}" aria-selected="${hv===k}" tabindex="${hv===k?0:-1}" class="cds--tabs__nav-item cds--tabs__nav-link${hv===k?' cds--tabs__nav-item--selected':''}"><div class="cds--tabs__nav-item-label-wrapper"><span class="cds--tabs__nav-item-label">${t}</span></div></button>`).join('')}</div></div>`;
 const head=`<h1>Управление заказами</h1><p class="q-sub">Вся цепочка от биржи до архива: ${HAND.length} переходов. Ни один не зависит от памяти исполнителя: передачу, уведомление и контроль делает программа, журнал общий.</p>${tabs}`;
 if(hv==='log')return head+`<section class="q-hjournal cds--tile"><h2>Общий журнал передач</h2><p class="hint">Пример: каждая передача — три отметки (передано → получено → начато); задержки сами дают напоминание и эскалацию. Новые сверху.</p>${logTable(HLOG,true)}</section>`;
 const legend=`<div class="q-hlegend" role="group" aria-label="Фильтр по состоянию">${[['all','Все',HAND.length],['ok','Есть',cnt('ok')],['part','Частично',cnt('part')],['no','Нет',cnt('no')]].map(([k,t,c])=>`<button type="button" class="q-hleg" data-hflt="${k}" aria-pressed="${hflt===k}">${k==='all'?'':HSTI[k]}${t} <strong>${c}</strong></button>`).join('')}</div>`;
 const grid=`<div class="q-hgrid">${HSTAGE.map(([n,a,b])=>`<article class="q-hstage"><div class="q-hstage-h"><span>Этап ${n}</span><h3>${STAGES[n-1].t}</h3></div>${HAND.filter(h=>hn(h[0])>=hn(a)&&hn(h[0])<=hn(b)).map(h=>`<button type="button" class="q-hrow${show(h)?'':' dim'}" data-hsel="${h[0]}" aria-current="${hsel===h[0]}" title="${esc(HLBL[h[8][0]]+': '+h[8][1])}"><span class="q-hid">${h[0]}</span><span class="q-htx">${esc(h[1])} → ${esc(h[2])}</span><span class="q-hmk" role="img" aria-label="${HLBL[h[8][0]]}">${HSTI[h[8][0]]}</span></button>`).join('')}</article>`).join('')}</div>`;
 const rows=HAND.map(h=>`<tr id="hp-${h[0]}" class="${hsel===h[0]?'q-hl':''}"${show(h)?'':' hidden'}><td><b>${h[0]}</b></td><td><b>${esc(h[3])}</b> → <b>${esc(h[4])}</b></td><td>${esc(h[5])}</td><td>${esc(h[6])}</td><td>Задание в очереди исполнителя<span class="pre">сейчас: ${esc(h[7])}</span></td><td>30 мин — повтор + дежурный · 2 ч — дежурный берёт/переназначает · ещё 2 ч — Owner</td><td><span class="q-hstate q-hstate--${h[8][0]}">${HSTI[h[8][0]]}${HLBL[h[8][0]]}</span><span class="pre">${esc(h[8][1])}</span></td></tr>`).join('');
 const sel=`<div class="cds--select cds--select--inline q-hsel"><label for="hsel" class="cds--label">Показать</label><div class="cds--select-input__wrapper"><select id="hsel" class="cds--select-input">${[['all','Все переходы'],['ok','Есть'],['part','Частично'],['no','Нет']].map(([k,t])=>`<option value="${k}"${hflt===k?' selected':''}>${t}</option>`).join('')}</select>${CHEV}</div></div>`;
 return head+`<div class="rules q-hrules">${HRULE.map(([t,d])=>`<div class="cds--tile"><b>${t}</b><p>${d}</p></div>`).join('')}</div>
 <div class="q-hsec"><h2>Карта переходов</h2>${legend}</div>${grid}
 <p class="hint">Состояние на исходном снимке: проверено Наумом по коду main 97bb8276, 15.12 (пункт 1.7). После выкладки 1.12 и 1.14 (15.12, 20:57 UTC) часть переходов уже работает — данные макета ещё не обновлены.</p>
 <section class="q-htable"><div class="q-htable-h"><h2>Переходы</h2>${sel}</div><div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt q-hand"><thead><tr><th>№</th><th>Кто заканчивает → кто начинает</th><th>Повод</th><th>Что передаётся само</th><th>Как узнаёт следующий</th><th>Если не начал</th><th>Сейчас в Quartet 4</th></tr></thead><tbody>${rows}</tbody></table></div></section>${realSec()}`}
function realSec(){if(typeof HREAL==='undefined')return'';return`<section class="q-htable q-hreal"><div class="q-htable-h"><h2>Реальные механизмы передачи</h2></div><p class="hint">Таблица выше — образец. Здесь — только то, что реально есть в Quartet 4 (код main, 16.12); если механизма нет — «Механизм отсутствует». Шаги — по журналу предзаказа, от письма до решения Owner. Под каждым — пункт плана 043, который его закрывает; проверка всей цепочки вживую — пункт 1.13.</p><div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt q-hand"><thead><tr><th>№</th><th>Откуда → Куда</th><th>Что передаётся автоматически</th><th>Механизм передачи</th><th>Сейчас в Quartet 4</th><th>Как проверить</th></tr></thead><tbody>${HREAL.map(h=>`<tr id="hr-${h[0]}"><td><b>${h[0]}</b></td><td><b>${esc(h[1])}</b> → <b>${esc(h[2])}</b><span class="pre">журнал: ${esc(h[7]||'—')}</span></td><td>${esc(h[3])}</td><td>${h[4]==='Механизм отсутствует'?'<b>Механизм отсутствует</b>':esc(h[4])}</td><td><span class="q-hstate q-hstate--${h[5][0]}">${HSTI[h[5][0]]}${esc(h[5][1])}</span><span class="pre">${esc(h[6])}</span>${(typeof HPLAN!=='undefined'&&HPLAN[h[0]])?`<span class="pre"><b>План 043:</b> ${esc(HPLAN[h[0]])}</span>`:''}</td><td>${esc((typeof HCHECK!=='undefined'&&HCHECK[h[0]])||'—')}</td></tr>`).join('')}</tbody></table></div></section>${chiefSec()}`}
function chiefSec(){if(typeof HCHIEF==='undefined')return'';return`<section class="q-htable q-hreal"><div class="q-htable-h"><h2>Главный архитектор: правила</h2></div><p class="hint">Кто получает новую заявку из Конструктора и кто его заменяет. Сверено с кодом Quartet 4, 16.12; ничего не менялось.</p><div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt q-hand"><thead><tr><th>№</th><th>Правило</th><th>Что уже есть</th><th>Чего не хватает</th><th>Сейчас в Quartet 4</th><th>Как проверить</th></tr></thead><tbody>${HCHIEF.map(h=>`<tr id="hc-${h[0]}"><td><b>${h[0]}</b></td><td>${esc(h[1])}</td><td>${esc(h[2])}</td><td>${esc(h[3])}</td><td><span class="q-hstate q-hstate--${h[4][0]}">${HSTI[h[4][0]]}${esc(h[4][1])}</span>${(typeof HPLAN!=='undefined'&&HPLAN[h[0]])?`<span class="pre"><b>План 043:</b> ${esc(HPLAN[h[0]])}</span>`:''}</td><td>${esc((typeof HCHECK!=='undefined'&&HCHECK[h[0]])||'—')}</td></tr>`).join('')}</tbody></table></div></section>`}
function rulesBox(R){return`<div class="rules">${R.map(([h,t])=>`<div class="cds--tile"><b>${h}</b><p>${t}</p></div>`).join('')}</div>`}
function ordTable(){const L=REQ.map((r,i)=>[r,i,O5(r)]).filter(x=>x[2]);
 return rulesBox(ORULES)+`<div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt"><thead><tr><th>Заказ</th><th>Сумма</th><th>Начат</th><th>Срок сдачи</th><th>Ведёт</th><th>Шаги</th><th>Сейчас</th><th>Состояние</th></tr></thead><tbody>
 ${L.map(([r,i,o])=>{const d=o.steps.filter(x=>x[0]==='ok').length;return`<tr data-rowc="${i+1}-5" class="${(o.st==='risk'||o.st==='wait')&&!empty?'attn':''}"><td><button class="lnk cds--link" type="button" data-ec="${i+1}-5">${r.n}</button><span class="pre">${esc(r.t)}</span></td>
 <td>${empty?'—':o.sum}</td><td>${empty?'—':o.start}</td><td>${empty?'—':o.due}</td><td>${empty?'—':o.exe}</td>
 <td><span class="bar"><i style="width:${empty?0:Math.round(100*d/o.steps.length)}%"></i></span><span class="pre">${empty?'—':d+' из '+o.steps.length}</span></td><td>${empty?'—':esc(o.now)}</td><td>${ob(OST,o.st)}</td></tr>`}).join('')}</tbody></table></div>
 <p class="hint">Вся строка открывает выполнение в карточке заказа. Заказ появляется здесь сам, когда заказчик согласился (этап 4).</p>`}
function clsTable(){const L=REQ.map((r,i)=>[r,i,C6(r)]).filter(x=>x[2]);
 const H=['Принят','Оплата','Отзывы','Доступы','Итоги'];
 return rulesBox(CRULES)+`<div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt"><thead><tr><th>Заказ</th><th>Принят заказчиком</th>${H.slice(1).map(h=>`<th class="c">${h}</th>`).join('')}<th>Состояние</th></tr></thead><tbody>
 ${L.map(([r,i,c])=>`<tr data-rowc="${i+1}-6" class="${c.st==='late'&&!empty?'attn':''}"><td><button class="lnk cds--link" type="button" data-ec="${i+1}-6">${r.n}</button><span class="pre">${esc(r.t)}</span></td><td>${empty?'—':c.acc}</td>
 ${c.items.slice(1).map(x=>{const[g,cl]=IK[empty?'todo':x[0]];return`<td class="c"><span class="badge ${cl}" title="${esc(x[1]+': '+x[4])}">${g}</span></td>`}).join('')}<td>${ob(CST,c.st)}${c.arch&&!empty?`<span class="pre">${c.arch}</span>`:''}</td></tr>`).join('')}</tbody></table></div>
 <p class="hint">Заказ появляется здесь сам, когда заказчик принял работу. В архив — только когда все пять пунктов закрыты.</p>`}
function mid5(r){const o=O5(r),s=STAGES[4];if(!o)return`<h3>5. Выполнение · ${r.n}</h3>${subs(s)}<p class="hint">Заказа нет: заказчик ещё не согласился (этап 4). План работ появится сам после согласия.</p>`;
 if(empty)return`<h3>5. Выполнение · ${r.n}</h3>${subs(s)}<p class="wait">—</p>`;
 const d=o.steps.filter(x=>x[0]==='ok').length;
 return`<h3>5. Выполнение · ${r.n}</h3><div class="task ${o.st==='risk'||o.st==='wait'?'late':''}"><div class="row2"><b>Заказ</b>${ob(OST,o.st)}</div>
 <dl class="kv"><dt>Сумма</dt><dd>${o.sum}</dd><dt>Начат</dt><dd>${o.start}</dd><dt>Срок сдачи</dt><dd>${o.due}</dd><dt>Ведёт</dt><dd>${o.exe}</dd><dt>Сейчас</dt><dd>${esc(o.now)}</dd></dl>
 ${o.block?`<p class="esc">${esc(o.block)}</p><div class="row2"><a class="btn" href="#c-${e+1}-4">Переписка (этап 4)</a></div>`:''}</div>
 <p class="wait">План работ — ${d} из ${o.steps.length} шагов · из предварительного плана (блок 6)</p>
 <ol class="plan">${o.steps.map(([k,t,w,dl,c],j)=>`<li class="${k}"><span class="badge ${IK[k][1]}">${k==='ok'?'✓':j+1}</span><div><b>${esc(t)}</b><small>${w} · срок ${dl} · ${esc(c)}</small></div></li>`).join('')}</ol>
 ${o.st==='given'?`<p class="hint">Сдано → этап 6 «Закрытие заказа».</p>`:''}`}
function mid6(r){const c=C6(r),s=STAGES[5];if(!c)return`<h3>6. Закрытие · ${r.n}</h3>${subs(s)}<p class="hint">Заказ ещё не сдан — закрытие начнётся само, когда заказчик примет работу.</p>`;
 if(empty)return`<h3>6. Закрытие · ${r.n}</h3>${subs(s)}<p class="wait">—</p>`;
 return`<h3>6. Закрытие · ${r.n}</h3><div class="task ${c.st==='late'?'late':''}"><div class="row2"><b>Закрытие заказа</b>${ob(CST,c.st)}</div>
 <ol class="plan">${c.items.map(([k,t,w,dl,n])=>`<li class="${k}"><span class="badge ${IK[k][1]}">${IK[k][0]}</span><div><b>${esc(t)}</b><small>${w} · ${dl} · ${esc(n)}</small></div></li>`).join('')}</ol>
 ${c.st==='late'?'<div class="row2"><button class="btn primary" type="button" data-send>Отправить наш отзыв</button></div>':''}</div>
 <p class="wait">Итог заказа: план и факт</p><dl class="kv">${c.fact.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl>${c.arch?`<p class="hint">${c.arch}. Все материалы и переписка остаются в карточке.</p>`:''}`}
const lb=k=>{const[i,l,c]=LST[empty?'none':k];return tag(c,l)};
const att=r=>r.junk||r.kon.some(k=>k[0]==='no'||(k[0]==='part'&&k[1].startsWith('ждёт')))||r.b.includes('no');
const waitsOwner=r=>r.b.every(v=>v==='ok')&&!/^Решение Owner/.test(r.now);
const st=k=>ST[empty&&k!=='na'?'todo':k]||ST.todo;
const cell=(k,title)=>{const[i,l,c]=st(k);const ic=(k==='todo'||(empty&&k!=='na'))?STODO:STI[c]||STODO;return`<span class="q-cell" role="img" title="${esc((title?title+': ':'')+l)}" aria-label="${esc((title?title+': ':'')+l)}">${ic}</span>`};
const legend=()=>`<p class="legend">${['ok','part','no','na'].map(k=>`<span>${STI[ST[k][2]]} ${ST[k][1]}</span>`).join('')}</p>`;
// сводка этапа для переключателя
function stageSum(n){if(empty)return'—';
 if(n===1){const ok=EX.filter(x=>CONN[x].every(v=>v==='ok'||v==='na')).length;return`${ok} из ${EX.length} готовы`}
 if(n===2){const ok=EX.filter(x=>RECV[x][4]==='ok').length;return`${ok} из ${EX.length} передают`}
 if(n===3){const you=REQ.filter(waitsOwner).length,bad=REQ.filter(att).length;return`${REQ.length} заявок · ${bad} требуют внимания${you?' · '+you+' ждут вас':''}`}
 if(n===4){const L=REQ.map(L4),o=L.filter(x=>OPEN.includes(x.st)).length,late=L.filter(x=>x.st==='late').length,you=L.filter(x=>x.st==='owner').length;return`${o} писем ждут · ${late} просрочено${you?' · '+you+' ждёт вас':''}`}
 if(n===5){const L=REQ.map(O5).filter(Boolean),w=L.filter(o=>o.st!=='given').length,rk=L.filter(o=>o.st==='risk'||o.st==='wait').length;return`${w} в работе · ${rk} требуют внимания`}
 if(n===6){const L=REQ.map(C6).filter(Boolean),o=L.filter(c=>c.st!=='done').length,lt=L.filter(c=>c.st==='late').length,d=L.filter(c=>c.st==='done').length;return`${o} закрывается · ${lt} просрочено · ${d} в архиве`}
 return'заглушка'}
const switcher=()=>`<div class="cds--tabs cds--tabs--contained q-stages"><div class="cds--tab--list" role="tablist" aria-label="Этапы">${STAGES.map(s=>`<button type="button" role="tab" data-stage="${s.n}" aria-selected="${s.n===stage}" tabindex="${s.n===stage?0:-1}" class="cds--tabs__nav-item cds--tabs__nav-link${s.n===stage?' cds--tabs__nav-item--selected':''}${s.stub?' q-stub':''}"><div class="cds--tabs__nav-item-label-wrapper"><span class="cds--tabs__nav-item-label">${s.n}. ${s.t}</span></div><div class="cds--tabs__nav-item-secondary-label">${stageSum(s.n)}</div></button>`).join('')}</div></div>`;
const subs=s=>`<p class="subs">${s.sub.map(x=>`<span>${esc(x)}</span>`).join('')}</p>`;
function exTable(cols,data,note){return`<div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt"><thead><tr><th>Биржа</th>${cols.map(c=>`<th class="c">${c}</th>`).join('')}${note?'<th>Что не так</th>':''}</tr></thead><tbody>${EX.map(x=>`<tr><td><b>${x}</b></td>${data[x].map((v,i)=>`<td class="c">${cell(v,x+' · '+cols[i])}</td>`).join('')}${note?`<td class="pre">${empty?'—':esc(note[x])}</td>`:''}</tr>`).join('')}</tbody></table></div>`}
const stub=s=>`<div class="stubbox cds--tile"><b>${s.n}. ${s.t}</b><p>Этап-заглушка: содержание Owner обдумает и даст позже.</p></div>`;
const blocks=r=>`<span class="blk">${BLK.slice(0,6).map((b,i)=>`<i class="${st(r.b[i])[2]}" title="Блок ${b[0]} · ${b[1]}: ${st(r.b[i])[1]}">${b[0]}</i>`).join('')}</span>`;
const konDots=r=>`<span class="blk">${KON.map((k,i)=>`<i class="${st(r.kon[i][0])[2]}" title="${k}: ${st(r.kon[i][0])[1]}">${i+1}</i>`).join('')}</span>`;
function reqTable(){const L=REQ.map((r,i)=>[r,i]).filter(([r])=>flt==='all'||(flt==='att'?att(r):waitsOwner(r)));
 const chip=(k,t,c)=>`<button type="button" role="tab" data-flt="${k}" aria-selected="${flt===k}" class="cds--content-switcher-btn${flt===k?' cds--content-switcher--selected':''}"><span class="cds--content-switcher__label">${t} · ${c}</span></button>`;
 return`<div class="cds--content-switcher cds--content-switcher--md q-switch" role="tablist">${chip('all','Все',REQ.length)}${chip('att','Требуют внимания',REQ.filter(att).length)}${chip('you','Ждут вашего решения',REQ.filter(waitsOwner).length)}</div><div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt"><thead><tr><th>Заявка</th><th>Биржа · источник</th><th>Навигатор</th><th>Конструктор<br><small>5 точек</small></th><th>Блоки 1–6</th>${BLK.slice(6).map(b=>`<th class="c">${b[0]}<br><small>${b[1]}</small></th>`).join('')}<th>Где сейчас</th></tr></thead><tbody>
 ${L.length?'':'<tr><td colspan="11" class="wait">Таких заявок нет.</td></tr>'}${L.map(([r,i])=>`<tr data-row="${i}" class="${att(r)&&!empty?'attn':''}"><td><button class="lnk cds--link" type="button" data-e="${i}">${r.n}</button><span class="pre">${esc(r.t)}</span></td>
 <td>${r.ex}<span class="pre">${r.src}</span></td>
 <td>${empty?'—':r.manual?`<span class="pre">Навигатор не участвует: добавлена вручную, ${r.at}</span>`:`${r.by}<span class="pre">${r.at}</span><span class="pre">${r.auto?'передана в Конструктор сама':'<span class="err">не передана сама</span>'}</span>`}</td>
 <td>${konDots(r)}</td><td>${blocks(r)}</td>
 ${r.b.slice(6).map((v,k)=>`<td class="c">${cell(v,BLK[6+k][1])}</td>`).join('')}
 <td class="jact">${empty?'—':esc(r.now)}</td></tr>`).join('')}</tbody></table></div>
 <p class="hint">Вся строка открывает карточку заявки. Решение здесь не принимается — только в самом предзаказе.</p>`}
function letTable(){const all=REQ.map((r,i)=>[r,i,L4(r)]);
 const pick={all:()=>true,late:x=>x[2].st==='late',you:x=>x[2].st==='owner',exec:x=>['draft','exec'].includes(x[2].st)};
 const L=all.filter(pick[lflt]),chip=(k,t)=>`<button type="button" role="tab" data-lflt="${k}" aria-selected="${lflt===k}" class="cds--content-switcher-btn${lflt===k?' cds--content-switcher--selected':''}"><span class="cds--content-switcher__label">${t} · ${all.filter(pick[k]).length}</span></button>`;
 return`<div class="rules">${RULES.map(([h,t])=>`<div class="cds--tile"><b>${h}</b><p>${t}</p></div>`).join('')}</div>
 <div class="cds--content-switcher cds--content-switcher--md q-switch" role="tablist">${chip('all','Все')}${chip('late','Срок прошёл')}${chip('you','Ждут вашей отправки')}${chip('exec','У исполнителей')}</div>
 <div class="jscroll cds--data-table-content"><table class="cds--data-table cds--data-table--md jt"><thead><tr><th>Заявка</th><th>Повод</th><th>Кто готовит</th><th>Ждёт с</th><th>Срок</th><th>Письмо</th><th class="c">Сообщений</th></tr></thead><tbody>
 ${L.map(([r,i,l])=>`<tr data-row4="${i}" class="${l.st==='late'&&!empty?'attn':''}"><td><button class="lnk cds--link" type="button" data-e4="${i}">${r.n}</button><span class="pre">${esc(r.t)}</span></td>
 <td>${empty||!l.why?'—':esc(WHY[l.why])}</td><td>${empty?'—':esc(l.exe||'—')}</td><td>${empty?'—':l.since||'—'}</td><td>${empty?'—':l.due||'—'}</td>
 <td>${lb(l.st)}${l.st==='late'&&!empty?`<span class="pre err">${esc(l.esc)}</span>`:''}</td><td class="c">${empty?'—':l.th.filter(m=>m[0]!=='draft').length}</td></tr>`).join('')}</tbody></table></div>
 <p class="hint">Вся строка открывает переписку в карточке заявки. Отправляет письма только Owner; черновик и правки — исполнитель предзаказа.</p>`}
function journal(){const s=STAGES[stage-1];let body;
 if(s.stub)body=stub(s);
 else if(stage===1)body=exTable(CONN_COLS,CONN,CONN_NOTE)+`<p class="hint">1.3 Уведомления о новых заказах по направлениям — в Quartet 4 пока не отслеживаются.</p>`+legend();
 else if(stage===2)body=exTable(RECV_COLS,RECV,RECV_NOTE)+`<p class="hint">2.5–2.6: каждая заявка регистрируется в едином реестре и проверяется на дубли до передачи. Дубль не создаёт новой строки в «Предзаказе».</p>`+legend();
 else if(stage===4)body=letTable();
 else if(stage===5)body=ordTable();
 else if(stage===6)body=clsTable();
 else body=reqTable()+legend();
 return`<div class="head"><h1>Управление заказами</h1></div>${switcher()}<section class="jp"><h2>${s.n}. ${s.t}</h2>${s.sub?subs(s):''}${body}</section>`}
// ---- карточка заявки
function cardStageState(r,n){if(n===1)return CONN[r.ex].includes('no')?'part':'ok';if(n===2)return r.junk?'no':r.auto?'ok':'no';if(n===3)return /^Решение Owner/.test(r.now)?'ok':waitsOwner(r)?'you':'now';
 if(n===5){const o=O5(r);return !o?'stub':o.st==='given'?'ok':o.st==='risk'||o.st==='wait'?'no':'now'}
 if(n===6){const c=C6(r);return !c?'stub':c.st==='done'?'ok':c.st==='late'?'no':'now'}
 if(n===4){const k=L4(r).st;return k==='done'?'ok':k==='owner'?'you4':k==='late'?'no':k==='none'?'stub':'now'}return'stub'}
function chain(r){return`<div id="chain">${STAGES.map(s=>{const k=cardStageState(r,s.n),cls=k==='ok'?'past':k==='stub'?'':k==='you'||k==='you4'?'you':k==='no'?'now err':'now';
 const sm=k==='you4'?'ждёт вашей отправки':k==='no'&&s.n===4?'срок письма прошёл':k==='stub'&&s.n===4?'повода нет':k==='ok'&&s.n===4?'закрыто ответом':k==='now'&&s.n===4?'письмо готовится':k==='ok'?'пройден':k==='part'?'пройден, есть замечания':k==='no'?'сбой':k==='you'?'ждёт вас в предзаказе':k==='now'?'идёт сейчас':'заглушка';
 return`<button type="button" class="${cls}" data-cs="${s.n}" ${s.n===cs?'aria-current="true"':''}><i>${k==='ok'?'✓':s.n}</i><b>${s.t}</b><small>${empty?'—':s.n===5?(O5(r)?OST[O5(r).st][1]:'заказа нет'):s.n===6?(C6(r)?CST[C6(r).st][1]:'ещё не сдан'):sm}</small></button>`}).join('')}</div>`}
function mid4(r){const l=L4(r),s=STAGES[3];
 if(empty)return`<h3>4. Переписка · ${r.n}</h3>${subs(s)}<p class="wait">—</p>`;
 const task=l.st==='none'?`<p class="hint">${esc(l.note)}</p>`:`<div class="task ${l.st==='late'?'late':l.st==='owner'?'you':''}"><div class="row2"><b>Нужно письмо</b>${lb(l.st)}</div>
 <dl class="kv"><dt>Повод</dt><dd>${esc(WHY[l.why]||'—')}</dd><dt>Кто готовит</dt><dd>${esc(l.exe)} · уведомлён в очереди заданий</dd><dt>Ждёт с</dt><dd>${l.since}</dd><dt>Срок</dt><dd>${l.due}</dd></dl>
 <ol class="steps">${l.steps.map(([k,t,w])=>`<li class="${k}"><b>${t}</b>${esc(w)}</li>`).join('')}</ol>
 ${l.esc&&l.st==='late'?`<p class="esc">${esc(l.esc)}</p>`:''}${l.next?`<p class="hint">${esc(l.next)}</p>`:''}
 <div class="row2">${l.st==='owner'?'<button class="btn primary" type="button" data-send>Отправить заказчику</button><button class="btn" type="button" data-fix>Вернуть исполнителю</button>':OPEN.includes(l.st)?'<button class="btn" type="button" data-fix>Открыть черновик</button>':''}</div></div>`;
 const th=l.th.length?`<p class="wait">Вся переписка с заказчиком — от первого отклика до закрытия</p><div class="thread">${l.th.map(([k,w,t,x])=>`<div class="msg ${k}"><small>${esc(w)} · ${t}${k==='draft'?' · не отправлено':''}</small>${esc(x)}</div>`).join('')}</div>`:'<p class="wait">Переписки ещё нет.</p>';
 const p=`<p><button class="lnk cds--link" type="button" data-pv>${pv?'Скрыть':'Показать'}, как это видно в предзаказе</button></p>${pv?`<div class="pv"><b>Предзаказ ${r.n} · вкладки «Переписка» больше нет</b>${OPEN.includes(l.st)?`<div class="bn">По заявке ждёт письмо от ${esc(l.exe)} — срок ${l.due}. <a href="#c-${e+1}-4">Перейти в «Управление заказами»</a></div>`:''}<p class="hint">Переписка — только для чтения (тот же источник, без копии):</p><div class="thread ro">${l.th.filter(m=>m[0]!=='draft').map(([k,w,t,x])=>`<div class="msg ${k}"><small>${esc(w)} · ${t}</small>${esc(x)}</div>`).join('')||'<p class="wait">Переписки ещё нет.</p>'}</div></div>`:''}`;
 return`<h3>4. Переписка · ${r.n}</h3>${task}${th}${p}`}
function mid(r){const s=STAGES[cs-1];if(cs===4)return mid4(r);if(cs===5)return mid5(r);if(cs===6)return mid6(r);if(s.stub)return stub(s);
 if(cs===1)return`<h3>1. Подключение · ${r.ex}</h3>${subs(s)}<dl class="kv">${CONN_COLS.map((c,i)=>`<dt>${c}</dt><dd>${cell(CONN[r.ex][i])} ${st(CONN[r.ex][i])[1]}</dd>`).join('')}<dt>Что не так</dt><dd>${empty?'—':esc(CONN_NOTE[r.ex])}</dd></dl>`;
 if(cs===2)return`<h3>2. Получение · ${r.n}</h3>${subs(s)}${r.junk&&!empty?'<p class="state err">Это не заявка: служебное письмо биржи записано как заявка. Его надо убрать из потока, а фильтр почты — поправить.</p>':''}<dl class="kv"><dt>Канал</dt><dd>${r.src}</dd><dt>Кто обработал</dt><dd>${empty?'—':r.by}</dd><dt>Поступила</dt><dd>${empty?'—':r.at}</dd><dt>Единый реестр</dt><dd>${cell(empty?'todo':'ok')} записана как ${r.n}</dd><dt>Проверка на дубли</dt><dd>${cell(empty?'todo':'ok')} дубликатов нет</dd><dt>Передача в «Предзаказ»</dt><dd>${cell(r.auto?'ok':'no')} ${r.auto?'автоматически':'не прошла — ждёт Навигатор'}</dd></dl>`;
 const parts=['3.1 Навигатор','3.2 Конструктор','3.3 Блоки предзаказа'];
 const sw=`<nav class="seg" aria-label="Части предзаказа">${parts.map((p,i)=>`<button type="button" data-part="${i}" aria-pressed="${i===part}">${p}</button>`).join('')}</nav>`;
 let b;
 if(part===0&&r.manual)b=`<p class="hint">Заявка добавлена вручную (Owner, ${r.at}) — Навигатор и Конструктор её не проходят.</p>`;
 else if(part===0)b=`<dl class="kv"><dt>Заявка</dt><dd>${r.n} · ${esc(r.t)}</dd><dt>Источник поступления</dt><dd>${r.ex} · ${r.src}</dd><dt>Кто обработал</dt><dd>${empty?'—':r.by}</dd><dt>Дата и время прохождения</dt><dd>${empty?'—':r.at}</dd><dt>Передана в Конструктор сама</dt><dd>${cell(r.auto?'ok':'no')} ${r.auto?'да':'нет'}</dd></dl>`;
 else if(part===1)b=`<p class="hint">Пять контрольных точек. Содержание Конструктора — в самом Конструкторе.</p><ol class="say">${KON.map((k,i)=>`<li class="${r.kon[i][0]==='ok'&&!empty?'end':''}"><span>${i+1}. ${k}</span><p>${cell(r.kon[i][0])} ${empty?'—':esc(r.kon[i][1])}</p></li>`).join('')}</ol>`;
 else b=`<p class="hint">Блоки 1–6 — автоматическая обработка, только отметка прохождения.</p><p class="seq">${BLK.map((x,i)=>`<span class="${st(r.b[i])[2]}">${x[0]} ${st(r.b[i])[0]}</span>`).join('')}</p>`;
 return`<h3>3. Предзаказ · ${r.n}</h3>${sw}${b}`}
function right(r){const ready=r.b.every(v=>v==='ok')&&!empty;
 return`<h3>Мнения и заключения</h3><div class="who">${BLK.slice(6).map((b,k)=>{const v=r.b[6+k];return`<div class="rb"><span>Блок ${b[0]}</span><b>${b[1]}</b><p>${cell(v)} ${st(v)[1]==='Работает'?'Готово':st(v)[1]==='Ещё не дошло'?'Ещё не готово':st(v)[1]}</p>${v==='ok'&&!empty&&k>0?`<button class="lnk cds--link" type="button" data-read="${k}">Прочитать</button>`:''}</div>`}).join('')}</div>
 <div class="act"><p class="${ready?'':'wait'}">${ready?'Все блоки готовы. Решение — в самом предзаказе, после чтения материалов.':'Решение Owner здесь не принимается.'}</p><button class="btn ${ready?'primary':''}" type="button" data-open>Открыть предзаказ ${r.n}</button></div>`}
function card(){const r=REQ[e];return`<p><button class="lnk cds--link" type="button" data-go="j">← Журнал</button></p><div class="head"><h1>${r.n} · ${esc(r.t)}</h1></div>
 <div class="state ${att(r)?'err':waitsOwner(r)?'you':''}">${empty?'—':esc(r.now)}</div>
 <div class="three"><section class="col">${chain(r)}</section><section class="col">${mid(r)}</section><section class="col people">${right(r)}</section></div>
 <section class="jp"><h2>Передачи по заявке ${r.n}</h2>${logTable(HLOG.filter(x=>x[1]===r.n),false)}<p class="hint"><a href="#h">Все переходы цепочки</a></p></section>`}
function render(){if(page==='c'){location.replace('../birzhi-perepiska/'+location.hash);return}$('#app').innerHTML=page==='j'?journal():page==='h'?handoffs():card();
 document.querySelectorAll('.cds--header__menu-item').forEach(a=>{const on=a.dataset.p===page;a.classList.toggle('cds--header__menu-item--current',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $('#empty').setAttribute('aria-pressed',empty);const ov=$('#oldview');if(ov)ov.href='../birzhi-perepiska/'+(page==='h'?(hv==='log'?'#h-log':'#h'):'#j-'+stage);$('#empty').textContent=empty?'Показать пример состояний':'Показать пустую структуру';notes()}
function route(){const h=location.hash.slice(1),c=/^c-(\d+)(?:-(\d)(p)?)?$/.exec(h),j=/^j-(\d)$/.exec(h);
 if(h==='h'||h==='h-log'||h.startsWith('hp-')){page='h';hv=h==='h-log'?'log':'map';render();if(h.startsWith('hp-')){const t=document.getElementById(h);t&&t.scrollIntoView();t&&t.classList.add('hl')}return}
 if(c&&REQ[c[1]-1]){page='c';e=c[1]-1;cs=c[2]?+c[2]:REQ[e].junk?2:3;part=0;pv=!!c[3]}else{page='j';if(j&&+j[1]>=1&&+j[1]<=6)stage=+j[1]}render();scrollTo(0,0)}
// пометки к макету: по виду страницы
const where=()=>page==='h'?'Передачи · '+(hv==='log'?'журнал':'карта'):page==='j'?'Журнал · этап '+stage:'Карточка · этап '+cs+(cs===3?' · '+['3.1','3.2','3.3'][part]:'');
function notes(){const k=where(),r=m.s[k]||{};$('#nt').textContent=k;document.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',r.v===b.dataset.v));$('#txt').hidden=!(r.v==='no'||r.t);if(document.activeElement!==$('#txt'))$('#txt').value=r.t||''}
const side=o=>{const n=$('#sidenav');n&&n.classList.toggle('cds--side-nav--expanded',o);const b=$('#burger');b&&b.setAttribute('aria-expanded',o)};
function setTheme(t){document.body.classList.toggle('cds--g100',t==='dark');document.body.classList.toggle('cds--white',t!=='dark');document.querySelectorAll('[data-theme-set]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.themeSet===t));try{localStorage.setItem('mkbirzhi-carbon-theme',t)}catch(_){}}
try{setTheme(localStorage.getItem('mkbirzhi-carbon-theme')||'light')}catch(_){setTheme('light')}
addEventListener('hashchange',()=>{if(narrow.matches)side(false);route()});
document.addEventListener('click',ev=>{if(ev.target.closest('button,a,dialog'))return;const t=ev.target.closest('tr[data-row]');if(t)location.hash='c-'+(+t.dataset.row+1);const t4=ev.target.closest('tr[data-row4]');if(t4)location.hash='c-'+(+t4.dataset.row4+1)+'-4';const tc=ev.target.closest('tr[data-rowc]');if(tc)location.hash='c-'+tc.dataset.rowc});
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const q=b.dataset;
 if('e'in q)location.hash='c-'+(+q.e+1);
 else if(q.hv){location.hash=q.hv==='log'?'h-log':'h'}
 else if(q.ec)location.hash='c-'+q.ec;
 else if('e4'in q)location.hash='c-'+(+q.e4+1)+'-4';
 else if(q.lflt){lflt=q.lflt;render()}
 else if(q.hflt){hflt=q.hflt;render()}
 else if(q.hsel){const h=HAND.find(x=>x[0]===q.hsel);if(hflt!=='all'&&h[8][0]!==hflt)hflt='all';hsel=q.hsel;render();const t=document.getElementById('hp-'+hsel);t&&t.scrollIntoView({block:'center'})}
 else if('pv'in q){pv=!pv;render()}
 else if('send'in q){$('#dlgT').textContent='Отправить заказчику';$('#dlgB').textContent='В рабочей панели письмо уйдёт на биржу, задание «нужно письмо» закроется, в переписке появится отправленное. В макете не отправляется.';$('#dlg').showModal()}
 else if('fix'in q){$('#dlgT').textContent='Черновик письма';$('#dlgB').textContent='В рабочей панели — редактор черновика: текст на языке заказчика и перевод, правки исполнителя, замечание Owner. В макете — заглушка.';$('#dlg').showModal()}
 else if(q.go)location.hash=q.go==='j'?'j-'+stage:q.go;
 else if(q.stage){stage=+q.stage;history.replaceState(null,'','#j-'+stage);render()}
 else if(q.cs){cs=+q.cs;render()}
 else if(q.flt){flt=q.flt;render()}
 else if(q.part){part=+q.part;render()}
 else if('read'in q){const r=REQ[e],k=+q.read;$('#dlgT').textContent=`${r.n} · блок ${BLK[6+k][0]} · ${BLK[6+k][1]}`;$('#dlg').showModal()}
 else if('open'in q){$('#dlgT').textContent='Открыть предзаказ';$('#dlgB').textContent='В рабочей панели кнопка откроет сам предзаказ: там материалы и решение Owner. В макете не открывается.';$('#dlg').showModal()}
 else if(b.id==='dlgX'){$('#dlg').close();$('#dlgB').textContent='В рабочей панели здесь будет полный текст. В макете — заглушка.'}
 else if(b.id==='empty'){empty=!empty;render()}
 else if(q.v){const k=where(),r=m.s[k]||{};m.s[k]={...r,v:r.v===q.v?'':q.v};if(q.v==='ok')m.s[k].t='';save();notes();if(m.s[k].v==='no')$('#txt').focus()}
 else if(b.matches('.fold')){const c=$('#menu007').classList.toggle('collapsed');b.title=c?'Развернуть меню':'Свернуть меню'}
 else if(b.matches('.cds--side-nav__submenu')){const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);b.parentElement.classList.toggle('cds--side-nav__item--open',o)}
 else if(q.themeSet){setTheme(q.themeSet)}
 else if(b.id==='burger')side($('#burger').getAttribute('aria-expanded')!=='true')
 else if(b.id==='copy')copy()});
document.addEventListener('change',ev=>{if(ev.target.id==='hsel'){hflt=ev.target.value;render()}});
document.addEventListener('input',ev=>{const t=ev.target;if(t.id==='miss'){m.miss=t.value;save()}if(t.id==='txt'){const k=where();m.s[k]={...(m.s[k]||{}),t:t.value};save()}});
function copy(){const a=Object.entries(m.s).filter(([,r])=>r.v||(r.t||'').trim()).map(([k,r])=>`${k}: ${r.v==='ok'?'верно':'изменить'}${(r.t||'').trim()?' — '+r.t.trim():''}`);
 if(m.miss.trim())a.push('Не хватает: '+m.miss.trim());if(!a.length){$('#cp').textContent='Пометок пока нет.';return}
 const s='Пометки к макету «Биржи»\n'+a.join('\n'),fail=()=>{const f=$('#fallback');f.hidden=false;f.value=s;f.select();$('#cp').textContent='Скопируйте текст ниже.'};
 navigator.clipboard?navigator.clipboard.writeText(s).then(()=>{$('#cp').textContent='Скопировано. Вставьте в чат.'},fail):fail()}
$('#miss').value=m.miss;route();
// ширина (замечание Owner 15.12): на узком окне меню свёрнуто и не закрывает страницу, на широком — открыто
const narrow=matchMedia('(max-width:66rem)');const fitNav=()=>side(!narrow.matches);narrow.addEventListener('change',fitNav);fitNav();
