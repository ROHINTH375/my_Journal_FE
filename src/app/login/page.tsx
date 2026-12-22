import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { getEnvOjsLinks } from "@/lib/ojs";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Log In",
  description: "Author, reviewer, and editor login via Open Journal Systems (OJS).",
  path: "login",
  noIndex: true,
});

export default function LoginPage() {
  const ojs = getEnvOjsLinks();

  return (
    <Container className="max-w-lg py-16">
      <SectionHeading
        as="h1"
        eyebrow="Portal"
        title="Log In via OJS"
        description="Author submissions, peer reviews, and editorial management all run in Open Journal Systems (OJS)."
      />

      <div className="mt-8 flex flex-col gap-3 border border-rule bg-paper-alt p-6">
        {ojs.loginUrl ? (
          <a
            href={ojs.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-teal bg-teal px-5 py-2.5 text-center text-sm font-medium text-paper transition-colors hover:border-teal-soft hover:bg-teal-soft"
          >
            Author &amp; Reviewer Login (OJS) &rarr;
          </a>
        ) : null}
        {ojs.editorialUrl ? (
          <a
            href={ojs.editorialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-ink-soft px-5 py-2.5 text-center text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Editor / Admin Login (OJS)
          </a>
        ) : null}
        {ojs.registerUrl ? (
          <a
            href={ojs.registerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-rule px-5 py-2.5 text-center text-sm text-ink-soft transition-colors hover:border-teal hover:text-teal"
          >
            Register as Author or Reviewer
          </a>
        ) : null}
        <p className="mt-2 text-center text-xs text-ink-soft">
          Looking for the site sync panel?{" "}
          <Link href="/admin/login" className="font-medium text-teal hover:text-teal-soft">
            Catalog Sync Admin
          </Link>
        </p>
      </div>
    </Container>
  );
}
