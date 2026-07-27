/* ===========================================================================
   data/consultation.js — the wizard's option sets and step order.

   Matter types deliberately do NOT mirror the sixteen practice areas: a person
   with a problem does not know which practice it belongs to, which is the whole
   reason the case-evaluation tool exists. These are situations, mapped to a
   practice so the enquiry reaches the right desk.
   =========================================================================== */

export const matterTypes = [
  { id: 'transaction',  practice: 'corporate' },
  { id: 'financing',    practice: 'finance' },
  { id: 'dispute',      practice: 'litigation' },
  { id: 'arbitration',  practice: 'arbitration' },
  { id: 'project',      practice: 'construction' },
  { id: 'employment',   practice: 'employment' },
  { id: 'regulator',    practice: 'competition' },
  { id: 'succession',   practice: 'private-client' },
  { id: 'unsure',       practice: null },
];

export const urgencies = [
  { id: 'immediate' },   // days
  { id: 'weeks' },
  { id: 'planning' },
];

/* Jurisdictions a visitor can tick. `other` opens a free-text field. */
export const jurisdictions = [
  { id: 'ae', office: 'dubai' },
  { id: 'fr', office: 'paris' },
  { id: 'ma', office: 'casablanca' },
  { id: 'gcc', office: 'dubai' },
  { id: 'other', office: null },
];

/* The order the wizard walks. `conflict` sits immediately before `confirm`,
   which the build brief requires: the acknowledgement has to be given before
   the request is reviewed and sent, not alongside it. */
export const STEPS = [
  { id: 'matter',       fields: ['matterType'] },
  { id: 'urgency',      fields: ['urgency'] },
  { id: 'jurisdiction', fields: ['jurisdiction'] },
  { id: 'details',      fields: ['name', 'email', 'phone', 'organisation', 'summary'] },
  { id: 'conflict',     fields: ['counterparty', 'conflict'] },
  { id: 'confirm',      fields: [] },
];

export const matterTypeById = (id) => matterTypes.find((m) => m.id === id);
