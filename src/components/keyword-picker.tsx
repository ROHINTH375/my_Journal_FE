"use client";

import { useEffect, useMemo, useState } from "react";
import { userFetch } from "@/lib/user-api";

export default function KeywordPicker({
  selected,
  onChange,
  max = 8,
}: {
  selected: string[];
  onChange: (next: string[]) => void;
  max?: number;
}) {
  const [all, setAll] = useState<string[] | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    userFetch("/api/users/keywords")
      .then((res) => res.json())
      .then((data) => setAll(data.keywords))
      .catch(() => setAll([]));
  }, []);

  const filtered = useMemo(() => {
    if (!all) return [];
    const q = query.trim().toLowerCase();
    if (!q) return all;
    return all.filter((k) => k.toLowerCase().includes(q));
  }, [all, query]);

  function toggle(keyword: string) {
    if (selected.includes(keyword)) {
      onChange(selected.filter((k) => k !== keyword));
    } else if (selected.length < max) {
      onChange([...selected, keyword]);
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor="keyword-search" className="block text-sm font-medium text-ink">
          Keywords <span className="text-burgundy">*</span>
        </label>
        <span className="font-mono text-xs text-ink-soft">
          {selected.length} / {max} selected
        </span>
      </div>
      <input
        id="keyword-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search keywords…"
        className="mt-1.5 w-full border border-ink-soft bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-soft focus:border-teal focus:outline-none"
      />

      {selected.length > 0 ? (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {selected.map((k) => (
            <li key={k}>
              <button
                type="button"
                onClick={() => toggle(k)}
                className="flex items-center gap-1.5 border border-teal bg-teal px-2.5 py-1 text-xs font-medium text-paper hover:bg-teal-soft"
              >
                {k}
                <span aria-hidden="true">×</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-2 max-h-48 overflow-y-auto border border-rule">
        {all === null ? (
          <p className="p-3 text-sm text-ink-soft">Loading…</p>
        ) : filtered.length === 0 ? (
          <p className="p-3 text-sm text-ink-soft">No keywords match.</p>
        ) : (
          <ul className="flex flex-col divide-y divide-rule">
            {filtered.map((k) => {
              const checked = selected.includes(k);
              const disabled = !checked && selected.length >= max;
              return (
                <li key={k}>
                  <label
                    className={`flex cursor-pointer items-center gap-2 px-3 py-2 text-sm hover:bg-paper-alt ${
                      disabled ? "cursor-not-allowed opacity-50" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={disabled}
                      onChange={() => toggle(k)}
                      className="accent-[var(--teal)]"
                    />
                    <span className="text-ink">{k}</span>
                  </label>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
