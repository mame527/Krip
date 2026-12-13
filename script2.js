function toggleDrawer() {
  const hamburger = document.getElementById('drawer-toggle');
  const drawer = document.getElementById('drawer-panel');
  const overlay = document.getElementById('drawer-overlay');

  if (!drawer || !overlay) return;

  const isOpen = drawer.classList.toggle('is-open');
  overlay.classList.toggle('is-open', isOpen);

  if (hamburger) {
    hamburger.classList.toggle('is-open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  }
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const drawer = document.getElementById('drawer-panel');
    if (drawer && drawer.classList.contains('is-open')) {
      toggleDrawer();
    }
  }
});