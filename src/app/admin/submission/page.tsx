"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  API_URL,
  adminFetch,
  useEditorSession,
  type Issue,
  type SimilarityStatus,
  type Submission,
  type Reviewer,
  type ReviewerMatchSummary,
  type ReviewAssignment,
} from "@/lib/admin-api";
import { ARTICLE_TYPES, formatArticleType } from "@/data/types";
import { safeExternalUrl } from "@/lib/site";
import { PageLoadingSkeleton } from "@/components/loading-skeleton";

const STATUS_OPTIONS = ["submitted", "under_review", "revision_requested", "accepted", "rejected"];
const SIMILARITY_PROVIDERS = [
  "Crossref Similarity Check (iThenticate)",
  "iThenticate",
  "Turnitin",
  "DrillBit",
  "Ouriginal",
  "Other",
];

function similarityLabel(status?: SimilarityStatus): string {
  switch (status) {
    case "sent_for_check":
      return "Sent for Check";
    case "passed":
      return "Passed";
    case "flagged":
      return "Flagged";
    default:
      return "Not Checked";
  }
}

function SubmissionReview() {
  const router = useRouter();
  const editor = useEditorSession();
  const id = useSearchParams().get("id");

  const [submission, setSubmission] = useState<Submission | null>(null);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [statusValue, setStatusValue] = useState("");
  const [noteText, setNoteText] = useState("");
  const [savingStatus, setSavingStatus] = useState(false);

  const [publishForm, setPublishForm] = useState({
    articleType: "Original Research Article",
    issueId: "",
    articleNumber: "",
    pages: "",
    doi: "",
    publishedDate: new Date().toISOString().slice(0, 10),
  });
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState<string | null>(null);
  const [publishedSlug, setPublishedSlug] = useState<string | null>(null);
  const [rebuildMsg, setRebuildMsg] = useState<string | null>(null);

  const [reviewers, setReviewers] = useState<Reviewer[]>([]);
  const [reviewerSummary, setReviewerSummary] = useState<ReviewerMatchSummary | null>(null);
  const [assignments, setAssignments] = useState<ReviewAssignment[]>([]);
  const [selectedReviewer, setSelectedReviewer] = useState("");
  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  const [simForm, setSimForm] = useState({
    provider: "Crossref Similarity Check (iThenticate)",
    score: "",
    reportUrl: "",
    notes: "",
  });
  const [savingSim, setSavingSim] = useState(false);
  const [simMsg, setSimMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [openingFile, setOpeningFile] = useState(false);

  useEffect(() => {
    if (editor === null) router.replace("/admin/login");
  }, [editor, router]);

  function loadAssignments() {
    if (!id) return;
    adminFetch(`/api/admin/submissions/${id}/reviewers`)
      .then((res) => res.json())
      .then(setAssignments)
      .catch(() => {});
  }

  function loadSubmission() {
    if (!id) return;
    adminFetch(`/api/admin/submissions/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error();
        const data: Submission = await res.json();
        setSubmission(data);
        setStatusValue(data.status);
        setPublishForm((f) => ({ ...f, articleType: formatArticleType(data.articleType) }));
        setSimForm({
          provider: data.similarityCheck?.provider || "Crossref Similarity Check (iThenticate)",
          score:
            data.similarityCheck?.score !== null && data.similarityCheck?.score !== undefined
              ? String(data.similarityCheck.score)
              : "",
          reportUrl: data.similarityCheck?.reportUrl || "",
          notes: data.similarityCheck?.notes || "",
        });
      })
      .catch(() => setError("Couldn't load this submission."));
  }

  function loadReviewers() {
    if (!id) return;
    adminFetch(`/api/admin/reviewers?submissionId=${encodeURIComponent(id)}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setReviewers(data);
          setReviewerSummary(null);
        } else {
          setReviewers(data.reviewers || []);
          setReviewerSummary(data.summary || null);
        }
      })
      .catch(() => {});
  }

  useEffect(() => {
    if (!editor || !id) return;
    loadSubmission();
    fetch(`${API_URL}/api/issues`)
      .then((res) => res.json())
      .then(setIssues)
      .catch(() => {});
    loadReviewers();
    loadAssignments();
  }, [editor, id]);

  async function openManuscriptFile() {
    if (!submission) return;
    setOpeningFile(true);
    setSimMsg(null);
    try {
      const res = await adminFetch(`/api/files/${submission.manuscriptFileId}`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.msg || "Could not open manuscript file.");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank", "noopener,noreferrer");
      setTimeout(() => URL.revokeObjectURL(url), 60_000);
    } catch (err) {
      setSimMsg({
        ok: false,
        text: err instanceof Error ? err.message : "Could not open manuscript file.",
      });
    } finally {
      setOpeningFile(false);
    }
  }

  async function updateSimilarity(nextStatus: SimilarityStatus) {
    if (!submission) return;
    setSavingSim(true);
    setSimMsg(null);
    try {
      const payload = {
        status: nextStatus,
        provider: simForm.provider,
        score: simForm.score.trim() === "" ? null : Number(simForm.score),
        reportUrl: simForm.reportUrl.trim(),
        notes: simForm.notes.trim(),
      };
      const res = await adminFetch(`/api/admin/submissions/${submission._id}/similarity`, {
        method: "PATCH",
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSimMsg({ ok: false, text: data.msg || "Couldn't update similarity check." });
        return;
      }
      setSubmission(data);
      setSimMsg({
        ok: true,
        text: `Similarity check updated: ${similarityLabel(nextStatus)}.`,
      });
    } catch {
      setSimMsg({ ok: false, text: "Network error while updating similarity check." });
    } finally {
      setSavingSim(false);
    }
  }

  async function assignReviewer(allowFlagged = false) {
    if (!submission || !selectedReviewer) return;
    if (
      submission.similarityCheck?.status === "flagged" &&
      !allowFlagged &&
      !window.confirm("This manuscript is flagged for similarity. Proceed with assigning a reviewer anyway?")
    ) {
      return;
    }
    setAssigning(true);
    setAssignError(null);
    const res = await adminFetch(`/api/admin/submissions/${submission._id}/reviewers`, {
      method: "POST",
      body: JSON.stringify({
        reviewerId: selectedReviewer,
        allowFlagged: submission.similarityCheck?.status === "flagged",
      }),
    });
    const data = await res.json().catch(() => ({}));
    setAssigning(false);
    if (!res.ok) {
      setAssignError(data.msg || "Couldn't assign reviewer.");
      return;
    }
    setSelectedReviewer("");
    loadAssignments();
    loadSubmission();
    loadReviewers();
  }

  async function removeAssignment(assignmentId: string) {
    if (!window.confirm("Withdraw/remove this reviewer assignment?")) return;
    const res = await adminFetch(`/api/admin/review-assignments/${assignmentId}`, {
      method: "DELETE",
    });
    if (res.ok) {
      loadAssignments();
      loadReviewers();
    }
  }

  async function deleteSubmission() {
    if (!submission) return;
    if (
      !window.confirm(
        `Delete unpublished submission ${submission.referenceId} and its uploaded manuscript permanently?`
      )
    ) {
      return;
    }
    const res = await adminFetch(`/api/admin/submissions/${submission._id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      router.push("/admin");
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.msg || "Could not delete submission.");
    }
  }

  async function saveStatus() {
    if (!submission) return;
    setSavingStatus(true);
    const res = await adminFetch(`/api/admin/submissions/${submission._id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: statusValue, note: noteText || undefined }),
    });
    setSavingStatus(false);
    if (res.ok) {
      const updated = await res.json();
      setSubmission(updated);
      setNoteText("");
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.msg || "Failed to update submission.");
    }
  }

  async function handlePublish(e: React.FormEvent) {
    e.preventDefault();
    if (!submission) return;
    setPublishing(true);
    setPublishError(null);
    const res = await adminFetch(`/api/admin/submissions/${submission._id}/publish`, {
      method: "POST",
      body: JSON.stringify({
        articleType: publishForm.articleType,
        issueId: publishForm.issueId,
        articleNumber: Number(publishForm.articleNumber),
        pages: publishForm.pages,
        doi: publishForm.doi || undefined,
        publishedDate: publishForm.publishedDate,
      }),
    });
    const data = await res.json().catch(() => ({}));
    setPublishing(false);
    if (!res.ok) {
      setPublishError(data.msg || "Publish failed.");
      return;
    }
    setPublishedSlug(data.slug);
    setSubmission((prev) => (prev ? { ...prev, status: "published" } : prev));
  }

  async function handleRebuild() {
    setRebuildMsg("Triggering…");
    const res = await adminFetch("/api/admin/rebuild-site", { method: "POST" });
    const data = await res.json().catch(() => ({}));
    setRebuildMsg(res.ok ? "Rebuild triggered — the live site will update shortly." : data.msg || "Failed to trigger rebuild.");
  }

  if (editor === undefined || (editor && !submission && !error)) {
    return (
      <main className="mx-auto max-w-3xl px-4">
        <PageLoadingSkeleton rows={3} />
      </main>
    );
  }
  if (!editor) return null;
  if (error && !submission) {
    return <main className="mx-auto max-w-3xl px-4 py-16 text-sm text-burgundy">{error}</main>;
  }
  if (!submission) return null;

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/admin" className="text-sm text-ink-soft hover:text-teal">
          &larr; Back to dashboard
        </Link>
        {submission.status !== "published" ? (
          <button
            type="button"
            onClick={deleteSubmission}
            className="border border-rule px-3 py-1 font-mono text-xs text-burgundy hover:border-burgundy"
          >
            Delete Submission
          </button>
        ) : null}
      </div>

      <h1 className="mt-4 font-serif text-2xl text-ink">{submission.title}</h1>
      <p className="mt-1 font-mono text-xs text-ink-soft">
        {submission.referenceId} · {formatArticleType(submission.articleType)}
        {submission.revisionCount ? ` · Revision #${submission.revisionCount}` : ""}
      </p>
      {submission.keywords?.length ? (
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {submission.keywords.map((kw) => (
            <li key={kw} className="border border-rule px-2 py-0.5 font-mono text-[11px] text-ink-soft">
              {kw}
            </li>
          ))}
        </ul>
      ) : null}

      <section className="mt-6 border border-rule p-5">
        <h2 className="font-mono text-xs uppercase tracking-wide text-ink-soft">Authors</h2>
        <ul className="mt-2 flex flex-col gap-1 text-sm text-ink">
          {submission.authors.map((a, i) => (
            <li key={i}>
              {a.name} — {a.affiliation}
              {a.email ? ` (${a.email})` : ""}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-ink-soft">
          Corresponding: {submission.correspondingAuthor.name} ({submission.correspondingAuthor.email}
          {submission.correspondingAuthor.phone ? `, ${submission.correspondingAuthor.phone}` : ""})
        </p>
      </section>

      <section className="mt-6 border border-rule p-5">
        <h2 className="font-mono text-xs uppercase tracking-wide text-ink-soft">Abstract</h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">{submission.abstract}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={openManuscriptFile}
            disabled={openingFile}
            className="inline-block border border-rule px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal disabled:opacity-60"
          >
            {openingFile ? "Opening manuscript…" : "Open / download manuscript file"}
          </button>
          {safeExternalUrl(submission.ojsUrl) ? (
            <a
              href={safeExternalUrl(submission.ojsUrl) ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block border border-teal px-4 py-2 text-sm text-teal hover:bg-teal hover:text-paper"
            >
              Open in OJS Editorial Manager
            </a>
          ) : null}
        </div>
      </section>

      <section className="mt-6 border border-rule bg-paper-alt/40 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wide text-teal">
              Pre-Review Step 1 · Similarity / Plagiarism Check
            </h2>
            <p className="mt-1 text-xs text-ink-soft">
              Download the manuscript, run your similarity check (e.g. iThenticate / Turnitin /
              DrillBit), and record the percentage before assigning peer reviewers.
            </p>
          </div>
          <span
            className={`border px-2.5 py-1 font-mono text-[11px] uppercase ${
              submission.similarityCheck?.status === "passed"
                ? "border-teal bg-teal text-paper"
                : submission.similarityCheck?.status === "flagged"
                  ? "border-burgundy bg-burgundy text-paper"
                  : submission.similarityCheck?.status === "sent_for_check"
                    ? "border-gold text-gold"
                    : "border-rule text-ink-soft"
            }`}
          >
            {similarityLabel(submission.similarityCheck?.status)}
            {submission.similarityCheck?.score !== null &&
            submission.similarityCheck?.score !== undefined
              ? ` · ${submission.similarityCheck.score}%`
              : ""}
          </span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="sim-provider" className="block text-xs text-ink-soft">
              Similarity Tool / Service
            </label>
            <select
              id="sim-provider"
              value={simForm.provider}
              onChange={(e) => setSimForm((f) => ({ ...f, provider: e.target.value }))}
              className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              {SIMILARITY_PROVIDERS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sim-score" className="block text-xs text-ink-soft">
              Similarity % (0–100)
            </label>
            <input
              id="sim-score"
              type="number"
              min={0}
              max={100}
              step={0.1}
              value={simForm.score}
              onChange={(e) => setSimForm((f) => ({ ...f, score: e.target.value }))}
              placeholder="e.g. 9.5"
              className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label htmlFor="sim-report" className="block text-xs text-ink-soft">
              Report Link (optional https://)
            </label>
            <input
              id="sim-report"
              type="url"
              value={simForm.reportUrl}
              onChange={(e) => setSimForm((f) => ({ ...f, reportUrl: e.target.value }))}
              placeholder="https://..."
              className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
        </div>

        <input
          type="text"
          value={simForm.notes}
          onChange={(e) => setSimForm((f) => ({ ...f, notes: e.target.value }))}
          placeholder="Screening notes (excluded bibliography, single-source match, etc.)"
          className="mt-3 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
        />

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            disabled={savingSim}
            onClick={() => updateSimilarity("sent_for_check")}
            className="border border-ink-soft bg-paper px-3.5 py-2 text-xs font-medium text-ink hover:border-teal hover:text-teal disabled:opacity-50"
          >
            Send / Mark In Progress
          </button>
          <button
            type="button"
            disabled={savingSim}
            onClick={() => updateSimilarity("passed")}
            className="border border-teal bg-teal px-3.5 py-2 text-xs font-medium text-paper hover:bg-teal-soft disabled:opacity-50"
          >
            Mark Passed (Clear for Review)
          </button>
          <button
            type="button"
            disabled={savingSim}
            onClick={() => updateSimilarity("flagged")}
            className="border border-burgundy px-3.5 py-2 text-xs font-medium text-burgundy hover:bg-burgundy hover:text-paper disabled:opacity-50"
          >
            Flag High Similarity
          </button>
          {safeExternalUrl(submission.similarityCheck?.reportUrl) ? (
            <a
              href={safeExternalUrl(submission.similarityCheck?.reportUrl) ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-rule bg-paper px-3.5 py-2 text-xs text-teal hover:underline"
            >
              Open Saved Report &rarr;
            </a>
          ) : null}
        </div>
        {simMsg ? (
          <p className={`mt-2 text-xs ${simMsg.ok ? "text-teal" : "text-burgundy"}`}>
            {simMsg.text}
          </p>
        ) : null}
      </section>

      <section className="mt-6 border border-rule p-5">
        <h2 className="font-mono text-xs uppercase tracking-wide text-ink-soft">Review</h2>
        <div className="mt-3 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="status" className="block text-xs text-ink-soft">
              Status
            </label>
            <select
              id="status"
              value={statusValue}
              onChange={(e) => setStatusValue(e.target.value)}
              disabled={submission.status === "published"}
              className="mt-1 border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              {[...STATUS_OPTIONS, submission.status === "published" ? "published" : null]
                .filter((s): s is string => Boolean(s))
                .filter((v, i, arr) => arr.indexOf(v) === i)
                .map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
            </select>
          </div>
          <button
            type="button"
            onClick={saveStatus}
            disabled={savingStatus || submission.status === "published"}
            className="border border-teal bg-teal px-4 py-2 text-sm font-medium text-paper hover:bg-teal-soft disabled:cursor-not-allowed disabled:opacity-50"
          >
            {savingStatus ? "Saving…" : "Save status / note"}
          </button>
        </div>
        <textarea
          value={noteText}
          onChange={(e) => setNoteText(e.target.value)}
          placeholder="Add a review note (optional)"
          rows={3}
          className="mt-3 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
        />
        {submission.notes.length > 0 ? (
          <ul className="mt-4 flex flex-col gap-2 border-t border-rule pt-3 text-sm text-ink-soft">
            {submission.notes.map((n, i) => (
              <li key={i}>
                <span className="font-mono text-xs">{new Date(n.date).toLocaleString()}</span> — {n.text}
              </li>
            ))}
          </ul>
        ) : null}
        {error ? <p className="mt-3 text-sm text-burgundy">{error}</p> : null}
      </section>

      <section className="mt-6 border border-rule p-5">
        <h2 className="font-mono text-xs uppercase tracking-wide text-ink-soft">
          Step 2 · Reviewers &amp; Keyword Matching
        </h2>

        {submission.similarityCheck?.status !== "passed" ? (
          <p className="mt-2 border border-gold/50 bg-paper-alt px-3 py-2 text-xs text-ink-soft">
            Pre-review reminder: Similarity Check is currently{" "}
            <strong className="text-ink">
              {similarityLabel(submission.similarityCheck?.status)}
            </strong>
            . Recommended before starting peer review.
          </p>
        ) : null}

        {reviewerSummary ? (
          <p className="mt-2 border border-rule bg-paper-alt px-3 py-2 text-xs text-ink-soft">
            <strong className="text-ink">{reviewerSummary.availableMatchedReviewers}</strong>{" "}
            {reviewerSummary.availableMatchedReviewers === 1 ? "reviewer matches" : "reviewers match"}{" "}
            this paper&apos;s keywords ({reviewerSummary.totalReviewers} total registered{" "}
            {reviewerSummary.totalReviewers === 1 ? "reviewer" : "reviewers"}).
          </p>
        ) : null}

        {assignments.length > 0 ? (
          <ul className="mt-3 flex flex-col gap-3 text-sm text-ink">
            {assignments.map((a) => (
              <li key={a._id} className="border-b border-rule pb-3 last:border-b-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span>
                    {a.reviewer.name}{" "}
                    <span className="text-ink-soft">({a.reviewer.affiliation || "No affiliation"})</span>
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs uppercase tracking-wide text-teal">
                      {a.status === "completed"
                        ? `Completed: ${a.recommendation?.replace(/_/g, " ")}`
                        : a.status}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeAssignment(a._id)}
                      className="font-mono text-[11px] text-burgundy hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                {a.status === "declined" && a.declineReason ? (
                  <p className="mt-1 text-xs text-burgundy">Decline reason: {a.declineReason}</p>
                ) : null}
                {a.comments ? (
                  <p className="mt-2 border-l-2 border-rule pl-3 text-xs leading-relaxed text-ink-soft">
                    {a.comments}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-ink-soft">No reviewers assigned yet.</p>
        )}

        <div className="mt-4 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="reviewer" className="block text-xs text-ink-soft">
              Assign a reviewer (sorted by keyword match)
            </label>
            <select
              id="reviewer"
              value={selectedReviewer}
              onChange={(e) => setSelectedReviewer(e.target.value)}
              className="mt-1 min-w-64 border border-rule bg-paper px-3 py-2 text-sm text-ink"
            >
              <option value="">Select a reviewer…</option>
              {reviewers
                .filter((r) => !assignments.some((a) => a.reviewer._id === r._id))
                .map((r) => (
                  <option key={r._id} value={r._id}>
                    {r.name} — {r.affiliation || "Independent"}
                    {typeof r.matchCount === "number" ? ` · ${r.matchCount} keyword match` : ""}
                    {r.matchedKeywords?.length ? ` [${r.matchedKeywords.join(", ")}]` : ""}
                    {typeof r.activeAssignments === "number" ? ` · ${r.activeAssignments} active` : ""}
                  </option>
                ))}
            </select>
          </div>
          <button
            type="button"
            onClick={() => assignReviewer()}
            disabled={assigning || !selectedReviewer}
            className="border border-teal bg-teal px-4 py-2 text-sm font-medium text-paper hover:bg-teal-soft disabled:cursor-not-allowed disabled:opacity-50"
          >
            {assigning ? "Assigning…" : "Assign"}
          </button>
        </div>
        {assignError ? <p className="mt-2 text-sm text-burgundy">{assignError}</p> : null}
      </section>

      {submission.status === "accepted" || submission.status === "published" ? (
        <section className="mt-6 border border-rule p-5">
          <h2 className="font-mono text-xs uppercase tracking-wide text-ink-soft">
            Publishing Department
          </h2>
          {submission.status === "published" || publishedSlug ? (
            <div className="mt-3 text-sm text-ink">
              Published.{" "}
              {publishedSlug ? (
                <a
                  href={`/article/${publishedSlug}/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal hover:text-teal-soft"
                >
                  View article
                </a>
              ) : null}
              <div className="mt-3">
                <button
                  type="button"
                  onClick={handleRebuild}
                  className="border border-ink-soft px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal"
                >
                  Rebuild site
                </button>
                {rebuildMsg ? <p className="mt-2 text-xs text-ink-soft">{rebuildMsg}</p> : null}
              </div>
            </div>
          ) : (
            <form onSubmit={handlePublish} className="mt-3 flex flex-col gap-3">
              <div>
                <label htmlFor="pub-article-type" className="block text-xs text-ink-soft">
                  Article Type
                </label>
                <select
                  id="pub-article-type"
                  value={publishForm.articleType}
                  onChange={(e) => setPublishForm((f) => ({ ...f, articleType: e.target.value }))}
                  className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
                >
                  {ARTICLE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="issue" className="block text-xs text-ink-soft">
                  Issue
                </label>
                <select
                  id="issue"
                  required
                  value={publishForm.issueId}
                  onChange={(e) => setPublishForm((f) => ({ ...f, issueId: e.target.value }))}
                  className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
                >
                  <option value="">Select an issue…</option>
                  {issues.map((iss) => (
                    <option key={iss._id} value={iss._id}>
                      {iss.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="articleNumber" className="block text-xs text-ink-soft">
                    Article number
                  </label>
                  <input
                    id="articleNumber"
                    type="number"
                    required
                    min={1}
                    value={publishForm.articleNumber}
                    onChange={(e) => setPublishForm((f) => ({ ...f, articleNumber: e.target.value }))}
                    className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="pages" className="block text-xs text-ink-soft">
                    Pages (e.g. 1–24)
                  </label>
                  <input
                    id="pages"
                    type="text"
                    required
                    value={publishForm.pages}
                    onChange={(e) => setPublishForm((f) => ({ ...f, pages: e.target.value }))}
                    className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="doi" className="block text-xs text-ink-soft">
                    DOI (optional)
                  </label>
                  <input
                    id="doi"
                    type="text"
                    value={publishForm.doi}
                    onChange={(e) => setPublishForm((f) => ({ ...f, doi: e.target.value }))}
                    className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
                  />
                </div>
                <div>
                  <label htmlFor="publishedDate" className="block text-xs text-ink-soft">
                    Published date
                  </label>
                  <input
                    id="publishedDate"
                    type="date"
                    required
                    value={publishForm.publishedDate}
                    onChange={(e) => setPublishForm((f) => ({ ...f, publishedDate: e.target.value }))}
                    className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
                  />
                </div>
              </div>
              {publishError ? <p className="text-sm text-burgundy">{publishError}</p> : null}
              <button
                type="submit"
                disabled={publishing}
                className="self-start border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper hover:bg-teal-soft disabled:cursor-wait disabled:opacity-70"
              >
                {publishing ? "Publishing…" : "Publish article"}
              </button>
            </form>
          )}
        </section>
      ) : null}
    </main>
  );
}

export default function AdminSubmissionPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-3xl px-4">
          <PageLoadingSkeleton rows={3} />
        </main>
      }
    >
      <SubmissionReview />
    </Suspense>
  );
}
