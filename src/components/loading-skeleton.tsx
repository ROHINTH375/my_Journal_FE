export function LoadingSpinner({ label = "Loading…" }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-2.5 text-sm text-ink-soft" role="status" aria-live="polite">
      <span
        className="h-4 w-4 animate-spin rounded-full border-2 border-rule border-t-teal"
        aria-hidden="true"
      />
      <span>{label}</span>
    </div>
  );
}

export function PageLoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-6 py-12" role="status" aria-label="Loading content">
      <div className="space-y-3">
        <div className="h-3 w-28 animate-pulse bg-paper-alt" />
        <div className="h-8 w-72 max-w-full animate-pulse bg-paper-alt" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((idx) => (
          <div key={idx} className="h-24 animate-pulse border border-rule bg-paper-alt/60" />
        ))}
      </div>
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="h-20 animate-pulse border border-rule bg-paper-alt/50" />
        ))}
      </div>
    </div>
  );
}

export function ListLoadingSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="mt-6 space-y-3" role="status" aria-label="Loading items">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="h-24 animate-pulse border border-rule bg-paper-alt/55 p-4" />
      ))}
    </div>
  );
}
