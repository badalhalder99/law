/* ===========================================================================
   components/megamenu.js — the Practice areas mega-menu.

   A disclosure, not a menubar: the trigger is a <button aria-expanded>
   controlling a panel of ordinary links. That is the pattern screen-reader
   users actually expect from site navigation — role="menu" would promise
   application semantics the panel does not have.

   Keyboard: Enter/Space toggles, Escape closes and returns focus, Tab moves
   through the links naturally, ArrowDown enters the panel from the trigger,
   and focus leaving the panel closes it.
   =========================================================================== */

import { t, link } from '../i18n.js';
import { icon, esc, when } from '../render.js';
import { practices } from '../../data/practices.js';

const SECTORS = ['corporate', 'disputes', 'regulatory', 'private'];

export const megamenuPanel = () => `
  <div class="megamenu" id="megamenu" hidden>
    <div class="container megamenu__inner">
      <div class="megamenu__cols">
        ${SECTORS.map((sector) => `
          <div class="megamenu__col">
            <h3 class="megamenu__title">${t(`sectors.${sector}`)}</h3>
            <ul class="megamenu__list">
              ${practices.filter((p) => p.sector === sector).map((p) => `
                <li>
                  <a class="megamenu__link" href="${link(`practices/${p.id}`)}">
                    ${icon(p.icon, { size: 'sm' })}
                    <span>${t(`practices.${p.id}.name`)}</span>
                  </a>
                </li>`).join('')}
            </ul>
          </div>`).join('')}
      </div>

      <aside class="megamenu__aside">
        <p class="u-eyebrow">${t('megamenu.featuredEyebrow')}</p>
        <p class="megamenu__lead">${t('megamenu.featuredLead')}</p>
        <a class="link-arrow" href="${link('practices')}">
          <span>${t('megamenu.allPractices')}</span>${icon('arrow-right', { size: 'sm', dirty: true })}
        </a>
        <a class="link-arrow" href="${link('attorneys')}">
          <span>${t('megamenu.findLawyer')}</span>${icon('arrow-right', { size: 'sm', dirty: true })}
        </a>
        <a class="link-arrow" href="${link('consultation')}">
          <span>${t('megamenu.consult')}</span>${icon('arrow-right', { size: 'sm', dirty: true })}
        </a>
      </aside>
    </div>
  </div>`;

/** Markup for the header nav entry that opens the panel. */
export const megamenuTrigger = () => `
  <button class="nav__link" type="button" data-megamenu-toggle data-nav="practices"
          aria-expanded="false" aria-controls="megamenu">
    <span>${t('nav.practices')}</span>
    ${icon('chevron-down', { size: 'sm', cls: 'icon--chev' })}
  </button>`;

let open = false;
let closeTimer = null;

const panelEl = () => document.getElementById('megamenu');
const triggerEl = () => document.querySelector('[data-megamenu-toggle]');

export function closeMega({ focusTrigger = false } = {}) {
  clearTimeout(closeTimer);
  if (!open) return;
  open = false;
  const panel = panelEl();
  const trigger = triggerEl();
  if (panel) { panel.hidden = true; panel.classList.remove('is-open'); }
  trigger?.setAttribute('aria-expanded', 'false');
  document.querySelector('.site-header')?.classList.remove('has-mega');
  if (focusTrigger) trigger?.focus();
}

export function openMega() {
  clearTimeout(closeTimer);
  if (open) return;
  open = true;
  const panel = panelEl();
  const trigger = triggerEl();
  if (panel) { panel.hidden = false; panel.classList.add('is-open'); }
  trigger?.setAttribute('aria-expanded', 'true');
  document.querySelector('.site-header')?.classList.add('has-mega');
}

export function initMegamenu() {
  const onClick = (e) => {
    const trigger = e.target.closest('[data-megamenu-toggle]');
    if (trigger) {
      e.preventDefault();
      open ? closeMega() : openMega();
      return;
    }
    /* A click on a panel link navigates; anything else outside closes. */
    if (open && !e.target.closest('#megamenu')) closeMega();
    else if (open && e.target.closest('.megamenu__link, .megamenu__aside a')) closeMega();
  };

  const onKeydown = (e) => {
    if (e.key === 'Escape' && open) {
      e.preventDefault();
      closeMega({ focusTrigger: true });
      return;
    }
    if (e.key === 'ArrowDown' && e.target.closest('[data-megamenu-toggle]')) {
      e.preventDefault();
      openMega();
      panelEl()?.querySelector('a')?.focus();
    }
  };

  /* Pointer users expect hover; keyboard users must not be ambushed by it, so
     hover only opens when the pointer is genuinely a mouse. */
  const onPointerEnter = (e) => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (e.target.closest('[data-megamenu-toggle], #megamenu')) openMega();
  };

  const onPointerLeave = (e) => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (!e.target.closest('[data-megamenu-toggle], #megamenu')) return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!document.querySelector('[data-megamenu-toggle]:hover, #megamenu:hover')) closeMega();
    }, 180);
  };

  /* Tabbing past the last link in the panel should close it rather than leave
     an open panel floating over the page. */
  const onFocusOut = () => {
    requestAnimationFrame(() => {
      if (!open) return;
      const active = document.activeElement;
      if (!active) return;
      if (active.closest('#megamenu, [data-megamenu-toggle]')) return;
      closeMega();
    });
  };

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('pointerover', onPointerEnter);
  document.addEventListener('pointerout', onPointerLeave);
  document.addEventListener('focusout', onFocusOut);

  return () => {
    clearTimeout(closeTimer);
    document.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('pointerover', onPointerEnter);
    document.removeEventListener('pointerout', onPointerLeave);
    document.removeEventListener('focusout', onFocusOut);
  };
}
