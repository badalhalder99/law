/* ===========================================================================
   components/lightbox.js — the office tour viewer.

   Uses the #overlay element already in index.html. Requirements from the
   accessibility floor, all implemented here rather than approximated:
     · focus moves into the dialog on open and is TRAPPED inside it
     · Escape closes and focus returns to the thumbnail that opened it
     · arrow keys move between frames, Home/End jump to the ends
     · the page behind cannot scroll while it is open
     · aria-modal + labelled by the caption, so it announces as a dialog
   =========================================================================== */

import { t } from '../i18n.js';
import { icon, esc } from '../render.js';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

let items = [];
let index = 0;
let opener = null;
let overlay = null;

const frameHtml = (item, i) => `
  <div class="lightbox" role="dialog" aria-modal="true" aria-labelledby="lightbox-title">
    <div class="lightbox__bar">
      <p class="lightbox__count mono" aria-hidden="true">${i + 1} / ${items.length}</p>
      <button class="btn btn--ghost btn--icon" type="button" data-lightbox-close
              aria-label="${esc(t('common.close'))}">${icon('close')}</button>
    </div>

    <figure class="lightbox__figure">
      ${item.html}
      <figcaption class="lightbox__caption">
        <h2 class="lightbox__title" id="lightbox-title">${item.title}</h2>
        <p class="lightbox__text">${item.caption}</p>
      </figcaption>
    </figure>

    <div class="lightbox__nav">
      <button class="btn btn--secondary" type="button" data-lightbox-prev
              aria-label="${esc(t('gallery.prev'))}">
        ${icon('chevron-right', { cls: 'icon--flip' })}<span>${t('gallery.prev')}</span>
      </button>
      <button class="btn btn--secondary" type="button" data-lightbox-next
              aria-label="${esc(t('gallery.next'))}">
        <span>${t('gallery.next')}</span>${icon('chevron-right')}
      </button>
    </div>
  </div>`;

function paint() {
  overlay.innerHTML = frameHtml(items[index], index);
  overlay.querySelector('[data-lightbox-close]')?.focus({ preventScroll: true });
}

function open(i, trigger) {
  overlay = document.getElementById('overlay');
  if (!overlay || !items.length) return;
  index = i;
  opener = trigger;
  overlay.hidden = false;
  paint();
  /* Flush style so the browser has the opacity:0 state on record before the
     class lands — that is what makes the transition run. Reading offsetWidth
     forces it synchronously; doing this in requestAnimationFrame instead makes
     the fade depend on frame timing, and it can be skipped entirely. */
  void overlay.offsetWidth;
  overlay.classList.add('is-in');
  document.body.style.overflow = 'hidden';
}

function close() {
  if (!overlay || overlay.hidden) return;
  overlay.classList.remove('is-in');
  overlay.hidden = true;
  overlay.innerHTML = '';
  document.body.style.removeProperty('overflow');
  opener?.focus({ preventScroll: true });
  opener = null;
}

const step = (delta) => {
  index = (index + delta + items.length) % items.length;
  paint();
};

const isOpen = () => overlay && !overlay.hidden;

/**
 * `collect` returns [{ html, title, caption }] for the frames, in DOM order.
 * Called on init so the lightbox never reaches back into the view's markup.
 */
export function initLightbox(root, collect) {
  items = collect();

  const onClick = (e) => {
    const trigger = e.target.closest('[data-lightbox]');
    if (trigger && root.contains(trigger)) {
      e.preventDefault();
      open(Number(trigger.dataset.lightbox) || 0, trigger);
      return;
    }
    if (!isOpen()) return;
    if (e.target.closest('[data-lightbox-close]')) { close(); return; }
    if (e.target.closest('[data-lightbox-prev]')) { step(-1); return; }
    if (e.target.closest('[data-lightbox-next]')) { step(1); return; }
    /* A click on the backdrop, i.e. outside the dialog panel, closes. */
    if (!e.target.closest('.lightbox')) close();
  };

  const onKeydown = (e) => {
    if (!isOpen()) return;

    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); return; }
    if (e.key === 'Home') { e.preventDefault(); index = 0; paint(); return; }
    if (e.key === 'End') { e.preventDefault(); index = items.length - 1; paint(); return; }

    /* Focus trap: Tab cycles within the dialog rather than escaping to the
       page behind, which is still rendered and still full of links. */
    if (e.key !== 'Tab') return;
    const focusable = [...overlay.querySelectorAll(FOCUSABLE)];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);

  return () => {
    close();
    items = [];
    document.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeydown);
  };
}
