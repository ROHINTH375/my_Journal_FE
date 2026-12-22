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

        <PolicySection title="Title, Abstract &amp; Keywords">
          <p>
            Titles should be concise and descriptive. Abstracts must be
            self-contained (no citations or undefined abbreviations):{" "}
            <strong>200–300 words</strong> for Original Research and Review
            Articles, and <strong>150–250 words</strong> for Perspective
            Articles. Include <strong>4–8 keywords</strong> (<strong>4–6
            keywords</strong> for Perspective Articles) to aid indexing and
            search discovery.
          </p>
        </PolicySection>

        <PolicySection title="Word Limits &amp; Formatting">
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <strong>Original Research Articles:</strong> 4,000–8,000 words
            </li>
            <li>
              <strong>Review Articles:</strong> 5,000–12,000 words (use
              applicable PRISMA guidance for systematic reviews)
            </li>
            <li>
              <strong>Perspective Articles:</strong> 2,000–4,000 words
            </li>
          </ul>
          <p>
            Prepare submissions using our{" "}
            <Link href="/manuscript-template" className="text-teal hover:text-teal-soft">
              official Word (.docx) templates
            </Link>
            , replace all bracketed instructions, use editable tables and
            equations, and keep author identities visible (Crossfield uses
            single-anonymous peer review).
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

        <PolicySection title="References &amp; Citation Style">
          <p>
            Use <strong>APA 7th edition</strong> style and include verified DOI
            links wherever available. Every in-text citation must appear in
            the reference list and vice versa; mismatches are one of the most
            common desk-reject reasons.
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

        <PolicySection title="Submission &amp; Revision Procedure">
          <p>
            Submission requires an account in our{" "}
            <Link href="/submit" className="text-teal hover:text-teal-soft">
              OJS Editorial Portal
            </Link>{" "}
            (you can register with email or Sign in with Google). You&apos;ll
            receive a manuscript ID upon submission and automated email
            updates as your paper progresses. Revised manuscripts must include a
            point-by-point response to reviewer comments. See our{" "}
            <Link href="/peer-review" className="text-teal hover:text-teal-soft">
              Peer Review Policy
            </Link>{" "}
            for full review stages.
          </p>
        </PolicySection>

        <PolicySection title="Article Processing Charges (APC) &amp; Waivers">
          <p>
            Crossfield Journal charges <strong>no submission or peer review fees</strong>.
            All manuscripts accepted for publication in the{" "}
            <strong>first two issues receive a 100% inaugural APC waiver</strong>.
          </p>
          <p>
            Where Article Processing Charges apply in subsequent issues, fees
            become payable only after formal acceptance and never influence
            editorial decisions. Country-based waivers (100% low-income, 50%
            lower-middle-income), financial hardship waivers, and 25% student
            or independent researcher discounts are available. See{" "}
            <Link href="/publication-charges" className="text-teal hover:text-teal-soft">
              Publication Charges
            </Link>
            ,{" "}
            <Link href="/waivers" className="text-teal hover:text-teal-soft">
              Waiver and Discount Policy
            </Link>
            , and{" "}
            <Link href="/refund-policy" className="text-teal hover:text-teal-soft">
              Refund and Cancellation Policy
            </Link>
            .
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
