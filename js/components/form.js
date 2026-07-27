/* ===========================================================================
   components/form.js — the ONE form engine. Used by the careers application
   here, and by contact, the newsletter and the consultation wizard after it.

   Nothing is ever submitted: preventDefault, validate locally, show a success
   state. There is no backend and the demo must not pretend otherwise.

   Accessibility, built in rather than bolted on:
     · error text lives in the DOM next to the field, not in a tooltip and not
       conveyed by colour alone
     · aria-invalid on the control, aria-describedby already wired by field()
     · an error summary in an aria-live region, listing each problem as a link
       that focuses the field
     · focus moves to the first invalid control on a failed submit
     · fields are re-validated on blur only AFTER the first submit attempt, so
       a visitor is not scolded for a field they have not finished typing in
   =========================================================================== */

import { t } from '../i18n.js';
import { esc } from '../render.js';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/* Deliberately permissive: international numbers vary far more than most
   validators assume, and rejecting a valid number is worse than accepting a
   malformed one on a form that goes nowhere. */
const PHONE = /^[+()\d][\d\s().-]{6,}$/;

/**
 * rules: { fieldName: { required, type, min, accept } }
 *   type   'email' | 'tel'
 *   min    minimum trimmed length for text/textarea
 *   accept treat as a checkbox that must be ticked
 */
/** A group of same-named inputs — radios, or a set of checkboxes. */
const isGroup = (el) => el instanceof RadioNodeList
  || (typeof NodeList !== 'undefined' && el instanceof NodeList);

/** The control to focus and mark for a field, whether single or a group. */
const primary = (el) => (isGroup(el) ? el[0] : el);

function validateField(el, rule) {
  if (!el) return null;

  if (isGroup(el)) {
    const members = [...el];
    const checkboxes = members.every((m) => m.type === 'checkbox');
    /* RadioNodeList.value is meaningful for radios only; for a checkbox group
       it is always empty, so asking it whether anything is ticked silently
       fails every time. Count the checked members instead. */
    const chosen = checkboxes
      ? members.some((m) => m.checked)
      : Boolean(el.value);
    if (rule.required && !chosen) {
      return t(checkboxes ? 'forms.errChooseOne' : 'forms.errChoose');
    }
    return null;
  }

  if (el.type === 'checkbox') {
    return rule.required || rule.accept
      ? (el.checked ? null : t('forms.errAccept'))
      : null;
  }

  const value = String(el.value ?? '').trim();

  if (rule.required && !value) return t('forms.errRequired');
  if (!value) return null;                       // optional and empty is fine

  if (rule.type === 'email' && !EMAIL.test(value)) return t('forms.errEmail');
  if (rule.type === 'tel' && !PHONE.test(value)) return t('forms.errPhone');
  if (rule.min && value.length < rule.min) return t('forms.errShort', { min: rule.min });

  return null;
}

function showError(form, name, message) {
  const el = form.elements[name];
  const slot = form.querySelector(`[data-error-for="${CSS.escape(name)}"]`);
  /* aria-invalid goes on each member of a group; a RadioNodeList has no
     setAttribute of its own. */
  if (el) {
    const targets = isGroup(el) ? [...el] : [el];
    targets.forEach((target) => target.setAttribute('aria-invalid', message ? 'true' : 'false'));
  }
  if (slot) slot.textContent = message || '';
  return primary(el);
}

/**
 * createForm(formEl, { rules, onSuccess, summary })
 * Returns { destroy, validate } — the view's destroy() must call destroy().
 */
export function createForm(form, {
  rules, onSuccess, resetOnSuccess = false,
  /* Each form says what success means. The generic default is contact-form
     wording, which is wrong on a job application and wrong on a newsletter. */
  successKeys = { title: 'forms.successTitle', body: 'forms.successBody' },
  /* Which fields are in play right now. The consultation wizard shows one step
     at a time, and validating a field the visitor cannot currently see would
     block them on an error they have no way to fix. Defaults to all. */
  scope,
  /* The wizard handles its own submit; skip locking and the success state. */
  manualSubmit = false,
} = {}) {
  if (!form) return { destroy() {}, validate: () => false, showSuccess() {} };

  let attempted = false;
  const activeNames = () => (scope ? scope() : Object.keys(rules));

  const summaryEl = form.querySelector('[data-form-summary]');
  const statusEl = form.querySelector('[data-form-status]');

  const validate = () => {
    const problems = [];
    for (const name of activeNames()) {
      const message = validateField(form.elements[name], rules[name]);
      const el = showError(form, name, message);
      if (message) problems.push({ name, message, el });
    }

    if (summaryEl) {
      summaryEl.innerHTML = problems.length
        ? `<p class="form__status form__status--error">
             <strong>${esc(t('forms.errorSummary', { n: problems.length }))}</strong>
           </p>
           <ul class="form__errors">
             ${problems.map((p) => `
               <li><a href="#${esc(primary(form.elements[p.name])?.id || '')}"
                      data-error-link="${esc(p.name)}">${esc(p.message)}</a></li>`).join('')}
           </ul>`
        : '';
      summaryEl.hidden = problems.length === 0;
    }

    return problems;
  };

  /** Shown by the engine on submit, or by the wizard when it decides to. */
  function showSuccess() {
    if (statusEl) {
      statusEl.hidden = false;
      statusEl.className = 'form__status';
      statusEl.innerHTML = `<strong>${esc(t(successKeys.title))}</strong> ${
        esc(t(successKeys.body))}`;
      statusEl.setAttribute('role', 'status');
    }

    /* Lock the form so the demo cannot be "submitted" twice and look broken. */
    form.querySelectorAll('input, textarea, select, button[type="submit"]')
      .forEach((el) => { el.disabled = true; });

    if (resetOnSuccess) form.reset();
    statusEl?.focus?.();
  }

  const onSubmit = (e) => {
    e.preventDefault();
    attempted = true;

    const problems = validate();
    if (problems.length) {
      problems[0].el?.focus();
      return;
    }

    /* Collected for the success message only. Nothing leaves the browser. */
    const data = Object.fromEntries(new FormData(form).entries());

    if (!manualSubmit) showSuccess();
    onSuccess?.(data);
  };

  /* Re-validate a single field on blur, but only once the visitor has tried to
     submit — otherwise the first field is marked invalid the moment they tab
     out of it to reach the second. */
  const onBlur = (e) => {
    if (!attempted) return;
    const name = e.target?.name;
    if (!name || !rules[name]) return;
    showError(form, name, validateField(form.elements[name], rules[name]));
  };

  const onSummaryClick = (e) => {
    const link = e.target.closest('[data-error-link]');
    if (!link) return;
    e.preventDefault();
    primary(form.elements[link.dataset.errorLink])?.focus();
  };

  form.addEventListener('submit', onSubmit);
  form.addEventListener('blur', onBlur, true);   // capture: blur does not bubble
  form.addEventListener('click', onSummaryClick);

  return {
    /** Validate the active scope, marking fields. True when clean. */
    validate: () => {
      attempted = true;
      const problems = validate();
      if (problems.length) problems[0].el?.focus();
      return problems.length === 0;
    },
    showSuccess,
    destroy() {
      form.removeEventListener('submit', onSubmit);
      form.removeEventListener('blur', onBlur, true);
      form.removeEventListener('click', onSummaryClick);
    },
  };
}
