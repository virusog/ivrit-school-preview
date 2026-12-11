// Only owner-supplied videos are published in reviews.json. No autoplay.
async function initReviews(){
 const response=await fetch('reviews.json');if(!response.ok)throw new Error('reviews');
 const items=await response.json();if(!items.length)return;
 let index=0;const content=document.querySelector('#review-content'),status=document.querySelector('#review-status'),prev=document.querySelector('#review-prev'),next=document.querySelector('#review-next');
 function show(){content.querySelector('video')?.pause();const item=items[index];const video=document.createElement('video');video.src=item.src;video.controls=true;video.preload='metadata';video.playsInline=true;video.setAttribute('aria-label',item.title||'Видеоотзыв участника');if(item.poster)video.poster=item.poster;const title=document.createElement('h3');title.textContent=item.title||'Отзыв участника';content.replaceChildren(video,title);status.textContent=`${index+1} из ${items.length}`;prev.disabled=next.disabled=items.length<2;}
 function move(delta){index=(index+delta+items.length)%items.length;show();}
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 const carousel=document.querySelector('.review-carousel');let startX=null;carousel.addEventListener('touchstart',e=>{if(e.target.closest('video,button'))return;startX=e.changedTouches[0].clientX;},{passive:true});carousel.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX;startX=null;if(Math.abs(dx)>45)move(dx<0?1:-1);},{passive:true});
 carousel.addEventListener('keydown',e=>{if(e.target.closest('video'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});show();
}
initReviews().catch(()=>{document.querySelector('#review-status').textContent='Не удалось загрузить отзывы. Обновите страницу.';});
