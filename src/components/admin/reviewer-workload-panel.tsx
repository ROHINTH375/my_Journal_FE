"use client";

import Link from "next/link";
import { useState } from "react";
import {
  adminFetch,
  type AdminOverview,
  type ReviewerAssignmentDetail,
} from "@/lib/admin-api";

type FilterMode = "all" | "active" | "overdue";

function fmtDate(iso?: string | null): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

function deadlineBadge(daysRemaining: number, status: ReviewerAssignmentDetail["status"]) {
  if (status === "completed") return { label: "Completed", cls: "text-teal" };
  if (status === "declined") return { label: "Declined", cls: "text-ink-soft" };
  if (daysRemaining < 0) {
    return { label: `Overdue by ${Math.abs(daysRemaining)}d`, cls: "font-semibold text-burgundy" };
  }
  if (daysRemaining <= 3) {
    return { label: `${daysRemaining}d left (Due soon)`, cls: "font-medium text-gold" };
  }
  return { label: `${daysRemaining}d left`, cls: "text-teal" };
}

export default function ReviewerWorkloadPanel({
  stats,
  onUpdated,
}: {
  stats: AdminOverview["reviewerStats"];
  onUpdated: () => Promise<void> | void;
}) {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [editingDeadlineId, setEditingDeadlineId] = useState<string | null>(null);
  const [deadlineInput, setDeadlineInput] = useState("");
  const [savingId, setSavingId] = useState<string | null>(null);

  const visibleReviewers = stats.reviewers.filter((r) => {
    if (filter === "active") return r.activeAssignments > 0;
    if (filter === "overdue") return r.overdueCount > 0;
    return true;
  });

  async function saveDeadline(assignmentId: string) {
    if (!deadlineInput) return;
    setSavingId(assignmentId);
    try {
      const res = await adminFetch(`/api/admin/review-assignments/${assignmentId}`, {
        method: "PATCH",
        body: JSON.stringify({ dueDate: deadlineInput }),
      });
      if (res.ok) {
        setEditingDeadlineId(null);
        await onUpdated();
      }
    } finally {
      setSavingId(null);
    }
  }

  async function removeAssignment(assignmentId: string) {
    if (!window.confirm("Withdraw/remove this reviewer assignment?")) return;
    setSavingId(assignmentId);
    try {
      const res = await adminFetch(`/api/admin/review-assignments/${assignmentId}`, {
        method: "DELETE",
      });
      if (res.ok) await onUpdated();
    } finally {
      setSavingId(null);
    }
  }

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Registered Reviewers</p>
          <p className="mt-1 font-mono text-3xl text-ink">{stats.totalReviewers}</p>
          <p className="mt-1 text-xs text-ink-soft">Active reviewer panel</p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Active Papers Held</p>
          <p className="mt-1 font-mono text-3xl text-teal">{stats.activeAssignmentsTotal}</p>
          <p className="mt-1 text-xs text-ink-soft">Invited or in progress</p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Completed Reviews</p>
          <p className="mt-1 font-mono text-3xl text-ink">{stats.completedReviewsTotal}</p>
          <p className="mt-1 text-xs text-ink-soft">Submitted reports</p>
        </div>
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase text-ink-soft">Overdue Reviews</p>
          <p className={`mt-1 font-mono text-3xl ${stats.overdueTotal > 0 ? "text-burgundy" : "text-ink"}`}>
            {stats.overdueTotal}
          </p>
          <p className="mt-1 text-xs text-ink-soft">Past deadline limit</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { id: "all", label: `All Reviewers (${stats.reviewers.length})` },
          {
            id: "active",
            label: `Holding Active Papers (${stats.reviewers.filter((r) => r.activeAssignments > 0).length})`,
          },
          {
            id: "overdue",
            label: `Overdue (${stats.reviewers.filter((r) => r.overdueCount > 0).length})`,
          },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as FilterMode)}
            className={`border px-3 py-1.5 font-mono text-xs uppercase tracking-wide ${
              filter === tab.id
                ? "border-teal bg-teal text-paper"
                : "border-rule text-ink-soft hover:border-teal hover:text-teal"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visibleReviewers.length === 0 ? (
        <div className="border border-dashed border-rule p-8 text-center text-sm text-ink-soft">
          No reviewers match this filter.
        </div>
      ) : (
        <div className="overflow-x-auto border border-rule bg-paper">
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-rule bg-paper-alt font-mono uppercase tracking-wide text-ink-soft">
                <th className="px-4 py-3">Reviewer &amp; Affiliation</th>
                <th className="px-4 py-3">Expertise Keywords</th>
                <th className="px-4 py-3">Currently Held</th>
                <th className="px-4 py-3">Completed</th>
                <th className="px-4 py-3">Holding Since</th>
                <th className="px-4 py-3">Next Deadline</th>
                <th className="px-4 py-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {visibleReviewers.map((r) => {
                const expanded = expandedId === r._id;
                return (
                  <tr key={r._id} className="align-top hover:bg-paper-alt/30">
                    <td colSpan={7} className="p-0">
                      <div className="grid grid-cols-[1.6fr_1.4fr_0.9fr_0.8fr_0.9fr_1fr_0.8fr] items-center">
                        <div className="px-4 py-3">
                          <p className="text-sm font-medium text-ink">{r.name}</p>
                          <p className="text-[11px] text-ink-soft">
                            {r.affiliation || "Affiliation pending"}
                            {r.country ? ` · ${r.country}` : ""}
                          </p>
                          <p className="font-mono text-[10px] text-ink-soft">{r.email}</p>
                        </div>

                        <div className="px-4 py-3 text-[11px] text-ink-soft">
                          {r.keywords?.length ? r.keywords.slice(0, 4).join(", ") : "—"}
                        </div>

                        <div className="px-4 py-3 font-mono">
                          <span className="text-sm font-semibold text-teal">
                            {r.activeAssignments}
                          </span>
                          <p className="text-[10px] text-ink-soft">
                            {r.acceptedCount} acc · {r.invitedCount} inv
                          </p>
                        </div>

                        <div className="px-4 py-3 font-mono">
                          <span className="text-sm font-semibold text-ink">
                            {r.completedReviews}
                          </span>
                          {r.declinedCount > 0 ? (
                            <p className="text-[10px] text-ink-soft">{r.declinedCount} dec</p>
                          ) : null}
                        </div>

                        <div className="px-4 py-3 font-mono text-[11px] text-ink">
                          {fmtDate(r.earliestActiveAssignedDate)}
                        </div>

                        <div className="px-4 py-3 font-mono text-[11px]">
                          <span className={r.overdueCount > 0 ? "font-semibold text-burgundy" : "text-ink"}>
                            {fmtDate(r.nextDeadline)}
                          </span>
                          {r.overdueCount > 0 ? (
                            <p className="text-[10px] text-burgundy">
                              {r.overdueCount} overdue
                            </p>
                          ) : null}
                        </div>

                        <div className="px-4 py-3">
                          <button
                            type="button"
                            onClick={() => setExpandedId(expanded ? null : r._id)}
                            className="border border-rule px-2.5 py-1 font-mono text-[11px] text-teal hover:border-teal"
                          >
                            {expanded
                              ? "Hide"
                              : `Papers (${r.assignments.length})`}
                          </button>
                        </div>
                      </div>

                      {expanded ? (
                        <div className="border-t border-rule bg-paper-alt/40 px-6 py-4">
                          {r.assignments.length === 0 ? (
                            <p className="text-xs text-ink-soft">
                              No papers have been assigned to this reviewer yet.
                            </p>
                          ) : (
                            <table className="w-full border-collapse text-xs">
                              <thead>
                                <tr className="border-b border-rule text-left font-mono text-[10px] uppercase text-ink-soft">
                                  <th className="py-2 pr-3">ID</th>
                                  <th className="py-2 pr-3">Manuscript</th>
                                  <th className="py-2 pr-3">Review Status</th>
                                  <th className="py-2 pr-3">Assigned Since</th>
                                  <th className="py-2 pr-3">Deadline Limit</th>
                                  <th className="py-2 pr-3">Time Status</th>
                                  <th className="py-2">Adjust Deadline</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-rule/70">
                                {r.assignments.map((a) => {
                                  const badge = deadlineBadge(a.daysRemaining, a.status);
                                  const isEditing = editingDeadlineId === a._id;
                                  return (
                                    <tr key={a._id}>
                                      <td className="py-2 pr-3 font-mono text-[11px] text-ink-soft">
                                        {a.referenceId}
                                      </td>
                                      <td className="py-2 pr-3 font-medium text-ink">
                                        {a.submissionId ? (
                                          <Link
                                            href={`/admin/submission?id=${a.submissionId}`}
                                            className="text-teal hover:underline"
                                          >
                                            {a.submissionTitle}
                                          </Link>
                                        ) : (
                                          a.submissionTitle
                                        )}
                                      </td>
                                      <td className="py-2 pr-3 font-mono uppercase">{a.status}</td>
                                      <td className="py-2 pr-3 font-mono">
                                        {fmtDate(a.assignedDate)}
                                      </td>
                                      <td className="py-2 pr-3 font-mono">{fmtDate(a.dueDate)}</td>
                                      <td className={`py-2 pr-3 font-mono ${badge.cls}`}>
                                        {badge.label}
                                      </td>
                                      <td className="py-2">
                                        {isEditing ? (
                                          <div className="flex items-center gap-1.5">
                                            <input
                                              type="date"
                                              value={deadlineInput}
                                              onChange={(e) => setDeadlineInput(e.target.value)}
                                              className="border border-ink-soft bg-paper px-2 py-1 text-[11px]"
                                            />
                                            <button
                                              type="button"
                                              disabled={savingId === a._id}
                                              onClick={() => saveDeadline(a._id)}
                                              className="border border-teal bg-teal px-2 py-1 text-[11px] text-paper"
                                            >
                                              Save
                                            </button>
                                            <button
                                              type="button"
                                              onClick={() => setEditingDeadlineId(null)}
                                              className="text-[11px] text-ink-soft"
                                            >
                                              Cancel
                                            </button>
                                          </div>
                                        ) : (
                                          <div className="flex items-center gap-3">
                                            <button
                                              type="button"
                                              onClick={() => {
                                                setEditingDeadlineId(a._id);
                                                setDeadlineInput(
                                                  a.dueDate ? a.dueDate.slice(0, 10) : ""
                                                );
                                              }}
                                              className="font-mono text-[11px] text-teal hover:underline"
                                            >
                                              Change deadline
                                            </button>
                                            <button
                                              type="button"
                                              disabled={savingId === a._id}
                                              onClick={() => removeAssignment(a._id)}
                                              className="font-mono text-[11px] text-burgundy hover:underline disabled:opacity-50"
                                            >
                                              Remove
                                            </button>
                                          </div>
                                        )}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          )}
                        </div>
                      ) : null}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
