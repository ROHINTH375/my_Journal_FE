"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { adminFetch, setStoredEditorToken } from "@/lib/admin-api";
import { fetchOjsStatus } from "@/lib/ojs";

function AdminLoginInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const resetToken = searchParams.get("token") || "";
  const resetEmail = searchParams.get("email") || "";

  const [mode, setMode] = useState<"login" | "forgot" | "reset">(
    resetToken && resetEmail ? "reset" : "login"
  );
  const [email, setEmail] = useState(resetEmail);
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [ojsEditorialUrl, setOjsEditorialUrl] = useState<string | null>(null);

  useEffect(() => {
    fetchOjsStatus()
      .then((s) => {
        if (s.editorialUrl) setOjsEditorialUrl(s.editorialUrl);
      })
      .catch(() => {});
  }, []);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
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

  async function handleForgot(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      const res = await adminFetch("/api/auth/password/forgot", {
        method: "POST",
        body: JSON.stringify({ email, portal: "journal" }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.msg || "Could not send reset email.");
      } else {
        setNotice(data.msg || "If an admin account exists for that email, a reset link has been sent.");
      }
    } catch {
      setError("Couldn't reach the editorial server.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReset(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    if (newPassword.length < 10) {
      setError("Admin password must be at least 10 characters.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await adminFetch("/api/auth/password/reset", {
        method: "POST",
        body: JSON.stringify({ email: resetEmail || email, token: resetToken, newPassword }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.msg || "Reset failed.");
      } else {
        setNotice(data.msg || "Password reset — you can now sign in.");
        setPassword("");
        setNewPassword("");
        setMode("login");
      }
    } catch {
      setError("Couldn't reach the editorial server.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-4 py-16">
      <h1 className="font-serif text-2xl text-ink">
        {mode === "forgot"
          ? "Reset Admin Password"
          : mode === "reset"
            ? "Choose New Admin Password"
            : "Editor Login"}
      </h1>
      <p className="mt-1 text-sm text-ink-soft">Crossfield editorial manager</p>

      {notice ? (
        <p role="status" className="mt-6 border border-teal/40 bg-paper-alt p-3 text-xs text-teal">
          {notice}
        </p>
      ) : null}

      {mode === "forgot" ? (
        <form onSubmit={handleForgot} className="mt-6 flex flex-col gap-4">
          <div>
            <label htmlFor="forgot-email" className="block text-sm font-medium text-ink">
              Admin Email
            </label>
            <input
              id="forgot-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink outline-none focus-visible:border-teal"
            />
          </div>
          {error ? <p role="alert" className="text-sm text-burgundy">{error}</p> : null}
          <button
            type="submit"
            disabled={submitting}
            className="mt-2 border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper hover:bg-teal-soft disabled:opacity-70"
          >
            {submitting ? "Sending…" : "Send Reset Link"}
          </button>
          <button
            type="button"
            onClick={() => {
              setError(null);
              setMode("login");
            }}
            className="text-xs text-ink-soft hover:text-teal"
          >
            &larr; Back to sign in
          </button>
        </form>
      ) : mode === "reset" ? (
        <form onSubmit={handleReset} className="mt-6 flex flex-col gap-4">
          <p className="font-mono text-xs text-ink-soft">{resetEmail || email}</p>
          <div>
            <label htmlFor="new-password" className="block text-sm font-medium text-ink">
              New Password (min. 10 characters)
            </label>
            <input
              id="new-password"
              type="password"
              required
              minLength={10}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-1.5 w-full border border-rule bg-paper px-3 py-2 text-sm text-ink outline-none focus-visible:border-teal"
            />
          </div>
          {error ? <p role="alert" className="text-sm text-burgundy">{error}</p> : null}
          <button
            type="submit"
            disabled={submitting}
            className="mt-2 border border-teal bg-teal px-5 py-2.5 text-sm font-medium text-paper hover:bg-teal-soft disabled:opacity-70"
          >
            {submitting ? "Saving…" : "Reset Password"}
          </button>
        </form>
      ) : (
        <form onSubmit={handleLogin} className="mt-8 flex flex-col gap-4">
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
          <button
            type="button"
            onClick={() => {
              setError(null);
              setNotice(null);
              setMode("forgot");
            }}
            className="text-left text-xs text-teal hover:underline"
          >
            Forgot password?
          </button>
        </form>
      )}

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

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<main className="mx-auto min-h-[70vh] max-w-sm px-4 py-16 text-sm text-ink-soft">Loading…</main>}>
      <AdminLoginInner />
    </Suspense>
  );
}
