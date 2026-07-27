/* ===========================================================================
   views/home.js — composition only.

   Every repeated shape comes from render.js and every figure from data/, so
   the counters here, the results index and the About page cannot disagree.
   No user-visible string appears in this file.
   =========================================================================== */

import { t, link, n, year } from '../js/i18n.js';
import {
  band, grid, cta, esc, icon, stat, portrait, pill, when, stagger,
  practiceCard, resultCard, insightCard, testimonialCard, officeCard,
  logoWall, linkArrow, disclaimer,
} from '../js/render.js';
import { observe, reset } from '../js/animate.js';
/* views/ sits at the project root, so data/ is one level up — not two. Over
   HTTP a '../../' path is silently clamped back to the root and appears to
   work; it breaks the moment the site is served from a subdirectory. */
import { firm } from '../data/firm.js';
import { featuredPractices } from '../data/practices.js';
import { featuredResults } from '../data/results.js';
import { spotlightAttorney } from '../data/attorneys.js';
import { latestInsights } from '../data/insights.js';
import { testimonials } from '../data/testimonials.js';
import { awards } from '../data/awards.js';
import { offices, isOpenNow } from '../data/offices.js';

const yearsInPractice = () => new Date().getFullYear() - firm.founded;

/* --- Hero ---------------------------------------------------------------- */

const hero = () => `
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__media">
      <img src="assets/img/hero-difc.svg" alt="${esc(t('home.hero.imgAlt'))}"
           width="1920" height="1080" fetchpriority="high" decoding="async">
    </div>
    <div class="container">
      <div class="hero__inner">
        <p class="u-eyebrow" data-seq style="--seq:0">${t('home.hero.eyebrow')}</p>
        <h1 class="hero__title" id="hero-title" data-seq style="--seq:1">${t('home.hero.title')}</h1>
        <p class="hero__lead" data-seq style="--seq:2">${t('home.hero.lead')}</p>
        <div class="hero__actions" data-seq style="--seq:3">
          ${cta({ label: 'home.hero.ctaPrimary', href: link('consultation'),
                  variant: 'primary', size: 'lg' })}
          ${cta({ label: 'home.hero.ctaSecondary', href: link('practices'),
                  variant: 'secondary', size: 'lg', ico: 'arrow-right' })}
        </div>
      </div>
    </div>
  </section>`;

/* --- Credibility strip --------------------------------------------------- */

const credibility = () => `
  <section class="band band--basalt band--tight strip" aria-label="${esc(t('home.credibility.label'))}">
    <div class="container">
      <div class="strip__inner">
        ${grid([
          { value: yearsInPractice(), labelKey: 'home.credibility.years' },
          { value: firm.mattersClosed, labelKey: 'home.credibility.matters' },
          { value: firm.jurisdictions, labelKey: 'home.credibility.jurisdictions' },
          { value: firm.lawyers, labelKey: 'home.credibility.lawyers' },
        ], stat, 4, { md: 2, sm: 2, cls: 'grid--tight' })}
      </div>
    </div>
  </section>`;

/* --- Practice areas ------------------------------------------------------ */

const practices = () => band({
  id: 'practices', tone: 'foolscap', split: true,
  eyebrow: 'home.practices.eyebrow',
  title: 'home.practices.title',
  lead: 'home.practices.lead',
  body: grid(featuredPractices(), practiceCard, 4, { md: 2 }),
  foot: cta({ label: 'home.practices.all', href: link('practices'),
              variant: 'secondary', ico: 'arrow-right' }),
});

/* --- Results ------------------------------------------------------------- */

const results = () => band({
  id: 'results', tone: 'basalt', split: true,
  eyebrow: 'home.results.eyebrow',
  title: 'home.results.title',
  lead: 'home.results.lead',
  body: `
    ${grid([
      /* The unit lives in the label, not in the figure. A prefix/suffix here
         would be a hardcoded English string, and gluing "bn" to an Arabic
         figure mixes scripts inside one counter. */
      { value: firm.valueAdvisedUSDbn, decimals: 1,
        labelKey: 'home.results.valueLabel' },
      { value: firm.arbitrations, labelKey: 'home.results.arbitrationsLabel' },
      { value: firm.arbitralInstitutions, labelKey: 'home.results.institutionsLabel' },
      { value: firm.mattersClosed, labelKey: 'home.results.mattersLabel' },
    ], stat, 4, { md: 2, sm: 2, cls: 'grid--tight' })}
    <div class="band__body">${grid(featuredResults(), resultCard, 3)}</div>
    <div style="margin-block-start:var(--s-6)">${disclaimer('pastResults')}</div>`,
  foot: cta({ label: 'home.results.all', href: link('results'),
              variant: 'secondary', ico: 'arrow-right' }),
});

/* --- Featured attorney spotlight ---------------------------------------- */

const spotlight = () => {
  const a = spotlightAttorney();
  const facts = [
    { labelKey: 'home.spotlight.creds',
      value: `<bdi>${year(a.admitted)}</bdi> · ${a.bars.map((b) => t(`bars.${b}`)).join(', ')}` },
    { labelKey: 'home.spotlight.langs',
      value: a.langs.map((l) => t(`langNames.${l}`)).join(' · ') },
    { labelKey: 'home.spotlight.practices',
      value: a.practices.map((p) => t(`practices.${p}.name`)).join(' · ') },
  ];

  return band({
    id: 'spotlight', tone: 'foolscap',
    eyebrow: 'home.spotlight.eyebrow',
    title: 'home.spotlight.title',
    lead: 'home.spotlight.lead',
    body: `
      <div class="spotlight">
        <div class="spotlight__media reveal">${portrait(a, { lazy: true })}</div>
        <div class="spotlight__body reveal" ${stagger(1)}>
          <h3 class="spotlight__name">${t(`attorneys.${a.id}.name`)}</h3>
          <p class="spotlight__role">${t(`attorneys.${a.id}.role`)}</p>
          <blockquote class="spotlight__quote">${t(`attorneys.${a.id}.philosophy`)}</blockquote>
          <dl class="fact-list">
            ${facts.map((f) => `
              <div class="fact-list__row">
                <dt>${t(f.labelKey)}</dt><dd>${f.value}</dd>
              </div>`).join('')}
          </dl>
          <p style="margin-block-start:var(--s-5)">
            ${linkArrow('common.viewProfile', link(`attorneys/${a.id}`))}
          </p>
        </div>
      </div>`,
    foot: cta({ label: 'home.spotlight.cta', href: link('attorneys'),
                variant: 'secondary', ico: 'arrow-right' }),
  });
};

/* --- Why this firm ------------------------------------------------------ */

const whyCard = (w) => `
  <article class="card card--quiet card--why reveal"${stagger(w.i)}>
    <p class="why__num mono" aria-hidden="true">${n(w.i + 1, { minimumIntegerDigits: 2 })}</p>
    <h3 class="card__title">${t(`home.why.${w.key}.title`)}</h3>
    <p class="card__body">${t(`home.why.${w.key}.body`)}</p>
  </article>`;

const why = () => band({
  id: 'why', tone: 'bone', ruled: true,
  eyebrow: 'home.why.eyebrow',
  title: 'home.why.title',
  body: grid([{ key: 'one' }, { key: 'two' }, { key: 'three' }], whyCard, 3),
});

/* --- Testimonials ------------------------------------------------------- */

const quotes = () => band({
  id: 'testimonials', tone: 'foolscap', split: true,
  eyebrow: 'home.testimonials.eyebrow',
  title: 'home.testimonials.title',
  lead: 'home.testimonials.lead',
  body: grid(testimonials, testimonialCard, 3),
});

/* --- Awards wall -------------------------------------------------------- */

const rankings = () => band({
  id: 'awards', tone: 'basalt', tight: true, split: true,
  eyebrow: 'home.awards.eyebrow',
  title: 'home.awards.title',
  lead: 'home.awards.lead',
  body: logoWall(awards),
});

/* --- Latest insights ---------------------------------------------------- */

const insightsBand = () => band({
  id: 'insights', tone: 'foolscap', split: true,
  eyebrow: 'home.insights.eyebrow',
  title: 'home.insights.title',
  lead: 'home.insights.lead',
  body: grid(latestInsights(3), insightCard, 3),
  foot: cta({ label: 'home.insights.all', href: link('insights'),
              variant: 'secondary', ico: 'arrow-right' }),
});

/* --- Offices strip ------------------------------------------------------ */

const officesBand = () => band({
  id: 'offices', tone: 'bone', ruled: true, split: true,
  eyebrow: 'home.offices.eyebrow',
  title: 'home.offices.title',
  lead: 'home.offices.lead',
  body: grid(offices, (o) => officeCard(o, { open: isOpenNow(o).open }), 3),
  foot: cta({ label: 'home.offices.all', href: link('offices'),
              variant: 'secondary', ico: 'arrow-right' }),
});

/* --- Closing CTA -------------------------------------------------------- */

const closing = () => `
  <section class="band band--basalt" id="consult" aria-labelledby="consult-title">
    <div class="container">
      <div class="closing">
        <div class="closing__body">
          <p class="u-eyebrow reveal">${t('home.cta.eyebrow')}</p>
          <h2 class="band__title reveal" id="consult-title" ${stagger(1)}>${t('home.cta.title')}</h2>
          <p class="band__lead reveal" ${stagger(2)}>${t('home.cta.lead')}</p>
          <div class="cluster reveal" ${stagger(3)} style="margin-block-start:var(--s-6)">
            ${cta({ label: 'home.cta.primary', href: link('consultation'),
                    variant: 'primary', size: 'lg' })}
            ${cta({ label: 'home.cta.secondary',
                    href: `tel:${firm.urgentLine.replace(/\s/g, '')}`,
                    variant: 'secondary', size: 'lg', ico: 'phone', tel: true })}
          </div>
        </div>
        <div class="closing__aside reveal" ${stagger(2)}>
          ${disclaimer('noRelationship', { block: true })}
          ${disclaimer('confidentiality', { block: true })}
        </div>
      </div>
    </div>
  </section>`;

/* --- View --------------------------------------------------------------- */

export default () => `
  <div class="view view--hero">
    ${hero()}
    ${credibility()}
    ${practices()}
    ${results()}
    ${spotlight()}
    ${why()}
    ${quotes()}
    ${rankings()}
    ${insightsBand()}
    ${officesBand()}
    ${closing()}
  </div>`;

export const meta = () => ({
  title: t('meta.home.title'),
  description: t('meta.home.description'),
});

/* The hero sequence runs exactly once per mount. The attribute is set here —
   synchronously, in the same task as the innerHTML assignment, so it lands
   before the first paint and nothing flashes — and cleared again once the
   run is over, leaving the hero in its plain visible state. */
const SEQ_MS = 1400;
let seqTimer = null;

export function init() {
  const app = document.getElementById('app');
  observe(app);

  const heroEl = app.querySelector('.hero');
  if (!heroEl) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  heroEl.setAttribute('data-seq-run', '');
  seqTimer = setTimeout(() => heroEl.removeAttribute('data-seq-run'), SEQ_MS);
}

export function destroy() {
  clearTimeout(seqTimer);
  seqTimer = null;
  reset();
}
