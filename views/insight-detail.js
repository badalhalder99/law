/* ===========================================================================
   views/insight-detail.js — article view: reading time, author card linked to
   the bio, share controls, related reading.

   A legal alert is time-sensitive, so it carries a dated notice saying the law
   moves and this note does not. That is a compliance point as much as a design
   one: an undated alert read a year later is misleading.
   =========================================================================== */

import { t, tList, link, date, year } from '../js/i18n.js';
import {
  band, grid, pageHeader, cta, disclaimer, icon, portrait, insightCard, pill,
  when, esc, linkArrow, crumbs,
} from '../js/render.js';
import { shareBar, initShare } from '../js/components/share.js';
import { setJsonLd, clearJsonLd, articleLd, breadcrumbLd, graph }
  from '../js/components/jsonld.js';
import { observe, reset } from '../js/animate.js';
import { insights, insightBySlug } from '../data/insights.js';
import { attorneyById } from '../data/attorneys.js';

const related = (article) => {
  const samePractice = insights.filter((i) =>
    i.slug !== article.slug && i.practice === article.practice);
  const rest = insights.filter((i) =>
    i.slug !== article.slug && i.practice !== article.practice);
  return [...samePractice, ...rest].slice(0, 3);
};

export default (ctx) => {
  const a = insightBySlug(ctx.params.slug);
  if (!a) throw new Error(`unknown insight: ${ctx.params.slug}`);

  const ns = `insights.${a.slug}`;
  const author = attorneyById(a.author);
  const isAlert = a.type === 'alert';
  const url = `${location.origin}${link(`insights/${a.slug}`)}`;

  return `
  <div class="view">
    <section class="band band--basalt band--tight">
      <div class="container container--text">
        ${crumbs([
          { label: t('nav.insights'), href: link('insights') },
          { label: t(`${ns}.title`) },
        ])}
        <p class="cluster" style="margin-block-end:var(--s-4)">
          ${pill(t(`insightTypes.${a.type}`), isAlert ? 'solid' : 'accent')}
          <span class="u-meta">
            <time datetime="${esc(a.date)}">${date(a.date)}</time>
            · ${t('common.readTime', { min: a.readMin })}
          </span>
        </p>
        <h1 id="article-title">${t(`${ns}.title`)}</h1>
        <p class="u-lead" style="margin-block-start:var(--s-4)">${t(`${ns}.excerpt`)}</p>
      </div>
    </section>

    ${band({
      tone: 'foolscap',
      container: 'container container--text',
      body: `
        ${when(isAlert, () => `
          <p class="alert-note reveal">
            ${icon('clock', { size: 'sm' })}
            <span><strong>${t('insightDetail.alertLabel')}</strong>
              ${t('insightDetail.alertBody', { date: date(a.date) })}</span>
          </p>`)}

        <div class="article prose reveal" style="--i:1">
          ${tList(`${ns}.body`).map((p) => `<p>${p}</p>`).join('')}
        </div>

        ${when(tList(`${ns}.takeaways`).length, () => `
          <aside class="takeaways reveal" style="--i:2">
            <h2 class="panel__title">${t('insightDetail.takeaways')}</h2>
            <ul class="tick-list">
              ${tList(`${ns}.takeaways`).map((item) => `
                <li>${icon('check', { size: 'sm' })}<span>${item}</span></li>`).join('')}
            </ul>
          </aside>`)}

        <div class="reveal" style="--i:3">
          ${shareBar({ title: t(`${ns}.title`), url })}
        </div>

        <div class="reveal" style="--i:3;margin-block-start:var(--s-7)">
          ${disclaimer('notAdvice')}
        </div>`,
    })}

    ${when(author, () => band({
      tone: 'bone', ruled: true,
      container: 'container container--text',
      body: `
        <div class="author reveal">
          <a class="author__media" href="${link(`attorneys/${author.id}`)}"
             aria-hidden="true" tabindex="-1">${portrait(author)}</a>
          <div class="author__body">
            <p class="u-eyebrow">${t('insightDetail.authorEyebrow')}</p>
            <h2 class="author__name">
              <a href="${link(`attorneys/${author.id}`)}">${t(`attorneys.${author.id}.name`)}</a>
            </h2>
            <p class="author__role">${t(`attorneys.${author.id}.role`)}</p>
            <p class="author__line">${t(`attorneys.${author.id}.line`)}</p>
            <p class="u-meta">${t('attorneyDetail.admitted')}
              <bdi>${year(author.admitted)}</bdi> ·
              ${author.bars.map((b) => t(`bars.${b}`)).join(', ')}</p>
            ${linkArrow('common.viewProfile', link(`attorneys/${author.id}`))}
          </div>
        </div>`,
    }))}

    ${band({
      tone: 'foolscap', split: true,
      eyebrow: 'insightDetail.relatedEyebrow',
      title: 'insightDetail.relatedTitle',
      body: grid(related(a), insightCard, 3),
      foot: cta({ label: 'insightsIndex.allCta', href: link('insights'),
                  variant: 'secondary', ico: 'arrow-right' }),
    })}
  </div>`;
};

export const meta = (ctx) => {
  const a = insightBySlug(ctx.params.slug);
  if (!a) return {};
  return {
    title: `${t(`insights.${a.slug}.title`)} — ${t('meta.titleSuffix')}`,
    description: t(`insights.${a.slug}.excerpt`),
  };
};

let teardownShare = null;

export function init(ctx) {
  const app = document.getElementById('app');
  teardownShare = initShare(app);

  const a = insightBySlug(ctx.params.slug);
  if (a) {
    const author = attorneyById(a.author);
    setJsonLd(graph(
      articleLd({
        insight: a,
        title: t(`insights.${a.slug}.title`),
        excerpt: t(`insights.${a.slug}.excerpt`),
        authorName: author ? t(`attorneys.${author.id}.name`) : t('firm.name'),
        url: link(`insights/${a.slug}`),
      }),
      breadcrumbLd([
        { label: t('nav.home'), href: link('') },
        { label: t('nav.insights'), href: link('insights') },
        { label: t(`insights.${a.slug}.title`) },
      ]),
    ));
  }

  observe(app);
}

export function destroy() {
  teardownShare?.();
  teardownShare = null;
  clearJsonLd();
  reset();
}
