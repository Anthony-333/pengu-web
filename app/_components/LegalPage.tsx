import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { SITE } from "../_lib/site";

/** Facts both legal pages state. */
export const LEGAL = {
  effectiveDate: "November 24, 2026",
  company: "John Anthony Oling, doing business as Pengu",
  address: "0258 J. Sumulong St., Saudi Village, Brgy. Lunsad, Binangonan, Rizal 1940, Philippines",
  jurisdiction: "the Republic of the Philippines",
  contactEmail: "hello@pengu.family",
} as const;

/**
 * Page metadata for a legal page. A child's `openGraph`/`twitter` replaces the
 * layout's rather than merging with it, so every field is restated here, and
 * the root opengraph-image is passed on explicitly.
 */
export function legalMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} — ${SITE.name}`;
  const image = { url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name}, the co-parenting app` };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}

type TocItem = { id: string; label: string };

export function LegalPage({
  title,
  eyebrow = "Legal",
  dated = true,
  meta,
  intro,
  toc,
  children,
  after,
}: {
  title: string;
  /** Small label above the title. */
  eyebrow?: string;
  /** Show the "Effective" date (legal pages only). */
  dated?: boolean;
  /** A line under the title in place of the "Effective" date (e.g. a blog byline). */
  meta?: ReactNode;
  intro: ReactNode;
  toc: TocItem[];
  children: ReactNode;
  /** Rendered below the article, outside its prose styles (e.g. a CTA with buttons). */
  after?: ReactNode;
}) {
  return (
    <>
      <Nav />
      <main className="bg-canvas pt-28 pb-24">
        <div className="max-w-3xl mx-auto px-5 sm:px-8">
          <p className="text-xs font-semibold text-accent-ink uppercase tracking-widest mb-3">
            {eyebrow}
          </p>
          <h1 className={`text-4xl sm:text-5xl font-bold text-ink tracking-tight ${dated || meta ? "mb-4" : "mb-8"}`}>
            {title}
          </h1>
          {meta ? (
            <p className="text-sm text-ink-3 mb-8">{meta}</p>
          ) : (
            dated && <p className="text-sm text-ink-3 mb-8">Effective {LEGAL.effectiveDate}</p>
          )}
          <div className="text-lg text-ink-2 leading-relaxed mb-10">{intro}</div>

          <nav
            aria-label="On this page"
            className="rounded-2xl bg-paper border border-hairline p-6 mb-14"
          >
            <p className="text-xs font-semibold text-ink uppercase tracking-widest mb-4">
              On this page
            </p>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 list-decimal list-inside text-sm text-ink-3">
              {toc.map((item) => (
                <li key={item.id}>
                  <Link href={`#${item.id}`} className="hover:text-ink transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <article className="space-y-12 text-ink-2 leading-relaxed [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2 [&_ul]:mb-4 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-2 [&_ol]:mb-4 [&_strong]:text-ink [&_strong]:font-semibold [&_a]:text-accent-ink [&_a]:underline [&_a]:underline-offset-2 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-ink [&_h3]:mt-6 [&_h3]:mb-3">
            {children}
          </article>
          {after}
        </div>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold text-ink tracking-tight mb-4">{title}</h2>
      {children}
    </section>
  );
}
