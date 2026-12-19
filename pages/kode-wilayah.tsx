import Link from "next/link";
import { JsonLd } from "~/components/JsonLd";
import { Layout } from "~/components/Layout";
import { Seo } from "~/components/Seo";
import { Faq } from "~/components/content/Faq";
import { PageHero } from "~/components/content/PageHero";
import { RegionCodes } from "~/components/pages/RegionCodes";
import { ROUTES } from "~/lib/routes";
import {
  type Crumb,
  type FaqItem,
  breadcrumbSchema,
  faqSchema,
  graph,
} from "~/lib/structured-data";

const meta = ROUTES.regionCodes;

const CRUMBS: Crumb[] = [
  { name: "Beranda", path: ROUTES.home.path },
  { name: meta.navLabel, path: meta.path },
];

const FAQ: FaqItem[] = [
  {
    q: "Apa itu kode wilayah di NIK?",
    a: "Kode wilayah adalah 6 digit pertama NIK: 2 digit kode provinsi, 2 digit kode kabupaten/kota, dan 2 digit kode kecamatan tempat NIK diterbitkan.",
  },
  {
    q: "Bagaimana cara membaca kode wilayah?",
    a: "Kode disusun berjenjang. Kode kabupaten/kota diawali kode provinsinya, dan kode kecamatan diawali kode kabupaten/kotanya. Contohnya 3204 adalah Kabupaten Bandung di provinsi 32 (Jawa Barat).",
  },
  {
    q: "Kenapa wilayah saya tidak ada di daftar?",
    a: "Daftar ini memakai data 34 provinsi. Wilayah hasil pemekaran yang lebih baru, seperti provinsi baru di Papua, bisa belum tercantum. NIK lama tetap memakai kode wilayah saat diterbitkan.",
  },
];

export default function KodeWilayah() {
  return (
    <>
      <Seo
        titleFull={meta.seoTitle}
        description={meta.description}
        path={meta.path}
        ogImage={meta.ogImage}
        ogHeading={meta.h1}
      />
      <JsonLd data={graph(breadcrumbSchema(CRUMBS), faqSchema(FAQ))} />

      <Layout currentPath={meta.path} breadcrumbs={CRUMBS}>
        <PageHero
          title={meta.h1}
          lead={
            <>
              Kode provinsi, kabupaten/kota, dan kecamatan di 6 digit pertama{" "}
              <Link
                href={ROUTES.guide.path}
                className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
              >
                NIK
              </Link>
              .
            </>
          }
        />

        <RegionCodes />

        <Faq items={FAQ} />
      </Layout>
    </>
  );
}
