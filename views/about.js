/* ===========================================================================
   views/about.js — firm story, milestone timeline, values, how we work,
   pro bono, diversity, memberships and accreditations, office tour gallery.

   The milestone timeline is the second and last use of the margin rule: a firm
   history genuinely is a sequence, which is the whole test for using it.
   =========================================================================== */

import { t, tList, link, year, n } from '../js/i18n.js';
import {
  band, grid, pageHeader, cta, disclaimer, ruleTimeline, stat, icon, galleryFigure,
  galleryPlate, factList, linkArrow, esc,
} from '../js/render.js';
import { initLightbox } from '../js/components/lightbox.js';
import { observe, reset } from '../js/animate.js';
import { firm, bars, memberships } from '../data/firm.js';
import { milestonesByYear } from '../data/milestones.js';
import { gallery } from '../data/gallery.js';
import { offices } from '../data/offices.js';

const VALUES = ['plain', 'partnerLed', 'oneTeam', 'noSurprises'];

const valueCard = (v) => `
  <article class="card card--quiet card--why reveal"${` style="--i:${v.i}"`}>
    <span class="card__icon">${icon(v.icon, { size: 'lg' })}</span>
    <h3 class="card__title">${t(`about.values.${v.key}.title`)}</h3>
    <p class="card__body">${t(`about.values.${v.key}.body`)}</p>
  </article>`;

const VALUE_ICONS = { plain: 'document', partnerLed: 'users', oneTeam: 'globe-2', noSurprises: 'shield' };

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'about.eyebrow',
      title: 'about.title',
      lead: 'about.lead',
      trail: [{ label: t('nav.about') }],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split">
          <div class="prose reveal">
            <h2 class="h-section">${t('about.storyTitle')}</h2>
            ${tList('about.story').map((p) => `<p>${p}</p>`).join('')}
          </div>
          <aside class="split__aside reveal" style="--i:1">
            <div class="panel">
              <h2 class="panel__title">${t('about.factsTitle')}</h2>
              ${factList([
                /* Middot rather than a comma: <bdi> introduces an isolation
                   boundary, which renders as a gap before a following comma. */
                { labelKey: 'about.founded', value: `<bdi>${year(firm.founded)}</bdi> · ${
                  t(`offices.${firm.foundedIn}.city`)}` },
                { labelKey: 'about.lawyers', value: `<bdi>${n(firm.lawyers)}</bdi>` },
                { labelKey: 'about.partners', value: `<bdi>${n(firm.partners)}</bdi>` },
                { labelKey: 'about.officesLabel',
                  value: offices.map((o) => t(`offices.${o.id}.city`)).join(' · ') },
                { labelKey: 'about.languages', value: `<bdi>${n(firm.workingLanguages)}</bdi>` },
              ])}
            </div>
          </aside>
        </div>`,
    })}

    ${band({
      tone: 'basalt', split: true,
      eyebrow: 'about.timelineEyebrow',
      title: 'about.timelineTitle',
      lead: 'about.timelineLead',
      body: ruleTimeline(milestonesByYear(), 'about.milestones', {
        /* The margin carries the year rather than 01, 02, 03. */
        numbers: (m) => `<bdi>${year(m.year)}</bdi>`,
        wide: true,
      }),
    })}

    ${band({
      tone: 'foolscap', split: true,
      eyebrow: 'about.valuesEyebrow',
      title: 'about.valuesTitle',
      lead: 'about.valuesLead',
      body: grid(VALUES.map((key) => ({ key, icon: VALUE_ICONS[key] })), valueCard, 4, { md: 2 }),
    })}

    ${band({
      tone: 'bone', ruled: true,
      body: `
        <div class="split">
          <div class="prose reveal">
            <h2 class="h-section">${t('about.workingTitle')}</h2>
            ${tList('about.working').map((p) => `<p>${p}</p>`).join('')}
          </div>
          <aside class="split__aside reveal" style="--i:1">
            <div class="panel">
              <h2 class="panel__title">${t('about.engagementTitle')}</h2>
              <ul class="tick-list">
                ${tList('about.engagement').map((item) => `
                  <li>${icon('check', { size: 'sm' })}<span>${item}</span></li>`).join('')}
              </ul>
              <p class="panel__note">${t('about.engagementNote')}</p>
            </div>
          </aside>
        </div>`,
    })}

    ${band({
      tone: 'foolscap', split: true,
      eyebrow: 'about.probonoEyebrow',
      title: 'about.probonoTitle',
      lead: 'about.probonoLead',
      body: `
        <div class="split">
          <div class="prose reveal">
            ${tList('about.probono').map((p) => `<p>${p}</p>`).join('')}
          </div>
          <div class="split__aside reveal" style="--i:1">
            ${grid([
              { value: firm.probonoHours, labelKey: 'about.probonoHours' },
              { value: firm.probonoShare, suffix: '%', labelKey: 'about.probonoShare' },
            ], stat, 1, { md: 2, sm: 2 })}
          </div>
        </div>`,
    })}

    ${band({
      tone: 'foolscap', tight: true, split: true,
      eyebrow: 'about.deiEyebrow',
      title: 'about.deiTitle',
      body: `
        <div class="split">
          <div class="prose reveal">
            ${tList('about.dei').map((p) => `<p>${p}</p>`).join('')}
          </div>
          <div class="split__aside reveal" style="--i:1">
            ${grid([
              { value: firm.womenPartnerShare, suffix: '%', labelKey: 'about.deiWomenPartners' },
              { value: firm.nationalities, labelKey: 'about.deiNationalities' },
            ], stat, 1, { md: 2, sm: 2 })}
          </div>
        </div>`,
      foot: disclaimer('jurisdiction'),
    })}

    ${band({
      tone: 'basalt', split: true,
      eyebrow: 'about.accredEyebrow',
      title: 'about.accredTitle',
      lead: 'about.accredLead',
      body: `
        <div class="grid" style="--cols:2;--cols-md:2">
          <div>
            <h3 class="panel__title">${t('footer.barAdmissions')}</h3>
            <ul class="tick-list">
              ${bars.map((b) => `
                <li>${icon('check', { size: 'sm' })}
                  <span>${t(`bars.${b.id}`)}
                    <span class="u-meta" style="display:block">${
                      esc(b.authority)} · <bdi>${year(b.since)}</bdi></span>
                  </span></li>`).join('')}
            </ul>
          </div>
          <div>
            <h3 class="panel__title">${t('footer.memberships')}</h3>
            <ul class="tick-list">
              ${memberships.map((m) => `
                <li>${icon('check', { size: 'sm' })}<span>${t(`memberships.${m.id}`)}</span></li>`).join('')}
            </ul>
          </div>
        </div>`,
    })}

    ${band({
      tone: 'foolscap', split: true,
      eyebrow: 'about.galleryEyebrow',
      title: 'about.galleryTitle',
      lead: 'about.galleryLead',
      body: `<div class="gallery">${gallery.map((g, i) => galleryFigure({ ...g, i })).join('')}</div>`,
      foot: cta({ label: 'about.officesCta', href: link('offices'),
                  variant: 'secondary', ico: 'arrow-right' }),
    })}

    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'about.ctaEyebrow',
      title: 'about.ctaTitle',
      lead: 'about.ctaLead',
      foot: `<div class="cluster">
        ${cta({ label: 'nav.consultation', href: link('consultation'), variant: 'primary' })}
        ${cta({ label: 'about.careersCta', href: link('careers'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.about.title'),
  description: t('meta.about.description'),
});

let teardownLightbox = null;

export function init() {
  const app = document.getElementById('app');

  teardownLightbox = initLightbox(app, () => gallery.map((g) => ({
    html: galleryPlate(g, { lazy: false }),
    title: t(`about.gallery.${g.id}.title`),
    caption: t(`about.gallery.${g.id}.caption`),
  })));

  observe(app);
}

export function destroy() {
  teardownLightbox?.();
  teardownLightbox = null;
  reset();
}
