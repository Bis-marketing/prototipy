const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
/* вариант оформления */
const setTheme=t=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('sofia-skin',t)}catch(e){}
  $$('.swap button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))};
$$('.swap button').forEach(b=>b.onclick=()=>setTheme(b.dataset.t));
setTheme(document.documentElement.dataset.theme||'dark');

const priceHTML=s=>s.price?`<div class="price"><span class="num">${s.price}</span> <span>${s.pnote}</span></div>`:`<div class="price"><span>Цена по запросу</span></div>`;
const BIG={rf:'cream',bbl:'drop',resurfacing:'drop',meso:'drop',alopecia:'drop',plasma:'gold',drips:'gold',hijama:'gold'};
const card=(s,wide)=>{const w=wide&&s.wide;return `<article class="card${w?' wide':''}"><div class="pic"><img src="img/s-${s.id}.jpg" alt="" loading="lazy"></div><div class="in"><h4><a href="service.html?id=${s.id}">${s.name}</a></h4><p>${s.short}</p>${w?`<ul class="ticks">${s.who.slice(0,3).map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${priceHTML(s)}</div></article>`};

/* каталог услуг */
const list=$('#list');
if(list){
  const st={g:'all',n:''};
  $('#groups').innerHTML=[['all','Все 15 услуг'],...GROUPS.map(g=>[g.id,g.name])].map(([i,n])=>`<button type="button" data-g="${i}">${n}</button>`).join('');
  const opts=NEEDS.map(([i,n])=>`<button class="chip" type="button" data-n="${i}">${n}</button>`).join('');
  $('#needs').innerHTML=opts;
  const draw=()=>{
    const full=st.g==='all'&&!st.n;
    if(st.n){const r=S.filter(s=>s.needs.includes(st.n));
      list.innerHTML=`<div class="group"><header><h3>${NEEDS.find(x=>x[0]===st.n)[1]}</h3><p>Возможные процедуры. Точный план София подберёт на консультации.</p></header>${r.map(s=>card(s)).join('')}</div>`}
    else list.innerHTML=GROUPS.filter(g=>st.g==='all'||g.id===st.g).map(g=>`<div class="group" id="g-${g.id}"><header><h3>${g.name}</h3><p>${g.text}</p></header>${S.filter(s=>s.g===g.id).map(s=>card(s,1)).join('')}</div>`).join('');
    $$('#groups button').forEach(b=>b.setAttribute('aria-pressed',!st.n&&b.dataset.g===st.g));
    $$('#needs .chip').forEach(b=>b.setAttribute('aria-pressed',b.dataset.n===st.n));
  };
  document.addEventListener('click',e=>{const b=e.target.closest('[data-g],[data-n]');if(!b)return;
    if(b.dataset.g){st.g=b.dataset.g;st.n=''}else{st.n=st.n===b.dataset.n?'':b.dataset.n;st.g='all'}
    draw()});
  draw();
}

/* страница услуги */
const svc=$('#svc');let current='';
if(svc){
  const s=S.find(x=>x.id===new URLSearchParams(location.search).get('id'))||S[0];current=s.id;
  document.title=s.name+' в Краснодаре - SOFIA';
  svc.innerHTML=`<section class="stage"><img src="img/${BIG[s.id]||'face'}.jpg" alt=""><div class="wrap"><p class="crumb"><a href="index.html#services">Все услуги</a></p><h1>${s.name}</h1><p class="lead">${s.text}</p>${priceHTML(s)}<div class="acts"><a class="btn" href="#book">Записаться</a><a class="btn ghost" href="tel:${TEL}">Позвонить</a></div></div></section>
   <div class="wrap"><div class="svc"><div class="panel"><h2>С чем обращаются</h2><ul class="ticks">${s.who.map(w=>`<li>${w}</li>`).join('')}</ul></div>
   <div class="panel"><h2>Что важно знать</h2><dl class="know">${s.know.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></div></div>
   <p class="warn">Имеются противопоказания. Необходима консультация специалиста. Результат и сроки индивидуальны.</p>
   <p class="need" style="margin-top:18px">Нужно от вас: фото процедуры и точная цена</p></div>`;
  const near=S.filter(x=>x!==s&&x.needs.some(n=>s.needs.includes(n))), more=[...near,...S.filter(x=>x!==s&&!near.includes(x)&&x.g===s.g),...S.filter(x=>x!==s&&!near.includes(x)&&x.g!==s.g)].slice(0,3);
  $('#more').innerHTML=more.map(x=>card(x)).join('');
}

/* запись */
const box=$('#form');
if(box){
  const d0=new Date(),days=Array.from({length:12},(_,i)=>{const d=new Date(d0);d.setDate(d.getDate()+i+1);return d});
  const wd=d=>d.toLocaleDateString('ru-RU',{weekday:'short'}),dm=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
  const radios=(n,a)=>a.map((v,i)=>`<label class="chip"><input type="radio" name="${n}" value="${v}"${i?'':' checked'}>${v}</label>`).join('');
  box.innerHTML=`<form novalidate>
   <div><label class="lab" for="f-s">Процедура</label><select class="fld" id="f-s" name="service"><option>Консультация, помогите подобрать</option>${GROUPS.map(g=>`<optgroup label="${g.name}">${S.filter(s=>s.g===g.id).map(s=>`<option${s.id===current?' selected':''}>${s.name}</option>`).join('')}</optgroup>`).join('')}</select></div>
   <fieldset><legend>Где удобнее</legend><div class="chips">${radios('place',['ул. Лавочкина, 19','х. Ленина, ул. Наримановская, 45'])}</div></fieldset>
   <fieldset><legend>Желаемый день</legend><div class="days"><label class="chip"><input type="radio" name="day" value="Любой день" checked>Любой<small>день</small></label>${days.map(d=>`<label class="chip"><input type="radio" name="day" value="${dm(d)}, ${wd(d)}">${dm(d)}<small>${wd(d)}</small></label>`).join('')}</div></fieldset>
   <fieldset><legend>Время</legend><div class="chips">${radios('time',['Любое','Утро','День','Вечер'])}</div></fieldset>
   <div class="pair"><div><label class="lab" for="f-n">Имя</label><input class="fld" id="f-n" name="name" autocomplete="name" aria-describedby="e-n"><div class="err" id="e-n" role="alert"></div></div>
   <div><label class="lab" for="f-p">Телефон</label><input class="fld" id="f-p" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+7 900 000-00-00" aria-describedby="e-p"><div class="err" id="e-p" role="alert"></div></div></div>
   <fieldset><legend>Как с вами связаться</legend><div class="chips">${radios('via',['Позвонить','Telegram','MAX'])}</div></fieldset>
   <div><label class="check"><input type="checkbox" name="ok" id="f-ok" aria-describedby="e-ok"><span>Согласие на обработку персональных данных</span></label><div class="err" id="e-ok" role="alert"></div></div>
   <button class="btn" type="submit">Отправить заявку</button></form>`;
  const f=$('form',box);
  const bad=(id,e,m)=>{$(e).textContent=m;$(id).setAttribute('aria-invalid',!!m);return m?$(id):null};
  f.oninput=e=>{const m={name:'#e-n',phone:'#e-p',ok:'#e-ok'}[e.target.name];if(m){$(m).textContent='';e.target.setAttribute('aria-invalid',false)}};
  f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f)),n=(v.phone||'').replace(/\D/g,'').length;
    const miss=[bad('#f-n','#e-n',v.name.trim()?'':'Напишите, как к вам обращаться'),bad('#f-p','#e-p',n>=10&&n<=12?'':'Проверьте номер: нужно не меньше 10 цифр'),bad('#f-ok','#e-ok',v.ok?'':'Без согласия заявку отправить нельзя')].filter(Boolean);
    if(miss.length)return miss[0].focus();
    const rows=[['Процедура',v.service],['Адрес',v.place],['День',v.day],['Время',v.time],['Имя',v.name],['Телефон',v.phone],['Связь',v.via]];
    box.innerHTML='<div class="done" tabindex="-1"><h3>Заявка готова</h3><dl></dl><p>София свяжется с вами и подтвердит точное время.</p><p class="need" style="margin-top:22px">Это прототип: заявка никуда не ушла. На готовом сайте она придёт Софии, например в Telegram.</p></div>';
    const dl=$('dl',box);rows.forEach(([a,b])=>{const t=document.createElement('dt'),d=document.createElement('dd');t.textContent=a;d.textContent=b;dl.append(t,d)});
    $('.done',box).focus()};
}
