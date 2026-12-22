import type { Article, Issue } from "@/data/types";
import { JOURNAL_FULL_TITLE, PUBLISHER_NAME, absoluteUrl } from "@/lib/site";

function apaAuthorName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const surname = parts[parts.length - 1];
  const initials = parts
    .slice(0, -1)
    .map((p) => `${p.charAt(0).toUpperCase()}.`)
    .join(" ");
  return initials ? `${surname}, ${initials}` : surname;
}

function bibtexAuthorName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/);
  const surname = parts[parts.length - 1];
  const given = parts.slice(0, -1).join(" ");
  return given ? `${surname}, ${given}` : surname;
}

function bibtexKey(article: Article, year: number): string {
  const parts = article.authors[0]?.name.trim().split(/\s+/) ?? ["crossfield"];
  const surname = parts[parts.length - 1].toLowerCase().replace(/[^a-z]/g, "");
  const firstWord = article.title.split(/\s+/)[0].toLowerCase().replace(/[^a-z]/g, "");
  return `${surname}${year}${firstWord}`;
}

export function formatAPA(article: Article, issue?: Issue): string {
  const year = new Date(article.publishedDate).getFullYear();
  const authorList = article.authors.map((a) => apaAuthorName(a.name));
  const authors =
    authorList.length > 1
      ? `${authorList.slice(0, -1).join(", ")}, & ${authorList[authorList.length - 1]}`
      : authorList[0];
  const vol = issue?.volume ?? article.volume;
  const num = issue?.number ?? article.issueNumber;
  const volumeInfo = vol && num ? `${vol}(${num})` : vol ? `${vol}` : "";
  const citationLocator = [volumeInfo, article.pages].filter(Boolean).join(", ");
  const identifier = article.doi
    ? `https://doi.org/${article.doi}`
    : absoluteUrl(`article/${article.slug}`);
  return `${authors} (${year}). ${article.title}. ${JOURNAL_FULL_TITLE}${citationLocator ? `, ${citationLocator}` : ""}. ${identifier}`;
}

export function formatBibTeX(article: Article, issue?: Issue): string {
  const year = new Date(article.publishedDate).getFullYear();
  const key = bibtexKey(article, year);
  const authors = article.authors.map((a) => bibtexAuthorName(a.name)).join(" and ");
  const vol = issue?.volume ?? article.volume;
  const num = issue?.number ?? article.issueNumber;
  const lines = [
    `@article{${key},`,
    `  author    = {${authors}},`,
    `  title     = {${article.title}},`,
    `  journal   = {${JOURNAL_FULL_TITLE}},`,
    `  publisher = {${PUBLISHER_NAME}},`,
    `  year      = {${year}},`,
  ];
  if (vol) lines.push(`  volume    = {${vol}},`);
  if (num) lines.push(`  number    = {${num}},`);
  if (article.pages) lines.push(`  pages     = {${article.pages.replace("–", "--")}},`);
  if (article.doi) {
    lines.push(`  doi       = {${article.doi}},`);
  }
  lines.push(`  url       = {${absoluteUrl(`article/${article.slug}`)}},`);
  lines.push(`}`);
  return lines.join("\n");
}
