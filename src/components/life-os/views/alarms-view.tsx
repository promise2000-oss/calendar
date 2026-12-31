"use client";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { format, formatDistanceToNow } from "date-fns";
import { AlarmClock, Bell, BellRing, Clock3, Volume2, VolumeX, Trash2 } from "lucide-react";
import { api } from "@/lib/hooks";
import { notify } from "@/lib/toast";
import { PageHeader, SectionCard } from "../layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { enableAlarmSound, disableAlarmSound, isAlarmSoundEnabled } from "@/lib/alarm-audio";
import { requestNotificationPermission } from "../notifications";

type Alarm = { id: string; itemId: string; title: string; remindAt: string };

function localDateTimeValue(date: Date) {
  const pad = (number: number) => String(number).padStart(2, "0");
  return [date.getFullYear(), "-", pad(date.getMonth() + 1), "-", pad(date.getDate()), "T", pad(date.getHours()), ":", pad(date.getMinutes())].join("");
}

export function AlarmsView() {
  const queryClient = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["reminders"],
    queryFn: () => api("/api/reminders"),
    refetchOnWindowFocus: true,
  });
  const [title, setTitle] = useState("");
  const [when, setWhen] = useState("");
  const [saving, setSaving] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [permission, setPermission] = useState<NotificationPermission | "unsupported">("default");

  useEffect(() => {
    setWhen(localDateTimeValue(new Date(Date.now() + 60 * 60 * 1000)));
    setSoundEnabled(isAlarmSoundEnabled());
    setPermission("Notification" in window ? Notification.permission : "unsupported");
  }, []);

  const alarms: Alarm[] = data?.alarms ?? [];

  async function schedule(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const remindAt = new Date(when);
    if (!title.trim() || !Number.isFinite(remindAt.getTime()) || remindAt.getTime() <= Date.now()) {
      notify.error("Add a title and choose a future time");
      return;
    }
    setSaving(true);
    try {
      await api("/api/reminders", "POST", { title: title.trim(), remindAt: remindAt.toISOString() });
      setTitle("");
      await queryClient.invalidateQueries({ queryKey: ["reminders"] });
      window.dispatchEvent(new Event("daymark:reminders-changed"));
      notify.success("Alarm scheduled", format(remindAt, "EEE, d MMM 'at' h:mm a"));
    } catch (error) {
      notify.error(error instanceof Error ? error.message : "Could not schedule this alarm");
    } finally {
      setSaving(false);
    }
  }

  async function remove(alarm: Alarm) {
    try {
      await api("/api/reminders/" + alarm.id, "DELETE");
      await queryClient.invalidateQueries({ queryKey: ["reminders"] });
      window.dispatchEvent(new Event("daymark:reminders-changed"));
      notify.success("Alarm removed");
    } catch (error) {
      notify.error(error instanceof Error ? error.message : "Could not remove this alarm");
    }
  }

  async function toggleSound() {
    if (soundEnabled) {
      disableAlarmSound();
      setSoundEnabled(false);
      return;
    }
    const enabled = await enableAlarmSound();
    setSoundEnabled(enabled);
    if (enabled) notify.success("Alarm sound enabled", "A short test tone just played.");
    else notify.error("Sound could not be enabled", "Check device volume and browser audio settings.");
  }

  async function enableNotifications() {
    const granted = await requestNotificationPermission();
    setPermission("Notification" in window ? Notification.permission : "unsupported");
    if (!granted) {
      notify.error("Notifications are unavailable", "Allow notifications for DAYMARK in your browser or device settings.");
      return;
    }
    notify.success("Browser notifications enabled");
    if ("serviceWorker" in navigator) {
      const registration = await navigator.serviceWorker.ready;
      await registration.showNotification("DAYMARK notifications are on", {
        body: "Scheduled reminders can now appear as system notifications.",
        icon: "/icon-192.png",
        tag: "daymark-notification-test",
      });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Alarms" subtitle="Give an important moment a time, and DAYMARK will remind you." icon="AlarmClock" color="#22D6F2" />
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(300px,.9fr)]">
        <SectionCard className="overflow-hidden border-cyan-300/20 bg-[radial-gradient(ellipse_at_top_right,rgba(34,214,242,0.11),transparent_46%),linear-gradient(135deg,rgba(23,38,74,0.96),rgba(12,22,53,0.98))]">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl border border-cyan-300/25 bg-cyan-300/10 text-cyan-200"><AlarmClock className="size-5" /></div>
            <div><h2 className="font-display text-lg font-semibold">Set an alarm</h2><p className="text-sm text-muted-foreground">What should DAYMARK remind you about?</p></div>
          </div>
          <form onSubmit={schedule} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="alarm-title">Reminder</Label>
              <Input id="alarm-title" value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Wash my plates" maxLength={500} required className="h-12 border-white/10 bg-[#101D40]/80" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="alarm-time">Date and time</Label>
              <Input id="alarm-time" type="datetime-local" value={when} onChange={(event) => setWhen(event.target.value)} min={localDateTimeValue(new Date())} required className="h-12 border-white/10 bg-[#101D40]/80 [color-scheme:dark]" />
            </div>
            <Button type="submit" disabled={saving || !title.trim() || !when} className="h-11 w-full bg-[#8294FF] text-[#0C1635] hover:bg-[#9BA9FF]">
              <AlarmClock className="mr-2 size-4" />{saving ? "Scheduling…" : "Schedule alarm"}
            </Button>
          </form>
        </SectionCard>

        <div className="space-y-6">
          <SectionCard title="Alarm controls">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg bg-cyan-300/10 p-2 text-cyan-200">{soundEnabled ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}</div>
                <div className="min-w-0 flex-1"><p className="text-sm font-medium">Audible alarm</p><p className="mt-1 text-sm text-muted-foreground">Enable a repeating sound and play a test tone.</p></div>
                <Button size="sm" variant="outline" onClick={toggleSound}>{soundEnabled ? "Turn off" : "Enable"}</Button>
              </div>
              <div className="border-t border-border/70" />
              <div className="flex items-start gap-3">
                <div className="mt-0.5 rounded-lg bg-indigo-300/10 p-2 text-indigo-200">{permission === "granted" ? <BellRing className="size-4" /> : <Bell className="size-4" />}</div>
                <div className="min-w-0 flex-1"><p className="text-sm font-medium">System notifications</p><p className="mt-1 text-sm text-muted-foreground">{permission === "granted" ? "Browser permission is enabled." : "Allow DAYMARK to show a device notification when an alarm is due."}</p></div>
                <Button size="sm" variant="outline" onClick={enableNotifications} disabled={permission === "granted" || permission === "unsupported"}>{permission === "granted" ? "Enabled" : "Allow"}</Button>
              </div>
            </div>
          </SectionCard>
          <div className="rounded-xl border border-amber-300/20 bg-amber-300/[0.06] p-4">
            <div className="flex gap-2 text-sm font-medium text-amber-100"><Clock3 className="mt-0.5 size-4 shrink-0" /> Background alarm limitation</div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">For a reliable audible ring, keep DAYMARK open and enable sound. If the app is force-closed or suspended by the operating system, its timer may not run. Device notifications are best-effort, not an exact alarm clock.</p>
          </div>
        </div>
      </div>
      <SectionCard title="Upcoming alarms" action={<span className="text-xs font-medium tabular-nums text-muted-foreground">{alarms.length} scheduled</span>}>
        {isLoading ? <div className="space-y-3" aria-busy="true">{[0,1,2].map((n) => <div key={n} className="h-16 animate-pulse rounded-lg bg-muted" />)}</div>
          : alarms.length ? <div className="divide-y divide-border/70">
            {alarms.map((alarm) => {
              const date = new Date(alarm.remindAt);
              return <div key={alarm.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-300/10 text-indigo-200"><AlarmClock className="size-4" /></div>
                <div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{alarm.title}</p><p className="mt-1 text-xs text-muted-foreground">{format(date, "EEE, d MMM · h:mm a")} · {formatDistanceToNow(date, { addSuffix: true })}</p></div>
                <Button size="icon" variant="ghost" aria-label={"Remove alarm: " + alarm.title} onClick={() => remove(alarm)}><Trash2 className="size-4" /></Button>
              </div>;
            })}
          </div> : <div className="rounded-xl border border-dashed border-border px-5 py-9 text-center"><AlarmClock className="mx-auto mb-3 size-6 text-muted-foreground" /><p className="text-sm font-medium">No alarms scheduled</p><p className="mt-1 text-sm text-muted-foreground">Your next reminder will appear here.</p></div>}
      </SectionCard>
    </div>
  );
}
