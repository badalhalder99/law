/* ===========================================================================
   router.js — history-API router with a lazy view registry.

   Routes are real paths: /practices/arbitration?sector=disputes#anchor. There
   is no hash prefix and no language segment — the site is single-language, so
   "#/en/" carried no information.

   This means the SERVER must return index.html for any unknown path, or a
   refresh on /offices is a 404. serve.mjs does that for local work; see
   README §4 for the one-line equivalent on common hosts. Old `#/en/…`,
   `#/fr/…` and `#/ar/…` URLs are redirected on arrival.

   A view module exports:
     default(ctx) -> html string (may be async)
     init?(ctx)      run after mount: listeners, observers, components
     destroy?()      run before the next view mounts: undo everything init did
     meta?(ctx)      { title, description } — both i18n-resolved strings
   =========================================================================== */

import { activate, link, BASE, t } from './i18n.js';

/* --- Registry ----------------------------------------------------------- */

const ROUTES = [
  ['',                   () => import('../views/home.js')],
  ['practices',          () => import('../views/practices.js')],
  ['practices/:id',      () => import('../views/practice-detail.js')],
  ['attorneys',          () => import('../views/attorneys.js')],
  ['attorneys/:id',      () => import('../views/attorney-detail.js')],
  ['results',            () => import('../views/results.js')],
  ['results/:id',        () => import('../views/result-detail.js')],
  ['insights',           () => import('../views/insights.js')],
  ['insights/:slug',     () => import('../views/insight-detail.js')],
  ['about',              () => import('../views/about.js')],
  ['careers',            () => import('../views/careers.js')],
  ['careers/:id',        () => import('../views/career-detail.js')],
  ['offices',            () => import('../views/offices.js')],
  ['contact',            () => import('../views/contact.js')],
  ['consultation',       () => import('../views/consultation.js')],
  ['tools/case-check',   () => import('../views/tool-case-check.js')],
  ['tools/fees',         () => import('../views/tool-fees.js')],
  ['tools/limitation',   () => import('../views/tool-limitation.js')],
  /* Not in the route table in CLAUDE.md, but README §1 lists the document
     checklist generator as a must-have tool. Added rather than dropped. */
  ['tools/checklist',    () => import('../views/tool-checklist.js')],
].map(([pattern, load]) => ({ pattern, load, segs: pattern.split('/').filter(Boolean) }));

const NOT_FOUND = () => import('../views/not-found.js');

/* Languages the site used to serve, plus the retired hash-routing prefix.
   Old links of the form #/en/offices are rewritten to /offices. */
const RETIRED_LANGS = new Set(['en', 'fr', 'ar']);

/* --- Matching ----------------------------------------------------------- */

function match(segments) {
  for (const route of ROUTES) {
    if (route.segs.length !== segments.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < route.segs.length; i++) {
      const pat = route.segs[i];
      if (pat.startsWith(':')) params[pat.slice(1)] = decodeURIComponent(segments[i]);
      else if (pat !== segments[i]) { ok = false; break; }
    }
    if (ok) return { route, params };
  }
  return null;
}

/** Parse the current location into { segments, query, hash } relative to BASE. */
export function parse() {
  let path = decodeURI(location.pathname);
  if (path.startsWith(BASE)) path = path.slice(BASE.length);
  return {
    segments: path.split('/').filter(Boolean),
    query: new URLSearchParams(location.search),
    queryString: location.search.replace(/^\?/, ''),
    hash: location.hash.replace(/^#/, ''),
  };
}

/**
 * A same-document link the router should handle. Anything else — a new tab, a
 * download, an external host, a modified click — belongs to the browser.
 */
function routable(e) {
  if (e.defaultPrevented || e.button !== 0) return null;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;

  const a = e.target.closest('a[href]');
  if (!a || a.target || a.hasAttribute('download')) return null;
  if (a.getAttribute('rel') === 'external') return null;

  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  if (!url.pathname.startsWith(BASE)) return null;

  /* A bare "#anchor" on the current page is the browser's job, not ours. */
  if (url.pathname === location.pathname && url.search === location.search && url.hash) return null;

  return url;
}

/* --- State -------------------------------------------------------------- */

const app = () => document.getElementById('app');
let currentView = null;
let renderToken = 0;
const routeListeners = new Set();

export const onRoute = (fn) => { routeListeners.add(fn); return () => routeListeners.delete(fn); };

export function navigate(href, { replace = false } = {}) {
  const url = new URL(href, location.href);
  const target = url.pathname + url.search + url.hash;
  if (target === location.pathname + location.search + location.hash) return;
  if (replace) history.replaceState(null, '', target);
  else history.pushState(null, '', target);
  return render();
}

/**
 * Rewrite the query of the current route WITHOUT re-rendering. The filter has
 * already updated the list; a re-render would throw away focus and scroll.
 * Because navigation is now explicit rather than event-driven, this
 * simply does not call render() — no suppression flag needed.
 */
export function setQuery(params, { replace = true } = {}) {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v != null && v !== '')).toString();
  const next = `${location.pathname}${qs ? `?${qs}` : ''}${location.hash}`;
  if (next === location.pathname + location.search + location.hash) return;
  if (replace) history.replaceState(null, '', next);
  else history.pushState(null, '', next);
}

/* --- Head updates ------------------------------------------------------- */

function setMeta({ title, description }) {
  if (title) document.title = title;
  if (description) {
    const el = document.querySelector('meta[name="description"]');
    if (el) el.setAttribute('content', description);
  }
}

function setAlternates() {
  /* Canonical excludes the query: a filtered list is the same document as the
     unfiltered one, and indexing every facet combination would be noise. */
  const href = `${location.origin}${location.pathname}`;

  for (const code of ['en', 'x-default']) {
    const el = document.querySelector(`link[data-hreflang="${code}"]`);
    if (el) el.href = href;
  }
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.href = href;
}

function announce(text) {
  const live = document.getElementById('live-route');
  if (!live) return;
  live.textContent = '';                       // force a re-announcement
  requestAnimationFrame(() => { live.textContent = text; });
}

/* --- Render ------------------------------------------------------------- */

/**
 * The site used hash routing with a language prefix. Rewrite any such URL to
 * its clean path so old bookmarks, shared links and search results still land
 * on the right page. `#/en/offices?x=1` -> `/offices?x=1`.
 */
function redirectLegacyHash() {
  const raw = location.hash.replace(/^#\/?/, '');
  if (!raw) return false;

  const [path, query] = raw.split('?');
  const segs = path.split('/').filter(Boolean);
  if (!RETIRED_LANGS.has(segs[0])) return false;

  history.replaceState(null, '', link(segs.slice(1).join('/')) + (query ? `?${query}` : ''));
  return true;
}

async function render() {
  if (redirectLegacyHash()) return render();

  const parsed = parse();
  const token = ++renderToken;
  await activate();
  if (token !== renderToken) return;           // a newer navigation won

  const hit = match(parsed.segments);
  const load = hit ? hit.route.load : NOT_FOUND;
  const ctx = {
    params: hit ? hit.params : {},
    query: parsed.query,
    segments: parsed.segments,
    pattern: hit ? hit.route.pattern : '404',
  };

  let mod;
  try {
    mod = await load();
  } catch (err) {
    console.error('[router] view failed to load', ctx.pattern, err);
    mod = await NOT_FOUND();
  }
  if (token !== renderToken) return;

  /* Tear down the outgoing view before the incoming one touches the DOM. */
  try { currentView?.destroy?.(); } catch (err) { console.error('[router] destroy', err); }
  currentView = null;

  const root = app();
  let html;
  try {
    html = await mod.default(ctx);
  } catch (err) {
    console.error('[router] view failed to render', ctx.pattern, err);
    try {
      mod = await NOT_FOUND();
      html = await mod.default(ctx);
    } catch (fatal) {
      /* The 404 view is itself the fallback, so if it throws there is nothing
         left to fall back to. Render a minimal band inline rather than letting
         the rejection escape and leave #app empty under a working shell. */
      console.error('[router] 404 view also failed', fatal);
      mod = null;
      html = `
        <div class="view">
          <section class="band band--basalt band--tight">
            <div class="container">
              <h1>${t('notFound.title')}</h1>
              <p class="u-lead">${t('notFound.lead')}</p>
              <p style="margin-block-start:var(--s-5)">
                <a class="btn btn--primary" href="${link('')}">${t('notFound.cta')}</a></p>
            </div>
          </section>
        </div>`;
    }
  }
  if (token !== renderToken) return;

  root.innerHTML = html;
  currentView = mod;

  const meta = mod.meta?.(ctx) || {};
  setMeta(meta);
  setAlternates();

  /* Scroll to top unless the URL carries a real fragment. The hash is free
     for its actual purpose now that routing no longer occupies it. */
  const target = parsed.hash && document.getElementById(parsed.hash);
  if (target) target.scrollIntoView({ block: 'start' });
  else window.scrollTo({ top: 0, behavior: 'auto' });

  /* Focus the heading so keyboard and screen-reader users land in the view,
     not back at the top of the header. */
  const h1 = root.querySelector('h1');
  if (h1) {
    h1.setAttribute('tabindex', '-1');
    h1.focus({ preventScroll: true });
  } else {
    root.focus({ preventScroll: true });
  }

  announce(meta.title || document.title);

  try { mod.init?.(ctx); } catch (err) { console.error('[router] init', err); }

  routeListeners.forEach((fn) => { try { fn(ctx); } catch (err) { console.error(err); } });
}

/* --- Boot -------------------------------------------------------------- */

export function start() {
  window.addEventListener('popstate', render);

  /* One delegated listener for the whole document: every internal <a> becomes
     a client-side navigation without any view having to opt in. */
  document.addEventListener('click', (e) => {
    const url = routable(e);
    if (!url) return;
    e.preventDefault();
    navigate(url.pathname + url.search + url.hash);
  });

  return render();
}

/** Re-render the current route in place. */
export const refresh = () => render();
