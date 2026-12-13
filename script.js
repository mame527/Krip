const MAX_SCROLL_STEP = 100;

window.addEventListener('wheel', (e) => {

  e.preventDefault();


  const clampedDelta = Math.max(-MAX_SCROLL_STEP, Math.min(MAX_SCROLL_STEP, e.deltaY));

  window.scrollBy({
    top: clampedDelta,
    behavior: 'auto'
  });
}, { passive: false }); 
