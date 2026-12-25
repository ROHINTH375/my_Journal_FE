"use client";

import { useEffect, useState } from "react";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type EditorSession = { _id: string; name: string; email: string; role: string };

export type Author = { name: string; affiliation: string; country?: string; email?: string };

export type SimilarityStatus = "not_checked" | "sent_for_check" | "passed" | "flagged";

export type SimilarityCheck = {
  status: SimilarityStatus;
  provider?: string;
  score?: number | null;
  reportUrl?: string;
  notes?: string;
  sentAt?: string | null;
  checkedAt?: string | null;
};

export type Submission = {
  _id: string;
  title: string;
  abstract: string;
  keywords: string[];
  articleType?: string;
  authors: Author[];
  correspondingAuthor: { name: string; email: string; phone?: string };
  manuscriptFileId: string;
  revisionCount?: number;
  revisionHistory?: { fileId: string; uploadedAt: string; note: string }[];
  status: "submitted" | "under_review" | "revision_requested" | "accepted" | "rejected" | "published";
  referenceId: string;
  notes: { by: string; text: string; date: string }[];
  assignedEditor: { _id: string; name: string; email: string } | null;
  articleId: string | { slug: string } | null;
  submittedDate: string;
  similarityCheck?: SimilarityCheck;
  ojsSubmissionId?: number | null;
  ojsUrl?: string | null;
};

export type PublishedArticleAdmin = {
  slug: string;
  title: string;
  authors: Author[];
  abstract: string;
  abstractExcerpt?: string;
  keywords: string[];
  doi?: string;
  articleType?: string;
  issueSlug?: string | null;
  volume?: number | null;
  issueNumber?: number | null;
  year?: number | null;
  articleNumber?: number | null;
  pages?: string;
  publishedDate: string;
  ojsSubmissionId?: number | null;
  ojsUrl?: string | null;
};

export type Reviewer = {
  _id: string;
  name: string;
  email: string;
  affiliation: string;
  country?: string;
  keywords: string[];
  activeAssignments?: number;
  completedReviews?: number;
  matchedKeywords?: string[];
  matchCount?: number;
};

export type ReviewerMatchSummary = {
  totalReviewers: number;
  availableMatchedReviewers: number;
  paperKeywords: string[];
};

export type ReviewAssignment = {
  _id: string;
  status: "invited" | "accepted" | "declined" | "completed";
  recommendation: "accept" | "minor_revisions" | "major_revisions" | "reject" | null;
  comments: string;
  declineReason?: string;
  assignedDate: string;
  respondedDate?: string | null;
  reviewer: { _id: string; name: string; email: string; affiliation: string; keywords?: string[] };
};

export type Issue = {
  _id: string;
  slug: string;
  volume: number;
  number: number;
  year: number;
  season: string;
  label: string;
  isCurrent: boolean;
};

export type ReviewerAssignmentDetail = {
  _id: string;
  submissionId: string | null;
  referenceId: string;
  submissionTitle: string;
  submissionStatus: string;
  status: "invited" | "accepted" | "completed" | "declined";
  recommendation: string | null;
  assignedDate: string;
  respondedDate: string | null;
  dueDate: string;
  daysRemaining: number;
  isOverdue: boolean;
};

export type ReviewerWorkload = {
  _id: string;
  name: string;
  email: string;
  affiliation: string;
  country: string;
  keywords: string[];
  memberSince: string;
  activeAssignments: number;
  invitedCount: number;
  acceptedCount: number;
  completedReviews: number;
  declinedCount: number;
  overdueCount: number;
  earliestActiveAssignedDate: string | null;
  nextDeadline: string | null;
  assignments: ReviewerAssignmentDetail[];
};

export type AdminOverview = {
  submissionStats: {
    total: number;
    activePipeline: number;
    byStatus: Record<Submission["status"], number>;
    byArticleType: Record<string, number>;
    bySimilarity?: Record<SimilarityStatus, number>;
    acceptanceRate: number | null;
    avgDecisionDays: number | null;
    monthlyTrend: { month: string; count: number }[];
  };
  reviewerStats: {
    totalReviewers: number;
    activeAssignmentsTotal: number;
    completedReviewsTotal: number;
    overdueTotal: number;
    reviewers: ReviewerWorkload[];
  };
  boardSummary: {
    total: number;
    activeCount: number;
    byRole: Record<"editor-in-chief" | "associate-editor" | "board-member", number>;
    meetsIssnMinimum: boolean;
  };
};

export type EditorialBoardRecord = {
  _id: string;
  name: string;
  role: "editor-in-chief" | "associate-editor" | "board-member";
  designation: string;
  department: string;
  field: string;
  affiliation: string;
  country: string;
  email: string;
  profileUrl: string;
  joinedDate: string;
  active: boolean;
};

const EDITOR_TOKEN_KEY = "cf_journal_editor_token";

export function getStoredEditorToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(EDITOR_TOKEN_KEY);
}

export function setStoredEditorToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) window.sessionStorage.setItem(EDITOR_TOKEN_KEY, token);
  else window.sessionStorage.removeItem(EDITOR_TOKEN_KEY);
}

// Every admin request needs credentials:'include' and falls back to x-auth-token
// so Brave / strict third-party cookie settings never drop admin auth.
export async function adminFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const isFormData = options.body instanceof FormData;
  const token = getStoredEditorToken();
  return fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { "x-auth-token": token } : {}),
      ...options.headers,
    },
  });
}

export async function getCurrentEditor(): Promise<EditorSession | null> {
  const res = await adminFetch("/api/auth/me");
  if (!res.ok) return null;
  return res.json();
}

// undefined = still checking, null = not logged in, object = logged in.
export function useEditorSession(): EditorSession | null | undefined {
  const [editor, setEditor] = useState<EditorSession | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    getCurrentEditor().then((result) => {
      if (!cancelled) setEditor(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return editor;
}
