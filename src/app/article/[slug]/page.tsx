import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CitationBlock from "@/components/citation-block";
import Container from "@/components/container";
import ReadingProgress from "@/components/reading-progress";
import OpenAccessBadge from "@/components/open-access-badge";
import { getArticleBySlug, getArticles, getIssueBySlug } from "@/lib/content";
import { ISSN_ONLINE, PUBLISHER_NAME, SITE_NAME, absoluteUrl, resolveApiFileUrl } from "@/lib/site";
import { DEFAULT_OG_IMAGE, OG_IMAGE_URL } from "@/lib/seo";
import type { Article, Issue } from "@/data/types";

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
  const [firstPage, lastPage] = article.pages.split(/[–-]/);

  // Highwire Press tags — the scheme Google Scholar documents for indexing
  // journal articles. Repeated `other` values render as repeated <meta> tags,
  // which is what the citation_author / citation_keywords convention needs.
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
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.abstractExcerpt,
      images: [OG_IMAGE_URL],
    },
    other: {
      citation_title: article.title,
      citation_author: article.authors.map((a) => a.name),
      citation_author_institution: article.authors.map((a) => a.affiliation),
      citation_publication_date: article.publishedDate,
      citation_journal_title: SITE_NAME,
      ...(ISSN_ONLINE ? { citation_issn: ISSN_ONLINE } : {}),
      citation_doi: article.doi,
      citation_abstract_html_url: url,
      citation_language: "en",
      citation_keywords: article.keywords,
      ...(issue ? { citation_volume: String(issue.volume), citation_issue: String(issue.number) } : {}),
      ...(firstPage ? { citation_firstpage: firstPage } : {}),
      ...(lastPage ? { citation_lastpage: lastPage } : {}),
      ...(resolveApiFileUrl(article.fileUrl) ? { citation_pdf_url: resolveApiFileUrl(article.fileUrl) as string } : {}),
    },
  };
}

function articleJsonLd(article: Article, issue: Issue | undefined, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: article.title,
    name: article.title,
    url,
    mainEntityOfPage: url,
    description: article.abstractExcerpt,
    abstract: article.abstract,
    datePublished: article.publishedDate,
    identifier: `https://doi.org/${article.doi}`,
    sameAs: `https://doi.org/${article.doi}`,
    keywords: article.keywords.join(", "),
    pageStart: article.pages.split(/[–-]/)[0],
    pageEnd: article.pages.split(/[–-]/)[1],
    author: article.authors.map((a) => ({
      "@type": "Person",
      name: a.name,
      affiliation: { "@type": "Organization", name: a.affiliation },
    })),
    isPartOf: {
      "@type": "PublicationIssue",
      issueNumber: issue?.number,
      volumeNumber: issue?.volume,
      isPartOf: {
        "@type": "Periodical",
        name: SITE_NAME,
        ...(ISSN_ONLINE ? { issn: ISSN_ONLINE } : {}),
      },
    },
    publisher: {
      "@type": "Organization",
      name: PUBLISHER_NAME,
    },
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

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd(article, issue, url)) }}
      />
      <ReadingProgress />
      <Container className="max-w-3xl py-16">
        <p className="flex flex-wrap items-center gap-x-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">
          <span>Research Article</span>
          <span aria-hidden="true" className="text-rule">
            |
          </span>
          <OpenAccessBadge />
        </p>
        <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-teal">
          {issue ? `${issue.label} · ` : ""}pp. {article.pages}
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
