/* ===========================================================================
   data/testimonials.js — structure only. The quote and the attribution live in
   i18n under `testimonials.<id>.*`.

   Clients are attributed by role and sector, never by name: on a law firm site
   naming a client without written consent is a privilege and confidentiality
   problem, not a marketing decision.
   =========================================================================== */

export const testimonials = [
  { id: 't-utility',  practice: 'arbitration', office: 'dubai',      year: 2025 },
  { id: 't-fund',     practice: 'corporate',   office: 'paris',      year: 2025 },
  { id: 't-operator', practice: 'construction', office: 'casablanca', year: 2024 },
];
