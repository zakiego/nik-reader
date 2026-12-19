import { useRouter } from "next/router";
import { type Locale, localeFromPath } from "~/lib/i18n";
import { ROUTES_BY_LOCALE } from "~/lib/routes";

/**
 * Interface copy shared by every page, per language. Page prose lives in the
 * page files themselves (pages/ and pages/en/), since it reads differently in
 * each language rather than line for line.
 */

type RegionLevelCopy = {
  label: string;
  placeholder: string;
  search: string;
  loading: string;
  empty: string;
  loadError: string;
};

const id = {
  /** The language the switch in the header points to. */
  otherLanguage: { short: "EN", name: "English" },
  layout: {
    skipToContent: "Langsung ke isi",
    homeLabel: "NIK Reader, beranda",
    mainNav: "Utama",
    openMenu: "Buka menu",
    visitAuthor: "Kunjungi zakiego.com",
    siteMap: "Peta situs",
    privacyNote: "NIK tidak disimpan.",
    moreTools: "Alat lainnya",
    relatedPages: "Halaman terkait",
    faqTitle: "Pertanyaan yang sering ditanyakan",
  },
  tool: {
    modeLabel: "Mode NIK",
    read: "Baca NIK",
    generate: "Generator",
  },
  segments: {
    provinsi: { name: "Provinsi", hint: "provinsi" },
    kabupaten: { name: "Kabupaten/kota", hint: "kabupaten/kota" },
    kecamatan: { name: "Kecamatan", hint: "kecamatan" },
    birthDate: { name: "Tanggal lahir", hint: "tanggal lahir" },
    urut: { name: "Nomor urut", hint: "nomor urut" },
  },
  anatomy: {
    provinsi: "Provinsi tempat NIK dibuat.",
    kabupaten: "Kabupaten atau kota.",
    kecamatan: "Kecamatan di kabupaten/kota itu.",
    birthDate:
      "Format DDMMYY. Perempuan: tanggal ditambah 40 (45 = tanggal 5).",
    urut: "Nomor urut pendaftaran. Tidak bisa ditebak.",
    sample: "Contoh fiktif.",
  },
  ogAlt: "Contoh 16 digit NIK yang dibagi per bagian.",
  gender: { L: "Laki-laki", P: "Perempuan" },
  read: {
    /** date-fns pattern for the birth date row. */
    dateFormat: "d MMMM yyyy",
    placeholder: "16 digit NIK",
    clear: "Hapus NIK",
    invalid: "NIK harus 16 digit.",
    submit: "Baca NIK",
    reading: "Membaca…",
    srReading: "Membaca NIK…",
    srDone: (nik: string) => `Hasil untuk NIK ${nik} sudah tampil.`,
    srFailed: "Gagal membaca NIK.",
    result: "Hasil",
    loadFailed: "Gagal memuat data wilayah",
    loadFailedHint: "Cek koneksi, lalu coba lagi.",
    retry: "Coba lagi",
    rows: {
      provinsi: "Provinsi",
      kabupaten: "Kabupaten/Kota",
      kecamatan: "Kecamatan",
      gender: "Jenis kelamin",
      birthDate: "Tanggal lahir",
      urut: "Nomor urut",
    },
    unknown: "Tidak dikenal",
    invalidValue: "Tidak valid",
    age: (years: number) => `${years} tahun`,
    otherCentury: (year: number) => `Bisa juga ${year}.`,
    digits: "Digit ",
    copy: "Salin hasil",
    copied: "Tersalin",
    copyFailed: "Gagal menyalin. Teks sudah dipilih, salin manual.",
    srCopied: "Hasil tersalin.",
  },
  predict: {
    result: "Hasil",
    shuffle: "Acak",
    copy: "Salin",
    copied: "Tersalin",
    copyFailed: "Gagal menyalin",
    srCopied: (digits: string) => `${digits} tersalin.`,
    srCopyFailed: "Gagal menyalin.",
    lastDigits: "4 digit terakhir tidak bisa ditebak.",
    preview: (parts: string) => `Pratinjau NIK: ${parts}.`,
    unguessable: (hint: string) => `${hint} tidak bisa ditebak`,
    notPicked: (hint: string) => `${hint} belum dipilih`,
    pickProvinsiFirst: "Pilih provinsi dulu.",
    pickKabupatenFirst: "Pilih kabupaten/kota dulu.",
    gender: "Jenis kelamin",
    birthDate: "Tanggal lahir",
  },
  levels: {
    provinsi: {
      label: "Provinsi",
      placeholder: "Pilih provinsi",
      search: "Cari provinsi…",
      loading: "Memuat daftar provinsi",
      empty: "Provinsi tidak ditemukan.",
      loadError: "Daftar provinsi gagal dimuat.",
    },
    kabupaten: {
      label: "Kabupaten/Kota",
      placeholder: "Pilih kabupaten/kota",
      search: "Cari kabupaten/kota…",
      loading: "Memuat daftar kabupaten/kota",
      empty: "Kabupaten/Kota tidak ditemukan.",
      loadError: "Daftar kabupaten/kota gagal dimuat.",
    },
    kecamatan: {
      label: "Kecamatan",
      placeholder: "Pilih kecamatan",
      search: "Cari kecamatan…",
      loading: "Memuat daftar kecamatan",
      empty: "Kecamatan tidak ditemukan.",
      loadError: "Daftar kecamatan gagal dimuat.",
    },
  } satisfies Record<string, RegionLevelCopy>,
  combobox: { loading: "Memuat…", retry: "Coba lagi" },
  theme: {
    label: "Tema",
    light: "Terang",
    dark: "Gelap",
    system: "Sistem",
  },
  regionCodes: {
    levels: ["Provinsi", "Kabupaten/kota", "Kecamatan"],
    trailLabel: "Wilayah",
    notFound: "Kode tidak ditemukan",
    notFoundBefore: "Tidak ada provinsi atau kabupaten/kota dengan kode ",
    notFoundAfter: ".",
  },
  openToWork: {
    reopen: "Kenalan dengan Zaki",
    title: "Hi, aku Zaki",
    before: "Aku lagi ",
    highlight: "open to work",
    after:
      ". Kalau tim kamu butuh orang buat bikin web, aku siap bantu. Yuk ngobrol, siapa tahu cocok",
    later: "Nanti aja",
    cta: "Kenalan yuk",
  },
};

export type Messages = typeof id;

const en: Messages = {
  otherLanguage: { short: "ID", name: "Bahasa Indonesia" },
  layout: {
    skipToContent: "Skip to content",
    homeLabel: "NIK Reader, home",
    mainNav: "Main",
    openMenu: "Open menu",
    visitAuthor: "Visit zakiego.com",
    siteMap: "Site map",
    privacyNote: "Your NIK is never stored",
    moreTools: "More tools",
    relatedPages: "Related pages",
    faqTitle: "Frequently asked questions",
  },
  tool: {
    modeLabel: "NIK mode",
    read: "Read NIK",
    generate: "Generator",
  },
  segments: {
    provinsi: { name: "Province", hint: "province" },
    kabupaten: { name: "Regency/city", hint: "regency/city" },
    kecamatan: { name: "District", hint: "district" },
    birthDate: { name: "Birth date", hint: "birth date" },
    urut: { name: "Serial number", hint: "serial number" },
  },
  anatomy: {
    provinsi: "Province where the NIK was issued",
    kabupaten: "Regency or city",
    kecamatan: "District within that regency or city",
    birthDate: "Day, month and year (DDMMYY) with 40 added to a woman's day",
    urut: "Assigned at registration and can't be guessed",
    sample: "Fictional example",
  },
  ogAlt: "A sample 16-digit NIK split into its parts.",
  gender: { L: "Male", P: "Female" },
  read: {
    dateFormat: "MMMM d, yyyy",
    placeholder: "16-digit NIK",
    clear: "Clear NIK",
    invalid: "A NIK has 16 digits.",
    submit: "Read NIK",
    reading: "Reading…",
    srReading: "Reading the NIK…",
    srDone: (nik: string) => `Showing the result for NIK ${nik}.`,
    srFailed: "Couldn't read the NIK.",
    result: "Result",
    loadFailed: "Couldn't load the region data",
    loadFailedHint: "Check your connection, then try again.",
    retry: "Try again",
    rows: {
      provinsi: "Province",
      kabupaten: "Regency/City",
      kecamatan: "District",
      gender: "Gender",
      birthDate: "Birth date",
      urut: "Serial number",
    },
    unknown: "Unknown",
    invalidValue: "Invalid",
    age: (years: number) => (years === 1 ? "1 year old" : `${years} years old`),
    otherCentury: (year: number) => `Could also be ${year}.`,
    digits: "Digits ",
    copy: "Copy result",
    copied: "Copied",
    copyFailed: "Couldn't copy. The text is selected, so copy it by hand.",
    srCopied: "Result copied.",
  },
  predict: {
    result: "Result",
    shuffle: "Shuffle",
    copy: "Copy",
    copied: "Copied",
    copyFailed: "Copy failed",
    srCopied: (digits: string) => `${digits} copied.`,
    srCopyFailed: "Copy failed.",
    lastDigits: "The last 4 digits can't be guessed",
    preview: (parts: string) => `NIK preview: ${parts}.`,
    unguessable: (hint: string) => `${hint} can't be guessed`,
    notPicked: (hint: string) => `${hint} not picked yet`,
    pickProvinsiFirst: "Pick a province first.",
    pickKabupatenFirst: "Pick a regency or city first.",
    gender: "Gender",
    birthDate: "Birth date",
  },
  levels: {
    provinsi: {
      label: "Province",
      placeholder: "Pick a province",
      search: "Search provinces…",
      loading: "Loading provinces",
      empty: "No province found.",
      loadError: "Couldn't load the provinces.",
    },
    kabupaten: {
      label: "Regency/City",
      placeholder: "Pick a regency or city",
      search: "Search regencies and cities…",
      loading: "Loading regencies and cities",
      empty: "No regency or city found.",
      loadError: "Couldn't load the regencies and cities.",
    },
    kecamatan: {
      label: "District",
      placeholder: "Pick a district",
      search: "Search districts…",
      loading: "Loading districts",
      empty: "No district found.",
      loadError: "Couldn't load the districts.",
    },
  },
  combobox: { loading: "Loading…", retry: "Try again" },
  theme: {
    label: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
  },
  regionCodes: {
    levels: ["Provinces", "Regencies and cities", "Districts"],
    trailLabel: "Regions",
    notFound: "Code not found",
    notFoundBefore: "No province, regency or city has the code ",
    notFoundAfter: ".",
  },
  openToWork: {
    reopen: "Say hi to Zaki",
    title: "Hi, I'm Zaki",
    before: "I'm ",
    highlight: "open to work",
    after:
      ". If your team needs someone to build for the web, I'd love to help. Let's talk and see if we're a fit",
    later: "Maybe later",
    cta: "Let's talk",
  },
};

export const MESSAGES: Record<Locale, Messages> = { id, en };

/** The locale of the page being rendered, known at build time too. */
export const useLocale = (): Locale => localeFromPath(useRouter().pathname);

/** Interface copy in the current page's language. */
export const useMessages = (): Messages => MESSAGES[useLocale()];

/** The routes in the current page's language. */
export const useRoutes = () => ROUTES_BY_LOCALE[useLocale()];
