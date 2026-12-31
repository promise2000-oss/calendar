"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, KeyRound, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/life-os/life-wheel";
import { api } from "@/lib/hooks";

export function ResetPasswordForm({ initialEmail, initialToken }: { initialEmail: string; initialToken: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [token, setToken] = useState(initialToken);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (password !== confirm) return setError("Your passwords do not match.");
    if (password.length < 8) return setError("Use at least 8 characters.");
    if (new TextEncoder().encode(password).length > 72) return setError("Password must be at most 72 bytes.");
    setBusy(true);
    try {
      await api("/api/auth/reset-password", "POST", { email, token, password });
      setComplete(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "This reset link is invalid or has expired.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 inline-flex items-center gap-3 rounded"><Logo className="h-9 w-9" /><span className="font-display text-xl font-semibold tracking-tight">DAYMARK</span></Link>
        {complete ? (
          <section aria-live="polite">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary"><CheckCircle2 className="h-6 w-6" /></div>
            <h1 className="text-3xl font-semibold">Password updated</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Your password has been changed. Sign in with your new password to continue.</p>
            <Button asChild className="mt-7 h-11 w-full"><Link href="/login">Back to sign in</Link></Button>
          </section>
        ) : (
          <>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary"><KeyRound className="h-6 w-6" /></div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Secure account recovery</p>
            <h1 className="text-3xl font-semibold">Create a new password</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">Choose a strong password you haven’t used for DAYMARK before.</p>
            <form className="mt-7 space-y-4" onSubmit={submit}>
              <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" required autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 bg-card" /></div>
              <div className="space-y-2"><Label htmlFor="token">Reset code</Label><Input id="token" required autoComplete="one-time-code" value={token} onChange={(event) => setToken(event.target.value.trim())} placeholder="Paste your reset token" className="h-12 bg-card font-mono text-sm" /></div>
              <div className="space-y-2"><Label htmlFor="password">New password</Label><Input id="password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 bg-card" /><p className="text-xs text-muted-foreground">At least 8 characters.</p></div>
              <div className="space-y-2"><Label htmlFor="confirm">Confirm new password</Label><Input id="confirm" type="password" required minLength={8} autoComplete="new-password" value={confirm} onChange={(event) => setConfirm(event.target.value)} className="h-12 bg-card" /></div>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="h-11 w-full" disabled={busy || !email || !token || !password || !confirm}>{busy ? "Updating password…" : "Reset password"}</Button>
            </form>
            <div className="mt-6 flex items-start gap-2 rounded-xl border border-border bg-card/60 p-3 text-xs leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Reset links are single-use and expire after 30 minutes. Existing sessions are invalidated when your password changes.</div>
          </>
        )}
        <Link href="/login" className="mt-7 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to sign in</Link>
      </div>
    </main>
  );
}
