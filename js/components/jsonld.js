/* ===========================================================================
   components/jsonld.js — per-route structured data.

   index.html carries a static LegalService for the organisation. Views that
   describe a specific entity add their own graph on mount and remove it on
   destroy, so a crawler never sees an Attorney left over from the previous
   page.

   Nothing here is generated from prose: every value comes from data/ or the
   dictionary, so the markup cannot drift from what the page actually says.
   =========================================================================== */

const NODE_ID = 'ld-view';

const absolute = (hash) => `${location.origin}${location.pathname}${hash}`;

/** Replace the per-view graph. Passing null removes it. */
export function setJsonLd(graph) {
  document.getElementById(NODE_ID)?.remove();
  if (!graph) return;

  const el = document.createElement('script');
  el.type = 'application/ld+json';
  el.id = NODE_ID;
  /* JSON.stringify escapes nothing HTML-significant except that a literal
     "</script>" inside a string would close the tag early. */
  el.textContent = JSON.stringify(graph, null, 2).replace(/<\//g, '<\\/');
  document.head.appendChild(el);
}

export const clearJsonLd = () => setJsonLd(null);

const ORG = { '@type': 'LegalService', name: 'Meridian Legal' };

/* --- Builders ----------------------------------------------------------- */

export const attorneyLd = ({ attorney, name, role, line, office, bars, url }) => ({
  '@context': 'https://schema.org',
  '@type': 'Attorney',
  name,
  jobTitle: role,
  description: line,
  url: absolute(url),
  worksFor: ORG,
  knowsLanguage: attorney.langs,
  email: attorney.email,
  workLocation: { '@type': 'Place', name: office },
  /* Bar admissions are credentials, not awards. */
  hasCredential: bars.map((b) => ({
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'Bar admission',
    name: b,
  })),
});

export const articleLd = ({ insight, title, excerpt, authorName, url }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description: excerpt,
  datePublished: insight.date,
  dateModified: insight.date,
  inLanguage: 'en',
  url: absolute(url),
  author: { '@type': 'Person', name: authorName },
  publisher: ORG,
  timeRequired: `PT${insight.readMin}M`,
  isAccessibleForFree: true,
});

export const breadcrumbLd = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.label,
    ...(item.href ? { item: absolute(item.href) } : {}),
  })),
});

/** Several graphs on one page go in an @graph rather than several tags. */
export const graph = (...nodes) => ({
  '@context': 'https://schema.org',
  '@graph': nodes.filter(Boolean).map(({ '@context': _drop, ...rest }) => rest),
});
