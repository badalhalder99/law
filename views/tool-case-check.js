/* ===========================================================================
   views/tool-case-check.js — case evaluation. Four questions, then the team
   most likely to handle it, with two alternatives.

   The output is deliberately hedged: it names a likely team and says plainly
   that it is a routing suggestion, not an assessment of the matter. A tool on a
   law firm site that appears to evaluate a case would be making a statement the
   firm cannot stand behind.
   =========================================================================== */

import { t, link } from '../js/i18n.js';
import {
  band, pageHeader, cta, disclaimer, icon, esc, when, linkArrow, practiceCard, grid,
} from '../js/render.js';
import { observe, reset } from '../js/animate.js';
import { questions, scoreQuiz, answeredAll } from '../data/quiz.js';
import { practiceById } from '../data/practices.js';

const questionBlock = (q, i) => `
  <fieldset class="choice-set quiz__q" data-question="${esc(q.id)}">
    <legend class="quiz__legend">
      <span class="quiz__num mono" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      ${t(`quiz.q.${q.id}.title`)}
    </legend>
    <div class="choice-grid choice-grid--tight">
      ${q.options.map((o) => `
        <label class="choice">
          <input type="radio" name="${esc(q.id)}" value="${esc(o.id)}">
          <span class="choice__body">
            <span class="choice__title">${t(`quiz.q.${q.id}.options.${o.id}`)}</span>
          </span>
        </label>`).join('')}
    </div>
  </fieldset>`;

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'quiz.eyebrow',
      title: 'quiz.title',
      lead: 'quiz.lead',
      trail: [
        { label: t('nav.practices'), href: link('practices') },
        { label: t('nav.caseCheck') },
      ],
    })}

    ${band({
      tone: 'foolscap',
      body: `
        <div class="split">
          <form class="quiz" data-quiz novalidate>
            ${questions.map(questionBlock).join('')}
            <p class="quiz__progress u-meta" data-quiz-progress aria-live="polite"></p>
            <div class="cluster">
              ${cta({ label: 'quiz.reset', variant: 'ghost', data: { 'quiz-reset': 'true' } })}
            </div>
          </form>

          <aside class="split__aside">
            <div class="panel" data-quiz-result aria-live="polite">
              <h2 class="panel__title">${t('quiz.resultTitle')}</h2>
              <p class="panel__note" style="margin-block-start:0">${t('quiz.resultEmpty')}</p>
            </div>
          </aside>
        </div>`,
      foot: disclaimer('noRelationship'),
    })}

    ${band({
      tone: 'basalt', tight: true, split: true,
      eyebrow: 'quiz.altEyebrow',
      title: 'quiz.altTitle',
      lead: 'quiz.altLead',
      foot: `<div class="cluster">
        ${cta({ label: 'nav.consultation', href: link('consultation'), variant: 'primary' })}
        ${cta({ label: 'quiz.limitationCta', href: link('tools/limitation'),
                variant: 'secondary', ico: 'arrow-right' })}
      </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.caseCheck.title'),
  description: t('meta.caseCheck.description'),
});

/* --- Behaviour ---------------------------------------------------------- */

let onChange = null;

const answersFrom = (form) => {
  const answers = {};
  for (const q of questions) {
    const chosen = form.querySelector(`input[name="${q.id}"]:checked`);
    if (chosen) answers[q.id] = chosen.value;
  }
  return answers;
};

const resultHtml = (ranked) => {
  const [top, ...rest] = ranked;
  const practice = practiceById(top.practice);
  const alts = rest.slice(0, 2).map((r) => practiceById(r.practice)).filter(Boolean);

  return `
    <h2 class="panel__title">${t('quiz.resultTitle')}</h2>
    <p class="quiz__lead">${t('quiz.resultLead')}</p>

    <a class="quiz__answer" href="${link(`practices/${practice.id}`)}">
      ${icon(practice.icon, { size: 'lg' })}
      <span>
        <span class="quiz__answer-name">${t(`practices.${practice.id}.name`)}</span>
        <span class="quiz__answer-line">${t(`practices.${practice.id}.line`)}</span>
      </span>
    </a>

    ${when(alts.length, () => `
      <h3 class="panel__title" style="margin-block-start:var(--s-5)">${t('quiz.alsoTitle')}</h3>
      <ul class="pill-list">
        ${alts.map((p) => `
          <li><a class="pill pill--link" href="${link(`practices/${p.id}`)}">
            ${icon(p.icon, { size: 'sm' })}<span>${t(`practices.${p.id}.name`)}</span>
          </a></li>`).join('')}
      </ul>`)}

    <p class="panel__note">${t('quiz.resultCaveat')}</p>

    <div class="stack" style="margin-block-start:var(--s-5)">
      ${cta({ label: 'quiz.consultCta', href: link('consultation'),
              variant: 'primary', block: true })}
      ${cta({ label: 'quiz.checklistCta', href: link('tools/checklist'),
              variant: 'secondary', block: true })}
    </div>`;
};

export function init() {
  const app = document.getElementById('app');
  const form = app.querySelector('[data-quiz]');
  const result = app.querySelector('[data-quiz-result]');
  const progress = app.querySelector('[data-quiz-progress]');
  if (!form) return;

  const paint = () => {
    const answers = answersFrom(form);
    const done = Object.keys(answers).length;

    progress.textContent = t('quiz.progress', { n: done, total: questions.length });

    if (!answeredAll(answers)) {
      result.innerHTML = `
        <h2 class="panel__title">${t('quiz.resultTitle')}</h2>
        <p class="panel__note" style="margin-block-start:0">${t('quiz.resultEmpty')}</p>`;
      return;
    }
    result.innerHTML = resultHtml(scoreQuiz(answers));
  };

  onChange = (e) => {
    if (e.target.closest('[data-quiz-reset]')) {
      e.preventDefault();
      form.reset();
      paint();
      form.querySelector('input')?.focus();
      return;
    }
    if (form.contains(e.target)) paint();
  };

  form.addEventListener('change', onChange);
  form.addEventListener('click', onChange);
  paint();
  observe(app);
}

export function destroy() {
  const form = document.querySelector('[data-quiz]');
  if (form && onChange) {
    form.removeEventListener('change', onChange);
    form.removeEventListener('click', onChange);
  }
  onChange = null;
  reset();
}
