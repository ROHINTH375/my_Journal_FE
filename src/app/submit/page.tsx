import type { Metadata } from "next";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import SubmissionForm from "@/components/submission-form";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Submit a Manuscript",
  description: "Submit a manuscript to Lattice — a Journal of Interdisciplinary Research.",
  alternates: { canonical: absoluteUrl("submit") },
};

export default function SubmitPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        eyebrow="Authors"
        title="Submit a Manuscript"
        description="Four short steps: manuscript details, authors, corresponding author contact, and a final review before you submit."
      />
      <div className="mt-10">
        <SubmissionForm />
      </div>
    </Container>
  );
}
