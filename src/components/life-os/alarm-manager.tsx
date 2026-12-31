"use client";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { AlarmClock, Check, Clock3, VolumeX } from "lucide-react";
import { api } from "@/lib/hooks";
import { notify } from "@/lib/toast";
import { isAlarmSoundEnabled, startAlarmSound, stopAlarmSound, unlockAlarmSound } from "@/lib/alarm-audio";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";

type Alarm = { id: string; itemId: string; title: string; remindAt: string };

async function notifySystem(alarm: Alarm) {
  if (!("Notification" in window) || Notification.permission !== "granted" || !("serviceWorker" in navigator)) return;
  try {
    const registration = await navigator.serviceWorker.ready;
    await registration.showNotification("DAYMARK reminder", {
      body: alarm.title, icon: "/icon-192.png", badge: "/icon-192.png",
      tag: "daymark-alarm-" + alarm.id, renotify: true, requireInteraction: true,
      data: { url: "/app/alarms" },
    });
  } catch { /* In-app alert remains available. */ }
}

export function AlarmManager() {
  const queryClient = useQueryClient();
  const [active, setActive] = useState<Alarm[]>([]);

  useEffect(() => {
    let stopped = false;
    let timer: number | null = null;
    let checking = false;

    async function planNext() {
      if (stopped) return;
      try {
        const result = await api("/api/reminders");
        if (stopped) return;
        if (timer !== null) window.clearTimeout(timer);
        const next = (result.alarms as Alarm[]).filter((alarm) => Number.isFinite(new Date(alarm.remindAt).getTime()))
          .sort((a,b) => new Date(a.remindAt).getTime() - new Date(b.remindAt).getTime())[0];
        timer = next ? window.setTimeout(() => void checkDue(), Math.max(0, new Date(next.remindAt).getTime() - Date.now())) : null;
      } catch { /* Retry when the app is focused again. */ }
    }

    async function checkDue() {
      if (stopped || checking) return;
      checking = true;
      try {
        const result = await api("/api/reminders/due", "POST");
        const due = (result.alarms as Alarm[]) || [];
        if (due.length) {
          setActive((current) => {
            const ids = new Set(current.map((alarm) => alarm.id));
            return [...current, ...due.filter((alarm) => !ids.has(alarm.id))];
          });
          if (isAlarmSoundEnabled()) startAlarmSound();
          await Promise.all(due.map(notifySystem));
          await queryClient.invalidateQueries();
        }
      } catch { /* Network may be temporarily unavailable. */ }
      finally { checking = false; }
      await planNext();
    }

    const changed = () => {
      if (timer !== null) window.clearTimeout(timer);
      void checkDue();
    };
    const resumed = () => { if (document.visibilityState === "visible") void checkDue(); };
    const unlock = () => { if (isAlarmSoundEnabled()) void unlockAlarmSound(); };

    window.addEventListener("daymark:reminders-changed", changed);
    window.addEventListener("focus", resumed);
    document.addEventListener("visibilitychange", resumed);
    window.addEventListener("pointerdown", unlock, { once: true });
    void checkDue();

    return () => {
      stopped = true;
      if (timer !== null) window.clearTimeout(timer);
      window.removeEventListener("daymark:reminders-changed", changed);
      window.removeEventListener("focus", resumed);
      document.removeEventListener("visibilitychange", resumed);
      window.removeEventListener("pointerdown", unlock);
      stopAlarmSound();
    };
  }, [queryClient]);

  useEffect(() => {
    if (active.length && isAlarmSoundEnabled()) startAlarmSound();
    else if (!active.length) stopAlarmSound();
  }, [active.length]);

  async function snooze(alarm: Alarm) {
    try {
      await api("/api/reminders/" + alarm.id, "PATCH", { action: "snooze", minutes: 5 });
      setActive((current) => current.filter((item) => item.id !== alarm.id));
      window.dispatchEvent(new Event("daymark:reminders-changed"));
      notify.info("Alarm snoozed", "DAYMARK will remind you again in 5 minutes.");
    } catch { notify.error("Could not snooze this alarm"); }
  }

  async function done(alarm: Alarm) {
    try {
      await api("/api/items/" + alarm.itemId, "PATCH", { status: "done" });
      setActive((current) => current.filter((item) => item.id !== alarm.id));
      await queryClient.invalidateQueries();
      notify.success("Marked as done", alarm.title);
    } catch { notify.error("Could not update this task"); }
  }

  function silence() { stopAlarmSound(); setActive([]); }

  return (
    <Dialog open={active.length > 0} onOpenChange={(open) => { if (!open) silence(); }}>
      <DialogContent className="max-h-[85dvh] max-w-md overflow-y-auto border-cyan-300/20 bg-[#101D40] text-[#EEF3FF]">
        <DialogHeader>
          <div className="mx-auto mb-1 flex size-12 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-200 sm:mx-0"><AlarmClock className="size-6" /></div>
          <DialogTitle className="text-xl">It’s time</DialogTitle>
          <DialogDescription className="text-[#B9C7E8]">{active.length === 1 ? "You asked DAYMARK to remind you about this." : "These reminders are due now."}</DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          {active.map((alarm) => <div key={alarm.id} className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="font-medium">{alarm.title}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#B9C7E8]"><Clock3 className="size-3.5" />{new Date(alarm.remindAt).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button size="sm" variant="outline" onClick={() => snooze(alarm)}>Snooze 5 min</Button>
              <Button size="sm" onClick={() => done(alarm)} className="bg-[#B8F36B] text-[#0C1635] hover:bg-[#C8FF86]"><Check className="mr-1.5 size-3.5" /> Mark done</Button>
            </div>
          </div>)}
        </div>
        <DialogFooter><Button variant="ghost" onClick={silence} className="text-[#B9C7E8] hover:bg-white/10 hover:text-white"><VolumeX className="mr-2 size-4" /> Silence alarm</Button></DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
