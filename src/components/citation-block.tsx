"use client";

import { useState } from "react";
import type { Article, Issue } from "@/data/types";
import { formatAPA, formatBibTeX } from "@/lib/citation";

const FORMATS = ["apa", "bibtex"] as const;
type Format = (typeof FORMATS)[number];

export default function CitationBlock({ article, issue }: { article: Article; issue?: Issue }) {
  const [format, setFormat] = useState<Format>("apa");
  const [copied, setCopied] = useState(false);

  const text = format === "apa" ? formatAPA(article, issue) : formatBibTeX(article, issue);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API blocked (e.g. insecure context) — button just won't confirm.
    }
  }

  return (
    <div className="border border-rule bg-paper-alt p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1" role="tablist" aria-label="Citation format">
          {FORMATS.map((f) => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={format === f}
              onClick={() => setFormat(f)}
              className={`border px-3 py-1.5 text-xs font-medium uppercase tracking-wide transition-colors ${
                format === f
                  ? "border-teal bg-teal text-paper"
                  : "border-ink-soft text-ink-soft hover:border-teal hover:text-teal"
              }`}
            >
              {f === "apa" ? "APA" : "BibTeX"}
            </button>
          ))}
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={handleCopy}
            className="border border-ink-soft px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-teal hover:text-teal"
          >
            Cite this article
          </button>
          <span
            role="status"
            aria-live="polite"
            className={`absolute right-0 top-full mt-1 whitespace-nowrap font-mono text-[11px] text-teal transition-opacity ${
              copied ? "opacity-100" : "opacity-0"
            }`}
          >
            {copied ? "Copied to clipboard" : ""}
          </span>
        </div>
      </div>
      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-ink">
        {text}
      </pre>
    </div>
  );
}
