import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import OpenAccessBadge from "@/components/open-access-badge";
import { getArticlesByIssue, getCurrentIssue } from "@/lib/content";
import { formatArticleType } from "@/data/types";
import {
  CONTACT_EMAIL,
  ISSN_ONLINE,
  JOURNAL_FORMAT,
  JOURNAL_FREQUENCY,
  JOURNAL_FULL_TITLE,
  JOURNAL_LANGUAGE,
  JOURNAL_STARTING_YEAR,
  JOURNAL_SUBJECT,
  PUBLISHER_ADDRESS,
  PUBLISHER_NAME,
  PUBLISHER_URL,
  absoluteUrl,
} from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: absoluteUrl() },
};

const STATS = [
  { value: "45 days", label: "Median First Decision" },
  { value: "100%", label: "Open Access" },
  { value: "2027", label: "Founded" },
];

const STEPS = [
  {
    n: "01",
    title: "Prepare & Submit",
    desc: "Format your manuscript to our author guidelines and submit it online.",
  },
  {
    n: "02",
    title: "Editorial Screening",
    desc: "Editors assess scope, originality, and basic quality within five business days.",
  },
  {
    n: "03",
    title: "Peer Review",
    desc: "Single-anonymous review by at least two independent reviewers matched to your field.",
  },
  {
    n: "04",
    title: "Decision & Revision",
    desc: "Editors issue a decision; revisions go through a second review round if needed.",
  },
  {
    n: "05",
    title: "Publication",
    desc: "Accepted articles are copyedited and published in quarterly issues (four issues per year) under CC BY 4.0 open access.",
  },
];

const REASONS = [
  {
    title: "Genuinely Interdisciplinary Readership",
    desc: "Reach readers across the sciences, humanities, and social sciences — not just a single subfield.",
  },
  {
    title: "Rigorous, Timely Review",
    desc: "A 45-day median first decision without compromising single-anonymous peer review standards.",
  },
  {
    title: "Open Access, No Reader Paywalls",
    desc: "Every article is free to read on publication and indexed for maximum discoverability.",
  },
  {
    title: "APC Waivers for Eligible Authors",
    desc: "Full and partial fee waivers are available — cost should never be a barrier to publishing.",
  },
];

// Honest state only — never mark one of these until the real application has
// actually been made and, for "Indexed", actually accepted. Claiming status
// ahead of the real outcome is exactly what makes a journal look predatory.
const INDEXES: { name: string; status: string; tone: "done" | "pending" | "planned" }[] = [
  { name: "Crossref", status: "Not yet registered", tone: "planned" },
  { name: "DOAJ", status: "Not yet applied", tone: "planned" },
  { name: "Scopus", status: "Not yet applied", tone: "planned" },
  { name: "Web of Science", status: "Not yet applied", tone: "planned" },
];

const TONE_CLASSES: Record<string, string> = {
  done: "text-teal",
  pending: "text-gold",
  planned: "text-ink-soft",
};

export default async function Home() {
  const currentIssue = await getCurrentIssue();
  const currentArticles = currentIssue ? await getArticlesByIssue(currentIssue.slug) : [];

  return (
    <>
      <section className="border-b border-rule bg-paper">
        <Container className="grid gap-10 py-16 lg:grid-cols-[3fr_2fr] lg:items-start lg:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
              {currentIssue ? currentIssue.label : "Inaugural Issue · Open for Submissions"}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl lg:text-6xl">
              Where disciplines meet, research gets sharper.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-ink-soft">
              Crossfield publishes rigorously peer-reviewed research that crosses
              conventional disciplinary boundaries — open access, globally
              reviewed, with no reader paywalls.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/submit"
                className="border border-teal bg-teal px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-teal-soft hover:border-teal-soft"
              >
                Submit a Manuscript
              </Link>
              <Link
                href={currentIssue ? "/issue/current" : "/aim-and-scope"}
                className="border border-ink-soft px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
              >
                {currentIssue ? "Read the Current Issue" : "Explore Aim & Scope"}
              </Link>
            </div>
          </div>

          <div className="border border-rule bg-paper-alt">
            <div className="flex items-baseline justify-between gap-2 bg-teal px-6 py-3">
              <h2 className="font-serif text-lg font-semibold text-paper">Current Issue</h2>
              <span className="font-mono text-xs text-paper/80">
                {currentIssue ? currentIssue.label : "Upcoming"}
              </span>
            </div>
            {currentIssue && currentArticles.length > 0 ? (
              <>
                <ul className="flex flex-col divide-y divide-rule px-6">
                  {currentArticles.slice(0, 3).map((article) => (
                    <li key={article.slug} className="py-4 first:pt-5">
                      <div className="flex flex-wrap items-center gap-x-2 text-[11px] uppercase tracking-wide text-ink-soft">
                        <span>{formatArticleType(article.articleType)}</span>
                        <span aria-hidden="true" className="text-rule">
                          |
                        </span>
                        <OpenAccessBadge className="text-[11px]" />
                      </div>
                      <Link href={`/article/${article.slug}`} className="group mt-1 block">
                        <p className="font-serif text-base font-bold text-teal transition-colors group-hover:text-teal-soft">
                          {article.title}
                        </p>
                      </Link>
                      <p className="mt-1 text-xs text-ink-soft">
                        {article.authors.map((a) => a.name).join(", ")}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-ink-soft">
                        Vol. {currentIssue.volume}, No. {currentIssue.number} ({currentIssue.year}) · pp.{" "}
                        {article.pages}
                        {article.doi ? ` · DOI: ${article.doi}` : ""}
                      </p>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/issue/current"
                  className="block px-6 py-4 text-sm font-medium text-teal hover:text-teal-soft"
                >
                  View full issue &rarr;
                </Link>
              </>
            ) : (
              <div className="px-6 py-6 text-sm leading-relaxed text-ink-soft">
                <p className="font-serif text-base font-semibold text-ink">
                  Inaugural Issue Open for Submissions
                </p>
                <p className="mt-2">
                  Crossfield Journal is currently accepting Original Research, Review, and
                  Perspective manuscripts. All manuscripts accepted in the first two issues receive
                  a 100% APC waiver.
                </p>
                <div className="mt-4 flex flex-wrap gap-4">
                  <Link
                    href="/manuscript-template"
                    className="text-sm font-medium text-teal hover:text-teal-soft"
                  >
                    Manuscript templates &rarr;
                  </Link>
                  <Link
                    href="/waivers"
                    className="text-sm font-medium text-ink-soft hover:text-teal"
                  >
                    Waiver policy
                  </Link>
                </div>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-paper-alt">
        <Container>
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-3">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="inline-block border-b-2 border-gold font-mono text-3xl text-ink">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs uppercase tracking-wide text-ink-soft">{stat.label}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-paper">
        <Container className="py-16">
          <SectionHeading eyebrow="How It Works" title="The Submission Process" />
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((step) => (
              <li key={step.n} className="border-t-2 border-gold pt-4">
                <span className="font-mono text-sm text-ink-soft">{step.n}</span>
                <h3 className="mt-2 font-serif text-lg text-ink">{step.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{step.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="border-b border-rule bg-paper-alt">
        <Container className="py-16">
          <SectionHeading eyebrow="Why Publish With Us" title="Built for cross-disciplinary work" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {REASONS.map((reason) => (
              <div
                key={reason.title}
                className="border border-rule bg-paper p-6 transition-colors hover:border-teal"
              >
                <h3 className="font-serif text-lg text-ink">{reason.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{reason.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-rule bg-paper-alt/60">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Journal Particulars"
            title="About the Journal"
            description={`${JOURNAL_FULL_TITLE} is a quarterly, single-anonymous peer-reviewed open-access scholarly journal published by ${PUBLISHER_NAME}.`}
          />

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div className="space-y-4 text-sm leading-relaxed text-ink-soft">
              <p>
                Crossfield provides an international forum for original empirical research, critical
                reviews, and interdisciplinary perspectives bridging the sciences, engineering,
                health, humanities, business, and social sciences.
              </p>
              <p>
                All submissions undergo editorial screening, originality/similarity checks aligned
                with COPE and UGC integrity principles, and independent single-anonymous peer review
                before publication.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-sm font-medium">
                <Link href="/aim-and-scope" className="text-teal hover:text-teal-soft">
                  Aim &amp; Scope &rarr;
                </Link>
                <Link href="/guidelines" className="text-teal hover:text-teal-soft">
                  Author Guidelines &rarr;
                </Link>
                <Link href="/peer-review" className="text-teal hover:text-teal-soft">
                  Peer Review Policy &rarr;
                </Link>
                <Link href="/ethics" className="text-teal hover:text-teal-soft">
                  Plagiarism &amp; Ethics &rarr;
                </Link>
                <Link href="/board" className="text-teal hover:text-teal-soft">
                  Editorial Board &rarr;
                </Link>
              </div>
            </div>

            <dl className="divide-y divide-rule border border-rule bg-paper text-xs">
              {[
                { label: "Title", value: JOURNAL_FULL_TITLE },
                { label: "Frequency", value: JOURNAL_FREQUENCY },
                { label: "e-ISSN", value: ISSN_ONLINE || "Not yet received" },
                { label: "Publisher Name", value: `${PUBLISHER_NAME} (${PUBLISHER_URL}/)` },
                { label: "Publisher Address", value: PUBLISHER_ADDRESS },
                { label: "Starting Year", value: JOURNAL_STARTING_YEAR },
                { label: "Subject", value: JOURNAL_SUBJECT },
                { label: "Language", value: JOURNAL_LANGUAGE },
                { label: "Publication Format", value: JOURNAL_FORMAT },
                { label: "Email ID", value: CONTACT_EMAIL },
              ].map((row) => (
                <div key={row.label} className="grid grid-cols-[140px_1fr] gap-3 px-4 py-2.5">
                  <dt className="font-mono uppercase tracking-wide text-ink-soft">{row.label}</dt>
                  <dd className="break-words text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="bg-paper">
        <Container className="py-16">
          <SectionHeading
            eyebrow="Discoverability"
            title="Indexing Roadmap"
            description="We don't claim indexing status ahead of a real application and its actual outcome — here's where things honestly stand."
          />
          <ul className="mt-8 flex flex-wrap gap-4">
            {INDEXES.map((idx) => (
              <li
                key={idx.name}
                className="flex items-center gap-3 border border-rule bg-paper-alt px-4 py-3"
              >
                <span className="font-serif text-base text-ink">{idx.name}</span>
                <span
                  className={`font-mono text-[11px] uppercase tracking-wide ${TONE_CLASSES[idx.tone]}`}
                >
                  {idx.status}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
