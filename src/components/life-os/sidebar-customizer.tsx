"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/lib/routes";
import { DOMAINS } from "@/lib/constants";
import { api } from "@/lib/hooks";
import { notify } from "@/lib/toast";
import { Icon } from "./icon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";

export interface SidebarItem {
  id: string;
  label: string;
  href: string;
  icon: string;
  key?: string | null;
  color?: string | null;
}
export interface SidebarSection {
  id: string;
  name: string;
  items: SidebarItem[];
}

export const DEFAULT_SIDEBAR: SidebarSection[] = [
  ...["Plan", "Practise", "Look back"].map((name) => ({
    id: name.toLowerCase().replaceAll(" ", "-"),
    name,
    items: NAV.filter((item) => item.group.toLowerCase() === name.toLowerCase()).map((item) => ({
      id: `nav-${item.key}`,
      label: item.name,
      href: item.key === "dashboard" ? "/app" : `/app/${item.key.replaceAll("_", "-")}`,
      icon: item.icon,
      key: item.key,
    })),
  })),
  {
    id: "life-areas",
    name: "Life area",
    items: DOMAINS.map((domain) => ({
      id: `domain-${domain.key}`,
      label: domain.name,
      href: `/app/${domain.key.replaceAll("_", "-")}`,
      icon: domain.icon,
      key: domain.key,
      color: domain.color,
    })),
  },
];

export function SidebarCustomizer({
  open, onOpenChange, sections, onSaved,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sections: SidebarSection[];
  onSaved: (sections: SidebarSection[]) => void;
}) {
  const [draft, setDraft] = useState<SidebarSection[]>(sections);
  const [newSection, setNewSection] = useState("");
  const [saving, setSaving] = useState(false);
  const [addingTo, setAddingTo] = useState<string | null>(null);
  const [newLabel, setNewLabel] = useState("");
  const [newHref, setNewHref] = useState("");

  useEffect(() => {
    if (open) {
      setDraft(sections.map((section) => ({ ...section, items: section.items.map((item) => ({ ...item })) })));
      setNewSection("");
      setAddingTo(null);
      setNewLabel("");
      setNewHref("");
    }
  }, [open, sections]);

  function updateSection(id: string, patch: Partial<SidebarSection>) {
    setDraft((current) => current.map((section) => section.id === id ? { ...section, ...patch } : section));
  }
  function updateItem(sectionId: string, itemId: string, patch: Partial<SidebarItem>) {
    setDraft((current) => current.map((section) => section.id !== sectionId ? section : {
      ...section,
      items: section.items.map((item) => item.id === itemId ? { ...item, ...patch } : item),
    }));
  }
  function moveSection(index: number, direction: -1 | 1) {
    setDraft((current) => {
      const next = [...current];
      const target = index + direction;
      if (target < 0 || target >= next.length) return current;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }
  function moveItem(sectionId: string, index: number, direction: -1 | 1) {
    setDraft((current) => current.map((section) => {
      if (section.id !== sectionId) return section;
      const items = [...section.items];
      const target = index + direction;
      if (target < 0 || target >= items.length) return section;
      [items[index], items[target]] = [items[target], items[index]];
      return { ...section, items };
    }));
  }
  function addSection() {
    const name = newSection.trim();
    if (!name) return;
    setDraft((current) => [...current, { id: `custom-${crypto.randomUUID()}`, name, items: [] }]);
    setNewSection("");
  }
  function addItem(sectionId: string) {
    const label = newLabel.trim();
    const href = newHref.trim();
    if (!label || !href) return;
    const safeHref = /^https:\/\//i.test(href) || href.startsWith("/") ? href : `https://${href}`;
    updateSection(sectionId, {
      items: [...(draft.find((section) => section.id === sectionId)?.items ?? []), {
        id: `item-${crypto.randomUUID()}`, label, href: safeHref, icon: "Circle",
      }],
    });
    setNewLabel("");
    setNewHref("");
    setAddingTo(null);
  }

  async function save() {
    setSaving(true);
    try {
      const result = await api("/api/sidebar", "PUT", { sections: draft });
      onSaved(result.sections);
      notify.success("Sidebar saved");
      onOpenChange(false);
    } catch (error) {
      notify.error(error instanceof Error ? error.message : "Could not save your sidebar");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex max-h-[88dvh] min-h-0 max-w-2xl flex-col overflow-hidden p-0">
        <DialogHeader className="border-b border-border px-5 py-4 pr-12 text-left sm:px-6">
          <DialogTitle>Customise your sidebar</DialogTitle>
          <DialogDescription>Create your own sections and links, or remove and rearrange anything you no longer need. Changes are saved to your account.</DialogDescription>
        </DialogHeader>
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain touch-pan-y px-5 py-4 sm:px-6">
          {draft.map((section, sectionIndex) => (
            <section key={section.id} className="rounded-xl border border-border p-3 sm:p-4">
              <div className="flex items-center gap-2">
                <Input aria-label="Section name" value={section.name} onChange={(event) => updateSection(section.id, { name: event.target.value })} className="h-9 min-w-0 font-medium" />
                <Button size="icon" variant="ghost" aria-label="Move section up" disabled={sectionIndex === 0} onClick={() => moveSection(sectionIndex, -1)}><Icon name="ChevronDown" className="rotate-180" /></Button>
                <Button size="icon" variant="ghost" aria-label="Move section down" disabled={sectionIndex === draft.length - 1} onClick={() => moveSection(sectionIndex, 1)}><Icon name="ChevronDown" /></Button>
                <Button size="icon" variant="ghost" aria-label={`Delete ${section.name} section`} onClick={() => setDraft((current) => current.filter((entry) => entry.id !== section.id))}><Icon name="Trash2" className="text-destructive" /></Button>
              </div>
              <div className="mt-3 space-y-2">
                {section.items.map((item, itemIndex) => (
                  <div key={item.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto_auto] items-center gap-2">
                    <Icon name={item.icon} className="size-4 text-muted-foreground" />
                    <div className="min-w-0 space-y-1">
                      <Input aria-label="Item label" value={item.label} onChange={(event) => updateItem(section.id, item.id, { label: event.target.value })} className="h-8" />
                      <Input aria-label="Item destination URL" value={item.href} onChange={(event) => updateItem(section.id, item.id, { href: event.target.value, key: null })} className="h-7 text-xs text-muted-foreground" />
                    </div>
                    <Button size="icon" variant="ghost" aria-label="Move item up" disabled={itemIndex === 0} onClick={() => moveItem(section.id, itemIndex, -1)}><Icon name="ChevronDown" className="rotate-180" /></Button>
                    <Button size="icon" variant="ghost" aria-label="Move item down" disabled={itemIndex === section.items.length - 1} onClick={() => moveItem(section.id, itemIndex, 1)}><Icon name="ChevronDown" /></Button>
                    <Button size="icon" variant="ghost" aria-label={`Delete ${item.label}`} onClick={() => updateSection(section.id, { items: section.items.filter((entry) => entry.id !== item.id) })}><Icon name="X" className="text-destructive" /></Button>
                  </div>
                ))}
              </div>
              {addingTo === section.id ? (
                <div className="mt-3 grid gap-2 rounded-lg bg-muted/50 p-3 sm:grid-cols-[1fr_1.4fr_auto]">
                  <Input autoFocus aria-label="New item name" placeholder="Link name" value={newLabel} onChange={(event) => setNewLabel(event.target.value)} />
                  <Input aria-label="New item URL" placeholder="/app/… or https://…" value={newHref} onChange={(event) => setNewHref(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addItem(section.id)} />
                  <div className="flex gap-1">
                    <Button size="sm" onClick={() => addItem(section.id)} disabled={!newLabel.trim() || !newHref.trim()}>Add</Button>
                    <Button size="sm" variant="ghost" onClick={() => setAddingTo(null)}>Cancel</Button>
                  </div>
                </div>
              ) : (
                <Button size="sm" variant="ghost" className="mt-2" onClick={() => { setAddingTo(section.id); setNewLabel(""); setNewHref(""); }}>
                  <Icon name="Plus" /> Add item
                </Button>
              )}
            </section>
          ))}
          <div className="flex gap-2">
            <Input aria-label="New section name" placeholder="Create a section (e.g. Study)" value={newSection} onChange={(event) => setNewSection(event.target.value)} onKeyDown={(event) => event.key === "Enter" && addSection()} />
            <Button variant="outline" onClick={addSection} disabled={!newSection.trim()}><Icon name="Plus" /> Add section</Button>
          </div>
        </div>
        <DialogFooter className="border-t border-border px-5 py-3 sm:px-6">
          <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={saving}>Cancel</Button>
          <Button onClick={save} disabled={saving}>{saving ? "Saving…" : "Save changes"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
