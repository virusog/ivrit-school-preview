'use strict';
(() => {
 const counters = [...document.querySelectorAll('[data-count]')];
 if (!counters.length || !('IntersectionObserver' in window)) return;
 const motion = matchMedia('(prefers-reduced-motion: reduce)');
 if (motion.matches) return;
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
   if (!entry.isIntersecting) continue;
   observer.unobserve(entry.target);
   const el = entry.target, number = el.firstElementChild;
   const target = Number(el.dataset.count);
   // Reserve the final width so nearby words never shift during counting.
   el.style.minWidth = `${el.getBoundingClientRect().width}px`;
   const start = performance.now();
   const tick = now => {
    const progress = motion.matches ? 1 : Math.min((now - start) / 1600, 1);
    number.textContent = String(Math.round(target * (1 - (1 - progress) ** 3)));
    if (progress < 1) requestAnimationFrame(tick);
   };
   number.textContent = '0';
   requestAnimationFrame(tick);
  }
 }, {threshold: 0.5});
 counters.forEach(el => observer.observe(el));
})();
