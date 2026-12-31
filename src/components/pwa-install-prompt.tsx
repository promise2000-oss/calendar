"use client";

import { useEffect, useState } from "react";
import { Download, Share, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type DeferredInstallPrompt = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform?: string }>;
};

const DISMISS_KEY = "daymark-install-prompt-dismissed-until";
const DISMISS_DAYS = 7;

function wasRecentlyDismissed() {
  try {
    return Number(localStorage.getItem(DISMISS_KEY) || 0) > Date.now();
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(DISMISS_KEY, String(Date.now() + DISMISS_DAYS * 24 * 60 * 60 * 1000));
  } catch {
    // Storage can be unavailable in private browsing; the prompt still closes for this visit.
  }
}

export function PWAInstallPrompt() {
  const [installEvent, setInstallEvent] = useState<DeferredInstallPrompt | null>(null);
  const [open, setOpen] = useState(false);
  const [ios, setIos] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    if (standalone || wasRecentlyDismissed()) return;

    const isIosDevice = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isSafari = /safari/i.test(navigator.userAgent) && !/crios|fxios|edgios/i.test(navigator.userAgent);
    setIos(isIosDevice && isSafari);

    let showTimer: ReturnType<typeof setTimeout> | undefined;
    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      const promptEvent = event as DeferredInstallPrompt;
      setInstallEvent(promptEvent);
      if (showTimer) clearTimeout(showTimer);
      showTimer = setTimeout(() => setOpen(true), 1200);
    };

    const onInstalled = () => {
      setOpen(false);
      setInstallEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);

    // iOS Safari has no beforeinstallprompt event, so provide its manual install steps.
    if (isIosDevice && isSafari) {
      showTimer = setTimeout(() => setOpen(true), 8000);
    }

    return () => {
      if (showTimer) clearTimeout(showTimer);
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  function dismiss() {
    rememberDismissal();
    setOpen(false);
  }

  async function install() {
    if (!installEvent || busy) return;
    setBusy(true);
    try {
      await installEvent.prompt();
      const choice = await installEvent.userChoice;
      if (choice.outcome === "accepted") setOpen(false);
      else setOpen(false);
      setInstallEvent(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) dismiss(); }}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <Smartphone className="size-6" aria-hidden="true" />
          </div>
          <DialogTitle>Take DAYMARK with you</DialogTitle>
          <DialogDescription>
            Add DAYMARK to your home screen for a focused, app-like experience and quicker access to your day.
          </DialogDescription>
        </DialogHeader>

        {ios ? (
          <ol className="space-y-3 rounded-xl border border-border bg-muted/50 p-4 text-sm">
            <li className="flex gap-3"><span className="font-semibold text-primary">1.</span><span>Tap the <Share className="mx-1 inline size-4 align-text-bottom" /> Share button in Safari.</span></li>
            <li className="flex gap-3"><span className="font-semibold text-primary">2.</span><span>Choose <strong>Add to Home Screen</strong>.</span></li>
            <li className="flex gap-3"><span className="font-semibold text-primary">3.</span><span>Tap <strong>Add</strong> to finish.</span></li>
          </ol>
        ) : (
          <p className="text-sm text-muted-foreground">
            Install DAYMARK on this device to open it directly from your home screen or app launcher.
          </p>
        )}

        <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={dismiss}>Not now</Button>
          {!ios && (
            <Button onClick={install} disabled={!installEvent || busy}>
              <Download className="mr-2 size-4" />
              {busy ? "Opening…" : "Install DAYMARK"}
            </Button>
          )}
          {ios && <Button onClick={dismiss}>Got it</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
