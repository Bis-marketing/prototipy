'use strict';
const by=id=>document.getElementById(id);
by('signup').addEventListener('submit',e=>{
 e.preventDefault();const name=new FormData(e.target).get('name').trim();if(!name){e.target.elements.name.focus();return;}
 by('welcome').textContent=name+', ваш демо-кабинет';
 const u=new URL('index.html',location.href);u.search='';u.searchParams.set('ref','DEMO-ANNA');u.hash='catalog';by('ref').value=u.href;
 by('dashboard').hidden=false;by('dashboard').focus();by('dashboard').scrollIntoView({block:'nearest'});
});
by('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(by('ref').value);by('partner-status').textContent='Демо-ссылка скопирована.'}catch{by('ref').select();by('partner-status').textContent='Ссылка выделена, её можно скопировать.'}});
by('payout').addEventListener('click',()=>{
 by('partner-status').textContent='Заявка на 569 ₽ показана в демо-отчёте. Настоящая выплата не создана.';
 by('report-total').textContent='К выплате сегодня: 569 ₽';by('report-request').textContent='569 ₽';by('payout').disabled=true;
});
