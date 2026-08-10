import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CitationBlock from "@/components/citation-block";
import Container from "@/components/container";
import ReadingProgress from "@/components/reading-progress";
import { getArticleBySlug, getArticles, getIssueBySlug } from "@/lib/content";

export function generateStaticParams() {
  return getArticles().map((article) => ({ slug: article.slug }));
}

// Every valid slug is enumerated above; anything else is a genuine 404.
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<"/article/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.abstractExcerpt,
  };
}

export default async function ArticlePage({ params }: PageProps<"/article/[slug]">) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();
  const issue = getIssueBySlug(article.issueSlug);

  const publishedLabel = new Date(article.publishedDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <ReadingProgress />
      <Container className="max-w-3xl py-16">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
          {issue ? `${issue.label} · ` : ""}pp. {article.pages}
        </p>
        <h1 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
          {article.title}
        </h1>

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
          <span>Published {publishedLabel}</span>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            disabled
            title="PDF download is not yet available — placeholder content"
            className="cursor-not-allowed border border-rule px-4 py-2 text-sm text-ink-soft opacity-60"
          >
            Download PDF
          </button>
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
          <h2 className="font-serif text-xl text-ink">Abstract</h2>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">{article.abstract}</p>
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-lg text-ink">Keywords</h2>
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
          <h2 className="font-serif text-lg text-ink">Cite this article</h2>
          <div className="mt-3">
            <CitationBlock article={article} issue={issue} />
          </div>
        </section>
      </Container>
    </>
  );
}
