'use strict';
// Журнал вопросов и решений: вид из макета mozg-041-chain1 (выбор Owner 14.12), строки связаны с карточками дел
const SV=(d)=>`<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const EYE=`<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"/><circle cx="8" cy="8" r="2"/></svg>`;
const ICON=`<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 1.5h5.5L13 5v9.5H4z"/><path d="M9 1.5V5h4M6 8h5M6 10.5h5"/></svg>`;
const I_UNDO=SV('<path d="M5 3 2 6l3 3"/><path d="M2 6h7.5a4 4 0 0 1 0 8H6"/>');
const I_TRASH=SV('<path d="M2.5 4h11M6 4V2.5h4V4M4 4l.7 9.5h6.6L12 4M6.8 6.5v5M9.2 6.5v5"/>');
const I_ARCH=SV('<rect x="1.5" y="2.5" width="13" height="3" rx=".5"/><path d="M2.5 5.5v8h11v-8M6.5 8.5h3"/>');
const I_KEEP=SV('<path d="m3 8.5 3 3 7-7"/>');
const I_DEV=SV('<path d="M8 13.5v-11M3.5 7 8 2.5 12.5 7"/>');
const IB=(cls,data,title,icon)=>`<button class="ic ${cls}" type="button" ${data} title="${title}" aria-label="${title}">${icon}</button>`;
const COLS=[['n','№'],['date','Дата'],['src','Источник'],['type','Тип вопроса'],['q','Вопрос'],['lvl','Уровень (путь)'],['brain','Решение мозга'],['who','Кто решил · решение'],['match','Совпало'],['stage','Этап'],['act','Действие']];
// c — номер дела с карточкой; остальные строки без карточки
const ROWS=[
 {n:'001',c:0,type:'Подходит ли заявка',lvl:'1',auto:'save',signs:[]},
 {n:'002',c:1,type:'Какое письмо отправить',lvl:'1 → 3',auto:'dev',signs:['расхождение','мнения разошлись']},
 {n:'003',c:2,type:'Можем ли выполнить',lvl:'1 → 4',auto:'dev',signs:['мнения разошлись','Советник изменил своё решение']},
 {n:'004',c:3,type:'кандидат: Особые условия заказчика',lvl:'1 → 3',auto:'dev',signs:['новый тип вопроса','находка']},
 {n:'005',date:'13.12',src:'Навигатор',type:'Подходит ли заявка',q:'Перевод сайта на пять языков',full:'Заявка: перевести около 120 страниц на пять языков и настроить переключатель языков.',lvl:'1',brain:'Отклонить',who:'Owner · Передать дальше',match:'расхождение',stage:'закрыто',auto:'dev',signs:['расхождение']},
 {n:'006',date:'13.12',src:'Owner · инициатива',type:'кандидат: Сбой площадки',q:'Отклики с биржи не уходят',full:'Сообщение Owner: «Почему три дня нет ни одного ответа? Отклики вообще уходят?»',lvl:'1 → 3',brain:'Обновить вход и отправить заново',who:'Owner · Согласен',match:'совпало',stage:'закрыто',missed:true,auto:'dev',signs:['система не заметила сама']},
 {n:'007',date:'13.12',src:'Навигатор',type:'Подходит ли заявка',q:'Повтор заявки с другой биржи',full:'Та же заявка на ручной ввод товаров, заказчик опубликовал её второй раз. Навигатор отметил повтор.',lvl:'1',brain:'Отклонить как повтор',who:'Owner · Отклонить',match:'совпало',stage:'закрыто',auto:'del',why:'повтор дела 001'},
 {n:'008',date:'12.12',src:'Навигатор',type:'Подходит ли заявка',q:'Заявка снята до разбора',full:'Заказчик снял заявку с биржи через 20 минут после публикации.',lvl:'1',brain:'Передать дальше',who:'—',match:'—',stage:'закрыто',auto:'arch',why:'заказчик снял заявку'}];
const CAT={save:['Сохранено автоматически','s-done'],dev:['Передано в развитие','s-ai'],del:['Предлагает удалить','s-wait'],arch:['Убрано в архив','s-skip'],deleted:['Удалено','s-err'],kept:['Оставлено','s-done']};
const J=()=>m.j||(m.j={act:{},seen:{},col:{},f:{},note:'',miss:''});
let seenNow=new Set(),ask=null;
const lc=s=>s.toLowerCase();
function row(r){if(r.c===undefined)return r;
 const i=r.c,x=E[i],p=D[i].p,o=own(i),done=p>7;
 return{...r,date:x.day,src:x.from,q:x.short,full:x.q,brain:p>5?x.opts[0]:'—',who:o?'Owner · '+x.opts[o.k]:done?'Owner ещё не решил':'—',match:o?(o.k?'расхождение':'совпало'):'—',stage:done?'закрыто':`${p+1} · ${S[p].t}`,lvl:p>3?r.lvl:'—',auto:done?r.auto:null}}
const cat=r=>J().act[r.n]||r.auto;
const needs=r=>!!r.auto&&(cat(r)==='del'||r.match==='расхождение'&&!J().seen[r.n]);
function actCell(r,cls){if(!r.auto)return`<td class="jact ${cls}"><span class="pre">после закрытия дела</span></td>`;
 const c=cat(r),ch=c!==r.auto,[lab,bc]=CAT[c];let b='',why='';
 if(ask===r.n)return`<td class="jact ${cls}"><b>Удалить дело ${r.n}? Вернуть будет нельзя.</b><div class="qt"><button class="btn" type="button" data-act="${r.n}:deleted">Удалить</button><button class="btn" type="button" data-noask>Не удалять</button></div></td>`;
 if(c==='dev')b=IB('',`data-act="${r.n}:save"`,'Отменить передачу: дело просто сохранится',I_UNDO);
 else if(c==='save'||c==='arch'||c==='kept')b=IB('',`data-act="${r.n}:dev"`,'Интересно: передать в развитие',I_DEV);
 else if(c==='del')b=IB('danger',`data-ask="${r.n}"`,'Удалить, вернуть нельзя',I_TRASH)+IB('',`data-act="${r.n}:arch"`,'В архив: уйдёт из журнала, в подсчётах останется',I_ARCH)+IB('',`data-act="${r.n}:kept"`,'Оставить в журнале',I_KEEP);
 if(ch)b+=IB('',`data-act="${r.n}:${r.auto}"`,'Вернуть, как предлагал мозг',I_UNDO);
 if(c==='dev')why=r.signs&&r.signs.length?r.signs.join(' · '):'передал Owner';else if(c==='save')why='совпало, нового опыта нет';else if(c==='del')why=r.why+' · вернуть нельзя';else if(c==='arch')why=(r.why||'без ценности')+' · в подсчётах остаётся';
 if(ch)why='Owner изменил · мозг: '+lc(CAT[r.auto][0])+(why?' · '+why:'');
 return`<td class="jact ${cls}"><div class="qt"><span class="badge ${bc}">${lab}</span>${b}</div><div class="why">${why}</div></td>`}
function cell(k,r){const cls=J().col[k]?'xcol':'';if(k==='act')return actCell(r,cls);let v=esc(r[k]);
 if(k==='n')return`<td class="num ${cls}">${v}${r.c===undefined?'<span class="pre">без карточки</span>':''}</td>`;
 if(k==='q')v=`<div class="qt">${r.c===undefined?`<span>${v}</span>`:`<button class="lnk" type="button" data-e="${r.c}">${v}</button>`}${IB('',`data-text="${r.n}"`,'Полный текст',ICON)}</div>`;
 if(k==='brain'&&r.brain!=='—')v+='<span class="pre">записано до решения</span>';
 if(k==='src'&&r.missed)v+='<span class="badge s-wait small">система не заметила сама</span>';
 if(k==='match'&&r.match!=='—'){const s=J().seen[r.n];v=`<span class="badge ${r.match==='совпало'?'s-done':'s-err'}">${v}</span>`;
  if(r.match==='расхождение')v=`<span class="qt">${v}${IB(s?'seen':'',`data-seen="${r.n}" aria-pressed="${!!s}"`,s?'Просмотрено, нажмите, чтобы отменить':'Отметить просмотренным',EYE)}</span>`}
 return`<td class="${cls}">${v}</td>`}
const SHOW=[['att','требует внимания'],['all','все дела'],['save','сохранено автоматически'],['dev','передано в развитие'],['del','предлагает удалить'],['arch','в архиве']];
function journal(){const f=J().f,show=f.show||'all',all=ROWS.map(row);
 const pick=r=>show==='all'||(show==='att'?needs(r)||seenNow.has(r.n):r.auto&&cat(r)===show);
 const rows=all.filter(r=>(!f.type||r.type===f.type)&&(!f.src||r.src===f.src)&&(!f.missed||r.missed)&&pick(r));
 const sel=(id,vals,cur)=>`<select data-f="${id}"><option value="">все</option>${[...new Set(vals)].map(v=>`<option ${v===cur?'selected':''}>${esc(v)}</option>`).join('')}</select>`;
 const n=k=>all.filter(r=>r.auto&&cat(r)===k).length,c=all.filter(r=>r.match!=='—'&&(!f.type||r.type===f.type)),ok=c.filter(r=>r.match==='совпало').length;
 return`<h1>Большой мозг · Журнал вопросов и решений</h1><section class="jp"><h2>Журнал вопросов и решений</h2>
 <p class="wait">Одна строка — одно дело. Нажмите на вопрос, чтобы открыть карточку; значок рядом показывает полный текст. «Действие» мозг выбирает сам, подтверждение нужно только для удаления.</p>
 <div class="filters"><label>Показать <select data-f="show">${SHOW.map(([v,t])=>`<option value="${v}" ${v===show?'selected':''}>${t}</option>`).join('')}</select></label><label>Тип ${sel('type',all.map(r=>r.type),f.type)}</label><label>Источник ${sel('src',all.map(r=>r.src),f.src)}</label><label><input type="checkbox" data-f="missed" ${f.missed?'checked':''}> только «система не заметила сама»</label></div>
 <p class="chk"><b>Идёт обучение.</b> Мозг проходит дело до конца сам, но ничего не исполняет. Сохранено дел: ${n('save')}, передано в развитие: ${n('dev')}. Если сохранённое дело было интересным, нажмите стрелку вверх: так видны ошибки отбора.</p>
 <div class="sum"><span>требует внимания: <b>${all.filter(needs).length}</b></span><span>сохранено автоматически: <b>${n('save')}</b> · передано в развитие: <b>${n('dev')}</b> · предлагает удалить: <b>${n('del')}</b> · в архиве: <b>${n('arch')}</b></span><span>совпало${f.type?'':' (выберите тип)'}: <b>${ok} из ${c.length}</b></span><span>поправок Owner: <b>${all.filter(r=>r.auto&&cat(r)!==r.auto).length}</b></span></div>
 ${show==='att'?'<p class="wait">Показаны дела, где нужны вы: предложения удалить и расхождения. Глаз рядом с расхождением отмечает дело просмотренным.</p>':''}
 <div class="jscroll"><table class="jt"><thead><tr>${COLS.map(([k,t])=>`<th class="${J().col[k]?'xcol':''}">${t} <button class="x" type="button" data-col="${k}" title="Лишний столбец" aria-label="Лишний столбец: ${t}">×</button></th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr class="${J().seen[r.n]&&show!=='all'?'dim':''}">${COLS.map(([k])=>cell(k,r)).join('')}</tr>`).join('')||`<tr><td colspan="${COLS.length}" class="wait">По этому отбору дел нет</td></tr>`}</tbody></table></div>
 <label for="jnote">Заметка к журналу</label><textarea id="jnote" placeholder="что изменить в журнале">${esc(J().note)}</textarea>
 <div class="row"><button class="btn" type="button" id="jcopy">Скопировать пометки</button><span id="jcp" role="status"></span></div></section>
 <dialog id="pop" aria-labelledby="popT"><h2 id="popT"></h2><p id="popB"></p><button class="btn" type="button" data-close>Закрыть</button></dialog>`}
const busy=()=>page==='journal'&&($('#pop')?.open||/^(SELECT|TEXTAREA)$/.test(document.activeElement.tagName));
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||page!=='journal')return;const q=b.dataset,j=J();let k='';
 if(q.act){const[n,v]=q.act.split(':'),r=ROWS.find(x=>x.n===n);v===r.auto?delete j.act[n]:j.act[n]=v;ask=null}
 else if(q.ask)ask=q.ask;else if('noask'in q)ask=null;
 else if(q.seen){k=`[data-seen="${q.seen}"]`;if(j.seen[q.seen]){delete j.seen[q.seen];seenNow.delete(q.seen)}else{j.seen[q.seen]=true;seenNow.add(q.seen)}}
 else if(q.col){k=`[data-col="${q.col}"]`;j.col[q.col]=!j.col[q.col]}
 else if(q.text){const r=row(ROWS.find(x=>x.n===q.text));$('#popT').textContent=r.q;$('#popB').textContent=r.full;$('#pop').showModal();return}
 else if('close'in q){$('#pop').close();return}
 else if(b.id==='jcopy'){const a=[j.note.trim()&&'Журнал: '+j.note.trim(),...COLS.filter(([c])=>j.col[c]).map(c=>'Лишний столбец: '+c[1]),...ROWS.filter(r=>j.act[r.n]).map(r=>`Дело ${r.n}: мозг — ${lc(CAT[r.auto][0])}, Owner — ${lc(CAT[j.act[r.n]][0])}`)].filter(Boolean);
  if(!a.length){$('#jcp').textContent='Пометок пока нет.';return}navigator.clipboard.writeText('Пометки к журналу\n'+a.join('\n')).then(()=>{$('#jcp').textContent='Скопировано. Вставьте в чат.'},()=>{$('#jcp').textContent=a.join(' · ')});return}
 else return;
 save();render();if(k&&$(k))$(k).focus()});
document.addEventListener('change',ev=>{const t=ev.target,k=t.dataset.f;if(!k)return;J().f[k]=t.type==='checkbox'?t.checked:t.value;save();render();$(`[data-f="${k}"]`).focus()});
document.addEventListener('input',ev=>{if(ev.target.id==='jnote'){J().note=ev.target.value;save()}});
