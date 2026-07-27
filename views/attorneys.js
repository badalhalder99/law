/* ===========================================================================
   views/attorneys.js — directory with four facets: practice, office, seniority
   and language spoken.

   Second consumer of js/filter.js and the first with more than one axis. There
   is no filter logic in this file — only the facet definitions and a renderer.
   =========================================================================== */

import { t, link } from '../js/i18n.js';
import {
  band, grid, attorneyCard, filterBar, pageHeader, cta, disclaimer,
} from '../js/render.js';
import { createFilter } from '../js/filter.js';
import { observe, reset } from '../js/animate.js';
import { attorneys, seniorityOptions, langOptions } from '../data/attorneys.js';
import { practiceOptions } from '../data/practices.js';
import { offices } from '../data/offices.js';

const FACETS = [
  {
    name: 'practice', labelKey: 'facets.practice', options: practiceOptions(),
    /* `practices` is an array on the record, which the engine's default match
       already handles — declared explicitly here only for legibility. */
    match: (a, value) => a.practices.includes(value),
  },
  {
    name: 'office', labelKey: 'facets.office',
    options: offices.map((o) => ({ value: o.id, labelKey: `offices.${o.id}.city` })),
  },
  { name: 'seniority', labelKey: 'facets.seniority', options: seniorityOptions() },
  {
    name: 'lang', labelKey: 'facets.lang', options: langOptions(),
    match: (a, value) => a.langs.includes(value),
  },
];

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'attorneysIndex.eyebrow',
      title: 'attorneysIndex.title',
      lead: 'attorneysIndex.lead',
      trail: [{ label: t('nav.attorneys') }],
    })}
    ${band({
      tone: 'foolscap',
      body: `
        ${filterBar({ facets: FACETS, countKey: 'attorneysIndex.count' })}
        <h2 class="u-vh">${t('attorneysIndex.listHeading')}</h2>
        <div id="attorney-list"></div>`,
      foot: `<div class="u-flow">
        <p class="u-meta">${t('attorneysIndex.subsetNote')}</p>
        ${disclaimer('jurisdiction')}
      </div>`,
    })}
    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'attorneysIndex.helpEyebrow',
      title: 'attorneysIndex.helpTitle',
      lead: 'attorneysIndex.helpLead',
      foot: `<div class="cluster">
        ${cta({ label: 'nav.consultation', href: link('consultation'), variant: 'primary' })}
        ${cta({ label: 'attorneysIndex.careersCta', href: link('careers'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.attorneys.title'),
  description: t('meta.attorneys.description'),
});

let filter = null;

export function init() {
  filter = createFilter({
    items: attorneys,
    facets: FACETS,
    bar: '[data-filter-bar]',
    mount: '#attorney-list',
    countKey: 'attorneysIndex.count',
    render: (list) => grid(list, attorneyCard, 4, { md: 2 }),
    onChange: () => observe(document.getElementById('attorney-list')),
  });
  observe(document.getElementById('app'));
}

export function destroy() {
  filter?.destroy();
  filter = null;
  reset();
}
