"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { adminFetch, setStoredEditorToken } from "@/lib/admin-api";
import { fetchOjsStatus } from "@/lib/ojs";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [ojsEditorialUrl, setOjsEditorialUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchOjsStatus()
      .then((s) => {
        if (s.editorialUrl) setOjsEditorialUrl(s.editorialUrl);
      })
      .catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await adminFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.msg || "Login failed.");
        setSubmitting(false);
        return;
      }
      if (data.token) {
        setStoredEditorToken(data.token);
      }
      router.push("/admin");
    } catch {
      setError("Couldn't reach the editorial server. Check your connection and try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-4 py-16">
      <h1 className="font-serif text-2xl text-ink">Editor Login</h1>
      <p className="mt-1 text-sm text-ink-soft">Crossfield editorial manager</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink outline-none focus-visible:border-teal"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-ink">
            Password
          </label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink outline-none focus-visible:border-teal"
          />
        </div>

        {error ? (
          <p role="alert" className="text-sm text-burgundy">
            {error}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={submitting}
          className="mt-2 border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-teal-soft hover:border-teal-soft disabled:cursor-wait disabled:opacity-70"
        >
          {submitting ? "Signing in…" : "Sign in"}
        </button>
      </form>

      {ojsEditorialUrl ? (
        <div className="mt-6 border-t border-rule pt-5 text-center">
          <p className="text-xs text-ink-soft">Managing peer review in Open Journal Systems?</p>
          <a
            href={ojsEditorialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-sm font-medium text-teal hover:text-teal-soft"
          >
            Open OJS Editorial Manager &rarr;
          </a>
        </div>
      ) : null}
    </main>
  );
}
