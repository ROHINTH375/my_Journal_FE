export default function OpenAccessBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 text-xs font-semibold text-gold ${className}`}
    >
      <svg viewBox="0 0 16 16" className="h-3 w-3 fill-current" aria-hidden="true">
        <path d="M8 1a3.5 3.5 0 0 0-3.5 3.5V6H3.75A.75.75 0 0 0 3 6.75v7.5c0 .414.336.75.75.75h8.5a.75.75 0 0 0 .75-.75v-7.5a.75.75 0 0 0-.75-.75H11.5V4.5A3.5 3.5 0 0 0 8 1Zm0 1.5a2 2 0 0 1 2 2V6H6V4.5a2 2 0 0 1 2-2Z" />
      </svg>
      Open Access
    </span>
  );
}
