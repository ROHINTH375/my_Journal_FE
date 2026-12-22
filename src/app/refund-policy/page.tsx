import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { CONTACT_EMAIL } from "@/lib/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund and Cancellation Policy",
  description:
    "Refund eligibility, withdrawal evaluation, processing timelines, and APC cancellation terms for Crossfield Journal.",
  path: "refund-policy",
});

const REFUND_CONDITIONS = [
  "Duplicate or erroneous payments are eligible for a full refund.",
  "If the journal cancels publication for administrative reasons unrelated to author misconduct, the APC will be refunded in full.",
  "Withdrawal after acceptance but before publication will be evaluated based on documented production expenses already incurred.",
  "After publication, APCs are ordinarily non-refundable, except where required by applicable law or where the journal is responsible for a material service failure.",
  "Retraction resulting from proven author misconduct does not ordinarily qualify for a refund.",
];

export default function RefundPolicyPage() {
  return (
    <Container className="max-w-4xl py-16">
      <SectionHeading
        as="h1"
        eyebrow="Legal & Governance"
        title="Refund and Cancellation Policy"
        description="Transparent conditions governing article processing charge refunds, cancellations, and administrative processing timelines."
      />

      <div className="mt-10 flex flex-col gap-5 border-t border-rule pt-8 text-sm leading-relaxed text-ink-soft">
        <p>Crossfield Journal does not charge manuscript submission or peer review fees.</p>

        <p>
          Where article processing charges apply, the following conditions shall govern refund
          requests:
        </p>

        <ul className="list-disc space-y-2 pl-5">
          {REFUND_CONDITIONS.map((condition) => (
            <li key={condition}>{condition}</li>
          ))}
        </ul>

        <p>
          Refund requests must include the manuscript identification number, payment receipt and
          reason for requesting the refund.
        </p>

        <p>
          Approved refunds will normally be initiated within 7–14 business days, subject to
          payment provider processing times.
        </p>

        <p>Nothing in this policy limits statutory consumer rights.</p>
      </div>

      <div className="mt-10 border-t border-rule pt-8 text-sm text-ink-soft">
        <p>
          To submit a refund request, email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-teal hover:text-teal-soft">
            {CONTACT_EMAIL}
          </a>
          . See also our{" "}
          <Link href="/waivers" className="text-teal hover:text-teal-soft">
            Waiver and Discount Policy
          </Link>{" "}
          and{" "}
          <Link href="/terms" className="text-teal hover:text-teal-soft">
            Terms and Conditions
          </Link>
          .
        </p>
      </div>
    </Container>
  );
}
