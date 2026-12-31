"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/life-os/life-wheel";
import { api } from "@/lib/hooks";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/auth/forgot-password", "POST", { email });
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't process that request. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-background px-5 py-12">
      <div className="w-full max-w-sm">
        <Link href="/" className="mb-8 inline-flex items-center gap-3 rounded">
          <Logo className="h-9 w-9" />
          <span className="font-display text-xl font-semibold tracking-tight">DAYMARK</span>
        </Link>
        {sent ? (
          <section aria-live="polite">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary"><CheckCircle2 className="h-6 w-6" /></div>
            <h1 className="text-3xl font-semibold">Check your inbox</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">If an account exists for <span className="font-medium text-foreground">{email}</span>, a password reset link will be sent to that address. The link expires after 30 minutes.</p>
            <Button className="mt-7 h-11 w-full" onClick={() => { setSent(false); setEmail(""); }}>Try another email</Button>
          </section>
        ) : (
          <>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary"><Mail className="h-6 w-6" /></div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Account recovery</p>
            <h1 className="text-3xl font-semibold">Forgot your password?</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">It happens. Enter the email address associated with your DAYMARK account and we’ll send you a secure reset link.</p>
            <form className="mt-7 space-y-4" onSubmit={submit}>
              <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input id="email" type="email" autoComplete="email" required maxLength={254} value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" className="h-12 bg-card" /></div>
              {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
              <Button type="submit" className="h-11 w-full" disabled={busy || !email.trim()}>{busy ? "Sending reset link…" : "Send reset link"}</Button>
            </form>
            <div className="mt-6 flex items-start gap-2 rounded-xl border border-border bg-card/60 p-3 text-xs leading-5 text-muted-foreground"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />For your security, we’ll show the same confirmation whether or not the email is registered.</div>
          </>
        )}
        <Link href="/login" className="mt-7 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Back to sign in</Link>
      </div>
    </main>
  );
}
