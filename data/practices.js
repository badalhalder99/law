/* ===========================================================================
   data/practices.js — structure only. Names, scope lines, descriptions, FAQs
   and process steps live in i18n under `practices.<id>.*`.

   `sector` keys into i18n `sectors.*` and drives the index filter.
   `icon` is a sprite symbol id from index.html.
   `featured` selects the homepage grid (8 of 16).
   `fee` lists the fee bases that apply, keyed into i18n `feeTypes.*`.

   How a matter RUNS is a property of the sector, not of each practice — a
   corporate deal runs the same shape whether it is M&A or capital markets.
   The steps therefore live in sectorProcess below and their prose in i18n
   `process.<sector>.<step>`, which is one set of six per sector rather than
   sixteen near-identical copies.
   =========================================================================== */

export const sectorProcess = {
  corporate:  ['scope', 'diligence', 'structure', 'negotiate', 'sign', 'close'],
  disputes:   ['assess', 'notice', 'evidence', 'tribunal', 'hearing', 'enforce'],
  regulatory: ['review', 'analyse', 'file', 'engage', 'implement', 'monitor'],
  private:    ['listen', 'map', 'design', 'document', 'execute', 'revisit'],
};

export const practices = [
  {
    id: 'corporate', sector: 'corporate', icon: 'briefcase', featured: true,
    fee: ['fixed', 'hourly'], attorneys: ['a-haddad', 'e-rossi'],
  },
  {
    id: 'finance', sector: 'corporate', icon: 'trend', featured: true,
    fee: ['hourly', 'fixed'], attorneys: ['s-okonkwo', 'a-haddad'],
  },
  {
    id: 'capital-markets', sector: 'corporate', icon: 'document', featured: false,
    fee: ['fixed', 'hourly'], attorneys: ['e-rossi', 's-okonkwo'],
  },
  {
    id: 'arbitration', sector: 'disputes', icon: 'scales', featured: true,
    fee: ['hourly', 'retainer'], attorneys: ['j-delacroix', 'o-ibrahim'],
  },
  {
    id: 'litigation', sector: 'disputes', icon: 'gavel', featured: true,
    fee: ['hourly', 'retainer'], attorneys: ['r-alfarsi', 'o-ibrahim'],
  },
  {
    id: 'construction', sector: 'disputes', icon: 'building', featured: true,
    fee: ['hourly', 'fixed'], attorneys: ['y-benali', 'j-delacroix'],
  },
  {
    id: 'employment', sector: 'regulatory', icon: 'users', featured: true,
    fee: ['fixed', 'retainer'], attorneys: ['n-tazi', 'c-lambert'],
  },
  {
    id: 'real-estate', sector: 'corporate', icon: 'building', featured: false,
    fee: ['fixed', 'hourly'], attorneys: ['a-haddad', 'f-cherkaoui'],
  },
  {
    id: 'ip', sector: 'regulatory', icon: 'shield', featured: true,
    fee: ['fixed', 'hourly'], attorneys: ['l-chen', 'c-lambert'],
  },
  {
    id: 'tax', sector: 'regulatory', icon: 'document', featured: false,
    fee: ['hourly', 'fixed'], attorneys: ['t-moreau', 'e-rossi'],
  },
  {
    id: 'competition', sector: 'regulatory', icon: 'shield', featured: false,
    fee: ['fixed', 'hourly'], attorneys: ['c-lambert', 't-moreau'],
  },
  {
    id: 'data', sector: 'regulatory', icon: 'shield', featured: false,
    fee: ['fixed', 'retainer'], attorneys: ['l-chen', 'c-lambert'],
  },
  {
    id: 'private-client', sector: 'private', icon: 'users', featured: true,
    fee: ['fixed', 'hourly'], attorneys: ['f-cherkaoui', 't-moreau'],
  },
  {
    id: 'family', sector: 'private', icon: 'users', featured: false,
    fee: ['fixed', 'hourly'], attorneys: ['f-cherkaoui', 'n-tazi'],
  },
  {
    id: 'immigration', sector: 'private', icon: 'globe-2', featured: false,
    fee: ['fixed'], attorneys: ['n-tazi', 'l-chen'],
  },
  {
    id: 'investigations', sector: 'disputes', icon: 'alert', featured: false,
    fee: ['hourly', 'retainer'], attorneys: ['r-alfarsi', 'j-delacroix'],
  },
];

export const practiceById = (id) => practices.find((p) => p.id === id);
export const featuredPractices = () => practices.filter((p) => p.featured);
export const practicesBySector = (sector) => practices.filter((p) => p.sector === sector);

export const SECTORS = ['corporate', 'disputes', 'regulatory', 'private'];

/** The six steps a matter in this practice's sector runs through. */
export const processFor = (practice) =>
  (sectorProcess[practice.sector] || []).map((id) => ({ id }));

/** Facet options for the shared filter engine. */
export const practiceOptions = () =>
  practices.map((p) => ({ value: p.id, labelKey: `practices.${p.id}.name` }));

export const sectorOptions = () =>
  SECTORS.map((s) => ({ value: s, labelKey: `sectors.${s}` }));
