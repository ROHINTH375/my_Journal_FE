"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { adminFetch, useEditorSession, type Submission } from "@/lib/admin-api";
import { fetchOjsStatus, type OjsStatus, type OjsSyncResult } from "@/lib/ojs";
import { disconnectSocket } from "@/lib/socket";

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
  const [statusFilter, setStatusFilter] = useState("");
  const [submissions, setSubmissions] = useState<Submission[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [ojsStatus, setOjsStatus] = useState<OjsStatus | null>(null);
  const [syncingOjs, setSyncingOjs] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);

  useEffect(() => {
    if (editor === null) router.replace("/admin/login");
  }, [editor, router]);

  useEffect(() => {
    if (!editor) return;
    const query = statusFilter ? `?status=${statusFilter}` : "";
    adminFetch(`/api/admin/submissions${query}`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Failed to load submissions");
        setSubmissions(await res.json());
      })
      .catch(() => setError("Couldn't load submissions."));
  }, [editor, statusFilter]);

  useEffect(() => {
    if (!editor) return;
    fetchOjsStatus().then(setOjsStatus).catch(() => {});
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

  async function handleLogout() {
    await adminFetch("/api/auth/logout", { method: "POST" });
    disconnectSocket();
    router.push("/admin/login");
  }

  if (editor === undefined) {
    return <main className="mx-auto max-w-5xl px-4 py-16 text-sm text-ink-soft">Loading…</main>;
  }
  if (!editor) return null;

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl text-ink">Editorial Dashboard</h1>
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

      {ojsStatus?.configured ? (
        <section className="mt-6 flex flex-wrap items-center justify-between gap-4 border border-rule bg-paper-alt p-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              OJS Editorial Manager
            </p>
            <p className="mt-1 text-sm text-ink">
              Status:{" "}
              <span className={ojsStatus.reachable ? "font-medium text-teal" : "font-medium text-burgundy"}>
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
              title={!ojsStatus.apiConfigured ? "Set OJS_API_KEY on the backend to enable API sync" : undefined}
              className="border border-ink-soft px-4 py-2 text-sm text-ink transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-50"
            >
              {syncingOjs ? "Syncing…" : "Sync from OJS"}
            </button>
          </div>
        </section>
      ) : null}

      <div className="mt-8 flex flex-wrap gap-2">
        {STATUS_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setStatusFilter(tab.value)}
            className={`border px-3 py-1.5 text-xs font-mono uppercase tracking-wide ${
              statusFilter === tab.value
                ? "border-teal bg-teal text-paper"
                : "border-rule text-ink-soft hover:border-teal hover:text-teal"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error ? <p className="mt-6 text-sm text-burgundy">{error}</p> : null}

      <div className="mt-6 overflow-x-auto border border-rule">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-rule bg-paper-alt text-left font-mono text-xs uppercase tracking-wide text-ink-soft">
              <th className="px-4 py-2">Reference</th>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Corresponding Author</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Submitted</th>
            </tr>
          </thead>
          <tbody>
            {submissions === null ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-ink-soft">
                  Loading…
                </td>
              </tr>
            ) : submissions.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-ink-soft">
                  No submissions.
                </td>
              </tr>
            ) : (
              submissions.map((s) => (
                <tr key={s._id} className="border-b border-rule last:border-b-0 hover:bg-paper-alt">
                  <td className="px-4 py-2 font-mono text-xs text-ink-soft">{s.referenceId}</td>
                  <td className="px-4 py-2 text-ink">
                    <Link href={`/admin/submission?id=${s._id}`} className="hover:text-teal">
                      {s.title}
                    </Link>
                  </td>
                  <td className="px-4 py-2 text-ink-soft">{s.correspondingAuthor.name}</td>
                  <td className="px-4 py-2">
                    <span className="font-mono text-xs uppercase tracking-wide text-teal">{s.status}</span>
                  </td>
                  <td className="px-4 py-2 text-ink-soft">
                    {new Date(s.submittedDate).toLocaleDateString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </main>
  );
}
