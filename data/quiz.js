/* ===========================================================================
   data/quiz.js — the case-evaluation questions.

   Each option carries weights toward practice areas. Weights, not a decision
   tree: a real enquiry rarely maps one-to-one, and the honest output is a most
   likely team plus two alternatives rather than a single confident answer.

   Question and option prose lives in i18n under `quiz.q.<id>.*`.
   =========================================================================== */

export const questions = [
  {
    id: 'situation',
    options: [
      { id: 'deal',      weights: { corporate: 3, finance: 1, 'real-estate': 1 } },
      { id: 'money',     weights: { finance: 3, 'capital-markets': 2 } },
      { id: 'claim',     weights: { litigation: 3, arbitration: 2, investigations: 1 } },
      { id: 'project',   weights: { construction: 3, arbitration: 2 } },
      { id: 'people',    weights: { employment: 3, immigration: 1 } },
      { id: 'authority', weights: { competition: 3, investigations: 2, tax: 1, data: 1 } },
      { id: 'family',    weights: { 'private-client': 3, family: 2 } },
      { id: 'brand',     weights: { ip: 3, data: 1 } },
    ],
  },
  {
    id: 'stage',
    options: [
      { id: 'idea',     weights: { corporate: 1, 'private-client': 1, tax: 1 } },
      { id: 'talking',  weights: { corporate: 2, finance: 1, employment: 1 } },
      { id: 'signed',   weights: { corporate: 1, construction: 1, 'real-estate': 1 } },
      { id: 'wrong',    weights: { litigation: 2, arbitration: 2, construction: 1 } },
      { id: 'formal',   weights: { litigation: 3, arbitration: 3, investigations: 1 } },
    ],
  },
  {
    id: 'clock',
    options: [
      { id: 'deadline', weights: { litigation: 2, arbitration: 2, employment: 1 } },
      { id: 'soon',     weights: { corporate: 1, competition: 1 } },
      { id: 'none',     weights: { 'private-client': 1, tax: 1, ip: 1 } },
    ],
  },
  {
    id: 'where',
    options: [
      { id: 'gulf',   weights: { arbitration: 1, litigation: 1, 'real-estate': 1 } },
      { id: 'france', weights: { tax: 1, competition: 1, employment: 1 } },
      { id: 'nafrica', weights: { construction: 2, 'private-client': 1 } },
      { id: 'several', weights: { arbitration: 2, corporate: 2, tax: 1, data: 1 } },
    ],
  },
];

/**
 * Sum the weights of the chosen options and return the ranked practices.
 * `answers` is { questionId: optionId }.
 */
export function scoreQuiz(answers) {
  const totals = new Map();
  for (const question of questions) {
    const chosen = question.options.find((o) => o.id === answers[question.id]);
    if (!chosen) continue;
    for (const [practice, weight] of Object.entries(chosen.weights)) {
      totals.set(practice, (totals.get(practice) || 0) + weight);
    }
  }
  return [...totals.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([practice, score]) => ({ practice, score }));
}

export const answeredAll = (answers) =>
  questions.every((q) => Boolean(answers[q.id]));
