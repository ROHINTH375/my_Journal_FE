import type { Article, Issue } from "@/data/types";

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
  const volumeInfo = issue ? `${issue.volume}(${issue.number})` : "";
  return `${authors} (${year}). ${article.title}. Crossfield, ${volumeInfo}, ${article.pages}. https://doi.org/${article.doi}`;
}

export function formatBibTeX(article: Article, issue?: Issue): string {
  const year = new Date(article.publishedDate).getFullYear();
  const key = bibtexKey(article, year);
  const authors = article.authors.map((a) => bibtexAuthorName(a.name)).join(" and ");
  const lines = [
    `@article{${key},`,
    `  author  = {${authors}},`,
    `  title   = {${article.title}},`,
    `  journal = {Crossfield},`,
    `  year    = {${year}},`,
  ];
  if (issue) {
    lines.push(`  volume  = {${issue.volume}},`, `  number  = {${issue.number}},`);
  }
  lines.push(`  pages   = {${article.pages.replace("–", "--")}},`, `  doi     = {${article.doi}},`, `}`);
  return lines.join("\n");
}
