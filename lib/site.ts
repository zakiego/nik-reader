import type { Locale } from "~/lib/i18n";

/**
 * Central site metadata used for SEO (titles, Open Graph, Twitter, canonical).
 * The absolute URL is env-driven so it can be set per deployment; the fallback
 * is a sensible default; override with NEXT_PUBLIC_SITE_URL in production.
 */
export const SITE = {
  name: "NIK Reader",
  title: "NIK Reader & Generator · Baca & Cek Detail NIK Online",
  tagline: "Baca & generate NIK Indonesia",
  description:
    "Baca NIK (Nomor Induk Kependudukan) untuk melihat provinsi, kabupaten/kota, kecamatan, jenis kelamin, dan tanggal lahir, atau generate contoh NIK. Gratis, cepat, langsung di browser.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nik.zakiego.com",
  author: "Zakiego",
  authorUrl: "https://zakiego.com",
  resumeUrl: "https://resume.zakiego.com",
  twitter: "@zakiego",
  /** Used for Article structured data (dates the guide content is valid for). */
  datePublished: "2024-01-01",
  dateModified: "2026-12-19",
  keywords: [
    "NIK",
    "cek NIK",
    "cek NIK online",
    "cek NIK KTP",
    "baca NIK",
    "cek tanggal lahir dari NIK",
    "cara membaca NIK",
    "generate NIK",
    "NIK generator",
    "Nomor Induk Kependudukan",
    "arti NIK",
    "KTP",
    "provinsi kabupaten kecamatan",
  ],
} as const;

/** The parts of the site metadata that change with the language. */
export const SITE_COPY: Record<
  Locale,
  { title: string; tagline: string; description: string; keywords: string[] }
> = {
  id: {
    title: SITE.title,
    tagline: SITE.tagline,
    description: SITE.description,
    keywords: [...SITE.keywords],
  },
  en: {
    title: "NIK Reader & Generator · Decode an Indonesian NIK Online",
    tagline: "Read & generate Indonesian NIKs",
    description:
      "Decode an Indonesian NIK (Nomor Induk Kependudukan) to see the province, regency or city, district, gender and birth date, or generate a sample NIK. Free, fast and right in your browser.",
    keywords: [
      "NIK",
      "NIK reader",
      "decode NIK online",
      "Indonesian NIK",
      "KTP number",
      "decode NIK",
      "birth date from NIK",
      "how to read NIK",
      "NIK generator",
      "Nomor Induk Kependudukan",
      "Indonesian ID number",
      "Indonesia region codes",
    ],
  },
};
