/* ===========================================================================
   components/search.js — the site-wide search overlay.

   Written by hand, per the brief: no Fuse.js, no fuzzy-matching library. The
   index is built once from data/ + the dictionary, and matching is prefix and
   substring scoring, which is what actually helps on a corpus of ~70 items.

   Accessibility: a labelled dialog with focus trapped inside it, Escape to
   close with focus returned to the trigger, Up/Down through results, Enter to
   open, and a live region announcing the result count. The listbox pattern is
   implemented with aria-activedescendant so focus stays in the input while the
   highlight moves — a screen-reader user should not have to leave the field to
   review what they are matching.
   =========================================================================== */

import { t, link } from '../i18n.js';
import { navigate } from '../router.js';
import { icon, esc } from '../render.js';
import { practices } from '../../data/practices.js';
import { attorneys } from '../../data/attorneys.js';
import { insights } from '../../data/insights.js';
import { results } from '../../data/results.js';
import { offices } from '../../data/offices.js';
import { jobs } from '../../data/careers.js';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled])';

let index = null;
let overlay = null;
let opener = null;
let active = -1;
let matches = [];

/* --- Index ------------------------------------------------------------- */

/** Built lazily on first open: no cost for a visitor who never searches. */
function buildIndex() {
  const entries = [];
  const add = (kind, id, title, sub, href) =>
    entries.push({ kind, id, title, sub, href, hay: `${title} ${sub}`.toLowerCase() });

  for (const p of practices) {
    add('practice', p.id, t(`practices.${p.id}.name`), t(`practices.${p.id}.line`),
        link(`practices/${p.id}`));
  }
  for (const a of attorneys) {
    add('attorney', a.id, t(`attorneys.${a.id}.name`), t(`attorneys.${a.id}.role`),
        link(`attorneys/${a.id}`));
  }
  for (const i of insights) {
    add('insight', i.slug, t(`insights.${i.slug}.title`), t(`insightTypes.${i.type}`),
        link(`insights/${i.slug}`));
  }
  for (const r of results) {
    add('result', r.id, t(`results.${r.id}.title`), t(`practices.${r.practice}.name`),
        link(`results/${r.id}`));
  }
  for (const o of offices) {
    add('office', o.id, t(`offices.${o.id}.city`), t(`offices.${o.id}.country`),
        `${link('offices')}#office-${o.id}`);
  }
  for (const j of jobs) {
    add('job', j.id, t(`careers.${j.id}.title`), t(`jobTypes.${j.type}`),
        link(`careers/${j.id}`));
  }
  return entries;
}

/**
 * Score: a title that starts with the query beats one that merely contains it,
 * which beats a match only in the supporting line. Short titles win ties, so
 * "Tax" ranks above "Business crime and investigations" for "ta".
 */
function search(query) {
  const q = query.trim().toLowerCase();
  if (q.length < 2) return [];

  return index
    .map((entry) => {
      const title = entry.title.toLowerCase();
      let score = 0;
      if (title.startsWith(q)) score = 100;
      else if (title.includes(q)) score = 60;
      else if (entry.hay.includes(q)) score = 25;
      else {
        /* Every word of a multi-word query must appear somewhere. */
        const words = q.split(/\s+/).filter(Boolean);
        if (words.length > 1 && words.every((w) => entry.hay.includes(w))) score = 15;
      }
      if (!score) return null;
      return { ...entry, score: score - Math.min(entry.title.length, 40) / 100 };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

/* --- Render ------------------------------------------------------------ */

const shell = () => `
  <div class="search" role="dialog" aria-modal="true" aria-labelledby="search-title">
    <div class="search__bar">
      <label class="u-vh" id="search-title" for="search-input">${t('search.label')}</label>
      ${icon('search')}
      <input class="search__input" id="search-input" type="search" autocomplete="off"
             spellcheck="false" role="combobox" aria-expanded="false"
             aria-controls="search-results" aria-autocomplete="list"
             placeholder="${esc(t('search.placeholder'))}">
      <button class="btn btn--ghost btn--icon" type="button" data-search-close
              aria-label="${esc(t('common.close'))}">${icon('close')}</button>
    </div>
    <p class="search__hint" data-search-count role="status" aria-live="polite">${t('search.hint')}</p>
    <ul class="search__results" id="search-results" role="listbox" aria-label="${esc(t('search.results'))}"></ul>
  </div>`;

function paint(query) {
  matches = search(query);
  active = matches.length ? 0 : -1;

  const list = overlay.querySelector('#search-results');
  const count = overlay.querySelector('[data-search-count]');
  const input = overlay.querySelector('#search-input');

  list.innerHTML = matches.map((m, i) => `
    <li class="search__result${i === active ? ' is-active' : ''}"
        id="search-opt-${i}" role="option" aria-selected="${i === active}">
      <a href="${esc(m.href)}" tabindex="-1">
        <span class="search__kind">${t(`search.kinds.${m.kind}`)}</span>
        <span class="search__title">${esc(m.title)}</span>
        <span class="search__sub">${esc(m.sub)}</span>
      </a>
    </li>`).join('');

  input.setAttribute('aria-expanded', String(matches.length > 0));
  input.setAttribute('aria-activedescendant', active >= 0 ? `search-opt-${active}` : '');

  count.textContent = query.trim().length < 2
    ? t('search.hint')
    : t('search.count', { n: matches.length });
}

function move(delta) {
  if (!matches.length) return;
  active = (active + delta + matches.length) % matches.length;
  overlay.querySelectorAll('.search__result').forEach((el, i) => {
    el.classList.toggle('is-active', i === active);
    el.setAttribute('aria-selected', String(i === active));
  });
  overlay.querySelector('#search-input')
    .setAttribute('aria-activedescendant', `search-opt-${active}`);
  overlay.querySelectorAll('.search__result')[active]
    ?.scrollIntoView({ block: 'nearest' });
}

/* --- Open / close ------------------------------------------------------ */

export function openSearch(trigger) {
  if (!index) index = buildIndex();
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.id = 'search-overlay';
    document.body.appendChild(overlay);
  }
  opener = trigger || null;
  overlay.innerHTML = shell();
  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  paint('');
  overlay.querySelector('#search-input').focus();
}

export function closeSearch() {
  if (!overlay || overlay.hidden) return;
  overlay.hidden = true;
  overlay.innerHTML = '';
  document.body.style.removeProperty('overflow');
  opener?.focus({ preventScroll: true });
  opener = null;
  matches = [];
  active = -1;
}

const isOpen = () => overlay && !overlay.hidden;

export function initSearch() {
  const onClick = (e) => {
    const trigger = e.target.closest('[data-open-search]');
    if (trigger) { e.preventDefault(); openSearch(trigger); return; }
    if (!isOpen()) return;
    if (e.target.closest('[data-search-close]')) { closeSearch(); return; }
    if (e.target.closest('.search__result a')) { closeSearch(); return; }
    if (!e.target.closest('.search')) closeSearch();
  };

  const onKeydown = (e) => {
    /* "/" opens search from anywhere, unless the visitor is typing. */
    if (!isOpen() && e.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName)) {
      e.preventDefault();
      openSearch(document.querySelector('[data-open-search]'));
      return;
    }
    if (!isOpen()) return;

    if (e.key === 'Escape') { e.preventDefault(); closeSearch(); return; }
    if (e.key === 'ArrowDown') { e.preventDefault(); move(1); return; }
    if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); return; }
    if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      const href = matches[active]?.href;
      closeSearch();
      if (href) navigate(href);
      return;
    }

    if (e.key !== 'Tab') return;
    const items = [...overlay.querySelectorAll(FOCUSABLE)];
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  };

  const onInput = (e) => {
    if (!isOpen() || !e.target.matches('#search-input')) return;
    paint(e.target.value);
  };

  document.addEventListener('click', onClick);
  document.addEventListener('keydown', onKeydown);
  document.addEventListener('input', onInput);

  return () => {
    closeSearch();
    document.removeEventListener('click', onClick);
    document.removeEventListener('keydown', onKeydown);
    document.removeEventListener('input', onInput);
  };
}
