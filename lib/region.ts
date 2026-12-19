import { KABUPATEN } from "~/lib/kabupaten";
import { KECAMATAN } from "~/lib/kecamatan";
import { PROVINSI } from "~/lib/provinsi";

/**
 * Single source of truth for looking up Indonesian administrative regions.
 *
 * This module imports the large region datasets (~565 KB) and is intended to be
 * used *server-side only* (tRPC routers / API routes). Do not import it from
 * client components, since that would ship the full datasets to the browser.
 *
 * Lookups are backed by maps built once at module load, so both the point
 * lookups (`find*`) and the cascading lists (`list*`) are O(1).
 */

/** Index a list by one of its string keys (lodash-free, Workers-safe). */
const keyBy = <T, K extends keyof T>(items: readonly T[], key: K) => {
  const out: Record<string, T> = {};
  for (const item of items) out[String(item[key])] = item;
  return out;
};

/** Bucket a list by one of its string keys (lodash-free, Workers-safe). */
const groupBy = <T, K extends keyof T>(items: readonly T[], key: K) => {
  const out: Record<string, T[]> = {};
  for (const item of items) {
    const bucket = String(item[key]);
    if (!out[bucket]) {
      out[bucket] = [];
    }
    out[bucket].push(item);
  }
  return out;
};

const provinsiById = keyBy(PROVINSI, "idProv");
const kabupatenById = keyBy(KABUPATEN, "idKab");
const kecamatanById = keyBy(KECAMATAN, "idKec");

const kabupatenByProv = groupBy(KABUPATEN, "idProv");
const kecamatanByKab = groupBy(KECAMATAN, "idKab");

export const findProvinsi = (idProv: string) => provinsiById[idProv] ?? null;
export const findKabupaten = (idKab: string) => kabupatenById[idKab] ?? null;
export const findKecamatan = (idKec: string) => kecamatanById[idKec] ?? null;

export const listProvinsi = () => PROVINSI;
export const listKabupaten = (idProv: string) => kabupatenByProv[idProv] ?? [];
export const listKecamatan = (idKab: string) => kecamatanByKab[idKab] ?? [];

export type RegionEntry = { code: string; name: string };

/**
 * One step of the region code browser: the regions above `code` (the trail)
 * and the regions directly under it. An empty code is the top, the provinces.
 * Returns null for a code that isn't a known province or regency.
 */
export type RegionLevel = {
  trail: RegionEntry[];
  children: RegionEntry[];
};

export const getRegionLevel = (code: string): RegionLevel | null => {
  if (code === "") {
    return {
      trail: [],
      children: PROVINSI.map((p) => ({ code: p.idProv, name: p.name })),
    };
  }

  if (/^\d{2}$/.test(code)) {
    const provinsi = findProvinsi(code);
    if (!provinsi) return null;
    return {
      trail: [{ code, name: provinsi.name }],
      children: listKabupaten(code).map((k) => ({
        code: k.idKab,
        name: k.name,
      })),
    };
  }

  if (/^\d{4}$/.test(code)) {
    const kabupaten = findKabupaten(code);
    const provinsi = kabupaten && findProvinsi(kabupaten.idProv);
    if (!kabupaten || !provinsi) return null;
    return {
      trail: [
        { code: provinsi.idProv, name: provinsi.name },
        { code, name: kabupaten.name },
      ],
      // District names come in mixed case; the other levels are upper case.
      children: listKecamatan(code).map((k) => ({
        code: k.idKec,
        name: k.name.toUpperCase(),
      })),
    };
  }

  return null;
};
