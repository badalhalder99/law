/* ===========================================================================
   components/wizard.js — the consultation request, step by step.

   Steps live in the DOM already (one <section data-step> each); this module
   moves between them, gates each move on validating only that step's fields,
   persists progress, and builds the review before the confirm step.

   Progress is kept in localStorage — one of the three permitted uses. Somebody
   describing a legal problem may well leave the page to find a date or a
   contract reference, and losing five steps of input at that point is the kind
   of detail that makes a demo feel careless.

   Accessibility: each move announces the new step in a live region, moves focus
   to the step heading, and marks the stepper with aria-current. The step
   sections are hidden with the `hidden` attribute so inactive fields leave the
   tab order entirely rather than being reachable but invisible.
   =========================================================================== */

import { t } from '../i18n.js';
import { esc } from '../render.js';
import { createForm } from './form.js';

const STORE = 'ml.consultation';

const read = () => {
  try { return JSON.parse(localStorage.getItem(STORE) || '{}'); } catch { return {}; }
};
const write = (data) => {
  try { localStorage.setItem(STORE, JSON.stringify(data)); } catch { /* non-fatal */ }
};
const clear = () => {
  try { localStorage.removeItem(STORE); } catch { /* non-fatal */ }
};

/**
 * initWizard(root, { steps, rules, review })
 *   steps  [{ id, fields: [name] }] in order — the last is the confirm step
 *   rules  the full rule set, as createForm expects
 *   review (answers) => html, built fresh each time the confirm step is shown
 */
export function initWizard(root, { steps, rules, review, onComplete }) {
  const form = root.querySelector('[data-wizard]');
  if (!form) return () => {};

  const sections = steps.map((s) => root.querySelector(`[data-step="${s.id}"]`));
  const stepper = root.querySelector('[data-stepper]');
  const live = root.querySelector('[data-wizard-live]');
  const reviewEl = root.querySelector('[data-wizard-review]');
  const backBtn = root.querySelector('[data-wizard-back]');
  const nextBtn = root.querySelector('[data-wizard-next]');
  const submitBtn = root.querySelector('[data-wizard-submit]');

  let index = 0;
  let done = false;

  const engine = createForm(form, {
    rules,
    manualSubmit: true,
    /* Only the visible step is in play. Validating a hidden field would block
       the visitor on an error they cannot see, let alone correct. */
    scope: () => steps[index].fields,
    successKeys: { title: 'consult.successTitle', body: 'consult.successBody' },
    onSuccess: () => {
      done = true;
      clear();
      engine.showSuccess();
      onComplete?.();
    },
  });

  /* --- Persistence ------------------------------------------------------ */

  const collect = () => {
    const data = {};
    for (const el of form.elements) {
      if (!el.name) continue;
      if (el.type === 'checkbox') {
        /* Checkbox groups (jurisdictions) collapse to an array. */
        if (form.elements[el.name] instanceof RadioNodeList) {
          data[el.name] = [...form.elements[el.name]]
            .filter((c) => c.checked).map((c) => c.value);
        } else {
          data[el.name] = el.checked;
        }
      } else if (el.type === 'radio') {
        if (el.checked) data[el.name] = el.value;
      } else {
        data[el.name] = el.value;
      }
    }
    return data;
  };

  const restore = () => {
    const data = read();
    if (!Object.keys(data).length) return;
    for (const [name, value] of Object.entries(data)) {
      const field = form.elements[name];
      if (!field) continue;
      if (Array.isArray(value)) {
        [...field].forEach((c) => { c.checked = value.includes(c.value); });
      } else if (field instanceof RadioNodeList) {
        [...field].forEach((r) => { r.checked = r.value === value; });
      } else if (field.type === 'checkbox') {
        field.checked = Boolean(value);
      } else {
        field.value = value;
      }
    }
  };

  /* --- Review ----------------------------------------------------------- */

  const answers = () => {
    const data = collect();
    /* The acknowledgement is a gate, not an answer; it does not belong in a
       summary the visitor is asked to check. */
    delete data.conflict;
    delete data.confidential;
    return data;
  };

  /* --- Navigation ------------------------------------------------------- */

  function paint({ focus = true } = {}) {
    sections.forEach((el, i) => { if (el) el.hidden = i !== index; });

    stepper?.querySelectorAll('[data-step-marker]').forEach((el, i) => {
      el.classList.toggle('is-current', i === index);
      el.classList.toggle('is-done', i < index);
      if (i === index) el.setAttribute('aria-current', 'step');
      else el.removeAttribute('aria-current');
    });

    const last = index === steps.length - 1;
    if (backBtn) backBtn.hidden = index === 0;
    if (nextBtn) nextBtn.hidden = last;
    if (submitBtn) submitBtn.hidden = !last;

    if (last && reviewEl) reviewEl.innerHTML = review(answers());

    if (live) {
      live.textContent = t('consult.stepAnnounce', {
        n: index + 1, total: steps.length,
        title: t(`consult.steps.${steps[index].id}.title`),
      });
    }

    if (focus) {
      const heading = sections[index]?.querySelector('h2, h3');
      if (heading) {
        heading.setAttribute('tabindex', '-1');
        heading.focus({ preventScroll: true });
        heading.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  const go = (delta) => {
    /* Forward moves are gated; going back never is, because a visitor must be
       able to reach an earlier answer to change it. */
    if (delta > 0 && !engine.validate()) return;
    const next = Math.min(steps.length - 1, Math.max(0, index + delta));
    if (next === index) return;
    index = next;
    write({ ...read(), ...collect(), __step: index });
    paint();
  };

  const onClick = (e) => {
    if (done) return;
    if (e.target.closest('[data-wizard-next]')) { e.preventDefault(); go(1); return; }
    if (e.target.closest('[data-wizard-back]')) { e.preventDefault(); go(-1); return; }

    /* The review lists each answer with an "edit" link back to its step. */
    const edit = e.target.closest('[data-wizard-edit]');
    if (edit) {
      e.preventDefault();
      const target = steps.findIndex((s) => s.id === edit.dataset.wizardEdit);
      if (target >= 0) { index = target; paint(); }
    }
  };

  const onInput = () => {
    if (done) return;
    write({ ...collect(), __step: index });
  };

  form.addEventListener('click', onClick);
  form.addEventListener('input', onInput);
  form.addEventListener('change', onInput);

  restore();
  const saved = read().__step;
  if (Number.isInteger(saved) && saved > 0 && saved < steps.length) index = saved;
  paint({ focus: false });

  return () => {
    form.removeEventListener('click', onClick);
    form.removeEventListener('input', onInput);
    form.removeEventListener('change', onInput);
    engine.destroy();
  };
}

/** Offered on the wizard so a visitor can deliberately discard a saved draft. */
export const clearProgress = clear;
export const hasProgress = () => Object.keys(read()).length > 0;
