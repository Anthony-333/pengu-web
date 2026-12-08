import Link from "next/link";
import { AppDemo } from "../../_components/AppDemo";
import { BlogPost, QA, blogMetadata, type QAItem } from "../../_components/BlogPost";

const slug = "what-is-co-parenting";

export const metadata = blogMetadata(slug);

const qa = {
  meaning: {
    id: "meaning",
    q: "What is co-parenting?",
    a: "Co-parenting is when two adults who aren't a couple share the job of raising their child. It usually follows a separation or divorce, but it also covers parents who were never together. The relationship ends, but the parenting stays shared.",
  },
  custody: {
    id: "custody",
    q: "Is co-parenting the same as custody or 50/50?",
    a: "No. Custody (often called parenting time) describes where the child lives and who makes legal decisions. Co-parenting describes how the parents work together inside that arrangement, and it works with any schedule, from 50/50 to every other weekend.",
    label: "Is co-parenting the same as custody?",
  },
  styles: {
    id: "styles",
    q: "What are the three types of co-parenting?",
    a: "Cooperative co-parenting, where parents talk and decide things together; parallel parenting, where parents disengage and run their homes independently because conflict is high; and conflicted co-parenting, where ongoing fighting puts the child in the middle.",
  },
  parallel: {
    id: "parallel-parenting",
    q: "What is the difference between co-parenting and parallel parenting?",
    a: "Cooperative co-parenting means parents communicate often and make decisions together. Parallel parenting means each parent runs their own home independently and keeps contact to written essentials, which suits high-conflict situations.",
    label: "Co-parenting vs parallel parenting",
  },
  dayToDay: {
    id: "day-to-day",
    q: "What does co-parenting look like day to day?",
    a: "Mostly logistics: a shared custody schedule, smooth handovers, splitting child costs fairly, agreeing on big decisions and sharing the good moments, so both homes always see the same picture.",
  },
  authoritative: {
    id: "authoritative-parenting",
    q: "What is authoritative parenting, and how does it work across two homes?",
    a: "Authoritative parenting combines warmth with clear, explained limits, and research consistently links it to confident, well-adjusted kids. Across two homes, agree on three to five core rules both homes keep, back each other up, and let everything else differ.",
    label: "Authoritative parenting in two homes",
  },
  rules: {
    id: "ground-rules",
    q: "What are the rules for successful co-parenting?",
    a: "Keep the kids out of the middle, communicate like business partners, put the schedule in writing, share information promptly, make handovers boring, be transparent about money and review the plan as your kids grow.",
  },
  communicate: {
    id: "communication",
    q: "What is the best way to communicate with a co-parent?",
    a: "Keep it written, brief and about the child, and keep it in one place. A shared co-parenting app keeps the schedule, handover notes, expenses and messages together, so there's one version of the truth for both homes.",
    label: "How to communicate with a co-parent",
  },
  classes: {
    id: "co-parenting-class",
    q: "Do you need to take a co-parenting class?",
    a: "Sometimes. Many family courts, especially in the United States, require or encourage parents in a divorce or custody case to complete a parenting education class. Rules vary by state, county and country, so check with the court clerk, your lawyer or your mediator.",
  },
  safety: {
    id: "when-its-not-safe",
    q: "When is co-parenting not safe?",
    a: "When there is domestic violence, abuse, coercive control or a serious safety concern. The usual co-parenting advice doesn't apply then. Courts can order supervised visits or exchanges and protective orders, so talk to a family lawyer or domestic violence advocate.",
  },
} satisfies Record<string, QAItem>;

export default function Page() {
  return (
    <BlogPost
      slug={slug}
      qa={Object.values(qa)}
      intro={
        <p>
          Co-parenting sounds simple: two parents who are no longer a couple keep raising their
          child together. In practice it means sharing calendars, costs, decisions and a lot of
          small handovers with someone you may not get on with. Here are straight answers to the
          questions parents ask most, from what co-parenting means to the habits that keep it calm
          for everyone, especially the kids.
        </p>
      }
    >
      <QA item={qa.meaning}>
        <p>
          Each parent is a <strong>co-parent</strong>. Besides separated and divorced parents,
          the term covers people who choose to have and raise a child as friends rather than
          partners, sometimes called elective co-parenting.
        </p>
        <p>
          Your child keeps two parents who talk to each other, plan together and show up, even
          though they live in two homes.
        </p>
      </QA>

      <QA item={qa.custody}>
        <p>
          You can co-parent well on a{" "}
          <Link href="/blog/co-parenting-schedules">week on/week off, 2-2-3 or every-other-weekend schedule</Link>.
          The schedule decides <em>when</em>; co-parenting decides <em>how well</em>.
        </p>
      </QA>

      <QA item={qa.styles}>
        <h3>Cooperative co-parenting</h3>
        <p>
          Parents talk regularly, make big decisions together, swap days when needed and can sit
          in the same room at a school play. This is the goal for most families, and it
          doesn&apos;t require friendship, just a shared focus on the child.
        </p>
        <h3>Parallel parenting</h3>
        <p>
          Each parent runs their own home their own way, contact is written and kept to essentials,
          and handovers happen at school or another neutral place. It&apos;s often a healthy
          stepping stone that lowers the temperature until cooperation is possible.
        </p>
        <h3>Conflicted co-parenting</h3>
        <p>
          Every message becomes an argument and the child ends up in the middle. Ongoing conflict
          between parents, more than the separation itself, is what tends to weigh on children,
          so moving to parallel parenting with clear written plans is usually the first step out.
        </p>
      </QA>

      <QA item={qa.parallel}>
        <p>
          Many families move between the two. Parallel parenting in the first year after a
          separation, cooperative co-parenting once things settle, is a common path.
        </p>
      </QA>

      <QA item={qa.dayToDay}>
        <ul>
          <li>
            <strong>Who has the kids, and when:</strong> a shared schedule both parents agreed to,
            including holidays and school breaks.
          </li>
          <li>
            <strong>What happens at handover:</strong> medication, homework, the sports kit, a
            rough night&apos;s sleep.
          </li>
          <li>
            <strong>Who pays for what:</strong> school trips, the dentist, new shoes, logged with
            receipts and split as agreed.
          </li>
          <li>
            <strong>The big decisions:</strong> school, health, religion and activities, with a
            shared record of what you agreed.
          </li>
          <li>
            <strong>The good stuff:</strong> first words, lost teeth, a goal on Saturday. Kids
            notice when only one home gets to celebrate.
          </li>
        </ul>
        <AppDemo
          clip="tour"
          problem="“Group texts, a fridge calendar and a shoebox of receipts.”"
          title="Your whole co-parenting life, in one calm place."
          points={[
            "A custody calendar you both agreed to",
            "Shared costs split automatically, receipts attached",
            "Handover notes, chat and family photos together",
          ]}
        />
      </QA>

      <QA item={qa.authoritative}>
        <p>Psychologists often describe four parenting styles:</p>
        <ul>
          <li>
            <strong>Authoritative:</strong> warm and responsive, with clear, consistent limits
            that are explained.
          </li>
          <li>
            <strong>Authoritarian:</strong> strict rules with little warmth or explanation.
          </li>
          <li>
            <strong>Permissive:</strong> warm, but with few rules or limits.
          </li>
          <li>
            <strong>Uninvolved:</strong> little warmth and little structure.
          </li>
        </ul>
        <p>
          Authoritative parenting suits co-parenting because it relies on predictability, which
          is what children of two homes need most. You don&apos;t need identical homes:
        </p>
        <ol>
          <li>
            <strong>Agree on three to five core rules,</strong> such as school-night bedtime,
            screen limits and homework before play.
          </li>
          <li>
            <strong>Back each other up.</strong> Don&apos;t quietly undo a consequence set at the
            other home.
          </li>
          <li>
            <strong>Explain the why,</strong> in the same words where possible. &ldquo;Mum and Dad
            both think…&rdquo; is powerful.
          </li>
          <li>
            <strong>Stay warm about the other home,</strong> so your child can love both parents
            out loud.
          </li>
        </ol>
      </QA>

      <QA item={qa.rules}>
        <ol>
          <li>
            <strong>Keep the kids out of the middle.</strong> No messages, reports or choosing
            sides.
          </li>
          <li>
            <strong>Treat it like a business partnership:</strong> polite, brief and factual. The
            BIFF format (brief, informative, friendly, firm) helps; our{" "}
            <Link href="/blog/co-parenting-communication">communication guide</Link> has examples.
          </li>
          <li>
            <strong>Put the schedule in writing,</strong> and change it by proposal and agreement.
          </li>
          <li>
            <strong>Share information promptly:</strong> doctor&apos;s notes, school letters, party
            invites.
          </li>
          <li>
            <strong>Respect the other parent&apos;s time.</strong>
          </li>
          <li>
            <strong>Make handovers boring:</strong> same time, same place, plus a short note.
          </li>
          <li>
            <strong>Be transparent about money.</strong> Here&apos;s{" "}
            <Link href="/blog/split-child-expenses">how to split child expenses fairly</Link>.
          </li>
          <li>
            <strong>Pick one channel</strong> for co-parenting talk.
          </li>
          <li>
            <strong>Celebrate together, even from apart.</strong>
          </li>
          <li>
            <strong>Review the plan as your kids grow,</strong> at least once a year.
          </li>
        </ol>
        <AppDemo
          clip="notes"
          problem="“What medicine??”"
          title="Hand over the kids, not a list of worries."
          points={[
            "Notes marked urgent, important or FYI",
            "See the moment your co-parent has read it",
            "Chat and voice messages right alongside",
          ]}
        />
      </QA>

      <QA item={qa.communicate}>
        <p>
          In <Link href="/">Pengu</Link>, schedule changes are proposals the other parent
          approves, handover notes show when they&apos;ve been read, and expenses live in their
          own place, so money never gets tangled up in messages about pickups.
        </p>
      </QA>

      <QA item={qa.classes}>
        <p>
          Even when it isn&apos;t required, a class can help. Most cover how separation affects
          children at different ages, how to communicate without escalating, and how to keep kids
          out of adult conflict. Many can be done online at your own pace.
        </p>
      </QA>

      <QA item={qa.safety}>
        <p>
          Contact emergency services if anyone is in immediate danger. If your co-parent&apos;s
          drinking is the concern, read{" "}
          <Link href="/blog/co-parenting-with-an-alcoholic">co-parenting with an alcoholic</Link>.
        </p>
      </QA>
    </BlogPost>
  );
}
