import { articles } from "@/data/articles";
import { issues } from "@/data/issues";
import { board } from "@/data/board";
import type { Article, BoardMember, BoardRole, Issue } from "@/data/types";

export function getIssues(): Issue[] {
  return [...issues].sort((a, b) => b.year - a.year || b.number - a.number);
}

export function getCurrentIssue(): Issue {
  return issues.find((issue) => issue.isCurrent) ?? issues[0];
}

export function getIssueBySlug(slug: string): Issue | undefined {
  return issues.find((issue) => issue.slug === slug);
}

export function getArticles(): Article[] {
  return articles;
}

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByIssue(issueSlug: string): Article[] {
  return articles.filter((article) => article.issueSlug === issueSlug);
}

export function getBoard(): BoardMember[] {
  return board;
}

export function getBoardByRole(role: BoardRole): BoardMember[] {
  return board.filter((member) => member.role === role);
}
