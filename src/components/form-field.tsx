import type { ReactNode } from "react";

export const fieldBaseClasses =
  "w-full border bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-soft focus:outline-none transition-colors";

export function fieldBorderClasses(hasError?: boolean): string {
  return hasError ? "border-burgundy focus:border-burgundy" : "border-rule focus:border-teal";
}

export function FieldWrapper({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
        {label} {required ? <span className="text-burgundy">*</span> : null}
      </label>
      {hint ? <p className="mt-1 text-xs text-ink-soft">{hint}</p> : null}
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="mt-1.5 text-xs text-burgundy">
          {error}
        </p>
      ) : null}
    </div>
  );
}
