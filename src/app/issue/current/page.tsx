import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import OpenAccessBadge from "@/components/open-access-badge";
import { getArticlesByIssue, getCurrentIssue } from "@/lib/content";
import { formatArticleType } from "@/data/types";
import { buildPageMetadata } from "@/lib/seo";
import { resolveApiFileUrl } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Current Issue",
  description: "Full table of contents for the current issue of Crossfield.",
  path: "issue/current",
});

export default async function CurrentIssuePage() {
  const issue = await getCurrentIssue();
  if (!issue) {
    return (
      <Container className="max-w-3xl py-16">
        <SectionHeading
          as="h1"
          eyebrow="Current Issue"
          title="Inaugural Issue Upcoming"
          description="No issues have been published yet. Crossfield Journal is open for submissions across all covered disciplines."
        />
        <div className="mt-8 border border-rule bg-paper-alt p-8 text-sm leading-relaxed text-ink-soft">
          <p>
            All manuscripts accepted for publication in the first two issues receive a{" "}
            <strong className="text-ink">100% inaugural APC waiver</strong>.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/submit"
              className="border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-teal-soft hover:bg-teal-soft"
            >
              Submit a Manuscript
            </Link>
            <Link
              href="/manuscript-template"
              className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
            >
              Download Templates
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  const articles = await getArticlesByIssue(issue.slug);

  return (
    <Container className="py-16">
      <SectionHeading
        as="h1"
        eyebrow={`Vol. ${issue.volume}, No. ${issue.number} (${issue.year}) · ${issue.label}`}
        title="Table of Contents"
        description={`${articles.length} open-access peer-reviewed ${articles.length === 1 ? "article" : "articles"} in this issue.`}
      />

      <ol className="mt-10 flex flex-col divide-y divide-rule border-y border-rule">
        {articles.map((article) => {
          const pdfHref = resolveApiFileUrl(article.fileUrl);
          return (
            <li key={article.slug} className="py-7">
              <p className="flex flex-wrap items-center gap-x-2 text-xs uppercase tracking-wide text-ink-soft">
                <span>{formatArticleType(article.articleType)}</span>
                <span aria-hidden="true" className="text-rule">
                  |
                </span>
                <OpenAccessBadge />
              </p>
              <Link href={`/article/${article.slug}`} className="group mt-1 block">
                <h2 className="font-serif text-lg font-bold text-teal transition-colors group-hover:text-teal-soft sm:text-xl">
                  {article.title}
                </h2>
              </Link>
              <p className="mt-1 text-sm text-ink-soft">
                {article.authors.map((a) => a.name).join(", ")}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                First Published: {new Date(article.publishedDate).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-soft">
                {article.abstractExcerpt}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
                <Link
                  href={`/article/${article.slug}`}
                  className="text-xs font-semibold text-teal hover:text-teal-soft"
                >
                  Abstract
                </Link>
                <Link
                  href={`/article/${article.slug}`}
                  className="text-xs font-semibold text-teal hover:text-teal-soft"
                >
                  Full text
                </Link>
                {pdfHref ? (
                  <a
                    href={pdfHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-teal hover:text-teal-soft"
                  >
                    Full-Text PDF
                  </a>
                ) : (
                  <span
                    title="PDF not available for this article"
                    className="cursor-not-allowed text-xs font-semibold text-ink-soft opacity-60"
                  >
                    PDF
                  </span>
                )}
                <span className="font-mono text-[11px] text-ink-soft">
                  Vol. {issue.volume}, No. {issue.number} ({issue.season ? `${issue.season} ` : ""}{issue.year}) · pp. {article.pages}
                  {article.doi ? ` · DOI: ${article.doi}` : ""}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </Container>
  );
}
