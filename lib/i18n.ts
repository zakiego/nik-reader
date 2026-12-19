/**
 * The site ships in two languages. Indonesian lives at the root, English under
 * /en. Each language is its own static page (no Next `i18n` config), so nothing
 * here needs the Worker: the locale is read from the page's own path.
 */
export const LOCALES = ["id", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "id";

export const localeFromPath = (path: string): Locale =>
  path === "/en" || path.startsWith("/en/") ? "en" : "id";

/** Values for `<html lang>`, `hreflang` and JSON-LD `inLanguage`. */
export const LANG_TAG: Record<Locale, string> = { id: "id", en: "en" };

/** Values for `og:locale`. */
export const OG_LOCALE: Record<Locale, string> = { id: "id_ID", en: "en_US" };
