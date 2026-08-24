import type { SubmissionStatus } from "@/lib/user-api";

// "Rejected" is a terminal alternate outcome, not a further step past
// "accepted" — showing it inline in a 6-step line would misrepresent it as
// "almost published". It gets its own display instead.
const STEPS: { value: SubmissionStatus; label: string }[] = [
  { value: "submitted", label: "Submitted" },
  { value: "under_review", label: "Under Review" },
  { value: "revision_requested", label: "Revision Requested" },
  { value: "accepted", label: "Accepted" },
  { value: "published", label: "Published" },
];

export default function StatusTracker({ status }: { status: SubmissionStatus }) {
  if (status === "rejected") {
    return (
      <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-burgundy">
        <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-burgundy" />
        Rejected
      </p>
    );
  }

  const currentIndex = STEPS.findIndex((s) => s.value === status);

  return (
    <ol className="flex items-center" aria-label="Submission progress">
      {STEPS.map((step, i) => {
        const state = i < currentIndex ? "done" : i === currentIndex ? "active" : "upcoming";
        const filled = state !== "upcoming";
        return (
          <li key={step.value} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`flex h-5 w-5 shrink-0 rotate-45 items-center justify-center border-2 ${
                  filled ? "border-teal bg-teal" : "border-rule bg-paper"
                }`}
              >
                <span className={`-rotate-45 font-mono text-[9px] ${filled ? "text-paper" : "text-ink-soft"}`}>
                  {state === "done" ? "✓" : i + 1}
                </span>
              </span>
              <span
                className={`hidden text-center text-[10px] uppercase leading-tight tracking-wide sm:inline ${
                  state === "upcoming" ? "text-ink-soft" : "text-ink"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 ? (
              <span
                className={`mx-1.5 h-px flex-1 sm:mx-2 ${i < currentIndex ? "bg-teal" : "bg-rule"}`}
                aria-hidden="true"
              />
            ) : null}
          </li>
        );
      })}
    </ol>
  );
}
