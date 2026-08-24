"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Container from "@/components/container";
import SectionHeading from "@/components/section-heading";
import KeywordPicker from "@/components/keyword-picker";
import { FieldWrapper, fieldBaseClasses, fieldBorderClasses } from "@/components/form-field";
import { userFetch, type Role } from "@/lib/user-api";

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("author");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [affiliation, setAffiliation] = useState("");
  const [country, setCountry] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (keywords.length === 0) {
      setError("Select at least one keyword.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await userFetch("/api/users/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password, role, affiliation, country, keywords }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.msg || "Registration failed.");
        setSubmitting(false);
        return;
      }
      router.push("/dashboard");
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <Container className="max-w-xl py-16">
      <SectionHeading
        eyebrow="Get Started"
        title="Create an account"
        description="Authors track manuscripts here; reviewers see what's been assigned to them."
      />

      <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-6">
        <div>
          <span className="block text-sm font-medium text-ink">
            I am a… <span className="text-burgundy">*</span>
          </span>
          <div className="mt-1.5 flex gap-3">
            {(["author", "reviewer"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                aria-pressed={role === r}
                className={`flex-1 border px-4 py-2.5 text-sm font-medium capitalize transition-colors ${
                  role === r ? "border-teal bg-teal text-paper" : "border-ink-soft text-ink hover:border-teal"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <FieldWrapper label="Full Name" htmlFor="name" required>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <FieldWrapper label="Email" htmlFor="email" required>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <FieldWrapper label="Password" htmlFor="password" required hint="At least 8 characters.">
          <input
            id="password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <FieldWrapper label="Affiliation" htmlFor="affiliation">
          <input
            id="affiliation"
            type="text"
            value={affiliation}
            onChange={(e) => setAffiliation(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <FieldWrapper label="Country" htmlFor="country">
          <input
            id="country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className={`${fieldBaseClasses} ${fieldBorderClasses(false)}`}
          />
        </FieldWrapper>

        <KeywordPicker selected={keywords} onChange={setKeywords} />

        {error ? (
          <p role="alert" className="text-sm text-burgundy">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="border border-teal bg-teal px-6 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft hover:border-teal-soft disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Creating account…" : "Create account"}
        </button>

        <p className="text-center text-sm text-ink-soft">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-teal hover:text-teal-soft">
            Log in
          </Link>
        </p>
      </form>
    </Container>
  );
}
