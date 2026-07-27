/* ===========================================================================
   views/tool-limitation.js — limitation-period checker.

   The build brief requires a "this is not legal advice" gate that is ACCEPTED
   BEFORE the tool returns a result. That is implemented literally: the form is
   inert and the result region says nothing until the acknowledgement is ticked.
   The gate is not a dismissible banner and it does not remember a previous
   visit — on this particular tool, being told again is the point.
   =========================================================================== */

import { t, link, date, year, n } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, field, icon, esc, when, pill, factList,
} from '../js/render.js';
import { observe, reset } from '../js/animate.js';
import { MATTERS, JURISDICTIONS, LIMITS, assess } from '../data/limitation.js';

const today = () => new Date().toISOString().slice(0, 10);

const gate = () => `
  <div class="gate" data-gate>
    <h2 class="gate__title">
      ${icon('alert', { size: 'lg' })}
      ${t('limitation.gateTitle')}
    </h2>
    ${disclaimer('notAdvice', { block: true })}
    <ul class="tick-list gate__points">
      ${['accrual', 'facts', 'forum', 'advice'].map((k) => `
        <li>${icon('check', { size: 'sm' })}<span>${t(`limitation.gatePoints.${k}`)}</span></li>`).join('')}
    </ul>
    <div class="field field--check gate__accept">
      <input type="checkbox" id="gate-accept" data-gate-accept>
      <label class="field__label" for="gate-accept">${t('limitation.gateAccept')}</label>
    </div>
  </div>`;

const checkerForm = () => `
  <form class="checker" data-checker novalidate>
    <div class="form__row form__row--2">
      ${field({ type: 'select', name: 'matter', labelKey: 'limitation.matter',
                options: MATTERS.map((m) => ({ value: m, labelKey: `limitation.matters.${m}` })) })}
      ${field({ type: 'select', name: 'jurisdiction', labelKey: 'limitation.jurisdiction',
                options: JURISDICTIONS.map((j) => ({ value: j, labelKey: `countries.${j}` })) })}
    </div>
    ${field({ type: 'date', name: 'from', labelKey: 'limitation.from',
              hintKey: 'limitation.fromHint', max: today() })}
  </form>`;

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'limitation.eyebrow',
      title: 'limitation.title',
      lead: 'limitation.lead',
      trail: [
        { label: t('nav.practices'), href: link('practices') },
        { label: t('nav.limitation') },
      ],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        ${gate()}
        <div class="split checker__wrap" data-checker-wrap aria-hidden="true">
          <div>
            <h2 class="h-section">${t('limitation.formTitle')}</h2>
            ${checkerForm()}
          </div>
          <aside class="split__aside">
            <div class="panel" data-result aria-live="polite"></div>
          </aside>
        </div>`,
      foot: `<div class="u-flow">
        ${disclaimer('notAdvice')}
        ${disclaimer('noRelationship')}
      </div>`,
    })}

    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'limitation.urgentEyebrow',
      title: 'limitation.urgentTitle',
      lead: 'limitation.urgentLead',
      foot: `<div class="cluster">
        ${cta({ label: 'header.urgent', href: 'tel:+9718006374463',
                variant: 'primary', ico: 'phone', tel: true })}
        ${cta({ label: 'nav.consultation', href: link('consultation'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.limitation.title'),
  description: t('meta.limitation.description'),
});

/* --- Behaviour ---------------------------------------------------------- */

let onGate = null;
let onInput = null;

const STATUS_ICON = { expired: 'alert', urgent: 'alert', soon: 'clock', ok: 'check' };

function render(form, out) {
  const matter = form.elements.matter.value;
  const jurisdiction = form.elements.jurisdiction.value;
  const from = form.elements.from.value;

  if (!matter || !jurisdiction || !from) {
    out.innerHTML = `
      <h2 class="panel__title">${t('limitation.resultTitle')}</h2>
      <p class="panel__note" style="margin-block-start:0">${t('limitation.resultEmpty')}</p>`;
    return;
  }

  const r = assess({ matter, jurisdiction, from });
  if (!r) {
    out.innerHTML = `
      <h2 class="panel__title">${t('limitation.resultTitle')}</h2>
      <p class="panel__note" style="margin-block-start:0">${t('limitation.resultEmpty')}</p>`;
    return;
  }

  if (r.future) {
    out.innerHTML = `
      <h2 class="panel__title">${t('limitation.resultTitle')}</h2>
      <p class="result__flag result__flag--urgent">
        ${icon('alert', { size: 'sm' })}<span>${t('limitation.futureDate')}</span></p>`;
    return;
  }

  const absDays = Math.abs(r.days);
  const years = Math.floor(absDays / 365);
  const months = Math.floor((absDays % 365) / 30);

  out.innerHTML = `
    <h2 class="panel__title">${t('limitation.resultTitle')}</h2>

    <p class="result__flag result__flag--${esc(r.status)}">
      ${icon(STATUS_ICON[r.status], { size: 'sm' })}
      <span>${t(`limitation.status.${r.status}`)}</span>
    </p>

    <p class="result__value"><bdi>${
      r.status === 'expired'
        ? t('limitation.expiredBy', { days: n(absDays) })
        : t('limitation.remaining', { days: n(absDays) })
    }</bdi></p>

    ${when(years > 0 || months > 0, () => `
      <p class="result__approx">${
        years === 0
          ? t(months === 1 ? 'limitation.approxMonth' : 'limitation.approxMonths',
              { months: n(months) })
          : months === 0
            ? t(years === 1 ? 'limitation.approxYear' : 'limitation.approxYears',
                { years: n(years) })
            : t('limitation.approxBoth', { years: n(years), months: n(months) })
      }</p>`)}

    ${factList([
      { labelKey: 'limitation.periodLabel',
        value: t(r.years === 1 ? 'limitation.periodYear' : 'limitation.periodYears',
                 { n: n(r.years) }) },
      { labelKey: 'limitation.deadlineLabel',
        value: `<time datetime="${esc(r.deadline.toISOString().slice(0, 10))}">${
          date(r.deadline)}</time>` },
      { labelKey: 'limitation.jurisdictionLabel', value: t(`countries.${jurisdiction}`) },
    ])}

    <p class="panel__note">${t(`limitation.notes.${matter}`)}</p>

    <p class="estimate__caveat">${icon('info', { size: 'sm' })}
      <span>${t('limitation.caveat')}</span></p>

    <div class="stack" style="margin-block-start:var(--s-5)">
      ${cta({ label: r.status === 'expired' || r.status === 'urgent'
                ? 'limitation.urgentCta' : 'limitation.consultCta',
              href: link('consultation'), variant: 'primary', block: true })}
    </div>`;
}

export function init() {
  const app = document.getElementById('app');
  const accept = app.querySelector('[data-gate-accept]');
  const wrap = app.querySelector('[data-checker-wrap]');
  const form = app.querySelector('[data-checker]');
  const out = app.querySelector('[data-result]');
  if (!accept || !wrap || !form || !out) return;

  const setEnabled = (on) => {
    wrap.classList.toggle('is-open', on);
    wrap.setAttribute('aria-hidden', String(!on));
    /* inert would be ideal; disabling the controls achieves the same thing in
       every browser and keeps them out of the tab order. */
    form.querySelectorAll('select, input').forEach((el) => { el.disabled = !on; });
    if (on) {
      render(form, out);
      form.querySelector('select')?.focus({ preventScroll: true });
    } else {
      out.innerHTML = '';
    }
  };

  onGate = () => setEnabled(accept.checked);
  onInput = () => { if (accept.checked) render(form, out); };

  accept.addEventListener('change', onGate);
  form.addEventListener('input', onInput);
  form.addEventListener('change', onInput);

  setEnabled(false);
  observe(app);
}

export function destroy() {
  const accept = document.querySelector('[data-gate-accept]');
  const form = document.querySelector('[data-checker]');
  if (accept && onGate) accept.removeEventListener('change', onGate);
  if (form && onInput) {
    form.removeEventListener('input', onInput);
    form.removeEventListener('change', onInput);
  }
  onGate = null;
  onInput = null;
  reset();
}
