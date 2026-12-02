// Enquiry for adult. The visitor sends the message in Telegram.
'use strict';
// Static demo directory: no accounts, bookings or external requests.
const cards=[...document.querySelectorAll('.teacher')];
const filters={goal:document.querySelector('#filter-goal'),level:document.querySelector('#filter-level'),style:document.querySelector('#filter-style')};
const search=document.querySelector('#teacher-search');
const more=document.querySelector('#show-more');
const count=document.querySelector('#teacher-count');
const batch=9;
let limit=batch;
const normalize=value=>value.toLocaleLowerCase('ru').replaceAll('ё','е').trim();
function updateTeachers(){
 const query=normalize(search.value);
 const matches=cards.filter(card=>Object.entries(filters).every(([key,select])=>!select.value||(card.dataset[key==='style'?'style':key+'s']||'').split(' ').includes(select.value))&&(!query||normalize(card.textContent).includes(query)));
 const visible=new Set(matches.slice(0,limit));
 cards.forEach(card=>card.hidden=!visible.has(card));
 count.textContent=`Найдено анкет: ${matches.length} из ${cards.length}. Показано: ${Math.min(limit,matches.length)}.`;
 document.querySelector('#no-teachers').hidden=matches.length>0;
 more.hidden=limit>=matches.length;
 more.textContent=`Показать ещё ${Math.min(batch,Math.max(0,matches.length-limit))}`;
 document.querySelector('#result').replaceChildren();
}
Object.values(filters).forEach(select=>select.addEventListener('change',()=>{limit=batch;updateTeachers();}));
search.addEventListener('input',()=>{limit=batch;updateTeachers();});
document.querySelector('#reset-filters').addEventListener('click',()=>{
 Object.values(filters).forEach(select=>select.value='');search.value='';limit=batch;updateTeachers();
});
more.addEventListener('click',()=>{
 const before=new Set(cards.filter(card=>!card.hidden));limit+=batch;updateTeachers();
 const firstNew=cards.find(card=>!card.hidden&&!before.has(card));
 firstNew?.querySelector('a').focus({preventScroll:true});
 firstNew?.scrollIntoView({block:'start',behavior:'instant'});
});
document.querySelector('#teacher-filters').hidden=false;
updateTeachers();

const form=document.querySelector('#enquiry');
form.addEventListener('change',()=>document.querySelector('#result').replaceChildren());
document.querySelectorAll('.teacher-choice').forEach(link=>link.addEventListener('click',()=>{
 form.elements.teacher.value=link.dataset.teacher;
 document.querySelector('#result').replaceChildren();
 form.elements.teacher.focus({preventScroll:true});
}));
form.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(form);
 const preferences=Object.values(filters).filter(select=>select.value).map(select=>select.selectedOptions[0].textContent);
 if(search.value.trim())preferences.push('Поиск: '+search.value.trim());
 const message="Здравствуйте! Хочу узнать об индивидуальных уроках для взрослых."+'\n'+(data.get('teacher')?'Заинтересовала демонстрационная анкета: '+data.get('teacher')+'. Подскажите, кто из реальных педагогов работает с такими задачами.':'Нужна помощь с выбором педагога.')+'\n'+"Для чего вам нужны занятия? "+data.get('intent')+'\n'+"Как вы понимаете и говорите на иврите? "+data.get('level')+(preferences.length?'\nПожелания к подбору: '+preferences.join('; '):'')+'\n'+"Хочу узнать о расписании и стоимости индивидуальных уроков.";
 const result=document.querySelector('#result');
 const title=document.createElement('h3');title.textContent='Сообщение Алексею';
 const preview=document.createElement('p');preview.textContent=message;
 const link=document.createElement('a');link.className='cta';link.href='https://t.me/Alexey_Tashaev?text='+encodeURIComponent(message);link.textContent='Открыть в Telegram ↗';link.target='_blank';link.rel='noopener noreferrer';
 const note=document.createElement('p');note.className='note';note.textContent='Откроется чат с черновиком. Его можно изменить и отправить.';
 result.replaceChildren(title,preview,link,note);link.focus();
});
