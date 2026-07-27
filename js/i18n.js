/* ===========================================================================
   i18n.js — string lookup and locale formatting for a single-language site.

   The site was trilingual (EN/FR/AR with RTL); French and Arabic were removed
   on request. What remains is deliberately still an indirection layer rather
   than inline strings:

     · every user-visible string stays in i18n/en.js, so copy can be reviewed
       and edited in one place without touching view code
     · t() keeps returning the key path for a missing key, so a gap is visible
       rather than silently blank
     · number, currency and date formatting still goes through Intl, so figures
       stay correct and consistent

   The language segment stays in the route (#/en/...) so existing links, the
   hreflang tag and any bookmarks keep working, and so a second language can be
   reinstated without rewriting every href.

   Contract:
     lang()                        always 'en'
     t('a.b.c', { vars })          dot-path lookup; returns the key if missing
     tList('a.b')                  array lookup; returns [] if missing
     n / cur / compact / year / date / relTime
     link('attorneys/a-haddad', { practice: 'ip' })
   =========================================================================== */

export const LANGS = ['en'];
export const DEFAULT_LANG = 'en';
const LOCALE = 'en-GB';

let dict = {};

export const lang = () => DEFAULT_LANG;
export const dir = () => 'ltr';
export const locale = () => LOCALE;
export const isLang = (code) => code === DEFAULT_LANG;
export const dictOf = () => dict;

/* --- Lookup ------------------------------------------------------------- */

function resolve(path, source = dict) {
  if (typeof path !== 'string' || !path) return undefined;
  let node = source;
  for (const key of path.split('.')) {
    if (node == null || typeof node !== 'object') return undefined;
    node = node[key];
  }
  return node;
}

const INTERP = /\{(\w+)\}/g;

/** A missing key renders the key path itself, never a blank. */
export function t(path, vars) {
  const value = resolve(path);
  if (typeof value !== 'string') {
    if (Array.isArray(value)) return value.join(' ');
    return path;
  }
  if (!vars) return value;
  return value.replace(INTERP, (m, k) =>
    Object.prototype.hasOwnProperty.call(vars, k) ? String(vars[k]) : m);
}

export function tList(path) {
  const value = resolve(path);
  return Array.isArray(value) ? value : [];
}

export function has(path) {
  return resolve(path) !== undefined;
}

/* --- Formatting --------------------------------------------------------- */

const memo = new Map();
function fmt(kind, opts) {
  const key = `${kind}:${JSON.stringify(opts)}`;
  let f = memo.get(key);
  if (!f) {
    f = kind === 'n' ? new Intl.NumberFormat(LOCALE, opts)
      : kind === 'd' ? new Intl.DateTimeFormat(LOCALE, opts)
      : new Intl.RelativeTimeFormat(LOCALE, opts);
    memo.set(key, f);
  }
  return f;
}

export const n = (value, opts) => fmt('n', opts).format(value);

/**
 * Currency always carries an explicit code. A bare "4.2M" means different
 * money in an AED matter and a EUR one, and the results pages mix both.
 */
export const cur = (value, currency, opts = {}) =>
  fmt('n', { style: 'currency', currency, currencyDisplay: 'code',
             maximumFractionDigits: 0, ...opts }).format(value);

export const compact = (value, opts = {}) =>
  fmt('n', { notation: 'compact', maximumFractionDigits: 1, ...opts }).format(value);

/** A year is a label, not a quantity: 2025 must never render as "2,025". */
export const year = (value) =>
  fmt('n', { useGrouping: false, maximumFractionDigits: 0 }).format(value);

export const date = (iso, opts = { day: 'numeric', month: 'long', year: 'numeric' }) =>
  fmt('d', opts).format(iso instanceof Date ? iso : new Date(iso));

export const relTime = (value, unit) =>
  fmt('r', { numeric: 'auto' }).format(value, unit);

/* --- Boot --------------------------------------------------------------- */

/** Loads the dictionary and sets the document's language attributes. */
export async function activate() {
  if (!Object.keys(dict).length) {
    const mod = await import('../i18n/en.js');
    dict = mod.default || mod;
  }
  const html = document.documentElement;
  html.lang = DEFAULT_LANG;
  html.dir = 'ltr';
  return DEFAULT_LANG;
}

export const preferredLang = () => DEFAULT_LANG;
export const storedLang = () => DEFAULT_LANG;

/* --- Route helpers ------------------------------------------------------ */

/**
 * Where the app is mounted. Read from <base href>, so the same build works at
 * the domain root or in a subdirectory without touching a single href.
 */
export const BASE = (() => {
  /* Guarded so the module can be imported outside a browser — the audit
     harness does exactly that, and a module that throws on import is a module
     that cannot be checked. */
  const href = (typeof document !== 'undefined'
    && document.querySelector('base')?.getAttribute('href')) || '/';
  return href.endsWith('/') ? href : `${href}/`;
})();

/**
 * Build an in-site href: link('attorneys/a-haddad', { practice: 'ip' })
 *   -> "/attorneys/a-haddad?practice=ip"
 *
 * Real paths, not hash fragments: the site is single-language, so the old
 * "#/en/" prefix carried no information and cost every URL five characters of
 * noise. This requires the server to serve index.html for unknown paths — see
 * serve.mjs and the note in README §4.
 */
export function link(path = '', params) {
  const clean = String(path).replace(/^\/+|\/+$/g, '');
  const qs = params ? new URLSearchParams(
    Object.entries(params).filter(([, v]) => v != null && v !== '')).toString() : '';
  return `${BASE}${clean}${qs ? `?${qs}` : ''}`;
}
