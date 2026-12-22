import { formatArticleType, type Article, type Issue } from "@/data/types";
import {
  ISSN_ONLINE,
  ISSN_PRINT,
  ISSNS,
  JOURNAL_FULL_TITLE,
  LICENSE_URL,
  PUBLISHER_NAME,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
} from "@/lib/site";

export function parsePageRange(pages?: string | null): { firstPage?: string; lastPage?: string } {
  const trimmed = (pages ?? "").trim();
  if (!trimmed) return {};
  const parts = trimmed.split(/\s*[–-]\s*/).filter(Boolean);
  return {
    firstPage: parts[0],
    lastPage: parts[1] ?? parts[0],
  };
}

export function formatScholarDate(iso?: string | null): string | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return undefined;
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  return `${yyyy}/${mm}/${dd}`;
}

export function buildArticleScholarMeta(
  article: Article,
  issue: Issue | undefined,
  url: string,
  pdfUrl: string | null,
  issnOverride?: string
): Record<string, string | string[]> {
  const volume = issue?.volume ?? article.volume ?? undefined;
  const issueNumber = issue?.number ?? article.issueNumber ?? undefined;
  const { firstPage, lastPage } = parsePageRange(article.pages);
  const articleType = formatArticleType(article.articleType);
  const pubDateScholar = formatScholarDate(article.publishedDate) ?? article.publishedDate;
  const licenseUrl = article.licenseUrl || LICENSE_URL;
  const onlineIssn = issnOverride ?? ISSN_ONLINE;
  const allIssns = [onlineIssn, ISSN_PRINT].filter(Boolean);

  const identifiers = [url, ...(article.doi ? [`https://doi.org/${article.doi}`] : [])];

  return {
    // Highwire Press tags (Google Scholar specification)
    citation_title: article.title,
    citation_author: article.authors.map((a) => a.name),
    citation_author_institution: article.authors.map((a) => a.affiliation),
    citation_publication_date: pubDateScholar,
    citation_online_date: pubDateScholar,
    citation_journal_title: JOURNAL_FULL_TITLE,
    citation_journal_abbrev: SITE_NAME,
    citation_publisher: PUBLISHER_NAME,
    ...(allIssns.length ? { citation_issn: allIssns } : {}),
    ...(onlineIssn ? { citation_online_issn: onlineIssn } : {}),
    ...(article.doi ? { citation_doi: article.doi } : {}),
    citation_abstract_html_url: url,
    citation_fulltext_html_url: url,
    citation_language: "en",
    ...(article.keywords.length ? { citation_keywords: article.keywords } : {}),
    ...(volume ? { citation_volume: String(volume) } : {}),
    ...(issueNumber ? { citation_issue: String(issueNumber) } : {}),
    ...(firstPage ? { citation_firstpage: firstPage } : {}),
    ...(lastPage ? { citation_lastpage: lastPage } : {}),
    ...(pdfUrl ? { citation_pdf_url: pdfUrl } : {}),

    // Dublin Core metadata (OJS, DOAJ, Zotero, Mendeley, institutional repositories)
    "DC.Title": article.title,
    "DC.Creator.PersonalName": article.authors.map((a) => a.name),
    "DC.Date.issued": article.publishedDate.slice(0, 10),
    "DC.Description": article.abstractExcerpt,
    "DC.Identifier": identifiers,
    ...(article.doi ? { "DC.Identifier.DOI": article.doi } : {}),
    "DC.Identifier.URI": url,
    "DC.Language": "en",
    "DC.Publisher": PUBLISHER_NAME,
    "DC.Rights": licenseUrl,
    "DC.Source": JOURNAL_FULL_TITLE,
    ...(volume ? { "DC.Source.Volume": String(volume) } : {}),
    ...(issueNumber ? { "DC.Source.Issue": String(issueNumber) } : {}),
    "DC.Source.URI": `${SITE_URL}/`,
    "DC.Type": "Text.Serial.Journal",
    "DC.Type.articleType": articleType,
  };
}

export function buildArticleJsonLd(
  article: Article,
  issue: Issue | undefined,
  url: string,
  issnOverride?: string
) {
  const volume = issue?.volume ?? article.volume ?? undefined;
  const issueNumber = issue?.number ?? article.issueNumber ?? undefined;
  const { firstPage, lastPage } = parsePageRange(article.pages);
  const articleType = formatArticleType(article.articleType);
  const onlineIssn = issnOverride ?? ISSN_ONLINE;
  const periodIssns = onlineIssn ? [onlineIssn, ...(ISSN_PRINT ? [ISSN_PRINT] : [])] : ISSNS;
  const pubYear = new Date(article.publishedDate).getUTCFullYear();

  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "@id": `${url}#article`,
    headline: article.title,
    name: article.title,
    articleSection: articleType,
    url,
    mainEntityOfPage: url,
    description: article.abstractExcerpt,
    abstract: article.abstract,
    datePublished: article.publishedDate,
    ...(article.receivedDate ? { dateCreated: article.receivedDate } : {}),
    ...(article.acceptedDate ? { dateModified: article.acceptedDate } : {}),
    inLanguage: "en",
    isAccessibleForFree: article.openAccess !== false,
    license: article.licenseUrl || LICENSE_URL,
    ...(!Number.isNaN(pubYear) ? { copyrightYear: pubYear } : {}),
    copyrightHolder: article.authors.map((a) => ({
      "@type": "Person",
      name: a.name,
    })),
    ...(article.doi
      ? {
          identifier: `https://doi.org/${article.doi}`,
          sameAs: `https://doi.org/${article.doi}`,
        }
      : {}),
    keywords: article.keywords.join(", "),
    ...(article.pages ? { pagination: article.pages } : {}),
    ...(firstPage ? { pageStart: firstPage } : {}),
    ...(lastPage ? { pageEnd: lastPage } : {}),
    author: article.authors.map((a) => ({
      "@type": "Person",
      name: a.name,
      affiliation: { "@type": "Organization", name: a.affiliation },
    })),
    isPartOf: {
      "@type": "PublicationIssue",
      ...(issueNumber ? { issueNumber } : {}),
      ...(volume ? { volumeNumber: volume } : {}),
      ...(issue?.label ? { name: issue.label } : {}),
      isPartOf: {
        "@type": "Periodical",
        name: JOURNAL_FULL_TITLE,
        alternateName: SITE_NAME,
        url: absoluteUrl(),
        ...(periodIssns.length ? { issn: periodIssns } : {}),
      },
    },
    publisher: {
      "@type": "Organization",
      name: PUBLISHER_NAME,
      url: absoluteUrl("publisher"),
    },
  };
}
