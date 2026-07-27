/* ===========================================================================
   views/attorney-detail.js — bio, credentials, bar admissions, education,
   languages, notable matters, publications, speaking, vCard, direct contact.

   Notable matters and publications are DERIVED, not written twice: a matter
   already records its lead and team, and an insight already records its author,
   so this page queries data/ rather than carrying its own duplicate lists that
   would drift the first time a matter was edited.
   =========================================================================== */

import { t, tList, link, year } from '../js/i18n.js';
import {
  band, grid, pageHeader, cta, disclaimer, portrait, factList, pill, icon,
  resultCard, insightCard, attorneyCard, when, esc, tel, linkArrow,
} from '../js/render.js';
import { initVCard } from '../js/components/vcard.js';
import { setJsonLd, clearJsonLd, attorneyLd, breadcrumbLd, graph }
  from '../js/components/jsonld.js';
import { observe, reset } from '../js/animate.js';
import { attorneys, attorneyById } from '../data/attorneys.js';
import { results } from '../data/results.js';
import { insights } from '../data/insights.js';
import { eventsFor } from '../data/speaking.js';
import { officeById } from '../data/offices.js';

const derived = (a) => ({
  /* Lead first, then matters they were on — the card already shows who led. */
  matters: results
    .filter((r) => r.lead === a.id || r.team.includes(a.id))
    .sort((x, y) => (y.lead === a.id) - (x.lead === a.id) || y.year - x.year)
    .slice(0, 4),
  writing: insights.filter((i) => i.author === a.id),
  events: eventsFor(a.id),
  colleagues: attorneys
    .filter((o) => o.id !== a.id && o.practices.some((p) => a.practices.includes(p)))
    .slice(0, 3),
});

export default (ctx) => {
  const a = attorneyById(ctx.params.id);
  if (!a) throw new Error(`unknown attorney: ${ctx.params.id}`);

  const ns = `attorneys.${a.id}`;
  const d = derived(a);
  const office = officeById(a.office);

  return `
  <div class="view">
    ${pageHeader({
      eyebrow: `seniority.${a.seniority}`,
      title: `${ns}.name`,
      lead: `${ns}.role`,
      trail: [
        { label: t('nav.attorneys'), href: link('attorneys') },
        { label: t(`${ns}.name`) },
      ],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split split--aside-start">
          <aside class="split__aside reveal">
            <div class="bio__media">${portrait(a, { lazy: false })}</div>

            <div class="panel" style="margin-block-start:var(--s-5)">
              <h2 class="panel__title">${t('attorneyDetail.contact')}</h2>
              <ul class="contact-list">
                <li>${icon('mail', { size: 'sm' })}
                  <a href="mailto:${esc(a.email)}">${esc(a.email)}</a></li>
                <li>${tel(office.phone, { label: `${office.phone} · ${t('attorneyDetail.ext')} ${a.ext}` })}</li>
                <li>${icon('map-pin', { size: 'sm' })}
                  <a href="${link('offices')}#office-${esc(a.office)}">${
                    t(`offices.${a.office}.city`)}</a></li>
              </ul>
              <div class="stack" style="margin-block-start:var(--s-5)">
                ${cta({ label: 'attorneyDetail.vcard', variant: 'secondary', ico: 'download',
                        block: true, data: { vcard: a.id } })}
                ${cta({ label: 'attorneyDetail.consult', href: link('consultation'),
                        variant: 'primary', block: true })}
              </div>
            </div>
          </aside>

          <div class="u-flow-lg">
            <blockquote class="bio__quote reveal">${t(`${ns}.philosophy`)}</blockquote>

            <div class="prose reveal" style="--i:1">
              ${tList(`${ns}.bio`).map((p) => `<p>${p}</p>`).join('')}
            </div>

            <div class="reveal" style="--i:2">
              <h2 class="h-section">${t('attorneyDetail.credentials')}</h2>
              ${factList([
                { labelKey: 'attorneyDetail.admitted',
                  value: `<bdi>${year(a.admitted)}</bdi>` },
                { labelKey: 'attorneyDetail.bars',
                  value: a.bars.map((b) => t(`bars.${b}`)).join('<br>') },
                { labelKey: 'attorneyDetail.education',
                  value: a.education.map((s) => t(`schools.${s}`)).join('<br>') },
                { labelKey: 'attorneyDetail.languages',
                  value: a.langs.map((l) => t(`langNames.${l}`)).join(' · ') },
                { labelKey: 'attorneyDetail.joined', value: `<bdi>${year(a.joined)}</bdi>` },
                { labelKey: 'attorneyDetail.practices',
                  value: a.practices.map((p) => `
                    <a class="pill pill--link" href="${link(`practices/${p}`)}">${
                      t(`practices.${p}.name`)}</a>`).join(' ') },
              ])}
            </div>
          </div>
        </div>`,
    })}

    ${when(d.matters.length, () => band({
      tone: 'basalt', split: true,
      eyebrow: 'attorneyDetail.mattersEyebrow',
      title: 'attorneyDetail.mattersTitle',
      lead: 'attorneyDetail.mattersLead',
      body: grid(d.matters, resultCard, 2),
      foot: disclaimer('pastResults'),
    }))}

    ${when(d.events.length, () => band({
      tone: 'foolscap', split: true,
      eyebrow: 'attorneyDetail.speakingEyebrow',
      title: 'attorneyDetail.speakingTitle',
      body: `
        <ul class="event-list">
          ${d.events.map((e, i) => `
            <li class="event reveal" style="--i:${i}">
              <span class="event__year mono"><bdi>${year(e.year)}</bdi></span>
              <span class="event__body">
                <span class="event__title">${t(`events.${e.id}.title`)}</span>
                <span class="event__venue">${t(`events.${e.id}.venue`)}</span>
              </span>
              <span class="event__type">${pill(t(`eventTypes.${e.type}`))}</span>
            </li>`).join('')}
        </ul>`,
    }))}

    ${when(d.writing.length, () => band({
      tone: 'bone', ruled: true, split: true,
      eyebrow: 'attorneyDetail.writingEyebrow',
      title: 'attorneyDetail.writingTitle',
      body: grid(d.writing, insightCard, 3),
      foot: linkArrow('attorneyDetail.allWriting', link('insights')),
    }))}

    ${when(d.colleagues.length, () => band({
      tone: 'foolscap', tight: true, split: true,
      eyebrow: 'attorneyDetail.colleaguesEyebrow',
      title: 'attorneyDetail.colleaguesTitle',
      body: grid(d.colleagues, attorneyCard, 3),
      foot: cta({ label: 'attorneyDetail.allTeam', href: link('attorneys'),
                  variant: 'secondary', ico: 'arrow-right' }),
    }))}
  </div>`;
};

export const meta = (ctx) => {
  const a = attorneyById(ctx.params.id);
  if (!a) return {};
  return {
    title: `${t(`attorneys.${a.id}.name`)} — ${t(`attorneys.${a.id}.role`)} — ${t('meta.titleSuffix')}`,
    description: t(`attorneys.${a.id}.line`),
  };
};

let teardownVCard = null;

export function init(ctx) {
  const app = document.getElementById('app');
  teardownVCard = initVCard(app, (id) => attorneyById(id));

  const a = attorneyById(ctx.params.id);
  if (a) {
    setJsonLd(graph(
      attorneyLd({
        attorney: a,
        name: t(`attorneys.${a.id}.name`),
        role: t(`attorneys.${a.id}.role`),
        line: t(`attorneys.${a.id}.line`),
        office: t(`offices.${a.office}.city`),
        bars: a.bars.map((b) => t(`bars.${b}`)),
        url: link(`attorneys/${a.id}`),
      }),
      breadcrumbLd([
        { label: t('nav.home'), href: link('') },
        { label: t('nav.attorneys'), href: link('attorneys') },
        { label: t(`attorneys.${a.id}.name`) },
      ]),
    ));
  }

  observe(app);
}

export function destroy() {
  teardownVCard?.();
  teardownVCard = null;
  clearJsonLd();
  reset();
}
