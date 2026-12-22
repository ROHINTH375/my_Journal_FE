import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import SubmissionForm from "@/components/submission-form";
import { getEnvOjsLinks } from "@/lib/ojs";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Submit a Manuscript",
  description: "Submit a manuscript through our Open Journal Systems (OJS) editorial portal.",
  path: "submit",
});

export default function SubmitPage() {
  const ojs = getEnvOjsLinks();

  if (ojs.submitUrl) {
    return (
      <Container className="max-w-3xl py-16">
        <SectionHeading
          as="h1"
          eyebrow="Authors"
          title="Submit a Manuscript"
          description="Submissions, revisions, and single-anonymous peer review are managed directly in our Open Journal Systems (OJS) portal."
        />

        <div className="mt-10 border border-rule bg-paper-alt p-8">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            OJS Editorial Portal
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold text-ink">
            Ready to submit your manuscript?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-soft">
            Sign in or register an author account in OJS to upload your manuscript, track peer review,
            and respond to editorial decisions. Accepted articles are published directly to this site.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={ojs.submitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-teal-soft hover:bg-teal-soft"
            >
              Start Submission in OJS &rarr;
            </a>
            {ojs.loginUrl ? (
              <a
                href={ojs.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
              >
                Author / Reviewer Login
              </a>
            ) : null}
            {ojs.registerUrl ? (
              <a
                href={ojs.registerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-rule px-5 py-2.5 text-sm text-ink-soft transition-colors hover:border-teal hover:text-teal"
              >
                Register Account
              </a>
            ) : null}
          </div>

          <p className="mt-6 border-t border-rule pt-4 text-xs text-ink-soft">
            Before submitting, review our{" "}
            <Link href="/guidelines" className="font-medium text-teal hover:text-teal-soft">
              Author Guidelines
            </Link>{" "}
            and{" "}
            <Link href="/ethics" className="font-medium text-teal hover:text-teal-soft">
              Publication Ethics
            </Link>
            .
          </p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        as="h1"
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
