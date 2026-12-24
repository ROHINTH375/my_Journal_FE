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
  type Submission,
} from "@/lib/admin-api";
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

export default function AdminDashboardPage() {
  const router = useRouter();
  const editor = useEditorSession();

  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [statusFilter, setStatusFilter] = useState("");
  const [submissions, setSubmissions] = useState<Submission[] | null>(null);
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

  if (editor === undefined) {
    return (
      <main className="mx-auto max-w-6xl px-4">
        <PageLoadingSkeleton />
      </main>
    );
  }
  if (!editor) return null;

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
        <button
          type="button"
          onClick={handleLogout}
          className="border border-ink-soft px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal"
        >
          Log out
        </button>
      </div>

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

            {error ? <p className="mt-4 text-sm text-burgundy">{error}</p> : null}

            <div className="mt-4 overflow-x-auto border border-rule bg-paper">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-rule bg-paper-alt text-left font-mono text-xs uppercase tracking-wide text-ink-soft">
                    <th className="px-4 py-2.5">Reference</th>
                    <th className="px-4 py-2.5">Title</th>
                    <th className="px-4 py-2.5">Corresponding Author</th>
                    <th className="px-4 py-2.5">Status</th>
                    <th className="px-4 py-2.5">Submitted</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions === null ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center">
                        <LoadingSpinner label="Loading submissions…" />
                      </td>
                    </tr>
                  ) : submissions.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-6 text-center text-ink-soft">
                        No submissions in this status.
                      </td>
                    </tr>
                  ) : (
                    submissions.map((s) => (
                      <tr
                        key={s._id}
                        className="border-b border-rule last:border-b-0 hover:bg-paper-alt"
                      >
                        <td className="px-4 py-2.5 font-mono text-xs text-ink-soft">
                          {s.referenceId}
                        </td>
                        <td className="px-4 py-2.5 text-ink">
                          <Link
                            href={`/admin/submission?id=${s._id}`}
                            className="font-medium hover:text-teal"
                          >
                            {s.title}
                          </Link>
                        </td>
                        <td className="px-4 py-2.5 text-ink-soft">{s.correspondingAuthor.name}</td>
                        <td className="px-4 py-2.5">
                          <span className="font-mono text-xs uppercase tracking-wide text-teal">
                            {s.status}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-ink-soft">
                          {new Date(s.submittedDate).toLocaleDateString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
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
        </div>
      ) : null}
    </main>
  );
}
