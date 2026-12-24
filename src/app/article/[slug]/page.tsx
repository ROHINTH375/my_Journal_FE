import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CitationBlock from "@/components/citation-block";
import Container from "@/components/container";
import ReadingProgress from "@/components/reading-progress";
import OpenAccessBadge from "@/components/open-access-badge";
import { getArticleBySlug, getArticles, getIssueBySlug } from "@/lib/content";
import {
  ISSN_ONLINE,
  JOURNAL_FULL_TITLE,
  LICENSE_NAME,
  LICENSE_URL,
  absoluteUrl,
  resolveApiFileUrl,
  safeExternalUrl,
  safeJsonLd,
} from "@/lib/site";
import { DEFAULT_OG_IMAGE, OG_IMAGE_URL } from "@/lib/seo";
import { buildArticleJsonLd, buildArticleScholarMeta } from "@/lib/scholar";
import { formatArticleType } from "@/data/types";

export async function generateStaticParams() {
  const articles = await getArticles();
  if (articles.length === 0) {
    return [{ slug: "_none" }];
  }
  return articles.map((article) => ({ slug: article.slug }));
}

// Every valid slug is enumerated above; anything else is a genuine 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/article/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "_none") {
    return {
      title: "Articles",
      robots: { index: false, follow: false },
    };
  }
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  const issue = await getIssueBySlug(article.issueSlug);
  const url = absoluteUrl(`article/${article.slug}`);
  const pdfUrl = resolveApiFileUrl(article.fileUrl);

  return {
    title: article.title,
    description: article.abstractExcerpt,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.abstractExcerpt,
      url,
      publishedTime: article.publishedDate,
      authors: article.authors.map((a) => a.name),
      section: formatArticleType(article.articleType),
      tags: article.keywords,
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.abstractExcerpt,
      images: [OG_IMAGE_URL],
    },
    other: buildArticleScholarMeta(article, issue, url, pdfUrl),
  };
}

export default async function ArticlePage({ params }: PageProps<"/article/[slug]">) {
  const { slug } = await params;
  if (slug === "_none") {
    return (
      <Container className="max-w-2xl py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Articles</p>
        <h1 className="mt-3 font-serif text-3xl text-ink">No articles published yet</h1>
        <p className="mt-4 text-sm text-ink-soft">
          Crossfield Journal is currently open for inaugural submissions.
        </p>
      </Container>
    );
  }
  const article = await getArticleBySlug(slug);
  if (!article) notFound();
  const issue = await getIssueBySlug(article.issueSlug);
  const pdfUrl = resolveApiFileUrl(article.fileUrl);

  const dateLabel = (iso: string) =>
    new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const publishedLabel = dateLabel(article.publishedDate);
  const url = absoluteUrl(`article/${article.slug}`);
  const vol = issue?.volume ?? article.volume;
  const issueNum = issue?.number ?? article.issueNumber;
  const pubYear = issue?.year ?? article.year ?? new Date(article.publishedDate).getUTCFullYear();
  const articleTypeLabel = formatArticleType(article.articleType);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildArticleJsonLd(article, issue, url)) }}
      />
      <ReadingProgress />
      <Container className="max-w-3xl py-16">
        <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
          <span>{articleTypeLabel}</span>
          <span aria-hidden="true" className="text-rule">
            |
          </span>
          <OpenAccessBadge />
          <span aria-hidden="true" className="text-rule">
            |
          </span>
          <a
            href={safeExternalUrl(article.licenseUrl) || LICENSE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-soft hover:text-teal"
          >
            {article.license || LICENSE_NAME}
          </a>
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-teal">
          {JOURNAL_FULL_TITLE} ·{" "}
          {vol && issueNum ? `Vol. ${vol}, No. ${issueNum} (${pubYear}) · ` : ""}
          {issue ? `${issue.label} · ` : ""}
          {article.articleNumber ? `Article ${article.articleNumber} · ` : ""}
          pp. {article.pages}
        </p>

        <div className="mt-6 flex flex-col gap-3 border-y border-rule py-5">
          {article.authors.map((author) => (
            <div key={author.name}>
              <p className="text-ink">{author.name}</p>
              <p className="text-sm text-ink-soft">
                {author.affiliation} · {author.country}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-ink-soft">
          {article.doi ? (
            <span>
              DOI:{" "}
              <a
                href={`https://doi.org/${article.doi}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal hover:text-teal-soft"
              >
                {article.doi}
              </a>
            </span>
          ) : null}
          {ISSN_ONLINE ? <span>e-ISSN: {ISSN_ONLINE}</span> : null}
          {article.receivedDate ? <span>Received {dateLabel(article.receivedDate)}</span> : null}
          {article.acceptedDate ? <span>Accepted {dateLabel(article.acceptedDate)}</span> : null}
          <span>Published {publishedLabel}</span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          {pdfUrl ? (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-rule px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal"
            >
              Download PDF
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="PDF not available for this article"
              className="cursor-not-allowed border border-rule px-4 py-2 text-sm text-ink-soft opacity-60"
            >
              Download PDF
            </button>
          )}
          <button
            type="button"
            disabled
            title="Full HTML text is not yet available — placeholder content"
            className="cursor-not-allowed border border-rule px-4 py-2 text-sm text-ink-soft opacity-60"
          >
            View HTML
          </button>
        </div>

        <section className="mt-10">
          <h2 className="font-serif text-xl font-semibold text-ink">Abstract</h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">{article.abstract}</p>
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-lg font-semibold text-ink">Keywords</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {article.keywords.map((kw) => (
              <li
                key={kw}
                className="border border-rule px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-ink-soft"
              >
                {kw}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-serif text-lg font-semibold text-ink">Cite this article</h2>
          <div className="mt-3">
            <CitationBlock article={article} issue={issue} />
          </div>
        </section>
      </Container>
    </>
  );
}
