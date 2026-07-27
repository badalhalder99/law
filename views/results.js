/* ===========================================================================
   views/results.js — results index, filtered by practice, outcome and office.

   The past-results disclaimer is mandatory here AND on every detail view; it
   sits directly under the filter bar rather than at the foot of the page, so
   it is read before the outcomes rather than after them.
   =========================================================================== */

import { t, link } from '../js/i18n.js';
import {
  band, grid, resultCard, filterBar, pageHeader, cta, disclaimer, stat,
} from '../js/render.js';
import { createFilter } from '../js/filter.js';
import { observe, reset } from '../js/animate.js';
import { results, outcomeOptions } from '../data/results.js';
import { practiceOptions } from '../data/practices.js';
import { offices } from '../data/offices.js';
import { firm } from '../data/firm.js';

const FACETS = [
  { name: 'practice', labelKey: 'facets.practice', options: practiceOptions() },
  { name: 'outcome', labelKey: 'facets.outcome', options: outcomeOptions(),
    match: (r, value) => r.outcomeType === value },
  { name: 'office', labelKey: 'facets.office',
    options: offices.map((o) => ({ value: o.id, labelKey: `offices.${o.id}.city` })) },
];

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'resultsIndex.eyebrow',
      title: 'resultsIndex.title',
      lead: 'resultsIndex.lead',
      trail: [{ label: t('nav.results') }],
    })}

    ${band({
      tone: 'basalt', tight: true,
      body: grid([
        { value: firm.mattersClosed, labelKey: 'resultsIndex.statMatters' },
        { value: firm.valueAdvisedUSDbn, decimals: 1, labelKey: 'resultsIndex.statValue' },
        { value: firm.arbitrations, labelKey: 'resultsIndex.statArbitrations' },
        { value: firm.jurisdictions, labelKey: 'resultsIndex.statJurisdictions' },
      ], stat, 4, { md: 2, sm: 2, cls: 'grid--tight' }),
    })}

    ${band({
      tone: 'foolscap',
      body: `
        ${filterBar({ facets: FACETS, countKey: 'resultsIndex.count' })}
        <div class="reveal" style="margin-block-end:var(--s-7)">
          ${disclaimer('pastResults', { block: true, ico: true })}
        </div>
        <h2 class="u-vh">${t('resultsIndex.listHeading')}</h2>
        <div id="result-list"></div>`,
    })}

    ${band({
      tone: 'bone', ruled: true, split: true,
      eyebrow: 'resultsIndex.helpEyebrow',
      title: 'resultsIndex.helpTitle',
      lead: 'resultsIndex.helpLead',
      foot: `<div class="cluster">
        ${cta({ label: 'nav.consultation', href: link('consultation'), variant: 'primary' })}
        ${cta({ label: 'resultsIndex.peopleCta', href: link('attorneys'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.results.title'),
  description: t('meta.results.description'),
});

let filter = null;

export function init() {
  filter = createFilter({
    items: results,
    facets: FACETS,
    bar: '[data-filter-bar]',
    mount: '#result-list',
    countKey: 'resultsIndex.count',
    render: (list) => grid(list, resultCard, 3, { md: 2 }),
    onChange: () => observe(document.getElementById('result-list')),
  });
  observe(document.getElementById('app'));
}

export function destroy() {
  filter?.destroy();
  filter = null;
  reset();
}
