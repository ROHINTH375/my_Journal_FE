import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Instructions for Authors",
  description: "Manuscript structure, formatting, citation style, and submission procedure for Crossfield.",
  alternates: { canonical: absoluteUrl("guidelines") },
};

export default function GuidelinesPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        eyebrow="For Authors"
        title="Instructions for Authors"
        description="What we accept, how to structure a manuscript, and what happens after you submit. Read this before you start the submission form."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="Article Types Accepted" defaultOpen>
          <p>Crossfield Journal considers the following manuscript categories:</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>Original Research Articles</li>
            <li>Review Articles</li>
            <li>Perspective Articles</li>
          </ul>
          <p>
            Download our official{" "}
            <Link href="/manuscript-template" className="text-teal hover:text-teal-soft">
              Manuscript Templates (.docx)
            </Link>{" "}
            and review our{" "}
            <Link href="/aim-and-scope" className="text-teal hover:text-teal-soft">
              Aim and Scope
            </Link>{" "}
            for covered disciplines.
          </p>
        </PolicySection>

        <PolicySection title="Manuscript Structure">
          <p>
            Structure the manuscript as: title page, abstract, keywords,
            introduction, methods, results, discussion, conclusion,
            acknowledgments, declarations (see below), and references. Where
            a different structure genuinely suits the research better —
            common in some humanities work — explain the deviation briefly
            in your cover letter.
          </p>
        </PolicySection>

        <PolicySection title="Title, Abstract & Keywords">
          <p>
            Titles should be specific and under 200 characters. Abstracts
            must be 150–2,500 characters, self-contained (no citations or
            undefined abbreviations), and state the question, method, and
            key finding. Choose 3–6 keywords that would help a reader
            actually find the article by search.
          </p>
        </PolicySection>

        <PolicySection title="Word Limits & Formatting">
          <p>
            Research articles should generally run 4,000–10,000 words
            including references. Longer manuscripts are considered case by
            case — contact the editors before submitting if you&apos;re
            significantly over. Submit as PDF, DOC, or DOCX, double-spaced,
            with numbered pages and line numbers to make review comments
            easier to reference.
          </p>
        </PolicySection>

        <PolicySection title="Tables & Figures">
          <p>
            Number tables and figures sequentially and reference each one in
            the text. Each needs a concise caption that makes it
            interpretable without reading the full article. Figures should
            be submitted at a resolution that stays legible at publication
            size; a figure that only works enlarged usually means it&apos;s
            carrying too much information for one panel.
          </p>
        </PolicySection>

        <PolicySection title="References & Citation Style">
          <p>
            Use APA style (author-date in-text citations, alphabetized
            reference list) unless your subfield has a strongly established
            alternative convention — note this in your cover letter if so.
            Every in-text citation must appear in the reference list and
            vice versa; mismatches are one of the most common desk-reject
            reasons.
          </p>
        </PolicySection>

        <PolicySection title="Supplementary Material & Data Availability">
          <p>
            Supplementary material (extended datasets, additional figures,
            code) can be submitted alongside the manuscript and is linked
            from the published article. Include a data availability
            statement describing where the underlying data can be accessed,
            or explaining why it can&apos;t be shared (e.g. participant
            privacy) — see our{" "}
            <Link href="/ethics" className="text-teal hover:text-teal-soft">
              Publication Ethics
            </Link>{" "}
            policy.
          </p>
        </PolicySection>

        <PolicySection title="Required Declarations">
          <p>
            Every submission needs, typically in an unnumbered section
            before the references: a funding statement (naming funders and
            grant numbers, or stating there was none), a conflict-of-interest
            declaration, an author contribution statement (who did what —
            a sentence per author is enough), and an ethics statement with
            IRB/ethics-committee approval numbers where applicable. If any
            part of the manuscript used AI assistance, disclose it per our{" "}
            <Link href="/ai-policy" className="text-teal hover:text-teal-soft">
              AI-Use Policy
            </Link>
            .
          </p>
        </PolicySection>

        <PolicySection title="Submission & Revision Procedure">
          <p>
            Submission requires an author account — register, then submit
            through your dashboard. You&apos;ll receive a reference ID
            immediately and status updates as the manuscript moves through
            desk screening, review, and decision. If revisions are
            requested, resubmit through the same submission with a
            point-by-point response to reviewer comments; revised
            manuscripts are typically returned to the original reviewers.
            See{" "}
            <Link href="/about" className="text-teal hover:text-teal-soft">
              Peer Review Process
            </Link>{" "}
            for the full review timeline.
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
