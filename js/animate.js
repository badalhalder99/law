/* ===========================================================================
   animate.js — one IntersectionObserver, one class, no library.

   Handles three things and nothing else:
     .reveal      fade + rise once, then unobserve
     [data-count] counter, rAF, ease-out, Intl-formatted
     [data-rule]  the margin rule draws downward as its block enters

   Views call observe(root) from init(); the router's destroy() path calls
   reset() so a departing view leaves no live observer behind.
   =========================================================================== */

import { locale } from './i18n.js';

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

let observer = null;

/* Counter settle timers, so a view that unmounts mid-count leaves nothing
   pointing at a detached node. Cleared by reset(). */
const timers = new Set();

function ensureObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      observer.unobserve(el);                 // once, not on every scroll
      el.classList.add('is-in');
      if (el.hasAttribute('data-count')) countUp(el);
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -10%' });
  return observer;
}

/**
 * Observe everything animatable inside `root`. Safe to call repeatedly — an
 * element already marked is-in is skipped, so partial re-renders (a filter
 * dropping in new cards) animate only the new nodes.
 */
export function observe(root = document) {
  const targets = root.querySelectorAll('.reveal, [data-rule], [data-count]');

  if (reduced()) {
    /* Resolve straight to the end state: counters show their final figure,
       the rule is already drawn. */
    targets.forEach((el) => {
      el.classList.add('is-in');
      if (el.hasAttribute('data-count')) el.textContent = formatted(el, target(el));
    });
    return;
  }

  const io = ensureObserver();
  targets.forEach((el) => { if (!el.classList.contains('is-in')) io.observe(el); });
}

/** Drop the observer and any pending timers so nothing keeps a detached node alive. */
export function reset() {
  observer?.disconnect();
  observer = null;
  timers.forEach(clearTimeout);
  timers.clear();
}

/* --- Counters ----------------------------------------------------------- */

const target = (el) => Number(el.dataset.count) || 0;

function formatted(el, value) {
  const decimals = Number(el.dataset.decimals) || 0;
  const num = new Intl.NumberFormat(locale(), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
  return `${el.dataset.prefix || ''}${num}${el.dataset.suffix || ''}`;
}

const easeOut = (p) => 1 - (1 - p) ** 3;

function countUp(el, duration = 1400) {
  const end = target(el);
  const start = performance.now();

  /* render.js already wrote the final figure, and the first tick replaces it
     with zero. If requestAnimationFrame then stalls — a background tab, a
     throttled frame loop — the band would sit on "0 matters closed". This
     timer guarantees the true figure lands regardless of what rAF does. */
  const settle = setTimeout(() => { el.textContent = formatted(el, end); },
                            duration + 250);
  timers.add(settle);

  /* The final value is already in the DOM from render(); overwrite from zero
     only now that we know the element is on screen. */
  /* p is clamped at BOTH ends. An unclamped negative delta — a backwards clock
     reading, or a timeline that started before `start` was captured — makes
     easeOut() return a negative multiplier, and the counter renders figures
     like "USD -0.4bn" on a law firm's track record. */
  const tick = (now) => {
    const p = Math.min(1, Math.max(0, (now - start) / duration));
    el.textContent = formatted(el, end * easeOut(p));
    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = formatted(el, end);
      clearTimeout(settle);
      timers.delete(settle);
    }
  };
  requestAnimationFrame(tick);
}
