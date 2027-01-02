"use client";
import { useEffect, useState } from "react";
import { Download, Smartphone, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/life-os/layout";

type InstallPrompt = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: "accepted" | "dismissed" }> };

export function PWAInstallCard() {
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  // Keep server and first client render identical; browser-only state is read after hydration.
  const [installed, setInstalled] = useState(false);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    setInstalled(
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
    );
    setIos(/iphone|ipad|ipod/i.test(navigator.userAgent));

    const beforeInstall = (event: Event) => {
      event.preventDefault();
      setPrompt(event as InstallPrompt);
    };
    const installedHandler = () => { setInstalled(true); setPrompt(null); };
    window.addEventListener("beforeinstallprompt", beforeInstall);
    window.addEventListener("appinstalled", installedHandler);
    return () => {
      window.removeEventListener("beforeinstallprompt", beforeInstall);
      window.removeEventListener("appinstalled", installedHandler);
    };
  }, []);

  async function install() {
    if (!prompt) return;
    await prompt.prompt();
    const choice = await prompt.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setPrompt(null);
  }

  return (
    <SectionCard title="Install DAYMARK">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
          {installed ? <CheckCircle2 className="size-6" /> : <Smartphone className="size-6" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{installed ? "DAYMARK is installed" : "Your workspace, one tap away"}</p>
          <p className="mt-1 text-sm text-muted-foreground">
            {installed ? "Open DAYMARK from your home screen or app launcher." : "Install DAYMARK for a focused, app-like experience."}
          </p>
        </div>
        {!installed && prompt && <Button onClick={install}><Download className="mr-2 size-4" /> Install app</Button>}
      </div>
      {!installed && !prompt && (
        <p className="mt-4 rounded-lg border border-border bg-muted/50 p-3 text-sm text-muted-foreground">
          {ios
            ? "On iPhone or iPad, open DAYMARK in Safari, tap Share, then choose Add to Home Screen."
            : "Use your browser menu and choose Install DAYMARK or Add to Home Screen when the option is available."}
        </p>
      )}
    </SectionCard>
  );
}
