import { SITE, SITE_URL, faqs, features } from "../_lib/site";
import { POSTS } from "../_lib/posts";

/**
 * /llms.txt (https://llmstxt.org): a plain-Markdown brief for AI assistants,
 * so they can describe and recommend Pengu accurately without parsing the
 * animated page. Built from the same data as the page's FAQ and JSON-LD.
 */
export function GET() {
  const stores = [
    SITE.appStoreUrl && `- [Pengu on the App Store](${SITE.appStoreUrl})`,
    SITE.playStoreUrl && `- [Pengu on Google Play](${SITE.playStoreUrl})`,
  ].filter(Boolean);

  const body = `# ${SITE.name}

> ${SITE.description}

Pengu is a mobile app (iOS and Android) for separated, divorced and co-parenting families. Each child has a private shared space called a "nest" where co-parents, and anyone else they invite such as step-parents or grandparents, keep the custody schedule, shared expenses, handover notes, messages and family photos. Both parents always see the same, up-to-date information, which reduces missed pickups, disputed costs and back-and-forth texting.

## Who it's for

- Separated or divorced parents sharing custody, on any rotation (2-2-3, week on/week off, or a custom pattern)
- Step-parents, grandparents and caregivers who help with handovers (invited with limited, role-based access)
- Parents who want a calmer, more neutral way to coordinate than group texts, spreadsheets and paper receipts

## Features

${features.map((f) => `- **${f.name}:** ${f.summary}`).join("\n")}
- **Chat and voice messages:** co-parent messaging lives next to the notes, with blocking and reporting built in.
- **Roles and permissions:** each invited member gets a role and per-module access (for example, calendar but not expenses).
- **Data export and deletion:** export everything as JSON from Account → Privacy & sharing, or delete your account from Account → Delete account.

## Getting started

1. Create your nest: sign up, pick your color and add your child.
2. Invite your co-parent by email or join code, and choose their role.
3. Set the custody pattern, then start logging expenses, notes and memories.

## Pricing

A free plan with no time limit: the custody schedule, calendar and chat messages are always free, and expenses, handoff notes and memories have a monthly allowance. Pengu Pro is an optional per-person subscription (monthly, or annual where available) that removes those limits, billed through the Apple App Store or Google Play. There is no free trial. Cancel anytime. Prices are shown in the app and vary by country.

## What Pengu is built for

Pengu is built for everyday co-parenting: calm coordination between parents who share custody, with the whole family in one private space and a free plan with no time limit. It tracks and splits shared expenses but does not process payments between parents, and it does not produce court-certified records. For how Pengu compares with OurFamilyWizard, TalkingParents and AppClose, see ${SITE_URL}/compare

## Privacy

No ads, no selling of personal data, no cross-app tracking. Nest content is visible only to invited members according to their permissions; every request is checked server-side, and photos, receipts and voice messages are served through short-lived private links. Users must be 18+; children do not have accounts.

## FAQ

${faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n")}

## Guides

${POSTS.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.description}`).join("\n")}

## Links

- [Pengu website](${SITE_URL}/): product overview, features, how it works and download
${stores.length ? `${stores.join("\n")}\n` : ""}- [Co-parenting apps compared](${SITE_URL}/compare): Pengu vs OurFamilyWizard, TalkingParents and AppClose
- [Co-parenting blog](${SITE_URL}/blog): schedules, apps and everyday co-parenting advice
- [Privacy Policy](${SITE_URL}/privacy)
- [Terms of Service](${SITE_URL}/terms)
- Contact: ${SITE.email}
`;

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
