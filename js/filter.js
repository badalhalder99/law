/* ===========================================================================
   filter.js — the ONE filter engine. Attorneys, results, insights, careers and
   the practices index all drive this; no view module contains filter logic.

   It owns:
     · facet state
     · URL query sync  (/attorneys?practice=corporate&office=dubai)
     · re-render of the list region only
     · the result count and its aria-live announcement
     · the empty state

   createFilter({ items, facets, render, mount, ... }) -> { destroy, apply }
   =========================================================================== */

import { t } from './i18n.js';
import { setQuery, parse } from './router.js';
import { emptyState, esc } from './render.js';

/**
 * facets: [{
 *   name:     'practice',            // also the query parameter
 *   labelKey: 'facets.practice',
 *   options:  [{ value, labelKey }],
 *   match?:   (item, value) => boolean,   // defaults below
 * }]
 *
 * The default match handles the two shapes the data actually uses: a scalar
 * field (office: 'dubai') and an array field (practices: ['ip','tax']).
 */
const defaultMatch = (item, value, name) => {
  const field = item[name];
  if (Array.isArray(field)) return field.includes(value);
  return String(field) === String(value);
};

export function createFilter({
  items,
  facets,
  render,
  mount,
  bar,
  countKey = 'common.showingCount',
  emptyKeys = { title: 'filters.emptyTitle', body: 'filters.emptyBody' },
  onChange,
}) {
  const mountEl = typeof mount === 'string' ? document.querySelector(mount) : mount;
  const barEl = typeof bar === 'string' ? document.querySelector(bar) : bar;
  if (!mountEl) return { destroy() {}, apply() {} };

  /* --- State ------------------------------------------------------------ */

  const state = Object.create(null);
  const fromUrl = parse().query;
  for (const facet of facets) {
    const value = fromUrl.get(facet.name);
    if (value && facet.options.some((o) => o.value === value)) state[facet.name] = value;
  }

  const filtered = () => items.filter((item) =>
    facets.every((facet) => {
      const value = state[facet.name];
      if (!value) return true;
      return facet.match ? facet.match(item, value) : defaultMatch(item, value, facet.name);
    }));

  /* --- Render ----------------------------------------------------------- */

  function paint() {
    const list = filtered();

    mountEl.innerHTML = list.length
      ? render(list)
      : emptyState(emptyKeys.title, emptyKeys.body,
          `<button class="btn btn--secondary" type="button" data-filter-reset>${
            t('common.clearFilters')}</button>`);

    /* The count is inside an aria-live region, so writing it here is what
       announces the new result total to a screen-reader user. */
    const countEl = barEl?.querySelector('[data-filter-count]');
    if (countEl) countEl.textContent = t(countKey, { n: list.length, total: items.length });

    /* Reflect state on the controls so a URL-driven render shows the right
       selection without the view having to do it. */
    barEl?.querySelectorAll('[data-facet]').forEach((el) => {
      const current = state[el.dataset.facet] || '';
      if (el.tagName === 'SELECT') el.value = current;
    });
    barEl?.querySelectorAll('[data-facet-value]').forEach((el) => {
      const { facet, facetValue } = el.dataset;
      el.setAttribute('aria-pressed', String((state[facet] || '') === facetValue));
    });

    const anyActive = facets.some((f) => state[f.name]);
    barEl?.querySelectorAll('[data-filter-reset]').forEach((el) => {
      el.hidden = !anyActive;
    });

    onChange?.(list, { ...state });
    return list;
  }

  /** Write the active facets into the hash query without a full re-render. */
  function syncUrl() {
    const params = {};
    for (const facet of facets) if (state[facet.name]) params[facet.name] = state[facet.name];
    setQuery(params);
  }

  function set(name, value) {
    if (value) state[name] = value;
    else delete state[name];
    syncUrl();
    paint();
  }

  function clear() {
    for (const key of Object.keys(state)) delete state[key];
    syncUrl();
    paint();
  }

  /* --- Events ----------------------------------------------------------- */

  const onSelect = (e) => {
    const el = e.target.closest('[data-facet]');
    if (!el || el.tagName !== 'SELECT') return;
    set(el.dataset.facet, el.value);
  };

  const onClick = (e) => {
    const reset = e.target.closest('[data-filter-reset]');
    if (reset) { e.preventDefault(); clear(); return; }

    const chip = e.target.closest('[data-facet-value]');
    if (!chip) return;
    e.preventDefault();
    const { facet, facetValue } = chip.dataset;
    /* Chips are a single-select toggle: pressing the active one clears it. */
    set(facet, state[facet] === facetValue ? '' : facetValue);
  };

  barEl?.addEventListener('change', onSelect);
  document.addEventListener('click', onClick);

  paint();

  return {
    apply: paint,
    get state() { return { ...state }; },
    destroy() {
      barEl?.removeEventListener('change', onSelect);
      document.removeEventListener('click', onClick);
    },
  };
}
