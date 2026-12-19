import { GlobeIcon, LanguagesIcon, MenuIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { BrandMark } from "~/components/site/BrandMark";
import { ThemeToggle } from "~/components/site/ThemeToggle";
import { Button } from "~/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import { LANG_TAG } from "~/lib/i18n";
import { useLocale, useMessages } from "~/lib/messages";
import { ROUTES_BY_LOCALE, type RouteKey, routeList } from "~/lib/routes";
import { SITE } from "~/lib/site";

/** The same page in the other language, with the tool's input kept. */
const useLanguageSwitch = (page: RouteKey) => {
  const router = useRouter();
  const locale = useLocale();
  const other = locale === "en" ? "id" : "en";
  const { otherLanguage } = useMessages();
  // The hash marks an entry on the region code list. It only exists in the
  // browser, so it's read after mount to keep the server markup the same.
  const [hash, setHash] = useState("");
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-read on every navigation, which asPath tracks
  useEffect(() => {
    setHash(window.location.hash.slice(1));
  }, [router.asPath]);
  return {
    href: {
      pathname: ROUTES_BY_LOCALE[other][page].path,
      query: router.query,
      hash: hash || undefined,
    },
    lang: LANG_TAG[other],
    ...otherLanguage,
  };
};

export const Navbar = ({ page }: { page: RouteKey }) => {
  const locale = useLocale();
  const t = useMessages();
  const routes = routeList(locale);
  const language = useLanguageSwitch(page);

  return (
    <header className="flex h-16 items-center justify-between gap-4">
      <Link
        href={ROUTES_BY_LOCALE[locale].home.path}
        className="focus-ring -m-1 flex items-center gap-2.5 rounded-lg p-1"
        aria-label={t.layout.homeLabel}
      >
        <BrandMark />
        <span className="whitespace-nowrap text-[0.9375rem] font-semibold tracking-tight">
          NIK Reader
        </span>
      </Link>

      <nav
        aria-label={t.layout.mainNav}
        // From md up: the five links, language, zakiego.com and theme need
        // about 640px, more than sm leaves.
        className="hidden items-center gap-1 md:flex"
      >
        <ul className="flex items-center gap-0.5">
          {routes.map((route) => (
            <li key={route.path}>
              <Button variant="nav" size="sm" asChild>
                <Link
                  href={route.path}
                  aria-current={route.key === page ? "page" : undefined}
                >
                  {route.navShort}
                </Link>
              </Button>
            </li>
          ))}
        </ul>
        {/* The icon sets it apart from the page links, so "EN" doesn't read
            as a sixth page. */}
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="ml-1 gap-1.5 px-2 font-normal text-muted-foreground"
        >
          <Link
            href={language.href}
            hrefLang={language.lang}
            lang={language.lang}
            aria-label={`${language.short}, ${language.name}`}
          >
            <LanguagesIcon aria-hidden="true" />
            {language.short}
          </Link>
        </Button>
        <Button
          variant="ghost"
          size="icon"
          asChild
          className="text-muted-foreground"
        >
          <a
            href={SITE.authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.layout.visitAuthor}
            title="zakiego.com"
            data-umami-event="zakiego-click"
            data-umami-event-location="navbar"
          >
            <GlobeIcon aria-hidden="true" />
          </a>
        </Button>
        <ThemeToggle />
      </nav>

      <div className="-mr-2 flex items-center gap-1 md:hidden">
        <ThemeToggle className="size-11" />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label={t.layout.openMenu}
            >
              <MenuIcon aria-hidden="true" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={4} className="w-56">
            <DropdownMenuGroup>
              {routes.map((route) => (
                <DropdownMenuItem key={route.path} asChild>
                  <Link
                    href={route.path}
                    aria-current={route.key === page ? "page" : undefined}
                    className="aria-[current=page]:font-medium"
                  >
                    {route.navLabel}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem asChild>
                <Link
                  href={language.href}
                  hrefLang={language.lang}
                  lang={language.lang}
                >
                  <LanguagesIcon aria-hidden="true" />
                  {language.name}
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <a
                  href={SITE.authorUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-umami-event="zakiego-click"
                  data-umami-event-location="navbar"
                >
                  <GlobeIcon aria-hidden="true" />
                  zakiego.com
                </a>
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
