import Link from "next/link";
import { JsonLd } from "~/components/JsonLd";
import { Layout } from "~/components/Layout";
import { ToolPanel } from "~/components/NikTool";
import { Seo } from "~/components/Seo";
import { ContentSection } from "~/components/content/ContentSection";
import { Faq } from "~/components/content/Faq";
import { NikAnatomy } from "~/components/content/NikAnatomy";
import { PageHero } from "~/components/content/PageHero";
import { Read } from "~/components/pages/Read";
import { ROUTES_EN, crumbsFor } from "~/lib/routes";
import {
  type Crumb,
  type FaqItem,
  type HowToStep,
  breadcrumbSchema,
  faqSchema,
  graph,
  howToSchema,
} from "~/lib/structured-data";

const meta = ROUTES_EN.birthDate;

const CRUMBS: Crumb[] = crumbsFor("en", "birthDate");

const STEPS: HowToStep[] = [
  {
    name: "Take digits 7 to 12",
    text: "After the 6-digit region code, take the next 6 digits. They hold the birth date as day, month, year (DDMMYY).",
  },
  {
    name: "Read the two day digits",
    text: "The first two digits are the day of birth. If the number is over 40, subtract 40. A number over 40 means the owner is a woman.",
  },
  {
    name: "Read the two month digits",
    text: "The next two digits are the month of birth, from 01 (January) to 12 (December).",
  },
  {
    name: "Read the two year digits",
    text: "The last two digits are the year of birth. Since there are only two, the century (19xx or 20xx) is inferred from a sensible range.",
  },
];

const FAQ: FaqItem[] = [
  {
    q: "How do I see the birth date in a NIK?",
    a: "Enter the 16-digit NIK in the field above. The birth date is worked out from digits 7 to 12. By hand, take the 6 digits after the region code and read them as day, month and year.",
  },
  {
    q: "Why is the day in a woman's NIK higher than 31?",
    a: "For women, the day of birth in a NIK has 40 added on purpose. So the 5th is written as 45, and the 12th as 52. If the two day digits are over 40, subtract 40 to get the real day, and the owner is a woman.",
  },
  {
    q: "How do I read the birth date in a man's NIK?",
    a: "For men, the two day digits are written as they are, with nothing added. So 05 means the 5th, and the owner is a man.",
  },
  {
    q: "Is the year of birth from a NIK always right?",
    a: "A NIK keeps only 2 digits of the year, so the century is guessed from a sensible range (19xx or 20xx). That's right in almost every case, but years near the turn of the century are worth a second look.",
  },
  {
    q: "Is the birth date in a NIK accurate?",
    a: "It follows the data recorded when the NIK was issued. As long as that registration was correct, the result is accurate. This tool only reads the digits already in the NIK.",
  },
];

export default function BirthDateFromNik() {
  return (
    <>
      <Seo page="birthDate" />
      <JsonLd
        data={graph(
          breadcrumbSchema(CRUMBS),
          howToSchema({
            locale: "en",
            name: "How to find the birth date in a NIK",
            description: meta.description,
            steps: STEPS,
          }),
          faqSchema(FAQ),
        )}
      />

      <Layout page="birthDate" breadcrumbs={CRUMBS}>
        <PageHero
          title={meta.h1}
          lead="See the birth date and gender in a NIK"
        />

        <div className="mt-8">
          <ToolPanel>
            <Read />
          </ToolPanel>
        </div>

        <ContentSection title="Reading the birth date by hand">
          <p>
            The birth date sits in digits 7 to 12 of a NIK. Here's how to read
            it without a tool:
          </p>
          <ol>
            {STEPS.map((step) => (
              <li key={step.name}>
                <strong>{step.name}.</strong> {step.text}
              </li>
            ))}
          </ol>
        </ContentSection>

        <ContentSection title="How men's and women's birth dates differ">
          <p>
            This is the part that confuses people most. In a NIK, the two day
            digits also give the gender:
          </p>
          <ul>
            <li>
              <strong>Men:</strong> the day is written as it is, 01 to 31.
            </li>
            <li>
              <strong>Women:</strong> the day has 40 added, so 41 to 71.
              Subtract 40 to get the real day.
            </li>
          </ul>
          <p>
            Example: a NIK with the day <span className="font-mono">67</span>{" "}
            means born on the 27th (67 − 40), and the owner is a woman.
          </p>
        </ContentSection>

        <ContentSection title="Where the birth date sits in a NIK">
          <p>
            The birth date part, highlighted below, comes right after the region
            code:
          </p>
          <NikAnatomy highlight="birthDate" />
        </ContentSection>

        <Faq items={FAQ} />

        <p className="mt-10 text-base text-muted-foreground">
          Want to read every part of a NIK, not just the birth date? Use the{" "}
          <Link
            href={ROUTES_EN.home.path}
            className="font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
          >
            full NIK reader
          </Link>
          .
        </p>
      </Layout>
    </>
  );
}
