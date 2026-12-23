"use client";

import { useEffect, useId, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FieldWrapper, fieldBaseClasses, fieldBorderClasses } from "./form-field";
import KeywordPicker from "./keyword-picker";
import { ARTICLE_TYPES } from "@/data/types";
import { useUserSession } from "@/lib/user-api";
import { fetchOjsStatus } from "@/lib/ojs";

type Author = { name: string; affiliation: string; email: string };

const emptyAuthor = (): Author => ({ name: "", affiliation: "", email: "" });

const STEP_LABELS = ["Manuscript", "Authors", "Corresponding Author", "Review & Submit"];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_FILE_BYTES = 20 * 1024 * 1024;
const API_URL = process.env.NEXT_PUBLIC_API_URL;

type Errors = Record<string, string>;

export default function SubmissionForm() {
  const router = useRouter();
  const user = useUserSession();
  const [step, setStep] = useState(0);
  const [articleType, setArticleType] = useState<string>(ARTICLE_TYPES[0]);
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [authors, setAuthors] = useState<Author[]>([emptyAuthor()]);
  const [correspondingIndex, setCorrespondingIndex] = useState(0);
  const [correspondingPhone, setCorrespondingPhone] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [ojsSubmissionUrl, setOjsSubmissionUrl] = useState<string | null>(null);
  const [ojsWizardUrl, setOjsWizardUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchOjsStatus()
      .then((s) => {
        if (s.submitUrl) setOjsWizardUrl(s.submitUrl);
      })
      .catch(() => {});
  }, []);

  const fileInputId = useId();

  useEffect(() => {
    if (user === null) router.replace("/login?next=/submit");
  }, [user, router]);

  function clearError(key: string) {
    setErrors((prev) => {
      if (!(key in prev)) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }

  function validateManuscript(): Errors {
    const e: Errors = {};
    const titleLen = title.trim().length;
    if (titleLen === 0) e.title = "Title is required.";
    else if (titleLen < 10) e.title = "Title must be at least 10 characters.";
    else if (titleLen > 200) e.title = "Title must be under 200 characters.";

    const abstractLen = abstract.trim().length;
    if (abstractLen === 0) e.abstract = "Abstract is required.";
    else if (abstractLen < 150) e.abstract = `Abstract must be at least 150 characters (currently ${abstractLen}).`;
    else if (abstractLen > 2500) e.abstract = `Abstract must be under 2500 characters (currently ${abstractLen}).`;

    if (keywords.length < 1) e.keywords = "Select at least 1 keyword for reviewer matching.";
    return e;
  }

  function validateAuthors(): Errors {
    const e: Errors = {};
    authors.forEach((author, i) => {
      if (!author.name.trim()) e[`author-${i}-name`] = "Author name is required.";
      if (!author.affiliation.trim()) e[`author-${i}-affiliation`] = "Affiliation is required.";
      if (!author.email.trim()) e[`author-${i}-email`] = "Email is required.";
      else if (!EMAIL_RE.test(author.email.trim())) e[`author-${i}-email`] = "Enter a valid email address.";
    });
    return e;
  }

  function validateCorresponding(): Errors {
    const e: Errors = {};
    if (!correspondingPhone.trim()) e["corresponding-phone"] = "A contact phone number is required.";
    if (!file) {
      e.file = "Please attach your manuscript file.";
    } else if (!/\.(pdf|docx?)$/i.test(file.name)) {
      e.file = "File must be a PDF, DOC, or DOCX.";
    } else if (file.size > MAX_FILE_BYTES) {
      e.file = "File must be smaller than 20MB.";
    }
    return e;
  }

  const stepErrorCount = useMemo(() => Object.keys(errors).length, [errors]);

  function goNext() {
    const stepErrors =
      step === 0 ? validateManuscript() : step === 1 ? validateAuthors() : validateCorresponding();
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) {
      setStep((s) => Math.min(s + 1, STEP_LABELS.length - 1));
    }
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  function goToStep(target: number) {
    if (target <= step) {
      setErrors({});
      setStep(target);
    }
  }

  function addAuthor() {
    setAuthors((prev) => [...prev, emptyAuthor()]);
  }

  function removeAuthor(index: number) {
    setAuthors((prev) => {
      if (prev.length <= 1) return prev;
      const next = prev.filter((_, i) => i !== index);
      return next;
    });
    setCorrespondingIndex((prev) => (prev >= index && prev > 0 ? prev - 1 : prev));
  }

  function updateAuthor(index: number, field: keyof Author, value: string) {
    setAuthors((prev) => prev.map((a, i) => (i === index ? { ...a, [field]: value } : a)));
    clearError(`author-${index}-${field}`);
  }

  function handleFile(f: File | null) {
    setFile(f);
    clearError("file");
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const manuscriptErrors = validateManuscript();
    const authorErrors = validateAuthors();
    const correspondingErrors = validateCorresponding();
    const allErrors = { ...manuscriptErrors, ...authorErrors, ...correspondingErrors };
    setErrors(allErrors);

    if (Object.keys(allErrors).length > 0) {
      if (Object.keys(manuscriptErrors).length > 0) setStep(0);
      else if (Object.keys(authorErrors).length > 0) setStep(1);
      else setStep(2);
      return;
    }

    if (!file || !API_URL) return;

    setSubmitError(null);
    setSubmitting(true);

    const corresponding = authors[correspondingIndex];
    const formData = new FormData();
    formData.append("articleType", articleType);
    formData.append("title", title);
    formData.append("abstract", abstract);
    formData.append("keywords", JSON.stringify(keywords));
    formData.append(
      "authors",
      JSON.stringify(authors.map((a) => ({ name: a.name, affiliation: a.affiliation, email: a.email })))
    );
    formData.append(
      "correspondingAuthor",
      JSON.stringify({ name: corresponding.name, email: corresponding.email, phone: correspondingPhone })
    );
    formData.append("manuscript", file);

    try {
      const res = await fetch(`${API_URL}/api/submissions`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data.msg || "Submission failed. Please try again.");
        setSubmitting(false);
        return;
      }
      setReferenceId(data.referenceId);
      setOjsSubmissionUrl(data.ojsUrl || null);
      setSubmitting(false);
      setSubmitted(true);
    } catch {
      setSubmitError("Couldn't reach the submission server. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  if (user === undefined) {
    return <p className="text-sm text-ink-soft">Loading…</p>;
  }
  if (!user) return null;
  if (user.role !== "author") {
    return (
      <p className="text-sm text-burgundy">
        Only author accounts can submit manuscripts. You're signed in as a reviewer — see your{" "}
        <Link href="/dashboard" className="font-medium text-teal hover:text-teal-soft">
          assignments dashboard
        </Link>{" "}
        instead.
      </p>
    );
  }

  if (submitted) {
    return (
      <div className="border border-rule bg-paper-alt p-8 text-center sm:p-12" role="status">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-teal">Submission Received</p>
        <h2 className="mt-3 font-serif text-2xl text-ink sm:text-3xl">Thank you for submitting to Crossfield.</h2>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-soft">
          Your manuscript, <span className="text-ink">&ldquo;{title}&rdquo;</span>, has been
          recorded under reference{" "}
          <span className="font-mono text-ink">{referenceId}</span>. A confirmation would
          normally be emailed to the corresponding author. Editorial screening typically begins
          within five business days.
        </p>
        {ojsSubmissionUrl ? (
          <p className="mt-4 text-sm text-ink-soft">
            Forwarded to OJS Editorial Manager:{" "}
            <a
              href={ojsSubmissionUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-teal hover:text-teal-soft"
            >
              View submission in OJS
            </a>
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {ojsWizardUrl ? (
        <div className="mb-8 border border-rule bg-paper-alt px-4 py-3 text-xs text-ink-soft">
          Editorial review is managed with Open Journal Systems. Submit here or{" "}
          <a
            href={ojsWizardUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-teal hover:text-teal-soft"
          >
            open the OJS submission wizard
          </a>
          .
        </div>
      ) : null}
      <p aria-live="polite" className="sr-only">
        Step {step + 1} of {STEP_LABELS.length}: {STEP_LABELS[step]}
      </p>

      {/* Lattice-node tracker: faceted (rotated-square) nodes joined by a
          connecting line that fills in as steps complete — the same node +
          connection grammar as the brand mark, not a borrowed wizard style. */}
      <ol className="flex items-center" aria-label="Submission steps">
        {STEP_LABELS.map((label, i) => {
          const state = i < step ? "done" : i === step ? "active" : "upcoming";
          const filled = state !== "upcoming";
          return (
            <li key={label} className="flex flex-1 items-center last:flex-none">
              <button
                type="button"
                onClick={() => goToStep(i)}
                disabled={i > step}
                aria-current={state === "active" ? "step" : undefined}
                className={`flex flex-col items-center gap-2 ${i > step ? "cursor-default" : "cursor-pointer"}`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 rotate-45 items-center justify-center border-2 transition-colors ${
                    filled ? "border-teal bg-teal" : "border-rule bg-paper"
                  }`}
                >
                  <span className={`-rotate-45 font-mono text-[10px] ${filled ? "text-paper" : "text-ink-soft"}`}>
                    {state === "done" ? "✓" : i + 1}
                  </span>
                </span>
                <span
                  className={`hidden text-[11px] uppercase tracking-wide sm:inline ${
                    state === "upcoming" ? "text-ink-soft" : "text-ink"
                  }`}
                >
                  {label}
                </span>
              </button>
              {i < STEP_LABELS.length - 1 ? (
                <span
                  className={`mx-2 h-px flex-1 sm:mx-3 ${i < step ? "bg-teal" : "bg-rule"}`}
                  aria-hidden="true"
                />
              ) : null}
            </li>
          );
        })}
      </ol>

      <div className="mt-10">
        {step === 0 ? (
          <div className="flex flex-col gap-6">
            <FieldWrapper label="Article Type" htmlFor="article-type" required>
              <select
                id="article-type"
                value={articleType}
                onChange={(e) => setArticleType(e.target.value)}
                className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
              >
                {ARTICLE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </FieldWrapper>

            <FieldWrapper label="Manuscript Title" htmlFor="title" required error={errors.title}>
              <input
                id="title"
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  clearError("title");
                }}
                aria-invalid={Boolean(errors.title)}
                aria-describedby={errors.title ? "title-error" : undefined}
                className={`${fieldBaseClasses} ${fieldBorderClasses(Boolean(errors.title))}`}
              />
            </FieldWrapper>

            <FieldWrapper
              label="Abstract"
              htmlFor="abstract"
              required
              error={errors.abstract}
              hint={`${abstract.trim().length} / 2500 characters (minimum 150)`}
            >
              <textarea
                id="abstract"
                rows={8}
                value={abstract}
                onChange={(e) => {
                  setAbstract(e.target.value);
                  clearError("abstract");
                }}
                aria-invalid={Boolean(errors.abstract)}
                aria-describedby={errors.abstract ? "abstract-error" : undefined}
                className={`${fieldBaseClasses} ${fieldBorderClasses(Boolean(errors.abstract))} resize-y`}
              />
            </FieldWrapper>

            <div>
              <KeywordPicker
                selected={keywords}
                onChange={(next) => {
                  setKeywords(next);
                  if (next.length > 0) clearError("keywords");
                }}
              />
              {errors.keywords ? (
                <p role="alert" className="mt-1.5 text-xs text-burgundy">
                  {errors.keywords}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="flex flex-col gap-8">
            {authors.map((author, i) => (
              <fieldset key={i} className="border border-rule p-5">
                <legend className="px-1 font-mono text-xs uppercase tracking-wide text-ink-soft">
                  Author {i + 1}
                </legend>
                <div className="flex flex-col gap-4">
                  <FieldWrapper
                    label="Full Name"
                    htmlFor={`author-${i}-name`}
                    required
                    error={errors[`author-${i}-name`]}
                  >
                    <input
                      id={`author-${i}-name`}
                      type="text"
                      value={author.name}
                      onChange={(e) => updateAuthor(i, "name", e.target.value)}
                      aria-invalid={Boolean(errors[`author-${i}-name`])}
                      className={`${fieldBaseClasses} ${fieldBorderClasses(Boolean(errors[`author-${i}-name`]))}`}
                    />
                  </FieldWrapper>
                  <FieldWrapper
                    label="Affiliation"
                    htmlFor={`author-${i}-affiliation`}
                    required
                    error={errors[`author-${i}-affiliation`]}
                  >
                    <input
                      id={`author-${i}-affiliation`}
                      type="text"
                      value={author.affiliation}
                      onChange={(e) => updateAuthor(i, "affiliation", e.target.value)}
                      aria-invalid={Boolean(errors[`author-${i}-affiliation`])}
                      className={`${fieldBaseClasses} ${fieldBorderClasses(Boolean(errors[`author-${i}-affiliation`]))}`}
                    />
                  </FieldWrapper>
                  <FieldWrapper
                    label="Email"
                    htmlFor={`author-${i}-email`}
                    required
                    error={errors[`author-${i}-email`]}
                  >
                    <input
                      id={`author-${i}-email`}
                      type="email"
                      value={author.email}
                      onChange={(e) => updateAuthor(i, "email", e.target.value)}
                      aria-invalid={Boolean(errors[`author-${i}-email`])}
                      className={`${fieldBaseClasses} ${fieldBorderClasses(Boolean(errors[`author-${i}-email`]))}`}
                    />
                  </FieldWrapper>
                  {authors.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeAuthor(i)}
                      className="self-start text-xs font-medium text-burgundy hover:text-burgundy/80"
                    >
                      Remove this author
                    </button>
                  ) : null}
                </div>
              </fieldset>
            ))}
            <button
              type="button"
              onClick={addAuthor}
              className="self-start border border-ink-soft px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal"
            >
              + Add Another Author
            </button>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="flex flex-col gap-6">
            <FieldWrapper label="Corresponding Author" htmlFor="corresponding-author">
              <select
                id="corresponding-author"
                value={correspondingIndex}
                onChange={(e) => setCorrespondingIndex(Number(e.target.value))}
                className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
              >
                {authors.map((author, i) => (
                  <option key={i} value={i}>
                    {author.name.trim() || `Author ${i + 1}`}
                  </option>
                ))}
              </select>
            </FieldWrapper>

            <FieldWrapper
              label="Contact Phone Number"
              htmlFor="corresponding-phone"
              required
              error={errors["corresponding-phone"]}
              hint="Used only if editors need to reach the corresponding author urgently."
            >
              <input
                id="corresponding-phone"
                type="tel"
                value={correspondingPhone}
                onChange={(e) => {
                  setCorrespondingPhone(e.target.value);
                  clearError("corresponding-phone");
                }}
                aria-invalid={Boolean(errors["corresponding-phone"])}
                className={`${fieldBaseClasses} ${fieldBorderClasses(Boolean(errors["corresponding-phone"]))}`}
              />
            </FieldWrapper>

            <div>
              <label htmlFor={fileInputId} className="block text-sm font-medium text-ink">
                Manuscript File <span className="text-burgundy">*</span>
              </label>
              <p className="mt-1 text-xs text-ink-soft">PDF, DOC, or DOCX — up to 20MB.</p>
              <div className="mt-1.5">
                <input
                  id={fileInputId}
                  type="file"
                  accept=".pdf,.doc,.docx"
                  className="peer sr-only"
                  onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
                />
                <label
                  htmlFor={fileInputId}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    handleFile(e.dataTransfer.files?.[0] ?? null);
                  }}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 border border-dashed px-6 py-10 text-center transition-colors hover:border-teal peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-teal peer-focus-visible:outline-offset-2 ${
                    errors.file ? "border-burgundy" : "border-rule"
                  }`}
                >
                  {file ? (
                    <>
                      <span className="font-mono text-sm text-ink">{file.name}</span>
                      <span className="text-xs text-ink-soft">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB — click or drop to replace
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-sm text-ink">Click to upload or drag and drop</span>
                      <span className="text-xs text-ink-soft">PDF, DOC, or DOCX</span>
                    </>
                  )}
                </label>
                {file ? (
                  <button
                    type="button"
                    onClick={() => handleFile(null)}
                    className="mt-2 text-xs font-medium text-burgundy hover:text-burgundy/80"
                  >
                    Remove file
                  </button>
                ) : null}
              </div>
              {errors.file ? (
                <p role="alert" className="mt-1.5 text-xs text-burgundy">
                  {errors.file}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="flex flex-col gap-6">
            <div className="border border-rule p-5">
              <h3 className="font-mono text-xs uppercase tracking-wide text-ink-soft">Manuscript</h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-wide text-teal">{articleType}</p>
              <p className="mt-1 font-serif text-lg text-ink">{title}</p>
              <p className="mt-2 text-sm text-ink-soft">{abstract}</p>
              {keywords.length > 0 ? (
                <p className="mt-3 font-mono text-xs text-ink-soft">
                  Keywords: {keywords.join(", ")}
                </p>
              ) : null}
            </div>
            <div className="border border-rule p-5">
              <h3 className="font-mono text-xs uppercase tracking-wide text-ink-soft">Authors</h3>
              <ul className="mt-2 flex flex-col gap-2">
                {authors.map((author, i) => (
                  <li key={i} className="text-sm text-ink">
                    {author.name}{" "}
                    <span className="text-ink-soft">
                      — {author.affiliation} ({author.email})
                    </span>
                    {i === correspondingIndex ? (
                      <span className="ml-2 font-mono text-[11px] uppercase text-teal">Corresponding</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            </div>
            <div className="border border-rule p-5">
              <h3 className="font-mono text-xs uppercase tracking-wide text-ink-soft">Contact &amp; File</h3>
              <p className="mt-2 text-sm text-ink">Phone: {correspondingPhone}</p>
              <p className="mt-1 text-sm text-ink">File: {file?.name}</p>
            </div>
          </div>
        ) : null}
      </div>

      {stepErrorCount > 0 ? (
        <p role="alert" className="mt-6 text-sm text-burgundy">
          Please fix {stepErrorCount} {stepErrorCount === 1 ? "error" : "errors"} above before continuing.
        </p>
      ) : null}

      {submitError ? (
        <p role="alert" className="mt-6 text-sm text-burgundy">
          {submitError}
        </p>
      ) : null}

      <div className="mt-8 flex items-center justify-between border-t border-rule pt-6">
        <button
          type="button"
          onClick={goBack}
          disabled={step === 0}
          className="border border-ink-soft px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-teal hover:text-teal disabled:cursor-not-allowed disabled:opacity-40"
        >
          Back
        </button>
        {step < STEP_LABELS.length - 1 ? (
          <button
            type="button"
            onClick={goNext}
            className="border border-teal bg-teal px-6 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft hover:border-teal-soft"
          >
            Continue
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="border border-teal bg-teal px-6 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft hover:border-teal-soft disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? "Submitting…" : "Submit Manuscript"}
          </button>
        )}
      </div>
    </form>
  );
}
