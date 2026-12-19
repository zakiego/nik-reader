import Head from "next/head";
import {
  DEFAULT_LOCALE,
  LANG_TAG,
  LOCALES,
  type Locale,
  OG_LOCALE,
} from "~/lib/i18n";
import { MESSAGES, useLocale } from "~/lib/messages";
import { ROUTES_BY_LOCALE, type RouteKey } from "~/lib/routes";
import { SITE, SITE_COPY } from "~/lib/site";
import { abs } from "~/lib/structured-data";

interface Props {
  /** Which page this is; title, description, canonical and OG card follow it. */
  page: RouteKey;
  noindex?: boolean;
}

export const Seo = ({ page, noindex }: Props) => {
  const locale = useLocale();
  const meta = ROUTES_BY_LOCALE[locale][page];
  const site = SITE_COPY[locale];
  const pageTitle = meta.seoTitle;
  const desc = meta.description;
  const url = abs(meta.path);
  const ogImage = `${SITE.url}${meta.ogImage}`;
  const ogAlt = `${SITE.name}: ${meta.h1}. ${MESSAGES[locale].ogAlt}`;
  const alternates = LOCALES.filter((l): l is Locale => l !== locale);

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content={site.keywords.join(", ")} />
      <meta name="author" content={SITE.author} />
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow" : "index, follow"}
      />
      <link rel="canonical" href={url} />

      {/* The same page in every language, itself included, as Google asks. */}
      {LOCALES.map((l) => (
        <link
          // Head dedupes by key, so each tag kind needs its own prefix.
          key={`hreflang-${l}`}
          rel="alternate"
          hrefLang={LANG_TAG[l]}
          href={abs(ROUTES_BY_LOCALE[l][page].path)}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={abs(ROUTES_BY_LOCALE[DEFAULT_LOCALE][page].path)}
      />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={SITE.name} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={OG_LOCALE[locale]} />
      {alternates.map((l) => (
        <meta
          key={`og-locale-${l}`}
          property="og:locale:alternate"
          content={OG_LOCALE[l]}
        />
      ))}
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={ogAlt} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="twitter:image:alt" content={ogAlt} />
      <meta name="twitter:site" content={SITE.twitter} />
      <meta name="twitter:creator" content={SITE.twitter} />
    </Head>
  );
};
