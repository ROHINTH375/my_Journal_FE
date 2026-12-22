import type { Metadata } from "next";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Preservation & Archiving",
  description: "Crossfield's plan for long-term preservation of published content.",
  path: "archiving",
});

export default function ArchivingPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Policies"
        title="Preservation & Archiving"
        description="Open access shouldn't mean fragile. Here's where our preservation strategy honestly stands."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="Current Status" defaultOpen>
          <p>
            Crossfield is an early-stage journal. We have not yet enrolled in a
            third-party preservation service — we&apos;re stating that
            plainly rather than claiming coverage we don&apos;t have.
            Published articles are currently preserved through routine
            infrastructure backups of our database and file storage.
          </p>
        </PolicySection>

        <PolicySection title="Our Plan">
          <p>
            As the journal establishes a sustained publication history, we
            intend to enroll in a recognized digital preservation service —
            such as CLOCKSS, LOCKSS, or Portico — so that published articles
            remain accessible even if Crossfield itself someday stops
            publishing. Most preservation services require a minimum
            publication history before a new journal can enroll, which is
            part of why this is a near-term goal rather than something
            already in place.
          </p>
        </PolicySection>

        <PolicySection title="What This Means for Authors">
          <p>
            Every published article is assigned a DOI intended to resolve
            permanently regardless of where the journal is hosted, and
            article metadata is structured so it can be harvested by
            aggregators and archives. Until formal third-party preservation
            is in place, we recommend authors retain their own copy of the
            accepted manuscript, consistent with normal practice at any
            journal.
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
