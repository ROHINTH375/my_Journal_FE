import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { TERMS_SECTIONS } from "@/data/terms";
import { CONTACT_EMAIL, SITE_URL } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms and Conditions",
  description:
    "Terms and conditions governing website usage, manuscript submission, intellectual property, and editorial authority at Crossfield Journal.",
  path: "terms",
});

export default function TermsPage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Legal & Governance"
        title="Terms and Conditions"
        description="Terms governing access to Crossfield Journal, account registration, manuscript submission, and use of published content."
      />

      <div className="mt-10 divide-y divide-rule border-t border-rule text-sm leading-relaxed text-ink-soft">
        {TERMS_SECTIONS.map((section) => (
          <section key={section.slug} id={section.slug} className="scroll-mt-28 py-7">
            <h2 className="font-serif text-xl text-ink">
              {section.number}. {section.title}
            </h2>
            <div className="mt-3 flex flex-col gap-3">
              {section.paragraphs?.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul className="list-disc space-y-1.5 pl-5">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
              {section.number === "14" ? (
                <p>
                  Website:{" "}
                  <a href={`${SITE_URL}/`} className="text-teal hover:text-teal-soft">
                    {SITE_URL}/
                  </a>
                  <br />
                  Email:{" "}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:text-teal-soft">
                    {CONTACT_EMAIL}
                  </a>
                </p>
              ) : null}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-8 border-t border-rule pt-8 text-sm text-ink-soft">
        <p>
          See also our{" "}
          <Link href="/policies" className="text-teal hover:text-teal-soft">
            Publication Policies
          </Link>{" "}
          and{" "}
          <Link href="/waivers" className="text-teal hover:text-teal-soft">
            Waiver and Discount Policy
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
