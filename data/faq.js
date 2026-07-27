/* ===========================================================================
   data/faq.js — question ids only. The question and answer prose lives in i18n
   under `faq.<sector>.<id>.{q,a}`.

   FAQs are held per sector rather than per practice: the questions a client
   actually asks about a dispute are the same whether it is a construction
   claim or a shareholder claim, and sixteen near-identical copies would drift
   apart the first time one was edited.
   =========================================================================== */

export const FAQ_BY_SECTOR = {
  corporate:  ['howLong', 'whoLeads', 'cost', 'crossBorder'],
  disputes:   ['chances', 'cost', 'howLong', 'settle'],
  regulatory: ['exposure', 'howLong', 'cost', 'regulator'],
  private:    ['confidential', 'sharia', 'cost', 'update'],
};

/** Every distinct question id, for the i18n parity check. */
export const FAQ_IDS = [...new Set(Object.values(FAQ_BY_SECTOR).flat())];
