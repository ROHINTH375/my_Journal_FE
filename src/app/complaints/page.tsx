import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Complaints & Appeals",
  description: "How to raise a complaint or appeal an editorial decision at Crossfield.",
  alternates: { canonical: absoluteUrl("complaints") },
};

export default function ComplaintsPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        eyebrow="Policies"
        title="Complaints & Appeals"
        description="For disagreeing with an editorial decision, raising a concern about a published article, or reporting a problem with how a submission was handled."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="Appealing a Rejection" defaultOpen>
          <p>
            A corresponding author who believes a rejection was based on a
            factual misunderstanding, a procedural error, or reviewer bias
            can submit a written appeal to{" "}
            <a href="mailto:editorial@crossfieldjournal.org" className="text-teal hover:text-teal-soft">
              editorial@crossfieldjournal.org
            </a>{" "}
            within 30 days of the decision, referencing the manuscript
            reference ID and explaining the specific grounds. Appeals based
            solely on disagreement with a reviewer&apos;s scholarly judgment,
            without a procedural or factual basis, are not normally upheld.
          </p>
          <p>
            The appeal is assessed by an editor who wasn&apos;t involved in
            the original decision, who may request an additional independent
            review. The appeal decision is final.
          </p>
        </PolicySection>

        <PolicySection title="Concerns About a Published Article">
          <p>
            Readers, authors, or third parties who believe a published
            article contains an error, undisclosed conflict of interest,
            plagiarism, or other problem can report it to{" "}
            <a href="mailto:editorial@crossfieldjournal.org" className="text-teal hover:text-teal-soft">
              editorial@crossfieldjournal.org
            </a>{" "}
            with as much specific detail as possible. This is handled under
            our{" "}
            <Link href="/corrections" className="text-teal hover:text-teal-soft">
              Corrections, Retractions &amp; Expressions of Concern
            </Link>{" "}
            policy.
          </p>
        </PolicySection>

        <PolicySection title="Complaints About Conduct">
          <p>
            Complaints about the conduct of an editor, reviewer, or another
            author — including suspected reviewer misconduct or breach of
            confidentiality — are reviewed by an editor not involved with the
            people or manuscript in question, following COPE&apos;s
            complaint-handling guidance. We aim to acknowledge every
            complaint within five business days.
          </p>
        </PolicySection>

        <PolicySection title="What We Ask For">
          <p>
            To handle a complaint or appeal efficiently, please include the
            manuscript title or reference ID (or the published article&apos;s
            DOI), the specific decision or issue you&apos;re raising, and
            enough detail for an editor to investigate without back-and-forth.
            Anonymous complaints are considered but are harder to act on
            fully.
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
