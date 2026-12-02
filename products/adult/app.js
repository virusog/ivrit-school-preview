// Enquiry for adult. The visitor sends the message in Telegram.
'use strict';
const form=document.querySelector('#enquiry');
document.querySelectorAll('.teacher-choice').forEach(link=>link.addEventListener('click',()=>{
 form.elements.teacher.value=link.dataset.teacher;
 document.querySelector('#result').replaceChildren();
 form.elements.teacher.focus({preventScroll:true});
}));
form.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(form);
 const message="Здравствуйте! Хочу узнать об индивидуальных уроках для взрослых."+'\n'+(data.get('teacher')?'Заинтересовала демонстрационная анкета: '+data.get('teacher')+'. Подскажите, кто из реальных педагогов работает с такими задачами.':'Нужна помощь с выбором педагога.')+'\n'+"Для чего вам нужны занятия? "+data.get('intent')+'\n'+"Как вы понимаете и говорите на иврите? "+data.get('level')+'\n'+"Хочу узнать о расписании и стоимости индивидуальных уроков.";
 const result=document.querySelector('#result');
 const title=document.createElement('h3');title.textContent='Сообщение Алексею';
 const preview=document.createElement('p');preview.textContent=message;
 const link=document.createElement('a');link.className='cta';link.href='https://t.me/Alexey_Tashaev?text='+encodeURIComponent(message);link.textContent='Открыть в Telegram ↗';link.target='_blank';link.rel='noopener noreferrer';
 const note=document.createElement('p');note.className='note';note.textContent='Откроется чат с черновиком. Его можно изменить и отправить.';
 result.replaceChildren(title,preview,link,note);link.focus();
});
