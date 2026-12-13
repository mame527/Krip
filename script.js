let targetScrollY = window.scrollY;
let currentScrollY = window.scrollY;
const EASE = 0.08; 

const MAX_DELTA = 120;

window.addEventListener('wheel', (e) => {
  e.preventDefault();
  
  const clampedDelta = Math.max(-MAX_DELTA, Math.min(MAX_DELTA, e.deltaY));
  targetScrollY += clampedDelta;


  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  targetScrollY = Math.max(0, Math.min(maxScroll, targetScrollY));
}, { passive: false });

function updateScroll() {

  currentScrollY += (targetScrollY - currentScrollY) * EASE;
  window.scrollTo(0, currentScrollY);

  requestAnimationFrame(updateScroll);
}

updateScroll();

