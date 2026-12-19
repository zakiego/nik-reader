import Link from "next/link";
import { JsonLd } from "~/components/JsonLd";
import { Layout } from "~/components/Layout";
import { Seo } from "~/components/Seo";
import { Faq } from "~/components/content/Faq";
import { PageHero } from "~/components/content/PageHero";
import { RegionCodes } from "~/components/pages/RegionCodes";
import { ROUTES_EN, crumbsFor } from "~/lib/routes";
import {
  type Crumb,
  type FaqItem,
  breadcrumbSchema,
  faqSchema,
  graph,
} from "~/lib/structured-data";

const meta = ROUTES_EN.regionCodes;

const CRUMBS: Crumb[] = crumbsFor("en", "regionCodes");

const FAQ: FaqItem[] = [
  {
    q: "What is the region code in a NIK?",
    a: "The region code is the first 6 digits of a NIK: a 2-digit province code, a 2-digit regency or city code, and a 2-digit district code for where the NIK was issued.",
  },
  {
    q: "How do I read a region code?",
    a: "The codes nest. A regency or city code starts with its province code, and a district code starts with its regency or city code. For example, 3204 is Bandung Regency in province 32 (West Java).",
  },
  {
    q: "Why isn't my region on the list?",
    a: "This list uses data for 34 provinces. Newer regions split off later, such as the new provinces in Papua, may not be listed yet. An older NIK keeps the region code it was issued with.",
  },
];

export default function RegionCodesEn() {
  return (
    <>
      <Seo page="regionCodes" />
      <JsonLd data={graph(breadcrumbSchema(CRUMBS), faqSchema(FAQ))} />

      <Layout page="regionCodes" breadcrumbs={CRUMBS}>
        <PageHero
          title={meta.h1}
          lead={
            <>
              Province, regency or city, and district codes in the first 6
              digits of a{" "}
              <Link
                href={ROUTES_EN.guide.path}
                className="underline decoration-muted-foreground/40 underline-offset-4 hover:decoration-foreground"
              >
                NIK
              </Link>
            </>
          }
        />

        <RegionCodes />

        <Faq items={FAQ} />
      </Layout>
    </>
  );
}
