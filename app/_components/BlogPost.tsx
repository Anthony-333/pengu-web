import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LegalPage } from "./LegalPage";
import { StoreButtons } from "./StoreButtons";
import { POSTS, formatPostDate, getPost } from "../_lib/posts";
import { SITE, SITE_URL } from "../_lib/site";

const ogImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE.name}, the co-parenting app` };

/**
 * Page metadata for a blog post. Like `legalMetadata`, every openGraph/twitter
 * field is restated because a child's object replaces the layout's.
 */
export function blogMetadata(slug: string): Metadata {
  const post = getPost(slug);
  const path = `/blog/${slug}`;
  const fullTitle = `${post.title} — ${SITE.name}`;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description: post.description,
      publishedTime: post.published,
      modifiedTime: post.updated,
      section: post.category,
      tags: post.keywords,
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: post.description, images: [ogImage] },
  };
}

/** One question a post answers: an H2, a short answer, then the detail. */
export type QAItem = {
  id: string;
  q: string;
  /** The direct answer, in plain text: shown in the answer box and used in FAQPage JSON-LD. */
  a: string;
  /** Shorter label for "On this page"; defaults to `q`. */
  label?: string;
};

/** A post section in question-and-answer form. */
export function QA({ item, children }: { item: QAItem; children?: ReactNode }) {
  return (
    <section id={item.id} className="scroll-mt-24">
      <h2 className="mb-4 text-2xl font-bold tracking-tight text-ink">{item.q}</h2>
      <div className="mb-5 rounded-2xl border-l-4 border-accent bg-accent-soft/60 px-5 py-4">
        <p className="!mb-1 text-xs font-semibold uppercase tracking-widest text-accent-ink">Short answer</p>
        <p className="!mb-0 font-medium text-ink">{item.a}</p>
      </div>
      {children}
    </section>
  );
}

function jsonLd(slug: string, qa: QAItem[]) {
  const post = getPost(slug);
  const url = `${SITE_URL}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.description,
        url,
        mainEntityOfPage: url,
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: "en",
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        image: `${SITE_URL}/opengraph-image`,
        author: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/blog#blog` },
        about: { "@id": `${SITE_URL}/#app` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        isPartOf: { "@id": `${url}#article` },
        mainEntity: qa.map((item) => ({
          "@type": "Question",
          name: item.q,
          url: `${url}#${item.id}`,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function BlogPost({
  slug,
  intro,
  qa,
  children,
}: {
  slug: string;
  intro: ReactNode;
  /** Every question the post answers, in page order: feeds "On this page" and FAQPage JSON-LD. */
  qa: QAItem[];
  children: ReactNode;
}) {
  const post = getPost(slug);
  // Same-category posts first, then the rest in registry order.
  const related = POSTS.filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 4);
  const updated = post.updated !== post.published;

  return (
    <LegalPage
      title={post.title}
      eyebrow={post.category}
      dated={false}
      meta={
        <>
          <Link href="/blog" className="hover:text-ink transition-colors">
            Pengu blog
          </Link>
          {" · "}
          <time dateTime={updated ? post.updated : post.published}>
            {updated ? "Updated " : ""}
            {formatPostDate(updated ? post.updated : post.published)}
          </time>
          {" · "}
          {post.readMinutes} min read
        </>
      }
      toc={qa.map((item) => ({ id: item.id, label: item.label ?? item.q }))}
      intro={
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(slug, qa)).replace(/</g, "\\u003c") }}
          />
          {intro}
        </>
      }
      after={
        <>
          <p className="mt-12 text-sm text-ink-3">
            This article is general information, not legal or medical advice. Custody rules vary by
            country and state, so check with a family lawyer or mediator for your situation. If
            you or your children are not safe, contact local emergency services or a domestic
            violence support line.
          </p>

          <div className="mt-10 rounded-3xl bg-ink px-6 py-12 text-center">
            <p className="mb-2 text-3xl font-bold tracking-tight text-white">
              Two homes. One happy kid.
            </p>
            <p className="mx-auto mb-7 max-w-md text-white/70">
              Pengu keeps the custody calendar, shared costs, handover notes and family photos in
              one calm place. Free plan with no time limit.
            </p>
            <StoreButtons tone="onDark" />
          </div>

          <section aria-labelledby="keep-reading" className="mt-14">
            <h2 id="keep-reading" className="mb-5 text-xl font-bold tracking-tight text-ink">
              Keep reading
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="block h-full rounded-2xl border border-hairline bg-paper p-6 transition-colors hover:border-accent"
                  >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-accent-ink">
                      {p.category}
                    </p>
                    <p className="mb-2 font-semibold text-ink">{p.title}</p>
                    <p className="text-sm text-ink-3">{p.readMinutes} min read</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </>
      }
    >
      {children}
    </LegalPage>
  );
}
