/* ===========================================================================
   views/career-detail.js — one role, plus the application form.

   The form validates locally and shows a success state. Nothing is submitted:
   there is no backend, and a demo that appears to send an application would be
   worse than one that plainly does not.
   =========================================================================== */

import { t, tList, link, date } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, factList, pill, icon, field, fieldset,
  when, esc, jobCard, grid, linkArrow,
} from '../js/render.js';
import { createForm } from '../js/components/form.js';
import { observe, reset } from '../js/animate.js';
import { jobs, jobById, closingSoon, isOpen } from '../data/careers.js';
import { attorneysByPractice } from '../data/attorneys.js';
import { firm } from '../data/firm.js';

const RULES = {
  name: { required: true, min: 2 },
  email: { required: true, type: 'email' },
  phone: { type: 'tel' },
  location: { required: true },
  statement: { required: true, min: 80 },
  confidential: { accept: true },
};

const applicationForm = (job) => `
  <form class="stack" data-apply-form novalidate>
    ${fieldset('careerDetail.aboutYou', `
      <div class="form__row form__row--2">
        ${field({ name: 'name', labelKey: 'careerDetail.name', required: true,
                  autocomplete: 'name' })}
        ${field({ type: 'email', name: 'email', labelKey: 'careerDetail.email',
                  required: true, autocomplete: 'email' })}
      </div>
      <div class="form__row form__row--2">
        ${field({ type: 'tel', name: 'phone', labelKey: 'careerDetail.phone',
                  autocomplete: 'tel', hintKey: 'careerDetail.phoneHint' })}
        ${field({ name: 'location', labelKey: 'careerDetail.location', required: true })}
      </div>`)}

    ${fieldset('careerDetail.aboutRole', `
      ${field({ type: 'textarea', name: 'statement', labelKey: 'careerDetail.statement',
                required: true, rows: 7, hintKey: 'careerDetail.statementHint' })}
      ${field({ type: 'select', name: 'source', labelKey: 'careerDetail.source',
                options: [
                  { value: 'site', labelKey: 'careerDetail.sourceSite' },
                  { value: 'referral', labelKey: 'careerDetail.sourceReferral' },
                  { value: 'directory', labelKey: 'careerDetail.sourceDirectory' },
                  { value: 'event', labelKey: 'careerDetail.sourceEvent' },
                ] })}`)}

    <div class="u-flow">
      ${disclaimer('confidentiality', { block: true, ico: true })}
      ${field({ type: 'checkbox', name: 'confidential',
                labelKey: 'careerDetail.confirm', required: true })}
    </div>

    <div data-form-summary hidden></div>

    <p class="field__hint">${t('careerDetail.cvNote')}</p>

    <div class="cluster">
      ${cta({ label: 'careerDetail.submit', type: 'submit', variant: 'primary', size: 'lg' })}
      ${cta({ label: 'careerDetail.emailInstead',
              href: `mailto:${firm.graduates}?subject=${encodeURIComponent(t(`careers.${job.id}.title`))}`,
              variant: 'secondary', ico: 'mail' })}
    </div>

    <p class="form__status" data-form-status tabindex="-1" hidden></p>
  </form>`;

export default (ctx) => {
  const job = jobById(ctx.params.id);
  if (!job) throw new Error(`unknown role: ${ctx.params.id}`);

  const ns = `careers.${job.id}`;
  const open = isOpen(job);
  const soon = closingSoon(job);
  const others = jobs.filter((j) => j.id !== job.id && isOpen(j)).slice(0, 2);
  const contacts = job.practice ? attorneysByPractice(job.practice).slice(0, 1) : [];

  return `
  <div class="view">
    ${pageHeader({
      eyebrow: `jobTypes.${job.type}`,
      title: `${ns}.title`,
      lead: `${ns}.line`,
      trail: [
        { label: t('nav.careers'), href: link('careers') },
        { label: t(`${ns}.title`) },
      ],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split">
          <div class="u-flow-lg">
            <div class="prose reveal">
              <h2 class="h-section">${t('careerDetail.about')}</h2>
              ${tList(`${ns}.about`).map((p) => `<p>${p}</p>`).join('')}
            </div>

            <div class="reveal" style="--i:1">
              <h2 class="h-section">${t('careerDetail.responsibilities')}</h2>
              <ul class="tick-list">
                ${tList(`${ns}.responsibilities`).map((r) => `
                  <li>${icon('check', { size: 'sm' })}<span>${r}</span></li>`).join('')}
              </ul>
            </div>

            <div class="reveal" style="--i:2">
              <h2 class="h-section">${t('careerDetail.requirements')}</h2>
              <ul class="tick-list">
                ${tList(`${ns}.requirements`).map((r) => `
                  <li>${icon('check', { size: 'sm' })}<span>${r}</span></li>`).join('')}
              </ul>
            </div>
          </div>

          <aside class="split__aside reveal" style="--i:1">
            <div class="panel">
              <h2 class="panel__title">${t('careerDetail.details')}</h2>
              ${factList([
                { labelKey: 'careerDetail.type', value: pill(t(`jobTypes.${job.type}`)) },
                { labelKey: 'careerDetail.office', value: t(`offices.${job.office}.city`) },
                { labelKey: 'careerDetail.practiceLabel',
                  value: job.practice
                    ? `<a class="pill pill--link" href="${link(`practices/${job.practice}`)}">${
                        t(`practices.${job.practice}.name`)}</a>`
                    : t('careerDetail.businessServices') },
                { labelKey: 'careerDetail.experience',
                  value: job.years ? t('careerDetail.years', { years: job.years }) : '' },
                { labelKey: 'careerDetail.posted',
                  value: `<time datetime="${esc(job.posted)}">${date(job.posted)}</time>` },
                { labelKey: 'careerDetail.closes',
                  value: `<time datetime="${esc(job.closes)}">${date(job.closes)}</time>${
                    soon ? ` ${pill(t('careerDetail.closingSoon'), 'solid')}` : ''}` },
              ])}
              ${when(!open, () => `<p class="panel__note">${t('careerDetail.closed')}</p>`)}
              ${when(contacts.length, () => `
                <p class="panel__note">${t('careerDetail.questions')}
                  <a href="${link(`attorneys/${contacts[0].id}`)}">${
                    t(`attorneys.${contacts[0].id}.name`)}</a>.</p>`)}
            </div>
          </aside>
        </div>`,
    })}

    ${band({
      tone: 'bone', ruled: true, split: true,
      eyebrow: 'careerDetail.applyEyebrow',
      title: 'careerDetail.applyTitle',
      lead: 'careerDetail.applyLead',
      body: applicationForm(job),
    })}

    ${when(others.length, () => band({
      tone: 'foolscap', tight: true, split: true,
      eyebrow: 'careerDetail.otherEyebrow',
      title: 'careerDetail.otherTitle',
      body: grid(others, jobCard, 2),
      foot: linkArrow('careerDetail.allRoles', `${link('careers')}#roles`),
    }))}
  </div>`;
};

export const meta = (ctx) => {
  const job = jobById(ctx.params.id);
  if (!job) return {};
  return {
    title: `${t(`careers.${job.id}.title`)} — ${t('meta.titleSuffix')}`,
    description: t(`careers.${job.id}.line`),
  };
};

let form = null;

export function init() {
  form = createForm(document.querySelector('[data-apply-form]'), {
    rules: RULES,
    successKeys: { title: 'careerDetail.successTitle', body: 'careerDetail.successBody' },
  });
  observe(document.getElementById('app'));
}

export function destroy() {
  form?.destroy();
  form = null;
  reset();
}
