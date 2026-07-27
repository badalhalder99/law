/* ===========================================================================
   data/awards.js — rankings and recognitions. Publication names and the
   ranking wording live in i18n under `awards.<id>.*`.

   Directory names (Chambers, Legal 500, GAR) are proper nouns and are never
   translated or abbreviated.
   =========================================================================== */

export const awards = [
  { id: 'chambers',  icon: 'award', year: 2026, tier: 'band2', practice: 'arbitration' },
  { id: 'legal500',  icon: 'award', year: 2026, tier: 'tier1', practice: 'construction' },
  { id: 'gar100',    icon: 'scales', year: 2025, tier: 'listed', practice: 'arbitration' },
  { id: 'iflr1000',  icon: 'trend', year: 2026, tier: 'tier2', practice: 'finance' },
  { id: 'wwl',       icon: 'users', year: 2025, tier: 'listed', practice: 'litigation' },
];

/* The two the credibility strip names explicitly, kept as ids rather than
   strings so the strip and the wall cannot disagree. */
export const headlineAwards = ['chambers', 'legal500'];
