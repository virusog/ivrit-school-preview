// Independent enquiry flow for small-group. No server storage or automatic sending.
'use strict';
const form=document.querySelector('#enquiry');
form.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(form);
 const message="Здравствуйте! Меня интересует «Своя маленькая группа»."+'\n'+"Вы ищете группу или уже собрались?"+' '+data.get('intent')+'\nОпыт иврита: '+data.get('level')+'\nПодскажите, пожалуйста, доступный формат, стоимость и условия.';
 const result=document.querySelector('#result');
 const title=document.createElement('h3');title.textContent='Проверьте ваше сообщение';
 const preview=document.createElement('p');preview.textContent=message;
 const link=document.createElement('a');link.className='cta';link.href='https://t.me/Alexey_Tashaev?text='+encodeURIComponent(message);link.textContent='Открыть сообщение в Telegram ↗';link.target='_blank';link.rel='noopener noreferrer';
 const note=document.createElement('p');note.className='note';note.textContent='В Telegram откроется черновик. Отправьте его самостоятельно. На сайте заявка не сохраняется.';
 result.replaceChildren(title,preview,link,note);link.focus();
});
