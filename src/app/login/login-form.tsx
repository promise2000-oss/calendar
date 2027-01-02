"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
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
  const [demoGuideOpen, setDemoGuideOpen] = useState(false);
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
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background px-4 py-8 sm:px-6 sm:py-12">
      <div className="relative z-10 w-full max-w-md rounded-[2rem] border border-border/80 bg-card/90 p-6 shadow-[0_30px_100px_-45px_rgba(0,0,0,0.85)] backdrop-blur-xl sm:p-9">
        <Link href="/" aria-label="DAYMARK home" className="mb-9 inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <span className="relative block h-14 w-[12.5rem] overflow-hidden rounded-md"><Image src="/daymark-brand.png" alt="DAYMARK" fill sizes="200px" className="object-cover" priority /></span>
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
              <h1 className="font-display text-3xl font-semibold tracking-[-0.05em] sm:text-[2.65rem]">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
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
                <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">New to DAYMARK?</p>
                <Button variant="outline" className="h-12 w-full" disabled={!!busy} onClick={() => setDemoGuideOpen(true)}>See how DAYMARK works</Button>
                <p className="mt-3 text-center text-xs leading-5 text-muted-foreground">Take a quick guided look around before entering the interactive demo.</p>
              </div>
            )}
          </>
        )}
      </div>
      {demoGuideOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-0 backdrop-blur-sm sm:items-center sm:p-5" onMouseDown={(e) => { if (e.target === e.currentTarget) setDemoGuideOpen(false); }}>
          <section role="dialog" aria-modal="true" aria-labelledby="demo-guide-title" className="flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-2xl border border-border bg-background shadow-2xl sm:rounded-2xl">
            <header className="flex shrink-0 items-start justify-between gap-4 border-b border-border px-5 py-5 sm:px-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">A quick introduction</p>
                <h2 id="demo-guide-title" className="mt-2 text-2xl font-semibold tracking-tight">A clearer way to run your day.</h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">DAYMARK brings your plans, routines, projects and reflections into one personal workspace. Here is what you can do inside.</p>
              </div>
              <button type="button" aria-label="Close introduction" onClick={() => setDemoGuideOpen(false)} className="rounded-md p-2 text-muted-foreground hover:bg-accent hover:text-foreground">Close</button>
            </header>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7">
              {[
                ["Today", "Start from a daily overview of what needs your attention, your habits, active projects and personal check-ins."],
                ["Inbox", "Capture tasks and thoughts quickly, then organise them when you are ready."],
                ["Tasks and calendar", "Plan what you need to do, set due dates and priorities, and see how your time is arranged."],
                ["Habits and focus", "Build repeatable routines, track your consistency and give focused work its own space."],
                ["Projects", "Keep larger goals organised, follow progress and connect related tasks."],
                ["Journal and reviews", "Write down what is on your mind, reflect on your days and keep track of lessons and wins."],
                ["Insights and settings", "Look back at your activity and shape your workspace, including the sidebar, around the way you work."]
              ].map(([title, description], index) => (
                <article key={title} className="flex gap-4 rounded-xl border border-border bg-card/60 p-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary">{index + 1}</span>
                  <div><h3 className="text-sm font-semibold">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p></div>
                </article>
              ))}
              <p className="rounded-lg bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">The interactive demo uses a shared sample account. Other visitors may see changes made there, so do not enter personal or sensitive information.</p>
            </div>
            <footer className="flex shrink-0 flex-col-reverse gap-3 border-t border-border bg-background px-5 py-4 sm:flex-row sm:justify-end sm:px-7">
              <Button type="button" variant="ghost" className="h-11" onClick={() => setDemoGuideOpen(false)}>Back to sign in</Button>
              <Button type="button" className="h-11" disabled={!!busy} onClick={() => send("demo", "/api/auth/login", { demo: true })}>{busy === "demo" ? "Preparing the demo…" : "Enter interactive demo"}</Button>
            </footer>
          </section>
        </div>
      )}
    </main>
  );
}
