/* ===========================================================================
   data/attorneys.js — structure only. Names, roles, one-line philosophies,
   bios and notable matters live in i18n under `attorneys.<id>.*`.

   `img` is deliberately null: no headshots are licensed for this demo, so
   render.js portrait() falls back to a monogram tile. Drop a 480×600 webp into
   assets/img/ and set img to its filename — nothing else needs to change.

   `admitted` is the year of first admission, not the year they joined.
   =========================================================================== */

export const attorneys = [
  {
    id: 'a-haddad', img: null,
    email: 'a.haddad@meridian.legal', ext: '201', office: 'dubai', seniority: 'partner',
    practices: ['corporate', 'finance', 'real-estate'],
    langs: ['en', 'fr', 'ar'], bars: ['difc', 'paris'], admitted: 2006,
    joined: 2009, featured: true, role: 'managing',
    education: ['pantheon-assas', 'lse'],
  },
  {
    id: 'j-delacroix', img: null,
    email: 'j.delacroix@meridian.legal', ext: '310', office: 'paris', seniority: 'partner',
    practices: ['arbitration', 'construction', 'investigations'],
    langs: ['en', 'fr'], bars: ['paris', 'ew'], admitted: 2004,
    joined: 2004, featured: true, founder: true,
    education: ['pantheon-sorbonne', 'cambridge'],
  },
  {
    id: 'y-benali', img: null,
    email: 'y.benali@meridian.legal', ext: '410', office: 'casablanca', seniority: 'partner',
    practices: ['construction', 'real-estate'],
    langs: ['fr', 'ar', 'en'], bars: ['casa'], admitted: 2008,
    joined: 2016, featured: true,
    education: ['hassan-ii', 'ponts'],
  },
  {
    id: 's-okonkwo', img: null,
    email: 's.okonkwo@meridian.legal', ext: '214', office: 'dubai', seniority: 'partner',
    practices: ['finance', 'capital-markets'],
    langs: ['en', 'fr'], bars: ['ew', 'difc'], admitted: 2009,
    joined: 2014, featured: false,
    education: ['ibadan', 'oxford'],
  },
  {
    id: 'r-alfarsi', img: null,
    email: 'r.alfarsi@meridian.legal', ext: '207', office: 'dubai', seniority: 'partner',
    practices: ['litigation', 'investigations'],
    langs: ['ar', 'en'], bars: ['dubai', 'difc'], admitted: 2007,
    joined: 2011, featured: false,
    education: ['uaeu', 'kings'],
  },
  {
    id: 't-moreau', img: null,
    email: 't.moreau@meridian.legal', ext: '318', office: 'paris', seniority: 'partner',
    practices: ['tax', 'competition', 'private-client'],
    langs: ['fr', 'en'], bars: ['paris'], admitted: 2005,
    joined: 2007, featured: false,
    education: ['pantheon-assas', 'hec'],
  },
  {
    id: 'f-cherkaoui', img: null,
    email: 'f.cherkaoui@meridian.legal', ext: '415', office: 'casablanca', seniority: 'partner',
    practices: ['private-client', 'family'],
    langs: ['ar', 'fr'], bars: ['casa'], admitted: 2006,
    joined: 2016, featured: false,
    education: ['hassan-ii', 'pantheon-sorbonne'],
  },
  {
    id: 'c-lambert', img: null,
    email: 'c.lambert@meridian.legal', ext: '322', office: 'paris', seniority: 'counsel',
    practices: ['competition', 'employment', 'data', 'ip'],
    langs: ['fr', 'en'], bars: ['paris'], admitted: 2011,
    joined: 2015, featured: false,
    education: ['sciences-po', 'kcl'],
  },
  {
    id: 'l-chen', img: null,
    email: 'l.chen@meridian.legal', ext: '228', office: 'dubai', seniority: 'counsel',
    practices: ['ip', 'data', 'immigration'],
    langs: ['en', 'ar'], bars: ['difc'], admitted: 2012,
    joined: 2018, featured: false,
    education: ['tsinghua', 'nyu'],
  },
  {
    id: 'n-tazi', img: null,
    email: 'n.tazi@meridian.legal', ext: '421', office: 'casablanca', seniority: 'senior',
    practices: ['employment', 'family', 'immigration'],
    langs: ['fr', 'ar', 'en'], bars: ['casa'], admitted: 2015,
    joined: 2019, featured: false,
    education: ['hassan-ii', 'lyon'],
  },
  {
    id: 'o-ibrahim', img: null,
    email: 'o.ibrahim@meridian.legal', ext: '233', office: 'dubai', seniority: 'senior',
    practices: ['arbitration', 'litigation'],
    langs: ['ar', 'en', 'fr'], bars: ['difc'], admitted: 2016,
    joined: 2020, featured: false,
    education: ['cairo', 'geneva'],
  },
  {
    id: 'e-rossi', img: null,
    email: 'e.rossi@meridian.legal', ext: '329', office: 'paris', seniority: 'associate',
    practices: ['capital-markets', 'corporate', 'tax'],
    langs: ['fr', 'en'], bars: ['paris'], admitted: 2021,
    joined: 2021, featured: false,
    education: ['bocconi', 'pantheon-assas'],
  },
];

export const attorneyById = (id) => attorneys.find((a) => a.id === id);

/** The homepage spotlight: the managing partner, resolved rather than hardcoded. */
export const spotlightAttorney = () =>
  attorneys.find((a) => a.role === 'managing') || attorneys[0];

export const attorneysByPractice = (practice) =>
  attorneys.filter((a) => a.practices.includes(practice));

/** Facet options for the shared filter engine. */
export const seniorityOptions = () =>
  ['partner', 'counsel', 'senior', 'associate']
    .map((v) => ({ value: v, labelKey: `seniority.${v}` }));

export const langOptions = () =>
  ['en', 'fr', 'ar'].map((v) => ({ value: v, labelKey: `langNames.${v}` }));
