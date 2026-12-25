let targetScrollY = window.scrollY;
let currentScrollY = window.scrollY;

const EASE = 0.08;
const MAX_DELTA = 120;        // PCホイールで1回に進む最大量
const TOUCH_SPEED = 0.7;      // スマホのスクロール倍率（小さくするほど遅くなる）
const TOUCH_MAX_DELTA = 60;   // スマホで1回の移動ごとに進む最大量

let lastTouchY = null;

function getMaxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

function clampTargetScroll(value) {
  return Math.max(0, Math.min(getMaxScroll(), value));
}

function isDrawerOpen() {
  const drawer = document.getElementById('drawer-panel');
  return Boolean(drawer && drawer.classList.contains('is-open'));
}

// PC（マウスホイール）
window.addEventListener('wheel', (e) => {
  if (isDrawerOpen()) return;
  e.preventDefault();

  const clampedDelta = Math.max(-MAX_DELTA, Math.min(MAX_DELTA, e.deltaY));
  targetScrollY = clampTargetScroll(targetScrollY + clampedDelta);
}, { passive: false });

// スマホ（タッチ操作）
window.addEventListener('touchstart', (e) => {
  if (isDrawerOpen() || e.touches.length !== 1) {
    lastTouchY = null;
    return;
  }
  lastTouchY = e.touches[0].clientY;
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (isDrawerOpen() || e.touches.length !== 1 || lastTouchY === null) return;
  e.preventDefault();

  const currentTouchY = e.touches[0].clientY;
  // 指を上に動かすと下にスクロールするため last - current
  const rawDelta = (lastTouchY - currentTouchY) * TOUCH_SPEED;
  lastTouchY = currentTouchY;

  const clampedDelta = Math.max(-TOUCH_MAX_DELTA, Math.min(TOUCH_MAX_DELTA, rawDelta));
  targetScrollY = clampTargetScroll(targetScrollY + clampedDelta);
}, { passive: false });

window.addEventListener('touchend', () => {
  lastTouchY = null;
}, { passive: true });

window.addEventListener('touchcancel', () => {
  lastTouchY = null;
}, { passive: true });

// 画面リサイズ・回転時の補正
window.addEventListener('resize', () => {
  targetScrollY = clampTargetScroll(targetScrollY);
  currentScrollY = clampTargetScroll(currentScrollY);
});

function updateScroll() {
  if (!isDrawerOpen()) {
    const diff = targetScrollY - currentScrollY;
    if (Math.abs(diff) > 0.1) {
      currentScrollY += diff * EASE;
      window.scrollTo(0, currentScrollY);
    } else if (diff !== 0) {
      currentScrollY = targetScrollY;
      window.scrollTo(0, currentScrollY);
    }
  }

  requestAnimationFrame(updateScroll);
}

updateScroll();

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
