/* ===========================================================================
   render.js — the DRY core. Every repeated markup shape in the site is a
   function here. Views compose these; they never write raw repeated markup.

   All functions are pure string builders. Behaviour (listeners, observers)
   lives in js/components/* and is attached after the view mounts.
   =========================================================================== */

import { t, tList, link, n, cur, year, locale } from './i18n.js';

/* --- Escaping ------------------------------------------------------------
   Prose from i18n/ may legitimately contain <em>, <bdi> or &nbsp;, so it is
   interpolated raw. Anything that lands in an attribute goes through esc().  */

export function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Conditional attribute: attr('aria-current', isActive && 'page'). */
export const attr = (name, value) =>
  value === false || value == null || value === '' ? '' : ` ${name}="${esc(value)}"`;

/**
 * Drops falsy branches so templates stay free of `? :` noise.
 *
 * `html` may be a THUNK. Pass one whenever building the branch would throw on
 * the data that `cond` is guarding — arguments are evaluated before the call,
 * so `when(trail, crumbs(trail))` runs crumbs() even when trail is undefined.
 */
export const when = (cond, html) =>
  (cond ? (typeof html === 'function' ? html() : html) : '');

export const join = (parts, sep = '') => parts.filter(Boolean).join(sep);

let seq = 0;
export const uid = (prefix = 'u') => `${prefix}-${++seq}`;

/* --- Icon --------------------------------------------------------------- */

/**
 * Pulls from the sprite inlined in index.html.
 * `dirty: true` marks a glyph that must mirror in RTL (arrows, chevrons).
 */
export const icon = (name, { size = '', cls = '', dirty = false } = {}) => `
  <svg class="${join(['icon', size && `icon--${size}`, dirty && 'icon--arrow', cls], ' ')}"
       aria-hidden="true" focusable="false"><use href="#i-${esc(name)}"/></svg>`;

/* --- Band: the only owner of vertical rhythm ---------------------------- */

/**
 * band({ id, tone, eyebrow, title, lead, body, foot, head, container, tight })
 * `eyebrow` / `title` / `lead` are i18n KEYS, not strings. `body` is HTML.
 */
export const band = ({
  id, tone = 'foolscap', eyebrow, title, lead, body = '', foot = '',
  titleAs = 'h2', container = 'container', tight = false, ruled = false,
  split = false, wide = false, cls = '', label,
} = {}) => {
  const heading = title
    ? `<${titleAs} class="band__title reveal">${t(title)}</${titleAs}>` : '';
  const head = join([
    eyebrow && `<p class="u-eyebrow reveal">${t(eyebrow)}</p>`,
    heading,
    lead && `<p class="band__lead reveal" style="--i:1">${t(lead)}</p>`,
  ], '\n');

  return `
  <section class="${join(['band', `band--${tone}`, tight && 'band--tight',
                          ruled && 'band--ruled', cls], ' ')}"
           ${attr('id', id)}${attr('aria-labelledby', label)}>
    <div class="${container}">
      ${when(head, `<div class="${join(['band__head', split && 'band__head--split',
                                        wide && 'band__head--wide'], ' ')}">${head}</div>`)}
      ${when(body, `<div class="band__body">${body}</div>`)}
      ${when(foot, `<div class="band__foot">${foot}</div>`)}
    </div>
  </section>`;
};

/* --- Grid: owns the stagger index -------------------------------------- */

/**
 * grid(items, renderer, cols) — passes each item plus its index so renderers
 * can set `--i` for the stagger. No per-element JS delays anywhere.
 */
export const grid = (items, renderer, cols = 3, { md, sm, cls = '' } = {}) => `
  <div class="${join(['grid', cls], ' ')}"
       style="--cols:${cols}${md ? `;--cols-md:${md}` : ''}${sm ? `;--cols-sm:${sm}` : ''}">
    ${items.map((item, i) => renderer({ ...item, i })).join('\n')}
  </div>`;

/** Stagger custom property, so no renderer hand-writes the style attribute. */
export const stagger = (i = 0) => ` style="--i:${Number(i) || 0}"`;

/* --- CTA --------------------------------------------------------------- */

/**
 * cta({ label, href, variant, icon, size, onclick-free })
 * `label` is an i18n key. Renders <a> when href is given, else <button>.
 */
export const cta = ({
  label, href, variant = 'primary', ico, size, block = false,
  type = 'button', id, data = {}, aria = {}, tel = false, download,
} = {}) => {
  const cls = join(['btn', `btn--${variant}`, size && `btn--${size}`,
                    block && 'btn--block'], ' ');
  const text = label ? t(label) : '';
  const inner = join([text && `<span>${text}</span>`,
                      ico && icon(ico, { size: 'sm', dirty: /arrow|chevron/.test(ico) })], '\n');
  /* Keys are emitted verbatim as data-<key>, so callers must pass kebab-case.
     A camelCase key silently lowercases in the DOM and stops matching. */
  const extras = join([
    ...Object.entries(data).map(([k, v]) => attr(`data-${k}`, v)),
    ...Object.entries(aria).map(([k, v]) => attr(`aria-${k}`, v)),
    attr('id', id),
  ]);

  return href
    ? `<a class="${cls}" href="${esc(href)}"${attr('download', download)}${
        tel ? ' rel="nofollow"' : ''}${extras}>${inner}</a>`
    : `<button class="${cls}" type="${esc(type)}"${extras}>${inner}</button>`;
};

/** The recurring "read more" affordance. */
export const linkArrow = (labelKey, href, { cover = false } = {}) => `
  <a class="link-arrow${cover ? ' link-arrow--cover' : ''}" href="${esc(href)}">
    <span>${t(labelKey)}</span>${icon('arrow-right', { size: 'sm', dirty: true })}
  </a>`;

/* --- Card and its compositions ----------------------------------------- */

/**
 * Base card. Every content card on the site routes through this so padding,
 * border, hover lift and stagger exist in exactly one place.
 */
export const card = ({
  href, media, eyebrow, title, meta, body, foot, tags, ico,
  i = 0, as = 'article', variant = '', cls = '', titleAs = 'h3', flush = false,
} = {}) => {
  const inner = join([
    media,
    ico && `<span class="card__icon">${icon(ico, { size: 'lg' })}</span>`,
    eyebrow && `<p class="card__eyebrow">${eyebrow}</p>`,
    title && (href
      ? `<${titleAs} class="card__title"><a href="${esc(href)}" class="u-underline">${title}</a></${titleAs}>`
      : `<${titleAs} class="card__title">${title}</${titleAs}>`),
    meta && `<p class="card__meta">${meta}</p>`,
    body && `<p class="card__body">${body}</p>`,
    tags?.length && `<div class="cluster">${tags.join('')}</div>`,
    foot && `<div class="card__foot">${foot}</div>`,
  ], '\n');

  const pad = flush ? `<div class="card__body-pad">${inner}</div>` : inner;

  return `
  <${as} class="${join(['card', href && 'card--link', variant && `card--${variant}`,
                        flush && 'card--flush', 'reveal', cls], ' ')}"${stagger(i)}>
    ${pad}
  </${as}>`;
};

export const media = (src, altKey, { ratio = 'portrait', lazy = true, w = 480, h = 600 } = {}) => `
  <div class="card__media${ratio === 'wide' ? ' card__media--wide' : ''}">
    <img src="assets/img/${esc(src)}" alt="${esc(t(altKey))}"
         width="${w}" height="${h}"${lazy ? ' loading="lazy" decoding="async"' : ''}>
  </div>`;

export const pill = (text, variant = '') =>
  `<span class="${join(['pill', variant && `pill--${variant}`], ' ')}">${text}</span>`;

/**
 * Portrait. No headshots are licensed for this demo, so an attorney with
 * `img: null` gets a monogram tile at the same aspect ratio — same box, no
 * layout shift, nothing to 404. The tile is decorative: the name sits next to
 * it in every card, and labelling a monogram with a person's name would tell a
 * screen-reader user there is a photograph when there is not.
 */
export const portrait = (a, { lazy = true, w = 480, h = 600 } = {}) => {
  const name = t(`attorneys.${a.id}.name`);
  if (a.img) {
    return `
      <div class="portrait">
        <img src="assets/img/${esc(a.img)}" alt="${esc(name)}" width="${w}" height="${h}"
             ${lazy ? 'loading="lazy" decoding="async"' : ''}>
      </div>`;
  }
  /* Initials come from the id, not the translated name: Arabic does not use
     initials, so deriving them from أميرة حدّاد produces a monogram that reads
     as nonsense to an Arabic speaker. The id is language-independent. */
  const initials = a.id.split('-')
    .map((part) => part[0]).join('').toUpperCase().slice(0, 2);
  return `
    <div class="portrait portrait--monogram" aria-hidden="true">
      <span class="portrait__initials">${esc(initials)}</span>
    </div>`;
};

/* Content-type cards. Each is a thin projection of a data record onto card().
   Prose always comes from i18n keyed by the same id as the data record. */

export const practiceCard = (p) => card({
  i: p.i,
  ico: p.icon,
  href: link(`practices/${p.id}`),
  eyebrow: t(`sectors.${p.sector}`),
  title: t(`practices.${p.id}.name`),
  body: t(`practices.${p.id}.line`),
  foot: linkArrow('common.explore', link(`practices/${p.id}`)),
});

export const attorneyCard = (a) => card({
  i: a.i,
  flush: true,
  href: link(`attorneys/${a.id}`),
  media: `<div class="card__media">${portrait(a)}</div>`,
  title: t(`attorneys.${a.id}.name`),
  meta: t(`attorneys.${a.id}.role`),
  body: t(`attorneys.${a.id}.line`),
  tags: (a.langs || []).map((l) => pill(t(`langNames.${l}`))),
  foot: linkArrow('common.viewProfile', link(`attorneys/${a.id}`)),
});

/**
 * Currency figures always carry their code — a bare "1.2B" means different
 * money in an AED matter and a EUR one, and the card is read in three
 * languages. Matters with no monetary value (a dismissed claim) simply omit it.
 */
export const resultFigure = (r) =>
  r.value == null || !r.currency
    ? ''
    : `<p class="result__figure"><bdi>${
        cur(r.value, r.currency, { notation: 'compact', maximumFractionDigits: 1 })
      }</bdi></p>`;

export const resultCard = (r) => card({
  i: r.i,
  href: link(`results/${r.id}`),
  eyebrow: t(`practices.${r.practice}.name`),
  title: t(`results.${r.id}.title`),
  meta: `${t(`offices.${r.office}.city`)} · <bdi>${year(r.year)}</bdi>`,
  body: `${resultFigure(r)}${t(`results.${r.id}.outcome`)}`,
  tags: [pill(t(`outcomeTypes.${r.outcomeType}`), 'accent')],
  foot: linkArrow('common.readMatter', link(`results/${r.id}`)),
});

export const insightCard = (s) => card({
  i: s.i,
  href: link(`insights/${s.slug}`),
  eyebrow: t(`insightTypes.${s.type}`),
  title: t(`insights.${s.slug}.title`),
  meta: `<time datetime="${esc(s.date)}">${
    new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short', year: 'numeric' })
      .format(new Date(s.date))}</time> · ${t('common.readTime', { min: s.readMin })}`,
  body: t(`insights.${s.slug}.excerpt`),
  foot: linkArrow('common.readInsight', link(`insights/${s.slug}`)),
});

export const jobCard = (j) => card({
  i: j.i,
  href: link(`careers/${j.id}`),
  eyebrow: t(`jobTypes.${j.type}`),
  title: t(`careers.${j.id}.title`),
  /* Business services and trainee roles carry no practice; omit the segment
     rather than rendering a "practices.null.name" key path. */
  meta: join([t(`offices.${j.office}.city`),
              j.practice && t(`practices.${j.practice}.name`)], ' · '),
  body: t(`careers.${j.id}.line`),
  foot: linkArrow('common.viewRole', link(`careers/${j.id}`)),
});

/** Client quote. Attributed by role and sector — never by name. */
export const testimonialCard = (q) => `
  <figure class="card card--quote reveal"${stagger(q.i)}>
    <span class="card__icon" aria-hidden="true">${icon('quote', { size: 'lg' })}</span>
    <blockquote class="quote__text">${t(`testimonials.${q.id}.quote`)}</blockquote>
    <figcaption class="quote__by">
      ${t(`testimonials.${q.id}.attribution`)}
      <span class="quote__meta">${t(`practices.${q.practice}.name`)} · ${
        t(`offices.${q.office}.city`)} · <bdi>${year(q.year)}</bdi></span>
    </figcaption>
  </figure>`;

/**
 * Schematic locator plate. Drawn from the office's own coordinates rather than
 * fetched — a real map tile would mean an external request, and the CSP for
 * this demo allows none. Maps are never mirrored in RTL.
 */
export const mapPreview = (office) => {
  /* Derive the street angles from the office's own coordinates so the three
     plates are visibly different from one another and stay stable across
     renders. Decorative geometry, not cartography. */
  const { lat, lng } = office.geo;
  const seed = Math.abs(Math.round(lat * 137 + lng * 91));
  const a = 74 + (seed % 46);          // where the main road meets the left edge
  const b = 58 + ((seed >> 3) % 74);   // where the cross street meets the bottom
  const c = 52 + ((seed >> 5) % 48);   // exit angle on the right

  return `
  <div class="map-preview" role="img"
       aria-label="${esc(t('home.offices.mapAlt', { city: t(`offices.${office.id}.city`) }))}">
    <svg viewBox="0 0 320 180" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice">
      <g class="map-preview__grid">
        <path d="M0 45h320M0 90h320M0 135h320M64 0v180M128 0v180M192 0v180M256 0v180"/>
        <path class="map-preview__road" d="M-10 ${a}L150 96L214 ${a + 18}L330 ${c}"/>
        <path class="map-preview__road" d="M${b} 190L150 96L${b - 22} -10"/>
      </g>
      <g class="map-preview__pin" transform="translate(150 96)">
        <circle r="20" class="map-preview__halo"/>
        <circle r="4.5"/>
      </g>
    </svg>
  </div>`;
};

/** Office card: address, hours, phone and a live open/closed read. */
export const officeCard = (o, { open = null } = {}) => `
  <article class="card card--office reveal" id="office-${esc(o.id)}"${stagger(o.i)}>
    ${mapPreview(o)}
    <div class="card__body-pad">
      <p class="card__eyebrow">${t(`offices.${o.id}.country`)}</p>
      <h3 class="card__title">${t(`offices.${o.id}.city`)}</h3>
      ${when(open !== null, () => `
        <p class="${open ? 'status status--open' : 'status'}">
          <span class="status__dot" aria-hidden="true"></span>
          ${open ? t('common.openNow') : t('common.closedNow')}
        </p>`)}
      <address class="card__body">${t(`offices.${o.id}.address`)}</address>
      <p class="card__meta">${tel(o.phone)}</p>
      ${when(o.hq, () => pill(t(`offices.${o.id}.label`)))}
    </div>
  </article>`;

/* --- Gallery plates ----------------------------------------------------- */

/* Drawn compositions standing in for office photography. Same reasoning as
   portrait(): a generated frame keeps the layout honest, scales cleanly in the
   lightbox, and 404s nothing. Give a gallery entry an `img` and the renderer
   switches to a real photograph with no other change. */
const PLATES = {
  colonnade: `
    <rect width="160" height="100" fill="#12161A"/>
    <g fill="#1D242B"><rect x="8" y="18" width="14" height="70"/><rect x="38" y="18" width="14" height="70"/>
      <rect x="68" y="18" width="14" height="70"/><rect x="98" y="18" width="14" height="70"/>
      <rect x="128" y="18" width="14" height="70"/></g>
    <rect y="12" width="160" height="6" fill="#0B0E11"/>
    <rect y="88" width="160" height="12" fill="#0B0E11"/>
    <g stroke="#6E1F2A" stroke-opacity="0.5" stroke-width="1.5" fill="none">
      <path d="M15 18v70M45 18v70M75 18v70M105 18v70M135 18v70"/></g>`,
  table: `
    <rect width="160" height="100" fill="#12161A"/>
    <ellipse cx="80" cy="58" rx="52" ry="18" fill="#1D242B"/>
    <ellipse cx="80" cy="55" rx="52" ry="18" fill="#252D35"/>
    <g fill="#0B0E11"><rect x="18" y="40" width="10" height="16" rx="3"/><rect x="40" y="34" width="10" height="16" rx="3"/>
      <rect x="110" y="34" width="10" height="16" rx="3"/><rect x="132" y="40" width="10" height="16" rx="3"/></g>
    <rect x="52" y="10" width="56" height="16" fill="#0E1216"/>
    <circle cx="80" cy="18" r="3" fill="#6E1F2A" fill-opacity="0.7"/>`,
  shelves: `
    <rect width="160" height="100" fill="#12161A"/>
    <g fill="#1D242B"><rect x="10" y="14" width="140" height="4"/><rect x="10" y="38" width="140" height="4"/>
      <rect x="10" y="62" width="140" height="4"/><rect x="10" y="86" width="140" height="4"/></g>
    <g fill="#2A333B">
      <rect x="14" y="20" width="5" height="18"/><rect x="21" y="22" width="4" height="16"/><rect x="27" y="19" width="6" height="19"/>
      <rect x="38" y="21" width="5" height="17"/><rect x="46" y="20" width="4" height="18"/><rect x="53" y="23" width="6" height="15"/>
      <rect x="14" y="44" width="4" height="18"/><rect x="20" y="46" width="6" height="16"/><rect x="30" y="43" width="5" height="19"/>
      <rect x="100" y="44" width="5" height="18"/><rect x="108" y="45" width="4" height="17"/><rect x="115" y="42" width="6" height="20"/>
      <rect x="66" y="68" width="5" height="18"/><rect x="74" y="70" width="4" height="16"/><rect x="81" y="67" width="6" height="19"/></g>
    <rect x="122" y="20" width="26" height="66" fill="#0E1216"/>
    <rect x="126" y="24" width="18" height="58" fill="#1A2027" fill-opacity="0.7"/>`,
  facade: `
    <rect width="160" height="100" fill="#12161A"/>
    <rect x="16" y="8" width="128" height="84" fill="#1A2027"/>
    <g fill="#0B0E11" fill-opacity="0.8">
      <rect x="26" y="18" width="18" height="12"/><rect x="52" y="18" width="18" height="12"/>
      <rect x="90" y="18" width="18" height="12"/><rect x="116" y="18" width="18" height="12"/>
      <rect x="26" y="40" width="18" height="12"/><rect x="52" y="40" width="18" height="12"/>
      <rect x="90" y="40" width="18" height="12"/><rect x="116" y="40" width="18" height="12"/></g>
    <rect x="62" y="62" width="36" height="30" fill="#0B0E11"/>
    <rect x="70" y="70" width="20" height="22" fill="#6E1F2A" fill-opacity="0.35"/>`,
  atrium: `
    <rect width="160" height="100" fill="#12161A"/>
    <path d="M0 100 L46 20 H114 L160 100 Z" fill="#1A2027"/>
    <path d="M46 20 L80 4 L114 20 Z" fill="#252D35"/>
    <g stroke="#0B0E11" stroke-width="1.5" fill="none">
      <path d="M56 100V26M72 100V22M88 100V22M104 100V26"/></g>
    <rect y="88" width="160" height="12" fill="#0B0E11"/>
    <circle cx="80" cy="60" r="12" fill="#6E1F2A" fill-opacity="0.28"/>`,
};

export const galleryPlate = (item, { lazy = true } = {}) => {
  if (item.img) {
    return `<img src="assets/img/${esc(item.img)}" alt="${esc(t(`about.gallery.${item.id}.title`))}"
                 width="1600" height="1000"${lazy ? ' loading="lazy" decoding="async"' : ''}>`;
  }
  return `
    <svg class="plate" viewBox="0 0 160 100" role="img"
         aria-label="${esc(t(`about.gallery.${item.id}.title`))}"
         preserveAspectRatio="xMidYMid slice">
      ${PLATES[item.plate] || PLATES.facade}
    </svg>`;
};

/** One gallery thumbnail. `i` is both the stagger index and the lightbox index. */
export const galleryFigure = (item) => `
  <figure class="${join(['gallery__item', item.wide && 'gallery__item--wide'], ' ')} reveal"
          ${stagger(item.i)}>
    <button class="gallery__btn" type="button" data-lightbox="${esc(item.i)}"
            aria-label="${esc(t('gallery.enlarge', {
              title: t(`about.gallery.${item.id}.title`) }))}">
      ${galleryPlate(item)}
      <span class="gallery__overlay" aria-hidden="true">${icon('plus')}</span>
    </button>
    <figcaption class="gallery__cap">
      <span class="gallery__title">${t(`about.gallery.${item.id}.title`)}</span>
      <span class="gallery__office">${t(`offices.${item.office}.city`)}</span>
    </figcaption>
  </figure>`;

/* --- Stat (animated counter) ------------------------------------------- */

/**
 * The value is rendered at its final formatted state so there is no layout
 * shift and no dependency on JS for the figure to be readable; animate.js
 * counts up from zero only when the element scrolls into view.
 */
export const stat = ({ value, prefix = '', suffix = '', labelKey, decimals = 0, i = 0 }) => `
  <div class="stat reveal"${stagger(i)}>
    <p class="stat__value" data-count="${esc(value)}" data-decimals="${esc(decimals)}"
       data-prefix="${esc(prefix)}" data-suffix="${esc(suffix)}">
      ${esc(prefix)}${n(value, { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}${esc(suffix)}
    </p>
    <p class="stat__label">${t(labelKey)}</p>
  </div>`;

/* --- Margin rule: the signature element -------------------------------- */

/**
 * ruleTimeline(steps) — steps are { id } and read titleKey/bodyKey from a
 * namespace, e.g. ruleTimeline(steps, 'practices.corporate.process').
 * The hairline draws downward as the block enters view (animate.js adds is-in).
 */
export const ruleTimeline = (steps, ns, {
  numbered = true, as = 'ol',
  /* What sits in the inline margin. Defaults to 01, 02, 03…; the firm history
     passes a function so the margin carries the year instead. */
  numbers = (s, i) => n(i + 1, { minimumIntegerDigits: 2 }),
  wide = false,
} = {}) => `
  <${as} class="${join(['rule-timeline', wide && 'rule-timeline--wide'], ' ')}" data-rule>
    ${steps.map((s, i) => `
      <li class="rule-step"${stagger(i)}>
        ${when(numbered, () => `<span class="rule-step__num" aria-hidden="true">${
          numbers(s, i)}</span>`)}
        <h3 class="rule-step__title">${t(`${ns}.${s.id}.title`)}</h3>
        <p class="rule-step__body">${t(`${ns}.${s.id}.body`)}</p>
      </li>`).join('')}
  </${as}>`;

/* --- Accordion --------------------------------------------------------- */

/**
 * accordion(items, ns) — items are { id }; prose comes from
 * `${ns}.${id}.q` / `${ns}.${id}.a`. Behaviour: js/components/accordion.js.
 */
export const accordion = (items, ns, { open = -1, keys = ['q', 'a'] } = {}) => {
  const gid = uid('acc');
  return `
  <div class="accordion" data-accordion>
    ${items.map((item, i) => {
      const isOpen = i === open;
      const btn = `${gid}-t${i}`;
      const panel = `${gid}-p${i}`;
      return `
      <div class="accordion__item">
        <h3>
          <button class="accordion__trigger" type="button" id="${btn}"
                  aria-expanded="${isOpen}" aria-controls="${panel}">
            <span>${t(`${ns}.${item.id}.${keys[0]}`)}</span>
            <span class="accordion__sign" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="accordion__panel" id="${panel}" role="region"
             aria-labelledby="${btn}" data-open="${isOpen}">
          <div><div class="accordion__content">${
            tList(`${ns}.${item.id}.${keys[1]}`).length
              ? tList(`${ns}.${item.id}.${keys[1]}`).map((p) => `<p>${p}</p>`).join('')
              : `<p>${t(`${ns}.${item.id}.${keys[1]}`)}</p>`
          }</div></div>
        </div>
      </div>`;
    }).join('')}
  </div>`;
};

/* --- Filter bar -------------------------------------------------------- */

/**
 * Markup only — state, URL sync, counting and the aria-live announcement all
 * live in js/filter.js. Views never build this by hand.
 */
/**
 * A facet renders as a <select> by default, or as a chip row when the facet
 * sets `as: 'chips'` — right for a short, single-select axis like sector.
 * Either way js/filter.js binds to the data- attributes, so a view never
 * knows which control it got.
 */
const facetControl = (f) => (f.as === 'chips'
  ? `
    <fieldset class="filter-bar__chips">
      <legend class="u-vh">${t(f.labelKey)}</legend>
      <div class="chip-set" role="group" aria-label="${esc(t(f.labelKey))}">
        ${f.options.map((o) => `
          <button class="chip" type="button" aria-pressed="false"
                  data-facet="${esc(f.name)}" data-facet-value="${esc(o.value)}">
            ${t(o.labelKey)}
          </button>`).join('')}
      </div>
    </fieldset>`
  : `
    <div class="field">
      <label class="field__label" for="f-${esc(f.name)}">${t(f.labelKey)}</label>
      <select class="field__control" id="f-${esc(f.name)}" name="${esc(f.name)}"
              data-facet="${esc(f.name)}">
        <option value="">${t('common.allOf', { facet: t(f.labelKey) })}</option>
        ${f.options.map((o) => `<option value="${esc(o.value)}">${t(o.labelKey)}</option>`).join('')}
      </select>
    </div>`);

export const filterBar = ({ facets, countKey = 'common.showingCount', reset = true, id }) => `
  <form class="filter-bar" data-filter-bar novalidate${attr('id', id)}>
    <div class="${facets.every((f) => f.as === 'chips') ? '' : 'filter-bar__facets'}">
      ${facets.map(facetControl).join('')}
    </div>
    <div class="filter-bar__foot">
      <p class="filter-bar__count" data-filter-count aria-live="polite" role="status">${
        t(countKey, { n: '—', total: '—' })}</p>
      ${/* Kebab-case, deliberately: HTML lowercases attribute names, so a
            camelCase key here would emit data-filterreset and never match the
            [data-filter-reset] hook in js/filter.js. */''}
      ${when(reset, () => cta({ label: 'common.clearFilters', variant: 'ghost',
                                data: { 'filter-reset': 'true' } }))}
    </div>
  </form>`;

export const emptyState = (titleKey, bodyKey, actionHtml = '') => `
  <div class="empty-state">
    ${icon('search', { size: 'xl' })}
    <h3>${t(titleKey)}</h3>
    <p>${t(bodyKey)}</p>
    ${actionHtml}
  </div>`;

/* --- Forms ------------------------------------------------------------- */

/**
 * field({ type, name, labelKey, required, pattern, ... })
 * Always renders the error slot in the DOM so aria-describedby is stable and
 * the message is text, not colour.
 */
export const field = ({
  type = 'text', name, labelKey, hintKey, required = false, pattern,
  autocomplete, options = [], rows = 5, value = '', placeholderKey, inputmode,
  min, max, step,
} = {}) => {
  const id = `f-${name}`;
  const errId = `${id}-err`;
  const hintId = hintKey ? `${id}-hint` : '';
  const describedBy = join([hintId, errId], ' ');
  const common = join([
    `class="field__control"`, `id="${id}"`, `name="${esc(name)}"`,
    attr('required', required && 'required').trim(),
    attr('pattern', pattern).trim(),
    attr('autocomplete', autocomplete).trim(),
    attr('inputmode', inputmode).trim(),
    attr('placeholder', placeholderKey && t(placeholderKey)).trim(),
    attr('min', min).trim(), attr('max', max).trim(), attr('step', step).trim(),
    `aria-describedby="${describedBy}"`,
  ], ' ');

  const label = `
    <label class="field__label" for="${id}">${t(labelKey)}${
      when(required, `<span class="field__req" aria-hidden="true">*</span>
                      <span class="u-vh">${t('forms.required')}</span>`)}</label>`;

  /* The hint slot is ALWAYS emitted, even when empty. Fields in a two-up row
     share their row tracks via subgrid, so a hint on one field would otherwise
     push its own control down and leave the pair misaligned. */
  const hint = `<p class="field__hint"${attr('id', hintId || false)}>${
    hintKey ? t(hintKey) : ''}</p>`;
  const error = `<p class="field__error" id="${errId}" data-error-for="${esc(name)}"></p>`;

  if (type === 'checkbox') {
    return `
    <div class="field field--check">
      <input type="checkbox" id="${id}" name="${esc(name)}"
             ${when(required, 'required')} aria-describedby="${describedBy}">
      ${label}
      ${hint}${error}
    </div>`;
  }

  const control =
    type === 'textarea' ? `<textarea ${common} rows="${rows}">${esc(value)}</textarea>`
  : type === 'select' ? `<select ${common}>
        <option value="">${t('forms.choose')}</option>
        ${options.map((o) => `<option value="${esc(o.value)}">${t(o.labelKey)}</option>`).join('')}
      </select>`
  : `<input type="${esc(type)}" ${common} value="${esc(value)}">`;

  return `<div class="field" data-field="${esc(name)}">${label}${hint}${control}${error}</div>`;
};

export const fieldset = (legendKey, inner, { cls = '' } = {}) => `
  <fieldset class="${join(['stack', cls], ' ')}" style="border:0;padding:0;margin:0">
    <legend class="u-eyebrow" style="padding:0">${t(legendKey)}</legend>
    ${inner}
  </fieldset>`;

/* --- Compliance -------------------------------------------------------- */

/**
 * disclaimer(key) — the only way compliance text reaches the page. Keys live
 * under `legal.` in i18n/. Used in the footer, above every form, on the
 * results index and on every result detail view.
 */
export const disclaimer = (key, { block = false, ico = false, cls = '' } = {}) => `
  <p class="${join(['disclaimer', block && 'disclaimer--block', cls], ' ')}">
    ${when(ico, icon('info', { size: 'sm' }))}
    <strong>${t(`legal.${key}.label`)}</strong> ${t(`legal.${key}.body`)}
  </p>`;

/* --- Misc shared shapes ------------------------------------------------ */

export const crumbs = (trail = []) => `
  <nav class="crumbs" aria-label="${esc(t('a11y.breadcrumb'))}">
    <a href="${link('')}">${t('nav.home')}</a>
    ${trail.map((c, i) => `
      ${icon('chevron-right', { size: 'sm', cls: 'icon--chev-inline' })}
      ${i === trail.length - 1
        ? `<span aria-current="page">${c.label}</span>`
        : `<a href="${esc(c.href)}">${c.label}</a>`}`).join('')}
  </nav>`;

export const pageHeader = ({ eyebrow, title, lead, trail, id = 'page-title' }) => `
  <section class="band band--basalt band--tight">
    <div class="container">
      ${when(trail?.length, () => crumbs(trail))}
      ${when(eyebrow, `<p class="u-eyebrow">${t(eyebrow)}</p>`)}
      <h1 id="${esc(id)}" style="margin-block-start:var(--s-3)">${t(title)}</h1>
      ${when(lead, `<p class="u-lead" style="margin-block-start:var(--s-4)">${t(lead)}</p>`)}
    </div>
  </section>`;

/** Rankings wall. Directory names are proper nouns. */
export const logoWall = (items) => `
  <ul class="logo-wall">
    ${items.map((a, i) => `
      <li class="logo-wall__item reveal"${stagger(i)}>
        ${icon(a.icon || 'award', { size: 'lg' })}
        <span class="logo-wall__name">${t(`awards.${a.id}.name`)}</span>
        <span class="logo-wall__detail">${t(`awards.${a.id}.detail`)}</span>
        <span class="mono"><bdi>${year(a.year)}</bdi></span>
      </li>`).join('')}
  </ul>`;

/** Definition list used by bios, offices and matter facts. */
export const factList = (rows) => `
  <dl class="fact-list">
    ${rows.filter((r) => r.value).map((r) => `
      <div class="fact-list__row">
        <dt>${t(r.labelKey)}</dt>
        <dd>${r.value}</dd>
      </div>`).join('')}
  </dl>`;


/** Phone numbers are LTR islands. */
export const tel = (number, { label } = {}) => `
  <a href="tel:${esc(number.replace(/[^\d+]/g, ''))}" class="u-nowrap">
    ${icon('phone', { size: 'sm' })}<bdi class="mono ltr">${esc(label || number)}</bdi>
  </a>`;
