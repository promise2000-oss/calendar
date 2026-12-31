"use client";

import { useEffect, useState } from "react";
import { Download, MoreVertical, Share, Smartphone } from "lucide-react";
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
const FALLBACK_DELAY_MS = 8000;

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

function isIosDevice() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

export function PWAInstallPrompt() {
  const [installEvent, setInstallEvent] = useState<DeferredInstallPrompt | null>(null);
  const [open, setOpen] = useState(false);
  const [manualInstructions, setManualInstructions] = useState<"ios" | "android" | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone);
    if (standalone || wasRecentlyDismissed()) return;

    const iosDevice = isIosDevice();
    const androidDevice = /android/i.test(navigator.userAgent);
    let showTimer: ReturnType<typeof setTimeout> | undefined;

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      if (showTimer) clearTimeout(showTimer);
      setManualInstructions(null);
      setInstallEvent(event as DeferredInstallPrompt);
      showTimer = setTimeout(() => setOpen(true), 1200);
    };

    const onInstalled = () => {
      setOpen(false);
      setInstallEvent(null);
      setManualInstructions(null);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onInstalled);

    // Safari on iOS and browsers without the Chromium install event get clear manual steps.
    // The website itself remains fully usable if installation is not supported.
    if (iosDevice || androidDevice) {
      showTimer = setTimeout(() => {
        setManualInstructions(iosDevice ? "ios" : "android");
        setOpen(true);
      }, FALLBACK_DELAY_MS);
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
      if (choice.outcome === "dismissed") rememberDismissal();
      setOpen(false);
      setInstallEvent(null);
    } finally {
      setBusy(false);
    }
  }

  const manualInstall = manualInstructions !== null;

  return (
    <Dialog open={open} onOpenChange={(next) => { if (!next) dismiss(); }}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="mb-2 flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
            <Smartphone className="size-6" aria-hidden="true" />
          </div>
          <DialogTitle>{manualInstall ? "Add DAYMARK to your home screen" : "Take DAYMARK with you"}</DialogTitle>
          <DialogDescription>
            Install DAYMARK for quicker access and a focused, app-like experience. You can also keep using it in your browser.
          </DialogDescription>
        </DialogHeader>

        {manualInstructions === "ios" ? (
          <ol className="space-y-3 rounded-xl border border-border bg-muted/50 p-4 text-sm">
            <li className="flex gap-3"><span className="font-semibold text-primary">1.</span><span>Tap the <Share className="mx-1 inline size-4 align-text-bottom" /> Share button in your browser.</span></li>
            <li className="flex gap-3"><span className="font-semibold text-primary">2.</span><span>Choose <strong>Add to Home Screen</strong> (you may need to scroll the menu).</span></li>
            <li className="flex gap-3"><span className="font-semibold text-primary">3.</span><span>Tap <strong>Add</strong> to finish.</span></li>
          </ol>
        ) : manualInstructions === "android" ? (
          <div className="space-y-2 rounded-xl border border-border bg-muted/50 p-4 text-sm">
            <p className="flex items-center gap-2 font-medium"><MoreVertical className="size-4" /> Open your browser menu</p>
            <p className="text-muted-foreground">Look for <strong>Install app</strong> or <strong>Add to Home screen</strong>. The wording and availability depend on your browser.</p>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Your browser can offer the installation flow when DAYMARK meets its install requirements.
          </p>
        )}

        <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={dismiss}>Not now</Button>
          {installEvent && (
            <Button onClick={install} disabled={busy}>
              <Download className="mr-2 size-4" />
              {busy ? "Opening…" : "Install DAYMARK"}
            </Button>
          )}
          {manualInstall && <Button onClick={dismiss}>Got it</Button>}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
