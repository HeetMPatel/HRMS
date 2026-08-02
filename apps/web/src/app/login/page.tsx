"use client";

import { FormEvent, useState } from "react";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("admin@company.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
    } catch {
      setError("That email or password isn't right. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-ink p-12 text-white lg:flex">
        <div className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-white">
            H
          </span>
          HRMS
        </div>
        <div>
          <p className="font-display text-3xl font-semibold leading-tight">
            One place for your team&apos;s employee records, attendance, and
            leave.
          </p>
          <p className="mt-4 max-w-sm text-sm text-white/60">
            Built for our own company — every person, department, and
            approval in one system.
          </p>
        </div>
        <p className="text-xs text-white/40">Internal tool · not for external use</p>
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl"
        />
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent font-display font-semibold text-white">
              H
            </span>
          </div>
          <h1 className="font-display text-2xl font-semibold text-ink">
            Sign in
          </h1>
          <p className="mt-1 text-sm text-muted">
            Use your company account to continue.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label htmlFor="email" className="label">
                Work email
              </label>
              <input
                id="email"
                type="email"
                required
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="label">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                {error}
              </p>
            )}

            <button type="submit" disabled={submitting} className="btn-primary w-full">
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-xs text-muted">
            First time here? Run the database seed to create the default
            admin account (<code>admin@company.com</code> /{" "}
            <code>Admin@123</code>).
          </p>
        </div>
      </div>
    </div>
  );
}
