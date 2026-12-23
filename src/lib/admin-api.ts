"use client";

import { useEffect, useState } from "react";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type EditorSession = { _id: string; name: string; email: string; role: string };

export type Author = { name: string; affiliation: string; country?: string; email?: string };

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

// Every admin request needs credentials:'include' so the httpOnly JWT cookie
// set by /api/auth/login rides along cross-origin (GitHub Pages -> Render).
export async function adminFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const isFormData = options.body instanceof FormData;
  return fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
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
