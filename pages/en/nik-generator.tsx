import Link from "next/link";
import { JsonLd } from "~/components/JsonLd";
import { Layout } from "~/components/Layout";
import { ToolPanel } from "~/components/NikTool";
import { Seo } from "~/components/Seo";
import { ContentSection } from "~/components/content/ContentSection";
import { Faq } from "~/components/content/Faq";
import { PageHero } from "~/components/content/PageHero";
import { Predict } from "~/components/pages/Predict";
import { ROUTES_EN, crumbsFor } from "~/lib/routes";
import {
  type Crumb,
  type FaqItem,
  breadcrumbSchema,
  faqSchema,
  graph,
  webApplicationSchema,
} from "~/lib/structured-data";

const meta = ROUTES_EN.generator;

const CRUMBS: Crumb[] = crumbsFor("en", "generator");

const FAQ: FaqItem[] = [
  {
    q: "What is a NIK generator?",
    a: "A NIK generator builds a sample NIK that follows the official structure: region code, birth date and gender. It's handy for testing forms, learning the NIK pattern or making dummy data.",
  },
  {
    q: "Is a generated NIK real or valid?",
    a: "No. It only follows the pattern and isn't a number registered in the population database. The last four digits can't be guessed either, so it's purely a sample.",
  },
  {
    q: "What can I use a sample NIK for?",
    a: "Anything that doesn't involve a real identity: testing form validation, sample data while coding, design mockups, or learning how a NIK is built.",
  },
  {
    q: "Why are the last 4 digits shown as xxxx?",
    a: "The last four digits are a registration serial number assigned by the system. They follow no pattern and can't be generated, so they're marked xxxx.",
  },
  {
    q: "Can I use a sample NIK to sign up for an official service?",
    a: "No. Using a fake NIK for an official service, or to pass as someone else, breaks the rules. This tool is for testing and learning only.",
  },
];

export default function NikGeneratorEn() {
  return (
    <>
      <Seo page="generator" />
      <JsonLd
        data={graph(
          breadcrumbSchema(CRUMBS),
          webApplicationSchema("en"),
          faqSchema(FAQ),
        )}
      />

      <Layout page="generator" breadcrumbs={CRUMBS}>
        <PageHero title={meta.h1} lead="Build a made-up NIK for testing" />

        <div className="mt-8">
          <ToolPanel>
            <Predict />
          </ToolPanel>
        </div>

        <ContentSection title="Before you use a sample NIK">
          <p>
            A sample NIK here only copies the pattern of the digits. It isn't a
            registered number, so use it with care:
          </p>
          <ul>
            <li>Good for dummy data, form testing and learning.</li>
            <li>
              Not a stand-in for a real NIK, and it won't pass an official
              check.
            </li>
            <li>Never use it to pose as someone or sign up in their name.</li>
          </ul>
          <p>
            Curious how each digit works? Read{" "}
            <Link href={ROUTES_EN.guide.path}>how to read a NIK</Link> or{" "}
            <Link href={ROUTES_EN.home.path}>read an existing NIK</Link>.
          </p>
        </ContentSection>

        <Faq items={FAQ} />
      </Layout>
    </>
  );
}
