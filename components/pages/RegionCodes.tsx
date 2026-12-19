import { useQuery } from "@tanstack/react-query";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Fragment, useEffect, useRef, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "~/components/ui/breadcrumb";
import { Item } from "~/components/ui/item";
import { Skeleton } from "~/components/ui/skeleton";
import { useMessages } from "~/lib/messages";
import { PROVINSI } from "~/lib/provinsi";
import type { RegionLevel } from "~/lib/region";
import { loadRegionLevel } from "~/lib/region-client";

// The province list is tiny, so it ships with the page and lands in the server
// HTML. Deeper levels come from the lazy region chunk.
const TOP: RegionLevel = {
  trail: [],
  children: PROVINSI.map((p) => ({ code: p.idProv, name: p.name })),
};

const hrefFor = (pathname: string, code: string) =>
  code ? { pathname, query: { kode: code } } : { pathname };

/**
 * Browse region codes one level at a time: provinces, then the regencies of
 * one province, then the districts of one regency. The open level lives in
 * `?kode=`, so every level has a link and the back button walks up.
 */
export const RegionCodes = () => {
  const router = useRouter();
  const t = useMessages();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const raw = router.query.kode;
  const code = typeof raw === "string" ? raw : "";

  const query = useQuery({
    queryKey: ["region", "level", code],
    queryFn: () => loadRegionLevel(code),
    enabled: code !== "",
    staleTime: Number.POSITIVE_INFINITY,
  });

  const level = code === "" ? TOP : query.data;

  // After a click, bring the new list into view and move focus to its heading,
  // so keyboard and screen reader users land on the list they just opened.
  const lastCode = useRef(code);
  useEffect(() => {
    if (lastCode.current === code) return;
    lastCode.current = code;
    const heading = headingRef.current;
    if (!heading) return;
    heading.focus({ preventScroll: true });
    if (heading.getBoundingClientRect().top < 0) {
      heading.scrollIntoView({ block: "start" });
    }
  }, [code]);

  // A link like ?kode=6301#630103 (from a NIK result) marks one district and
  // scrolls to it once the list is there.
  const [marked, setMarked] = useState("");
  useEffect(() => {
    if (!level) return;
    const hash = window.location.hash.slice(1);
    if (!level.children.some((c) => c.code === hash)) return;
    setMarked(hash);
    document.getElementById(hash)?.scrollIntoView({ block: "center" });
  }, [level]);

  const trail = level?.trail ?? [];
  const isLeaf = trail.length === 2;
  const notFound = code !== "" && query.isSuccess && !query.data;

  return (
    <section aria-labelledby="region-heading" className="mt-10">
      <Breadcrumb aria-label={t.regionCodes.trailLabel}>
        <BreadcrumbList>
          <BreadcrumbItem>
            {trail.length === 0 && !notFound ? (
              <BreadcrumbPage>Indonesia</BreadcrumbPage>
            ) : (
              <BreadcrumbLink asChild>
                <Link
                  href={hrefFor(router.pathname, "")}
                  shallow
                  scroll={false}
                >
                  Indonesia
                </Link>
              </BreadcrumbLink>
            )}
          </BreadcrumbItem>
          {trail.map((entry, i) => (
            <Fragment key={entry.code}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                {i === trail.length - 1 ? (
                  <BreadcrumbPage>{entry.name}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link
                      href={hrefFor(router.pathname, entry.code)}
                      shallow
                      scroll={false}
                    >
                      {entry.name}
                    </Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>

      <h2
        id="region-heading"
        ref={headingRef}
        tabIndex={-1}
        className="mt-3 scroll-mt-4 text-xl font-semibold tracking-[-0.015em] focus:outline-none sm:text-[1.375rem]"
      >
        {notFound ? t.regionCodes.notFound : t.regionCodes.levels[trail.length]}
        {level && (
          <span className="ml-2 font-normal tabular-nums text-muted-foreground">
            {level.children.length}
          </span>
        )}
      </h2>

      {notFound ? (
        <p className="mt-4 text-muted-foreground">
          {t.regionCodes.notFoundBefore}
          <span className="font-mono text-foreground">{code}</span>
          {t.regionCodes.notFoundAfter}
        </p>
      ) : !level ? (
        <ListSkeleton />
      ) : (
        <ul className="mt-4 divide-y overflow-hidden rounded-2xl border bg-card">
          {level.children.map((entry) => (
            <li
              key={entry.code}
              id={entry.code}
              aria-current={entry.code === marked ? "true" : undefined}
              className="aria-[current=true]:bg-accent"
            >
              {isLeaf ? (
                <Item size="sm" className="rounded-none">
                  <Row code={entry.code} name={entry.name} />
                </Item>
              ) : (
                <Item size="sm" asChild className="rounded-none">
                  <Link
                    href={hrefFor(router.pathname, entry.code)}
                    shallow
                    scroll={false}
                  >
                    <Row code={entry.code} name={entry.name} />
                    <ChevronRightIcon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-transform duration-150 ease-out group-hover/item:translate-x-0.5"
                    />
                  </Link>
                </Item>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

const Row = ({ code, name }: { code: string; name: string }) => (
  <>
    <span
      // Wide enough for this level's codes (2, 4 or 6 digits) and no wider.
      style={{ width: `${code.length + 1}ch` }}
      className="shrink-0 font-mono text-sm tabular-nums text-muted-foreground"
    >
      {code}
    </span>
    <span className="min-w-0 flex-1">{name}</span>
  </>
);

const ListSkeleton = () => (
  <div className="mt-4 divide-y rounded-2xl border bg-card" aria-hidden="true">
    {["w-40", "w-32", "w-48", "w-36", "w-44"].map((width) => (
      <div key={width} className="flex items-center gap-2.5 px-4 py-3">
        <Skeleton className="h-4 w-16 shrink-0" />
        <Skeleton className={`h-4 ${width}`} />
      </div>
    ))}
  </div>
);
