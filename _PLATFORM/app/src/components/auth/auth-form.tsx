"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SuiteMark } from "@/components/brand/suite-mark";
import { SITE } from "@/config/site";
import { hydrateProgressFromD1, setRemoteSyncEnabled } from "@/lib/progress";

export function AuthForm({ mode, nextPath = "/dashboard" }: { mode: "sign-in" | "sign-up"; nextPath?: string }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSignUp = mode === "sign-up";
  const nextQuery = nextPath && nextPath !== "/dashboard" ? `?next=${encodeURIComponent(nextPath)}` : "";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const endpoint = isSignUp ? "/api/auth/sign-up" : "/api/auth/sign-in";
      const payload = isSignUp ? { name, email, password } : { email, password };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error || "Authentication failed. Please check your details.");
        setSubmitting(false);
        return;
      }

      setRemoteSyncEnabled(true);
      await hydrateProgressFromD1(true);
      router.push(nextPath);
      router.refresh();
    } catch {
      setError("Network error while contacting the server. Try again.");
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center bg-[var(--neutral-50)] px-4 py-12">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--neutral-900)]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            <SuiteMark className="w-6 h-6 text-[var(--accent-600)]" />
            <span>{SITE.name}</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-medium">
            {isSignUp ? "Create your learner account" : "Sign in to your workspace"}
          </h1>
          <p className="text-sm text-[var(--neutral-600)]">
            {isSignUp
              ? "Sync completed lessons, bookmarks, lab runs, and interview recall across devices in Cloudflare D1."
              : "Pick up right where you left off with synced progress across all 15 tracks."}
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-[var(--radius-md)] border border-[var(--neutral-200)] bg-white p-6 sm:p-7 space-y-4 shadow-[var(--shadow-subtle)]"
        >
          {error && (
            <div
              role="alert"
              className="rounded-[var(--radius-sm)] border border-[var(--error-border)] bg-[var(--error-bg)] px-3.5 py-2.5 text-sm text-[var(--error-text)]"
            >
              {error}
            </div>
          )}

          {isSignUp && (
            <div className="space-y-1.5">
              <label htmlFor="auth-name" className="block text-sm font-medium text-[var(--neutral-800)]">
                Full name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ada Lovelace"
                className="w-full min-h-[42px] px-3 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm text-[var(--neutral-900)] bg-white"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <label htmlFor="auth-email" className="block text-sm font-medium text-[var(--neutral-800)]">
              Email address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full min-h-[42px] px-3 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm text-[var(--neutral-900)] bg-white"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="auth-password" className="block text-sm font-medium text-[var(--neutral-800)]">
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={isSignUp ? 10 : 1}
              autoComplete={isSignUp ? "new-password" : "current-password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={isSignUp ? "At least 10 characters" : "Enter your password"}
              className="w-full min-h-[42px] px-3 rounded-[var(--radius-sm)] border border-[var(--neutral-300)] text-sm text-[var(--neutral-900)] bg-white"
            />
            {isSignUp && (
              <p className="text-xs text-[var(--neutral-500)]">
                Use a passphrase of 10+ characters. Hashed with PBKDF2-SHA256 (100,000 rounds) and stored safely in D1.
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full min-h-[44px] px-4 rounded-[var(--radius-sm)] bg-[var(--accent-600)] hover:bg-[var(--accent-700)] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            <span>{submitting ? "Working..." : isSignUp ? "Create account" : "Sign in"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-center text-sm text-[var(--neutral-600)] pt-2 border-t border-[var(--neutral-200)]">
            {isSignUp ? (
              <>
                Already have an account?{" "}
                <Link href={`/sign-in${nextQuery}`} className="font-semibold text-[var(--accent-600)] hover:underline">
                  Sign in
                </Link>
              </>
            ) : (
              <>
                New here?{" "}
                <Link href={`/sign-up${nextQuery}`} className="font-semibold text-[var(--accent-600)] hover:underline">
                  Create a free account
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
