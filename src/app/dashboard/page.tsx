"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Container from "@/components/container";
import StatusTracker from "@/components/status-tracker";
import { userFetch, useUserSession, type MySubmission, type ReviewAssignment } from "@/lib/user-api";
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

  useEffect(() => {
    userFetch("/api/users/me/submissions")
      .then(async (res) => {
        if (!res.ok) throw new Error();
        setSubmissions(await res.json());
      })
      .catch(() => setError("Couldn't load your submissions."));
  }, []);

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
        <p className="mt-6 text-sm text-ink-soft">Loading…</p>
      ) : submissions.length === 0 ? (
        <p className="mt-6 border border-dashed border-rule p-8 text-center text-sm text-ink-soft">
          No submissions yet.
        </p>
      ) : (
        <ul className="mt-6 flex flex-col divide-y divide-rule border-y border-rule">
          {submissions.map((s) => (
            <li key={s._id} className="py-5">
              <p className="font-mono text-[11px] text-ink-soft">{s.referenceId}</p>
              <p className="mt-1 font-serif text-lg font-semibold text-ink">{s.title}</p>
              <div className="mt-4 max-w-md">
                <StatusTracker status={s.status} />
              </div>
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
  const [openId, setOpenId] = useState<string | null>(null);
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
        <p className="mt-6 text-sm text-ink-soft">Loading…</p>
      ) : assignments.length === 0 ? (
        <p className="mt-6 border border-dashed border-rule p-8 text-center text-sm text-ink-soft">
          No manuscripts assigned to you yet.
        </p>
      ) : (
        <ul className="mt-6 flex flex-col divide-y divide-rule border-y border-rule">
          {assignments.map((a) => (
            <li key={a._id} className="py-5">
              <p className="font-mono text-[11px] text-ink-soft">{a.submission.referenceId}</p>
              <p className="mt-1 font-serif text-lg font-semibold text-ink">{a.submission.title}</p>
              <div className="mt-4 max-w-md">
                <StatusTracker status={a.submission.status} />
              </div>

              {a.status === "completed" ? (
                <p className="mt-4 font-mono text-xs uppercase tracking-wide text-teal">
                  Review submitted: {a.recommendation?.replace("_", " ")}
                </p>
              ) : openId === a._id ? (
                <div className="mt-4 flex flex-col gap-3 border border-rule p-4">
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
                <button
                  type="button"
                  onClick={() => setOpenId(a._id)}
                  className="mt-4 border border-teal px-4 py-2 text-sm font-medium text-teal hover:bg-teal hover:text-paper"
                >
                  Write Review
                </button>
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
    disconnectSocket();
    router.push("/login");
  }

  if (user === undefined) {
    return <Container className="py-16 text-sm text-ink-soft">Loading…</Container>;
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
