import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { PUBLICATION_POLICIES } from "@/data/policies";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Publication Policies",
  description:
    "Editorial, peer review, ethics, AI usage, open access, copyright, preservation, and governance policies for Crossfield Journal.",
  path: "policies",
});

export default function PoliciesPage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Governance"
        title="Publication Policies"
        description="Standards governing editorial independence, single-anonymous peer review, publication ethics, open access, and research integrity at Crossfield Journal."
      />

      <nav
        aria-label="Policy sections"
        className="mt-10 border border-rule bg-paper-alt/40 p-5 text-xs"
      >
        <p className="font-mono uppercase tracking-[0.14em] text-ink-soft">Contents</p>
        <ol className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {PUBLICATION_POLICIES.map((policy) => (
            <li key={policy.slug}>
              <a href={`#${policy.slug}`} className="text-teal hover:text-teal-soft">
                {policy.number}. {policy.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mt-10 divide-y divide-rule border-t border-rule text-sm leading-relaxed text-ink-soft">
        {PUBLICATION_POLICIES.map((policy) => (
          <section key={policy.slug} id={policy.slug} className="scroll-mt-28 py-8">
            <h2 className="font-serif text-xl text-ink">
              {policy.number}. {policy.title}
            </h2>
            <div className="mt-3 flex flex-col gap-3">
              {policy.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {policy.bullets ? (
                <ul className="list-disc space-y-1 pl-5">
                  {policy.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {policy.closingParagraphs?.map((paragraph, i) => (
                <p key={`c-${i}`}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-8 border-t border-rule pt-8 text-sm text-ink-soft">
        <p>
          For manuscript preparation rules, see{" "}
          <Link href="/guidelines" className="text-teal hover:text-teal-soft">
            Instructions for Authors
          </Link>
          , or review our{" "}
          <Link href="/aim-and-scope" className="text-teal hover:text-teal-soft">
            Aim and Scope
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
