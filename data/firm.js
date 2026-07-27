/* ===========================================================================
   data/firm.js — the firm's non-translatable facts and figures.

   SINGLE SOURCE OF TRUTH for every number that appears more than once. The
   homepage counters, the About page and the results index all read from here,
   so they cannot drift apart.
   =========================================================================== */

export const firm = {
  founded: 2004,
  foundedIn: 'paris',
  hq: 'dubai',

  /* Headcount, as at the demo date. */
  lawyers: 68,
  partners: 19,
  officeCount: 3,

  /* Reach */
  jurisdictions: 14,
  workingLanguages: 9,

  /* Arbitration record — quoted on the homepage results band. */
  arbitrations: 96,
  arbitralInstitutions: 7,

  /* Pro bono and composition — quoted on the About page. Keep these honest:
     they are the numbers a journalist would ask to see evidence for. */
  probonoHours: 3400,          // firm-wide, last full year
  probonoShare: 4,             // % of chargeable capacity given to pro bono
  womenPartnerShare: 42,       // % of the 19 partners
  nationalities: 21,

  /* Workload since founding. The results index is a curated subset of these. */
  mattersClosed: 1240,
  /* Aggregate value of transactions and disputes advised on, USD billions.
     Individual matters in data/results.js must sum to no more than this. */
  valueAdvisedUSDbn: 18.4,

  /* Contact */
  switchboard: '+971 4 401 9280',
  urgentLine: '+971 800 637 4463',
  email: 'enquiries@meridian.legal',
  press: 'press@meridian.legal',
  graduates: 'graduates@meridian.legal',

  social: [
    { id: 'linkedin', icon: 'linkedin', href: 'https://www.linkedin.com/' },
  ],
};

/* Bar admissions and regulators. `id` keys into i18n `bars.*`. */
export const bars = [
  { id: 'difc',   authority: 'DIFC Courts', since: 2011 },
  { id: 'dubai',  authority: 'Dubai Legal Affairs Department', since: 2009 },
  { id: 'paris',  authority: 'Barreau de Paris', since: 2004 },
  { id: 'casa',   authority: 'Barreau de Casablanca', since: 2016 },
  { id: 'ew',     authority: 'Solicitors Regulation Authority', since: 2013 },
];

/* Professional memberships. `id` keys into i18n `memberships.*`. */
export const memberships = [
  { id: 'iba' },
  { id: 'icca' },
  { id: 'ciarb' },
  { id: 'ibaEnergy' },
];
