import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/life-os/life-wheel";
import { FEATURES } from "@/lib/features";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="relative z-10 border-b border-border/70 bg-background/90">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 rounded font-display text-xl font-semibold tracking-tight">
          <Logo className="size-8" />
          <span>DAYMARK</span>
        </Link>
        <nav aria-label="Main" className="ml-auto flex items-center gap-1 text-sm font-medium sm:gap-2">
          <Link href="/#features" className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:block">Features</Link>
          <Link href="/#play" className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground lg:block">How it works</Link>
          <a href={siteConfig.repositoryUrl} className="hidden rounded-md px-3 py-2 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground sm:block">Source</a>
          <Link href="/app" prefetch={false} className="whitespace-nowrap rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#626851]">Sign in</Link>
        </nav>
      </div>
    </header>
  );
}

export function ForkButton({ outline }: { outline?: boolean }) {
  return (
    <Link href="/app" className={cn(
      "inline-flex h-12 items-center gap-2.5 rounded-lg px-5 font-semibold transition-colors",
      outline ? "border border-border bg-card text-foreground hover:bg-accent" : "ink-button"
    )}>
      Start planning <ArrowRight className="size-4" aria-hidden />
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto grid max-w-7xl gap-10 border-t border-border/70 px-5 py-12 text-sm sm:px-8 md:grid-cols-[1fr_2fr]">
      <div>
        <p className="flex items-center gap-2.5 font-display text-lg font-semibold"><Logo className="size-7" /> DAYMARK</p>
        <p className="mt-3 max-w-xs leading-relaxed text-muted-foreground">A calmer place to plan your days, organise what matters and see your progress.</p>
      </div>
      <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-3">
        {FEATURES.map((f) => <Link key={f.slug} href={`/features/${f.slug}`} className="text-muted-foreground transition-colors hover:text-foreground">{f.nav}</Link>)}
        <a href={siteConfig.repositoryUrl} className="text-muted-foreground transition-colors hover:text-foreground">Source code</a>
        <a href={`${siteConfig.repositoryUrl}/issues`} className="text-muted-foreground transition-colors hover:text-foreground">Report a problem</a>
      </nav>
    </footer>
  );
}

export function Shot({ name, alt, card, priority, sizes = "(min-width: 1152px) 1088px, 100vw", className }: { name: string; alt: string; card?: boolean; priority?: boolean; sizes?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-border/70 bg-card shadow-[0_16px_42px_-28px_rgba(41,43,39,0.28)]", className)}>
      <Image
        src={`/screenshots/${name}${card ? "-card" : ""}-light.webp`}
        alt={alt}
        width={card ? 1360 : 2160}
        height={card ? 1020 : 1350}
        sizes={sizes}
        priority={priority}
        className="w-full"
      />
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map(({ q, a }) => (
        <details key={q} className="group py-5 text-lg">
          <summary className="cursor-pointer list-none font-medium marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="flex items-baseline justify-between gap-4">{q}<span aria-hidden className="text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45">+</span></span>
          </summary>
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted-foreground">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
