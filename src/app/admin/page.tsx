"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import SubmissionOverviewPanel from "@/components/admin/submission-overview-panel";
import EditorialBoardManager from "@/components/admin/editorial-board-manager";
import ReviewerWorkloadPanel from "@/components/admin/reviewer-workload-panel";
import { LoadingSpinner, PageLoadingSkeleton } from "@/components/loading-skeleton";
import {
  adminFetch,
  setStoredEditorToken,
  useEditorSession,
  type AdminOverview,
  type EditorialBoardRecord,
  type Issue,
  type PublishedArticleAdmin,
  type SimilarityStatus,
  type Submission,
} from "@/lib/admin-api";
import { formatArticleType } from "@/data/types";
import { fetchOjsStatus, type OjsStatus, type OjsSyncResult } from "@/lib/ojs";
import { disconnectSocket } from "@/lib/socket";
import { ISSN_ONLINE } from "@/lib/site";

type DashboardTab = "overview" | "board" | "reviewers" | "tools";

const STATUS_TABS: { value: string; label: string }[] = [
  { value: "", label: "All" },
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "revision_requested", label: "Revisions Requested" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Rejected" },
  { value: "published", label: "Published" },
];

function submissionSearchText(s: Submission): string {
  const sim = s.similarityCheck;
  return [
    s.referenceId,
    s.ojsSubmissionId ? `ojs-${s.ojsSubmissionId} ${s.ojsSubmissionId}` : "",
    s.title,
    s.abstract,
    s.articleType,
    s.status,
    s.status.replace(/_/g, " "),
    sim?.status,
    sim?.status?.replace(/_/g, " "),
    sim?.provider,
    sim?.score !== null && sim?.score !== undefined ? `${sim.score}%` : "",
    sim?.notes,
    ...(s.keywords || []),
    ...(s.authors || []).flatMap((a) => [a.name, a.affiliation, a.country, a.email]),
    s.correspondingAuthor?.name,
    s.correspondingAuthor?.email,
    s.correspondingAuthor?.phone,
    ...(s.notes || []).map((n) => n.text),
    new Date(s.submittedDate).toLocaleDateString(),
    new Date(s.submittedDate).toISOString().slice(0, 10),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function articleSearchText(a: PublishedArticleAdmin): string {
  return [
    a.slug,
    a.title,
    a.abstract,
    a.abstractExcerpt,
    a.doi,
    a.articleType,
    a.issueSlug,
    a.volume ? `vol ${a.volume} volume ${a.volume}` : "",
    a.issueNumber ? `issue ${a.issueNumber} no ${a.issueNumber}` : "",
    a.year ? String(a.year) : "",
    a.pages,
    a.ojsSubmissionId ? `ojs-${a.ojsSubmissionId} ${a.ojsSubmissionId}` : "",
    ...(a.keywords || []),
    ...(a.authors || []).flatMap((au) => [au.name, au.affiliation, au.country, au.email]),
    "published",
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function formatSimilarityBadge(status?: SimilarityStatus, score?: number | null) {
  const scorePart = score !== null && score !== undefined ? ` (${score}%)` : "";
  switch (status) {
    case "sent_for_check":
      return { text: "Sent", cls: "text-gold" };
    case "passed":
      return { text: `Passed${scorePart}`, cls: "text-teal" };
    case "flagged":
      return { text: `Flagged${scorePart}`, cls: "text-burgundy" };
    default:
      return { text: "Not checked", cls: "text-ink-soft" };
  }
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const editor = useEditorSession();

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [submissions, setSubmissions] = useState<Submission[] | null>(null);
  const [publishedArticles, setPublishedArticles] = useState<PublishedArticleAdmin[]>([]);
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [boardMembers, setBoardMembers] = useState<EditorialBoardRecord[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [ojsStatus, setOjsStatus] = useState<OjsStatus | null>(null);
  const [syncingOjs, setSyncingOjs] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  const [issues, setIssues] = useState<Issue[]>([]);
  const [crossrefIssueSlug, setCrossrefIssueSlug] = useState("");
  const [doiPrefix, setDoiPrefix] = useState("");
  const [eIssn, setEIssn] = useState(ISSN_ONLINE);
  const [assignMissingDois, setAssignMissingDois] = useState(true);
  const [exportingCrossref, setExportingCrossref] = useState(false);
  const [crossrefMsg, setCrossrefMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [showPwModal, setShowPwModal] = useState(false);
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [pwMsg, setPwMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [savingPw, setSavingPw] = useState(false);

  const [issueForm, setIssueForm] = useState({
    slug: "",
    volume: "",
    number: "",
    year: String(new Date().getUTCFullYear()),
    season: "Winter",
    label: "",
    isCurrent: true,
  });
  const [savingIssue, setSavingIssue] = useState(false);
  const [issueMsg, setIssueMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function refreshOverview() {
    const res = await adminFetch("/api/admin/overview");
    if (res.ok) setOverview(await res.json());
  }

  async function refreshBoard() {
    const res = await adminFetch("/api/admin/board");
    if (res.ok) setBoardMembers(await res.json());
  }

  useEffect(() => {
    if (editor === null) router.replace("/admin/login");
  }, [editor, router]);

  useEffect(() => {
    if (!editor) return;
    let active = true;
    const query = statusFilter ? `?status=${statusFilter}` : "";
    adminFetch(`/api/admin/submissions${query}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load submissions");
        const data = await res.json();
        if (active) setSubmissions(data);
      })
      .catch(() => {
        if (active) setError("Couldn't load submissions.");
      });
    return () => {
      active = false;
    };
  }, [editor, statusFilter]);

  useEffect(() => {
    if (!editor) return;
    let active = true;
    fetchOjsStatus()
      .then((s) => {
        if (active) setOjsStatus(s);
      })
      .catch(() => {});

    adminFetch("/api/issues")
      .then(async (res) => {
        if (!res.ok) return;
        const list: Issue[] = await res.json();
        if (!active) return;
        setIssues(list);
        const current = list.find((i) => i.isCurrent) ?? list[0];
        if (current) setCrossrefIssueSlug(current.slug);
      })
      .catch(() => {});

    adminFetch("/api/admin/overview")
      .then(async (res) => {
        if (res.ok && active) setOverview(await res.json());
      })
      .catch(() => {});

    adminFetch("/api/admin/board")
      .then(async (res) => {
        if (res.ok && active) setBoardMembers(await res.json());
      })
      .catch(() => {});

    adminFetch("/api/articles")
      .then(async (res) => {
        if (res.ok && active) setPublishedArticles(await res.json());
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [editor]);

  async function handleOjsSync() {
    setSyncingOjs(true);
    setSyncMessage(null);
    try {
      const res = await adminFetch("/api/admin/ojs/sync", { method: "POST" });
      const data: Partial<OjsSyncResult> & { msg?: string } = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSyncMessage(data.msg || "OJS sync failed.");
      } else {
        const warnCount = data.errors?.length ?? 0;
        setSyncMessage(
          `Synced ${data.issuesSynced ?? 0} issues and ${data.articlesSynced ?? 0} articles from OJS` +
            (warnCount ? ` (${warnCount} warnings)` : ".")
        );
      }
    } catch {
      setSyncMessage("Couldn't reach backend to sync OJS.");
    } finally {
      setSyncingOjs(false);
    }
  }

  async function handleCrossrefExport() {
    setCrossrefMsg(null);
    if (!crossrefIssueSlug || !doiPrefix.trim()) {
      setCrossrefMsg({
        ok: false,
        text: "Select an issue and enter your Crossref DOI prefix (e.g. 10.xxxxx).",
      });
      return;
    }
    setExportingCrossref(true);
    try {
      const res = await adminFetch("/api/admin/crossref/export", {
        method: "POST",
        body: JSON.stringify({
          issueSlug: crossrefIssueSlug,
          doiPrefix: doiPrefix.trim(),
          eIssn: eIssn.trim(),
          assignMissing: assignMissingDois,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setCrossrefMsg({ ok: false, text: data.msg || "Crossref XML export failed." });
        return;
      }
      const xmlText = await res.text();
      const blob = new Blob([xmlText], { type: "application/xml;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${crossrefIssueSlug}-crossref.xml`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      setCrossrefMsg({
        ok: true,
        text: "Crossref XML downloaded. Every article <resource> points directly to crossfieldjournal.org/article/<slug>/.",
      });
    } catch {
      setCrossrefMsg({ ok: false, text: "Couldn't reach backend to generate Crossref XML." });
    } finally {
      setExportingCrossref(false);
    }
  }

  async function handleLogout() {
    await adminFetch("/api/auth/logout", { method: "POST" });
    setStoredEditorToken(null);
    disconnectSocket();
    router.push("/admin/login");
  }

  async function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    setPwMsg(null);
    if (pwForm.newPassword.length < 10) {
      setPwMsg({ ok: false, text: "Admin password must be at least 10 characters." });
      return;
    }
    setSavingPw(true);
    try {
      const res = await adminFetch("/api/auth/me/password", {
        method: "PATCH",
        body: JSON.stringify(pwForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setPwMsg({ ok: false, text: data.msg || "Could not update password." });
        return;
      }
      if (data.token) setStoredEditorToken(data.token);
      setPwForm({ currentPassword: "", newPassword: "" });
      setPwMsg({ ok: true, text: "Password updated cleanly (older sessions signed out)." });
    } catch {
      setPwMsg({ ok: false, text: "Network error while changing password." });
    } finally {
      setSavingPw(false);
    }
  }

  async function refreshIssues() {
    const res = await adminFetch("/api/issues");
    if (res.ok) {
      const list: Issue[] = await res.json();
      setIssues(list);
      const current = list.find((i) => i.isCurrent) ?? list[0];
      if (current && !crossrefIssueSlug) setCrossrefIssueSlug(current.slug);
    }
  }

  async function handleCreateIssue(e: React.FormEvent) {
    e.preventDefault();
    setIssueMsg(null);
    setSavingIssue(true);
    try {
      const res = await adminFetch("/api/admin/issues", {
        method: "POST",
        body: JSON.stringify({
          slug: issueForm.slug.trim(),
          volume: Number(issueForm.volume),
          number: Number(issueForm.number),
          year: Number(issueForm.year),
          season: issueForm.season.trim(),
          label: issueForm.label.trim(),
          isCurrent: issueForm.isCurrent,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setIssueMsg({ ok: false, text: data.msg || "Could not create issue." });
        return;
      }
      setIssueMsg({ ok: true, text: `Issue "${data.label}" created.` });
      setIssueForm({
        slug: "",
        volume: "",
        number: "",
        year: String(new Date().getUTCFullYear()),
        season: "Winter",
        label: "",
        isCurrent: false,
      });
      await refreshIssues();
    } catch {
      setIssueMsg({ ok: false, text: "Network error creating issue." });
    } finally {
      setSavingIssue(false);
    }
  }

  async function setIssueCurrent(issueId: string) {
    setIssueMsg(null);
    const res = await adminFetch(`/api/admin/issues/${issueId}`, {
      method: "PUT",
      body: JSON.stringify({ isCurrent: true }),
    });
    if (res.ok) {
      setIssueMsg({ ok: true, text: "Updated current issue." });
      await refreshIssues();
    }
  }

  async function deleteIssue(issue: Issue) {
    if (!window.confirm(`Delete empty issue "${issue.label}"?`)) return;
    setIssueMsg(null);
    const res = await adminFetch(`/api/admin/issues/${issue._id}`, { method: "DELETE" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      setIssueMsg({ ok: false, text: data.msg || "Could not delete issue." });
      return;
    }
    setIssueMsg({ ok: true, text: `Deleted "${issue.label}".` });
    await refreshIssues();
  }

  if (editor === undefined) {
    return (
      <main className="mx-auto max-w-6xl px-4">
        <PageLoadingSkeleton />
      </main>
    );
  }
  if (!editor) return null;

  const searchTokens = searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filteredSubmissions =
    submissions === null
      ? null
      : searchTokens.length === 0
        ? submissions
        : submissions.filter((s) => {
            const hay = submissionSearchText(s);
            return searchTokens.every((t) => hay.includes(t));
          });

  const matchingPublishedArticles =
    searchTokens.length === 0
      ? []
      : publishedArticles.filter((a) => {
          const hay = articleSearchText(a);
          return searchTokens.every((t) => hay.includes(t));
        });

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">
            Journal Operations
          </p>
          <h1 className="mt-1 font-serif text-3xl text-ink">Editorial Dashboard</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Signed in as {editor.name} ({editor.role})
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setShowPwModal((v) => !v);
              setPwMsg(null);
            }}
            className="border border-rule bg-paper-alt px-4 py-2 text-sm text-ink hover:border-teal hover:text-teal"
          >
            {showPwModal ? "Close Password" : "Change Password"}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="border border-ink-soft px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Log out
          </button>
        </div>
      </div>

      {showPwModal ? (
        <form
          onSubmit={handleChangePassword}
          className="mt-6 grid gap-3 border border-rule bg-paper-alt/50 p-5 sm:grid-cols-3 sm:items-end"
        >
          <div>
            <label className="block font-mono text-[11px] uppercase text-ink-soft">
              Current Password
            </label>
            <input
              type="password"
              required
              value={pwForm.currentPassword}
              onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))}
              className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <div>
            <label className="block font-mono text-[11px] uppercase text-ink-soft">
              New Password (min. 10 chars)
            </label>
            <input
              type="password"
              required
              minLength={10}
              value={pwForm.newPassword}
              onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))}
              className="mt-1 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <button
            type="submit"
            disabled={savingPw}
            className="border border-teal bg-teal px-4 py-2 text-xs font-medium text-paper hover:bg-teal-soft disabled:opacity-60"
          >
            {savingPw ? "Updating…" : "Update Admin Password"}
          </button>
          {pwMsg ? (
            <p className={`sm:col-span-3 text-xs ${pwMsg.ok ? "text-teal" : "text-burgundy"}`}>
              {pwMsg.text}
            </p>
          ) : null}
        </form>
      ) : null}

      {/* Dashboard section switcher */}
      <nav aria-label="Dashboard sections" className="mt-6 flex flex-wrap gap-2 border-b border-rule pb-4">
        {[
          {
            id: "overview",
            label: `Submission Overview${overview ? ` (${overview.submissionStats.total})` : ""}`,
          },
          {
            id: "board",
            label: `Editorial Board (${boardMembers.filter((m) => m.active).length})`,
          },
          {
            id: "reviewers",
            label: `Reviewers & Deadlines${overview ? ` (${overview.reviewerStats.totalReviewers})` : ""}`,
          },
          {
            id: "tools",
            label: "OJS Sync & Crossref XML",
          },
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as DashboardTab)}
              className={`border px-4 py-2 font-mono text-xs uppercase tracking-wide transition-colors ${
                active
                  ? "border-teal bg-teal text-paper"
                  : "border-rule bg-paper text-ink-soft hover:border-teal hover:text-teal"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* TAB 1: Overview & Submissions */}
      {activeTab === "overview" ? (
        <div className="mt-8 space-y-10">
          {overview ? (
            <SubmissionOverviewPanel
              stats={overview.submissionStats}
              onFilterStatus={(st) => setStatusFilter(st)}
            />
          ) : null}

          <section>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="font-serif text-xl font-semibold text-ink">
                Manuscript Queue
              </h2>
              <div className="flex flex-wrap gap-2">
                {STATUS_TABS.map((tab) => (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setStatusFilter(tab.value)}
                    className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-wide ${
                      statusFilter === tab.value
                        ? "border-teal bg-teal text-paper"
                        : "border-rule text-ink-soft hover:border-teal hover:text-teal"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-3 border border-rule bg-paper-alt/50 p-3">
              <label htmlFor="admin-paper-search" className="sr-only">
                Search all papers by any term
              </label>
              <input
                id="admin-paper-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any paper by title, Ref ID, OJS ID, author, affiliation, email, keywords, abstract, DOI, status, similarity, or notes…"
                className="min-w-64 flex-1 border border-rule bg-paper px-3.5 py-2 text-sm text-ink outline-none focus:border-teal"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="border border-rule bg-paper px-3 py-2 font-mono text-xs text-ink-soft hover:border-teal hover:text-teal"
                >
                  Clear
                </button>
              ) : null}
              <span className="font-mono text-xs text-ink-soft">
                {filteredSubmissions ? `${filteredSubmissions.length} manuscript(s)` : "Loading…"}
                {searchTokens.length > 0 && matchingPublishedArticles.length > 0
                  ? ` · ${matchingPublishedArticles.length} published article(s)`
                  : ""}
              </span>
            </div>

            {error ? <p className="mt-4 text-sm text-burgundy">{error}</p> : null}

            <div className="mt-4 overflow-x-auto border border-rule bg-paper">
              <table className="w-full min-w-[740px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-alt text-left font-mono text-xs uppercase tracking-wide text-ink-soft">
                    <th className="px-4 py-2.5">Reference</th>
                    <th className="px-4 py-2.5">Title &amp; Keywords</th>
                    <th className="px-4 py-2.5">Corresponding Author</th>
                    <th className="px-4 py-2.5">Similarity</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5">Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSubmissions === null ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center">
                        <LoadingSpinner label="Loading submissions…" />
                      </td>
                    </tr>
                  ) : filteredSubmissions.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center text-ink-soft">
                        {searchTokens.length > 0 ? (
                          <span>
                            No matching submissions{statusFilter ? ` under "${statusFilter}"` : ""}.{" "}
                            {statusFilter ? (
                              <button
                                type="button"
                                onClick={() => setStatusFilter("")}
                                className="font-medium text-teal underline"
                              >
                                Search across all statuses
                              </button>
                            ) : null}
                          </span>
                        ) : (
                          "No submissions in this status."
                        )}
                      </td>
                    </tr>
                  ) : (
                    filteredSubmissions.map((s) => {
                      const simBadge = formatSimilarityBadge(
                        s.similarityCheck?.status,
                        s.similarityCheck?.score
                      );
                      return (
                        <tr
                          key={s._id}
                          className="border-b border-rule last:border-b-0 hover:bg-paper-alt"
                        >
                          <td className="px-4 py-2.5 font-mono text-xs text-ink-soft">
                            <div>{s.referenceId}</div>
                            {s.ojsSubmissionId ? (
                              <div className="text-[10px] text-ink-soft">
                                OJS #{s.ojsSubmissionId}
                              </div>
                            ) : null}
                          </td>
                          <td className="px-4 py-2.5 text-ink">
                            <Link
                              href={`/admin/submission?id=${s._id}`}
                              className="font-medium hover:text-teal"
                            >
                              {s.title}
                            </Link>
                            <div className="mt-0.5 text-[11px] text-ink-soft">
                              {formatArticleType(s.articleType)}
                              {s.keywords?.length ? ` · ${s.keywords.slice(0, 4).join(", ")}` : ""}
                            </div>
                          </td>
                          <td className="px-4 py-2.5 text-ink-soft">
                            <div>{s.correspondingAuthor.name}</div>
                            <div className="text-[11px] text-ink-soft">
                              {s.correspondingAuthor.email}
                            </div>
                          </td>
                          <td className="px-4 py-2.5 font-mono text-xs">
                            <span className={simBadge.cls}>{simBadge.text}</span>
                          </td>
                          <td className="px-4 py-2.5">
                            <span className="font-mono text-xs uppercase tracking-wide text-teal">
                              {s.status}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-ink-soft">
                            {new Date(s.submittedDate).toLocaleDateString()}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {searchTokens.length > 0 && matchingPublishedArticles.length > 0 ? (
              <div className="mt-6 border border-rule bg-paper p-5">
                <h3 className="font-mono text-xs uppercase tracking-wide text-teal">
                  Matching Published / OJS-Synced Articles ({matchingPublishedArticles.length})
                </h3>
                <ul className="mt-3 divide-y divide-rule text-sm">
                  {matchingPublishedArticles.map((art) => (
                    <li key={art.slug} className="flex flex-wrap items-center justify-between gap-3 py-3">
                      <div>
                        <Link
                          href={`/article/${art.slug}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-ink hover:text-teal"
                        >
                          {art.title}
                        </Link>
                        <p className="mt-0.5 text-xs text-ink-soft">
                          {art.authors.map((a) => a.name).join(", ")}
                          {art.volume ? ` · Vol. ${art.volume}, No. ${art.issueNumber} (${art.year})` : ""}
                          {art.doi ? ` · DOI: ${art.doi}` : ""}
                        </p>
                      </div>
                      <Link
                        href={`/article/${art.slug}/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-teal hover:underline"
                      >
                        Open Article &rarr;
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        </div>
      ) : null}

      {/* TAB 2: Editorial Board */}
      {activeTab === "board" ? (
        <div className="mt-8">
          <EditorialBoardManager
            members={boardMembers}
            onChanged={async () => {
              await Promise.all([refreshBoard(), refreshOverview()]);
            }}
          />
        </div>
      ) : null}

      {/* TAB 3: Reviewers & Deadlines */}
      {activeTab === "reviewers" ? (
        <div className="mt-8">
          {overview ? (
            <ReviewerWorkloadPanel stats={overview.reviewerStats} onUpdated={refreshOverview} />
          ) : (
            <PageLoadingSkeleton rows={3} />
          )}
        </div>
      ) : null}

      {/* TAB 4: OJS Sync & Crossref XML */}
      {activeTab === "tools" ? (
        <div className="mt-8 space-y-6">
          {ojsStatus?.configured ? (
            <section className="flex flex-wrap items-center justify-between gap-4 border border-rule bg-paper-alt p-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">
                  OJS Editorial Manager
                </p>
                <p className="mt-1 text-sm text-ink">
                  Status:{" "}
                  <span
                    className={
                      ojsStatus.reachable ? "font-medium text-teal" : "font-medium text-burgundy"
                    }
                  >
                    {ojsStatus.status === "connected"
                      ? "Connected"
                      : ojsStatus.status === "web_reachable_api_key_missing"
                        ? "OJS reachable (API key not set)"
                        : "Unreachable"}
                  </span>
                </p>
                {syncMessage ? <p className="mt-1 text-xs text-ink-soft">{syncMessage}</p> : null}
              </div>
              <div className="flex flex-wrap gap-3">
                {ojsStatus.editorialUrl ? (
                  <a
                    href={ojsStatus.editorialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-teal bg-teal px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-teal-soft"
                  >
                    Open OJS Editorial Manager
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={handleOjsSync}
                  disabled={syncingOjs || !ojsStatus.apiConfigured}
                  title={
                    !ojsStatus.apiConfigured
                      ? "Set OJS_API_KEY on the backend to enable API sync"
                      : undefined
                  }
                  className="border border-ink-soft px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {syncingOjs ? "Syncing…" : "Sync from OJS"}
                </button>
              </div>
            </section>
          ) : null}

          <section className="border border-rule bg-paper-alt/40 p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-teal">
              Crossref DOI XML Export
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Generates Crossref 5.3.1 XML targeting your frontend pages (
              <code>crossfieldjournal.org/article/&lt;slug&gt;/</code>) for Team KVRSS submission.
            </p>

            <div className="mt-4 grid gap-3 sm:grid-cols-4 sm:items-end">
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">Issue</label>
                <select
                  value={crossrefIssueSlug}
                  onChange={(e) => setCrossrefIssueSlug(e.target.value)}
                  className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 text-xs text-ink focus:border-teal focus:outline-none"
                >
                  {issues.length === 0 ? (
                    <option value="">No published issues yet</option>
                  ) : (
                    issues.map((issue) => (
                      <option key={issue.slug} value={issue.slug}>
                        {issue.label}
                      </option>
                    ))
                  )}
                </select>
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">
                  DOI Prefix *
                </label>
                <input
                  type="text"
                  value={doiPrefix}
                  onChange={(e) => setDoiPrefix(e.target.value)}
                  placeholder="10.xxxxx"
                  className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 font-mono text-xs text-ink focus:border-teal focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">
                  e-ISSN (once issued)
                </label>
                <input
                  type="text"
                  value={eIssn}
                  onChange={(e) => setEIssn(e.target.value)}
                  placeholder="XXXX-XXXX"
                  className="mt-1 w-full border border-ink-soft bg-paper px-3 py-2 font-mono text-xs text-ink focus:border-teal focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={handleCrossrefExport}
                disabled={exportingCrossref || issues.length === 0}
                className="border border-teal bg-teal px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-teal-soft disabled:cursor-not-allowed disabled:opacity-50"
              >
                {exportingCrossref ? "Generating…" : "Download Crossref XML"}
              </button>
            </div>

            <label className="mt-3 flex items-center gap-2 text-xs text-ink-soft">
              <input
                type="checkbox"
                checked={assignMissingDois}
                onChange={(e) => setAssignMissingDois(e.target.checked)}
              />
              Assign and save missing article DOIs in the database when exporting
            </label>

            {crossrefMsg ? (
              <p className={`mt-2 text-xs ${crossrefMsg.ok ? "text-teal" : "text-burgundy"}`}>
                {crossrefMsg.text}
              </p>
            ) : null}
          </section>

          <section className="border border-rule bg-paper p-5">
            <p className="font-mono text-xs uppercase tracking-wide text-teal">
              Issues Management
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Create upcoming quarterly issues, switch the active Current Issue, or remove empty issues.
            </p>

            {issues.length > 0 ? (
              <ul className="mt-4 divide-y divide-rule border border-rule text-xs">
                {issues.map((iss) => (
                  <li key={iss._id} className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
                    <div>
                      <span className="font-medium text-ink">{iss.label}</span>{" "}
                      <span className="font-mono text-[11px] text-ink-soft">({iss.slug})</span>
                      {iss.isCurrent ? (
                        <span className="ml-2 bg-teal px-2 py-0.5 font-mono text-[10px] uppercase text-paper">
                          Current
                        </span>
                      ) : null}
                    </div>
                    <div className="flex gap-3">
                      {!iss.isCurrent ? (
                        <button
                          type="button"
                          onClick={() => setIssueCurrent(iss._id)}
                          className="font-mono text-[11px] text-teal hover:underline"
                        >
                          Set Current
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => deleteIssue(iss)}
                        className="font-mono text-[11px] text-burgundy hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : null}

            <form onSubmit={handleCreateIssue} className="mt-4 grid gap-3 sm:grid-cols-6 sm:items-end">
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">Slug</label>
                <input
                  type="text"
                  required
                  value={issueForm.slug}
                  onChange={(e) => setIssueForm((f) => ({ ...f, slug: e.target.value }))}
                  placeholder="v1-i2-2027"
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">Vol</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={issueForm.volume}
                  onChange={(e) => setIssueForm((f) => ({ ...f, volume: e.target.value }))}
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-xs text-ink"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">No.</label>
                <input
                  type="number"
                  required
                  min={1}
                  value={issueForm.number}
                  onChange={(e) => setIssueForm((f) => ({ ...f, number: e.target.value }))}
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-xs text-ink"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">Year</label>
                <input
                  type="number"
                  required
                  value={issueForm.year}
                  onChange={(e) => setIssueForm((f) => ({ ...f, year: e.target.value }))}
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-xs text-ink"
                />
              </div>
              <div>
                <label className="block font-mono text-[11px] uppercase text-ink-soft">Label</label>
                <input
                  type="text"
                  required
                  value={issueForm.label}
                  onChange={(e) => setIssueForm((f) => ({ ...f, label: e.target.value }))}
                  placeholder="Vol. 1, No. 2 (2027)"
                  className="mt-1 w-full border border-rule bg-paper px-2.5 py-1.5 text-xs text-ink"
                />
              </div>
              <button
                type="submit"
                disabled={savingIssue}
                className="border border-teal bg-teal px-3 py-2 text-xs font-medium text-paper hover:bg-teal-soft disabled:opacity-60"
              >
                {savingIssue ? "Adding…" : "+ Add Issue"}
              </button>
            </form>
            {issueMsg ? (
              <p className={`mt-2 text-xs ${issueMsg.ok ? "text-teal" : "text-burgundy"}`}>
                {issueMsg.text}
              </p>
            ) : null}
          </section>
        </div>
      ) : null}
    </main>
  );
}
