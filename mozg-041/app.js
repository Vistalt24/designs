const $=s=>document.querySelector(s), E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MODES=['Решаете вы','Мозг предлагает','Делается само'];
let st, marks={};
const diff=r=>r.b&&r.b!==r.c&&r.who==='Owner';
function fresh(stage){
  st={stage,page:'brain',tab:'src',src:'nav',ini:'',asks:ASKS.map(a=>({...a})),auto:AUTO.map(a=>({...a})),j:J0.map(a=>({...a})),sel:null,fk:'',fc:'',next:113,stop:false,exp:{},re:{},
    modes:[stage===3?2:0,stage>=2?1:0,0,0,0,0,0],hist:[['09.01 09:00','Owner','Журнал включён для всех решений']]};
  if(stage>=2)st.hist.unshift(['28.01 11:20','Owner','«Откликаться или нет»: мозг предлагает']);
  if(stage===3){st.hist.unshift(['25.02 10:05','Owner','«Отсев не наших заявок»: делается само по правилу']);st.auto.filter(a=>a.up).forEach(toAsk)}
}
function toAsk(a){st.asks.unshift({n:a.n,t:a.t,k:0,q:'Откликаемся?',o:YN,always:1,f:[['Почему у вас',a.up?a.x:a.back?'Вы вернули заявку. '+a.x+'.':'Автоматический отсев остановлен. '+a.x+'.']]})}
const pill=(c,t)=>`<span class="pill ${c}">${E(t)}</span>`;
const why=r=>r.r==='другое'?r.rt:r.r;
function B(id,title,body,extra=''){
  const m=marks[id]||{};
  return `<section class="card"><div class="bh"><span class="bid">${id}</span><h2>${title}</h2>${extra}<button class="mk" type="button" data-x="${id}" aria-pressed="${!!m.x}">лишнее</button><button class="mk" type="button" data-note="${id}">заметка${m.t?' ✓':''}</button></div>${m.open?`<textarea data-nt="${id}" aria-label="Заметка к ${id}" placeholder="Что изменить или добавить">${E(m.t||'')}</textarea>`:''}${body}</section>`;
}
function outPill(r){
  const c={'заказ':'ok','ответил':'run','отказ':'bad','ждём ответа':'warn'}[r.out];
  return c?pill(c,r.out):'<span class="meta">—</span>';
}
function askCard(a,i){
  if(a.ans){
    const r=st.j.find(x=>x.id===a.ans); let cmp='';
    if(st.stage>0&&a.b&&!a.always){
      const same=a.b===r.c;
      cmp=`<div class="brainbox"><b>Мозг решил: ${E(a.b)}.</b> ${same?'Совпало.':'Расхождение.'} ${E(a.w)}</div>`;
      if(!same&&!a.dv)cmp+=`<div class="why"><span>Чего мозг не учёл? Можно не отвечать.</span><div class="seg">${['мой опыт','заказчик','детали текста','мозг прав'].map(x=>`<button type="button" data-dv="${i}" data-v="${x}">${x}</button>`).join('')}</div></div>`;
      else if(a.dv)cmp+=`<p class="meta">Записано: ${E(a.dv)}</p>`;
    }
    return `<div class="ask done"><div class="row"><h3>${a.n} · ${E(a.t)}</h3>${pill('ok','решено')}</div><p>Ваше решение: <b>${E(r.c)}</b>${r.r?' · '+E(why(r)):''}</p>${cmp}<div><button class="btn sm" type="button" data-open="${r.id}">Открыть запись ${r.id}</button></div></div>`;
  }
  let brain='', rec=false;
  if(!a.always&&st.stage>0){
    rec=st.stage>=2&&st.modes[a.k]>0&&!a.ctl;
    brain=rec?`<div class="brainbox"><b>Мозг предлагает: ${E(a.b)}.</b> ${E(a.w)}</div>`
      :`<div class="brainbox closed">${st.stage>=2&&a.ctl&&st.modes[a.k]>0?'Контрольный случай: прогноз закрыт до вашего решения.':'Прогноз мозга готов и закрыт до вашего решения.'}</div>`;
  }
  return `<div class="ask"><div class="row"><h3>${a.n} · ${E(a.t)}</h3>${pill('idle',KINDS[a.k])}</div>
  <dl class="facts">${a.f.map(([x,y])=>`<dt>${E(x)}</dt><dd>${E(y)}</dd>`).join('')}</dl>${brain}
  <p><b>${E(a.q)}</b></p><div class="row">${a.o.map((o,k)=>`<button class="btn" type="button" data-ans="${i}" data-o="${k}">${E(o)}</button>`).join('')}<button class="lnk" type="button" data-more="${i}">Вся заявка</button></div>
  ${a.more?'<p class="meta">В рабочей панели здесь откроется страница заявки в «Экспресс-анализе».</p>':''}
  ${a.no?`<div class="why"><b>Почему нет?</b><div class="seg">${REASONS.map(x=>`<button type="button" data-rs="${i}" data-v="${x}">${x}</button>`).join('')}</div>${a.other?`<textarea data-ot="${i}" aria-label="Своя причина" placeholder="Своими словами"></textarea><div><button class="btn sm" type="button" data-os="${i}">Записать</button></div>`:''}</div>`:''}</div>`;
}
function home(){
  const left=st.asks.filter(a=>!a.ans).length;
  let h=`<div><h1>Главная</h1><p class="lead">Показана только новая часть: решения по заявкам с бирж.</p></div>`+B('Б1',`Ждёт вас · ${left}`,st.asks.map(askCard).join(''));
  if(st.stage===3)h+=B('Б2','Сделано без вас сегодня',st.stop?'<p class="empty">Автоматические действия остановлены. Такие заявки снова приходят вам.</p>'
    :`<ul class="list">${st.auto.map((a,i)=>`<li><div><b>${a.n} · ${E(a.t)}</b><br><span class="meta">${E(a.x)}</span></div>${a.up?pill('warn','передана вам'):a.back?pill('warn','возвращена вам'):pill('idle','отклонена')}${a.up||a.back?'':`<button class="btn sm" type="button" data-back="${i}">Вернуть</button>`}</li>`).join('')}</ul>`,
    '<button class="lnk" type="button" data-go="rights">Полномочия</button>');
  return h;
}
function detail(){
  const r=st.j.find(x=>x.id===st.sel); if(!r)return'';
  const a=st.asks.find(x=>x.n===r.n&&x.k===r.k);
  const f=a?a.f:r.k===2?[['Письмо 1','Короткое, один вопрос.'],['Письмо 2','Начинает с примера проверки.'],['Письмо 3','Подробный порядок работ.']]
    :[['Architect',r.r?'Со сложностями: часть работы не подтверждена опытом.':'Откликнуться: задача понятна, первый шаг ясен.'],['Советник','Сначала один вопрос заказчику.']];
  return B('Б3',`${r.id} · ${E(r.t)}`,`<dl class="facts"><dt>Вид решения</dt><dd>${KINDS[r.k]}</dd><dt>Варианты</dt><dd>${(a?a.o:r.k===2?['Письмо 1','Письмо 2','Письмо 3']:YN).join(' · ')}</dd><dt>Решение</dt><dd><b>${E(r.c)}</b></dd>
  ${r.r?`<dt>Причина</dt><dd>${E(why(r))}</dd>`:''}<dt>Кто и откуда</dt><dd>${E(r.who)} · ${E(r.via)} · ${r.at} ${r.who!=='Owner'?pill('warn','в обучение не идёт'):''}</dd>
  ${st.stage>0&&r.b?`<dt>Прогноз мозга</dt><dd>${E(r.b)} · ${r.b===r.c?'совпало':'расхождение. '+E(r.d||'')}</dd>`:''}<dt>Что вышло</dt><dd>${outPill(r)} ${r.outAt||''} ${E(r.outR||'')}</dd></dl>
  <h3>Что было известно в момент решения</h3><div class="snap">${[['Текст заявки','Полный текст на языке заказчика, каким он был на бирже.'],...f,['Правила','Отсев: 2 правила. Методичка письма: редакция 3.']].map(([x,y])=>`<details open><summary>${E(x)}</summary><p>${E(y)}</p></details>`).join('')}</div>
  <p class="meta">Снимок не меняется, даже если заявку потом исправят.</p>`,'<button class="btn sm" type="button" id="cl">Закрыть</button>');
}
function journal(){
  const rows=st.j.filter(r=>(st.fk===''||r.k===+st.fk)&&(!st.fc||(st.fc==='no'?!!r.r:st.fc==='diff'?diff(r):r.who!=='Owner')));
  const T=[[st.j.length,'решений записано'],[st.j.filter(r=>r.r).length,'отказов с причиной'],[st.j.filter(r=>/заказ|ответил|отказ/.test(r.out)).length,'с известным исходом'],[st.j.filter(r=>r.who!=='Owner').length,'автор неизвестен']];
  return detail()+B('Б4','Итог',`<div class="tiles">${T.map(([a,b])=>`<div class="tile"><b>${a}</b><span class="meta">${b}</span></div>`).join('')}</div>`)
  +B('Б5','Журнал решений',`<div class="row"><select id="fk" aria-label="Вид решения"><option value="">Все виды решений</option>${KINDS.map((k,i)=>`<option value="${i}" ${st.fk===String(i)?'selected':''}>${k}</option>`).join('')}</select>
  <select id="fc" aria-label="Что показать"><option value="">Все записи</option><option value="no" ${st.fc==='no'?'selected':''}>Только отказы</option>${st.stage?`<option value="diff" ${st.fc==='diff'?'selected':''}>Только расхождения</option>`:''}<option value="un" ${st.fc==='un'?'selected':''}>Автор неизвестен</option></select></div>
  <div class="scroll"><table><thead><tr><th>Заявка</th><th>Решение</th><th>Причина</th>${st.stage?'<th class="c">Мозг</th>':''}<th class="c">Что вышло</th><th class="c">Кто</th><th class="c">Когда</th></tr></thead><tbody>${rows.map(r=>`<tr class="click ${st.sel===r.id?'sel':''}" data-open="${r.id}"><td><button class="lnk" type="button" data-open="${r.id}">${r.n} · ${E(r.t)}</button><br><span class="meta">${r.id} · ${KINDS[r.k]}</span></td><td>${E(r.c)}</td><td>${r.r?E(why(r)):'<span class="meta">—</span>'}</td>
  ${st.stage?`<td class="c">${!r.b?'<span class="meta">—</span>':diff(r)?pill('warn','расхождение'):pill('ok','совпало')}</td>`:''}<td class="c">${outPill(r)}</td><td class="c">${r.who==='Owner'?'Owner':pill('warn','неизвестен')}</td><td class="c">${r.at}</td></tr>`).join('')||'<tr><td colspan="7" class="empty">Таких записей нет.</td></tr>'}</tbody></table></div>`);
}
function compare(){
  if(!st.stage)return B('Б6','Сравнение с мозгом','<p>Прогноз ещё выключен. Когда вы его включите, мозг решит и по уже сохранённым снимкам, не видя ваших ответов.</p><p class="meta">Выберите этап 2 вверху, чтобы увидеть экран с данными.</p>');
  return B('Б6','Насколько мозг понимает ваши решения',`<div class="scroll"><table><thead><tr><th>Вид решения</th><th class="num">Случаев</th><th class="num">Вы отказали<br>или исправили</th><th class="num">Мозг<br>предвидел</th><th class="num">Правило<br>предвидело</th><th class="num">Мозг отказал<br>бы зря</th><th class="c">Вывод</th></tr></thead><tbody>${CMP[st.stage].map((r,i)=>`<tr><td>${KINDS[i]}</td>${[r[0],r[1],r[2],r[4],r[3]].map(x=>`<td class="num">${x}</td>`).join('')}<td class="c">${pill(/правил/.test(r[5])?'ok':/рекоменд/.test(r[5])?'run':'idle',r[5])}</td></tr>`).join('')}</tbody></table></div><p class="meta">«Правило» работает без мозга. Если мозг не лучше правила, он здесь не нужен. Числа — пример за весь период, в журнале макета показаны только несколько записей.</p>`)
  +B('Б7','Расхождения',`<ul class="list">${st.j.filter(diff).map(r=>`<li><div><b>${r.n} · ${E(r.t)}</b><br>Вы: ${E(r.c)}. Мозг: ${E(r.b)}.<br><span class="meta">${E(r.d||'Причина ещё не указана.')}</span></div><button class="btn sm" type="button" data-open="${r.id}">Открыть</button></li>`).join('')}</ul>`)
  +B('Б8','Не зря ли отказались?',`<p class="empty">Часть отклонённых заявок показывается вам ещё раз. Иначе ошибочный отказ никто не заметит.</p><ul class="list">${RE.map((r,i)=>`<li><div><b>${r.n} · ${E(r.t)}</b><br><span class="meta">${r.x}: ${r.r}</span></div>${st.re[i]?pill('ok',st.re[i]):`<button class="btn sm" type="button" data-re="${i}" data-v="отказ верный">Отказ верный</button><button class="btn sm" type="button" data-re="${i}" data-v="зря отказались">Зря отказались</button>`}</li>`).join('')}</ul>`);
}
function rights(){
  const max=i=>i===0?(st.stage===3?2:0):i===1?(st.stage>=2?1:0):0;
  const note=(i,m)=>i>3?'Всегда вы.':m===2?(st.stop?'Остановлено: решаете вы.':'Решает правило, вы можете вернуть заявку.'):m===1?'Вы видите предложение и решаете.':max(i)?'Доступны и другие режимы.':'Другой режим откроется после проверки.';
  return B('Б9','Кто решает',`<div class="scroll"><table><thead><tr><th>Вид решения</th><th>Режим</th><th>Сейчас</th></tr></thead><tbody>${KINDS.map((k,i)=>`<tr><td>${k}</td><td><span class="seg">${MODES.map((l,x)=>(i>3&&x)?'':`<button type="button" data-md="${i}" data-v="${x}" aria-pressed="${st.modes[i]===x}" ${x>max(i)||(i===0&&x===1)?'disabled':''}>${l}</button>`).join('')}</span></td><td>${note(i,st.modes[i])}</td></tr>`).join('')}</tbody></table></div><p class="meta">Режим меняете только вы. Мозг может попросить, но не переключить.</p>`,
  st.stage===3?`<button class="btn ${st.stop?'primary':'danger'}" type="button" id="stop">${st.stop?'Включить снова':'Остановить всё автоматическое'}</button>`:'')
  +B('Б10','Внутренние шаги без вопроса',`<ul class="list">${[['Карточка заполнена → Конструктор','уже так у карточек Советника'],['Цепочка готова → Экспресс-анализ','предлагается'],['Не хватает сведений → разведка','предлагается']].map(([a,b])=>`<li><div>${a}</div>${pill(/уже/.test(b)?'ok':'idle',b)}</li>`).join('')}</ul><p class="meta">Это правила, мозг здесь не нужен. Такой шаг можно вернуть.</p>`)
  +B('Б11','История полномочий',`<ul class="list">${st.hist.map(h=>`<li><div>${E(h[2])}</div><span class="meta">${h[1]} · ${h[0]}</span></li>`).join('')}</ul>`);
}
function exp(){
  const ok=EXP.filter(e=>st.exp[e.id]==='принято').map(e=>[e.p,'Owner · сейчас']);
  return B('Б12','Что мозг заметил',st.stage?`<ul class="list">${EXP.map(e=>`<li><div><h3>${e.id} · ${E(e.t)}</h3><p>${E(e.a)}</p><p><b>Предлагает:</b> ${E(e.p)}</p></div>${st.exp[e.id]?pill(st.exp[e.id]==='принято'?'ok':'idle',st.exp[e.id]):[['Принять','принято'],['Отклонить','отклонено'],['Проверить','проверяет Architect']].map(([l,v])=>`<button class="btn sm" type="button" data-ex="${e.id}" data-v="${v}">${l}</button>`).join('')}</li>`).join('')}</ul><p class="meta">Вывод становится правилом только после «Принять».</p>`:'<p class="empty">Выводов пока нет: сначала копятся решения и исходы.</p>')
  +B('Б13','Действующие правила',`<ul class="list">${[['Ручной ввод данных без автоматизации — отказ','Owner · 28.11'],['Услуга не наша — отказ','Owner · 28.11'],['Отправка, цена, заказ и начало работы — решает Owner','Owner · 14.12'],...ok].map(([a,b])=>`<li><div>${E(a)}</div><span class="meta">${b}</span></li>`).join('')}</ul>`);
}
const TABS={src:['Откуда вопросы',sources],journal:['Журнал решений',journal],compare:['Сравнение',compare],rights:['Полномочия',rights],exp:['Опыт',exp]};
function render(top){
  const y=scrollY, ae=document.activeElement, f=ae&&ae.dataset&&Object.keys(ae.dataset).length?{...ae.dataset}:null, fid=ae&&ae.id;
  $('#stages').innerHTML=STAGES.map((s,i)=>`<button type="button" data-stage="${i}" aria-pressed="${i===st.stage}">${s}</button>`).join('');
  $('#hint').textContent=st.page==='brain'&&st.tab==='src'?'Новое 14.12: начинаем с источника вопроса. Этапы 1–4 относятся к остальным вкладкам.':HINT[st.stage];
  const left=st.asks.filter(a=>!a.ans).length, th=document.documentElement.dataset.theme;
  $('#menu').innerHTML=`<div class="brand"><i>Q4</i><div><b>Quartet 4</b><span class="meta">панель Owner</span></div></div><button type="button" data-page="home" class="${st.page==='home'?'on':''}">Главная <span>${left}</span></button><div class="off">Заказы и планы</div><div class="off">Биржи</div><div class="off">Проекты</div><div class="off">Система</div><div class="off">Развитие</div><div class="off kid">Библиотека памяти</div><button type="button" data-page="brain" class="kid ${st.page==='brain'?'on':''}">Большой мозг</button><div class="off kid">Механизмы</div><div class="off kid">Навыки интерфейса</div><div class="theme"><button type="button" data-th="light" class="${th==='light'?'on':''}">Светлая</button><button type="button" data-th="dark" class="${th==='dark'?'on':''}">Тёмная</button></div>`;
  const n=count();
  $('#app').innerHTML=(st.page==='home'?home():`<div><h1>Большой мозг</h1><p class="lead">Учится на ваших решениях по биржам. Само делается только то, что вы разрешили.</p></div><div class="tabs">${Object.entries(TABS).map(([k,v])=>`<button type="button" data-tab="${k}" class="${st.tab===k?'on':''}">${v[0]}</button>`).join('')}<button type="button" disabled>Разбор вопросов · есть сейчас</button><button type="button" disabled>Объявления · есть сейчас</button></div>${TABS[st.tab][1]()}`)
  +`<details class="foot" id="foot" ${st.foot?'open':''}><summary>Ваши пометки к макету · ${n}</summary><p class="meta">У каждого блока есть номер, «лишнее» и «заметка». Пометки хранятся только в этом браузере.</p><textarea id="miss" aria-label="Чего не хватает" placeholder="Чего не хватает в целом">${E(marks.miss||'')}</textarea><div class="row"><button class="btn sm" type="button" id="copy">Скопировать пометки для Наума</button><span class="meta" id="cp" role="status"></span></div></details>`;
  scrollTo(0,top?0:y);
  const el=fid?document.getElementById(fid):f&&[...document.querySelectorAll('button')].find(e=>Object.keys(f).every(q=>e.dataset[q]===f[q]));
  if(el)el.focus({preventScroll:true});
}
const ideas=()=>Object.entries(marks.ideas||{});
function count(){return ideas().length+Object.keys(marks).filter(k=>k[0]==='Б'&&(marks[k].x||marks[k].t)).length+(marks.miss?1:0)}
function saveM(){const h=$('#foot summary');if(h)h.textContent='Ваши пометки к макету · '+count();try{localStorage.setItem('mk041',JSON.stringify(marks))}catch(e){}}
function answer(i,c,r,rt){
  const a=st.asks[i],d=new Date(),p=x=>String(x).padStart(2,'0'),id='Р-'+st.next++;
  st.j.unshift({id,n:a.n,t:a.t,k:a.k,c,r,rt,at:`${p(d.getDate())}.${p(d.getMonth()+1)} ${p(d.getHours())}:${p(d.getMinutes())}`,who:'Owner',via:'панель',b:a.always?null:a.b,out:c==='Отправить'?'ждём ответа':'—'});
  a.ans=id;a.no=false;render();
}
function copyMarks(){
  const s='Пометки к макету 041\n'+Object.keys(marks).filter(k=>k[0]==='Б'&&(marks[k].x||marks[k].t)).map(k=>`${k}: ${[marks[k].x?'лишнее':'',marks[k].t||''].filter(Boolean).join('; ')}`).join('\n')+ideas().map(([k,v])=>`\nИ${k} · ${IDEAS[k-1][0]}: ${v}`).join('')+(marks.miss?'\nНе хватает: '+marks.miss:'');
  const fail=()=>{const x=$('#miss');x.value=s;x.select();$('#cp').textContent='Скопируйте текст из поля.'};
  if(navigator.clipboard)navigator.clipboard.writeText(s).then(()=>{$('#cp').textContent='Скопировано. Вставьте в чат.'},fail);else fail();
}
document.addEventListener('click',ev=>{
  const t=ev.target.closest('button,tr[data-open]'); if(!t||t.disabled)return; const d=t.dataset;
  if(d.stage){const{page,tab}=st;fresh(+d.stage);st.page=page;st.tab=tab;return render(1)}
  if(t.id==='reset'){fresh(st.stage);return render(1)}
  if(d.page){st.page=d.page;return render(1)}
  if(d.go){st.page='brain';st.tab=d.go;return render(1)}
  if(d.tab){st.tab=d.tab;return render(1)}
  if(d.th){document.documentElement.dataset.theme=d.th;return render()}
  if(d.src){st.src=d.src;return render()}
  if(d.ini){st.ini=d.ini;return render()}
  if(d.idea){const v=marks.ideas=marks.ideas||{};if(v[d.idea]===d.v)delete v[d.idea];else v[d.idea]=d.v;saveM();return render()}
  if(d.ans){const a=st.asks[d.ans],o=a.o[d.o];if(o==='Не откликаемся'){a.no=true;return render()}return answer(d.ans,o)}
  if(d.rs){if(d.v==='другое'){st.asks[d.rs].other=true;render();$('[data-ot]').focus();return}return answer(d.rs,'Не откликаемся',d.v)}
  if(d.os){const x=$(`[data-ot="${d.os}"]`),v=x.value.trim();if(v.length<3){x.placeholder='Напишите хотя бы пару слов';x.value='';x.focus();return}return answer(d.os,'Не откликаемся','другое',v)}
  if(d.dv){const a=st.asks[d.dv];a.dv=d.v;st.j.find(x=>x.id===a.ans).d='Вы указали: '+d.v+'.';return render()}
  if(d.more){const a=st.asks[d.more];a.more=!a.more;return render()}
  if(d.open){st.page='brain';st.tab='journal';st.sel=d.open;return render(1)}
  if(t.id==='cl'){st.sel=null;return render()}
  if(d.back){const a=st.auto[d.back];a.back=true;toAsk(a);return render()}
  if(d.re){st.re[d.re]=d.v;return render()}
  if(d.ex){st.exp[d.ex]=d.v;return render()}
  if(d.md){const i=+d.md,v=+d.v;if(st.modes[i]!==v){st.modes[i]=v;st.hist.unshift(['сейчас','Owner',`«${KINDS[i]}»: ${MODES[v].toLowerCase()}`])}return render()}
  if(t.id==='stop'){st.stop=!st.stop;if(st.stop)st.auto.filter(a=>!a.up&&!a.back).forEach(a=>{toAsk(a);a.back=true});st.hist.unshift(['сейчас','Owner',st.stop?'Всё автоматическое остановлено':'Автоматическое включено снова']);return render()}
  if(d.x){const m=marks[d.x]=marks[d.x]||{};m.x=!m.x;saveM();return render()}
  if(d.note){const m=marks[d.note]=marks[d.note]||{};m.open=!m.open;saveM();render();const q=$(`[data-nt="${d.note}"]`);if(q)q.focus();return}
  if(t.id==='copy')copyMarks();
});
document.addEventListener('input',e=>{const x=e.target;if(x.dataset.nt){marks[x.dataset.nt].t=x.value;saveM()}if(x.id==='miss'){marks.miss=x.value;saveM()}});
document.addEventListener('change',e=>{if(e.target.id==='fk'){st.fk=e.target.value;render()}if(e.target.id==='fc'){st.fc=e.target.value;render()}});
document.addEventListener('toggle',e=>{if(e.target.id==='foot')st.foot=e.target.open},true);
try{marks=JSON.parse(localStorage.getItem('mk041')||'{}')}catch(e){}
fresh(0);render(1);
