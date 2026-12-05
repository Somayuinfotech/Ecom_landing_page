import { SITE, CONTACT, absoluteUrl } from "./site";

/** schema.org JSON-LD builders. */

export type JsonLd = Record<string, unknown>;

export interface Crumb {
  name: string;
  path?: string;
}

export const organizationSchema = (): JsonLd => {
  const org: JsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl(SITE.logo),
    description: SITE.description,
    // Skip placeholder links that point at a network's home page rather than a profile.
    sameAs: Object.values(SITE.social).filter((u) => u && new URL(u).pathname.length > 1),
  };
  if (CONTACT.email || CONTACT.phone) {
    org.contactPoint = {
      "@type": "ContactPoint",
      contactType: "sales",
      ...(CONTACT.email && { email: CONTACT.email }),
      ...(CONTACT.phone && { telephone: CONTACT.phone }),
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    };
  }
  return org;
};

export const websiteSchema = (): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  publisher: { "@id": `${SITE.url}/#organization` },
  inLanguage: "en-IN",
});

export const breadcrumbSchema = (crumbs: Crumb[]): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    ...(c.path && { item: absoluteUrl(c.path) }),
  })),
});

export const faqSchema = (faqs: { q: string; a: string }[]): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const articleSchema = (a: {
  title: string;
  description: string;
  path: string;
  image: string;
  published: string;
  modified: string;
}): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Article",
  headline: a.title,
  description: a.description,
  image: absoluteUrl(a.image),
  datePublished: a.published,
  dateModified: a.modified,
  mainEntityOfPage: absoluteUrl(a.path),
  author: { "@type": "Organization", name: SITE.name, url: SITE.url },
  publisher: { "@id": `${SITE.url}/#organization` },
});

export const serviceSchema = (s: { name: string; description: string; path: string; audience: string }): JsonLd => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: absoluteUrl(s.path),
  serviceType: "Jewellery digital commerce platform",
  provider: { "@id": `${SITE.url}/#organization` },
  areaServed: "IN",
  audience: { "@type": "BusinessAudience", audienceType: s.audience },
});
