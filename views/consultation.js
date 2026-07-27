/* ===========================================================================
   views/consultation.js — the multi-step consultation request.

   matter type → urgency → jurisdiction → your details → conflict check → confirm

   The conflict-check acknowledgement is its own step immediately before confirm,
   as the build brief requires. It is not a checkbox tucked under the submit
   button: on a law firm site it is the point at which the visitor is told, in
   terms, that nothing has started yet.

   The stepper is the margin rule — its third and final legitimate use, because
   a wizard is a sequence by definition.
   =========================================================================== */

import { t, tList, link } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, field, icon, esc, when, join,
} from '../js/render.js';
import { initWizard, hasProgress, clearProgress } from '../js/components/wizard.js';
import { observe, reset } from '../js/animate.js';
import { STEPS, matterTypes, urgencies, jurisdictions, matterTypeById } from '../data/consultation.js';
import { practiceById } from '../data/practices.js';
import { firm } from '../data/firm.js';

const RULES = {
  matterType: { required: true },
  urgency: { required: true },
  jurisdiction: { required: true },
  name: { required: true, min: 2 },
  email: { required: true, type: 'email' },
  phone: { type: 'tel' },
  organisation: {},
  summary: { required: true, min: 40 },
  counterparty: { required: true, min: 2 },
  conflict: { accept: true },
};

/* --- Stepper: the margin rule, with state ------------------------------- */

const stepper = () => `
  <ol class="rule-timeline rule-timeline--steps is-in" data-stepper>
    ${STEPS.map((s, i) => `
      <li class="rule-step" data-step-marker>
        <span class="rule-step__num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
        <span class="rule-step__title">${t(`consult.steps.${s.id}.title`)}</span>
      </li>`).join('')}
  </ol>`;

/* --- Individual steps --------------------------------------------------- */

const radioSet = (name, items, ns, { required = true } = {}) => `
  <fieldset class="choice-set">
    <legend class="u-vh">${t(`consult.steps.${name === 'matterType' ? 'matter' : 'urgency'}.title`)}</legend>
    <div class="choice-grid">
      ${items.map((item, i) => `
        <label class="choice">
          <input type="radio" name="${esc(name)}" value="${esc(item.id)}"
                 ${required && i === 0 ? '' : ''}>
          <span class="choice__body">
            <span class="choice__title">${t(`${ns}.${item.id}.label`)}</span>
            <span class="choice__note">${t(`${ns}.${item.id}.note`)}</span>
          </span>
        </label>`).join('')}
    </div>
    <p class="field__error" data-error-for="${esc(name)}"></p>
  </fieldset>`;

const checkSet = (name, items, ns) => `
  <fieldset class="choice-set">
    <legend class="u-vh">${t('consult.steps.jurisdiction.title')}</legend>
    <div class="choice-grid choice-grid--tight">
      ${items.map((item) => `
        <label class="choice choice--check">
          <input type="checkbox" name="${esc(name)}" value="${esc(item.id)}">
          <span class="choice__body">
            <span class="choice__title">${t(`${ns}.${item.id}.label`)}</span>
          </span>
        </label>`).join('')}
    </div>
    <p class="field__error" data-error-for="${esc(name)}"></p>
  </fieldset>`;

const step = (id, inner) => `
  <section class="wizard__step" data-step="${esc(id)}" hidden>
    <p class="u-eyebrow">${t('consult.stepLabel', {
      n: STEPS.findIndex((s) => s.id === id) + 1, total: STEPS.length })}</p>
    <h2 class="wizard__title">${t(`consult.steps.${id}.title`)}</h2>
    <p class="u-lead">${t(`consult.steps.${id}.lead`)}</p>
    <div class="wizard__body">${inner}</div>
  </section>`;

const wizardForm = () => `
  <form class="wizard" data-wizard novalidate>
    ${step('matter', radioSet('matterType', matterTypes, 'matterTypes'))}

    ${step('urgency', radioSet('urgency', urgencies, 'urgencies'))}

    ${step('jurisdiction', `
      ${checkSet('jurisdiction', jurisdictions, 'jurisdictionNames')}
      ${field({ name: 'jurisdictionOther', labelKey: 'consult.otherLabel',
                hintKey: 'consult.otherHint' })}`)}

    ${step('details', `
      <div class="form__row form__row--2">
        ${field({ name: 'name', labelKey: 'contact.name', required: true, autocomplete: 'name' })}
        ${field({ name: 'organisation', labelKey: 'contact.organisation',
                  autocomplete: 'organization' })}
      </div>
      <div class="form__row form__row--2">
        ${field({ type: 'email', name: 'email', labelKey: 'contact.email',
                  required: true, autocomplete: 'email' })}
        ${field({ type: 'tel', name: 'phone', labelKey: 'contact.phone',
                  autocomplete: 'tel', hintKey: 'contact.phoneHint' })}
      </div>
      ${field({ type: 'textarea', name: 'summary', labelKey: 'consult.summaryLabel',
                required: true, rows: 6, hintKey: 'consult.summaryHint' })}
      ${disclaimer('confidentiality', { block: true, ico: true })}`)}

    ${step('conflict', `
      ${disclaimer('conflictCheck', { block: true, ico: true })}
      ${field({ name: 'counterparty', labelKey: 'consult.counterpartyLabel',
                required: true, hintKey: 'consult.counterpartyHint' })}
      <div class="u-flow" style="margin-block-start:var(--s-5)">
        ${disclaimer('noRelationship', { block: true })}
        ${field({ type: 'checkbox', name: 'conflict',
                  labelKey: 'consult.conflictConfirm', required: true })}
      </div>`)}

    ${step('confirm', `
      <div class="review" data-wizard-review></div>
      <div class="u-flow" style="margin-block-start:var(--s-6)">
        ${disclaimer('noRelationship', { block: true, ico: true })}
        ${disclaimer('advertising')}
      </div>`)}

    <div data-form-summary hidden></div>

    <div class="wizard__nav">
      ${cta({ label: 'consult.back', variant: 'secondary',
              data: { 'wizard-back': 'true' } })}
      ${cta({ label: 'consult.next', variant: 'primary',
              data: { 'wizard-next': 'true' }, ico: 'arrow-right' })}
      ${cta({ label: 'consult.submit', variant: 'primary', type: 'submit', size: 'lg',
              data: { 'wizard-submit': 'true' } })}
    </div>

    <p class="form__status" data-form-status tabindex="-1" hidden></p>
    <p class="u-vh" data-wizard-live role="status" aria-live="polite"></p>
  </form>`;

/* --- Review, built from the collected answers -------------------------- */

const row = (labelKey, value, stepId) => (value
  ? `<div class="review__row">
       <dt>${t(labelKey)}</dt>
       <dd>${value}
         <a class="review__edit" href="#" data-wizard-edit="${esc(stepId)}">${
           t('consult.edit')}</a>
       </dd>
     </div>`
  : '');

const review = (a) => {
  const matter = a.matterType ? matterTypeById(a.matterType) : null;
  const practice = matter?.practice ? practiceById(matter.practice) : null;
  const juris = Array.isArray(a.jurisdiction) ? a.jurisdiction : [];

  return `
  <dl class="review__list">
    ${row('consult.reviewMatter',
          matter ? t(`matterTypes.${matter.id}.label`) : '', 'matter')}
    ${row('consult.reviewUrgency',
          a.urgency ? t(`urgencies.${a.urgency}.label`) : '', 'urgency')}
    ${row('consult.reviewJurisdiction',
          join([...juris.map((j) => t(`jurisdictionNames.${j}.label`)),
                a.jurisdictionOther], ', '), 'jurisdiction')}
    ${row('consult.reviewName', esc(a.name || ''), 'details')}
    ${row('consult.reviewOrganisation', esc(a.organisation || ''), 'details')}
    ${row('consult.reviewEmail', esc(a.email || ''), 'details')}
    ${row('consult.reviewPhone', esc(a.phone || ''), 'details')}
    ${row('consult.reviewSummary', esc(a.summary || ''), 'details')}
    ${row('consult.reviewCounterparty', esc(a.counterparty || ''), 'conflict')}
  </dl>

  ${when(practice, () => `
    <p class="review__route">
      ${icon('info', { size: 'sm' })}
      <span>${t('consult.routedTo', { practice: t(`practices.${practice.id}.name`) })}</span>
    </p>`)}`;
};

/* --- View -------------------------------------------------------------- */

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'consult.eyebrow',
      title: 'consult.title',
      lead: 'consult.lead',
      trail: [{ label: t('nav.consultation') }],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split split--aside-start">
          <aside class="split__aside reveal">
            ${stepper()}
            <p class="panel__note" style="margin-block-start:var(--s-6)">
              ${t('consult.saveNote')}
            </p>
            <p id="resume-slot"></p>
          </aside>
          <div class="reveal" style="--i:1">${wizardForm()}</div>
        </div>`,
    })}

    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'consult.altEyebrow',
      title: 'consult.altTitle',
      lead: 'consult.altLead',
      foot: `<div class="cluster">
        ${cta({ label: 'header.urgent', href: `tel:${firm.urgentLine.replace(/\s/g, '')}`,
                variant: 'primary', ico: 'phone', tel: true })}
        ${cta({ label: 'consult.contactCta', href: link('contact'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.consultation.title'),
  description: t('meta.consultation.description'),
});

let teardown = null;
let onDiscard = null;

export function init() {
  const app = document.getElementById('app');

  /* Offer to discard a saved draft, but only when there is one — an always-on
     "start again" button on a blank form is noise. */
  if (hasProgress()) {
    const slot = app.querySelector('#resume-slot');
    if (slot) {
      slot.innerHTML = cta({ label: 'consult.discard', variant: 'ghost',
                             data: { 'wizard-discard': 'true' } });
    }
    onDiscard = (e) => {
      if (!e.target.closest('[data-wizard-discard]')) return;
      e.preventDefault();
      clearProgress();
      location.reload();
    };
    document.addEventListener('click', onDiscard);
  }

  teardown = initWizard(app, { steps: STEPS, rules: RULES, review });
  observe(app);
}

export function destroy() {
  teardown?.();
  teardown = null;
  if (onDiscard) document.removeEventListener('click', onDiscard);
  onDiscard = null;
  reset();
}
