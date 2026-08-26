import type { ReactNode } from "react";

export default function PolicySection({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="group border-b border-rule py-5" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
        <span className="font-serif text-xl text-ink">{title}</span>
        <span
          aria-hidden="true"
          className="shrink-0 font-mono text-xl text-teal transition-transform duration-200 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed text-ink-soft">{children}</div>
    </details>
  );
}
