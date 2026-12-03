const hero = document.querySelector('.hero');
const toggle = hero.querySelector('[data-motion-toggle]');
const label = toggle.querySelector('[data-motion-label]');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
const compact = matchMedia('(max-width: 45rem)');
const preferenceKey = `landing-motion:${location.pathname}`;

let preference = readPreference();
let enabled = false;
let frame = 0;
let scrollRange = 1;
let targetX = 0;
let targetY = 0;
let pointerX = 0;
let pointerY = 0;

function readPreference() {
  try {
    return localStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

function scheduleFrame() {
  if (enabled && !frame) frame = requestAnimationFrame(paint);
}

function measureScene() {
  scrollRange = Math.max(320, hero.offsetHeight * 0.74);
  scheduleFrame();
}

function paint() {
  frame = 0;
  const progress = Math.max(0, Math.min(1, window.scrollY / scrollRange));
  const pointerWeight = 1 - progress;
  pointerX += (targetX - pointerX) * 0.22;
  pointerY += (targetY - pointerY) * 0.22;
  const x = pointerX * pointerWeight;
  const y = pointerY * pointerWeight;
  const backgroundY = progress * (compact.matches ? 96 : 132);
  const foregroundY = progress * (compact.matches ? -32 : -52);

  hero.style.setProperty('--photo-transform', `translate3d(${-x * 11}px, ${backgroundY - y * 9}px, 0)`);
  hero.style.setProperty('--preview-transform', `translate3d(${x * 17}px, ${foregroundY + y * 15}px, 0)`);

  if (pointerWeight > 0 && (Math.abs(targetX - pointerX) > 0.01 || Math.abs(targetY - pointerY) > 0.01)) {
    scheduleFrame();
  }
}

function updatePreference() {
  enabled = preference === 'on' || (preference !== 'off' && !reducedMotion.matches);
  hero.dataset.motion = enabled ? 'on' : 'off';
  toggle.setAttribute('aria-pressed', String(enabled));
  label.textContent = enabled ? 'on' : 'off';
  if (enabled) {
    measureScene();
  } else if (frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

toggle.addEventListener('click', () => {
  preference = enabled ? 'off' : 'on';
  try {
    localStorage.setItem(preferenceKey, preference);
  } catch {
    // Keep the choice for this visit when storage is unavailable.
  }
  updatePreference();
});

hero.addEventListener('pointermove', (event) => {
  if (!enabled || !finePointer.matches || event.pointerType === 'touch') return;
  targetX = event.clientX / window.innerWidth * 2 - 1;
  targetY = event.clientY / window.innerHeight * 2 - 1;
  scheduleFrame();
}, { passive: true });

hero.addEventListener('pointerleave', () => {
  targetX = 0;
  targetY = 0;
  scheduleFrame();
});

window.addEventListener('scroll', scheduleFrame, { passive: true });
window.addEventListener('resize', measureScene, { passive: true });
reducedMotion.addEventListener?.('change', updatePreference);
updatePreference();
toggle.hidden = false;
