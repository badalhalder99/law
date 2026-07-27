/* ===========================================================================
   views/insights.js — insights index, filtered by type and practice.

   Legal alerts are time-sensitive and render visually distinct from long-form:
   insightCard() marks them, and the most recent alert is pulled out above the
   grid so it is not buried among the guides.
   =========================================================================== */

import { t, link, date } from '../js/i18n.js';
import {
  band, grid, insightCard, filterBar, pageHeader, cta, icon, esc, when, linkArrow,
} from '../js/render.js';
import { createFilter } from '../js/filter.js';
import { createForm } from '../js/components/form.js';
import { field } from '../js/render.js';
import { observe, reset } from '../js/animate.js';
import { insights, insightTypeOptions } from '../data/insights.js';
import { practiceOptions } from '../data/practices.js';

const FACETS = [
  { name: 'type', labelKey: 'facets.type', options: insightTypeOptions(),
    match: (i, value) => i.type === value },
  { name: 'practice', labelKey: 'facets.practice', options: practiceOptions() },
];

const byDate = (a, b) => b.date.localeCompare(a.date);

const latestAlert = () =>
  [...insights].filter((i) => i.type === 'alert').sort(byDate)[0];

const alertBanner = (a) => `
  <a class="alert-banner reveal" href="${link(`insights/${a.slug}`)}">
    <span class="alert-banner__flag">
      ${icon('alert', { size: 'sm' })}<span>${t('insightTypes.alert')}</span>
    </span>
    <span class="alert-banner__body">
      <span class="alert-banner__title">${t(`insights.${a.slug}.title`)}</span>
      <time class="alert-banner__date" datetime="${esc(a.date)}">${date(a.date)}</time>
    </span>
    ${icon('arrow-right', { size: 'sm', dirty: true })}
  </a>`;

const newsletter = () => `
  <form class="newsletter" data-newsletter-form novalidate>
    <div class="newsletter__fields">
      ${field({ type: 'email', name: 'email', labelKey: 'footer.newsletterEmail',
                required: true, autocomplete: 'email' })}
      ${field({ type: 'checkbox', name: 'consent', labelKey: 'insightsIndex.consent',
                required: true })}
    </div>
    <div data-form-summary hidden></div>
    ${cta({ label: 'footer.newsletterCta', type: 'submit', variant: 'primary' })}
    <p class="form__status" data-form-status tabindex="-1" hidden></p>
  </form>`;

export default () => {
  const alert = latestAlert();
  return `
  <div class="view">
    ${pageHeader({
      eyebrow: 'insightsIndex.eyebrow',
      title: 'insightsIndex.title',
      lead: 'insightsIndex.lead',
      trail: [{ label: t('nav.insights') }],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        ${when(alert, () => alertBanner(alert))}
        ${filterBar({ facets: FACETS, countKey: 'insightsIndex.count' })}
        <h2 class="u-vh">${t('insightsIndex.listHeading')}</h2>
        <div id="insight-list"></div>`,
    })}

    ${band({
      tone: 'basalt', split: true,
      eyebrow: 'insightsIndex.signupEyebrow',
      title: 'insightsIndex.signupTitle',
      lead: 'insightsIndex.signupLead',
      body: newsletter(),
      foot: linkArrow('insightsIndex.contactCta', link('contact')),
    })}
  </div>`;
};

export const meta = () => ({
  title: t('meta.insights.title'),
  description: t('meta.insights.description'),
});

let filter = null;
let form = null;

export function init() {
  filter = createFilter({
    items: [...insights].sort(byDate),
    facets: FACETS,
    bar: '[data-filter-bar]',
    mount: '#insight-list',
    countKey: 'insightsIndex.count',
    render: (list) => grid(list, insightCard, 3, { md: 2 }),
    onChange: () => observe(document.getElementById('insight-list')),
  });

  form = createForm(document.querySelector('[data-newsletter-form]'), {
    rules: { email: { required: true, type: 'email' }, consent: { accept: true } },
    successKeys: { title: 'insightsIndex.successTitle', body: 'insightsIndex.successBody' },
  });

  observe(document.getElementById('app'));
}

export function destroy() {
  filter?.destroy();
  form?.destroy();
  filter = null;
  form = null;
  reset();
}
