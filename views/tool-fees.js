/* ===========================================================================
   views/tool-fees.js — how the four fee bases work, and an indicative estimator.

   The estimator prints a RANGE and repeats that it is indicative. Contingency
   is shown as unavailable in the jurisdictions that do not permit it rather
   than quietly omitted — a visitor who has heard of no-win-no-fee deserves to
   be told why it is not on the table.
   =========================================================================== */

import { t, link, cur, n } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, accordion, field, icon, esc, when, pill,
} from '../js/render.js';
import { initAccordions } from '../js/components/accordion.js';
import { observe, reset } from '../js/animate.js';
import { bands, BASES, estimate, defaultBand, contingencyAllowed } from '../data/fees.js';
import { matterTypes } from '../data/consultation.js';
import { offices } from '../data/offices.js';

const estimatorForm = () => `
  <form class="estimator" data-estimator novalidate>
    <div class="form__row form__row--2">
      ${field({ type: 'select', name: 'matter', labelKey: 'feesTool.matter',
                options: matterTypes.filter((m) => m.id !== 'unsure')
                  .map((m) => ({ value: m.id, labelKey: `matterTypes.${m.id}.label` })) })}
      ${field({ type: 'select', name: 'jurisdiction', labelKey: 'feesTool.jurisdiction',
                options: offices.map((o) => ({ value: o.country,
                                               labelKey: `countries.${o.country}` })) })}
    </div>
    <div class="form__row form__row--2">
      ${field({ type: 'select', name: 'band', labelKey: 'feesTool.band',
                options: bands.map((b) => ({ value: b.id, labelKey: `feesTool.bands.${b.id}` })) })}
      ${field({ type: 'select', name: 'basis', labelKey: 'feesTool.basis',
                options: BASES.map((b) => ({ value: b, labelKey: `feeTypes.${b}.name` })) })}
    </div>
    ${field({ type: 'number', name: 'recovery', labelKey: 'feesTool.recovery',
              hintKey: 'feesTool.recoveryHint', min: 0, step: 100000 })}
  </form>`;

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'feesTool.eyebrow',
      title: 'feesTool.title',
      lead: 'feesTool.lead',
      trail: [
        { label: t('nav.practices'), href: link('practices') },
        { label: t('nav.fees') },
      ],
    })}

    ${band({
      tone: 'foolscap', split: true,
      eyebrow: 'feesTool.basesEyebrow',
      title: 'feesTool.basesTitle',
      lead: 'feesTool.basesLead',
      body: accordion(BASES.map((id) => ({ id })), 'feesTool.bases',
                      { open: 0, keys: ['q', 'a'] }),
    })}

    ${band({
      tone: 'bone', ruled: true, split: true,
      eyebrow: 'feesTool.estimatorEyebrow',
      title: 'feesTool.estimatorTitle',
      lead: 'feesTool.estimatorLead',
      body: `
        <div class="split">
          <div>${estimatorForm()}</div>
          <aside class="split__aside">
            <div class="panel estimate" data-estimate aria-live="polite"></div>
          </aside>
        </div>`,
      foot: `<div class="u-flow">
        ${disclaimer('notAdvice', { block: true, ico: true })}
        ${disclaimer('noRelationship')}
      </div>`,
    })}

    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'feesTool.nextEyebrow',
      title: 'feesTool.nextTitle',
      lead: 'feesTool.nextLead',
      foot: `<div class="cluster">
        ${cta({ label: 'nav.consultation', href: link('consultation'), variant: 'primary' })}
        ${cta({ label: 'feesTool.checklistCta', href: link('tools/checklist'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.fees.title'),
  description: t('meta.fees.description'),
});

/* --- Behaviour ---------------------------------------------------------- */

let teardownAccordions = null;
let onInput = null;

const money = (value) => cur(value, 'USD', { maximumFractionDigits: 0 });

function render(form, out) {
  const matter = form.elements.matter.value;
  const jurisdiction = form.elements.jurisdiction.value;
  const basis = form.elements.basis.value || 'hourly';
  const bandId = form.elements.band.value
    || (matter ? defaultBand[matter] : 'standard') || 'standard';
  const recovery = Number(form.elements.recovery.value) || 0;

  /* Keep the band select honest: if the visitor has not touched it, show the
     default for the matter they picked rather than a stale value. */
  if (!form.elements.band.value && bandId) form.elements.band.value = bandId;

  /* The recovery input is only meaningful for a contingency arrangement. */
  const recoveryField = form.querySelector('[data-field="recovery"]');
  if (recoveryField) recoveryField.hidden = basis !== 'contingency';

  const blocked = basis === 'contingency' && jurisdiction
    && contingencyAllowed[jurisdiction] === false;

  if (blocked) {
    out.innerHTML = `
      <h2 class="panel__title">${t('feesTool.resultTitle')}</h2>
      <p class="estimate__blocked">
        ${icon('alert', { size: 'sm' })}
        <span>${t('feesTool.contingencyBlocked', {
          country: t(`countries.${jurisdiction}`) })}</span>
      </p>
      <p class="panel__note">${t('feesTool.contingencyAlt')}</p>`;
    return;
  }

  const result = estimate(bandId, basis, recovery);

  const figure = result.kind === 'percent'
    ? `
      <p class="estimate__value"><bdi>${n(result.from)}–${n(result.to)}%</bdi></p>
      <p class="estimate__unit">${t('feesTool.ofRecovery')}</p>
      ${when(result.recovery, () => `
        <p class="estimate__derived">${t('feesTool.onRecovery', {
          from: money(result.recovery.from), to: money(result.recovery.to) })}</p>`)}
      <p class="panel__note">${t('feesTool.contingencyFloor', { floor: money(result.floor) })}</p>`
    : `
      <p class="estimate__value"><bdi>${money(result.from)} – ${money(result.to)}</bdi></p>
      <p class="estimate__unit">${t(result.kind === 'monthly'
          ? 'feesTool.perMonth' : 'feesTool.totalFees')}</p>
      ${when(result.hours, () => `
        <p class="estimate__derived">${t('feesTool.derivedFrom', {
          from: n(result.hours[0]), to: n(result.hours[1]),
          rate: money(result.rate) })}</p>`)}`;

  out.innerHTML = `
    <h2 class="panel__title">${t('feesTool.resultTitle')}</h2>
    ${figure}
    <p class="cluster" style="margin-block-start:var(--s-4)">
      ${pill(t(`feeTypes.${basis}.name`), 'accent')}
      ${pill(t(`feesTool.bandsShort.${bandId}`))}
    </p>
    <p class="panel__note">${t(`feeTypes.${basis}.line`)}</p>
    <p class="estimate__caveat">${icon('info', { size: 'sm' })}
      <span>${t('feesTool.caveat')}</span></p>
    <div class="stack" style="margin-block-start:var(--s-5)">
      ${cta({ label: 'feesTool.quoteCta', href: link('consultation'),
              variant: 'primary', block: true })}
    </div>`;
}

export function init() {
  const app = document.getElementById('app');
  teardownAccordions = initAccordions(app);

  const form = app.querySelector('[data-estimator]');
  const out = app.querySelector('[data-estimate]');
  if (form && out) {
    /* Open on a sensible default so the panel is never empty. */
    form.elements.matter.value = 'transaction';
    form.elements.band.value = defaultBand.transaction;
    form.elements.basis.value = 'hourly';
    form.elements.jurisdiction.value = 'ae';

    onInput = () => render(form, out);
    form.addEventListener('input', onInput);
    form.addEventListener('change', onInput);
    render(form, out);
  }

  observe(app);
}

export function destroy() {
  teardownAccordions?.();
  teardownAccordions = null;
  const form = document.querySelector('[data-estimator]');
  if (form && onInput) {
    form.removeEventListener('input', onInput);
    form.removeEventListener('change', onInput);
  }
  onInput = null;
  reset();
}
