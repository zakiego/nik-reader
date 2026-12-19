import Link from "next/link";
import { JsonLd } from "~/components/JsonLd";
import { Layout } from "~/components/Layout";
import { Seo } from "~/components/Seo";
import { ContentSection } from "~/components/content/ContentSection";
import { Faq } from "~/components/content/Faq";
import { NikAnatomy } from "~/components/content/NikAnatomy";
import { PageHero } from "~/components/content/PageHero";
import { ROUTES_EN, crumbsFor } from "~/lib/routes";
import {
  type Crumb,
  type FaqItem,
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  graph,
} from "~/lib/structured-data";

const meta = ROUTES_EN.guide;

const CRUMBS: Crumb[] = crumbsFor("en", "guide");

const FAQ: FaqItem[] = [
  {
    q: "What does NIK stand for?",
    a: "NIK stands for Nomor Induk Kependudukan, the single identity number every Indonesian resident has. It's printed on the KTP (ID card) and the family card (KK).",
  },
  {
    q: "How many digits does a NIK have?",
    a: "A NIK has 16 digits: a 6-digit region code, a 6-digit birth date and a 4-digit serial number.",
  },
  {
    q: "Is a NIK the same as a family card (KK) number?",
    a: "No. A NIK belongs to one person, while a family card (KK) number stands for a whole household. Both have 16 digits, but they mean different things.",
  },
  {
    q: "Can a NIK change?",
    a: "No. A NIK is given once at registration and lasts a lifetime. It doesn't change even when the owner moves.",
  },
  {
    q: "Is a NIK the same as a KTP number?",
    a: "Yes. The KTP number is just another name for the NIK, the 16 digits printed on the electronic ID card.",
  },
];

export default function HowToReadNik() {
  return (
    <>
      <Seo page="guide" />
      <JsonLd
        data={graph(
          breadcrumbSchema(CRUMBS),
          articleSchema({
            locale: "en",
            title: meta.seoTitle,
            description: meta.description,
            path: meta.path,
            image: meta.ogImage,
          }),
          faqSchema(FAQ),
        )}
      />

      <Layout page="guide" breadcrumbs={CRUMBS}>
        <PageHero
          title={meta.h1}
          lead="What each part of the 16 digits means"
        />

        <ContentSection title="What is a NIK?">
          <p>
            A NIK, or Nomor Induk Kependudukan, is the single identity number of
            every Indonesian resident. It has 16 digits, is given once at
            registration and lasts a lifetime. It's printed on the electronic ID
            card (KTP) and the family card (KK).
          </p>
          <p>
            The 16 digits aren't random. Each group has its own meaning, so a
            NIK can be read to find the region, birth date and gender of its
            owner.
          </p>
        </ContentSection>

        <ContentSection title="How the 16 digits are built">
          <p>In short, a NIK splits into these parts:</p>
          <NikAnatomy />
        </ContentSection>

        <ContentSection title="1. Region code (digits 1-6)">
          <p>
            The first six digits are the code of the region where the NIK was
            issued, following Indonesia's administrative regions:
          </p>
          <ul>
            <li>Digits 1-2: province code.</li>
            <li>Digits 3-4: regency or city code.</li>
            <li>Digits 5-6: district (kecamatan) code.</li>
          </ul>
          <p>
            The code shows where the KTP was made, which is usually where the
            owner lived at the time. So it's the place of registration, not a
            home address.
          </p>
          <p>
            See every code in the{" "}
            <Link href={ROUTES_EN.regionCodes.path}>region code list</Link>.
          </p>
        </ContentSection>

        <ContentSection title="2. Birth date & gender (digits 7-12)">
          <p>
            The next six digits are the birth date as day, month, year (DDMMYY).
            The gender is stored here too:
          </p>
          <ul>
            <li>Men: the day is written as it is (01-31).</li>
            <li>Women: the day has 40 added (41-71).</li>
          </ul>
          <p>
            Learn more on the{" "}
            <Link href={ROUTES_EN.birthDate.path}>birth date from a NIK</Link>{" "}
            page.
          </p>
        </ContentSection>

        <ContentSection title="3. Serial number (digits 13-16)">
          <p>
            The last four digits are a registration serial number assigned by
            the system. It tells apart two people who happen to share a region
            code and birth date. Because the system assigns it, these four
            digits follow no pattern and can't be guessed.
          </p>
        </ContentSection>

        <ContentSection title="What a NIK doesn't contain">
          <p>
            Even though you can read it, a NIK holds no personal details. From
            the number alone you can't find the owner's name, full address,
            phone number or family data. Matching a NIK to an official identity
            can only be done through Dukcapil, Indonesia's civil registry.
          </p>
          <p>
            Got the structure? Try to{" "}
            <Link href={ROUTES_EN.home.path}>read a NIK</Link> or{" "}
            <Link href={ROUTES_EN.generator.path}>make a sample NIK</Link>{" "}
            yourself.
          </p>
        </ContentSection>

        <Faq items={FAQ} />
      </Layout>
    </>
  );
}
