/* ===========================================================================
   components/shell.js — everything outside #app: header, mobile drawer,
   language switcher, footer, mobile bottom bar, scroll chrome, cookie notice.

   The shell is rendered from i18n like any view, and re-rendered on a language
   change. index.html holds empty containers only.
   =========================================================================== */

import { t, link } from '../i18n.js';
import { icon, cta, esc, join, when, disclaimer, field } from '../render.js';
import { onRoute } from '../router.js';
import { megamenuTrigger, megamenuPanel, initMegamenu, closeMega } from './megamenu.js';
import { initSearch, closeSearch } from './search.js';
import { offices } from '../../data/offices.js';
import { firm, bars, memberships } from '../../data/firm.js';

const $ = (sel) => document.querySelector(sel);

/* Primary navigation. `practices` grows a mega-menu in build step 4; it is a
   plain link until then so the keyboard path is never broken in between. */
const NAV = [
  { key: 'practices', path: 'practices' },
  { key: 'attorneys', path: 'attorneys' },
  { key: 'results',   path: 'results' },
  { key: 'insights',  path: 'insights' },
  { key: 'about',     path: 'about' },
  { key: 'careers',   path: 'careers' },
  { key: 'offices',   path: 'offices' },
];

/* The tools are only linked from practice pages otherwise, which leaves four
   built views effectively undiscoverable. They get their own footer column. */
const FOOTER_TOOLS = [
  { key: 'caseCheck',  path: 'tools/case-check' },
  { key: 'fees',       path: 'tools/fees' },
  { key: 'limitation', path: 'tools/limitation' },
  { key: 'checklist',  path: 'tools/checklist' },
];

const FOOTER_LEGAL = [
  { key: 'privacy',       path: 'contact' },
  { key: 'terms',         path: 'contact' },
  { key: 'accessibility', path: 'contact' },
];

/* --- Brand ------------------------------------------------------------- */

const brandMark = `
  <svg class="brand__mark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <path d="M4 26V6l12 13L28 6v20" fill="none" stroke="currentColor" stroke-width="2"
          stroke-linejoin="round"/>
    <path d="M4 30h24" fill="none" stroke="currentColor" stroke-width="2"/>
  </svg>`;

const brand = (sub = true) => `
  <a class="brand" href="${link('')}" aria-label="${esc(t('firm.name'))}">
    ${brandMark}
    <span class="brand__text">
      <span class="brand__name">${t('firm.name')}</span>
      ${when(sub, `<span class="brand__sub">${t('firm.descriptor')}</span>`)}
    </span>
  </a>`;

/* --- Header ------------------------------------------------------------ */

const navList = (variant) => `
  <ul class="nav__list">
    ${NAV.map((item, i) => `
      <li style="--i:${i}">
        ${/* Practice areas opens the mega-menu on the desktop bar; in the
             drawer it stays a plain link, because a nested panel inside a
             scrolling drawer is worse than a second tap. */''}
        ${item.key === 'practices' && variant === 'bar'
          ? megamenuTrigger()
          : `<a class="nav__link" href="${link(item.path)}" data-nav="${item.path}">
               <span>${t(`nav.${item.key}`)}</span>
               ${when(variant === 'drawer',
                      () => icon('chevron-right', { size: 'sm', cls: 'icon--chev-inline' }))}
             </a>`}
      </li>`).join('')}
  </ul>`;

const renderHeader = () => {
  $('#site-header').innerHTML = `
    <div class="container header__inner">
      <div class="header__brand">${brand()}</div>
      <nav class="header__nav" aria-label="${esc(t('a11y.mainNav'))}">${navList('bar')}</nav>
      <div class="header__actions">
        <button class="btn btn--ghost btn--icon" type="button" data-open-search
                aria-label="${esc(t('header.searchLabel'))}">${icon('search')}</button>
        <a class="btn btn--ghost btn--icon header__phone"
           href="tel:${esc(firm.switchboard.replace(/\s/g, ''))}" rel="nofollow"
           aria-label="${esc(t('header.callDesk'))}">${icon('phone')}</a>
        <span class="header__cta">${cta({
          label: 'header.cta', href: link('consultation'), variant: 'primary',
        })}</span>
        <button class="btn btn--ghost btn--icon header__burger" type="button" data-drawer-toggle
                aria-expanded="false" aria-controls="drawer"
                aria-label="${esc(t('a11y.openMenu'))}">${icon('menu')}</button>
      </div>
    </div>
    ${megamenuPanel()}`;
};

const renderDrawer = () => {
  $('#drawer').innerHTML = `
    <div class="container stack">
      <nav class="nav--drawer" aria-label="${esc(t('a11y.mainNav'))}">${navList('drawer')}</nav>
      <div class="stack" style="margin-block-start:var(--s-5)">
        ${cta({ label: 'header.cta', href: link('consultation'), variant: 'primary', block: true })}
        ${cta({ label: 'header.urgent', href: `tel:${firm.urgentLine.replace(/\s/g, '')}`,
                variant: 'secondary', ico: 'phone', block: true, tel: true })}
      </div>
    </div>`;
};

/* --- Footer ----------------------------------------------------------- */

const renderFooter = () => {
  const year = new Date().getFullYear();

  $('#site-footer').innerHTML = `
    <div class="container">
      <div class="footer__grid">

        <div class="stack">
          ${brand()}
          <p class="u-lead" style="font-size:var(--t-base)">${t('footer.blurb')}</p>
          <p>${cta({ label: 'header.urgent', href: `tel:${firm.urgentLine.replace(/\s/g, '')}`,
                     variant: 'secondary', ico: 'phone', tel: true })}</p>
        </div>

        <div>
          <h2 class="footer__col-title">${t('footer.offices')}</h2>
          <ul class="footer__list">
            ${offices.map((o) => `
              <li>
                <a href="${link('offices')}#office-${o.id}">${t(`offices.${o.id}.city`)}</a>
                <span class="u-vh">, </span>
                <bdi class="mono" style="display:block;color:var(--c-on-dark-quiet)">${esc(o.phone)}</bdi>
              </li>`).join('')}
          </ul>
        </div>

        <div>
          <h2 class="footer__col-title">${t('footer.explore')}</h2>
          <ul class="footer__list">
            ${NAV.map((item) => `
              <li><a href="${link(item.path)}">${t(`nav.${item.key}`)}</a></li>`).join('')}
            <li><a href="${link('contact')}">${t('nav.contact')}</a></li>
          </ul>
        </div>

        <div>
          <h2 class="footer__col-title">${t('footer.resources')}</h2>
          <ul class="footer__list">
            ${FOOTER_TOOLS.map((item) => `
              <li><a href="${link(item.path)}">${t(`nav.${item.key}`)}</a></li>`).join('')}
          </ul>
        </div>

        <div class="stack">
          <div>
            <h2 class="footer__col-title">${t('footer.newsletterTitle')}</h2>
            <p style="font-size:var(--t-sm);color:var(--c-on-dark-quiet)">${t('footer.newsletterBody')}</p>
          </div>
          <form class="stack" data-newsletter novalidate>
            ${field({ type: 'email', name: 'nl-email', labelKey: 'footer.newsletterEmail',
                      required: true, autocomplete: 'email' })}
            ${cta({ label: 'footer.newsletterCta', type: 'submit', variant: 'primary' })}
            <p class="form__status" data-newsletter-status hidden></p>
          </form>
        </div>
      </div>

      <div class="footer__legal">
        <div class="footer__grid" style="gap:var(--s-5) var(--grid-gap)">
          <div>
            <h2 class="footer__col-title">${t('footer.barAdmissions')}</h2>
            <ul class="footer__list">
              ${bars.map((b) => `<li>${t(`bars.${b.id}`)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h2 class="footer__col-title">${t('footer.memberships')}</h2>
            <ul class="footer__list">
              ${memberships.map((m) => `<li>${t(`memberships.${m.id}`)}</li>`).join('')}
            </ul>
          </div>
          <div class="stack" style="grid-column:span 2">
            ${disclaimer('advertising')}
            ${disclaimer('noRelationship')}
            ${disclaimer('jurisdiction')}
          </div>
        </div>

        <div class="footer__bottom">
          <p>${t('footer.rights', { year })}</p>
          <ul class="cluster" style="gap:var(--s-4)">
            ${FOOTER_LEGAL.map((l) => `
              <li><a href="${link(l.path)}">${t(`footer.${l.key}`)}</a></li>`).join('')}
            <li><button class="btn btn--ghost" type="button" data-cookie-open
                        style="font-size:var(--t-sm);min-block-size:0;padding:0">
              ${t('footer.cookies')}</button></li>
          </ul>
        </div>

        <p style="font-size:var(--t-xs);color:var(--c-on-dark-quiet)">${t('footer.credits')}</p>
      </div>
    </div>`;
};

/* --- Mobile bottom bar ------------------------------------------------ */

const renderBottomBar = () => {
  const hq = offices.find((o) => o.hq) || offices[0];
  $('#bottom-bar').setAttribute('aria-label', t('a11y.quickActions'));
  $('#bottom-bar').innerHTML = `
    <a class="bottom-bar__item" href="tel:${esc(hq.phone.replace(/\s/g, ''))}" rel="nofollow">
      ${icon('phone')}<span>${t('common.call')}</span>
    </a>
    <a class="bottom-bar__item" href="${link('consultation')}">
      ${icon('calendar')}<span>${t('nav.consultation')}</span>
    </a>
    <a class="bottom-bar__item" href="${link('offices')}">
      ${icon('map-pin')}<span>${t('nav.offices')}</span>
    </a>`;
};

/* --- Cookie notice ---------------------------------------------------- */

const COOKIE_KEY = 'ml.cookies';

const readCookieChoice = () => {
  try { return localStorage.getItem(COOKIE_KEY); } catch { return null; }
};

const writeCookieChoice = (value) => {
  try { localStorage.setItem(COOKIE_KEY, value); } catch { /* non-fatal */ }
};

const renderCookieNotice = () => {
  const el = $('#cookie-notice');
  el.setAttribute('aria-label', t('cookies.title'));
  el.innerHTML = `
    <h2 style="font-size:var(--t-md)">${t('cookies.title')}</h2>
    <p style="font-size:var(--t-sm)">${t('cookies.body')}</p>
    <div class="cluster">
      ${/* Decline first: the quiet option is the primary one. */''}
      ${cta({ label: 'cookies.decline', variant: 'primary', data: { cookie: 'decline' } })}
      ${cta({ label: 'cookies.accept', variant: 'secondary', data: { cookie: 'accept' } })}
    </div>`;
  el.hidden = readCookieChoice() !== null;
};

/* --- Behaviour -------------------------------------------------------- */

let drawerOpen = false;

function closeDrawer() {
  drawerOpen = false;
  $('#drawer').classList.remove('is-open');
  $('#drawer').hidden = true;
  $('#site-header').classList.remove('is-open');
  const btn = $('[data-drawer-toggle]');
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', t('a11y.openMenu'));
    btn.innerHTML = icon('menu');
  }
  document.body.style.removeProperty('overflow');
}

function openDrawer() {
  drawerOpen = true;
  $('#drawer').hidden = false;
  $('#drawer').classList.add('is-open');
  $('#site-header').classList.add('is-open');
  const btn = $('[data-drawer-toggle]');
  btn.setAttribute('aria-expanded', 'true');
  btn.setAttribute('aria-label', t('a11y.closeMenu'));
  btn.innerHTML = icon('close');
  document.body.style.overflow = 'hidden';
  $('#drawer').querySelector('a')?.focus({ preventScroll: true });
}

function markActiveNav(ctx) {
  const active = ctx.segments[0] || '';
  document.querySelectorAll('[data-nav]').forEach((el) => {
    const isCurrent = el.dataset.nav === active;
    if (isCurrent) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
}

/* Scroll chrome: header solidity, progress bar, back-to-top. One rAF-throttled
   listener for all three so there is a single reflow read per frame. */
/* Set by scrollChrome so the route handler can re-evaluate header solidity the
   moment a new view mounts, rather than waiting for the next scroll event. */
let updateChrome = () => {};

function scrollChrome() {
  const header = $('#site-header');
  const progress = $('#scroll-progress');
  const toTop = $('#to-top');
  let queued = false;

  const update = () => {
    queued = false;
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;

    /* The header is only transparent over a full-bleed hero. On every other
       view the strip behind it is the page background, and light header text
       on foolscap is unreadable. */
    const overHero = !!document.querySelector('#app .view--hero');
    header.classList.toggle('is-solid', !overHero || y > 32);
    progress.style.setProperty('--progress', max > 0 ? String(Math.min(1, y / max)) : '0');
    const show = y > 640;
    toTop.hidden = false;
    toTop.classList.toggle('is-visible', show);
    toTop.tabIndex = show ? 0 : -1;
  };

  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateChrome = update;
  update();
}

/** Newsletter: local validation, local success state, no submission. */
function newsletterHandler(e) {
  const form = e.target.closest('[data-newsletter]');
  if (!form) return;
  e.preventDefault();

  const input = form.querySelector('input[type="email"]');
  const errEl = form.querySelector('[data-error-for]');
  const status = form.querySelector('[data-newsletter-status]');
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());

  input.setAttribute('aria-invalid', String(!valid));
  errEl.textContent = valid ? '' : t('forms.errEmail');

  if (!valid) { input.focus(); return; }

  status.hidden = false;
  status.textContent = t('footer.newsletterDone');
  form.querySelector('button[type="submit"]').disabled = true;
  input.disabled = true;
}

/* --- Boot ------------------------------------------------------------- */

export function renderShell() {
  renderHeader();
  renderDrawer();
  renderFooter();
  renderBottomBar();
  renderCookieNotice();
  $('#to-top').setAttribute('aria-label', t('a11y.toTop'));
  $('.skip-link').textContent = t('a11y.skipToContent');
}

export function initShell() {
  renderShell();
  scrollChrome();

  /* One delegated click listener for the whole shell. Re-rendering the header
     on a language change therefore never needs to rebind anything. */
  document.addEventListener('click', (e) => {
    const el = e.target.closest(
      '[data-drawer-toggle],[data-cookie],[data-cookie-open],' +
      '#to-top,.drawer a');

    if (!el) return;

    if (el.matches('[data-drawer-toggle]')) {
      drawerOpen ? closeDrawer() : openDrawer();
      return;
    }
    if (el.matches('[data-cookie]')) {
      writeCookieChoice(el.dataset.cookie);
      $('#cookie-notice').hidden = true;
      return;
    }
    if (el.matches('[data-cookie-open]')) {
      $('#cookie-notice').hidden = false;
      $('#cookie-notice').querySelector('button')?.focus();
      return;
    }
    if (el.matches('#to-top')) {
      window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto' : 'smooth' });
      document.querySelector('.skip-link')?.focus({ preventScroll: true });
      return;
    }
    if (el.closest('.drawer')) closeDrawer();
  });

  document.addEventListener('submit', newsletterHandler);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawerOpen) { closeDrawer(); $('[data-drawer-toggle]')?.focus(); }
    }
  });

  initMegamenu();
  initSearch();

  /* Keep the nav in sync with the route. */
  onRoute((ctx) => { closeDrawer(); closeMega(); closeSearch(); markActiveNav(ctx); updateChrome(); });
}
