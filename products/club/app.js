'use strict';
const form=document.querySelector('#enquiry');
form.addEventListener('submit',event=>{
 event.preventDefault();
 const data=new FormData(form);
 const plan=form.elements.plan.selectedOptions[0].textContent;
 const message='Здравствуйте! Хочу узнать о сообществе «Мэахуз».\n'+data.get('intent')+'\nТариф: '+plan+'\nМой иврит: '+data.get('level')+'\nПодскажите текущую программу и условия оформления, продления и отмены участия.';
 const result=document.querySelector('#result');
 const title=document.createElement('h3');title.textContent='Сообщение Алексею';
 const preview=document.createElement('p');preview.textContent=message;
 const link=document.createElement('a');link.className='cta';link.href='https://t.me/Alexey_Tashaev?text='+encodeURIComponent(message);link.textContent='Открыть в Telegram ↗';link.target='_blank';link.rel='noopener noreferrer';
 const note=document.createElement('p');note.className='note';note.textContent='Откроется чат с черновиком. Проверьте его и отправьте сами.';
 result.replaceChildren(title,preview,link,note);link.focus();
});

// Real local Hebrew audio: no browser-voice dependency, no autoplay.
let playingAudio=null;
let playingButton=null;
function resetAudio(){if(playingButton)playingButton.setAttribute('aria-pressed','false');playingButton=null;}
document.querySelectorAll('[data-audio]').forEach(button=>{
 button.setAttribute('aria-pressed','false');
 button.addEventListener('click',async()=>{
  if(playingAudio){playingAudio.pause();if(playingButton===button){resetAudio();playingAudio=null;return;}}
  resetAudio();playingButton=button;button.setAttribute('aria-pressed','true');
  playingAudio=new Audio(button.dataset.audio);
  playingAudio.addEventListener('ended',resetAudio,{once:true});
  playingAudio.addEventListener('error',()=>{resetAudio();document.querySelector('#audio-status').textContent='Не удалось загрузить озвучку. Попробуйте ещё раз.';},{once:true});
  try{await playingAudio.play();}catch{resetAudio();document.querySelector('#audio-status').textContent='Не удалось включить звук. Попробуйте ещё раз.';}
 });
});
