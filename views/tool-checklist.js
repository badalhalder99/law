/* ===========================================================================
   views/tool-checklist.js — document checklist generator, printable.

   Groups are shared across matter types (data/checklists.js), so the corporate
   constitutional documents are defined once and appear in both the transaction
   and the financing list.

   Printing is handled by print CSS rather than a generated PDF: the browser
   already has a print engine, and a checklist is exactly the kind of thing
   somebody wants on paper next to a scanner.
   =========================================================================== */

import { t, tList, link, date } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, field, icon, esc, when,
} from '../js/render.js';
import { observe, reset } from '../js/animate.js';
import { MATTER_KEYS, groupsFor } from '../data/checklists.js';
import { firm } from '../data/firm.js';

const picker = () => `
  <form class="checklist-form" data-checklist novalidate>
    ${field({ type: 'select', name: 'matter', labelKey: 'checklist.matter',
              options: MATTER_KEYS.map((m) => ({ value: m,
                                                 labelKey: `matterTypes.${m}.label` })) })}
    <div class="cluster">
      ${cta({ label: 'checklist.print', variant: 'secondary', ico: 'print',
              data: { 'checklist-print': 'true' } })}
      ${cta({ label: 'checklist.tickAll', variant: 'ghost',
              data: { 'checklist-clear': 'true' } })}
    </div>
    <p class="u-meta" data-checklist-count aria-live="polite"></p>
  </form>`;

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'checklist.eyebrow',
      title: 'checklist.title',
      lead: 'checklist.lead',
      trail: [
        { label: t('nav.practices'), href: link('practices') },
        { label: t('checklist.navLabel') },
      ],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split split--aside-start">
          <aside class="split__aside">${picker()}</aside>
          <div>
            <div class="checklist" data-checklist-out></div>
          </div>
        </div>`,
      foot: `<div class="u-flow">
        ${disclaimer('confidentiality')}
        ${disclaimer('noRelationship')}
      </div>`,
    })}

    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'checklist.nextEyebrow',
      title: 'checklist.nextTitle',
      lead: 'checklist.nextLead',
      foot: `<div class="cluster">
        ${cta({ label: 'nav.consultation', href: link('consultation'), variant: 'primary' })}
        ${cta({ label: 'checklist.feesCta', href: link('tools/fees'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.checklist.title'),
  description: t('meta.checklist.description'),
});

/* --- Behaviour ---------------------------------------------------------- */

let onChange = null;
let onClick = null;

function renderList(matter, out) {
  const groups = groupsFor(matter);

  /* A print-only header, so a sheet that leaves the building says what it is,
     which matter type it is for and who produced it. */
  const printHead = `
    <div class="checklist__print-head">
      <p class="checklist__print-firm">${t('firm.name')}</p>
      <h2 class="checklist__print-title">${t('checklist.printTitle', {
        matter: t(`matterTypes.${matter}.label`) })}</h2>
      <p class="checklist__print-meta">${t('checklist.printMeta', {
        date: date(new Date()), phone: firm.switchboard })}</p>
    </div>`;

  out.innerHTML = `
    ${printHead}
    ${groups.map((g, gi) => `
      <section class="checklist__group reveal" style="--i:${gi}">
        <h3 class="checklist__group-title">
          <span class="checklist__group-num mono" aria-hidden="true">${
            String(gi + 1).padStart(2, '0')}</span>
          ${t(`checklistGroups.${g}.title`)}
        </h3>
        <ul class="checklist__items">
          ${tList(`checklistGroups.${g}.items`).map((item, ii) => `
            <li class="checklist__item">
              <label>
                <input type="checkbox" data-checklist-item>
                <span>${item}</span>
              </label>
            </li>`).join('')}
        </ul>
      </section>`).join('')}
    <p class="checklist__foot">${t('checklist.footNote')}</p>`;
}

function updateCount(root) {
  const boxes = [...root.querySelectorAll('[data-checklist-item]')];
  const done = boxes.filter((b) => b.checked).length;
  const label = root.querySelector('[data-checklist-count]');
  if (label) {
    label.textContent = t('checklist.count', { n: done, total: boxes.length });
  }
}

export function init() {
  const app = document.getElementById('app');
  const form = app.querySelector('[data-checklist]');
  const out = app.querySelector('[data-checklist-out]');
  if (!form || !out) return;

  form.elements.matter.value = MATTER_KEYS[0];
  renderList(MATTER_KEYS[0], out);
  updateCount(app);
  observe(out);

  onChange = (e) => {
    if (e.target === form.elements.matter) {
      renderList(form.elements.matter.value, out);
      updateCount(app);
      observe(out);
      return;
    }
    if (e.target.matches('[data-checklist-item]')) updateCount(app);
  };

  onClick = (e) => {
    if (e.target.closest('[data-checklist-print]')) {
      e.preventDefault();
      window.print();
      return;
    }
    if (e.target.closest('[data-checklist-clear]')) {
      e.preventDefault();
      out.querySelectorAll('[data-checklist-item]').forEach((b) => { b.checked = false; });
      updateCount(app);
    }
  };

  app.addEventListener('change', onChange);
  app.addEventListener('click', onClick);
  observe(app);
}

export function destroy() {
  const app = document.getElementById('app');
  if (app) {
    if (onChange) app.removeEventListener('change', onChange);
    if (onClick) app.removeEventListener('click', onClick);
  }
  onChange = null;
  onClick = null;
  reset();
}
