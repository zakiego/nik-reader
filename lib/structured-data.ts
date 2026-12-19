/**
 * Builders for JSON-LD structured data (schema.org). Keeping these in one place
 * means every page emits consistent entity references (WebSite, author,
 * WebApplication) and the search-facing schema stays close to the SEO copy.
 */
import type { Locale } from "~/lib/i18n";
import { SITE, SITE_COPY } from "~/lib/site";

/** JSON-LD `inLanguage` per locale. */
const IN_LANGUAGE: Record<Locale, string> = { id: "id-ID", en: "en" };

const FEATURES: Record<Locale, string[]> = {
  id: [
    "Baca dan cek detail NIK",
    "Cek tanggal lahir dari NIK",
    "Cek jenis kelamin dari NIK",
    "Cek provinsi, kabupaten, dan kecamatan dari NIK",
    "Generate contoh NIK",
  ],
  en: [
    "Read the details in a NIK",
    "Find the birth date in a NIK",
    "Find the gender in a NIK",
    "Find the province, regency and district in a NIK",
    "Generate a sample NIK",
  ],
};

/**
 * Absolute URL for a given path, matching the canonical form the Seo component
 * emits (Next's default: no trailing slash except the root).
 */
export const abs = (path: string) => `${SITE.url}${path === "/" ? "/" : path}`;

const ORG_ID = `${SITE.url}/#website`;
const AUTHOR_ID = `${SITE.url}/#author`;

export interface FaqItem {
  q: string;
  a: string;
}

export interface HowToStep {
  name: string;
  text: string;
}

export interface Crumb {
  name: string;
  path: string;
}

/** The publishing person (site author). Referenced by other schemas via @id. */
export const authorSchema = () => ({
  "@type": "Person",
  "@id": AUTHOR_ID,
  name: SITE.author,
  url: SITE.authorUrl,
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": ORG_ID,
  name: SITE.name,
  url: `${SITE.url}/`,
  inLanguage: Object.values(IN_LANGUAGE),
  publisher: { "@id": AUTHOR_ID },
});

export const webApplicationSchema = (locale: Locale) => ({
  "@type": "WebApplication",
  name: SITE.name,
  url: abs(locale === "en" ? "/en" : "/"),
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript.",
  inLanguage: IN_LANGUAGE[locale],
  description: SITE_COPY[locale].description,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "IDR" },
  featureList: FEATURES[locale],
  author: { "@id": AUTHOR_ID },
});

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: abs(c.path),
  })),
});

export const faqSchema = (items: FaqItem[]) => ({
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

export const howToSchema = (input: {
  locale: Locale;
  name: string;
  description: string;
  steps: HowToStep[];
}) => ({
  "@type": "HowTo",
  name: input.name,
  description: input.description,
  inLanguage: IN_LANGUAGE[input.locale],
  step: input.steps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.name,
    text: s.text,
  })),
});

export const articleSchema = (input: {
  locale: Locale;
  title: string;
  description: string;
  path: string;
  /** The page's Open Graph card. */
  image: string;
}) => ({
  "@type": "Article",
  headline: input.title,
  description: input.description,
  inLanguage: IN_LANGUAGE[input.locale],
  mainEntityOfPage: abs(input.path),
  image: `${SITE.url}${input.image}`,
  datePublished: SITE.datePublished,
  dateModified: SITE.dateModified,
  author: { "@id": AUTHOR_ID },
  publisher: { "@id": AUTHOR_ID },
});

/**
 * Wrap one or more schema objects into a single @graph document. Emitting one
 * script per page (rather than many) keeps the markup tidy and lets nodes share
 * @id references cleanly.
 */
export const graph = (...nodes: object[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});
