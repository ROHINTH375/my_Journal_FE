import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { CONTACT_EMAIL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Publication Charges (APC)",
  description:
    "Article Processing Charges (APC), zero submission fees, inaugural 100% APC waiver, and waiver/refund policies for Crossfield Journal.",
  alternates: { canonical: absoluteUrl("publication-charges") },
};

export default function PublicationChargesPage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        eyebrow="For Authors"
        title="Article Processing Charges (APC)"
        description="Transparent publication charges, zero submission or peer-review fees, and 100% inaugural APC waivers for our first two issues."
      />

      <div className="mt-10 grid gap-6 border-t border-rule pt-10 sm:grid-cols-3">
        <div className="border border-rule bg-paper-alt/40 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            Submission &amp; Review
          </p>
          <p className="mt-3 font-serif text-3xl text-ink">Free ($0)</p>
          <p className="mt-2 text-sm text-ink-soft">
            Crossfield Journal does not charge manuscript submission or peer review fees.
          </p>
        </div>

        <div className="border border-teal/40 bg-paper-alt/60 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            Inaugural Issues (Issues 1 &amp; 2)
          </p>
          <p className="mt-3 font-serif text-3xl text-ink">100% Waived</p>
          <p className="mt-2 text-sm text-ink-soft">
            All manuscripts accepted for publication in the first two issues receive a 100% APC
            waiver.
          </p>
        </div>

        <div className="border border-rule bg-paper-alt/40 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            Subsequent Issues
          </p>
          <p className="mt-3 font-serif text-3xl text-ink">After Acceptance</p>
          <p className="mt-2 text-sm text-ink-soft">
            Payable only after formal editorial acceptance; subject to country, hardship, and
            student/independent discounts.
          </p>
        </div>
      </div>

      <div className="mt-10 divide-y divide-rule border-t border-rule text-sm leading-relaxed text-ink-soft">
        <section className="py-7">
          <h2 className="font-serif text-xl text-ink">1. When Charges Apply</h2>
          <p className="mt-3">
            Crossfield Journal is fully open access: all published articles are immediately free to
            read and download with no subscription or paywall. To support editorial operations,
            peer-review infrastructure, and long-term digital archiving, an Article Processing
            Charge (APC) applies only after a manuscript is formally accepted for publication —
            never at submission, and never during peer review.
          </p>
        </section>

        <section className="py-7">
          <h2 className="font-serif text-xl text-ink">2. Inaugural Publication Waiver</h2>
          <p className="mt-3">
            Under our Inaugural Publication Waiver, <strong>all manuscripts accepted for
            publication in the first two issues receive a 100% APC waiver</strong>. The standard
            fee schedule for subsequent issues will be published on this page prior to Issue 3.
          </p>
        </section>

        <section className="py-7">
          <h2 className="font-serif text-xl text-ink">3. Waivers &amp; Discounts</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>
              <strong>Low-income countries:</strong> 100% APC waiver (World Bank classification).
            </li>
            <li>
              <strong>Lower-middle-income countries (GDP below $200B USD):</strong> 50% APC waiver.
            </li>
            <li>
              <strong>Financial hardship waiver:</strong> Partial or full waiver for unfunded
              authors experiencing documented financial hardship.
            </li>
            <li>
              <strong>Student &amp; independent researcher discount:</strong> 25% discount for
              eligible unfunded postgraduate, doctoral, and independent researchers.
            </li>
          </ul>
          <p className="mt-3">
            See the full{" "}
            <Link href="/waivers" className="text-teal hover:text-teal-soft">
              Waiver and Discount Policy
            </Link>{" "}
            for eligible country lists and application instructions.
          </p>
        </section>

        <section className="py-7">
          <h2 className="font-serif text-xl text-ink">4. Editorial Independence &amp; Refunds</h2>
          <p className="mt-3">
            Waiver requests and ability to pay never influence manuscript evaluation or editorial
            decisions. Once an APC is paid, refund eligibility is governed by our{" "}
            <Link href="/refund-policy" className="text-teal hover:text-teal-soft">
              Refund and Cancellation Policy
            </Link>
            .
          </p>
          <p className="mt-3">
            For APC or waiver questions, contact{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:text-teal-soft">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
