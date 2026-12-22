import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { CONTACT_EMAIL, ISSN_ONLINE, ISSN_PRINT, PUBLISHER_NAME, absoluteUrl } from "@/lib/site";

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
          <p className="mt-3 font-medium text-ink">{PUBLISHER_NAME}</p>
          <p className="mt-1">
            Crossfield: A Journal of Interdisciplinary Research is published by{" "}
            {PUBLISHER_NAME} (India).
          </p>
        </section>

        <section>
          <h2 className="font-serif text-lg text-ink">Editorial Office</h2>
          <p className="mt-3">
            General and editorial inquiries:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:text-teal-soft">
              {CONTACT_EMAIL}
            </a>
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
