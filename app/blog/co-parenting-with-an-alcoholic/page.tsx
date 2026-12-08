import Link from "next/link";
import { AppDemo } from "../../_components/AppDemo";
import { BlogPost, QA, blogMetadata, type QAItem } from "../../_components/BlogPost";

const slug = "co-parenting-with-an-alcoholic";

export const metadata = blogMetadata(slug);

const qa = {
  danger: {
    id: "safety-first",
    q: "What should I do if my co-parent is drunk at a handover?",
    a: "Don't let your child get in a car with them, and call your local emergency number if your child is in immediate danger. Then contact your lawyer quickly, because keeping a child outside the terms of a court order can have legal consequences. Write down exactly what you saw and why you acted.",
    label: "Safety first",
  },
  signs: {
    id: "warning-signs",
    q: "How do I know if drinking is affecting my co-parent's parenting?",
    a: "Look at behavior, not labels: drinking before or during parenting time, driving with the children after drinking, missed or late handovers, children left unsupervised, and children saying a parent was 'sleepy', 'sick' or angry.",
    label: "When drinking affects parenting",
  },
  divorcing: {
    id: "divorcing",
    q: "How do you divorce an alcoholic and protect your kids?",
    a: "Get advice from a family lawyer early, before agreeing to any parenting schedule. Courts focus on the child's best interests, temporary orders can set safety conditions while the case goes on, and mediation may not be appropriate if there is abuse or intimidation.",
    label: "Divorcing an alcoholic",
  },
  orders: {
    id: "court-orders",
    q: "What can a court order when a parent drinks?",
    a: "Depending on where you live, conditions can include no alcohol before or during parenting time, alcohol monitoring, no driving with the children, supervised visits or exchanges, completing an assessment or treatment program, and step-up plans as conditions are met.",
    label: "What courts can order",
  },
  monitoring: {
    id: "alcohol-monitoring",
    q: "What is Soberlink, and how is alcohol monitoring used in custody cases?",
    a: "Soberlink is one well-known provider of remote breath-alcohol testing used in family cases. The parent tests on a set schedule around parenting time, and results are typically shared with the other parent or the court. Whether it's ordered depends on your court and case.",
    label: "Alcohol monitoring and Soberlink",
  },
  document: {
    id: "documenting",
    q: "How do I document a co-parent's drinking for court?",
    a: "Keep a calm, factual record: what happened, when and who was there, written as soon as possible afterwards. Stick to what you saw or heard, keep messages in writing, keep official records such as police reports, and don't question your children to gather evidence.",
    label: "Documenting your concerns",
  },
  dayToDay: {
    id: "day-to-day",
    q: "How do you co-parent day to day with someone who drinks?",
    a: "Reduce contact and risk: consider parallel parenting, make handovers predictable and public, keep communication written and factual, make an age-appropriate safety plan with your child, and have a backup plan for when a handover can't safely go ahead.",
    label: "Co-parenting day to day",
  },
  kids: {
    id: "talking-to-kids",
    q: "How do I talk to my kids about a parent's drinking?",
    a: "Honestly and simply, at their level. Tell them it's an illness and not their fault, separate the illness from the parent they love, let them have mixed feelings, and get them support from a counselor, therapist or peer group.",
    label: "Talking to your kids",
  },
  support: {
    id: "support",
    q: "Where can I get support?",
    a: "Al-Anon runs free support groups for family and friends of people with a drinking problem, and Alateen is its program for teenagers. In the United States, the SAMHSA National Helpline (1-800-662-4357) is free, confidential and open 24/7.",
    label: "Support for you",
  },
  recovery: {
    id: "recovery",
    q: "What happens if my co-parent gets sober?",
    a: "Many parents in recovery rebuild strong relationships with their children. Safety conditions can be stepped down over time as sobriety is shown, often through a step-up plan agreed with lawyers or set by the court. Go at the pace of proven change, not promises.",
    label: "If your co-parent gets sober",
  },
} satisfies Record<string, QAItem>;

export default function Page() {
  return (
    <BlogPost
      slug={slug}
      qa={Object.values(qa)}
      intro={
        <>
          <p>
            When your co-parent has a drinking problem, every handover can come with a knot in
            your stomach: will they be sober, will they drive, will the kids be safe? Here are
            direct answers to the questions parents in this situation ask most, from safety at
            handovers to what courts can order and how to support your children.
          </p>
          <p className="text-base text-ink-3">
            This is general information, not legal or medical advice. Laws differ by country and
            state, so speak to a family lawyer about your situation.
          </p>
        </>
      }
    >
      <QA item={qa.danger}>
        <p>
          That includes a parent who is about to drive with a child after drinking, or who is too
          intoxicated to supervise them.
        </p>
      </QA>

      <QA item={qa.signs}>
        <p>
          You don&apos;t need to diagnose your co-parent. Courts generally focus on behavior and its
          effect on the child. Broken promises about cutting down or stopping are another common
          sign.
        </p>
      </QA>

      <QA item={qa.divorcing}>
        <p>
          Most children benefit from a relationship with both parents when it can be made safe, so
          plans often aim to protect children while that relationship continues, sometimes with
          conditions.
        </p>
      </QA>

      <QA item={qa.orders}>
        <p>
          Your lawyer can tell you which conditions are realistic in your court and how they would
          be written to be clear and enforceable.
        </p>
      </QA>

      <QA item={qa.monitoring} />

      <QA item={qa.document}>
        <p>A useful entry reads like this:</p>
        <blockquote className="mb-4 rounded-2xl border border-hairline bg-paper p-5 text-[15px]">
          Sat 5 Dec, 6:05pm handover at the school car park. The other parent arrived 50 minutes
          late, slurring and smelling of alcohol, and drove away with our daughter in the car.
        </blockquote>
        <p>
          If your child brings something up, listen, write it down afterwards and let
          professionals do any interviewing. Ask your lawyer what records your court accepts.
          Everyday tools, including <Link href="/">Pengu</Link>, help keep the schedule, notes and
          messages organized, but they don&apos;t produce court-certified records.
        </p>
      </QA>

      <QA item={qa.dayToDay}>
        <ul>
          <li>
            <strong>Parallel parenting</strong> means fewer joint decisions and less contact.{" "}
            <Link href="/blog/what-is-co-parenting">Read about co-parenting styles</Link>.
          </li>
          <li>
            <strong>Hand over at school, a supervised center or a public place,</strong> at fixed
            times.
          </li>
          <li>
            <strong>Keep messages short and factual.</strong> Our{" "}
            <Link href="/blog/co-parenting-communication">communication guide</Link> has templates.
          </li>
          <li>
            <strong>Your child&apos;s safety plan:</strong> they know your number by heart, know they
            can always call you, and know never to get in a car with a driver who has been
            drinking.
          </li>
        </ul>
        <AppDemo
          clip="calendar"
          problem="“Is it today? What time? Where?”"
          title="Handovers that are predictable, on both calendars."
          points={[
            "One agreed schedule, with every handover on it",
            "Changes only when both parents say yes",
            "A reminder before every handover",
          ]}
        />
      </QA>

      <QA item={qa.kids}>
        <p>
          The National Association for Children of Addiction teaches children &ldquo;the 7
          Cs&rdquo;:
        </p>
        <blockquote className="mb-4 rounded-2xl border border-hairline bg-paper p-5 text-[15px]">
          I didn&apos;t cause it. I can&apos;t cure it. I can&apos;t control it. I can care for myself
          by communicating my feelings, making healthy choices, and celebrating myself.
        </blockquote>
        <p>
          A simple way to name it: &ldquo;Dad has an illness called alcoholism. It makes him act
          differently sometimes. It&apos;s not your fault.&rdquo;
        </p>
      </QA>

      <QA item={qa.support}>
        <p>
          Other countries have similar national helplines. A therapist who works with families
          affected by addiction can help you and your children, and a family lawyer can advise on
          custody and court orders.
        </p>
      </QA>

      <QA item={qa.recovery}>
        <p>
          When things are calmer, a shared space for the{" "}
          <Link href="/blog/co-parenting-schedules">custody schedule</Link>, handover notes and
          messages makes it easier for both parents to stay reliable and on the same page.
        </p>
      </QA>
    </BlogPost>
  );
}
