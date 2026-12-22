import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { getEnvOjsLinks } from "@/lib/ojs";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Register",
  description: "Create an author or reviewer account in Open Journal Systems (OJS).",
  path: "register",
  noIndex: true,
});

export default function RegisterPage() {
  const ojs = getEnvOjsLinks();

  return (
    <Container className="max-w-lg py-16">
      <SectionHeading
        as="h1"
        eyebrow="Get Started"
        title="Create an OJS Account"
        description="Authors and reviewers register directly in our Open Journal Systems (OJS) portal."
      />

      <div className="mt-8 flex flex-col gap-3 border border-rule bg-paper-alt p-6">
        {ojs.registerUrl ? (
          <a
            href={ojs.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-teal bg-teal px-5 py-2.5 text-center text-sm font-medium text-paper transition-colors hover:border-teal-soft hover:bg-teal-soft"
          >
            Register in OJS &rarr;
          </a>
        ) : null}
        {ojs.loginUrl ? (
          <a
            href={ojs.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-ink-soft px-5 py-2.5 text-center text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Already registered? Log in to OJS
          </a>
        ) : null}
        <p className="mt-2 text-center text-xs text-ink-soft">
          Return to{" "}
          <Link href="/" className="font-medium text-teal hover:text-teal-soft">
            Home
          </Link>
        </p>
      </div>
    </Container>
  );
}
