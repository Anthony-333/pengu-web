import Link from "next/link";
import { AppDemo } from "../../_components/AppDemo";
import { BlogPost, QA, blogMetadata, type QAItem } from "../../_components/BlogPost";
import { ScheduleCalendar } from "../../_components/ScheduleCalendar";

const slug = "co-parenting-schedules";

export const metadata = blogMetadata(slug);

const qa = {
  choose: {
    id: "how-to-choose",
    q: "How do I choose a co-parenting schedule?",
    a: "Start with five things: your child's age, the distance between the two homes, both parents' work hours, how well you communicate, and what your child wants. Younger children usually need shorter gaps between parents; teenagers usually prefer fewer handovers.",
    label: "How to choose a schedule",
  },
  weekOn: {
    id: "week-on-week-off",
    q: "What is a week on/week off custody schedule?",
    a: "The child spends a full week with one parent, then a full week with the other, with one handover a week. It's the simplest 50/50 schedule and suits school-age kids, teens and parents who want minimal contact.",
    label: "Week on/week off",
  },
  twoTwoThree: {
    id: "2-2-3",
    q: "What is a 2-2-3 custody schedule?",
    a: "Parent A has two days, Parent B the next two, then Parent A has a three-day weekend; the next week it flips. It's 50/50 with alternating weekends, and the child never goes more than three days without seeing either parent, which suits young children.",
    label: "2-2-3 schedule",
  },
  twoTwoFiveFive: {
    id: "2-2-5-5",
    q: "What is a 2-2-5-5 custody schedule?",
    a: "Each parent always has the same two weekdays, and the weekends alternate, attached to a block of five days. It's 50/50 with fixed weekdays, which suits school-age kids with regular activities.",
    label: "2-2-5-5 schedule",
  },
  threeFour: {
    id: "3-4-4-3",
    q: "What is a 3-4-4-3 custody schedule?",
    a: "Parent A has three days, Parent B four, then Parent A four and Parent B three. It's an even split over two weeks, with no more than four days away from either parent and fewer handovers than 2-2-3.",
    label: "3-4-4-3 schedule",
  },
  eow: {
    id: "every-other-weekend",
    q: "What is an every-other-weekend custody schedule?",
    a: "One parent has the child during the week and the other has every other weekend, often from Friday after school to Sunday evening. Many families add a midweek overnight or dinner so the gap is never twelve days.",
    label: "Every other weekend",
  },
  byAge: {
    id: "by-age",
    q: "What is the best custody schedule for each age?",
    a: "Babies and toddlers usually do best with frequent, short stretches such as 2-2-3. Preschoolers can manage 3-4-4-3 or 2-2-5-5. School-age kids benefit from stable school weeks, such as 2-2-5-5 or week on/week off, and teenagers need fewer handovers and a say.",
    label: "Best schedule by age",
  },
  holidays: {
    id: "holidays",
    q: "How do holidays fit into a custody schedule?",
    a: "With a separate holiday schedule that overrides the regular rotation. Common options are alternating holidays by year, splitting the day, fixed days like Mother's Day and Father's Day, and dividing long school breaks into blocks.",
    label: "Holidays and school breaks",
  },
  stick: {
    id: "make-it-stick",
    q: "How do you make a co-parenting schedule stick?",
    a: "Write it down in one shared place, agree that changes need both parents' yes, put it on both phones, keep handovers predictable, show your kids the calendar and review it every year.",
    label: "Making the schedule stick",
  },
} satisfies Record<string, QAItem>;

export default function Page() {
  return (
    <BlogPost
      slug={slug}
      qa={Object.values(qa)}
      intro={
        <p>
          A good co-parenting schedule is one your kids can predict and both parents can actually
          keep. There&apos;s no single right answer, but most families start from a handful of
          well-tested patterns. Below, each common custody schedule is answered in plain words and
          drawn out over two weeks. Each square is one overnight; <strong>A</strong> and{" "}
          <strong>B</strong> are the two parents.
        </p>
      }
    >
      <QA item={qa.choose}>
        <ul>
          <li>
            <strong>Age:</strong> young children track time in days, not weeks.
          </li>
          <li>
            <strong>Distance:</strong> schedules with many handovers only work if both homes are
            close to school.
          </li>
          <li>
            <strong>Work:</strong> shift work, travel and late finishes rule some patterns in or out.
          </li>
          <li>
            <strong>Communication:</strong> more handovers mean more contact. If conflict is high,
            fewer, school-based handovers help.
          </li>
          <li>
            <strong>Your child:</strong> older kids deserve a say, even if parents make the final call.
          </li>
        </ul>
      </QA>

      <QA item={qa.weekOn}>
        <ScheduleCalendar name="Week on/week off schedule" pattern="AAAAAAABBBBBBB" />
        <p>
          <strong>Watch out for:</strong> seven days is a long time away from a parent for a young
          child. Some families add a midweek dinner with the off-week parent.
        </p>
      </QA>

      <QA item={qa.twoTwoThree}>
        <ScheduleCalendar name="2-2-3 custody schedule" pattern="AABBAAABBAABBB" />
        <p>
          <strong>Watch out for:</strong> the weekdays change every week, which is hard to remember
          and hard to fit around fixed activities. A shared calendar on both parents&apos; phones
          makes all the difference.
        </p>
        <AppDemo
          clip="calendar"
          problem="“Wait, is this weekend yours or mine?”"
          title="Set your rotation once. Never ask again."
          points={[
            "2-2-3, week on/week off or a custom rotation",
            "Changes proposed by one parent, approved by the other",
            "Handover reminders, synced to your phone's calendar",
          ]}
        />
      </QA>

      <QA item={qa.twoTwoFiveFive}>
        <ScheduleCalendar name="2-2-5-5 custody schedule" pattern="AABBAAAAABBBBB" />
        <p>
          Here Parent A always has Monday and Tuesday and Parent B always has Wednesday and
          Thursday. <strong>Watch out for:</strong> five-day stretches can feel long for toddlers.
        </p>
      </QA>

      <QA item={qa.threeFour}>
        <ScheduleCalendar name="3-4-4-3 custody schedule" pattern="AAABBBBAAAABBB" />
        <p>
          <strong>Watch out for:</strong> weekends are split unevenly from week to week, so plan
          ahead for birthday parties and sports.
        </p>
      </QA>

      <QA item={qa.eow}>
        <ScheduleCalendar name="Every other weekend schedule" pattern="AAAAABBAAAAAAA" />
        <p>
          It suits families where one parent lives further away or works long weekday hours. With
          a midweek overnight added, it looks like this:
        </p>
        <ScheduleCalendar
          name="Every other weekend plus a midweek overnight"
          pattern="AABAABBAABAAAA"
        />
      </QA>

      <QA item={qa.byAge}>
        <ul>
          <li>
            <strong>Babies and toddlers (0–3):</strong> frequent, shorter time with each parent.
          </li>
          <li>
            <strong>Preschool (3–5):</strong> 2-2-3, 3-4-4-3 or 2-2-5-5.
          </li>
          <li>
            <strong>School age (6–12):</strong> 2-2-5-5 or week on/week off, for predictable
            school nights.
          </li>
          <li>
            <strong>Teenagers (13+):</strong> fewer handovers, more flexibility, and the
            teen&apos;s input.
          </li>
        </ul>
        <p>
          Every child is different, and a family mediator or child specialist can help with your
          situation.
        </p>
      </QA>

      <QA item={qa.holidays}>
        <p>
          When the holiday ends, the regular rotation picks up where it would have been. For
          sample plans and tips, see our{" "}
          <Link href="/blog/holiday-co-parenting-schedule">holiday co-parenting schedule guide</Link>.
        </p>
      </QA>

      <QA item={qa.stick}>
        <ol>
          <li>
            <strong>Write it down, in one shared place.</strong> A schedule that lives in a text
            thread will drift.
          </li>
          <li>
            <strong>Agree how changes work:</strong> one parent proposes, the other approves, and
            nothing changes until both have said yes.
          </li>
          <li>
            <strong>Put it on both phones,</strong> next to work meetings.
          </li>
          <li>
            <strong>Make handovers predictable,</strong> with a short note about medication or
            homework.
          </li>
          <li>
            <strong>Show your kids the calendar</strong> so they know where they&apos;ll be next week.
          </li>
          <li>
            <strong>Review it every year,</strong> or when school, work or needs change.
          </li>
        </ol>
        <p>
          That&apos;s exactly how <Link href="/">Pengu</Link> works, and the schedule, calendar and
          chat are free with no time limit. New to all this? Start with{" "}
          <Link href="/blog/what-is-co-parenting">what co-parenting is and how it works</Link>.
        </p>
      </QA>
    </BlogPost>
  );
}
