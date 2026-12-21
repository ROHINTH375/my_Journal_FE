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

export type Article = {
  slug: string;
  title: string;
  authors: Author[];
  abstract: string;
  abstractExcerpt: string;
  keywords: string[];
  doi: string;
  issueSlug: string;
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

export type BoardRole = "editor-in-chief" | "associate-editor" | "board-member";

export type BoardMember = {
  name: string;
  role: BoardRole;
  field: string;
  affiliation: string;
  country: string;
};
