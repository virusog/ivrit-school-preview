const ribbon = document.querySelector('.ribbon');
const pause = ribbon?.querySelector('.ribbon-pause');
if (pause) {
  pause.hidden = false;
  pause.addEventListener('click', () => {
    const paused = ribbon.classList.toggle('is-paused');
    pause.setAttribute('aria-pressed', String(paused));
    pause.setAttribute('aria-label', paused ? 'Продолжить бегущую строку' : 'Приостановить бегущую строку');
    pause.textContent = paused ? '▶' : 'Ⅱ';
  });
}
