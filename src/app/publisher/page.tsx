import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import {
  CONTACT_EMAIL,
  ISSN_ONLINE,
  PUBLISHER_NAME,
  SITE_URL,
  absoluteUrl,
  safeJsonLd,
} from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "CrossField Publishers — Corporate Profile",
  description:
    "Corporate profile of CrossField Publishers (Salem, Tamil Nadu, India) — Udyam-registered academic publishing enterprise operating CrossField Journals and CrossField Books.",
  path: "publisher",
});

const COMPANY_METRICS = [
  { value: "21 Dec 2026", label: "Established" },
  { value: "Udyam Micro", label: "Registered Enterprise" },
  { value: "NIC 58132", label: "Journals & Periodicals" },
  { value: "Salem, India", label: "Location" },
];

const CORPORATE_FACTS: { label: string; value: string }[] = [
  {
    label: "Legal Name",
    value: PUBLISHER_NAME,
  },
  {
    label: "Legal Structure",
    value:
      "Sole proprietorship established 21 December 2026; Udyam Micro Enterprise registration issued 22 December 2026.",
  },
  {
    label: "Location",
    value: "Salem district, Tamil Nadu, India",
  },
  {
    label: "Core Activity",
    value: "Publishing of journals and periodicals (NIC 58132)",
  },
  {
    label: "Flagship Journal",
    value: "Crossfield: A Journal of Interdisciplinary Research",
  },
  {
    label: "Journal e-ISSN",
    value: ISSN_ONLINE || "Not yet received (online-only journal; no ISSN claimed prematurely)",
  },
  {
    label: "Digital Infrastructure",
    value:
      "Public scholarly portal (crossfieldjournal.org) integrated with Open Journal Systems (ojs.crossfieldjournal.org) for peer review and production workflows.",
  },
  {
    label: "Open-Access Standard",
    value: "Creative Commons Attribution 4.0 International (CC BY 4.0); zero reader paywalls.",
  },
];

const OPERATING_PRINCIPLES = [
  {
    n: "01",
    title: "Editorial Independence",
    desc: "All acceptance and rejection decisions rest solely with the Editorial Board, free from commercial, sponsorship, or institutional interference.",
  },
  {
    n: "02",
    title: "Rigorous Peer Review",
    desc: "Single-anonymous evaluation by independent subject experts following Committee on Publication Ethics (COPE) principles.",
  },
  {
    n: "03",
    title: "Transparent Access & Waivers",
    desc: "Open-access publishing with zero submission fees, inaugural 100% APC waivers, and need-based waivers for unfunded authors.",
  },
  {
    n: "04",
    title: "Discoverability & Preservation",
    desc: "Structured scholarly metadata (Google Scholar, Dublin Core, Schema.org) paired with reliable backups and archival readiness.",
  },
];

const PUBLISHER_DIVISIONS = [
  {
    number: "1",
    accentClass: "border-t-2 border-teal",
    eyebrowClass: "text-teal",
    name: "CrossField Journals",
    status: "Active Flagship Division",
    summary:
      "Peer-reviewed, open-access scholarly journal publishing designed to connect researchers across engineering, computing, sciences, health, business, humanities, and education.",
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
    accentClass: "border-t-2 border-gold",
    eyebrowClass: "text-gold",
    name: "CrossField Books",
    status: "Expanding Publishing Programme",
    summary:
      "Scholarly book publishing supporting academic authors, editors, and institutions from proposal evaluation and editorial preparation through ISBN registration and distribution.",
    items: [
      "Academic textbooks",
      "Research monographs",
      "Reference books",
      "Edited volumes",
      "E-books",
      "Print-on-demand publishing",
      "ISBN registration for our books",
    ],
    cta: {
      href: `mailto:${CONTACT_EMAIL}?subject=CrossField%20Books%20Proposal`,
      label: "Submit a book or monograph inquiry",
    },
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
  foundingDate: "2026-12-21",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Salem",
    addressRegion: "Tamil Nadu",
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
        dangerouslySetInnerHTML={{ __html: safeJsonLd(ORGANIZATION_JSON_LD) }}
      />

      <section className="border-b border-rule bg-paper-alt/60">
        <Container className="max-w-5xl py-16">
          <SectionHeading
            as="h1"
            eyebrow="Corporate Profile · Independent Scholarly Publisher"
            title={PUBLISHER_NAME}
            description="An independent, Udyam-registered micro publishing enterprise based in Salem district, Tamil Nadu, India — dedicated to open-access interdisciplinary research journals and scholarly book publishing."
          />

          <div className="mt-10 grid grid-cols-2 gap-6 border-t border-rule pt-8 sm:grid-cols-4">
            {COMPANY_METRICS.map((item) => (
              <div key={item.label}>
                <p className="inline-block border-b-2 border-gold font-mono text-lg font-medium text-ink sm:text-xl">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Container className="max-w-5xl py-16">
        <section>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Overview</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Publisher at a Glance
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            {PUBLISHER_NAME} develops an independent scholarly publishing programme built around
            transparent editorial workflows, verifiable compliance standards, and open-access
            dissemination across academic disciplines.
          </p>

          <dl className="mt-6 divide-y divide-rule border border-rule bg-paper">
            {CORPORATE_FACTS.map((row) => (
              <div
                key={row.label}
                className="grid gap-1 px-5 py-4 sm:grid-cols-[220px_1fr] sm:gap-6"
              >
                <dt className="font-mono text-xs uppercase tracking-wide text-ink-soft">
                  {row.label}
                </dt>
                <dd className="text-sm leading-relaxed text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 border-t border-rule pt-12">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Scope &amp; Imprints</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Publishing Divisions
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            {PUBLISHER_NAME} organizes its publishing activities across two dedicated divisions
            covering peer-reviewed periodicals and academic books.
          </p>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {PUBLISHER_DIVISIONS.map((division) => (
              <div
                key={division.name}
                className={`flex flex-col justify-between border border-rule bg-paper-alt/40 p-7 ${division.accentClass}`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className={`font-mono text-xs uppercase tracking-[0.14em] ${division.eyebrowClass}`}>
                      Division 0{division.number}
                    </p>
                    <span className="border border-rule bg-paper px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-soft">
                      {division.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                    {division.number}. {division.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{division.summary}</p>
                  <ul className="mt-5 list-disc space-y-1.5 pl-5 text-sm text-ink-soft">
                    {division.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-4 border-t border-rule pt-4">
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
                  {division.number === "2" ? (
                    <a
                      href="https://publishers.crossfieldjournal.org/books/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-ink-soft hover:text-teal"
                    >
                      CrossField Books Catalog &rarr;
                    </a>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border-t border-rule pt-12">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Governance</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink sm:text-3xl">
            Mission &amp; Operating Principles
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            Our mission is to develop accessible, trustworthy interdisciplinary scholarship through
            transparent editorial decisions, independent peer review, publication ethics, sustainable
            open-access practices, and reliable digital preservation.
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OPERATING_PRINCIPLES.map((item) => (
              <div key={item.n} className="border border-rule bg-paper p-5">
                <span className="font-mono text-xs text-gold">{item.n}</span>
                <h3 className="mt-2 font-serif text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-soft">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-16 border border-rule bg-paper-alt p-8">
          <div className="grid gap-8 md:grid-cols-[2fr_1fr] md:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
                Partnerships, Services &amp; Official Contact
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
                Institutional Collaborations &amp; Inquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {PUBLISHER_NAME} welcomes exploratory dialogue with academic institutions, conference
                organizers, and publishing partners regarding institutional publishing partnerships,
                journal development, edited volumes, and book proposals. Manuscript analysis and
                template formatting services are also available independently of peer review and
                editorial decisions.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://publishers.crossfieldjournal.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-teal-soft hover:bg-teal-soft"
                >
                  Publisher Website (Subdomain) &rarr;
                </a>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
                >
                  Contact {CONTACT_EMAIL}
                </a>
                <Link
                  href="/policies"
                  className="border border-rule bg-paper px-5 py-2.5 text-sm text-ink-soft transition-colors hover:border-teal hover:text-teal"
                >
                  Publication Policies
                </Link>
                <Link
                  href="/board"
                  className="border border-rule bg-paper px-5 py-2.5 text-sm text-ink-soft transition-colors hover:border-teal hover:text-teal"
                >
                  Editorial Board
                </Link>
              </div>
            </div>

            <div className="border border-rule bg-paper p-5 text-xs leading-relaxed text-ink-soft">
              <p className="font-mono uppercase tracking-[0.12em] text-ink">Registered Office</p>
              <p className="mt-2 font-medium text-ink">{PUBLISHER_NAME}</p>
              <p className="mt-1">Salem district, Tamil Nadu, India</p>
              <p className="mt-3 font-mono text-ink">{CONTACT_EMAIL}</p>
              <p className="mt-1 font-mono">{SITE_URL}</p>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}
