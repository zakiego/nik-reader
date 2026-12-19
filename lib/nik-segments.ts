/**
 * The five parts of a NIK, in order. The explainer, the generator preview and
 * the reader all draw from this list, so a digit range can't drift between
 * them. Their names, per language, live in `~/lib/messages`.
 */
export const SEGMENTS = [
  { key: "provinsi", start: 0, end: 2 },
  { key: "kabupaten", start: 2, end: 4 },
  { key: "kecamatan", start: 4, end: 6 },
  { key: "birthDate", start: 6, end: 12 },
  { key: "urut", start: 12, end: 16 },
] as const;

export type Segment = (typeof SEGMENTS)[number];
export type SegmentKey = Segment["key"];

/** A fictional NIK that decodes fully: Cileunyi, Kab. Bandung, a woman born 5 January 1990. */
export const SAMPLE_NIK = "3204054501900001";

/** "3204054501900001" -> "32 04 05 450190 0001", split by meaning. */
export const splitNik = (nik: string) =>
  SEGMENTS.map((s) => nik.slice(s.start, s.end)).join(" ");
