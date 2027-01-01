"use client";

import { cn } from "@/lib/utils";
import { Icon } from "./icon";
import { Button } from "@/components/ui/button";

export function PageHeader({
  title,
  subtitle,
  icon,
  color,
  actions,
}: {
  title: string;
  subtitle?: string;
  icon?: string;
  color?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <h1 className="flex items-center gap-2.5 font-display text-[1.7rem] font-semibold tracking-[-0.035em] sm:text-3xl">
          {icon && color && <span className="size-3.5 shrink-0 rounded" style={{ background: color }} />}
          {title}
        </h1>
        {subtitle && <p className="mt-1 max-w-prose text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function SectionCard({
  title,
  icon,
  action,
  children,
  className,
  bodyClassName,
}: {
  title?: string;
  icon?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}) {
  return (
    <section className={cn("group rounded-2xl border border-border/80 bg-card/90 p-4 shadow-[0_14px_42px_-32px_rgba(0,0,0,0.75)] transition-colors hover:border-primary/25 sm:p-5", className)}>
      {title && (
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-[15px] font-semibold tracking-[-0.02em]">{title}</h2>
          {action}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function EmptyState({
  icon = "Circle",
  title,
  description,
  action,
}: {
  icon?: string;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-secondary/35 px-6 py-10 text-center">
      <Icon name={icon} className="mb-3 h-6 w-6 text-muted-foreground" />
      <p className="text-sm font-medium">{title}</p>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <Button size="sm" className="mt-4" onClick={action.onClick}>{action.label}</Button>}
    </div>
  );
}

export function FilterChip({ on, color, onClick, children }: { on: boolean; color?: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={cn("inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-sm", on ? "border-primary bg-accent font-medium" : "border-border text-muted-foreground hover:bg-accent hover:text-foreground")}
    >
      {color && <span className="size-2.5 rounded-[3px]" style={{ background: color }} />}
      {children}
    </button>
  );
}
