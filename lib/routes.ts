/**
 * Central registry of the site's indexable pages, per language. Drives the
 * sitemap, the internal "related pages" links, breadcrumbs, the language
 * switch and per-page SEO metadata, so every surface stays in sync from a
 * single source of truth.
 */
import type { Locale } from "~/lib/i18n";

export type IconKey = "search" | "calendar" | "generate" | "book" | "map";

export type RouteKey =
  | "home"
  | "birthDate"
  | "generator"
  | "guide"
  | "regionCodes";

export interface RouteMeta {
  key: RouteKey;
  /** Path portion of the URL, e.g. "/" or "/en/nik-generator". */
  path: string;
  /** Full <title> tag content (site name already included where wanted). */
  seoTitle: string;
  /** Visible page heading (exactly one <h1> per page). */
  h1: string;
  /** Meta description + Open Graph description. */
  description: string;
  /** Short label used for internal links and breadcrumbs. */
  navLabel: string;
  /** Compact label used in the header and footer navigation. */
  navShort: string;
  /** One-line blurb shown on related-page cards. */
  navBlurb: string;
  /** Icon shown next to related-page links (resolved in the UI layer). */
  iconKey: IconKey;
  /** Open Graph card, built by scripts/og/generate.sh. */
  ogImage: string;
  /** Sitemap hints. */
  priority: number;
  changefreq: "daily" | "weekly" | "monthly";
}

type Copy = Pick<
  RouteMeta,
  "path" | "seoTitle" | "h1" | "description" | "navLabel" | "navShort"
> & { navBlurb: string; ogImage: string };

/** What every language shares for a page. */
const SHARED: Record<
  RouteKey,
  Pick<RouteMeta, "iconKey" | "priority" | "changefreq">
> = {
  home: { iconKey: "search", priority: 1.0, changefreq: "weekly" },
  birthDate: { iconKey: "calendar", priority: 0.9, changefreq: "weekly" },
  generator: { iconKey: "generate", priority: 0.8, changefreq: "weekly" },
  guide: { iconKey: "book", priority: 0.7, changefreq: "monthly" },
  regionCodes: { iconKey: "map", priority: 0.7, changefreq: "monthly" },
};

const COPY: Record<Locale, Record<RouteKey, Copy>> = {
  id: {
    home: {
      path: "/",
      seoTitle: "Cek NIK Online: Baca & Cek Detail NIK KTP | NIK Reader",
      h1: "Baca dan Periksa NIK",
      description:
        "Cek NIK online gratis. Baca 16 digit NIK KTP untuk melihat provinsi, kabupaten/kota, kecamatan, jenis kelamin, dan tanggal lahir langsung di browser.",
      navLabel: "Baca & Periksa NIK",
      navShort: "Cek NIK",
      navBlurb: "Baca & cek detail dari 16 digit NIK KTP.",
      ogImage: "/og/home.png",
    },
    birthDate: {
      path: "/cek-tanggal-lahir-dari-nik",
      seoTitle: "Cek Tanggal Lahir dari NIK Online (Laki-laki & Perempuan)",
      h1: "Membaca Tanggal Lahir dari NIK",
      description:
        "Cara cek tanggal lahir dari NIK online. Baca tanggal lahir dari 16 digit NIK KTP, termasuk aturan +40 untuk perempuan. Gratis dan langsung di browser.",
      navLabel: "Tanggal Lahir dari NIK",
      navShort: "Tanggal lahir",
      navBlurb: "Lihat tanggal lahir dari NIK, termasuk aturan perempuan.",
      ogImage: "/og/tanggal-lahir.png",
    },
    generator: {
      path: "/nik-generator",
      seoTitle: "NIK Generator: Buat Contoh NIK & KTP Online Gratis",
      h1: "Generator NIK",
      description:
        "NIK generator online untuk membuat contoh NIK dan KTP dummy. Buat NIK acak untuk keperluan testing dan edukasi. Bukan data asli, gratis, tanpa disimpan.",
      navLabel: "Generator NIK",
      navShort: "Generator",
      navBlurb: "Buat contoh NIK acak untuk testing & edukasi.",
      ogImage: "/og/generator.png",
    },
    guide: {
      path: "/cara-membaca-nik",
      seoTitle: "Cara Membaca NIK: Arti 16 Digit Nomor Induk Kependudukan",
      h1: "Panduan Membaca NIK",
      description:
        "Panduan lengkap cara membaca NIK. Pahami arti 16 digit Nomor Induk Kependudukan: kode wilayah, tanggal lahir, jenis kelamin, dan nomor urut.",
      navLabel: "Panduan Membaca NIK",
      navShort: "Panduan",
      navBlurb: "Arti tiap bagian dari 16 digit NIK.",
      ogImage: "/og/panduan.png",
    },
    regionCodes: {
      path: "/kode-wilayah",
      seoTitle: "Daftar Kode Wilayah: Provinsi, Kabupaten/Kota & Kecamatan",
      h1: "Daftar Kode Wilayah",
      description:
        "Daftar kode wilayah Indonesia yang dipakai di NIK: kode provinsi, kabupaten/kota, dan kecamatan. Pilih provinsi untuk melihat kode di bawahnya.",
      navLabel: "Daftar Kode Wilayah",
      navShort: "Wilayah",
      navBlurb: "Kode provinsi, kabupaten/kota, dan kecamatan.",
      ogImage: "/og/kode-wilayah.png",
    },
  },
  en: {
    home: {
      path: "/en",
      seoTitle: "NIK Reader: Decode an Indonesian NIK Online",
      h1: "Read a NIK",
      description:
        "Free online NIK reader. Decode a 16-digit Indonesian NIK (KTP number) into province, regency or city, district, gender and birth date, right in your browser.",
      navLabel: "Read a NIK",
      navShort: "Read NIK",
      navBlurb: "Decode the details in a 16-digit NIK",
      ogImage: "/og/en/home.png",
    },
    birthDate: {
      path: "/en/birth-date-from-nik",
      seoTitle: "Find the Birth Date in a NIK Online (Male & Female)",
      h1: "Reading the birth date in a NIK",
      description:
        "How to find the birth date in an Indonesian NIK. Read it from the 16 digits, including the +40 rule for women. Free and right in your browser.",
      navLabel: "Birth date from a NIK",
      navShort: "Birth date",
      navBlurb: "The birth date in a NIK and the rule for women",
      ogImage: "/og/en/birth-date.png",
    },
    generator: {
      path: "/en/nik-generator",
      seoTitle: "NIK Generator: Create Sample Indonesian NIKs Online for Free",
      h1: "NIK generator",
      description:
        "Online NIK generator for sample Indonesian NIK and KTP numbers. Build a random NIK for testing and learning. Not real data, free, and nothing is stored.",
      navLabel: "NIK generator",
      navShort: "Generator",
      navBlurb: "A random sample NIK for testing and learning",
      ogImage: "/og/en/generator.png",
    },
    guide: {
      path: "/en/how-to-read-nik",
      seoTitle: "How to Read a NIK: What the 16 Digits Mean",
      h1: "How to read a NIK",
      description:
        "A complete guide to reading a NIK. Learn what the 16 digits of Indonesia's Nomor Induk Kependudukan mean: region code, birth date, gender and serial number.",
      navLabel: "How to read a NIK",
      navShort: "Guide",
      navBlurb: "What each part of the 16 digits means",
      ogImage: "/og/en/guide.png",
    },
    regionCodes: {
      path: "/en/region-codes",
      seoTitle: "Indonesian Region Codes: Provinces, Regencies & Districts",
      h1: "Region codes",
      description:
        "Indonesian region codes used in a NIK: province, regency or city, and district codes. Pick a province to see the codes under it.",
      navLabel: "Region codes",
      navShort: "Regions",
      navBlurb: "Province, regency or city, and district codes",
      ogImage: "/og/en/region-codes.png",
    },
  },
};

const build = (locale: Locale) =>
  Object.fromEntries(
    (Object.keys(SHARED) as RouteKey[]).map((key) => [
      key,
      { key, ...SHARED[key], ...COPY[locale][key] },
    ]),
  ) as Record<RouteKey, RouteMeta>;

export const ROUTES_BY_LOCALE: Record<Locale, Record<RouteKey, RouteMeta>> = {
  id: build("id"),
  en: build("en"),
};

/** Indonesian routes, the default language. */
export const ROUTES = ROUTES_BY_LOCALE.id;
export const ROUTES_EN = ROUTES_BY_LOCALE.en;

export const routeList = (locale: Locale): RouteMeta[] =>
  Object.values(ROUTES_BY_LOCALE[locale]);

/** Every page in every language, for the sitemap. */
export const ALL_ROUTES: RouteMeta[] = [...routeList("id"), ...routeList("en")];

const HOME_CRUMB: Record<Locale, string> = { id: "Beranda", en: "Home" };

/** Home, then the page: the trail every sub-page shows and marks up. */
export const crumbsFor = (locale: Locale, key: RouteKey) => {
  const routes = ROUTES_BY_LOCALE[locale];
  return [
    { name: HOME_CRUMB[locale], path: routes.home.path },
    { name: routes[key].navLabel, path: routes[key].path },
  ];
};
