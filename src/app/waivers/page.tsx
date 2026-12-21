import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { WAIVER_INTRO_PARAGRAPHS, WAIVER_SECTIONS } from "@/data/waivers";
import { CONTACT_EMAIL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Waiver and Discount Policy",
  description:
    "Inaugural 100% APC waiver, country-based waivers, hardship waivers, and student/independent researcher discounts at Crossfield Journal.",
  alternates: { canonical: absoluteUrl("waivers") },
};

export default function WaiversPage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        eyebrow="For Authors"
        title="Waiver and Discount Policy"
        description="Article processing charge waivers and discounts to ensure financial limitations never prevent publication of high-quality scholarly work."
      />

      <div className="mt-8 flex flex-col gap-3 border-t border-rule pt-8 text-sm leading-relaxed text-ink-soft">
        {WAIVER_INTRO_PARAGRAPHS.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-8 divide-y divide-rule border-t border-rule text-sm leading-relaxed text-ink-soft">
        {WAIVER_SECTIONS.map((section) => (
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
              {section.countryGroups ? (
                <div className="mt-2 grid gap-4 sm:grid-cols-2">
                  {section.countryGroups.map((group) => (
                    <div key={group.label} className="border border-rule bg-paper-alt/40 p-4">
                      <h3 className="font-serif text-sm font-semibold text-ink">{group.label}</h3>
                      <ul className="mt-3 grid grid-cols-1 gap-x-4 gap-y-1 text-xs text-ink-soft sm:grid-cols-2">
                        {group.countries.map((country) => (
                          <li key={country}>{country}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : null}
              {section.closingParagraphs?.map((paragraph, i) => (
                <p key={`c-${i}`}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-8 border-t border-rule pt-8 text-sm text-ink-soft">
        <p>
          For administrative waiver inquiries, contact{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:text-teal-soft">
            {CONTACT_EMAIL}
          </a>
          , or proceed to{" "}
          <Link href="/submit" className="text-teal hover:text-teal-soft">
            Submit a Manuscript
          </Link>{" "}
          or{" "}
          <Link href="/policies" className="text-teal hover:text-teal-soft">
            Publication Policies
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
