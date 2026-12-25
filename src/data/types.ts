export type Author = {
  name: string;
  affiliation: string;
  country: string;
};

export type Issue = {
  slug: string;
  volume: number;
  number: number;
  year: number;
  season: string;
  label: string;
  isCurrent: boolean;
};

export const ARTICLE_TYPES = [
  "Original Research Article",
  "Review Article",
  "Perspective Article",
] as const;

export type Article = {
  slug: string;
  title: string;
  authors: Author[];
  abstract: string;
  abstractExcerpt: string;
  keywords: string[];
  doi: string;
  articleType?: string;
  openAccess?: boolean;
  license?: string;
  licenseUrl?: string;
  issueSlug: string;
  volume?: number | null;
  issueNumber?: number | null;
  year?: number | null;
  articleNumber?: number;
  pages: string;
  // Only present on articles published through the real submission
  // workflow — absent on older seed-data articles.
  receivedDate?: string | null;
  acceptedDate?: string | null;
  publishedDate: string;
  fileUrl?: string | null;
  ojsSubmissionId?: number | null;
  ojsUrl?: string | null;
};

export function formatArticleType(raw?: string | null): string {
  const value = (raw ?? "").trim();
  if (!value) return "Original Research Article";
  const lower = value.toLowerCase();
  if (
    lower === "research-article" ||
    lower === "research article" ||
    lower === "articles" ||
    lower.includes("original research")
  ) {
    return "Original Research Article";
  }
  if (lower.includes("review")) return "Review Article";
  if (lower.includes("perspective")) return "Perspective Article";
  return value;
}

export type BoardRole = "editor-in-chief" | "associate-editor" | "board-member";

export type BoardMember = {
  name: string;
  role: BoardRole;
  designation: string;
  department?: string;
  field: string;
  affiliation: string;
  country: string;
  email?: string;
  profileUrl: string;
};
