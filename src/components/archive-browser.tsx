"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ARTICLE_TYPES, formatArticleType, type Article, type Issue } from "@/data/types";
import { resolveApiFileUrl } from "@/lib/site";
import OpenAccessBadge from "./open-access-badge";

export default function ArchiveBrowser({
  articles,
  issues,
}: {
  articles: Article[];
  issues: Issue[];
}) {
  const [query, setQuery] = useState("");
  const [issueFilter, setIssueFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      if (issueFilter !== "all" && article.issueSlug !== issueFilter) return false;
      if (typeFilter !== "all" && formatArticleType(article.articleType) !== typeFilter) return false;
      if (!q) return true;
      const haystack = [
        article.title,
        article.abstract,
        ...article.keywords,
        ...article.authors.map((a) => a.name),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [articles, query, issueFilter, typeFilter]);

  const grouped = useMemo(() => {
    const map = new Map<string, Article[]>();
    for (const issue of issues) {
      const items = filtered.filter((a) => a.issueSlug === issue.slug);
      if (items.length) map.set(issue.slug, items);
    }
    return map;
  }, [filtered, issues]);

  const issueHeading = (slug: string) => {
    const issue = issues.find((i) => i.slug === slug);
    if (!issue) return slug;
    return `Vol. ${issue.volume}, No. ${issue.number} · ${issue.season ? `${issue.season} ` : ""}${issue.year} (${issue.label})`;
  };

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex-1">
          <label htmlFor="archive-search" className="sr-only">
            Search by keyword or author
          </label>
          <input
            id="archive-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by keyword, author, or title…"
            className="w-full border border-ink-soft bg-paper px-4 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-teal"
          />
        </div>
        <div>
          <label htmlFor="archive-issue-filter" className="sr-only">
            Filter by issue
          </label>
          <select
            id="archive-issue-filter"
            value={issueFilter}
            onChange={(e) => setIssueFilter(e.target.value)}
            className="w-full border border-ink-soft bg-paper px-4 py-3 text-sm text-ink focus:border-teal sm:w-64"
          >
            <option value="all">All issues</option>
            {issues.map((issue) => (
              <option key={issue.slug} value={issue.slug}>
                {issue.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="archive-type-filter" className="sr-only">
            Filter by article type
          </label>
          <select
            id="archive-type-filter"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="w-full border border-ink-soft bg-paper px-4 py-3 text-sm text-ink focus:border-teal sm:w-56"
          >
            <option value="all">All article types</option>
            {ARTICLE_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-4 font-mono text-xs text-ink-soft" aria-live="polite">
        {filtered.length} {filtered.length === 1 ? "article" : "articles"} found
      </p>

      {grouped.size === 0 ? (
        <p className="mt-10 border border-dashed border-rule p-8 text-center text-ink-soft">
          No articles match your search. Try a different keyword or clear the issue filter.
        </p>
      ) : (
        <div className="mt-8 flex flex-col gap-12">
          {Array.from(grouped.entries()).map(([issueSlug, items]) => (
            <div key={issueSlug}>
              <h2 className="border-b border-rule pb-2 font-serif text-xl font-semibold text-ink">
                {issueHeading(issueSlug)}
              </h2>
              <ul className="mt-4 flex flex-col divide-y divide-rule">
                {items.map((article) => {
                  const issue = issues.find((i) => i.slug === article.issueSlug);
                  const pdfHref = resolveApiFileUrl(article.fileUrl);
                  return (
                    <li key={article.slug} className="py-5">
                      <p className="flex flex-wrap items-center gap-x-2 text-xs uppercase tracking-wide text-ink-soft">
                        <span>{formatArticleType(article.articleType)}</span>
                        <span aria-hidden="true" className="text-rule">
                          |
                        </span>
                        <OpenAccessBadge />
                      </p>
                      <Link href={`/article/${article.slug}`} className="group mt-1 block">
                        <p className="font-serif text-lg font-bold text-teal transition-colors group-hover:text-teal-soft">
                          {article.title}
                        </p>
                      </Link>
                      <p className="mt-1 text-sm text-ink-soft">
                        {article.authors.map((a) => a.name).join(", ")}
                      </p>
                      <p className="mt-2 line-clamp-2 text-sm text-ink-soft">
                        {article.abstractExcerpt}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1">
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
                        ) : null}
                        <span className="font-mono text-[11px] text-ink-soft">
                          {issue ? `Vol. ${issue.volume}, No. ${issue.number} (${issue.year}) · ` : ""}pp. {article.pages}
                          {article.doi ? ` · DOI: ${article.doi}` : ""}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
