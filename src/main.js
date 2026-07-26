import './upstream.css';
import './style.css';
import { upstreamMarkup } from './upstream-markup.js';

const query = new URLSearchParams(location.search);
const baselineMode = query.get('baseline') === '1';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const upstreamRoot = document.querySelector('#upstreamRoot');
const progressLine = document.querySelector('#progress');
const scrollSurface = document.querySelector('#scrollSurface');
const ghost = document.querySelector('#ghost');
const settled = document.querySelector('#settled');
upstreamRoot.innerHTML = upstreamMarkup;
document.body.classList.toggle('sk-baseline', baselineMode);

let userActed = false;
let ghostFrame = 0;
let completed = false;
let settledTimer = 0;

function maxScroll() {
  return Math.max(1, scrollSurface.scrollHeight - scrollSurface.clientHeight);
}

function updateProgress() {
  const progress = Math.max(0, Math.min(1, scrollSurface.scrollTop / maxScroll()));
  progressLine.style.transform = `scaleY(${progress})`;
  scrollSurface.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
  if (!baselineMode && progress >= .98 && !completed) {
    completed = true;
    settled.classList.add('sk-settled--show');
    clearTimeout(settledTimer);
    settledTimer = window.setTimeout(() => settled.classList.remove('sk-settled--show'), 1400);
  } else if (progress < .9) {
    completed = false;
  }
}

function stopGhost() {
  userActed = true;
  cancelAnimationFrame(ghostFrame);
  ghost.classList.remove('sk-ghost--show');
}

function runGhostDemo() {
  if (baselineMode || reducedMotion || userActed) return;
  ghost.classList.add('sk-ghost--show');
  const started = performance.now();
  const duration = 1350;
  const target = maxScroll() * .18;
  const frame = now => {
    if (userActed) return;
    const t = Math.min(1, (now - started) / duration);
    const wave = Math.sin(Math.PI * t);
    scrollSurface.scrollTo(0, target * wave);
    if (t < 1) ghostFrame = requestAnimationFrame(frame);
    else {
      scrollSurface.scrollTo(0, 0);
      ghost.classList.remove('sk-ghost--show');
    }
  };
  ghostFrame = requestAnimationFrame(frame);
}

scrollSurface.addEventListener('scroll', updateProgress, { passive: true });
addEventListener('wheel', stopGhost, { passive: true, once: true });
addEventListener('touchstart', stopGhost, { passive: true, once: true });
addEventListener('pointerdown', stopGhost, { passive: true, once: true });
addEventListener('keydown', stopGhost, { once: true });
addEventListener('resize', updateProgress);
updateProgress();
window.setTimeout(runGhostDemo, 800);
