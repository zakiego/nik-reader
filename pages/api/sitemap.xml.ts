import { DEFAULT_LOCALE, LANG_TAG, LOCALES } from "~/lib/i18n";
import { ALL_ROUTES, ROUTES_BY_LOCALE, type RouteMeta } from "~/lib/routes";
import { SITE } from "~/lib/site";
import { abs } from "~/lib/structured-data";

/**
 * Serves /sitemap.xml (rewritten to this route in next.config.js). Built from
 * the central route registry so new pages appear automatically and the URLs
 * match the canonical form (SITE.url + path, no trailing slash except root).
 * Each URL lists its other-language versions, matching the page's hreflang.
 */
export const config = {
  runtime: "edge",
};

const alternates = (route: RouteMeta) =>
  [
    ...LOCALES.map(
      (locale) =>
        `    <xhtml:link rel="alternate" hreflang="${
          LANG_TAG[locale]
        }" href="${abs(ROUTES_BY_LOCALE[locale][route.key].path)}"/>`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(
      ROUTES_BY_LOCALE[DEFAULT_LOCALE][route.key].path,
    )}"/>`,
  ].join("\n");

function generateSiteMap() {
  const urls = ALL_ROUTES.map(
    (route) => `  <url>
    <loc>${abs(route.path)}</loc>
${alternates(route)}
    <lastmod>${SITE.dateModified}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority.toFixed(1)}</priority>
  </url>`,
  ).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`;
}

export default function handler() {
  return new Response(generateSiteMap(), {
    headers: {
      "content-type": "text/xml; charset=utf-8",
      "cache-control": "public, s-maxage=86400, stale-while-revalidate=43200",
    },
  });
}
