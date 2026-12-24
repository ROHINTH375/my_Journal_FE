import type { Metadata } from "next";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Publication Ethics",
  description: "Crossfield's publication ethics and malpractice statement — misconduct, authorship, conflicts of interest, and research ethics.",
  path: "ethics",
});

export default function EthicsPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Policies"
        title="Publication Ethics & Malpractice Statement"
        description="Crossfield follows the Committee on Publication Ethics (COPE) Core Practices. This page sets out how we handle misconduct, authorship, conflicts of interest, and research ethics."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="Research & Publication Misconduct" defaultOpen>
          <p>
            Misconduct covers fabrication (reporting data or results that
            were never collected), falsification (manipulating data,
            processes, or images so the research record is inaccurate), and
            plagiarism (presenting another person&apos;s words, data, or
            ideas as one&apos;s own without attribution).
          </p>
          <p>
            Suspected misconduct — raised by an editor, reviewer, reader, or
            similarity-screening report — is investigated by an editor not
            involved in handling the manuscript, following COPE&apos;s
            flowcharts. Authors are given the opportunity to respond before
            any decision is made. Confirmed misconduct results in rejection
            or retraction and may be reported to the author&apos;s
            institution or funder.
          </p>
        </PolicySection>

        <PolicySection title="Similarity Screening">
          <p>
            Submissions are run through similarity-detection software before
            being sent for review in alignment with COPE guidance and
            University Grants Commission (UGC) academic integrity principles.
            A similarity score is a starting point for editorial judgment,
            not proof of plagiarism on its own — quoted material, standard
            methodology language, and reference lists all inflate a raw
            score. An editor reviews the report and decides whether it
            warrants further inquiry.
          </p>
        </PolicySection>

        <PolicySection title="Duplicate & Redundant Publication">
          <p>
            Manuscripts must be original and not under consideration
            elsewhere. Submitting substantially the same work to more than
            one journal simultaneously, or republishing previously published
            results as if new without clear disclosure and cross-referencing,
            is treated as misconduct and can result in rejection or
            retraction after publication.
          </p>
        </PolicySection>

        <PolicySection title="Authorship & Contributor Disputes">
          <p>
            Every listed author must have made a substantive contribution to
            the work, be able to take public responsibility for the parts
            they contributed, and approve the final manuscript before
            submission. Anyone who contributed materially but doesn&apos;t
            meet authorship criteria should be named in an acknowledgments
            section instead.
          </p>
          <p>
            Disputes over authorship — order, inclusion, or omission — are
            first referred back to the corresponding author to resolve
            directly with co-authors. If that fails, the handling editor
            mediates based on documented contributions; unresolved disputes
            may pause the review process.
          </p>
        </PolicySection>

        <PolicySection title="Conflicts of Interest">
          <p>
            Authors, reviewers, and editors must disclose financial and
            non-financial conflicts of interest — funding sources,
            competing commercial interests, personal relationships, or prior
            collaboration with the authors — before a manuscript enters
            review. A reviewer or editor with an undisclosed or unresolvable
            conflict recuses themselves from that manuscript.
          </p>
        </PolicySection>

        <PolicySection title="Reviewer & Editorial Conduct">
          <p>
            Reviewers must treat manuscripts as confidential, evaluate them
            on scholarly merit alone, decline to review anything they have a
            conflict of interest with, and provide substantive, respectful
            feedback within the agreed timeframe. Reviewers may not use
            unpublished material from a manuscript they're reviewing for
            their own work.
          </p>
          <p>
            Editors make decisions independent of commercial considerations
            and recuse themselves from handling any manuscript where they
            have a personal, financial, or institutional conflict — including
            their own submissions, which are handled entirely by a different
            editor.
          </p>
        </PolicySection>

        <PolicySection title="Human & Animal Research Ethics">
          <p>
            Studies involving human participants must document approval from
            a relevant institutional review board or ethics committee,
            including the approval reference number, in the methods section,
            and confirm that informed consent was obtained. Studies involving
            animal subjects must document approval from the relevant animal
            care and use committee and confirm the work followed applicable
            animal welfare guidelines.
          </p>
        </PolicySection>

        <PolicySection title="Data Integrity & Availability">
          <p>
            Authors are expected to retain the underlying data supporting
            their manuscript and make it available on reasonable request, or
            state clearly why it cannot be shared (e.g. participant privacy).
            Images and figures must accurately represent the underlying data
            — adjustments that obscure, remove, or misrepresent information
            are treated as falsification.
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
