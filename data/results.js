/* ===========================================================================
   data/results.js — structure and figures only. Matter titles, the
   situation/approach/outcome narrative and the outcome line live in i18n under
   `results.<id>.*`.

   FIGURES ARE LOAD-BEARING. `value` + `currency` are formatted per locale by
   i18n cur(), and the homepage counters in views/home.js read the aggregate
   from data/firm.js — never from a hardcoded number in a view. The individual
   values below are a curated subset of firm.valueAdvisedUSDbn, not its sum.

   `months` is the elapsed duration of the matter, used on the card and detail.
   =========================================================================== */

export const results = [
  {
    id: 'difc-jv', practice: 'corporate', office: 'dubai', year: 2025,
    outcomeType: 'closing', currency: 'USD', value: 1_200_000_000, months: 11,
    lead: 'a-haddad', team: ['a-haddad', 'e-rossi', 's-okonkwo'],
    jurisdiction: 'difc', featured: true,
  },
  {
    id: 'icc-epc', practice: 'arbitration', office: 'dubai', year: 2024,
    outcomeType: 'award', currency: 'USD', value: 410_000_000, months: 29,
    lead: 'j-delacroix', team: ['j-delacroix', 'y-benali', 'o-ibrahim'],
    jurisdiction: 'icc', featured: true,
  },
  {
    id: 'casa-ppp', practice: 'construction', office: 'casablanca', year: 2024,
    outcomeType: 'settlement', currency: 'MAD', value: 3_100_000_000, months: 18,
    lead: 'y-benali', team: ['y-benali', 'n-tazi'],
    jurisdiction: 'morocco', featured: true,
  },
  {
    id: 'paris-carveout', practice: 'corporate', office: 'paris', year: 2025,
    outcomeType: 'closing', currency: 'EUR', value: 680_000_000, months: 9,
    lead: 'a-haddad', team: ['a-haddad', 't-moreau', 'e-rossi'],
    jurisdiction: 'france', featured: false,
  },
  {
    id: 'difc-fraud', practice: 'litigation', office: 'dubai', year: 2023,
    outcomeType: 'judgment', currency: 'USD', value: 96_000_000, months: 22,
    lead: 'r-alfarsi', team: ['r-alfarsi', 'o-ibrahim'],
    jurisdiction: 'difc', featured: false,
  },
  {
    id: 'lcia-shares', practice: 'arbitration', office: 'paris', year: 2025,
    outcomeType: 'award', currency: 'USD', value: 220_000_000, months: 26,
    lead: 'j-delacroix', team: ['j-delacroix', 'o-ibrahim'],
    jurisdiction: 'lcia', featured: false,
  },
  {
    id: 'eu-merger', practice: 'competition', office: 'paris', year: 2025,
    outcomeType: 'clearance', currency: 'EUR', value: 940_000_000, months: 7,
    lead: 'c-lambert', team: ['c-lambert', 't-moreau'],
    jurisdiction: 'eu', featured: false,
  },
  {
    id: 'casa-collective', practice: 'employment', office: 'casablanca', year: 2024,
    outcomeType: 'dismissal', currency: null, value: null, months: 14,
    lead: 'n-tazi', team: ['n-tazi', 'f-cherkaoui'],
    jurisdiction: 'morocco', featured: false,
  },
  {
    id: 'gulf-counterfeit', practice: 'ip', office: 'dubai', year: 2023,
    outcomeType: 'judgment', currency: 'AED', value: 14_500_000, months: 16,
    lead: 'l-chen', team: ['l-chen', 'r-alfarsi'],
    jurisdiction: 'dubai', featured: false,
  },
  {
    id: 'paris-tax-audit', practice: 'tax', office: 'paris', year: 2024,
    outcomeType: 'settlement', currency: 'EUR', value: 41_000_000, months: 20,
    lead: 't-moreau', team: ['t-moreau', 'e-rossi'],
    jurisdiction: 'france', featured: false,
  },
];

export const resultById = (id) => results.find((r) => r.id === id);
export const featuredResults = () => results.filter((r) => r.featured);

export const outcomeOptions = () =>
  [...new Set(results.map((r) => r.outcomeType))]
    .map((v) => ({ value: v, labelKey: `outcomeTypes.${v}` }));
