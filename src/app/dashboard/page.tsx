"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Container from "@/components/container";
import StatusTracker from "@/components/status-tracker";
import { ListLoadingSkeleton, PageLoadingSkeleton } from "@/components/loading-skeleton";
import {
  setStoredUserToken,
  userFetch,
  useUserSession,
  type MySubmission,
  type ReviewAssignment,
} from "@/lib/user-api";
import { formatArticleType } from "@/data/types";
import { disconnectSocket } from "@/lib/socket";

const RECOMMENDATIONS = [
  { value: "accept", label: "Accept" },
  { value: "minor_revisions", label: "Minor Revisions" },
  { value: "major_revisions", label: "Major Revisions" },
  { value: "reject", label: "Reject" },
] as const;

function AuthorDashboard() {
  const [submissions, setSubmissions] = useState<MySubmission[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reviseId, setReviseId] = useState<string | null>(null);
  const [reviseFile, setReviseFile] = useState<File | null>(null);
  const [reviseNote, setReviseNote] = useState("");
  const [revising, setRevising] = useState(false);

  function loadSubmissions() {
    userFetch("/api/users/me/submissions")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setSubmissions(await res.json());
      })
      .catch(() => setError("Couldn't load your submissions."));
  }

  useEffect(loadSubmissions, []);

  async function submitRevision(submissionId: string) {
    if (!reviseFile) return;
    setRevising(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("manuscript", reviseFile);
      if (reviseNote.trim()) formData.append("note", reviseNote.trim());
      const res = await userFetch(`/api/submissions/${submissionId}/revise`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) {
        const d = await res.json().catch(() => ({}));
        throw new Error(d.msg || "Couldn't upload revised manuscript.");
      }
      setReviseId(null);
      setReviseFile(null);
      setReviseNote("");
      loadSubmissions();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't upload revised manuscript.");
    } finally {
      setRevising(false);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-xl font-semibold text-ink">My Submissions</h2>
        <Link
          href="/submit"
          className="border border-teal bg-teal px-4 py-2 text-sm font-medium text-paper hover:bg-teal-soft"
        >
          Submit a Manuscript
        </Link>
      </div>

      {error ? <p className="mt-6 text-sm text-burgundy">{error}</p> : null}

      {submissions === null ? (
        <ListLoadingSkeleton rows={3} />
      ) : submissions.length === 0 ? (
        <p className="mt-6 border border-dashed border-rule p-8 text-center text-sm text-ink-soft">
          No submissions yet.
        </p>
      ) : (
        <ul className="mt-6 flex flex-col divide-y divide-rule border-y border-rule">
          {submissions.map((s) => (
            <li key={s._id} className="py-5">
              <p className="font-mono text-[11px] text-ink-soft">
                {s.referenceId} · {formatArticleType(s.articleType)}
                {s.revisionCount ? ` · Revision #${s.revisionCount}` : ""}
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-ink">{s.title}</p>
              <div className="mt-4 max-w-md">
                <StatusTracker status={s.status} />
              </div>
              {s.notes && s.notes.length > 0 ? (
                <ul className="mt-4 flex flex-col gap-1 border-l-2 border-rule pl-3 text-xs text-ink-soft">
                  {s.notes.map((n, idx) => (
                    <li key={idx}>
                      <span className="font-mono">{new Date(n.date).toLocaleDateString()}</span> — {n.text}
                    </li>
                  ))}
                </ul>
              ) : null}
              {s.status === "revision_requested" ? (
                reviseId === s._id ? (
                  <div className="mt-4 flex flex-col gap-3 border border-rule bg-paper-alt p-4">
                    <div>
                      <label htmlFor={`rev-file-${s._id}`} className="block text-sm font-medium text-ink">
                        Revised Manuscript File (PDF, DOC, DOCX)
                      </label>
                      <input
                        id={`rev-file-${s._id}`}
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={(e) => setReviseFile(e.target.files?.[0] ?? null)}
                        className="mt-1.5 block w-full text-sm text-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor={`rev-note-${s._id}`} className="block text-sm font-medium text-ink">
                        Response to Reviewers (optional)
                      </label>
                      <textarea
                        id={`rev-note-${s._id}`}
                        rows={3}
                        value={reviseNote}
                        onChange={(e) => setReviseNote(e.target.value)}
                        className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => submitRevision(s._id)}
                        disabled={revising || !reviseFile}
                        className="border border-teal bg-teal px-4 py-2 text-sm font-medium text-paper hover:bg-teal-soft disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {revising ? "Uploading…" : "Submit Revision"}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReviseId(null);
                          setReviseFile(null);
                        }}
                        className="border border-ink-soft px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReviseId(s._id)}
                    className="mt-4 border border-teal px-4 py-2 text-sm font-medium text-teal hover:bg-teal hover:text-paper"
                  >
                    Upload Revised Manuscript
                  </button>
                )
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ReviewerDashboard() {
  const [assignments, setAssignments] = useState<ReviewAssignment[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [openingFileId, setOpeningFileId] = useState<string | null>(null);

  async function downloadManuscript(fileId: string) {
    setOpeningFileId(fileId);
    setError(null);
    try {
      const res = await userFetch(`/api/files/${fileId}`);
      if (!res.ok) throw new Error();
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch {
      setError("Couldn't open the manuscript file.");
    } finally {
      setOpeningFileId(null);
    }
  }
  const [openId, setOpenId] = useState<string | null>(null);
  const [declineId, setDeclineId] = useState<string | null>(null);
  const [declineReason, setDeclineReason] = useState("");
  const [recommendation, setRecommendation] = useState<string>("accept");
  const [comments, setComments] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function load() {
    userFetch("/api/users/me/assignments")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setAssignments(await res.json());
      })
      .catch(() => setError("Couldn't load your assignments."));
  }

  useEffect(load, []);

  async function respondInvitation(id: string, action: "accept" | "decline") {
    setSubmitting(true);
    setError(null);
    try {
      const res = await userFetch(`/api/users/me/assignments/${id}/respond`, {
        method: "PATCH",
        body: JSON.stringify({
          action,
          ...(action === "decline" && declineReason.trim() ? { reason: declineReason.trim() } : {}),
        }),
      });
      if (!res.ok) throw new Error();
      setDeclineId(null);
      setDeclineReason("");
      load();
    } catch {
      setError(`Couldn't ${action} this review invitation.`);
    } finally {
      setSubmitting(false);
    }
  }

  async function submitReview(id: string) {
    setSubmitting(true);
    try {
      const res = await userFetch(`/api/users/me/assignments/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ recommendation, comments }),
      });
      if (!res.ok) throw new Error();
      setOpenId(null);
      setComments("");
      load();
    } catch {
      setError("Couldn't submit your review.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <h2 className="font-serif text-xl font-semibold text-ink">My Assignments</h2>

      {error ? <p className="mt-6 text-sm text-burgundy">{error}</p> : null}

      {assignments === null ? (
        <ListLoadingSkeleton rows={3} />
      ) : assignments.length === 0 ? (
        <p className="mt-6 border border-dashed border-rule p-8 text-center text-sm text-ink-soft">
          No manuscripts assigned to you yet.
        </p>
      ) : (
        <ul className="mt-6 flex flex-col divide-y divide-rule border-y border-rule">
          {assignments.map((a) => (
            <li key={a._id} className="py-5">
              <p className="font-mono text-[11px] text-ink-soft">
                {a.submission.referenceId} · {formatArticleType(a.submission.articleType)}
              </p>
              <p className="mt-1 font-serif text-lg font-semibold text-ink">{a.submission.title}</p>
              {a.submission.abstract ? (
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{a.submission.abstract}</p>
              ) : null}
              {a.submission.keywords?.length ? (
                <p className="mt-2 font-mono text-xs text-ink-soft">
                  Keywords: {a.submission.keywords.join(", ")}
                </p>
              ) : null}
              <div className="mt-4 max-w-md">
                <StatusTracker status={a.submission.status} />
              </div>

              {a.status === "invited" ? (
                declineId === a._id ? (
                  <div className="mt-4 flex flex-col gap-3 border border-rule p-4">
                    <label htmlFor={`decline-${a._id}`} className="block text-sm font-medium text-ink">
                      Reason for declining (optional)
                    </label>
                    <input
                      id={`decline-${a._id}`}
                      type="text"
                      value={declineReason}
                      onChange={(e) => setDeclineReason(e.target.value)}
                      placeholder="e.g. Conflict of interest, outside expertise, or unavailable"
                      className="w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal"
                    />
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => respondInvitation(a._id, "decline")}
                        disabled={submitting}
                        className="border border-burgundy bg-burgundy px-4 py-2 text-sm font-medium text-paper disabled:opacity-60"
                      >
                        Confirm Decline
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeclineId(null)}
                        className="border border-ink-soft px-4 py-2 text-sm text-ink"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => respondInvitation(a._id, "accept")}
                      disabled={submitting}
                      className="border border-teal bg-teal px-4 py-2 text-sm font-medium text-paper hover:bg-teal-soft disabled:opacity-60"
                    >
                      Accept Review Invitation
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeclineId(a._id)}
                      disabled={submitting}
                      className="border border-burgundy px-4 py-2 text-sm font-medium text-burgundy hover:bg-burgundy hover:text-paper disabled:opacity-60"
                    >
                      Decline Invitation
                    </button>
                  </div>
                )
              ) : a.status === "declined" ? (
                <p className="mt-4 font-mono text-xs uppercase tracking-wide text-burgundy">
                  Invitation declined{a.declineReason ? `: ${a.declineReason}` : ""}
                </p>
              ) : a.status === "completed" ? (
                <p className="mt-4 font-mono text-xs uppercase tracking-wide text-teal">
                  Review submitted: {a.recommendation?.replace(/_/g, " ")}
                </p>
              ) : openId === a._id ? (
                <div className="mt-4 flex flex-col gap-3 border border-rule p-4">
                  {a.submission.manuscriptFileId ? (
                    <button
                      type="button"
                      onClick={() => downloadManuscript(a.submission.manuscriptFileId!)}
                      disabled={openingFileId === a.submission.manuscriptFileId}
                      className="self-start border border-rule px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal disabled:opacity-60"
                    >
                      {openingFileId === a.submission.manuscriptFileId
                        ? "Opening manuscript…"
                        : "Download Manuscript File →"}
                    </button>
                  ) : null}
                  <div>
                    <label htmlFor={`rec-${a._id}`} className="block text-sm font-medium text-ink">
                      Recommendation
                    </label>
                    <select
                      id={`rec-${a._id}`}
                      value={recommendation}
                      onChange={(e) => setRecommendation(e.target.value)}
                      className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal"
                    >
                      {RECOMMENDATIONS.map((r) => (
                        <option key={r.value} value={r.value}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`comments-${a._id}`} className="block text-sm font-medium text-ink">
                      Comments
                    </label>
                    <textarea
                      id={`comments-${a._id}`}
                      rows={4}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink focus:border-teal"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => submitReview(a._id)}
                      disabled={submitting}
                      className="border border-teal bg-teal px-4 py-2 text-sm font-medium text-paper hover:bg-teal-soft disabled:cursor-wait disabled:opacity-70"
                    >
                      {submitting ? "Submitting…" : "Submit Review"}
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenId(null)}
                      className="border border-ink-soft px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-4 flex flex-wrap gap-3">
                  {a.submission.manuscriptFileId ? (
                    <button
                      type="button"
                      onClick={() => downloadManuscript(a.submission.manuscriptFileId!)}
                      disabled={openingFileId === a.submission.manuscriptFileId}
                      className="border border-rule px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal disabled:opacity-60"
                    >
                      {openingFileId === a.submission.manuscriptFileId
                        ? "Opening manuscript…"
                        : "Download Manuscript File"}
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setOpenId(a._id)}
                    className="border border-teal px-4 py-2 text-sm font-medium text-teal hover:bg-teal hover:text-paper"
                  >
                    Write Review
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const user = useUserSession();

  useEffect(() => {
    if (user === null) router.replace("/login?next=/dashboard");
  }, [user, router]);

  async function handleLogout() {
    await userFetch("/api/users/logout", { method: "POST" });
    setStoredUserToken(null);
    disconnectSocket();
    router.push("/login");
  }

  if (user === undefined) {
    return (
      <Container>
        <PageLoadingSkeleton rows={3} />
      </Container>
    );
  }
  if (!user) return null;

  return (
    <Container className="max-w-4xl py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Signed in as {user.name} <span className="capitalize">({user.role})</span>
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            href="/dashboard/profile"
            className="border border-ink-soft px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Edit Profile
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="border border-ink-soft px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Log out
          </button>
        </div>
      </div>

      <div className="mt-10">{user.role === "author" ? <AuthorDashboard /> : <ReviewerDashboard />}</div>
    </Container>
  );
}
