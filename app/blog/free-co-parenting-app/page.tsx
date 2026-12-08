import Link from "next/link";
import { AppDemo } from "../../_components/AppDemo";
import { BlogPost, QA, blogMetadata, type QAItem } from "../../_components/BlogPost";

const slug = "free-co-parenting-app";

export const metadata = blogMetadata(slug);

const qa = {
  whatIs: {
    id: "what-it-does",
    q: "What is a co-parenting app?",
    a: "A private, shared space for two parents who live apart. Both parents see the same custody calendar, shared expenses, messages and handover information, instead of piecing things together from texts, emails and receipts.",
  },
  free: {
    id: "free",
    q: "Is there a free co-parenting app?",
    a: "Yes. Pengu has a free plan with no time limit. The custody schedule, calendar and chat are always free, and expenses, handover notes and memories come with a monthly allowance. Pengu Pro removes those limits if you want more.",
  },
  whyFree: {
    id: "why-free-matters",
    q: "Why does a free plan matter so much for a co-parenting app?",
    a: "Because a co-parenting app only works if both parents use it. If one parent has to pay before the other will even join, the app often never gets off the ground, so a genuine free plan matters more than a short trial.",
    label: "Why a free plan matters",
  },
  features: {
    id: "checklist",
    q: "What features should a co-parenting app have?",
    a: "Your custody pattern built in, schedule changes both parents approve, sync with your phone's calendar, fair expense splitting with receipts, handover notes with read status, access for the wider family, and privacy you can trust.",
    label: "Features checklist",
  },
  appVsWebsite: {
    id: "app-vs-website",
    q: "Is a co-parenting app better than a co-parenting website?",
    a: "For most families, yes. Co-parenting happens on the move, at the school gate or during a handover, and an app can send reminders, capture a receipt at the till and put custody days straight into your phone's calendar.",
    label: "App or website?",
  },
  court: {
    id: "everyday-vs-court",
    q: "Do I need a court-focused co-parenting app?",
    a: "Only if a court order or your lawyer names one. Some apps are built around documentation for court; others, like Pengu, are built for calm everyday co-parenting. If your goal is fewer missed pickups and money arguments, an everyday app is usually the better fit.",
    label: "Everyday app or court app?",
  },
  compare: {
    id: "compare",
    q: "How does Pengu compare with TalkingParents, OurFamilyWizard and AppClose?",
    a: "Pengu has a free plan with no time limit, while OurFamilyWizard, the TalkingParents app and AppClose need a paid plan. Pengu also adds handover notes with read status and a private memories wall for the whole family.",
    label: "Pengu vs TalkingParents & others",
  },
  family: {
    id: "family",
    q: "Can grandparents or step-parents use a co-parenting app?",
    a: "In Pengu, yes. Invite anyone who helps care for your child by email or join code, and give them only the access they need, such as the calendar but not expenses.",
  },
  privacy: {
    id: "privacy",
    q: "Who can see what we share in a co-parenting app?",
    a: "In Pengu, only the people you invite to your nest. Pengu doesn't show ads, doesn't sell your data and doesn't track you across other apps, and you can export or delete your data at any time.",
  },
  start: {
    id: "get-started",
    q: "How do I get started with a co-parenting app?",
    a: "With Pengu it takes a few minutes: create your nest and add your child, invite your co-parent by email or join code, then set your custody pattern once so every handover lands on both calendars.",
    label: "Getting started tonight",
  },
} satisfies Record<string, QAItem>;

export default function Page() {
  return (
    <BlogPost
      slug={slug}
      qa={Object.values(qa)}
      intro={
        <p>
          Group texts, a paper calendar on the fridge, receipts in a shoebox and photos scattered
          across two phones: that&apos;s how most co-parents start. A co-parenting app replaces all
          of it. Many charge from day one, though, and some are built more for the courtroom than
          the kitchen table. Here are straight answers to the questions parents ask before they
          download one.
        </p>
      }
    >
      <QA item={qa.whatIs}>
        <p>The core jobs are:</p>
        <ul>
          <li>
            <strong>A shared custody calendar</strong> showing who has the kids on any day.
          </li>
          <li>
            <strong>Shared expenses,</strong> logged, split and settled without keeping score.
          </li>
          <li>
            <strong>Communication</strong> that stays about the kids and stays in one place.
          </li>
          <li>
            <strong>Handover information:</strong> medication, school details, notes.
          </li>
        </ul>
        <AppDemo
          clip="tour"
          problem="“Group texts, a fridge calendar and a shoebox of receipts.”"
          title="One app both homes can trust."
          points={[
            "Custody calendar, expenses and notes in one place",
            "Both parents see the same, up-to-date picture",
            "Free plan with no time limit",
          ]}
        />
      </QA>

      <QA item={qa.free}>
        <p>
          Pengu Pro is billed through the App Store, and you can cancel anytime from your store
          account.
        </p>
      </QA>

      <QA item={qa.whyFree}>
        <p>At a minimum, a free co-parenting app should let both parents:</p>
        <ul>
          <li>set up and share the custody schedule,</li>
          <li>see every handover on a shared calendar,</li>
          <li>message each other inside the app,</li>
          <li>and keep using all of that without a time limit.</li>
        </ul>
      </QA>

      <QA item={qa.features}>
        <ol>
          <li>
            <strong>Your custody pattern built in:</strong> 2-2-3, week on/week off or custom. See{" "}
            <Link href="/blog/co-parenting-schedules">co-parenting schedules explained</Link>.
          </li>
          <li>
            <strong>Changes both parents agree to:</strong> one proposes, the other approves.
          </li>
          <li>
            <strong>Sync with your phone&apos;s calendar.</strong>
          </li>
          <li>
            <strong>Fair expense splitting</strong> with receipt photos and a running balance. See{" "}
            <Link href="/blog/split-child-expenses">how to split child expenses</Link>.
          </li>
          <li>
            <strong>Handover notes</strong> with a read status.
          </li>
          <li>
            <strong>Room for the whole family,</strong> with role-based access.
          </li>
          <li>
            <strong>Privacy you can trust:</strong> no ads, no data selling, export and delete
            anytime.
          </li>
          <li>
            <strong>A calm design</strong> that makes co-parenting feel less like a legal process.
          </li>
        </ol>
        <AppDemo
          clip="expenses"
          problem="“Who paid for the dentist again?”"
          title="Fair splits. No awkward asks."
          points={[
            "Snap the receipt and Pengu works out each share",
            "Half each, a smaller share, or covered by you",
            "Settle or dispute in one tap, one running balance",
          ]}
        />
      </QA>

      <QA item={qa.appVsWebsite}>
        <p>
          A website can be handy for long-range planning on a bigger screen, but if you have to
          choose, choose the tool that&apos;s in both parents&apos; pockets.
        </p>
      </QA>

      <QA item={qa.court} />

      <QA item={qa.compare}>
        <p>
          See the full side-by-side:{" "}
          <Link href="/compare">Pengu vs OurFamilyWizard, TalkingParents and AppClose</Link>.
        </p>
      </QA>

      <QA item={qa.family} />

      <QA item={qa.privacy} />

      <QA item={qa.start}>
        <p>
          A tip for the invite: keep the message short and about the kids. &ldquo;I&apos;ve set up a
          shared calendar for Emma so we&apos;re both looking at the same schedule. Here&apos;s the
          invite&rdquo; lands much better than a long explanation.
        </p>
      </QA>
    </BlogPost>
  );
}
