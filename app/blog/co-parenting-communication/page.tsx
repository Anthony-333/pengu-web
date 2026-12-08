import Link from "next/link";
import { AppDemo } from "../../_components/AppDemo";
import { BlogPost, QA, blogMetadata, type QAItem } from "../../_components/BlogPost";

const slug = "co-parenting-communication";

export const metadata = blogMetadata(slug);

const qa = {
  how: {
    id: "ground-rules",
    q: "How should co-parents communicate?",
    a: "In writing, briefly and only about the kids, like a polite work relationship. Agree on response times, wait before replying to anything that makes you angry, never use the kids as messengers, and keep everything in one channel.",
    label: "8 ground rules",
  },
  biff: {
    id: "biff",
    q: "What is the BIFF method?",
    a: "BIFF is a message format created by Bill Eddy, a family lawyer and mediator who works with high-conflict separations. It stands for Brief, Informative, Friendly and Firm, and it keeps messages short, factual and impossible to argue with.",
    label: "The BIFF method",
  },
  examples: {
    id: "rewrites",
    q: "What does a good co-parenting message look like?",
    a: "Short, factual and friendly, with one clear request, an alternative and a deadline. It has no sarcasm, no 'always' or 'never' and no opinions about the other parent.",
    label: "Before-and-after examples",
  },
  templates: {
    id: "templates",
    q: "Are there templates for co-parenting messages?",
    a: "Yes. Below are copy-ready templates for asking for a schedule swap, sharing school or health information, requesting reimbursement, declining calmly and replying to a hostile message.",
    label: "Copy-ready templates",
  },
  highConflict: {
    id: "high-conflict",
    q: "How do you communicate with a high-conflict co-parent?",
    a: "Change the goal from agreement to information. Answer only the part about the children, ignore insults, don't justify, argue, defend or over-explain, keep handovers short and neutral, and keep records in one place.",
    label: "High-conflict co-parents",
  },
  never: {
    id: "never",
    q: "What should you never say to a co-parent?",
    a: "Criticism of their parenting, partner or family; decisions announced as done deals; money arguments mixed into schedule messages; threats, including 'I'll see you in court'; and anything you wouldn't want your child to read one day.",
    label: "What never to put in a message",
  },
  where: {
    id: "one-place",
    q: "Where should co-parents communicate?",
    a: "In one shared co-parenting space rather than personal texts, so the logistics stay separate from everything else and both parents have one version of the truth. Pengu keeps handover notes, chat, schedule changes and expenses together.",
    label: "Keep it all in one place",
  },
} satisfies Record<string, QAItem>;

const rewrites = [
  {
    before:
      "Typical. You 'forgot' Emma's inhaler AGAIN. Do you even care whether she can breathe at school?",
    after:
      "Hi, Emma's inhaler didn't come back in her bag. Could you drop it at school by 8:30 tomorrow, or I can pick it up tonight. Thanks.",
  },
  {
    before:
      "I'm not paying for that ridiculous camp. You signed her up without asking, so it's your problem.",
    after:
      "I saw Emma's signed up for camp. I'm not able to split it this time as we didn't agree it beforehand. For next time, can we agree activities over $100 before booking?",
  },
  {
    before: "Can't do Friday. Something came up. Sort it out.",
    after:
      "Something's come up at work on Friday the 14th. Could we swap my Friday for your Sunday the 16th? If that doesn't work, my sister can do the 5pm pickup. Let me know by Wednesday.",
  },
];

const templates = [
  {
    title: "Asking for a schedule swap",
    body: "Hi, could we swap [my day] for [your day]? It's for [short reason]. If that doesn't work, I can [alternative]. Could you let me know by [date]? Thanks.",
  },
  {
    title: "Sharing school or health information",
    body: "FYI: [child] has [event or appointment] on [date] at [time]. [Detail, e.g. the form is due Friday.] I've added it to the calendar.",
  },
  {
    title: "Requesting reimbursement",
    body: "I paid [amount] for [item] on [date]. Receipt attached. Your share is [amount], as we agreed for [category] costs.",
  },
  {
    title: "Declining calmly",
    body: "Thanks for asking. That won't work for me this time. [Optional: I could do X instead.]",
  },
  {
    title: "Replying to a hostile message",
    body: "Thanks for letting me know. I'll [specific action] by [time].",
  },
];

export default function Page() {
  return (
    <BlogPost
      slug={slug}
      qa={Object.values(qa)}
      intro={
        <p>
          You don&apos;t have to like your co-parent to communicate well with them. Most
          co-parenting conflict isn&apos;t about the big decisions. It&apos;s a forgotten inhaler, a
          late pickup or an unexpected bill, turned into a fight by a message sent in a hurry. Here
          are clear answers to the questions co-parents ask about communication, with real
          examples and templates you can copy.
        </p>
      }
    >
      <QA item={qa.how}>
        <ol>
          <li>
            <strong>Talk about the kids, and only the kids.</strong>
          </li>
          <li>
            <strong>Treat it like a work relationship:</strong> polite, clear and reliable.
          </li>
          <li>
            <strong>Write it down.</strong> Save phone calls for emergencies.
          </li>
          <li>
            <strong>Never use the kids as messengers.</strong>
          </li>
          <li>
            <strong>Agree on response times,</strong> such as a few hours for urgent messages and
            24 to 48 hours for everything else.
          </li>
          <li>
            <strong>Wait before you reply</strong> to anything that makes you angry.
          </li>
          <li>
            <strong>Assume good intent first.</strong> A forgotten bag is usually just a forgotten
            bag.
          </li>
          <li>
            <strong>Use one channel.</strong>
          </li>
        </ol>
      </QA>

      <QA item={qa.biff}>
        <ul>
          <li>
            <strong>Brief:</strong> a few sentences. The longer the message, the more there is to
            argue with.
          </li>
          <li>
            <strong>Informative:</strong> facts, dates, times and what you need.
          </li>
          <li>
            <strong>Friendly:</strong> a greeting and a thank you.
          </li>
          <li>
            <strong>Firm:</strong> a clear ask or answer, ideally with a deadline.
          </li>
        </ul>
        <p>
          A useful test: would you be comfortable if a judge, a teacher or your child read this
          message one day? If not, rewrite it.
        </p>
      </QA>

      <QA item={qa.examples}>
        <div className="space-y-5">
          {rewrites.map((r, i) => (
            <div key={i} className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-hairline bg-paper p-5">
                <p className="!mb-2 text-xs font-semibold uppercase tracking-widest text-ink-3">
                  Instead of
                </p>
                <p className="!mb-0 text-[15px] text-ink-3 line-through decoration-ink-3/40">
                  {r.before}
                </p>
              </div>
              <div className="rounded-2xl border border-maria/30 bg-maria-soft p-5">
                <p className="!mb-2 text-xs font-semibold uppercase tracking-widest text-maria-deep">
                  Try
                </p>
                <p className="!mb-0 text-[15px] text-ink">{r.after}</p>
              </div>
            </div>
          ))}
        </div>
        <AppDemo
          clip="notes"
          problem="“You forgot the inhaler AGAIN.”"
          title="Handover details, without the argument."
          points={[
            "Notes marked urgent, important or FYI",
            "See the moment your co-parent has read it",
            "Chat and voice messages right alongside",
          ]}
        />
      </QA>

      <QA item={qa.templates}>
        <div className="grid gap-4 sm:grid-cols-2">
          {templates.map((t) => (
            <div key={t.title} className="rounded-2xl border border-hairline bg-paper p-5">
              <h3 className="!mt-0 !mb-2 !text-base">{t.title}</h3>
              <p className="!mb-0 text-[15px]">&ldquo;{t.body}&rdquo;</p>
            </div>
          ))}
        </div>
      </QA>

      <QA item={qa.highConflict}>
        <ul>
          <li>
            <strong>Move to parallel parenting:</strong> fewer joint decisions and fewer
            conversations.{" "}
            <Link href="/blog/what-is-co-parenting">Read about co-parenting styles</Link>.
          </li>
          <li>
            <strong>Don&apos;t JADE</strong> (justify, argue, defend or over-explain). One short,
            factual line is enough.
          </li>
          <li>
            <strong>Hand over at school or a public place</strong> if needed.
          </li>
          <li>
            <strong>Talk to a family lawyer or mediator</strong> if the pattern continues.
          </li>
        </ul>
        <p>
          If messages become threatening or you feel unsafe, stop engaging, keep copies, and
          contact a family lawyer, the police or a domestic violence support line.
        </p>
      </QA>

      <QA item={qa.never}>
        <p>Also leave out screenshots of private conversations shared with others.</p>
      </QA>

      <QA item={qa.where}>
        <ul>
          <li>
            <strong>Handover notes</strong> are marked urgent, important or FYI, and show when
            they&apos;ve been read, so &ldquo;I never got that&rdquo; goes away.
          </li>
          <li>
            <strong>Chat and voice messages</strong> sit next to the notes, with blocking and
            reporting built in.
          </li>
          <li>
            <strong>Schedule changes are proposals,</strong> not arguments: one parent proposes,
            the other approves.
          </li>
          <li>
            <strong>Expenses have their own place.</strong> See{" "}
            <Link href="/blog/split-child-expenses">how to split child expenses fairly</Link>.
          </li>
        </ul>
        <p>
          <Link href="/">Pengu</Link> is free to start, and the schedule, calendar and chat stay
          free with no time limit.
        </p>
      </QA>
    </BlogPost>
  );
}
