import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  Network,
  NotebookPen,
  Repeat2,
  Wallet,
  ListChecks,
} from "lucide-react";
import { DemoButton } from "@/components/site/demo-button";
import { WorkspacePreview, ProgressPreview } from "@/components/site/product-preview";
import { Faq, JsonLd, SiteFooter, SiteHeader } from "@/components/site/chrome";
import { FEATURES } from "@/lib/features";
import { faqJsonLd, pageMetadata, siteConfig } from "@/lib/seo";

export const metadata = pageMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
});

const FAQ = [
  {
    q: "What is DAYMARK?",
    a: "DAYMARK is a personal life-management workspace that brings your tasks, calendar, habits, projects, notes, journal and finances into one connected place.",
  },
  {
    q: "What can I organise in DAYMARK?",
    a: "You can manage tasks, events, recurring habits, projects, journal entries, reviews, notes, contacts, ideas, books, bills and more.",
  },
  {
    q: "Can I use DAYMARK on my phone?",
    a: "Yes. DAYMARK runs in your browser and can be added to your phone's home screen for an app-like experience.",
  },
  {
    q: "Can I export my information?",
    a: "Yes. You can download a full JSON backup or export your information as CSV, Markdown and calendar files from Settings.",
  },
  {
    q: "Does DAYMARK work offline?",
    a: "Not yet. DAYMARK currently requires an internet connection. Offline access is not available at this time.",
  },
  {
    q: "Is my information end-to-end encrypted?",
    a: "No. DAYMARK does not currently provide end-to-end encryption. The server and database operator can access stored information. For data that must remain under your control, you can run your own hosted instance.",
  },
];

const software = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#site`,
      name: siteConfig.name,
      url: siteConfig.url,
    },
    {
      "@type": "SoftwareApplication",
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Any, in a web browser",
      isAccessibleForFree: true,
      license: `${siteConfig.repositoryUrl}/blob/main/LICENSE`,
      sameAs: siteConfig.repositoryUrl,
      featureList: FEATURES.map((feature) => feature.nav),
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
  ],
};

const FEATURE_CARDS = [
  {
    slug: "task-manager",
    icon: ListChecks,
    title: "Tasks & planning",
    description: "Capture what needs doing, give it a place in your week and keep priorities visible.",
  },
  {
    slug: "habit-tracker",
    icon: Repeat2,
    title: "Habits",
    description: "Build steady routines, keep track of your streaks and understand your consistency.",
  },
  {
    slug: "journal",
    icon: NotebookPen,
    title: "Journal & reviews",
    description: "Write things down, check in with yourself and make space to reflect.",
  },
  {
    slug: "second-brain",
    icon: Network,
    title: "Notes & connections",
    description: "Keep ideas, notes, projects and the people around them connected.",
  },
  {
    slug: "focus-timer",
    icon: Clock3,
    title: "Focus",
    description: "Give important work a dedicated stretch of time and keep sessions connected to your habits.",
  },
  {
    slug: "finance-tracker",
    icon: Wallet,
    title: "Money",
    description: "Keep an organised view of income, spending, subscriptions and bills.",
  },
] as const;

const RHYTHM = [
  {
    number: "01",
    title: "Bring it together",
    description: "Capture tasks, thoughts and commitments before they get lost across different places.",
  },
  {
    number: "02",
    title: "Give it direction",
    description: "Arrange what matters into days, projects and routines you can actually follow.",
  },
  {
    number: "03",
    title: "See your progress",
    description: "Look back on your activity, notice patterns and choose what deserves attention next.",
  },
];

export default function LandingPage() {
  return (
    <>
      <JsonLd data={software} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <SiteHeader />

      <main>
        <section className="relative isolate overflow-hidden border-b border-[#E5E0D5] bg-[#F3F0E8]">
          <div aria-hidden="true" className="pointer-events-none absolute -right-48 -top-64 -z-10 size-[38rem] rounded-full border border-[#E5E0D5]/80" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-40 -z-10 size-[28rem] rounded-full border border-[#E5E0D5]/70" />

          <div className="mx-auto grid max-w-[1320px] items-center gap-14 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:pb-28 lg:pt-24">
            <div className="relative z-10 max-w-[590px]">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.19em] text-[#777C65]">
                <span className="size-2 rounded-full bg-[#777C65]" />
                A personal space for everyday life
              </p>

              <h1 className="mt-7 font-display text-[clamp(3.55rem,6.2vw,6.35rem)] font-semibold leading-[0.96] tracking-[-0.065em] text-[#292B27]">
                Your life,
                <br />
                <span className="font-normal italic text-[#777C65]">in clearer view.</span>
              </h1>

              <p className="mt-7 max-w-[490px] text-base leading-[1.85] text-[#68695F] sm:text-lg">
                A thoughtful place for your plans, priorities and progress. Bring the moving parts of life together, then give your attention to what matters today.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <Link
                  href="/app"
                  className="group inline-flex h-12 items-center gap-3 rounded-lg bg-[#626851] px-5 text-sm font-semibold text-[#FBFAF6] shadow-[0_5px_16px_-9px_rgba(41,43,39,0.45)] transition-colors hover:bg-[#515943] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#626851]"
                >
                  Open DAYMARK
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
                </Link>
                <DemoButton className="h-12 rounded-lg border border-[#D8D2C6] bg-[#FBFAF6] px-5 text-sm font-semibold text-[#393B34] transition-colors hover:bg-[#EAE6DC]" />
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#77776E]">
                <span>Tasks</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-[#B8B3A8]" />
                <span>Habits</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-[#B8B3A8]" />
                <span>Projects</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-[#B8B3A8]" />
                <span>Notes</span>
                <span aria-hidden="true" className="size-1 rounded-full bg-[#B8B3A8]" />
                <span>Progress</span>
              </div>
            </div>

            <div className="relative min-w-0 lg:pl-2">
              <WorkspacePreview />
              <p className="mt-4 text-center text-[11px] tracking-wide text-[#89877D]">
                A glimpse of your DAYMARK workspace
              </p>
            </div>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 bg-[#FBFAF6] py-20 sm:py-24">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-[#777C65]">A simple rhythm</p>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#292B27] sm:text-5xl">
                Less keeping track.
                <br />
                More moving forward.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-[#77776E]">
                DAYMARK gives the details of everyday life a place to live, so you can spend less energy organising them in your head.
              </p>
            </div>

            <div className="mt-14 grid gap-8 border-t border-[#E5E0D5] pt-8 md:grid-cols-3 md:gap-10">
              {RHYTHM.map((item) => (
                <article key={item.number} className="max-w-sm">
                  <p className="font-mono text-xs tracking-[0.12em] text-[#969286]">{item.number}</p>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.025em] text-[#292B27]">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#77776E]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="scroll-mt-24 bg-[#EEEAE1] py-20 sm:py-24">
          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-[#777C65]">One connected workspace</p>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#292B27] sm:text-5xl">
                  The parts of life,
                  <br className="hidden sm:block" /> in their right place.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7 text-[#77776E]">
                From the things you need to do to the things you want to remember, keep your everyday life organised without adding more noise.
              </p>
            </div>

            <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-[#DED9CE] bg-[#DED9CE] sm:grid-cols-2 lg:grid-cols-3">
              {FEATURE_CARDS.map((feature) => {
                const Icon = feature.icon;
                return (
                  <Link
                    key={feature.slug}
                    href={`/features/${feature.slug}`}
                    className="group flex min-h-[218px] flex-col bg-[#FBFAF6] p-6 transition-colors hover:bg-[#F7F5EF] sm:p-7"
                  >
                    <div className="flex items-start justify-between">
                      <span className="grid size-10 place-items-center rounded-xl bg-[#ECEBE2] text-[#626851]">
                        <Icon className="size-[19px]" strokeWidth={1.7} aria-hidden />
                      </span>
                      <ArrowUpRight className="size-4 text-[#A29F94] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#626851]" aria-hidden />
                    </div>
                    <h3 className="mt-8 font-display text-lg font-semibold tracking-[-0.025em] text-[#292B27]">{feature.title}</h3>
                    <p className="mt-2 max-w-[300px] text-sm leading-6 text-[#77776E]">{feature.description}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#F3F0E8] py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div className="max-w-lg">
              <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-[#777C65]">Look back with perspective</p>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#292B27] sm:text-5xl">
                Progress is more than a completed list.
              </h2>
              <p className="mt-5 text-base leading-8 text-[#77776E]">
                See the shape of your weeks. Review what you have been working on, notice the habits you are building and make better decisions about what comes next.
              </p>
              <Link href="/app/insights" className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#626851] transition-colors hover:text-[#515943]">
                Explore your insights
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            </div>
            <ProgressPreview />
          </div>
        </section>

        <section id="faq" className="scroll-mt-24 bg-[#FBFAF6] py-20 sm:py-24">
          <div className="mx-auto grid max-w-[1180px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <div className="max-w-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-[#777C65]">A few useful details</p>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#292B27] sm:text-4xl">Good to know.</h2>
              <p className="mt-4 text-sm leading-7 text-[#77776E]">
                A little clarity about how DAYMARK works and what to expect.
              </p>
            </div>
            <Faq items={FAQ} />
          </div>
        </section>

        <section className="bg-[#F3F0E8] px-5 pb-20 sm:px-8 sm:pb-24">
          <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-8 rounded-[24px] border border-[#DDDCCF] bg-[#E9E9DD] px-7 py-10 sm:px-10 sm:py-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.19em] text-[#777C65]">Start with today</p>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.045em] text-[#292B27] sm:text-4xl">
                Give the important things a place.
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#6F7065]">Bring your day into focus and build from there.</p>
            </div>
            <Link href="/app" className="group inline-flex h-12 shrink-0 items-center gap-3 rounded-lg bg-[#626851] px-5 text-sm font-semibold text-[#FBFAF6] transition-colors hover:bg-[#515943]">
              Open DAYMARK
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
