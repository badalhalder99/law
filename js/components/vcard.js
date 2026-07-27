/* ===========================================================================
   components/vcard.js — builds a vCard 3.0 in the browser and hands it to the
   download attribute. No backend, no dependency.

   Names, organisation and role come straight from the dictionary. If a
   second language is ever reinstated, revisit this: a .vcf goes into the
   visitor address book, so the name should stay in a script their phone can
   sort and dial.
   =========================================================================== */

import { t, link } from '../i18n.js';
import { officeById } from '../../data/offices.js';

/** vCard escaping: comma, semicolon, backslash and newline are structural. */
const esc = (value) => String(value ?? '')
  .replace(/\\/g, '\\\\')
  .replace(/;/g, '\\;')
  .replace(/,/g, '\\,')
  .replace(/\r?\n/g, '\\n');

/** The display name, from the single dictionary. */
function latinName(attorney) {
  return t(`attorneys.${attorney.id}.name`);
}

export function buildVCard(attorney) {
  const office = officeById(attorney.office);
  const full = latinName(attorney);
  const parts = full.trim().split(/\s+/);
  const given = parts[0] || '';
  const family = parts.slice(1).join(' ');
  const phone = `${office.phone} x${attorney.ext}`;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${esc(family)};${esc(given)};;;`,
    `FN:${esc(full)}`,
    `ORG:${esc(t('firm.name'))}`,
    `TITLE:${esc(t(`attorneys.${attorney.id}.role`))}`,
    `EMAIL;type=INTERNET;type=WORK:${esc(attorney.email)}`,
    `TEL;type=WORK;type=VOICE:${esc(phone)}`,
    `ADR;type=WORK:;;${esc(t(`offices.${attorney.office}.address`))};;;;`,
    `URL:${esc(`${location.origin}${link(`attorneys/${attorney.id}`)}`)}`,
    `NOTE:${esc(t(`attorneys.${attorney.id}.line`))}`,
    'END:VCARD',
  ];

  /* vCard requires CRLF line endings; some address books reject LF-only. */
  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Wire up every [data-vcard] trigger inside `root`. Object URLs are revoked
 * after the click so a long session does not leak blobs.
 */
export function initVCard(root = document, resolve) {
  const onClick = (e) => {
    const btn = e.target.closest('[data-vcard]');
    if (!btn || !root.contains(btn)) return;
    e.preventDefault();

    const attorney = resolve(btn.dataset.vcard);
    if (!attorney) return;

    const blob = new Blob([buildVCard(attorney)], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${attorney.id}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  document.addEventListener('click', onClick);
  return () => document.removeEventListener('click', onClick);
}
