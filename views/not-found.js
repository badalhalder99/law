/* ===========================================================================
   views/not-found.js — 404. Also the fallback when a view module fails to load
   or throws while rendering, so it must not depend on any data file.
   =========================================================================== */

import { t, link } from '../js/i18n.js';
import { pageHeader, band, cta } from '../js/render.js';
import { observe, reset } from '../js/animate.js';

export default () => `
  <div class="view">
    ${pageHeader({
      eyebrow: 'notFound.eyebrow',
      title: 'notFound.title',
      lead: 'notFound.lead',
    })}
    ${band({
      tone: 'foolscap',
      body: `
        <div class="cluster">
          ${cta({ label: 'notFound.cta', href: link(''), variant: 'primary' })}
          ${cta({ label: 'notFound.ctaAlt', href: link('practices'), variant: 'secondary',
                  ico: 'arrow-right' })}
        </div>`,
    })}
  </div>`;

export const meta = () => ({
  title: t('meta.notFound.title'),
  description: t('meta.notFound.description'),
});

export const init = () => observe(document.getElementById('app'));
export const destroy = () => reset();
