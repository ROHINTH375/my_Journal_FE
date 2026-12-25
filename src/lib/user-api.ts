"use client";

import { useEffect, useState } from "react";

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type Role = "author" | "reviewer";

export type UserSession = {
  id: string;
  name: string;
  email: string;
  role: Role;
  affiliation: string;
  country: string;
  keywords: string[];
  bio: string;
};

export type SubmissionStatus =
  | "submitted"
  | "under_review"
  | "revision_requested"
  | "accepted"
  | "rejected"
  | "published";

export type MySubmission = {
  _id: string;
  title: string;
  abstract: string;
  keywords: string[];
  articleType?: string;
  revisionCount?: number;
  status: SubmissionStatus;
  referenceId: string;
  notes?: { by: string; text: string; date: string }[];
  submittedDate: string;
};

export type ReviewAssignment = {
  _id: string;
  status: "invited" | "accepted" | "declined" | "completed";
  recommendation: "accept" | "minor_revisions" | "major_revisions" | "reject" | null;
  comments: string;
  declineReason?: string;
  assignedDate: string;
  respondedDate?: string | null;
  submission: {
    _id: string;
    title: string;
    abstract: string;
    keywords?: string[];
    articleType?: string;
    manuscriptFileId?: string;
    referenceId: string;
    status: SubmissionStatus;
  };
};

export type Notification = {
  _id: string;
  type: string;
  title: string;
  body: string;
  link: string;
  read: boolean;
  createdAt: string;
};

const USER_TOKEN_KEY = "cf_journal_user_token";

export function getStoredUserToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(USER_TOKEN_KEY);
}

export function setStoredUserToken(token: string | null) {
  if (typeof window === "undefined") return;
  if (token) window.sessionStorage.setItem(USER_TOKEN_KEY, token);
  else window.sessionStorage.removeItem(USER_TOKEN_KEY);
}

// Mirrors lib/admin-api.ts's adminFetch — every request needs
// credentials:'include' and falls back to x-user-auth-token for browsers
// blocking cross-origin cookies.
export async function userFetch(path: string, options: RequestInit = {}): Promise<Response> {
  const isFormData = options.body instanceof FormData;
  const token = getStoredUserToken();
  return fetch(`${API_URL}${path}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { "x-user-auth-token": token } : {}),
      ...options.headers,
    },
  });
}

export async function getCurrentUser(): Promise<UserSession | null> {
  const res = await userFetch("/api/users/me");
  if (!res.ok) return null;
  return res.json();
}

// undefined = still checking, null = not logged in, object = logged in.
export function useUserSession(): UserSession | null | undefined {
  const [user, setUser] = useState<UserSession | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    getCurrentUser().then((result) => {
      if (!cancelled) setUser(result);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return user;
}
