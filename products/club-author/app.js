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

// Only owner-supplied videos are published in reviews.json. No autoplay.
async function initReviews(){
 const response=await fetch('reviews.json');if(!response.ok)throw new Error('reviews');
 const items=await response.json();if(!items.length)return;
 let index=0;const content=document.querySelector('#review-content'),status=document.querySelector('#review-status'),prev=document.querySelector('#review-prev'),next=document.querySelector('#review-next');
 function show(){content.querySelector('video')?.pause();const item=items[index];const video=document.createElement('video');video.src=item.src;video.controls=true;video.preload='metadata';video.playsInline=true;video.setAttribute('aria-label',item.title||'Видеоотзыв участника');if(item.poster)video.poster=item.poster;const title=document.createElement('h3');title.textContent=item.title||'Отзыв участника';content.replaceChildren(video,title);status.textContent=`${index+1} из ${items.length}`;prev.disabled=next.disabled=items.length<2;}
 function move(delta){index=(index+delta+items.length)%items.length;show();}
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 document.querySelector('.review-carousel').addEventListener('keydown',e=>{if(e.target.closest('video'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});show();
}
initReviews().catch(()=>{document.querySelector('#review-status').textContent='Не удалось загрузить отзывы. Обновите страницу.';});
