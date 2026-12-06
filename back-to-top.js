// Shared by the home page and standalone product pages; no dependencies.
const button = document.createElement('button');
button.type = 'button';
button.className = 'back-to-top';
button.hidden = true;
button.innerHTML = '<span aria-hidden="true">↑</span> Вернуться наверх';
document.body.append(button);
function updateVisibility() { button.hidden = window.scrollY < 300; }
window.addEventListener('scroll', updateVisibility, {passive: true});
window.addEventListener('pageshow', updateVisibility);
updateVisibility();
button.addEventListener('click', () => {
  // Return keyboard users to the beginning too, rather than leaving focus below.
  const heading = document.querySelector('h1');
  if (heading) {
    const temporaryTabindex = !heading.hasAttribute('tabindex');
    if (temporaryTabindex) heading.setAttribute('tabindex', '-1');
    heading.focus({preventScroll: true});
    if (temporaryTabindex) heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), {once: true});
  }
  window.scrollTo({top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'});
});
