import { board } from "@/data/board";
import type { Article, BoardMember, BoardRole, Issue } from "@/data/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function apiFetch<T>(path: string): Promise<T> {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not set");
  }
  const res = await fetch(`${API_URL}${path}`);
  if (!res.ok) {
    throw new Error(`API request to ${path} failed with ${res.status}`);
  }
  return res.json();
}

// Returns null (not an error) specifically on 404 — "not found" is an
// expected outcome for lookups by slug, everything else is a real failure
// that should fail the build loudly rather than silently render a 404 page.
async function apiFetchOrNull<T>(path: string): Promise<T | null> {
  if (!API_URL) {
    throw new Error("NEXT_PUBLIC_API_URL is not set");
  }
  const res = await fetch(`${API_URL}${path}`);
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`API request to ${path} failed with ${res.status}`);
  }
  return res.json();
}

export async function getIssues(): Promise<Issue[]> {
  const issues = await apiFetch<Issue[]>("/api/issues");
  return [...issues].sort((a, b) => b.year - a.year || b.number - a.number);
}

export async function getCurrentIssue(): Promise<Issue | null> {
  return apiFetchOrNull<Issue>("/api/issues/current");
}

export async function getIssueBySlug(slug: string): Promise<Issue | undefined> {
  const issue = await apiFetchOrNull<Issue>(`/api/issues/${encodeURIComponent(slug)}`);
  return issue ?? undefined;
}

export async function getArticles(): Promise<Article[]> {
  return apiFetch<Article[]>("/api/articles");
}

export async function getArticleBySlug(slug: string): Promise<Article | undefined> {
  const article = await apiFetchOrNull<Article>(`/api/articles/${encodeURIComponent(slug)}`);
  return article ?? undefined;
}

export async function getArticlesByIssue(issueSlug: string): Promise<Article[]> {
  return apiFetch<Article[]>(`/api/articles?issue=${encodeURIComponent(issueSlug)}`);
}

export async function getBoard(): Promise<BoardMember[]> {
  if (!API_URL) return board;
  try {
    const members = await apiFetch<BoardMember[]>("/api/board");
    return Array.isArray(members) ? members : board;
  } catch {
    return board;
  }
}

export async function getBoardByRole(role: BoardRole): Promise<BoardMember[]> {
  const members = await getBoard();
  return members.filter((member) => member.role === role);
}
