import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { CONTACT_EMAIL, ISSN_ONLINE, PUBLISHER_NAME, SITE_URL, absoluteUrl } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "CrossField Publishers",
  description:
    "CrossField Publishers (India) — academic publishing across CrossField Journals (open-access peer-reviewed journals) and CrossField Books (textbooks, research monographs, edited volumes, and ISBN editions).",
  path: "publisher",
});

const PUBLISHER_DIVISIONS = [
  {
    number: "1",
    name: "CrossField Journals",
    summary:
      "Peer-reviewed, open-access scholarly journal publishing built on transparent editorial governance and international discoverability.",
    items: [
      "Academic journal publishing",
      "Open-access publications",
      "Institutional publishing partnerships",
      "Editorial and peer-review management",
      "Journal production and distribution",
    ],
    cta: { href: "/aim-and-scope", label: "Explore Crossfield Journal" },
  },
  {
    number: "2",
    name: "CrossField Books",
    summary:
      "Scholarly book publishing supporting academic authors, editors, and institutions from manuscript preparation through ISBN registration and distribution.",
    items: [
      "Academic textbooks",
      "Research monographs",
      "Reference books",
      "Edited volumes",
      "E-books",
      "Print-on-demand publishing",
      "ISBN registration for our books",
    ],
    cta: { href: `mailto:${CONTACT_EMAIL}?subject=CrossField%20Books%20Inquiry`, label: "Inquire about book publishing" },
  },
];

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: PUBLISHER_NAME,
  url: absoluteUrl("publisher"),
  email: CONTACT_EMAIL,
  logo: `${SITE_URL}/logo-mark.png`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "IN",
  },
  publishingPrinciples: absoluteUrl("policies"),
  department: [
    {
      "@type": "Organization",
      name: "CrossField Journals",
      url: SITE_URL,
    },
    {
      "@type": "Organization",
      name: "CrossField Books",
      url: absoluteUrl("publisher"),
    },
  ],
};

export default function PublisherPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_JSON_LD) }}
      />
      <Container className="max-w-4xl py-16">
        <SectionHeading
          as="h1"
          eyebrow="Publishing House"
          title={PUBLISHER_NAME}
          description="CrossField Publishers (India) advances scholarly dissemination through open-access academic journals and peer-reviewed scholarly books across disciplines."
        />

        <section className="mt-12 border-t border-rule pt-10">
          <h2 className="font-serif text-2xl font-semibold text-ink">Publishing Divisions</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {PUBLISHER_DIVISIONS.map((division) => (
              <div
                key={division.name}
                className="flex flex-col justify-between border border-rule bg-paper-alt/40 p-6"
              >
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
                    Division 0{division.number}
                  </p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                    {division.number}. {division.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{division.summary}</p>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                    {division.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-rule pt-4">
                  {division.cta.href.startsWith("mailto:") ? (
                    <a
                      href={division.cta.href}
                      className="text-sm font-medium text-teal hover:text-teal-soft"
                    >
                      {division.cta.label} &rarr;
                    </a>
                  ) : (
                    <Link
                      href={division.cta.href}
                      className="text-sm font-medium text-teal hover:text-teal-soft"
                    >
                      {division.cta.label} &rarr;
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-8 border-t border-rule pt-10 text-sm leading-relaxed text-ink-soft">
          <section>
            <h2 className="font-serif text-lg font-semibold text-ink">Publisher Imprint &amp; Identifiers</h2>
            <p className="mt-3 font-medium text-ink">{PUBLISHER_NAME} (India)</p>
            <p className="mt-1">
              Publisher of{" "}
              <Link href="/" className="text-teal hover:text-teal-soft">
                Crossfield: A Journal of Interdisciplinary Research
              </Link>
              .
            </p>
            <dl className="mt-3 flex flex-col gap-1 font-mono text-xs">
              <div>
                e-ISSN: {ISSN_ONLINE || "Not yet received (online-only journal)"}
              </div>
            </dl>
          </section>

          <section>
            <h2 className="font-serif text-lg font-semibold text-ink">
              Editorial Office, Partnerships &amp; Services
            </h2>
            <p className="mt-3">
              For journal inquiries, institutional publishing partnerships, book proposals,
              manuscript analysis services, or template formatting services, contact:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:text-teal-soft">
                {CONTACT_EMAIL}
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-serif text-lg font-semibold text-ink">
              Ownership &amp; Editorial Independence
            </h2>
            <p className="mt-3">
              Editorial decisions for Crossfield Journal are made independently by the{" "}
              <Link href="/board" className="text-teal hover:text-teal-soft">
                Editorial Board
              </Link>{" "}
              in accordance with our{" "}
              <Link href="/policies" className="text-teal hover:text-teal-soft">
                Publication Policies
              </Link>
              , without influence from commercial, book-publishing, or advertising interests.
            </p>
          </section>
        </div>
      </Container>
    </>
  );
}
