import {
  type DocumentProps,
  Head,
  Html,
  Main,
  NextScript,
} from "next/document";
import { UMAMI_BEFORE_SEND } from "~/lib/analytics";
import { LANG_TAG, localeFromPath } from "~/lib/i18n";
import { THEME_COLOR_SCRIPT } from "~/lib/theme";

export default function Document(props: DocumentProps) {
  // The page path is known at build time, so each static page gets its own lang.
  const lang = LANG_TAG[localeFromPath(props.__NEXT_DATA__.page)];

  return (
    <Html lang={lang}>
      <Head>
        {/* Keep long numeric strings (like a NIK) from being auto-linked as phone numbers on iOS */}
        <meta name="format-detection" content="telephone=no" />
        <meta name="color-scheme" content="light dark" />
        {/* The browser bar matches --background. Light by default; this runs
            before paint so a stored dark (or system-dark) pick is right from
            the first frame. ThemeToggle keeps it in sync after that. */}
        <meta name="theme-color" content="#fafaf9" />
        <script
          data-cfasync="false"
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a static string, no user input
          dangerouslySetInnerHTML={{ __html: THEME_COLOR_SCRIPT }}
        />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {/* Self-hosted Umami; data-domains keeps localhost and preview deploys out,
            data-exclude-search drops the query string (the tools keep their input
            there, so it would leak a partial NIK and log a page view per keystroke),
            and data-before-send strips anything shaped like a NIK from every payload */}
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a static string from lib/analytics, no user input
          dangerouslySetInnerHTML={{ __html: UMAMI_BEFORE_SEND }}
        />
        <script
          defer
          src="https://umami.zakiego.com/stats.js"
          data-website-id="c258ac23-6815-47db-8e01-0dd1e8bd6e10"
          data-domains="nik.zakiego.com"
          data-exclude-search="true"
          data-before-send="umamiBeforeSend"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
