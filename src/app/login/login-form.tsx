"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, type Session } from "@/lib/hooks";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Step = "auth" | "verify" | "qr";

export function LoginForm({ qr, next, register }: { qr: string; next: string; register: boolean }) {
  const [step, setStep] = useState<Step>(qr ? "qr" : "auth");
  const [mode, setMode] = useState<"login" | "register">(register ? "register" : "login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [code, setCode] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [server, setServer] = useState<Session["server"]>({ demo: true, registration: true });

  useEffect(() => {
    api("/api/auth/session").then((s: Session) => {
      setServer(s.server);
      if (!s.server.registration) setMode("login");
      if (s.authenticated && !qr) window.location.replace(next);
    }).catch(() => {});
  }, [qr, next]);

  async function send(name: string, url: string, body: unknown) {
    setBusy(name);
    setError("");
    try {
      const res = await api(url, "POST", body);
      if (res.requiresVerification) setStep("verify");
      else return window.location.assign(next);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    }
    setBusy("");
  }

  const field = (key: keyof typeof form) => ({
    id: key,
    value: form[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [key]: e.target.value }),
    className: "h-11 bg-card",
  });
  const alert = error && <p role="alert" className="text-sm text-destructive">{error}</p>;

  return (
    <main className="relative flex min-h-dvh items-start justify-center bg-background px-4 py-10 sm:items-center sm:px-6 sm:py-14">
      <div className="w-full max-w-md">
        <Link href="/" aria-label="DAYMARK home" className="mb-8 inline-flex items-center rounded font-display text-xl font-bold tracking-[-0.045em] text-foreground">
          DAYMARK<span aria-hidden="true" className="ml-1.5 mt-1 size-1.5 rounded-full bg-primary" />
        </Link>

        {step === "qr" && (
          <>
            <h1 className="text-3xl font-semibold">Sign in on this device?</h1>
            <p className="mt-2 text-muted-foreground">You scanned a code from DAYMARK on another device. It works once.</p>
            <div className="mt-6 space-y-4">
              {alert}
              <Button className="h-11 w-full" disabled={!!busy} onClick={() => send("qr", "/api/auth/qr-login", { action: "confirm", token: qr })}>{busy ? "Signing in…" : "Sign in"}</Button>
              <Button variant="ghost" className="h-11 w-full" onClick={() => { setStep("auth"); setError(""); window.history.replaceState(null, "", "/login"); }}>Use a password instead</Button>
            </div>
          </>
        )}

        {step === "verify" && (
          <form onSubmit={(e) => { e.preventDefault(); send("verify", "/api/auth/verify", { token: code }); }}>
            <h1 className="text-3xl font-semibold">Enter your code</h1>
            <p className="mt-2 text-muted-foreground">Six digits from your authenticator app.</p>
            <Input value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))} aria-label="Six-digit code" inputMode="numeric" autoComplete="one-time-code" autoFocus className="mt-6 h-14 bg-card text-center font-mono text-2xl tracking-[0.3em] md:text-2xl" />
            <div className="mt-4 space-y-4">
              {alert}
              <Button type="submit" className="h-11 w-full" disabled={!!busy || code.length !== 6}>{busy ? "Checking…" : "Continue"}</Button>
              <Button type="button" variant="ghost" className="h-11 w-full" onClick={() => { setStep("auth"); setCode(""); setError(""); }}>Back</Button>
            </div>
          </form>
        )}

        {step === "auth" && (
          <>
            <div className="mb-7">
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {mode === "login" ? "Sign in to pick up where you left off." : "Create your personal DAYMARK space."}
              </p>
            </div>
            {server.registration && (
              <p className="mb-7 text-sm text-muted-foreground">
                {mode === "login" ? "New here? " : "Already have one? "}
                <button type="button" onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }} className="font-medium text-primary underline underline-offset-4">
                  {mode === "login" ? "Create an account" : "Sign in"}
                </button>
              </p>
            )}
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); send("auth", `/api/auth/${mode}`, form); }}>
              {mode === "register" && <div className="space-y-2"><Label htmlFor="name">Name <span className="font-normal text-muted-foreground">(optional)</span></Label><Input {...field("name")} autoComplete="name" className="h-12 bg-card" /></div>}
              <div className="space-y-2"><Label htmlFor="email">Email address</Label><Input {...field("email")} type="email" required autoComplete="email" placeholder="you@example.com" className="h-12 bg-card" /></div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="password">Password</Label>
                  {mode === "login" && <Link href="/forgot-password" className="text-sm font-medium text-primary underline-offset-4 hover:underline">Forgot password?</Link>}
                </div>
                <div className="relative">
                  <Input {...field("password")} type={show ? "text" : "password"} required minLength={mode === "register" ? 8 : undefined} autoComplete={mode === "login" ? "current-password" : "new-password"} className="h-12 bg-card pr-16" />
                  <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-3 text-sm font-medium text-muted-foreground hover:text-foreground">{show ? "Hide" : "Show"}</button>
                </div>
                {mode === "register" && <p className="text-xs text-muted-foreground">Use at least 8 characters.</p>}
              </div>
              {alert}
              <Button type="submit" className="mt-2 h-12 w-full text-sm font-semibold" disabled={!!busy}>{busy === "auth" ? "One moment…" : mode === "login" ? "Sign in" : "Create account"}</Button>
            </form>
            {server.demo && (
              <div className="mt-7 border-t border-border pt-6">
                <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">Or explore DAYMARK first</p>
                <Button variant="outline" className="h-12 w-full" disabled={!!busy} onClick={() => send("demo", "/api/auth/login", { demo: true })}>{busy === "demo" ? "Preparing the demo…" : "Try the demo"}</Button>
                <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">The demo uses shared sample data. Avoid entering personal or sensitive information.</p>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
