import Link from "next/link";
import { BrandMark } from "~/components/site/BrandMark";
import { Separator } from "~/components/ui/separator";
import { useLocale, useMessages } from "~/lib/messages";
import { ROUTES_BY_LOCALE, routeList } from "~/lib/routes";
import { SITE } from "~/lib/site";

const linkClass =
  "focus-ring rounded-sm text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline";

export const Footer = () => {
  const year = new Date().getFullYear();
  const locale = useLocale();
  const t = useMessages();

  return (
    <footer className="mt-20 pb-10">
      <Separator />
      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:justify-between">
        <div className="flex max-w-xs flex-col gap-3">
          <Link
            href={ROUTES_BY_LOCALE[locale].home.path}
            className="focus-ring flex w-fit items-center gap-2.5 rounded-lg"
            aria-label={t.layout.homeLabel}
          >
            <BrandMark className="size-7" />
            <span className="text-sm font-semibold">NIK Reader</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            {t.layout.privacyNote}
          </p>
        </div>

        <nav aria-label={t.layout.siteMap}>
          <ul className="flex flex-col gap-2.5">
            {routeList(locale).map((route) => (
              <li key={route.path}>
                <Link href={route.path} className={linkClass}>
                  {route.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* The year comes from the build; a visitor's clock may disagree. */}
      <p
        className="mt-10 text-xs text-muted-foreground"
        suppressHydrationWarning
      >
        © {year}{" "}
        <a
          href={SITE.authorUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-umami-event="zakiego-click"
          data-umami-event-location="footer"
          className="focus-ring rounded-sm underline decoration-muted-foreground/40 underline-offset-4 transition-colors hover:text-foreground"
        >
          {SITE.author}
        </a>
      </p>
    </footer>
  );
};
