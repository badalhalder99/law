/* ===========================================================================
   views/offices.js — the three offices in full: address, hours, phone, email,
   directions, parking and accessibility, with a live open/closed read.

   "Open now" is computed in each office's own timezone, not the visitor's — a
   Paris client checking the Dubai desk at 08:00 CET needs Dubai's clock. The
   status is recomputed on a timer so a page left open does not go stale.
   =========================================================================== */

import { t, link, year } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, mapPreview, factList, icon, tel, esc, when, grid, stat,
} from '../js/render.js';
import { observe, reset } from '../js/animate.js';
import { offices, isOpenNow } from '../data/offices.js';
import { firm } from '../data/firm.js';

const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

/** "Monday to Friday" / "Saturday" from a block's day list. */
const dayRange = (days) => {
  const sorted = [...days].sort((a, b) => a - b);
  const contiguous = sorted.every((d, i) => i === 0 || d === sorted[i - 1] + 1);
  if (sorted.length === 1) return t(`days.${DAY_KEYS[sorted[0]]}`);
  return contiguous
    ? t('officesPage.dayRange', {
        from: t(`days.${DAY_KEYS[sorted[0]]}`),
        to: t(`days.${DAY_KEYS[sorted[sorted.length - 1]]}`),
      })
    : sorted.map((d) => t(`days.${DAY_KEYS[d]}`)).join(', ');
};

const hoursTable = (office) => `
  <ul class="hours">
    ${office.hours.map((block) => `
      <li class="hours__row">
        <span class="hours__days">${dayRange(block.days)}</span>
        <span class="hours__time mono"><bdi>${esc(block.open)}–${esc(block.close)}</bdi></span>
      </li>`).join('')}
  </ul>`;

const officeSection = (office, i) => {
  const ns = `offices.${office.id}`;
  const { open } = isOpenNow(office);

  return `
  <section class="band band--${i % 2 === 0 ? 'foolscap' : 'bone'} ${i > 0 ? 'band--ruled' : ''}"
           id="office-${esc(office.id)}" aria-labelledby="office-${esc(office.id)}-title">
    <div class="container">
      <div class="split">
        <div class="u-flow-lg">
          <div class="reveal">
            <p class="u-eyebrow">${t(`${ns}.country`)}</p>
            <h2 id="office-${esc(office.id)}-title" class="band__title">${t(`${ns}.city`)}</h2>
            ${when(office.hq, () => `<p class="u-meta">${t(`${ns}.label`)}</p>`)}
          </div>

          <div class="reveal" style="--i:1">${mapPreview(office)}</div>

          <div class="reveal" style="--i:2">
            <h3 class="h-section">${t('officesPage.gettingHere')}</h3>
            <ul class="tick-list">
              <li>${icon('map-pin', { size: 'sm' })}<span>${t(`${ns}.transport`)}</span></li>
              <li>${icon('briefcase', { size: 'sm' })}<span>${t(`${ns}.parking`)}</span></li>
              <li>${icon('users', { size: 'sm' })}<span>${t(`${ns}.accessibility`)}</span></li>
            </ul>
          </div>
        </div>

        <aside class="split__aside reveal" style="--i:1">
          <div class="panel">
            <p class="${open ? 'status status--open' : 'status'}" data-office-status="${esc(office.id)}">
              <span class="status__dot" aria-hidden="true"></span>
              ${open ? t('common.openNow') : t('common.closedNow')}
            </p>

            <address class="office__address">${t(`${ns}.address`)}</address>

            <h3 class="panel__title" style="margin-block-start:var(--s-5)">${t('officesPage.hours')}</h3>
            ${hoursTable(office)}
            <p class="panel__note">${t(`${ns}.hoursNote`)}</p>

            <h3 class="panel__title" style="margin-block-start:var(--s-5)">${t('officesPage.contact')}</h3>
            <ul class="contact-list">
              <li>${tel(office.phone)}</li>
              <li>${icon('mail', { size: 'sm' })}
                <a href="mailto:${esc(office.email)}">${esc(office.email)}</a></li>
            </ul>

            ${factList([
              { labelKey: 'officesPage.since', value: `<bdi>${year(office.since)}</bdi>` },
              { labelKey: 'officesPage.bars',
                value: office.bars.map((b) => t(`bars.${b}`)).join('<br>') },
            ])}

            <div class="stack" style="margin-block-start:var(--s-5)">
              ${cta({ label: 'nav.consultation', href: link('consultation'),
                      variant: 'primary', block: true })}
              ${cta({ label: 'officesPage.directions',
                      href: `https://www.google.com/maps/search/?api=1&query=${
                        encodeURIComponent(`${office.geo.lat},${office.geo.lng}`)}`,
                      variant: 'secondary', ico: 'external', block: true })}
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>`;
};

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'officesPage.eyebrow',
      title: 'officesPage.title',
      lead: 'officesPage.lead',
      trail: [{ label: t('nav.offices') }],
    })}

    ${band({
      tone: 'basalt', tight: true,
      body: grid([
        { value: firm.officeCount, labelKey: 'officesPage.statOffices' },
        { value: firm.jurisdictions, labelKey: 'officesPage.statJurisdictions' },
        { value: firm.workingLanguages, labelKey: 'officesPage.statLanguages' },
        { value: firm.lawyers, labelKey: 'officesPage.statLawyers' },
      ], stat, 4, { md: 2, sm: 2, cls: 'grid--tight' }),
    })}

    ${offices.map((o, i) => officeSection(o, i)).join('')}

    ${band({
      tone: 'basalt', split: true,
      eyebrow: 'officesPage.urgentEyebrow',
      title: 'officesPage.urgentTitle',
      lead: 'officesPage.urgentLead',
      foot: `<div class="u-flow">
        <div class="cluster">
          ${cta({ label: 'header.urgent',
                  href: `tel:${firm.urgentLine.replace(/\s/g, '')}`,
                  variant: 'primary', ico: 'phone', size: 'lg', tel: true })}
          ${cta({ label: 'officesPage.contactCta', href: link('contact'),
                  variant: 'secondary', size: 'lg', ico: 'arrow-right' })}
        </div>
        ${disclaimer('noRelationship')}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.offices.title'),
  description: t('meta.offices.description'),
});

let ticker = null;

export function init() {
  observe(document.getElementById('app'));

  /* A page left open across an office's opening or closing time would otherwise
     keep claiming the desk is open. One minute is finer than needed and costs
     nothing. */
  ticker = setInterval(() => {
    for (const office of offices) {
      const el = document.querySelector(`[data-office-status="${office.id}"]`);
      if (!el) continue;
      const { open } = isOpenNow(office);
      el.classList.toggle('status--open', open);
      const label = open ? t('common.openNow') : t('common.closedNow');
      el.lastChild.textContent = ` ${label} `;
    }
  }, 60_000);
}

export function destroy() {
  clearInterval(ticker);
  ticker = null;
  reset();
}
