import Link from "next/link";
import { JsonLd } from "~/components/JsonLd";
import { Layout } from "~/components/Layout";
import { NikTool } from "~/components/NikTool";
import { Seo } from "~/components/Seo";
import { ContentSection } from "~/components/content/ContentSection";
import { Faq } from "~/components/content/Faq";
import { NikAnatomy } from "~/components/content/NikAnatomy";
import { PageHero } from "~/components/content/PageHero";
import { ROUTES_EN } from "~/lib/routes";
import {
  type FaqItem,
  authorSchema,
  faqSchema,
  graph,
  webApplicationSchema,
  websiteSchema,
} from "~/lib/structured-data";

const meta = ROUTES_EN.home;

const FAQ: FaqItem[] = [
  {
    q: "How do I read a NIK online?",
    a: "Type or paste the 16-digit NIK into the field above. As soon as the 16th digit is in, the province, regency or city, district, gender and birth date appear. Everything runs in your browser.",
  },
  {
    q: "Is NIK Reader free?",
    a: "Yes, completely free and with no sign-up. Read as many NIKs as you like.",
  },
  {
    q: "Is the NIK I enter stored?",
    a: "No. The NIK is read only to show the result and is never saved to any database.",
  },
  {
    q: "What can a NIK tell me?",
    a: "A NIK holds a region code (the province, regency or city, and district where the KTP was issued), the birth date, the gender and a registration serial number. All of it sits inside the 16 digits.",
  },
  {
    q: "Can I find someone's name or address from a NIK?",
    a: "No. A NIK doesn't contain the owner's name, street address or phone number. Matching a NIK to an official identity can only be done through Dukcapil, Indonesia's civil registry. This tool reads the structure of the number, not anyone's personal data.",
  },
  {
    q: "Does it work for a NIK from any province?",
    a: "Yes. The region codes cover every province, regency, city and district in Indonesia, so a NIK from anywhere in the country can be read.",
  },
];

export default function HomeEn() {
  return (
    <>
      <Seo page="home" />
      <JsonLd
        data={graph(
          websiteSchema(),
          authorSchema(),
          webApplicationSchema("en"),
          faqSchema(FAQ),
        )}
      />

      <Layout page="home">
        <PageHero
          size="lg"
          title={meta.h1}
          lead="See the province, city, district, gender and birth date in an Indonesian NIK"
        />

        <div className="mt-8">
          <NikTool />
        </div>

        <ContentSection title="What the 16 digits of a NIK mean">
          <p>
            A NIK (Nomor Induk Kependudukan) is Indonesia's national identity
            number. Its 16 digits are built like this:
          </p>
          <NikAnatomy />
          <p>
            Each part is explained in the guide on{" "}
            <Link href={ROUTES_EN.guide.path}>how to read a NIK</Link>.
          </p>
        </ContentSection>

        <ContentSection title="What a NIK doesn't tell you">
          <p>
            You can read the structure of a NIK, but it doesn't hold the owner's
            personal details. From the number alone you can't find:
          </p>
          <ul>
            <li>The owner's name</li>
            <li>A full address (street, RT/RW, house number)</li>
            <li>A phone number or other contact details</li>
            <li>A photo or family card (KK) data</li>
          </ul>
          <p>
            Matching a NIK to an official identity can only be done through
            Dukcapil, Indonesia's civil registry. This tool only reads the
            pattern of the digits, for learning.
          </p>
        </ContentSection>

        <Faq items={FAQ} />
      </Layout>
    </>
  );
}
