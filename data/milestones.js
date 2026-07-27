/* ===========================================================================
   data/milestones.js — the firm's timeline. Years and relationships only;
   the title and the sentence live in i18n under `about.milestones.<id>.*`.

   Rendered through render.js ruleTimeline() — the second and last legitimate
   use of the margin rule, because a firm history genuinely is a sequence. The
   year replaces the 01/02 numbering, which is why ruleTimeline() takes a
   `numbers` function.

   Years must agree with data/firm.js (founded 2004) and data/offices.js
   (Dubai 2009, Casablanca 2016).
   =========================================================================== */

export const milestones = [
  { id: 'founded',    year: 2004, office: 'paris' },
  { id: 'first-icc',  year: 2007 },
  { id: 'dubai',      year: 2009, office: 'dubai' },
  { id: 'difc',       year: 2011 },
  { id: 'ew',         year: 2013 },
  { id: 'casablanca', year: 2016, office: 'casablanca' },
  { id: 'ranked',     year: 2019 },
  { id: 'probono',    year: 2022 },
  { id: 'today',      year: 2026 },
];

export const milestonesByYear = () => [...milestones].sort((a, b) => a.year - b.year);
