/* ===========================================================================
   data/careers.js — open roles and the graduate programme.

   Titles, the one-line summary, responsibilities and requirements live in i18n
   under `careers.<id>.*`. `type` keys into i18n `jobTypes.*`.

   `practice` is null for business services roles: they are not attached to a
   practice, and render.js jobCard() omits the segment rather than inventing one.
   `closes` is an ISO date so the list can mark a role as closing soon without
   anyone maintaining a second "urgent" flag.
   =========================================================================== */

export const jobs = [
  {
    id: 'arb-senior', type: 'lateral', office: 'dubai', practice: 'arbitration',
    seniority: 'senior', years: '5–8', posted: '2026-07-02', closes: '2026-08-29',
  },
  {
    id: 'corp-associate', type: 'associate', office: 'dubai', practice: 'corporate',
    seniority: 'associate', years: '2–4', posted: '2026-07-10', closes: '2026-09-12',
  },
  {
    id: 'construction-counsel', type: 'lateral', office: 'casablanca', practice: 'construction',
    seniority: 'counsel', years: '8+', posted: '2026-06-18', closes: '2026-08-15',
  },
  {
    id: 'employment-associate', type: 'associate', office: 'casablanca', practice: 'employment',
    seniority: 'associate', years: '1–3', posted: '2026-07-21', closes: '2026-09-30',
  },
  {
    id: 'tax-senior', type: 'lateral', office: 'paris', practice: 'tax',
    seniority: 'senior', years: '4–7', posted: '2026-06-30', closes: '2026-08-22',
  },
  {
    id: 'trainee-paris', type: 'trainee', office: 'paris', practice: null,
    seniority: null, years: null, posted: '2026-05-04', closes: '2026-10-31',
  },
  {
    id: 'trainee-dubai', type: 'trainee', office: 'dubai', practice: null,
    seniority: null, years: null, posted: '2026-05-04', closes: '2026-10-31',
  },
  {
    id: 'knowledge-manager', type: 'business', office: 'dubai', practice: null,
    seniority: null, years: '3+', posted: '2026-07-14', closes: '2026-09-05',
  },
];

export const jobById = (id) => jobs.find((j) => j.id === id);

/** Roles closing within `days`, so the list can flag them without a second field. */
export const closingSoon = (job, from = new Date(), days = 30) => {
  const left = (new Date(job.closes) - from) / 86_400_000;
  return left >= 0 && left <= days;
};

export const isOpen = (job, from = new Date()) => new Date(job.closes) >= from;

/* The graduate application route. Prose in i18n `careers.grad.steps.<id>`. */
export const gradSteps = ['apply', 'test', 'interview', 'offer', 'start'];

export const jobTypeOptions = () =>
  [...new Set(jobs.map((j) => j.type))].map((v) => ({ value: v, labelKey: `jobTypes.${v}` }));
