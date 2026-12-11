// Only owner-supplied videos are published in reviews.json. No autoplay.
async function initReviews(){
 const response=await fetch('reviews.json');if(!response.ok)throw new Error('reviews');
 const allItems=await response.json();
 document.querySelectorAll('.review-carousel').forEach(carousel=>{
 const items=allItems.slice(Number(carousel.dataset.start||0),carousel.dataset.end?Number(carousel.dataset.end):undefined);if(!items.length)return;
 let index=0;const content=carousel.querySelector('[data-review-content]'),status=carousel.querySelector('[data-review-status]'),prev=carousel.querySelector('[data-review-prev]'),next=carousel.querySelector('[data-review-next]');
 function show(){content.querySelector('video')?.pause();const item=items[index];const video=document.createElement('video');video.src=item.src;video.controls=true;video.preload='metadata';video.playsInline=true;video.addEventListener('play',()=>{document.querySelectorAll('.review-carousel video').forEach(other=>{if(other!==video)other.pause();});});video.setAttribute('aria-label',item.title||'Видеоотзыв участника');if(item.poster)video.poster=item.poster;const title=document.createElement('h3');title.textContent=item.title||'Отзыв участника';content.replaceChildren(video,title);status.textContent=`${index+1} из ${items.length}`;prev.disabled=next.disabled=items.length<2;}
 function move(delta){index=(index+delta+items.length)%items.length;show();}
 prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 let startX=null;carousel.addEventListener('touchstart',e=>{if(e.target.closest('video,button'))return;startX=e.changedTouches[0].clientX;},{passive:true});carousel.addEventListener('touchend',e=>{if(startX===null)return;const dx=e.changedTouches[0].clientX-startX;startX=null;if(Math.abs(dx)>45)move(dx<0?1:-1);},{passive:true});
 carousel.addEventListener('keydown',e=>{if(e.target.closest('video'))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}});show();
 });
}
initReviews().catch(()=>{document.querySelectorAll('[data-review-status]').forEach(status=>{status.textContent='Не удалось загрузить отзывы. Обновите страницу.';});});
