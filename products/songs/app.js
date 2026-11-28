// Enquiry for songs. The visitor sends the message in Telegram.
'use strict';
const form=document.querySelector('#enquiry');
form.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(form);
 const message="Здравствуйте! Хочу узнать о занятиях по авторским песням."+'\n'+"Что вам интересно? "+data.get('intent')+'\n'+"Как вы понимаете и говорите на иврите? "+data.get('level')+'\n'+"Пришлите, пожалуйста, пример авторской песни и расскажите, как по ней заниматься и какие материалы можно получить.";
 const result=document.querySelector('#result');
 const title=document.createElement('h3');title.textContent='Сообщение Алексею';
 const preview=document.createElement('p');preview.textContent=message;
 const link=document.createElement('a');link.className='cta';link.href='https://t.me/Alexey_Tashaev?text='+encodeURIComponent(message);link.textContent='Открыть в Telegram ↗';link.target='_blank';link.rel='noopener noreferrer';
 const note=document.createElement('p');note.className='note';note.textContent='Откроется чат с черновиком. Его можно изменить и отправить.';
 result.replaceChildren(title,preview,link,note);link.focus();
});
