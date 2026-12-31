import type { Metadata } from "next";

export const siteConfig = {
  name: "DAYMARK",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://daymark-indol-six.vercel.app").replace(/\\/+$/, ""),
  repositoryUrl: "https://github.com/promise2000-oss/calendar",
  author: "Promise",
  title: "DAYMARK — Give your days a direction",
  description: "A personal life-management workspace for your plans, tasks, habits, projects, notes and progress. Bring what matters together and move forward with intention.",
};

export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title }, description, alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: siteConfig.name, title, description, locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: "DAYMARK: give your days a direction" }] },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}

export function faqJsonLd(faq: { q: string; a: string }[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
}
