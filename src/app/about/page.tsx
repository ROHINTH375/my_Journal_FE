import type { Metadata } from "next";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Policies",
  description: "Peer review process, ethics statement, open access license, and APC waiver policy for Lattice.",
  alternates: { canonical: absoluteUrl("about") },
};

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        eyebrow="About"
        title="About & Policies"
        description="What Lattice is, how manuscripts are reviewed, and the terms under which we publish."
      />

      <div className="mt-10 border-t border-rule">
        <details className="group border-b border-rule py-5" open>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-xl text-ink">Peer Review Process</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-xl text-teal transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-soft">
            <p>
              Lattice uses double-blind peer review. On submission, a handling
              editor performs an initial desk screening for scope, originality,
              and basic methodological soundness — manuscripts that don&apos;t
              pass this stage are returned within five business days without
              full review.
            </p>
            <p>
              Manuscripts that pass screening are sent to at least two
              independent reviewers with relevant subject-matter expertise.
              Reviewers evaluate originality, methodological rigor, clarity of
              argument, and contribution to interdisciplinary scholarship.
            </p>
            <p>
              Editors issue one of four decisions — accept, minor revisions,
              major revisions, or reject — typically within a median of 18
              days of submission. Revised manuscripts may be sent back to the
              original reviewers for a second round.
            </p>
          </div>
        </details>

        <details className="group border-b border-rule py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-xl text-ink">Ethics &amp; COPE Statement</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-xl text-teal transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-soft">
            <p>
              Lattice follows the Committee on Publication Ethics (COPE) Core
              Practices for authorship, conflicts of interest, data integrity,
              and research misconduct. All authors listed on a manuscript must
              have made a substantive contribution to the work and take public
              responsibility for its content.
            </p>
            <p>
              Studies involving human participants or animal subjects must
              document approval from a relevant ethics committee or
              institutional review board, including the approval reference
              number, in the methods section. Authors must disclose all
              financial and non-financial conflicts of interest at submission.
            </p>
            <p>
              Suspected plagiarism, data fabrication, or falsification are
              investigated per COPE flowcharts. Confirmed misconduct results
              in rejection or retraction, and may be reported to the
              author&apos;s institution.
            </p>
          </div>
        </details>

        <details className="group border-b border-rule py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-xl text-ink">Open Access License</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-xl text-teal transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-soft">
            <p>
              Every article Lattice publishes is immediately and permanently
              open access — there is no subscription, paywall, or embargo
              period for readers.
            </p>
            <p>
              Articles are distributed under a{" "}
              <span className="font-mono text-ink">
                Creative Commons Attribution 4.0 International License (CC BY 4.0)
              </span>
              . Authors retain copyright; readers are free to share and adapt
              the work for any purpose, including commercially, provided
              appropriate credit is given.
            </p>
          </div>
        </details>

        <details className="group border-b border-rule py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
            <span className="font-serif text-xl text-ink">
              Article Processing Charges &amp; Waivers
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-xl text-teal transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-soft">
            <p>
              Lattice charges a{" "}
              <span className="font-mono text-ink">$850 USD</span> Article
              Processing Charge (APC) upon acceptance — never at submission,
              and never as a condition of peer review.
            </p>
            <p>
              Full APC waivers are available for corresponding authors
              affiliated with institutions in low- and middle-income countries
              per the World Bank classification. Partial waivers are
              considered case-by-case for independent researchers and authors
              without institutional funding.
            </p>
            <p>
              Waiver requests are reviewed by an editor not involved in the
              manuscript&apos;s peer review, and have no bearing on the
              editorial decision.
            </p>
          </div>
        </details>
      </div>
    </Container>
  );
}
