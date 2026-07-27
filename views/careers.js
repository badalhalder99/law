/* ===========================================================================
   views/careers.js — open roles (filtered), life at the firm, and the graduate
   programme with its application timeline.

   The programme timeline is a genuine sequence, so it uses ruleTimeline() — the
   same widget as the matter process and the firm history, not a third variant.
   =========================================================================== */

import { t, tList, link, date } from '../js/i18n.js';
import {
  band, grid, jobCard, filterBar, pageHeader, cta, ruleTimeline, icon, stat,
  disclaimer, when, esc, linkArrow,
} from '../js/render.js';
import { createFilter } from '../js/filter.js';
import { observe, reset } from '../js/animate.js';
import { jobs, jobTypeOptions, gradSteps, isOpen } from '../data/careers.js';
import { practiceOptions } from '../data/practices.js';
import { offices } from '../data/offices.js';
import { firm } from '../data/firm.js';

const FACETS = [
  { name: 'type', labelKey: 'facets.type', options: jobTypeOptions(),
    match: (j, value) => j.type === value },
  { name: 'office', labelKey: 'facets.office',
    options: offices.map((o) => ({ value: o.id, labelKey: `offices.${o.id}.city` })) },
  { name: 'practice', labelKey: 'facets.practice', options: practiceOptions(),
    match: (j, value) => j.practice === value },
];

const LIFE = ['training', 'secondments', 'hours', 'mentoring'];

const lifeCard = (l) => `
  <article class="card card--quiet card--why reveal" style="--i:${l.i}">
    <span class="card__icon">${icon(l.icon, { size: 'lg' })}</span>
    <h3 class="card__title">${t(`careers.life.${l.key}.title`)}</h3>
    <p class="card__body">${t(`careers.life.${l.key}.body`)}</p>
  </article>`;

const LIFE_ICONS = { training: 'document', secondments: 'globe-2', hours: 'clock', mentoring: 'users' };

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'careersIndex.eyebrow',
      title: 'careersIndex.title',
      lead: 'careersIndex.lead',
      trail: [{ label: t('nav.careers') }],
    })}

    ${band({
      tone: 'basalt', tight: true,
      body: grid([
        { value: firm.lawyers, labelKey: 'careersIndex.statLawyers' },
        { value: firm.officeCount, labelKey: 'careersIndex.statOffices' },
        { value: firm.nationalities, labelKey: 'careersIndex.statNationalities' },
        { value: firm.workingLanguages, labelKey: 'careersIndex.statLanguages' },
      ], stat, 4, { md: 2, sm: 2, cls: 'grid--tight' }),
    })}

    ${band({
      id: 'roles', tone: 'foolscap',
      eyebrow: 'careersIndex.rolesEyebrow',
      title: 'careersIndex.rolesTitle',
      lead: 'careersIndex.rolesLead',
      body: `
        ${filterBar({ facets: FACETS, countKey: 'careersIndex.count' })}
        <div id="job-list"></div>`,
    })}

    ${band({
      tone: 'bone', ruled: true, split: true,
      eyebrow: 'careersIndex.lifeEyebrow',
      title: 'careersIndex.lifeTitle',
      lead: 'careersIndex.lifeLead',
      body: grid(LIFE.map((key) => ({ key, icon: LIFE_ICONS[key] })), lifeCard, 4, { md: 2 }),
    })}

    ${band({
      id: 'graduates', tone: 'basalt', split: true,
      eyebrow: 'careers.grad.eyebrow',
      title: 'careers.grad.title',
      lead: 'careers.grad.lead',
      body: `
        <div class="split">
          <div class="prose reveal">
            ${tList('careers.grad.body').map((p) => `<p>${p}</p>`).join('')}
          </div>
          <div class="split__aside reveal" style="--i:1">
            <div class="panel">
              <h3 class="panel__title">${t('careers.grad.datesTitle')}</h3>
              <ul class="contact-list">
                ${tList('careers.grad.dates').map((d) => `
                  <li>${icon('calendar', { size: 'sm' })}<span>${d}</span></li>`).join('')}
              </ul>
              <p class="panel__note">${t('careers.grad.datesNote')}</p>
            </div>
          </div>
        </div>
        <div style="margin-block-start:var(--s-9)">
          ${ruleTimeline(gradSteps.map((id) => ({ id })), 'careers.grad.steps')}
        </div>`,
      foot: linkArrow('careers.grad.cta', link('careers/trainee-paris')),
    })}

    ${band({
      tone: 'foolscap', tight: true, split: true,
      eyebrow: 'careersIndex.applyEyebrow',
      title: 'careersIndex.applyTitle',
      lead: 'careersIndex.applyLead',
      foot: `<div class="u-flow">
        ${disclaimer('confidentiality')}
        <div class="cluster">
          ${cta({ label: 'careersIndex.rolesCta', href: `${link('careers')}#roles`,
                  variant: 'primary' })}
          ${cta({ label: 'careersIndex.contactCta', href: link('contact'),
                  variant: 'secondary', ico: 'arrow-right' })}
        </div>
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.careers.title'),
  description: t('meta.careers.description'),
});

let filter = null;

export function init() {
  filter = createFilter({
    /* Closed roles are dropped rather than shown greyed out: a careers page
       listing a role nobody can apply for wastes the reader's time. */
    items: jobs.filter((j) => isOpen(j)),
    facets: FACETS,
    bar: '[data-filter-bar]',
    mount: '#job-list',
    countKey: 'careersIndex.count',
    emptyKeys: { title: 'careersIndex.emptyTitle', body: 'careersIndex.emptyBody' },
    render: (list) => grid(list, jobCard, 2),
    onChange: () => observe(document.getElementById('job-list')),
  });
  observe(document.getElementById('app'));
}

export function destroy() {
  filter?.destroy();
  filter = null;
  reset();
}
