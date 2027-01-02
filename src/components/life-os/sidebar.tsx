"use client";

import { useEffect, useState } from "react";
import { useLifeOS } from "@/store/life-os";
import { api, useSession, useStats } from "@/lib/hooks";
import { toPath, type ViewKey } from "@/lib/routes";
import { notify } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";
import { Logo } from "./life-wheel";
import { SidebarCustomizer, DEFAULT_SIDEBAR, type SidebarSection } from "./sidebar-customizer";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const view = useLifeOS((s) => s.view);
  const setView = useLifeOS((s) => s.setView);
  const { data: stats } = useStats();
  const { data: session } = useSession();
  const [sections, setSections] = useState<SidebarSection[]>(DEFAULT_SIDEBAR);
  const [customizerOpen, setCustomizerOpen] = useState(false);

  useEffect(() => {
    let active = true;
    api("/api/sidebar")
      .then((data) => {
        if (active && Array.isArray(data.sections)) setSections(data.sections);
      })
      .catch(() => {
        if (active) notify.error("Could not load your sidebar preferences.");
      });
    return () => { active = false; };
  }, []);

  // Built-in links retain client-side navigation; custom links can target any
  // DAYMARK route or an external HTTPS destination.
  const link = (key: ViewKey, children: React.ReactNode, id?: string) => (
    <a
      key={id ?? key}
      href={toPath({ view: key, selectedProjectId: null, journalEditId: null, itemDetailId: null })}
      aria-current={view === key ? "page" : undefined}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        setView(key);
        onNavigate?.();
      }}
      className={cn(
        "group flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-[13px] font-medium transition-all",
        view === key ? "bg-accent text-foreground shadow-[inset_2px_0_0_var(--primary)]" : "text-muted-foreground hover:bg-accent/55 hover:text-foreground",
      )}
    >
      {children}
    </a>
  );

  return (
    <>
      <div className="flex h-[4.5rem] shrink-0 items-center gap-3 border-b border-border/70 px-5">
        <Logo />
        <span className="font-display text-lg font-semibold tracking-tight">DAYMARK</span>
      </div>

      <nav aria-label="Main" className="min-h-0 flex-1 space-y-5 overflow-y-auto px-2 py-2">
        {sections.map((section) => (
          <div key={section.id}>
            <div className="mb-1 flex items-center justify-between px-2.5">
              <p className="text-xs text-muted-foreground">{section.name}</p>
              <button type="button" onClick={() => setCustomizerOpen(true)} aria-label={`More options for ${section.name}`} title={`Customise ${section.name}`} className="rounded p-1 text-muted-foreground opacity-70 transition hover:bg-accent hover:text-foreground focus-visible:opacity-100">
                <Icon name="SlidersHorizontal" className="size-4" />
              </button>
            </div>
            {section.items.map((item) => {
              const icon = <Icon name={item.icon || "Circle"} className="shrink-0" style={item.color ? { color: item.color } : undefined} />;
              const children = <>{icon}<span className="flex-1 truncate">{item.label}</span>{item.key === "inbox" && stats?.inboxCount > 0 && <span className="rounded bg-now-fill px-1.5 text-xs font-medium tabular-nums text-black" aria-label={`${stats.inboxCount} to sort`}>{stats.inboxCount}</span>}</>;
              if (item.key) return link(item.key as ViewKey, children, item.id);
              const external = /^https:\/\//i.test(item.href);
              return (
                <a key={item.id} href={item.href} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}
                  onClick={() => onNavigate?.()}
                  className="flex min-h-8 items-center gap-2.5 rounded-md px-2.5 py-1 text-sm text-muted-foreground hover:bg-accent/60 hover:text-foreground">
                  {children}
                </a>
              );
            })}
            {section.items.length === 0 && <p className="px-2.5 py-1 text-xs text-muted-foreground/70">No links yet</p>}
          </div>
        ))}
        <button type="button" onClick={() => setCustomizerOpen(true)} className="flex min-h-9 w-full items-center gap-2.5 rounded-md px-2.5 py-1 text-sm text-muted-foreground hover:bg-accent/60 hover:text-foreground">
          <Icon name="SlidersHorizontal" className="size-4" /> Customise sidebar
        </button>
      </nav>

      <div className="shrink-0 border-t border-border p-2">
        <p className="truncate px-2.5 pb-1 pt-0.5 text-xs text-muted-foreground">{session?.isDemo ? "Shared demo" : session?.email || "\u00a0"}</p>
        {link("settings", <><Icon name="Settings" className="shrink-0" /> Settings</>)}
        <button
          onClick={async () => {
            try {
              await api("/api/auth/logout", "POST");
              window.location.href = "/login";
            } catch {
              notify.error("Could not sign out. Check your connection.");
            }
          }}
          className="flex min-h-8 w-full items-center gap-2.5 rounded-md px-2.5 py-1 text-sm text-muted-foreground hover:bg-accent/60 hover:text-foreground"
        >
          <Icon name="LogOut" className="shrink-0" /> {session?.isDemo ? "Leave the demo" : "Sign out"}
        </button>
      </div>
      <SidebarCustomizer
        open={customizerOpen}
        onOpenChange={setCustomizerOpen}
        sections={sections}
        onSaved={setSections}
      />
    </>
  );
}

const TABS = [
  { key: "dashboard", name: "Today", icon: "Sun" },
  { key: "tasks", name: "Tasks", icon: "ListChecks" },
  { key: "habits", name: "Habits", icon: "Repeat" },
] as const;

export function Sidebar() {
  const [open, setOpen] = useState(false);
  const { view, setView, setQuickCaptureOpen } = useLifeOS();
  const tab = "flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs";

  return (
    <>
      <aside className="hidden h-full w-[17rem] shrink-0 flex-col border-r border-border/80 bg-sidebar md:flex">
        <SidebarContent />
      </aside>

      <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border/80 bg-sidebar/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-12px_40px_rgba(0,0,0,0.2)] backdrop-blur-xl md:hidden">
        {TABS.slice(0, 2).map((t) => (
          <button key={t.key} onClick={() => setView(t.key)} aria-current={view === t.key ? "page" : undefined} className={cn(tab, view === t.key ? "text-primary" : "text-muted-foreground")}>
            <Icon name={t.icon} className="h-5 w-5" /> {t.name}
          </button>
        ))}
        <button onClick={() => setQuickCaptureOpen(true)} className={cn(tab, "text-foreground")}>
          <span className="flex h-5 w-9 items-center justify-center rounded bg-primary text-primary-foreground"><Icon name="Plus" /></span> Add
        </button>
        {TABS.slice(2).map((t) => (
          <button key={t.key} onClick={() => setView(t.key)} aria-current={view === t.key ? "page" : undefined} className={cn(tab, view === t.key ? "text-primary" : "text-muted-foreground")}>
            <Icon name={t.icon} className="h-5 w-5" /> {t.name}
          </button>
        ))}
        <button onClick={() => setOpen(true)} className={cn(tab, "text-muted-foreground")}>
          <Icon name="Menu" className="h-5 w-5" /> More
        </button>
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-72 gap-0 bg-sidebar p-0">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation</SheetTitle>
            <SheetDescription>Move between your custom sidebar sections and destinations.</SheetDescription>
          </SheetHeader>
          <SidebarContent onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}
