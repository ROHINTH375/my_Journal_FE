import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: "What data Crossfield collects from authors, reviewers, and editors, and why.",
  path: "privacy",
});

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Policies"
        title="Privacy Policy"
        description="What we collect, why we collect it, and how long we keep it."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="What We Collect" defaultOpen>
          <p>
            Creating an author or reviewer account collects your name,
            email address, a hashed password (we never store your password
            in plain text), affiliation, country, and the subject keywords
            you select. Submitting a manuscript additionally collects the
            manuscript file, abstract, author list, and corresponding
            author&apos;s contact details.
          </p>
          <p>
            We don&apos;t collect payment information directly — Article
            Processing Charges, where applicable, are handled by a separate
            payment processor that doesn&apos;t share card details with us.
          </p>
        </PolicySection>

        <PolicySection title="Why We Collect It">
          <p>
            Account and submission data exists to run the editorial
            process: matching manuscripts to reviewers with relevant
            expertise, notifying you of status changes, and producing
            accurate published metadata (author names, affiliations, and
            keywords appear on the published article itself, since that
            information is part of the scholarly record).
          </p>
        </PolicySection>

        <PolicySection title="Who Can See It">
          <p>
            Manuscript content and reviewer identities are kept confidential
            during peer review — Crossfield follows single-anonymous peer
            review, so reviewers&apos; identities remain confidential to
            authors while reviewers see the authors&apos; identities. Editors
            handling a submission can see full
            submission details. Published articles' author names,
            affiliations, and abstracts become public by design, since
            that's what publication means.
          </p>
        </PolicySection>

        <PolicySection title="Retention">
          <p>
            Account data is retained while your account is active. Rejected
            or withdrawn submissions and their files are retained for a
            limited period to support the appeals process described in our{" "}
            <Link href="/complaints" className="text-teal hover:text-teal-soft">
              Complaints &amp; Appeals
            </Link>{" "}
            policy, then deleted. Published article data is retained
            permanently, consistent with our{" "}
            <Link href="/archiving" className="text-teal hover:text-teal-soft">
              preservation policy
            </Link>
            — removing a published article from the record isn&apos;t
            something we do except through a formal retraction.
          </p>
        </PolicySection>

        <PolicySection title="Requesting Your Data">
          <p>
            You can request a copy of the personal data we hold on you, or
            request deletion of an account that has no active or published
            submissions attached to it, by contacting{" "}
            <a href="mailto:editor@crossfieldjournal.org" className="text-teal hover:text-teal-soft">
              editor@crossfieldjournal.org
            </a>
            .
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
