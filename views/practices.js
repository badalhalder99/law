/* ===========================================================================
   views/practices.js — practice areas index, filtered by sector.

   The filtering is entirely js/filter.js: this module supplies the items, the
   facet definition and a renderer, and never touches facet state, the URL or
   the result count.
   =========================================================================== */

import { t, link } from '../js/i18n.js';
import { band, grid, practiceCard, filterBar, pageHeader, cta, disclaimer } from '../js/render.js';
import { createFilter } from '../js/filter.js';
import { observe, reset } from '../js/animate.js';
import { practices, sectorOptions } from '../data/practices.js';

const FACETS = [
  { name: 'sector', labelKey: 'facets.sector', as: 'chips', options: sectorOptions() },
];

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'practicesIndex.eyebrow',
      title: 'practicesIndex.title',
      lead: 'practicesIndex.lead',
      trail: [{ label: t('nav.practices') }],
    })}
    ${band({
      tone: 'foolscap',
      body: `
        ${filterBar({ facets: FACETS, countKey: 'practicesIndex.count' })}
        <h2 class="u-vh">${t('practicesIndex.listHeading')}</h2>
        <div id="practice-list"></div>`,
      foot: disclaimer('noRelationship'),
    })}
    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'practicesIndex.helpEyebrow',
      title: 'practicesIndex.helpTitle',
      lead: 'practicesIndex.helpLead',
      foot: `<div class="cluster">
        ${cta({ label: 'practicesIndex.helpCta', href: link('tools/case-check'), variant: 'primary' })}
        ${cta({ label: 'nav.consultation', href: link('consultation'), variant: 'secondary',
                ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.practices.title'),
  description: t('meta.practices.description'),
});

let filter = null;

export function init() {
  filter = createFilter({
    items: practices,
    facets: FACETS,
    bar: '[data-filter-bar]',
    mount: '#practice-list',
    countKey: 'practicesIndex.count',
    emptyKeys: { title: 'filters.emptyTitle', body: 'filters.emptyBody' },
    render: (list) => grid(list, practiceCard, 3, { md: 2 }),
    /* Newly rendered cards need the reveal observer; the bands around them
       were already observed on mount. */
    onChange: () => observe(document.getElementById('practice-list')),
  });

  observe(document.getElementById('app'));
}

export function destroy() {
  filter?.destroy();
  filter = null;
  reset();
}
