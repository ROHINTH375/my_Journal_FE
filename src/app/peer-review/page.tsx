import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Peer Review Policy",
  description:
    "Single-anonymous peer review process, editorial screening, reviewer assignment, and editorial independence at Crossfield Journal.",
  path: "peer-review",
});

const PROCESS_STEPS: { number: string; title: string; body: string; bullets?: string[] }[] = [
  {
    number: "1",
    title: "Initial Editorial Screening",
    body: "Manuscripts are evaluated for relevance to the journal's aims and scope, originality, formatting and compliance with publication ethics.",
  },
  {
    number: "2",
    title: "Originality Screening",
    body: "Manuscripts are assessed for plagiarism, inappropriate duplication and potential research integrity concerns.",
  },
  {
    number: "3",
    title: "Reviewer Assignment",
    body: "Suitable manuscripts are assigned to at least two independent reviewers with relevant subject expertise.",
  },
  {
    number: "4",
    title: "Peer Review Evaluation",
    body: "Reviewers assess originality, novelty, significance, methodological rigor, technical accuracy, clarity and academic contribution.",
  },
  {
    number: "5",
    title: "Editorial Decision",
    body: "Based on reviewer recommendations and independent editorial assessment, the manuscript may receive one of the following decisions:",
    bullets: ["Accept", "Minor Revision", "Major Revision", "Reject"],
  },
  {
    number: "6",
    title: "Revision and Re-evaluation",
    body: "Revised manuscripts may undergo further editorial assessment or peer review.",
  },
  {
    number: "7",
    title: "Final Acceptance",
    body: "The responsible editor or Editor-in-Chief makes the final publication decision.",
  },
];

export default function PeerReviewPage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Journal Policies"
        title="Peer Review Policy"
        description="Crossfield Journal follows a single-anonymous peer review process to ensure the academic quality, originality, integrity and scientific significance of published research."
      />

      <div className="mt-10 flex flex-col gap-10 border-t border-rule pt-8 text-sm leading-relaxed text-ink-soft">
        <section className="flex flex-col gap-3">
          <p>
            Crossfield Journal follows a single-anonymous peer review process to ensure the academic
            quality, originality, integrity and scientific significance of published research.
          </p>
          <p>
            Under this review model, reviewers are aware of the authors&apos; identities and
            institutional affiliations, while the reviewers&apos; identities remain confidential to
            the authors.
          </p>
        </section>

        <section>
          <h2 className="font-serif text-2xl text-ink">Peer Review Process</h2>
          <ol className="mt-6 divide-y divide-rule border-t border-rule">
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="py-5">
                <p className="text-ink">
                  <span className="font-mono text-xs text-teal">{step.number}.</span>{" "}
                  <strong>{step.title}:</strong>{" "}
                  <span className="text-ink-soft">{step.body}</span>
                </p>
                {step.bullets ? (
                  <ul className="mt-2 list-disc space-y-1 pl-8 text-ink-soft">
                    {step.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </section>

        <section className="flex flex-col gap-3 border-t border-rule pt-8">
          <h2 className="font-serif text-2xl text-ink">
            Confidentiality and Editorial Independence
          </h2>
          <p>
            Reviewers must maintain manuscript confidentiality, provide constructive and impartial
            feedback, and disclose potential conflicts of interest.
          </p>
          <p>
            Editorial decisions shall be based solely on academic merit, research quality and
            ethical compliance, regardless of the authors&apos; nationality, institutional
            affiliation, financial circumstances or APC waiver eligibility.
          </p>
          <p>
            Payment of publication charges does not guarantee acceptance or influence editorial
            decisions.
          </p>
        </section>

        <div className="border-t border-rule pt-8">
          <p>
            See also our{" "}
            <Link href="/policies" className="text-teal hover:text-teal-soft">
              Publication Policies
            </Link>
            ,{" "}
            <Link href="/ethics" className="text-teal hover:text-teal-soft">
              Publication Ethics
            </Link>
            , and{" "}
            <Link href="/waivers" className="text-teal hover:text-teal-soft">
              Waiver and Discount Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </Container>
  );
}
