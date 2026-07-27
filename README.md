# Meridian Legal — Premium Law Firm Site (Demo)

A static, framework-free single-page application for a law firm, built with plain **HTML + CSS + vanilla JavaScript**. Path-based routing, data-driven sections, and scroll-orchestrated animation.

> **Amendment — English only, clean URLs.** Built trilingual (EN/FR/AR, full
> RTL) through build step 5, then reduced to English at the client's request.
> §5 (Language behaviour) and the RTL parts of §2 are historical. Strings still
> live in `i18n/en.js`.
>
> Routing then moved from `#/en/offices` to `/offices`. The server must serve
> `index.html` for unknown paths — see §4. Old `#/en/`, `#/fr/` and `#/ar/`
> URLs redirect on arrival.

Client demo — front-end only. No backend, no build step, no dependencies.

---

## 1. Feature inventory

Compiled from current premium legal practice sites (Hogan Lovells, Kirkland & Ellis, Husch Blackwell, Rosenbaum IP, Betts Diplas, Summit Law, Steinberg Law, ConductLaw and the 2026 roundups).

What separates a premium legal site from a brochure, consistently across all of them:

- **Authority before warmth.** <cite index="29-1">Deep colours and serif typography establish institutional trust, and results sections showing outcomes sit prominently on the homepage.</cite>
- **Restraint at the top end.** <cite index="30-1">On elite-firm sites the design almost disappears, letting the substance take centre stage — clean and powerful without trying too hard.</cite>
- **Multiple visitor paths.** <cite index="30-1">Clear pathways for different visitor types — prospective client, lateral hire, graduate — with navigation that guides each toward what they need.</cite>
- **Complexity made digestible.** <cite index="24-1">Videos, infographics and short visual explainers that break down complex legal topics.</cite>
- **Contact is never more than one tap away**, and <cite index="28-1">accessibility is designed in from the start, not tacked on after launch.</cite>

### Must-have (build these)

**Global shell**
- Sticky header, transparent over hero → solid on scroll
- Mega-menu for Practice Areas, grouped by sector, with featured link and attorney shortcut
- Language switcher (EN / FR / AR) with `dir` flip and persistence
- Persistent "Request a consultation" CTA + click-to-call + 24/7 line
- Site-wide search overlay (fuzzy match across practice areas, people, insights)
- Mobile sticky bottom bar (Call / Consultation / Offices)
- Footer: office list, bar admissions, memberships, legal notices, newsletter
- Compliance strip: attorney advertising notice, no-attorney-client-relationship disclaimer
- Cookie notice (decline-first), 404 view, back-to-top, scroll progress

**Home**
- Full-bleed hero: cityscape or chambers footage, headline, dual CTA, no carousel
- Credibility strip: rankings (Chambers, Legal 500), years established, matters handled, jurisdictions
- Practice areas grid (6–8, icon + one-line scope)
- Results band with animated figures and matter type
- Featured attorney spotlight (portrait, credentials, one-line philosophy)
- "Why this firm" — three differentiators, no padding
- Client testimonials (attributed by role/sector where privilege allows)
- Awards and rankings logo wall
- Latest insights (3 cards)
- Offices strip with map preview
- Consultation CTA band

**Practice areas**
- Index with sector filter (Corporate · Litigation · Employment · Real Estate · IP · Family · Immigration · Criminal · Tax · Arbitration)
- Detail view: scope, who we act for, how the matter runs (step timeline), typical timeline and fee basis, notable outcomes, FAQ, related attorneys, related insights, CTA
- 12–16 practice areas so the catalogue feels real

**Attorneys**
- Directory with filters: practice area, office, seniority, **language spoken**
- Bio view: credentials, bar admissions, education, languages, notable matters, publications, speaking engagements, awards, vCard download, direct contact

**Results / Case studies**
- Filterable by practice area and outcome type
- Card: matter type, jurisdiction, outcome, duration, lead attorney
- Detail: situation → approach → outcome
- Mandatory past-results disclaimer on every view

**About**
- Firm story with milestone timeline
- Values, and how the firm actually works with clients
- Pro bono and community work
- Diversity and inclusion
- Memberships and accreditations
- Office tour gallery with lightbox

**Insights**
- Card grid, category and practice-area filter
- Article view: reading time, author card linked to attorney bio, share, related reading
- Legal alerts (time-sensitive, visually distinct from long-form)
- Newsletter signup

**Careers**
- Open positions list with filter and detail view
- Life at the firm
- Graduate / trainee programme with application timeline
- Application form (validates locally)

**Offices & Contact**
- Office cards: address, hours, phone, directions, "Open now" live status
- Multi-step consultation request: matter type → urgency → jurisdiction → contact details → conflict-check notice → confirm
- Contact form with inline validation and confidentiality note
- Embedded map, parking and accessibility notes

**Interactive tools** (the differentiators in a demo)
- Case evaluation quiz — a few questions, routes to the right practice area
- Fee structure explainer (hourly vs. fixed vs. contingency vs. retainer) with a simple estimator
- Limitation-period checker — matter type + date → time remaining, with a "this is not legal advice" gate
- Document checklist generator per matter type, printable

**Cross-cutting**
- Mobile-first, 320px → 1920px. <cite index="25-1">Mobile matters disproportionately here — most legal website traffic arrives on phones, and half of visitors leave if the site takes more than three seconds.</cite>
- WCAG 2.2 AA: <cite index="28-1">screen reader compatibility, full keyboard navigation, adequate contrast, 16px minimum body text, meaningful alt text.</cite>
- `LegalService` / `Attorney` / `Article` JSON-LD, per-language `hreflang`
- Lazy-loaded images, explicit dimensions, no layout shift

### Deliberately out of scope (demo)
Client portal authentication, real conflict-check integration, document upload, payment, CRM/intake integration, live chat. Forms validate and show a local success state.

---

## 2. Design direction

Named **"Basalt & Foolscap"** — institutional weight without the navy-and-gold cliché that every second firm site defaults to.

| Token | Value | Use |
|---|---|---|
| `--c-basalt` | `#12161A` | Hero, header, footer, dark bands |
| `--c-foolscap` | `#EDEAE3` | Content sections — warm document paper |
| `--c-oxblood` | `#6E1F2A` | Accent: CTAs, rule marks, active states only |
| `--c-slate` | `#4A5560` | Secondary text, borders |
| `--c-ink` | `#0B0E11` | Body text on light |
| `--c-bone` | `#FBFAF7` | Cards on foolscap |

The page alternates basalt and foolscap bands — it reads as a bound document rather than a dark theme with an accent.

**Type**
- Latin display: `Spectral` — a serif with a documentary rather than fashion register
- Latin body: `Instrument Sans`
- Utility / figures: `IBM Plex Mono` — case numbers, dates, statistics, docket-style labels
- Arabic display: `Noto Naskh Arabic` (naskh carries the same formal-document weight as a Latin serif)
- Arabic body: `IBM Plex Sans Arabic`
- Switched via `:lang(ar)` — never by JS.

**Signature element:** the **margin rule** — a hairline vertical rule set in the inline margin with mono-set numbering, borrowed from pleading paper. It appears only where content genuinely is a sequence: the matter-process timeline, the firm milestone timeline, the consultation wizard steps. The rule draws downward as the section enters view. Because it lives in the *inline* margin, it mirrors correctly in Arabic for free.

Everything else stays quiet. One device, used honestly.

---

## 3. Project structure

```
law-firm/
├── index.html              # single shell — the only HTML file
├── CLAUDE.md               # build instructions for Claude Code
├── README.md
├── assets/
│   ├── img/                # hero, attorneys, offices, insights
│   ├── icons/              # inline SVG sprite
│   └── fonts/
├── css/
│   ├── tokens.css          # custom properties only
│   ├── base.css            # reset, typography, logical-property utilities
│   ├── layout.css          # grid, container, band rhythm
│   ├── components.css      # buttons, cards, accordion, modal, tabs, filters
│   ├── animations.css      # keyframes + reveal states
│   └── rtl.css             # the few genuine RTL exceptions
├── js/
│   ├── main.js             # entry, boots everything
│   ├── router.js           # hash router + view registry
│   ├── i18n.js             # translation engine, dir switching
│   ├── render.js           # template helpers (the DRY core)
│   ├── animate.js          # IntersectionObserver reveal + counters + margin rule
│   ├── filter.js           # shared filter/sort engine for people, results, insights
│   └── components/         # accordion.js, megamenu.js, wizard.js, search.js, quiz.js …
├── data/
│   ├── practices.js        # one source of truth per content type
│   ├── attorneys.js
│   ├── results.js
│   ├── insights.js
│   ├── offices.js
│   ├── careers.js
│   ├── awards.js
│   └── faq.js
├── i18n/
│   ├── en.js
│   ├── fr.js
│   └── ar.js
└── views/                  # one module per route, returns HTML string
```

**Content vs. translation split:** `data/` holds structure and non-translatable values (ids, dates, image paths, relationships, figures). `i18n/` holds every user-visible string, keyed to the same ids. An attorney is defined once; their English, French and Arabic bio lives in three parallel key trees.

---

## 4. Running it

ES modules don't work over `file://`, and routing uses real paths, so the
server must return `index.html` for unknown paths. A plain static server will
404 on a refresh at `/offices`.

```bash
node serve.mjs          # http://127.0.0.1:5731
node serve.mjs 8080     # different port
```

`serve.mjs` is zero-dependency and does the SPA fallback. `python3 -m http.server`
and VS Code Live Server **will not work** for deep links — they have no rewrite.
`npx serve . --single` does.

The same rule when hosting:

| Host | Rule |
|---|---|
| Netlify | `/*  /index.html  200` in `_redirects` |
| Vercel | `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }` |
| Apache | `FallbackResource /index.html` |
| nginx | `try_files $uri $uri/ /index.html;` |
| GitHub Pages | copy `index.html` to `404.html` |

To host in a subdirectory, change the single `<base href="/">` in `index.html`
— every URL is built from it.

---

## 5. Language behaviour

The site is English only. Routes are plain paths — `/practices`,
`/practices/arbitration`, `/attorneys?office=paris`, `/offices#office-paris`.
The retired `#/en/`, `#/fr/` and `#/ar/` URLs redirect to their path equivalent
on arrival, so old links keep working.

**Legal terminology is not interchangeable across languages.** "Attorney" is not the same role as *avocat* or محامٍ in every jurisdiction, "partner" maps to *associé* which also means "associate" in some usages, and practice-area names have established local equivalents that a literal translation will miss. Get the FR and AR legal vocabulary checked by someone who works in law in that language before the demo. On a law firm site, wrong terminology reads as incompetence rather than a translation slip.

Arabic is not a layer bolted on top — the CSS uses logical properties throughout, so the mirror is automatic. `rtl.css` should stay under 30 lines; if it grows, physical properties have leaked in.

---

## 6. Build order

1. Shell + tokens + router + i18n engine (no content)
2. Home view end-to-end in English
3. French + Arabic for Home — fix RTL before building anything else
4. Practice areas index + detail
5. Attorneys directory + bio (build `filter.js` here, reuse everywhere after)
6. Results, About
7. Insights, Careers
8. Offices + consultation wizard + contact
9. Interactive tools (quiz, fee explainer, limitation checker)
10. Animation pass
11. Accessibility + SEO + performance pass
12. Content, compliance notices, demo data polish

Do not build views 4–9 before step 3 is clean. RTL problems found late mean rewriting every view.
