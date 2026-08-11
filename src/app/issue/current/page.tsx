import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import { getArticlesByIssue, getCurrentIssue } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Current Issue",
  description: "Full table of contents for the current issue of Lattice.",
  alternates: { canonical: absoluteUrl("issue/current") },
};

export default async function CurrentIssuePage() {
  const issue = await getCurrentIssue();
  const articles = await getArticlesByIssue(issue.slug);

  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow={issue.label}
        title="Table of Contents"
        description={`${articles.length} articles in this issue.`}
      />

      <ol className="mt-10 flex flex-col divide-y divide-rule border-y border-rule">
        {articles.map((article, i) => (
          <li key={article.slug} className="grid gap-3 py-8 sm:grid-cols-[2.5rem_1fr] sm:gap-6">
            <span className="font-mono text-sm text-ink-soft sm:pt-1">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div>
              <Link href={`/article/${article.slug}`} className="group">
                <h2 className="font-serif text-xl text-ink transition-colors group-hover:text-teal sm:text-2xl">
                  {article.title}
                </h2>
              </Link>
              <p className="mt-2 text-sm text-ink-soft">
                {article.authors.map((a) => a.name).join(", ")}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
                {article.abstractExcerpt}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                <span className="font-mono text-[11px] text-ink-soft">
                  pp. {article.pages} · DOI: {article.doi}
                </span>
                <div className="flex gap-4">
                  <Link
                    href={`/article/${article.slug}`}
                    className="text-xs font-medium text-teal hover:text-teal-soft"
                  >
                    Read Article
                  </Link>
                  <button
                    type="button"
                    disabled
                    title="PDF download is not yet available — placeholder content"
                    className="cursor-not-allowed text-xs text-ink-soft opacity-60"
                  >
                    PDF
                  </button>
                  <button
                    type="button"
                    disabled
                    title="Full HTML text is not yet available — placeholder content"
                    className="cursor-not-allowed text-xs text-ink-soft opacity-60"
                  >
                    HTML
                  </button>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Container>
  );
}
