import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import {
  CONTACT_EMAIL,
  JOURNAL_FORMAT,
  JOURNAL_FREQUENCY,
  JOURNAL_FULL_TITLE,
  JOURNAL_LANGUAGE,
  JOURNAL_STARTING_YEAR,
  PUBLISHER_ADDRESS,
  PUBLISHER_NAME,
  PUBLISHER_URL,
  SITE_URL,
} from "@/lib/site";
import { getEnvOjsLinks } from "@/lib/ojs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Publisher Details",
  description: `Official contact information, Editorial Office email, and Publisher address for ${JOURNAL_FULL_TITLE}.`,
  path: "contact",
});

export default function ContactPage() {
  const ojs = getEnvOjsLinks();

  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Official Contact"
        title="Contact Us"
        description={`Official Publisher and Editorial Office contact details for ${JOURNAL_FULL_TITLE}.`}
      />

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        <section className="border border-rule bg-paper-alt/40 p-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Publisher</p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">{PUBLISHER_NAME}</h2>
          <dl className="mt-5 space-y-3 text-sm text-ink-soft">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Publishing Body
              </dt>
              <dd className="text-ink">{PUBLISHER_NAME} (Udyam Micro Enterprise · NIC 58132)</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Publisher Address
              </dt>
              <dd className="text-ink">{PUBLISHER_ADDRESS}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Official Email
              </dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-teal hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Publisher Website
              </dt>
              <dd>
                <a
                  href={`${PUBLISHER_URL}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-teal hover:underline"
                >
                  {PUBLISHER_URL}/
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="border border-rule bg-paper p-7">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-gold">
            Editorial Office
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
            {JOURNAL_FULL_TITLE}
          </h2>
          <dl className="mt-5 space-y-3 text-sm text-ink-soft">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Journal Website
              </dt>
              <dd className="font-mono text-xs text-ink">{SITE_URL}/</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Editorial &amp; Submission Inquiries
              </dt>
              <dd>
                <a href={`mailto:${CONTACT_EMAIL}`} className="font-mono text-teal hover:underline">
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Publication Particulars
              </dt>
              <dd className="text-ink">
                {JOURNAL_FREQUENCY} · {JOURNAL_FORMAT} · {JOURNAL_LANGUAGE} · Est.{" "}
                {JOURNAL_STARTING_YEAR}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
                Editorial Portal
              </dt>
              <dd className="flex flex-wrap gap-4 pt-1 text-xs">
                <Link href="/board/" className="font-medium text-teal hover:underline">
                  Editorial Board &rarr;
                </Link>
                <Link href="/publisher/" className="font-medium text-ink-soft hover:text-teal">
                  Publisher Profile
                </Link>
                {ojs.editorialUrl ? (
                  <a
                    href={ojs.editorialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-ink-soft hover:text-teal"
                  >
                    OJS System
                  </a>
                ) : null}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </Container>
  );
}
