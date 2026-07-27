/* ===========================================================================
   views/result-detail.js — one matter: situation → approach → outcome.

   The past-results disclaimer appears on this view as well as the index. It is
   above the narrative, not below it, because a reader who stops halfway must
   still have seen it.
   =========================================================================== */

import { t, tList, link, year, cur, n } from '../js/i18n.js';
import {
  band, grid, pageHeader, cta, disclaimer, factList, pill, icon, ruleTimeline,
  attorneyCard, resultCard, when, linkArrow,
} from '../js/render.js';
import { observe, reset } from '../js/animate.js';
import { results, resultById } from '../data/results.js';
import { attorneyById, attorneys } from '../data/attorneys.js';
import { practiceById, sectorProcess } from '../data/practices.js';

const STAGES = ['situation', 'approach', 'outcome'];

export default (ctx) => {
  const r = resultById(ctx.params.id);
  if (!r) throw new Error(`unknown result: ${ctx.params.id}`);

  const ns = `results.${r.id}`;
  const practice = practiceById(r.practice);
  const lead = attorneyById(r.lead);
  const team = r.team.map(attorneyById).filter(Boolean).filter((a) => a.id !== r.lead);
  const related = results.filter((o) => o.id !== r.id && o.practice === r.practice).slice(0, 2);

  return `
  <div class="view">
    ${pageHeader({
      eyebrow: `practices.${r.practice}.name`,
      title: `${ns}.title`,
      lead: `${ns}.outcome`,
      trail: [
        { label: t('nav.results'), href: link('results') },
        { label: t(`${ns}.title`) },
      ],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split">
          <div class="u-flow-lg">
            <div class="reveal">${disclaimer('pastResults', { block: true, ico: true })}</div>

            ${STAGES.map((stage, i) => `
              <section class="prose reveal" style="--i:${i + 1}">
                <h2 class="h-section">
                  <span class="stage__num mono" aria-hidden="true">${
                    n(i + 1, { minimumIntegerDigits: 2 })}</span>
                  ${t(`resultDetail.${stage}`)}
                </h2>
                ${tList(`${ns}.${stage}Body`).map((p) => `<p>${p}</p>`).join('')}
              </section>`).join('')}
          </div>

          <aside class="split__aside reveal" style="--i:2">
            <div class="panel">
              <h2 class="panel__title">${t('resultDetail.facts')}</h2>
              ${factList([
                { labelKey: 'resultDetail.outcomeType',
                  value: pill(t(`outcomeTypes.${r.outcomeType}`), 'accent') },
                { labelKey: 'resultDetail.value',
                  value: r.value == null ? t('resultDetail.noValue')
                    : `<bdi>${cur(r.value, r.currency, { notation: 'compact', maximumFractionDigits: 1 })}</bdi>` },
                { labelKey: 'resultDetail.jurisdiction', value: t(`jurisdictions.${r.jurisdiction}`) },
                { labelKey: 'resultDetail.duration',
                  value: t('resultDetail.months', { n: n(r.months) }) },
                { labelKey: 'resultDetail.concluded', value: `<bdi>${year(r.year)}</bdi>` },
                { labelKey: 'resultDetail.office', value: t(`offices.${r.office}.city`) },
                { labelKey: 'resultDetail.practice',
                  value: `<a class="pill pill--link" href="${link(`practices/${r.practice}`)}">${
                    icon(practice.icon, { size: 'sm' })}<span>${
                    t(`practices.${r.practice}.name`)}</span></a>` },
              ])}
              <div class="stack" style="margin-block-start:var(--s-5)">
                ${cta({ label: 'resultDetail.cta', href: link('consultation'),
                        variant: 'primary', block: true })}
              </div>
            </div>
          </aside>
        </div>`,
    })}

    ${band({
      tone: 'basalt', split: true,
      eyebrow: 'resultDetail.processEyebrow',
      title: 'resultDetail.processTitle',
      lead: 'resultDetail.processLead',
      body: ruleTimeline(sectorProcess[practice.sector].map((id) => ({ id })),
                         `process.${practice.sector}`),
    })}

    ${when(lead, () => band({
      tone: 'foolscap', split: true,
      eyebrow: 'resultDetail.teamEyebrow',
      title: 'resultDetail.teamTitle',
      lead: 'resultDetail.teamLead',
      body: grid([lead, ...team].slice(0, 3), attorneyCard, 3),
      foot: linkArrow('resultDetail.allTeam', link('attorneys', { practice: r.practice })),
    }))}

    ${when(related.length, () => band({
      tone: 'bone', ruled: true, tight: true, split: true,
      eyebrow: 'resultDetail.relatedEyebrow',
      title: 'resultDetail.relatedTitle',
      body: grid(related, resultCard, 2),
      foot: `<div class="u-flow">
        ${disclaimer('pastResults')}
        ${cta({ label: 'resultDetail.allResults', href: link('results'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    }))}
  </div>`;
};

export const meta = (ctx) => {
  const r = resultById(ctx.params.id);
  if (!r) return {};
  return {
    title: `${t(`results.${r.id}.title`)} — ${t('meta.titleSuffix')}`,
    description: t(`results.${r.id}.outcome`),
  };
};

export const init = () => observe(document.getElementById('app'));
export const destroy = () => reset();
