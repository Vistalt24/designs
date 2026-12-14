'use strict';
const $=s=>document.querySelector(s),KEY='mkchain1';
let e=2,k=0,m={miss:'',s:{}};
try{const x=JSON.parse(localStorage.getItem(KEY));if(x&&x.s)m=x}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(m))}catch(_){}};
const dl=a=>a.map(([x,y,c])=>`<dt>${x}</dt><dd${c?' class="new"':''}>${y}</dd>`).join('');
function chain(){
 $('#chain').innerHTML=S.map((s,i)=>{const r=m.s[i]||{};return `<button type="button" data-i="${i}" class="${i<=k?'past':''}" ${i===k?'aria-current="step"':''}><i>${i+1}</i><b>${s.t}${r.v==='ok'?' <span class="ok">· верно</span>':r.v==='no'||r.t?' <em>· изменить</em>':''}</b><small>${E[e].s[i][2]}</small></button>`}).join('');
}
function render(){
 const x=E[e],[who,act,out,rec]=x.s[k],g=S[k],r=m.s[k]||{};
 $('#pick').innerHTML=E.map((a,i)=>`<button type="button" data-e="${i}" aria-pressed="${i===e}">${a.n}</button>`).join('');
 $('#q').textContent=x.q;chain();
 const top=Math.max(...x.lvl);
 $('#step').innerHTML=`<h2>${k+1}. ${g.t}</h2>
 <div class="flow"><div><span>Пришло</span>${k?x.s[k-1][2]:x.src}</div><div class="ar" aria-hidden="true">↓</div><div class="do"><span>${who}</span>${act}</div><div class="ar" aria-hidden="true">↓</div><div><span>${k<7?`Передаём на этап ${k+2}`:'Дело закрыто'}</span><b>${out}</b></div></div>
 ${k===3?`<ol class="ladder" aria-label="Уровни мышления">${L.map((t,i)=>`<li class="${i===top?'on':x.lvl.includes(i)?'was':''}">${t}</li>`).join('')}</ol>`:''}
 <dl class="note">${dl([['Правило этапа',g.rule],['Если не вышло',g.back],['Мозгу на будущее',g.learn]])}</dl>
 <div class="row"><button class="btn" type="button" id="prev" ${k?'':'disabled'}>Назад</button><button class="btn primary" type="button" id="next" ${k<7?'':'disabled'}>Следующий этап</button></div>
 <div class="mark"><div class="row"><b>Этот этап:</b><button class="btn" type="button" data-v="ok" aria-pressed="${r.v==='ok'}">Верно</button><button class="btn" type="button" data-v="no" aria-pressed="${r.v==='no'}">Изменить</button></div>
 <textarea id="txt" aria-label="Что изменить на этом этапе" placeholder="Что изменить на этом этапе" ${r.v==='no'||r.t?'':'hidden'}></textarea></div>`;
 $('#txt').value=r.t||'';
 $('#dsub').textContent=`После этапа ${k+1} из 8. Новое выделено.`;
 $('#delo').innerHTML=dl(x.s.slice(0,k+1).flatMap((s,i)=>s[3].map(f=>[f[0],f[1],i===k])));
}
function go(i,scroll){k=i;render();if(scroll){const s=$('#step');s.focus({preventScroll:true});if(innerWidth<=820)s.scrollIntoView({block:'start'})}}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
 if(b.dataset.e){e=+b.dataset.e;k=0;render();$(`[data-e="${e}"]`).focus()}
 else if(b.dataset.i)go(+b.dataset.i,true);
 else if(b.id==='next')go(k+1,true);else if(b.id==='prev')go(k-1,true);
 else if(b.dataset.v){const r=m.s[k]||{},v=b.dataset.v;m.s[k]={...r,v:r.v===v?'':v};if(v==='ok')m.s[k].t='';save();render();(v==='no'&&m.s[k].v?$('#txt'):$(`[data-v="${v}"]`)).focus()}
 else if(b.id==='theme'){const d=document.documentElement,t=d.dataset.theme==='dark'?'light':'dark';d.dataset.theme=t;b.textContent=t==='dark'?'Светлый вид':'Тёмный вид'}
 else if(b.id==='copy')copy();
});
document.addEventListener('input',ev=>{if(ev.target.id==='txt'){m.s[k]={...(m.s[k]||{}),t:ev.target.value};save();chain()}if(ev.target.id==='miss'){m.miss=ev.target.value;save()}});
function copy(){
 const a=S.map((s,i)=>{const r=m.s[i]||{},t=(r.t||'').trim();return r.v||t?`${i+1}. ${s.t}: ${r.v==='ok'?'верно':'изменить'}${t?' — '+t:''}`:''}).filter(Boolean);
 if(m.miss.trim())a.push('Не хватает: '+m.miss.trim());
 if(!a.length){$('#cp').textContent='Пометок пока нет.';return}
 const s='Пометки к цепочке 1\n'+a.join('\n'),fail=()=>{const f=$('#fallback');f.hidden=false;f.value=s;f.focus();f.select();$('#cp').textContent='Скопируйте текст ниже.'};
 if(navigator.clipboard)navigator.clipboard.writeText(s).then(()=>{$('#cp').textContent='Скопировано. Вставьте в чат.'},fail);else fail();
}
$('#miss').value=m.miss;render();
