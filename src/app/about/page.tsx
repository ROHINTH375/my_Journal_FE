import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
import {
  AIM_PARAGRAPHS,
  ARTICLE_TYPES,
  EDITORIAL_STANDARDS_PARAGRAPHS,
  SCOPE_AREAS,
} from "@/data/aim-scope";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About & Policies",
  description: "Aims and scope, peer review process, open access license, and APC waiver policy for Crossfield.",
  alternates: { canonical: absoluteUrl("about") },
};

export default function AboutPage() {
  return (
    <Container className="max-w-3xl py-16">
      <SectionHeading
        eyebrow="About"
        title="About & Policies"
        description="What Crossfield is, how manuscripts are reviewed, and the terms under which we publish."
      />

      <div className="mt-10 border-t border-rule">
        <PolicySection title="Aim and Scope" defaultOpen>
          <h3 className="font-serif text-base text-ink">Aim</h3>
          {AIM_PARAGRAPHS.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <h3 className="mt-3 font-serif text-base text-ink">Scope</h3>
          <p>
            The journal welcomes high-quality submissions in, but not limited to, the following
            research areas:
          </p>
          <div className="mt-2 grid gap-4 sm:grid-cols-2">
            {SCOPE_AREAS.map((area) => (
              <div key={area.number} className="border border-rule bg-paper-alt/40 p-4">
                <h4 className="font-serif text-sm font-semibold text-ink">
                  {area.number}. {area.title}
                </h4>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-ink-soft">
                  {area.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mt-3 font-serif text-base text-ink">Types of Articles</h3>
          <p>Crossfield Journal considers the following manuscript categories:</p>
          <ul className="list-disc space-y-1 pl-5">
            {ARTICLE_TYPES.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>

          <h3 className="mt-3 font-serif text-base text-ink">Editorial and Research Standards</h3>
          {EDITORIAL_STANDARDS_PARAGRAPHS.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </PolicySection>

        <PolicySection title="Peer Review Process">
          <p>
            Crossfield uses double-anonymous peer review, in which the
            identities of authors and reviewers are concealed from each other
            during peer review. Each manuscript undergoes preliminary
            editorial screening followed, where appropriate, by evaluation from
            at least two independent subject experts.
          </p>
          <p>
            Editorial decisions may include acceptance, minor revision, major
            revision, or rejection, with the final publication decision resting
            with the responsible editor or Editor-in-Chief. For how
            misconduct, authorship disputes, and other ethical matters are
            handled, see our{" "}
            <Link href="/policies" className="text-teal hover:text-teal-soft">
              Publication Policies
            </Link>{" "}
            and{" "}
            <Link href="/ethics" className="text-teal hover:text-teal-soft">
              Publication Ethics
            </Link>{" "}
            pages.
          </p>
        </PolicySection>

        <PolicySection title="Open Access License">
          <p>
            Every article Crossfield publishes is immediately and permanently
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
        </PolicySection>

        <PolicySection title="Article Processing Charges & Waivers">
          <p>
            All manuscripts accepted for publication in the{" "}
            <span className="font-mono text-ink">first two issues</span> receive
            a <span className="font-mono text-ink">100% inaugural APC waiver</span>.
            Otherwise, Crossfield charges an Article Processing Charge (APC)
            upon acceptance — never at submission, and never as a condition of
            peer review.
          </p>
          <p>
            Country-based waivers apply per World Bank income classifications
            (100% for low-income countries; 50% for lower-middle-income
            countries), alongside financial hardship waivers and a 25% discount
            for eligible unfunded postgraduate, doctoral, and independent
            researchers. Requests are assessed independently of peer review.{" "}
            <Link href="/waivers" className="text-teal hover:text-teal-soft">
              Read the full Waiver and Discount Policy
            </Link>
            .
          </p>
        </PolicySection>
      </div>

      <div className="mt-12 border-t border-rule pt-8">
        <h2 className="font-serif text-lg text-ink">More policies</h2>
        <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          {[
            { href: "/policies", label: "Publication Policies (All 19 Policies)" },
            { href: "/waivers", label: "Waiver and Discount Policy" },
            { href: "/refund-policy", label: "Refund and Cancellation Policy" },
            { href: "/terms", label: "Terms and Conditions" },
            { href: "/aim-and-scope", label: "Aim and Scope" },
            { href: "/ethics", label: "Publication Ethics & Malpractice Statement" },
            { href: "/guidelines", label: "Instructions for Authors" },
            { href: "/corrections", label: "Corrections, Retractions & Expressions of Concern" },
            { href: "/complaints", label: "Complaints & Appeals" },
            { href: "/ai-policy", label: "AI-Use Policy" },
            { href: "/archiving", label: "Preservation & Archiving" },
            { href: "/privacy", label: "Privacy Policy" },
            { href: "/publisher", label: "Publisher Information & Contact" },
          ].map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="text-teal hover:text-teal-soft">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
