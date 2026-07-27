/* ===========================================================================
   components/share.js — share controls for an article.

   No third-party widgets: a share button from a social network is a script
   from a social network, and the CSP for this site allows none. These are a
   copy-to-clipboard button, a mailto link and a plain outbound link — the last
   two are ordinary links the visitor chooses to follow, so nothing is ever
   posted on their behalf.
   =========================================================================== */

import { t } from '../i18n.js';
import { icon, esc } from '../render.js';

export const shareBar = ({ title, url }) => {
  const subject = encodeURIComponent(title);
  const body = encodeURIComponent(`${title}\n${url}`);
  return `
  <div class="share" data-share data-share-url="${esc(url)}" data-share-title="${esc(title)}">
    <span class="share__label">${t('share.label')}</span>
    <button class="btn btn--ghost" type="button" data-share-copy>
      ${icon('document', { size: 'sm' })}<span data-share-copy-label>${t('share.copy')}</span>
    </button>
    <a class="btn btn--ghost" href="mailto:?subject=${subject}&body=${body}">
      ${icon('mail', { size: 'sm' })}<span>${t('share.email')}</span>
    </a>
    <a class="btn btn--ghost" href="https://www.linkedin.com/feed/" target="_blank" rel="noopener noreferrer">
      ${icon('linkedin', { size: 'sm' })}<span>${t('share.linkedin')}</span>
      <span class="u-vh">${t('a11y.externalLink')}</span>
    </a>
  </div>`;
};

export function initShare(root) {
  const onClick = async (e) => {
    const btn = e.target.closest('[data-share-copy]');
    if (!btn || !root.contains(btn)) return;

    const wrap = btn.closest('[data-share]');
    const url = wrap?.dataset.shareUrl || location.href;
    const label = btn.querySelector('[data-share-copy-label]');

    let copied = false;
    try {
      /* Only available in a secure context; localhost counts, a plain-http host
         on a LAN does not — hence the fallback rather than a bare await.
         The race matters as much as the catch: the clipboard promise can sit
         unsettled (a pending permission decision, a headless context), and a
         button that gives no feedback at all reads as broken. */
      await Promise.race([
        navigator.clipboard.writeText(url),
        new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 800)),
      ]);
      copied = true;
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      ta.remove();
    }

    if (label) {
      label.textContent = t(copied ? 'share.copied' : 'share.copyFailed');
      setTimeout(() => { label.textContent = t('share.copy'); }, 2400);
    }
  };

  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
