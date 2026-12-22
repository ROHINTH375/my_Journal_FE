import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Corrections & Retractions",
  description: "How Crossfield handles corrections, retractions, and expressions of concern on published articles.",
  path: "corrections",
});

export default function CorrectionsPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Policies"
        title="Corrections, Retractions & Expressions of Concern"
        description="The published record isn't static — this is how we fix it when something needs fixing, following COPE's retraction guidelines."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="Corrections" defaultOpen>
          <p>
            A correction is issued when an error affects the scholarly
            record but not the overall validity or conclusions of the work
            — for example, a misattributed affiliation, a transcription
            error in a table, or a missing funding acknowledgment. The
            original article is left in place and a linked correction notice
            is published, dated, and permanently attached to it.
          </p>
        </PolicySection>

        <PolicySection title="Retractions">
          <p>
            A retraction is issued when the article&apos;s findings or
            conclusions can no longer be relied upon — because of confirmed
            research misconduct (fabrication, falsification, plagiarism),
            major honest error that invalidates the results, duplicate
            publication, or unethical research. The article page remains
            online, clearly watermarked as retracted, with a linked notice
            explaining the reason. Retracted articles are not deleted; the
            scholarly record has to stay traceable.
          </p>
        </PolicySection>

        <PolicySection title="Expressions of Concern">
          <p>
            When credible concerns about an article are raised but an
            investigation is still ongoing — or a resolution is unlikely to
            be reached quickly — we publish an expression of concern
            explaining what's in question, without prejudging the outcome.
            It's updated to a correction, retraction, or a notice of
            resolution once the matter is settled.
          </p>
        </PolicySection>

        <PolicySection title="Process & Who Decides">
          <p>
            Any correction, retraction, or expression of concern is decided
            by an editor not involved in the manuscript's original handling,
            based on COPE&apos;s retraction guidelines. Authors are notified
            and given the opportunity to respond before a decision is
            finalized, except where that isn't possible (e.g. the author is
            uncontactable or the concern involves the author's conduct
            itself). Readers, authors, or third parties can request a
            correction or retraction through the process on our{" "}
            <Link href="/complaints" className="text-teal hover:text-teal-soft">
              Complaints &amp; Appeals
            </Link>{" "}
            page.
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
