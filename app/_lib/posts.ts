/**
 * Blog post registry. The blog index, each post's metadata and JSON-LD, the
 * sitemap and /llms.txt all read from here, so a new post only needs an entry
 * below and a folder at `app/blog/<slug>/page.tsx`.
 *
 * Topics come from Google Trends "co parenting" associated searches (worldwide,
 * past year, checked 2026-12-08). `keywords` lists the queries each post targets.
 */
export type Post = {
  slug: string;
  /** Used for <title> and the H1. Keep under ~60 characters. */
  title: string;
  /** Meta description and card blurb. Keep around 150 characters. */
  description: string;
  /** Short label above the H1 and on the index card. */
  category: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD; bump when the content changes meaningfully. */
  updated: string;
  readMinutes: number;
  keywords: string[];
};

export const POSTS: Post[] = [
  {
    slug: "what-is-co-parenting",
    title: "What Is Co-Parenting? Meaning, Styles and How It Works",
    description:
      "What co-parenting means, the three main styles, how authoritative parenting works across two homes, and practical ways to make co-parenting calmer for your kids.",
    category: "Co-parenting basics",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    keywords: [
      "what is co parenting",
      "co parenting meaning",
      "co parent",
      "coparenting",
      "parallel parenting",
      "authoritative parenting",
      "co parenting class",
    ],
  },
  {
    slug: "co-parenting-schedules",
    title: "Co-Parenting Schedules: 2-2-3, Week On/Week Off & More",
    description:
      "The most common co-parenting schedules explained with calendars: 2-2-3, week on/week off, 2-2-5-5, 3-4-4-3 and every other weekend, plus how to pick one by age.",
    category: "Schedules",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 9,
    keywords: [
      "co parenting schedule",
      "custody schedule",
      "2-2-3 custody schedule",
      "week on week off custody",
      "2-2-5-5 schedule",
      "50/50 custody schedule",
    ],
  },
  {
    slug: "free-co-parenting-app",
    title: "Free Co-Parenting Apps: How to Choose the Right One",
    description:
      "What a co-parenting app does, what you should get for free, app vs website, and a checklist for choosing one that keeps both homes calm and on the same page.",
    category: "Apps & tools",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 7,
    keywords: [
      "co parenting app",
      "free co parenting app",
      "co parenting app free",
      "co parenting apps",
      "co parenting website",
      "parenting app",
    ],
  },
  {
    slug: "holiday-co-parenting-schedule",
    title: "Holiday Co-Parenting Schedule: Christmas, New Year & Breaks",
    description:
      "How to split Christmas, New Year, school breaks and birthdays between two homes: the common holiday custody arrangements, a sample plan, and tips for a calmer season.",
    category: "Schedules",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    keywords: [
      "holiday custody schedule",
      "christmas custody schedule",
      "co parenting christmas",
      "co parenting holidays",
      "winter break custody schedule",
      "co parenting schedule",
    ],
  },
  {
    slug: "co-parenting-communication",
    title: "Co-Parenting Communication: Rules, Scripts and Examples",
    description:
      "How to talk to your co-parent without it turning into a fight: ground rules, the BIFF method, before-and-after message examples and copy-ready templates.",
    category: "Communication",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 9,
    keywords: [
      "co parenting communication",
      "how to communicate with a co parent",
      "high conflict co parenting",
      "BIFF response",
      "co parenting messages",
      "parallel parenting",
    ],
  },
  {
    slug: "split-child-expenses",
    title: "How to Split Child Expenses With a Co-Parent Fairly",
    description:
      "Which child costs to share, how to pick a fair split, the ground rules that stop money arguments, and a simple way to log, split and settle expenses with your co-parent.",
    category: "Money",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 8,
    keywords: [
      "split child expenses",
      "co parenting expenses",
      "shared child expenses",
      "co-parent expense tracker",
      "how to split costs with co parent",
      "extracurricular expenses custody",
    ],
  },
  {
    slug: "co-parenting-with-an-alcoholic",
    title: "Co-Parenting With an Alcoholic: Keeping Your Kids Safe",
    description:
      "Divorcing or co-parenting with someone who drinks: safety first, what courts can order (including alcohol monitoring), how to document concerns and how to support your kids.",
    category: "Hard situations",
    published: "2026-12-08",
    updated: "2026-12-08",
    readMinutes: 10,
    keywords: [
      "co parenting with an alcoholic",
      "dealing with an alcoholic",
      "divorcing an alcoholic",
      "alcohol monitoring custody",
      "soberlink",
      "parallel parenting",
    ],
  },
];

export function getPost(slug: string): Post {
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown blog post: ${slug}`);
  return post;
}

/** "December 8, 2026", parsed as UTC so the build machine's timezone can't shift the day. */
export function formatPostDate(date: string) {
  return new Date(`${date} UTC`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
