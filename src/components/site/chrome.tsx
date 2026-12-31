import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/life-os/life-wheel";
import { FEATURES } from "@/lib/features";
import { siteConfig } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#34446E]/80 bg-[#0C1635]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[4.5rem] max-w-[1320px] items-center gap-5 px-5 sm:px-8">
        <Link href="/" aria-label="DAYMARK home" className="flex shrink-0 items-center gap-2.5 rounded font-display text-xl font-semibold tracking-[-0.035em] text-[#EEF3FF]">
          <Logo className="size-8" />
          <span>DAYMARK</span>
        </Link>

        <nav aria-label="Main" className="ml-auto flex items-center gap-1 text-sm font-medium sm:gap-2">
          <Link href="/#experience" className="hidden rounded-md px-3 py-2 text-[#A9B8D8] transition-colors hover:bg-[#23335D] hover:text-[#EEF3FF] sm:block">How it works</Link>
          <Link href="/#features" className="hidden rounded-md px-3 py-2 text-[#A9B8D8] transition-colors hover:bg-[#23335D] hover:text-[#EEF3FF] md:block">What you can do</Link>
          <Link href="/#faq" className="hidden rounded-md px-3 py-2 text-[#A9B8D8] transition-colors hover:bg-[#23335D] hover:text-[#EEF3FF] lg:block">FAQ</Link>
          <Link href="/login" className="hidden rounded-md px-3 py-2 text-[#A9B8D8] transition-colors hover:text-[#EEF3FF] sm:block">Sign in</Link>
          <Link href="/app" className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#8294FF] px-4 text-xs font-semibold text-[#0C1635] transition-colors hover:bg-[#7789F7] sm:px-4 sm:text-sm">
            Get started <ArrowUpRight className="size-3.5" aria-hidden />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function ForkButton({ outline }: { outline?: boolean }) {
  return (
    <Link
      href="/app"
      className={cn(
        "group inline-flex h-12 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors",
        outline
          ? "border border-[#40527B] bg-[#17264A] text-[#E6EDFF] hover:bg-[#23335D]"
          : "bg-[#8294FF] text-[#0C1635] hover:bg-[#7789F7]"
      )}
    >
      Open DAYMARK <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

export function SiteFooter() {
  const publicFeatures = FEATURES.filter((feature) => feature.slug !== "self-hosted");
  return (
    <footer className="border-t border-[#34446E] bg-[#0C1635]">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_1fr] md:py-14">
        <div className="max-w-sm">
          <Link href="/" aria-label="DAYMARK home" className="inline-flex items-center gap-2.5 font-display text-lg font-semibold tracking-[-0.03em] text-[#EEF3FF]">
            <Logo className="size-7" /> DAYMARK
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-7 text-[#A9B8D8]">
            A calmer place to organise your days, keep your plans close and see the progress you are making.
          </p>
          <p className="mt-6 text-[11px] text-[#8193B8]">Make room for what matters.</p>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8193B8]">Explore</p>
            <div className="flex flex-col items-start gap-2.5">
              <Link href="/#experience" className="text-[#A9B8D8] transition-colors hover:text-[#EEF3FF]">How it works</Link>
              <Link href="/#features" className="text-[#A9B8D8] transition-colors hover:text-[#EEF3FF]">Features</Link>
              <Link href="/#faq" className="text-[#A9B8D8] transition-colors hover:text-[#EEF3FF]">FAQ</Link>
            </div>
          </div>
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8193B8]">Features</p>
            <div className="flex flex-col items-start gap-2.5">
              {publicFeatures.slice(0, 4).map((feature) => (
                <Link key={feature.slug} href={`/features/${feature.slug}`} className="text-[#A9B8D8] transition-colors hover:text-[#EEF3FF]">
                  {feature.nav}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8193B8]">Your space</p>
            <div className="flex flex-col items-start gap-2.5">
              <Link href="/app" className="text-[#A9B8D8] transition-colors hover:text-[#EEF3FF]">Open DAYMARK</Link>
              <Link href="/login" className="text-[#A9B8D8] transition-colors hover:text-[#EEF3FF]">Sign in</Link>
              <Link href="/features/self-hosted" className="text-[#A9B8D8] transition-colors hover:text-[#EEF3FF]">Self-hosting</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-[#34446E]">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-2 px-5 py-4 text-[11px] text-[#8193B8] sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} DAYMARK</span>
          <span>Made for a life with many moving parts.</span>
        </div>
      </div>
    </footer>
  );
}

/** Product screenshots for feature detail pages, shown in the permanent DAYMARK palette. */
export function Shot({ name, alt, card, priority, sizes = "(min-width: 1152px) 1088px, 100vw", className }: { name: string; alt: string; card?: boolean; priority?: boolean; sizes?: string; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-xl border border-[#34446E] bg-[#17264A] shadow-[0_16px_42px_-28px_rgba(3,9,28,0.28)]", className)}>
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
    <div className="divide-y divide-[#34446E] border-y border-[#34446E]">
      {items.map(({ q, a }) => (
        <details key={q} className="group py-5 text-base">
          <summary className="cursor-pointer list-none font-medium text-[#E6EDFF] marker:content-none [&::-webkit-details-marker]:hidden">
            <span className="flex items-baseline justify-between gap-4">{q}<span aria-hidden className="text-xl leading-none text-[#8193B8] transition-transform group-open:rotate-45">+</span></span>
          </summary>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-[#A9B8D8]">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
