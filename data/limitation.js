/* ===========================================================================
   data/limitation.js — indicative limitation periods, in years.

   THESE ARE DEMONSTRATION FIGURES. Real limitation periods turn on facts this
   tool never asks about: when the cause of action accrued as opposed to when
   the event happened, acknowledgement, disability, fraud, contractual notice
   provisions, and the forum. The tool gates its result behind an explicit
   not-legal-advice acknowledgement for exactly that reason.

   // TODO: legal review — every figure below needs checking against the
   // current code in each jurisdiction before this goes anywhere near a client.
   =========================================================================== */

export const JURISDICTIONS = ['ae', 'fr', 'ma'];

export const LIMITS = {
  contract:     { ae: 10, fr: 5,  ma: 15 },
  tort:         { ae: 3,  fr: 5,  ma: 5 },
  employment:   { ae: 1,  fr: 2,  ma: 2 },
  construction: { ae: 10, fr: 10, ma: 10 },
  company:      { ae: 5,  fr: 3,  ma: 5 },
  tax:          { ae: 5,  fr: 3,  ma: 4 },
  award:        { ae: 15, fr: 10, ma: 15 },
};

export const MATTERS = Object.keys(LIMITS);

/** Days remaining, the deadline, and how alarmed to be about it. */
export function assess({ matter, jurisdiction, from, now = new Date() }) {
  const years = LIMITS[matter]?.[jurisdiction];
  if (!years || !from) return null;

  const start = new Date(from);
  if (Number.isNaN(start.getTime())) return null;

  const deadline = new Date(start);
  deadline.setFullYear(deadline.getFullYear() + years);

  /* Compare whole days in UTC so a timezone offset cannot shift the answer by
     one day either side of a deadline. */
  const dayOf = (d) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const days = Math.round((dayOf(deadline) - dayOf(now)) / 86_400_000);

  const status = days < 0 ? 'expired'
    : days <= 90 ? 'urgent'
    : days <= 365 ? 'soon'
    : 'ok';

  return { years, deadline, days, status, future: dayOf(start) > dayOf(now) };
}
