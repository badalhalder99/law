/* ===========================================================================
   views/contact.js — general enquiry form, direct routes, and the compliance
   notices that have to sit above any contact form on a law firm site.

   The confidentiality note and the no-relationship notice appear ABOVE the
   fields, not under the submit button: their whole purpose is to be read before
   somebody types something they should not.
   =========================================================================== */

import { t, link } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, field, fieldset, icon, tel, esc, factList, grid,
} from '../js/render.js';
import { createForm } from '../js/components/form.js';
import { observe, reset } from '../js/animate.js';
import { offices } from '../data/offices.js';
import { matterTypes } from '../data/consultation.js';
import { firm } from '../data/firm.js';

const RULES = {
  name: { required: true, min: 2 },
  email: { required: true, type: 'email' },
  phone: { type: 'tel' },
  office: { required: true },
  subject: { required: true },
  message: { required: true, min: 40 },
  confidential: { accept: true },
};

const contactForm = () => `
  <form class="stack" data-contact-form novalidate>
    ${/* Read before typing, not after. */''}
    <div class="u-flow">
      ${disclaimer('noRelationship', { block: true, ico: true })}
      ${disclaimer('confidentiality', { block: true, ico: true })}
    </div>

    ${fieldset('contact.you', `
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
      </div>`)}

    ${fieldset('contact.enquiry', `
      <div class="form__row form__row--2">
        ${field({ type: 'select', name: 'office', labelKey: 'contact.office', required: true,
                  options: offices.map((o) => ({ value: o.id, labelKey: `offices.${o.id}.city` })) })}
        ${field({ type: 'select', name: 'subject', labelKey: 'contact.subject', required: true,
                  options: matterTypes.map((m) => ({ value: m.id, labelKey: `matterTypes.${m.id}.label` })) })}
      </div>
      ${field({ type: 'textarea', name: 'message', labelKey: 'contact.message',
                required: true, rows: 7, hintKey: 'contact.messageHint' })}`)}

    ${field({ type: 'checkbox', name: 'confidential', labelKey: 'contact.confirm', required: true })}

    <div data-form-summary hidden></div>

    <div class="cluster">
      ${cta({ label: 'contact.submit', type: 'submit', variant: 'primary', size: 'lg' })}
      ${cta({ label: 'contact.consultCta', href: link('consultation'), variant: 'secondary' })}
    </div>

    <p class="form__status" data-form-status tabindex="-1" hidden></p>
  </form>`;

const directCard = (o) => `
  <article class="card reveal" style="--i:${o.i}">
    <p class="card__eyebrow">${t(`offices.${o.id}.country`)}</p>
    <h3 class="card__title card__title--sm">${t(`offices.${o.id}.city`)}</h3>
    <ul class="contact-list">
      <li>${tel(o.phone)}</li>
      <li>${icon('mail', { size: 'sm' })}
        <a href="mailto:${esc(o.email)}">${esc(o.email)}</a></li>
    </ul>
    <p class="card__foot">
      <a class="link-arrow" href="${link('offices')}#office-${esc(o.id)}">
        <span>${t('contact.officeDetail')}</span>${icon('arrow-right', { size: 'sm', dirty: true })}
      </a>
    </p>
  </article>`;

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'contact.eyebrow',
      title: 'contact.title',
      lead: 'contact.lead',
      trail: [{ label: t('nav.contact') }],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split">
          <div>${contactForm()}</div>
          <aside class="split__aside reveal" style="--i:1">
            <div class="panel">
              <h2 class="panel__title">${t('contact.fastest')}</h2>
              <p class="panel__note" style="margin-block-start:0">${t('contact.fastestNote')}</p>
              <div class="stack" style="margin-block-start:var(--s-4)">
                ${cta({ label: 'header.urgent',
                        href: `tel:${firm.urgentLine.replace(/\s/g, '')}`,
                        variant: 'primary', ico: 'phone', block: true, tel: true })}
                ${cta({ label: 'nav.consultation', href: link('consultation'),
                        variant: 'secondary', block: true })}
              </div>
              ${factList([
                { labelKey: 'contact.general', value: `<a href="mailto:${esc(firm.email)}">${esc(firm.email)}</a>` },
                { labelKey: 'contact.press', value: `<a href="mailto:${esc(firm.press)}">${esc(firm.press)}</a>` },
                { labelKey: 'contact.graduates', value: `<a href="mailto:${esc(firm.graduates)}">${esc(firm.graduates)}</a>` },
              ])}
            </div>
          </aside>
        </div>`,
    })}

    ${band({
      tone: 'bone', ruled: true, split: true,
      eyebrow: 'contact.directEyebrow',
      title: 'contact.directTitle',
      lead: 'contact.directLead',
      body: grid(offices, directCard, 3),
      foot: disclaimer('jurisdiction'),
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.contact.title'),
  description: t('meta.contact.description'),
});

let form = null;

export function init() {
  form = createForm(document.querySelector('[data-contact-form]'), {
    rules: RULES,
    successKeys: { title: 'contact.successTitle', body: 'contact.successBody' },
  });
  observe(document.getElementById('app'));
}

export function destroy() {
  form?.destroy();
  form = null;
  reset();
}
