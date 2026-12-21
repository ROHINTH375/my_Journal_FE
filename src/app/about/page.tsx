import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import PolicySection from "@/components/policy-section";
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
        <PolicySection title="Aims & Scope" defaultOpen>
          <p>
            Crossfield publishes original, peer-reviewed research that crosses
            conventional disciplinary boundaries — work in the sciences,
            humanities, and social sciences that speaks to more than one
            field at once. We publish research articles only; we don&apos;t
            currently accept reviews, commentaries, or editorials.
          </p>
          <p>
            The journal is fully open access, publishes continuously rather
            than on a fixed issue cycle, and charges authors nothing at
            submission.
          </p>
        </PolicySection>

        <PolicySection title="Peer Review Process">
          <p>
            Crossfield uses double-blind peer review. On submission, a handling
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
            original reviewers for a second round. For how misconduct,
            authorship disputes, and other ethical matters are handled, see
            our{" "}
            <Link href="/ethics" className="text-teal hover:text-teal-soft">
              Publication Ethics
            </Link>{" "}
            page.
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
            Crossfield charges a{" "}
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
        </PolicySection>
      </div>

      <div className="mt-12 border-t border-rule pt-8">
        <h2 className="font-serif text-lg text-ink">More policies</h2>
        <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 text-sm sm:grid-cols-2">
          {[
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
