import Link from "next/link";
import { AppDemo } from "../../_components/AppDemo";
import { BlogPost, QA, blogMetadata, type QAItem } from "../../_components/BlogPost";

const slug = "split-child-expenses";

export const metadata = blogMetadata(slug);

const qa = {
  which: {
    id: "what-to-share",
    q: "Which child expenses should co-parents split?",
    a: "Usually the costs beyond day-to-day living at each home: medical and dental bills, school costs, activities and camps, childcare needed for work, and clothes or big one-off items. Everyday food and treats are normally paid by whoever has the child at the time.",
    label: "Which costs to share",
  },
  support: {
    id: "child-support",
    q: "Are shared child expenses the same as child support?",
    a: "No. Child support is usually a regular payment set by a formula or court order, while extras like activities, medical bills or childcare are often split separately. In some places child support already covers some of those costs, so check your order or ask a family lawyer.",
    label: "Shared expenses vs child support",
  },
  fair: {
    id: "fair-split",
    q: "What is a fair way to split child expenses?",
    a: "There's no single right ratio. The most common options are 50/50, a split proportional to each parent's income, assigning whole categories to each parent, or a default split with exceptions agreed in advance. Whatever you choose, write it down.",
    label: "Choosing a fair split",
  },
  rules: {
    id: "ground-rules",
    q: "How do co-parents avoid arguments about money?",
    a: "Agree before you spend above a set amount, require a receipt for every cost, log costs and pay back within agreed deadlines, keep one shared record, keep money out of other conversations and settle up regularly.",
    label: "7 ground rules",
  },
  calculate: {
    id: "example",
    q: "How do you calculate what each parent owes?",
    a: "Multiply each shared cost by the other parent's agreed share, add the results into one running balance, and settle that balance once, for example at the end of each month, instead of arguing over every item.",
    label: "A worked example",
  },
  disputes: {
    id: "disputes",
    q: "What if we disagree about an expense?",
    a: "Check your agreement first, dispute the item rather than the person, pay whatever isn't disputed, and use a mediator if the same disagreements keep coming back.",
    label: "When you disagree",
  },
  tracking: {
    id: "tracking",
    q: "What's the best way to track shared child expenses?",
    a: "One shared record both parents can see, with a receipt for every cost. A spreadsheet works if both parents keep it up to date; a co-parent expense tracker like Pengu splits each cost and keeps the running balance for you.",
    label: "Spreadsheet or app?",
  },
  payments: {
    id: "payments",
    q: "Does Pengu send money between parents?",
    a: "No. Pengu works out each parent's share and keeps a running balance both parents see, but it doesn't move money. You pay each other however you normally do, and the settlement is recorded in the app.",
  },
} satisfies Record<string, QAItem>;

const example: [string, string, string, string][] = [
  ["Soccer season fees", "Activity", "50/50", "$60.00 of $120.00"],
  ["Dentist check-up", "Medical", "60/40", "$32.00 of $80.00"],
  ["Winter coat", "Clothes", "50/50", "$45.00 of $90.00"],
  ["School trip", "School", "Covered by payer", "$0.00 of $35.00"],
];

export default function Page() {
  return (
    <BlogPost
      slug={slug}
      qa={Object.values(qa)}
      intro={
        <p>
          Money is one of the most common sources of friction between co-parents. Not because the
          amounts are huge, but because small costs pile up, receipts go missing and nobody is
          quite sure who owes what. Here are clear answers to the money questions co-parents ask
          most, with a worked example and a simple way to keep track.
        </p>
      }
    >
      <QA item={qa.which}>
        <ul>
          <li>
            <strong>Medical:</strong> doctor and dentist visits, prescriptions, glasses, braces,
            therapy and costs insurance doesn&apos;t cover.
          </li>
          <li>
            <strong>School:</strong> fees, uniforms, trips, supplies, tutoring and devices.
          </li>
          <li>
            <strong>Activities:</strong> sports, music lessons, clubs, camps and kit.
          </li>
          <li>
            <strong>Childcare:</strong> daycare, after-school care and babysitting for work.
          </li>
          <li>
            <strong>Clothes and big items:</strong> a winter coat, a bike, a phone.
          </li>
        </ul>
        <p>
          Write down which is which, so there&apos;s no debate about whether the cinema trip was
          &ldquo;shared&rdquo;.
        </p>
      </QA>

      <QA item={qa.support} />

      <QA item={qa.fair}>
        <ul>
          <li>
            <strong>50/50:</strong> simple; suits similar incomes and similar parenting time.
          </li>
          <li>
            <strong>Proportional to income:</strong> if one parent earns 60% of the combined income,
            they pay 60% of shared costs.
          </li>
          <li>
            <strong>By category:</strong> one parent covers activities, the other medical. Fewer
            transactions, but it can drift out of balance.
          </li>
          <li>
            <strong>Case by case:</strong> a default split, with exceptions agreed in advance.
          </li>
        </ul>
      </QA>

      <QA item={qa.rules}>
        <ol>
          <li>
            <strong>Agree before you spend</strong> over a set amount, say $100.
          </li>
          <li>
            <strong>No receipt, no reimbursement.</strong>
          </li>
          <li>
            <strong>Log costs promptly,</strong> for example within 30 days.
          </li>
          <li>
            <strong>Pay back on time,</strong> for example within 14 days.
          </li>
          <li>
            <strong>Keep one shared record</strong> both parents can see.
          </li>
          <li>
            <strong>Keep money out of other conversations.</strong>
          </li>
          <li>
            <strong>Settle up regularly,</strong> monthly or quarterly.
          </li>
        </ol>
      </QA>

      <QA item={qa.calculate}>
        <p>
          Sarah and James split most costs 50/50, and medical costs 60/40 because Sarah has the
          higher income. Here&apos;s what James owes Sarah for costs she paid this month:
        </p>
        <div className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          <table className="mb-4 w-full min-w-[560px] border-collapse text-left text-sm">
            <caption className="sr-only">Example of shared child expenses split between two parents</caption>
            <thead>
              <tr className="border-b border-hairline">
                <th scope="col" className="py-3 pr-4 font-semibold text-ink">
                  Expense
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold text-ink">
                  Category
                </th>
                <th scope="col" className="py-3 pr-4 font-semibold text-ink">
                  Split (Sarah/James)
                </th>
                <th scope="col" className="py-3 font-semibold text-ink">
                  James owes
                </th>
              </tr>
            </thead>
            <tbody>
              {example.map(([item, cat, split, owes]) => (
                <tr key={item} className="border-b border-hairline align-top">
                  <th scope="row" className="py-3 pr-4 font-normal text-ink-2">
                    {item}
                  </th>
                  <td className="py-3 pr-4 text-ink-3">{cat}</td>
                  <td className="py-3 pr-4 text-ink-3">{split}</td>
                  <td className="py-3 font-semibold text-ink">{owes}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" colSpan={3} className="py-3 pr-4 font-semibold text-ink">
                  Balance
                </th>
                <td className="py-3 font-bold text-ink">$137.00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <AppDemo
          clip="expenses"
          problem="“Who paid for the dentist again?”"
          title="Pengu does the maths. You just snap the receipt."
          points={[
            "Log a cost, attach the receipt, pick a category",
            "Half each, a smaller share, or covered by you",
            "Settle or dispute in one tap, one running balance",
          ]}
        />
      </QA>

      <QA item={qa.disputes}>
        <p>
          &ldquo;I didn&apos;t agree to this camp before it was booked, so I&apos;m not able to split
          it&rdquo; is enough. For more wording that keeps money talk calm, see our{" "}
          <Link href="/blog/co-parenting-communication">co-parenting communication guide</Link>.
        </p>
      </QA>

      <QA item={qa.tracking}>
        <p>
          In practice, spreadsheet receipts end up in two different camera rolls and the sheet
          falls behind. In <Link href="/">Pengu</Link>, you log a shared cost, attach the receipt
          and pick a category (medical, school, activity, clothes, food or other), then choose the
          split for that cost. Pengu works out each parent&apos;s share, and the other parent can
          settle or dispute in one tap.
        </p>
        <p>
          New to co-parenting apps? Here&apos;s{" "}
          <Link href="/blog/free-co-parenting-app">how to choose a free co-parenting app</Link>.
        </p>
      </QA>

      <QA item={qa.payments} />
    </BlogPost>
  );
}
