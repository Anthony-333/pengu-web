import Link from "next/link";
import { AppDemo } from "../../_components/AppDemo";
import { BlogPost, QA, blogMetadata, type QAItem } from "../../_components/BlogPost";

const slug = "holiday-co-parenting-schedule";

export const metadata = blogMetadata(slug);

const qa = {
  why: {
    id: "why-plan",
    q: "Do holidays need a separate co-parenting schedule?",
    a: "Yes. Holidays don't line up with a regular rotation: Christmas falls on a different weekday each year and school breaks swallow whole weeks. Most parenting plans include a holiday schedule that overrides the regular one, after which the normal rotation resumes.",
    label: "Why holidays need their own plan",
  },
  christmas: {
    id: "christmas-options",
    q: "How do divorced parents split Christmas?",
    a: "Five common ways: alternate the whole holiday each year, split Christmas Eve and Christmas Day, split the day itself, celebrate twice on different days, or spend part of it together if things are genuinely calm.",
    label: "5 ways to split Christmas",
  },
  sample: {
    id: "sample-plan",
    q: "What does a holiday custody schedule look like?",
    a: "Most alternate by year: one parent has a set of holidays in even years and the other parent has them in odd years, with exact times and handover places written down, so it balances out every two years.",
    label: "A sample holiday plan",
  },
  winterBreak: {
    id: "winter-break",
    q: "How is winter break split between co-parents?",
    a: "Usually in two halves with a handover at the midpoint, alternating which half each parent gets every year. Define winter break by the school calendar, for example from the last day of school until the evening before school restarts.",
  },
  other: {
    id: "other-holidays",
    q: "How do co-parents handle birthdays and other holidays?",
    a: "List every day that matters to either family and give each a rule: alternate festivals by year, keep Mother's Day and Father's Day fixed, alternate or split the child's birthday, and split summer into blocks so both parents can travel.",
    label: "Birthdays and other days",
  },
  travel: {
    id: "travel",
    q: "Can I travel with my child over the holidays?",
    a: "Usually, with planning. Share the full itinerary well in advance. Travelling abroad with a child may need the other parent's written consent, and your parenting plan or court order may set notice periods, so check both early.",
    label: "Holiday travel",
  },
  gifts: {
    id: "gifts",
    q: "How should co-parents handle holiday gifts?",
    a: "Agree on big gifts together, don't compete, let presents travel between homes because they belong to the child, and help young children give a small gift to the other parent.",
    label: "Gifts without the competition",
  },
  kids: {
    id: "kids",
    q: "How can I help my kids enjoy the holidays in both homes?",
    a: "Tell them the plan early and show it on a calendar, give them permission to enjoy the other home, schedule a short video call on the big day, keep handovers calm and on time, and share the photos so neither home misses the memories.",
    label: "Helping kids enjoy both homes",
  },
  alone: {
    id: "your-holiday",
    q: "How do I cope with spending the holidays without my kids?",
    a: "Plan the day rather than letting it happen to you: see friends or family, volunteer, travel or start a new tradition. Celebrating with your kids on another day is just as real to them.",
    label: "If you're alone this year",
  },
} satisfies Record<string, QAItem>;

const plan: [string, string, string][] = [
  ["Christmas Eve (noon to Dec 25, 10am)", "Parent A", "Parent B"],
  ["Christmas Day (10am to Dec 26, noon)", "Parent B", "Parent A"],
  ["New Year's Eve and New Year's Day", "Parent B", "Parent A"],
  ["Winter break, first half", "Parent A", "Parent B"],
  ["Winter break, second half", "Parent B", "Parent A"],
  ["Spring break", "Parent A", "Parent B"],
  ["Child's birthday (after school to bedtime)", "Parent B", "Parent A"],
];

export default function Page() {
  return (
    <BlogPost
      slug={slug}
      qa={Object.values(qa)}
      intro={
        <p>
          The holidays are when a co-parenting schedule is tested hardest. Everyone wants the same
          days, both families have traditions, and kids feel every bit of tension. Most holiday
          arguments are avoidable with a plan agreed before the tinsel goes up.{" "}
          <strong>Haven&apos;t agreed on this year yet? Do it this week.</strong> Even a short
          written message (&ldquo;Christmas Eve with me, Christmas Day with you, swap next
          year&rdquo;) beats working it out on the 23rd.
        </p>
      }
    >
      <QA item={qa.why}>
        <p>
          Your regular rotation, whether it&apos;s{" "}
          <Link href="/blog/co-parenting-schedules">2-2-3, week on/week off or something else</Link>,
          covers ordinary weeks. Agreeing the holiday plan once, in writing, saves you from
          renegotiating every December.
        </p>
      </QA>

      <QA item={qa.christmas}>
        <h3>1. Alternate every year</h3>
        <p>
          Simple and fair over time, and good when homes are far apart, but each parent misses the
          whole day every other year.
        </p>
        <h3>2. Split Christmas Eve and Christmas Day</h3>
        <p>
          A natural fit when one side has a big Eve dinner and the other does presents in the
          morning. Swap the following year.
        </p>
        <h3>3. Split the day itself</h3>
        <p>
          Morning at one home, afternoon at the other. It needs close homes and a firm handover
          time, or the day becomes all car journeys.
        </p>
        <h3>4. Celebrate twice</h3>
        <p>
          The 25th stays on the regular rotation and the other parent has a &ldquo;second
          Christmas&rdquo; on another day. Most kids love having two.
        </p>
        <h3>5. Spend part of it together</h3>
        <p>
          Lovely if it&apos;s genuinely calm. A tense shared morning is worse than two happy
          separate ones.
        </p>
      </QA>

      <QA item={qa.sample}>
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="mb-4 w-full min-w-[520px] border-collapse text-left text-sm">
            <caption className="sr-only">Sample alternating holiday co-parenting plan</caption>
            <thead>
              <tr className="border-b border-hairline">
                <th scope="col" className="py-3 pr-4 font-semibold text-ink">
                  Holiday
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold text-ink">
                  Even years
                </th>
                <th scope="col" className="py-3 font-semibold text-ink">
                  Odd years
                </th>
              </tr>
            </thead>
            <tbody>
              {plan.map(([holiday, even, odd]) => (
                <tr key={holiday} className="border-b border-hairline align-top">
                  <th scope="row" className="py-3 pr-4 font-normal text-ink-2">
                    {holiday}
                  </th>
                  <td className={`py-3 pr-4 font-semibold ${even === "Parent A" ? "text-maria-deep" : "text-james-deep"}`}>
                    {even}
                  </td>
                  <td className={`py-3 font-semibold ${odd === "Parent A" ? "text-maria-deep" : "text-james-deep"}`}>
                    {odd}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul>
          <li>
            <strong>Write exact times,</strong> not just days.
          </li>
          <li>
            <strong>Say where handovers happen</strong> and who drives.
          </li>
          <li>
            <strong>State that holidays override the regular schedule,</strong> and that it resumes
            afterwards.
          </li>
        </ul>
        <AppDemo
          clip="calendar"
          problem="“Wait, whose Christmas is it this year?”"
          title="The holiday plan, on both calendars."
          points={[
            "Add holiday plans as events both parents see",
            "Rotation changes need both parents' yes",
            "Handover reminders, synced to your phone's calendar",
          ]}
        />
      </QA>

      <QA item={qa.winterBreak}>
        <p>
          If one parent travels for the holidays, a block arrangement (say, December 20 to 27 with
          one parent and December 27 to January 3 with the other) is often easier than splitting
          individual days.
        </p>
      </QA>

      <QA item={qa.other}>
        <ul>
          <li>
            <strong>Thanksgiving, Easter, Eid, Diwali, Hanukkah and other festivals:</strong>{" "}
            alternate them, or give each parent the holidays of their own tradition.
          </li>
          <li>
            <strong>The child&apos;s birthday:</strong> agree on one party, not two competing ones.
          </li>
          <li>
            <strong>Parents&apos; birthdays:</strong> many plans give each parent a few hours with
            the kids.
          </li>
          <li>
            <strong>Halloween and long weekends:</strong> small days cause big arguments, so add
            them too.
          </li>
        </ul>
      </QA>

      <QA item={qa.travel}>
        <p>
          Share dates, addresses, flight numbers and a contact number. If passports need renewing,
          start now.
        </p>
      </QA>

      <QA item={qa.gifts}>
        <p>
          A phone, a games console or a pet affects both homes, so decide together or at least
          tell each other. If you split big gifts or holiday activities, log them like any other
          shared cost: here&apos;s{" "}
          <Link href="/blog/split-child-expenses">how to split child expenses fairly</Link>.
        </p>
      </QA>

      <QA item={qa.kids}>
        <p>
          &ldquo;Have a great Christmas at Dad&apos;s, I can&apos;t wait to hear about it&rdquo; lifts
          a weight off a child&apos;s shoulders. And the holiday handover is the one kids remember,
          so keep it calm.
        </p>
        <AppDemo
          clip="memories"
          problem="“The shared album link expired.”"
          title="Both homes share the holiday moments."
          points={[
            "A private photo and video wall for your child",
            "Tags and reactions from both homes",
            "Only the people you invite can see it",
          ]}
        />
      </QA>

      <QA item={qa.alone} />
    </BlogPost>
  );
}
