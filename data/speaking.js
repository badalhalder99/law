/* ===========================================================================
   data/speaking.js — speaking engagements and appointments.

   One shared list rather than a per-lawyer array: several of these are panels
   with two of our people on them, and duplicating the event under each name is
   how the two copies end up disagreeing about the year.

   Titles and venues live in i18n under `events.<id>.{title,venue}`.
   =========================================================================== */

export const events = [
  { id: 'gar-live-dubai',    year: 2026, type: 'panel',   speakers: ['j-delacroix', 'o-ibrahim'], practice: 'arbitration' },
  { id: 'ciarb-gulf',        year: 2025, type: 'lecture', speakers: ['j-delacroix'],              practice: 'arbitration' },
  { id: 'difc-academy',      year: 2026, type: 'lecture', speakers: ['r-alfarsi', 'l-chen'],      practice: 'litigation' },
  { id: 'casa-infra-forum',  year: 2025, type: 'panel',   speakers: ['y-benali'],                 practice: 'construction' },
  { id: 'paris-arbitration', year: 2026, type: 'panel',   speakers: ['j-delacroix', 'c-lambert'], practice: 'arbitration' },
  { id: 'gulf-tax-forum',    year: 2025, type: 'panel',   speakers: ['t-moreau', 'e-rossi'],      practice: 'tax' },
  { id: 'mena-employment',   year: 2026, type: 'lecture', speakers: ['n-tazi'],                   practice: 'employment' },
  { id: 'wipo-brands',       year: 2025, type: 'panel',   speakers: ['l-chen'],                   practice: 'ip' },
  { id: 'succession-summit',  year: 2026, type: 'lecture', speakers: ['f-cherkaoui'],             practice: 'private-client' },
  { id: 'ifc-finance',       year: 2025, type: 'panel',   speakers: ['s-okonkwo', 'a-haddad'],    practice: 'finance' },
  { id: 'vis-moot',          year: 2026, type: 'moot',    speakers: ['o-ibrahim', 'e-rossi'],     practice: 'arbitration' },
];

export const eventsFor = (attorneyId) =>
  events.filter((e) => e.speakers.includes(attorneyId))
    .sort((a, b) => b.year - a.year);
