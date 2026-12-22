import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "AI-Use Policy",
  description: "Crossfield's policy on AI-assisted writing, research, and review — for authors, reviewers, and editors.",
  path: "ai-policy",
});

export default function AiPolicyPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Policies"
        title="AI-Use Policy"
        description="Generative AI tools are now part of how research gets written and reviewed. This is what we require to be disclosed, and where the line sits."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="For Authors" defaultOpen>
          <p>
            Authors may use generative AI tools (e.g. for language editing,
            summarizing background literature, or drafting code) as part of
            preparing a manuscript, provided its use is disclosed in the
            methods or acknowledgments section — describing what the tool
            was used for. AI tools cannot be listed as an author: authorship
            requires the ability to take responsibility for the work, which
            an AI system cannot do.
          </p>
          <p>
            Authors remain fully responsible for the accuracy, originality,
            and integrity of everything in the manuscript, including any
            content produced with AI assistance. Fabricated citations,
            data, or findings introduced through AI use are treated as
            research misconduct under our{" "}
            <Link href="/ethics" className="text-teal hover:text-teal-soft">
              Publication Ethics
            </Link>{" "}
            policy, regardless of intent.
          </p>
        </PolicySection>

        <PolicySection title="For Reviewers">
          <p>
            Reviewers may not upload manuscript text to public generative AI
            tools to help draft a review — doing so shares unpublished,
            confidential material with a third-party system outside the
            journal&apos;s control, which breaches reviewer confidentiality
            regardless of the tool&apos;s terms of service. AI tools may be
            used for a reviewer&apos;s own reference material, not the
            manuscript itself.
          </p>
        </PolicySection>

        <PolicySection title="For Editors">
          <p>
            Editorial decisions are made by human editors. AI tools are not
            used to make or substantively inform accept/reject decisions.
            Editors may use AI-assisted tools for administrative tasks (e.g.
            formatting checks) that don&apos;t involve exposing unpublished
            manuscript content to external systems.
          </p>
        </PolicySection>

        <PolicySection title="Disclosure Format">
          <p>
            Where AI assistance is disclosed, we ask for the tool name, its
            general purpose (e.g. language editing, code generation,
            literature summarization), and confirmation that outputs were
            reviewed and verified by the author. This can go in the
            acknowledgments section or a dedicated AI-use statement,
            consistent with our{" "}
            <Link href="/guidelines" className="text-teal hover:text-teal-soft">
              Instructions for Authors
            </Link>
            .
          </p>
        </PolicySection>
      </div>
    </Container>
  );
}
