import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { ISSN_ONLINE, ISSN_PRINT, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Publisher Information & Contact",
  description: "Who publishes Crossfield, and how to reach the editorial office.",
  alternates: { canonical: absoluteUrl("publisher") },
};

export default function PublisherPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        eyebrow="About"
        title="Publisher Information & Contact"
        description="Who publishes this journal, and how to reach us."
      />

      <div className="mt-10 flex flex-col gap-8 border-t border-rule pt-8 text-sm leading-relaxed text-ink-soft">
        <section>
          <h2 className="font-serif text-lg text-ink">Publisher</h2>
          <p className="mt-3">
            <span className="rounded-sm bg-paper-alt px-1.5 py-0.5 font-mono text-xs text-burgundy">
              TO BE CONFIRMED
            </span>{" "}
            — Crossfield does not yet have a registered publisher entity. This
            page will name the legal publishing organization and its
            registered address once one is established; we&apos;re not
            inventing a placeholder that looks real.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-lg text-ink">Editorial Office</h2>
          <p className="mt-3">
            General inquiries:{" "}
            <a href="mailto:editorial@crossfieldjournal.org" className="text-teal hover:text-teal-soft">
              editorial@crossfieldjournal.org
            </a>
          </p>
          <p className="mt-1">
            <span className="rounded-sm bg-paper-alt px-1.5 py-0.5 font-mono text-xs text-burgundy">
              TO BE CONFIRMED
            </span>{" "}
            — a real, monitored inbox and mailing address will replace the
            placeholder above.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-lg text-ink">Journal Identifiers</h2>
          <dl className="mt-3 flex flex-col gap-1 font-mono text-xs">
            <div>Online ISSN: {ISSN_ONLINE} (not yet registered with the ISSN International Centre)</div>
            <div>Print ISSN: {ISSN_PRINT} (not applicable — Crossfield is online-only; this should be removed once confirmed)</div>
          </dl>
        </section>

        <section>
          <h2 className="font-serif text-lg text-ink">Ownership & Editorial Independence</h2>
          <p className="mt-3">
            Editorial decisions are made independently by the editorial
            board described on our{" "}
            <Link href="/board" className="text-teal hover:text-teal-soft">
              Editorial Board
            </Link>{" "}
            page, without influence from commercial or advertising
            interests. Crossfield does not sell advertising.
          </p>
        </section>
      </div>
    </Container>
  );
}
