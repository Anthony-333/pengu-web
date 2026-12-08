import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "../_components/Nav";
import { Footer } from "../_components/Footer";
import { legalMetadata } from "../_components/LegalPage";
import { POSTS, formatPostDate } from "../_lib/posts";
import { SITE_URL } from "../_lib/site";

export const metadata: Metadata = legalMetadata(
  "Co-Parenting Blog: Schedules, Apps and Advice",
  "Practical co-parenting advice from Pengu: custody and holiday schedules, communicating with your co-parent, splitting child expenses, hard situations and choosing a free co-parenting app.",
  "/blog",
);

const posts = [...POSTS].sort((a, b) => b.published.localeCompare(a.published));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": `${SITE_URL}/blog#blog`,
  url: `${SITE_URL}/blog`,
  name: "The Pengu co-parenting blog",
  description: "Practical advice for separated and divorced parents raising kids across two homes.",
  inLanguage: "en",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  publisher: { "@id": `${SITE_URL}/#organization` },
  blogPost: posts.map((p) => ({
    "@type": "BlogPosting",
    "@id": `${SITE_URL}/blog/${p.slug}#article`,
    headline: p.title,
    url: `${SITE_URL}/blog/${p.slug}`,
    datePublished: p.published,
    dateModified: p.updated,
  })),
};

export default function BlogIndex() {
  return (
    <>
      <Nav />
      <main className="bg-canvas pt-28 pb-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <p className="text-xs font-semibold text-accent-ink uppercase tracking-widest mb-3">
            Pengu blog
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-ink tracking-tight mb-4">
            Calmer co-parenting, one guide at a time
          </h1>
          <p className="text-lg text-ink-2 leading-relaxed mb-12 max-w-2xl">
            Plain-spoken advice for parents raising kids across two homes: what co-parenting
            really means, custody schedules that work, and the tools that keep everyone on the
            same page.
          </p>

          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <li key={p.slug}>
                <article className="relative flex h-full flex-col rounded-3xl border border-hairline bg-paper p-7 transition-colors hover:border-accent">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-accent-ink">
                    {p.category}
                  </p>
                  <h2 className="mb-3 text-xl font-bold tracking-tight text-ink">
                    <Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="mb-6 flex-1 text-[15px] leading-relaxed text-ink-3">{p.description}</p>
                  <p className="text-sm text-ink-3">
                    <time dateTime={p.published}>{formatPostDate(p.published)}</time> ·{" "}
                    {p.readMinutes} min read
                  </p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </main>
      <Footer />
    </>
  );
}
