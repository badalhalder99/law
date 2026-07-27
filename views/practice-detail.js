/* ===========================================================================
   views/practice-detail.js — scope, who we act for, how the matter runs,
   timeline and fee basis, notable outcomes, FAQ, related lawyers and insights.

   Composition only. The margin rule (ruleTimeline) appears here because the
   matter process genuinely is a sequence — that is the whole test for using it.
   =========================================================================== */

import { t, tList, link } from '../js/i18n.js';
import {
  band, grid, pageHeader, cta, disclaimer, accordion, ruleTimeline, icon,
  attorneyCard, insightCard, resultCard, factList, pill, when, linkArrow, esc,
} from '../js/render.js';
import { initAccordions } from '../js/components/accordion.js';
import { observe, reset } from '../js/animate.js';
import { practices, practiceById, processFor } from '../data/practices.js';
import { attorneys } from '../data/attorneys.js';
import { insights } from '../data/insights.js';
import { results } from '../data/results.js';
import { FAQ_BY_SECTOR } from '../data/faq.js';

const related = (practice) => ({
  people: attorneys.filter((a) => a.practices.includes(practice.id)).slice(0, 3),
  reading: insights.filter((i) => i.practice === practice.id).slice(0, 2),
  matters: results.filter((r) => r.practice === practice.id).slice(0, 2),
  siblings: practices.filter((p) => p.sector === practice.sector && p.id !== practice.id),
});

export default (ctx) => {
  const practice = practiceById(ctx.params.id);

  /* An unknown id is a 404, not an empty page. Returning null lets the router
     fall through to the not-found view. */
  if (!practice) throw new Error(`unknown practice: ${ctx.params.id}`);

  const ns = `practices.${practice.id}`;
  const rel = related(practice);

  return `
  <div class="view">
    ${pageHeader({
      eyebrow: `sectors.${practice.sector}`,
      title: `${ns}.name`,
      lead: `${ns}.line`,
      trail: [
        { label: t('nav.practices'), href: link('practices') },
        { label: t(`${ns}.name`) },
      ],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split">
          <div class="u-flow-lg">
            <div class="prose reveal">
              <h2 class="h-section">${t('practiceDetail.scope')}</h2>
              ${tList(`${ns}.scope`).map((p) => `<p>${p}</p>`).join('')}
            </div>

            <div class="reveal" style="--i:1">
              <h2 class="h-section">${t('practiceDetail.whoFor')}</h2>
              <ul class="tick-list">
                ${tList(`${ns}.whoFor`).map((who) => `
                  <li>${icon('check', { size: 'sm' })}<span>${who}</span></li>`).join('')}
              </ul>
            </div>
          </div>

          <aside class="split__aside reveal" style="--i:2">
            <div class="panel">
              <h2 class="panel__title">${t('practiceDetail.atAGlance')}</h2>
              ${factList([
                { labelKey: 'practiceDetail.timeline', value: t(`${ns}.timeline`) },
                { labelKey: 'practiceDetail.feeBasis',
                  value: practice.fee.map((f) => pill(t(`feeTypes.${f}.name`))).join(' ') },
                { labelKey: 'practiceDetail.sector', value: t(`sectors.${practice.sector}`) },
              ])}
              <p class="panel__note">${t(`${ns}.feeNote`)}</p>
              <div class="stack" style="margin-block-start:var(--s-5)">
                ${cta({ label: 'practiceDetail.cta', href: link('consultation'),
                        variant: 'primary', block: true })}
                ${cta({ label: 'practiceDetail.feesCta', href: link('tools/fees'),
                        variant: 'secondary', block: true })}
              </div>
            </div>
          </aside>
        </div>`,
    })}

    ${band({
      tone: 'basalt', split: true,
      eyebrow: 'practiceDetail.processEyebrow',
      title: 'practiceDetail.processTitle',
      lead: 'practiceDetail.processLead',
      body: ruleTimeline(processFor(practice), `process.${practice.sector}`),
    })}

    ${when(rel.matters.length, () => band({
      tone: 'foolscap', split: true,
      eyebrow: 'practiceDetail.outcomesEyebrow',
      title: 'practiceDetail.outcomesTitle',
      body: grid(rel.matters, resultCard, 2),
      foot: `<div class="u-flow">
        ${disclaimer('pastResults')}
        ${cta({ label: 'practiceDetail.allResults', href: link('results', { practice: practice.id }),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    }))}

    ${band({
      tone: 'bone', ruled: true, split: true,
      eyebrow: 'practiceDetail.faqEyebrow',
      title: 'practiceDetail.faqTitle',
      lead: 'practiceDetail.faqLead',
      body: accordion(FAQ_BY_SECTOR[practice.sector].map((id) => ({ id })),
                      `faq.${practice.sector}`, { open: 0 }),
    })}

    ${when(rel.people.length, () => band({
      tone: 'foolscap', split: true,
      eyebrow: 'practiceDetail.teamEyebrow',
      title: 'practiceDetail.teamTitle',
      body: grid(rel.people, attorneyCard, 3),
      foot: cta({ label: 'practiceDetail.allTeam',
                  href: link('attorneys', { practice: practice.id }),
                  variant: 'secondary', ico: 'arrow-right' }),
    }))}

    ${when(rel.reading.length, () => band({
      tone: 'foolscap', tight: true, split: true,
      eyebrow: 'practiceDetail.readingEyebrow',
      title: 'practiceDetail.readingTitle',
      body: grid(rel.reading, insightCard, 2),
    }))}

    ${band({
      tone: 'basalt', tight: true,
      eyebrow: 'practiceDetail.siblingsEyebrow',
      title: 'practiceDetail.siblingsTitle',
      body: `<ul class="pill-list">
        ${rel.siblings.map((p) => `
          <li><a class="pill pill--link" href="${link(`practices/${p.id}`)}">
            ${icon(p.icon, { size: 'sm' })}<span>${t(`practices.${p.id}.name`)}</span>
          </a></li>`).join('')}
      </ul>`,
      foot: linkArrow('practicesIndex.allCta', link('practices')),
    })}
  </div>`;
};

export const meta = (ctx) => {
  const practice = practiceById(ctx.params.id);
  if (!practice) return {};
  return {
    title: `${t(`practices.${practice.id}.name`)} — ${t('meta.titleSuffix')}`,
    description: t(`practices.${practice.id}.line`),
  };
};

let teardownAccordions = null;

export function init() {
  const app = document.getElementById('app');
  teardownAccordions = initAccordions(app);
  observe(app);
}

export function destroy() {
  teardownAccordions?.();
  teardownAccordions = null;
  reset();
}
