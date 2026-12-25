"use client";

import type { AdminOverview, Submission } from "@/lib/admin-api";

const STATUS_META: {
  key: Submission["status"];
  label: string;
  barClass: string;
}[] = [
  { key: "submitted", label: "Submitted", barClass: "bg-ink-soft" },
  { key: "under_review", label: "Under Review", barClass: "bg-teal" },
  { key: "revision_requested", label: "Revisions Requested", barClass: "bg-gold" },
  { key: "accepted", label: "Accepted", barClass: "bg-teal-soft" },
  { key: "published", label: "Published", barClass: "bg-teal" },
  { key: "rejected", label: "Rejected", barClass: "bg-burgundy" },
];

export default function SubmissionOverviewPanel({
  stats,
  onFilterStatus,
}: {
  stats: AdminOverview["submissionStats"];
  onFilterStatus?: (status: Submission["status"]) => void;
}) {
  const maxStage = Math.max(1, ...STATUS_META.map((m) => stats.byStatus[m.key] || 0));
  const maxMonthly = Math.max(1, ...stats.monthlyTrend.map((m) => m.count));
  const acceptedOrPublished = (stats.byStatus.accepted || 0) + (stats.byStatus.published || 0);
  const articleTypeEntries = Object.entries(stats.byArticleType || {});
  const typeTotal = Math.max(
    1,
    articleTypeEntries.reduce((sum, [, count]) => sum + count, 0)
  );

  return (
    <section className="space-y-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            Total Submissions
          </p>
          <p className="mt-2 font-mono text-3xl text-ink">{stats.total}</p>
          <p className="mt-1 text-xs text-ink-soft">All manuscript records</p>
        </div>

        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            Active Pipeline
          </p>
          <p className="mt-2 font-mono text-3xl text-teal">{stats.activePipeline}</p>
          <p className="mt-1 text-xs text-ink-soft">Submitted to accepted</p>
        </div>

        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            Accepted / Published
          </p>
          <p className="mt-2 font-mono text-3xl text-ink">{acceptedOrPublished}</p>
          <p className="mt-1 text-xs text-ink-soft">
            {stats.acceptanceRate !== null
              ? `${stats.acceptanceRate}% acceptance rate`
              : "No decided manuscripts yet"}
          </p>
        </div>

        <div className="border border-rule bg-paper p-4">
          <p className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            Rejected / Avg Decision
          </p>
          <p className="mt-2 font-mono text-3xl text-burgundy">{stats.byStatus.rejected || 0}</p>
          <p className="mt-1 text-xs text-ink-soft">
            {stats.avgDecisionDays !== null
              ? `Avg ${stats.avgDecisionDays} days to accept`
              : "Timeline tracked on acceptance"}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        {/* Pipeline funnel chart */}
        <div className="border border-rule bg-paper p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-lg font-semibold text-ink">
              Editorial Pipeline Overview
            </h2>
            <span className="font-mono text-[11px] text-ink-soft">Click a stage to filter</span>
          </div>
          <div className="mt-4 space-y-3">
            {STATUS_META.map((stage) => {
              const count = stats.byStatus[stage.key] || 0;
              const widthPct = stats.total > 0 ? Math.max(count > 0 ? 6 : 0, (count / maxStage) * 100) : 0;
              const sharePct = stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
              return (
                <button
                  key={stage.key}
                  type="button"
                  onClick={() => onFilterStatus?.(stage.key)}
                  className="block w-full text-left group"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-ink group-hover:text-teal">
                      {stage.label}
                    </span>
                    <span className="font-mono text-[11px] text-ink-soft">
                      {count} ({sharePct}%)
                    </span>
                  </div>
                  <div className="mt-1 h-2.5 w-full bg-paper-alt">
                    <div
                      className={`h-full transition-all ${stage.barClass}`}
                      style={{ width: `${widthPct}%` }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Monthly trend + Article types */}
        <div className="flex flex-col justify-between gap-6 border border-rule bg-paper p-5">
          <div>
            <h2 className="font-serif text-lg font-semibold text-ink">
              Monthly Submissions (6 Months)
            </h2>
            <div className="mt-5 flex h-28 items-end gap-2 border-b border-rule pb-2">
              {stats.monthlyTrend.map((pt) => {
                const barH = pt.count > 0 ? Math.max(16, Math.round((pt.count / maxMonthly) * 100)) : 4;
                return (
                  <div key={pt.month} className="flex flex-1 flex-col items-center gap-1">
                    <span className="font-mono text-[10px] text-ink-soft">{pt.count}</span>
                    <div className="flex h-20 w-full items-end justify-center bg-paper-alt/60">
                      <div
                        className={`w-3/4 ${pt.count > 0 ? "bg-teal" : "bg-rule"}`}
                        style={{ height: `${barH}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-ink-soft">{pt.month}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wide text-ink-soft">
              Manuscripts by Article Type
            </h3>
            <div className="mt-3 space-y-2">
              {articleTypeEntries.map(([label, count]) => {
                const pct = stats.total > 0 ? Math.round((count / typeTotal) * 100) : 0;
                return (
                  <div key={label} className="flex items-center justify-between text-xs">
                    <span className="text-ink">{label}</span>
                    <span className="font-mono text-[11px] text-ink-soft">
                      {count} ({pct}%)
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {stats.bySimilarity ? (
            <div className="border-t border-rule pt-4">
              <h3 className="font-mono text-xs uppercase tracking-wide text-ink-soft">
                Pre-Review Similarity Check
              </h3>
              <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[11px]">
                <span className="text-ink-soft">
                  Not Checked: <strong className="text-ink">{stats.bySimilarity.not_checked || 0}</strong>
                </span>
                <span className="text-gold">
                  Sent: <strong>{stats.bySimilarity.sent_for_check || 0}</strong>
                </span>
                <span className="text-teal">
                  Passed: <strong>{stats.bySimilarity.passed || 0}</strong>
                </span>
                <span className="text-burgundy">
                  Flagged: <strong>{stats.bySimilarity.flagged || 0}</strong>
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
