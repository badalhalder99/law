/* ===========================================================================
   data/insights.js — structure only. Titles, excerpts and body live in i18n
   under `insights.<slug>.*`.

   `type` keys into i18n `insightTypes.*`. Alerts are time-sensitive and render
   visually distinct from long-form; `guide` and `briefing` do not.
   `author` is an attorney id, so the article's author card is the same
   renderer as the directory card.
   =========================================================================== */

export const insights = [
  {
    slug: 'uae-arbitration-rules-2026', type: 'alert', date: '2026-07-14',
    practice: 'arbitration', author: 'j-delacroix', readMin: 4,
    offices: ['dubai'], featured: true,
  },
  {
    slug: 'difc-employment-amendments', type: 'briefing', date: '2026-06-30',
    practice: 'employment', author: 'n-tazi', readMin: 6,
    offices: ['dubai', 'casablanca'], featured: true,
  },
  {
    slug: 'morocco-fdi-screening', type: 'alert', date: '2026-06-12',
    practice: 'competition', author: 'c-lambert', readMin: 3,
    offices: ['casablanca', 'paris'], featured: true,
  },
  {
    slug: 'france-csrd-reporting', type: 'briefing', date: '2026-05-28',
    practice: 'corporate', author: 't-moreau', readMin: 7,
    offices: ['paris'], featured: false,
  },
  {
    slug: 'gulf-construction-claims', type: 'guide', date: '2026-05-05',
    practice: 'construction', author: 'y-benali', readMin: 9,
    offices: ['dubai', 'casablanca'], featured: false,
  },
  {
    slug: 'gcc-data-transfers', type: 'briefing', date: '2026-04-16',
    practice: 'data', author: 'l-chen', readMin: 5,
    offices: ['dubai'], featured: false,
  },
];

export const insightBySlug = (slug) => insights.find((i) => i.slug === slug);

/** Newest first. The homepage takes the first three. */
export const latestInsights = (n = 3) =>
  [...insights].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);

export const insightTypeOptions = () =>
  [...new Set(insights.map((i) => i.type))]
    .map((v) => ({ value: v, labelKey: `insightTypes.${v}` }));
