const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

/** Summarise one week as runs, e.g. "Parent A Mon–Tue, Parent B Wed–Thu, Parent A Fri–Sun". */
function describeWeek(week: string) {
  const runs: string[] = [];
  let start = 0;
  for (let i = 1; i <= week.length; i++) {
    if (i === week.length || week[i] !== week[start]) {
      const range = i - 1 === start ? DAYS[start] : `${DAYS[start]}–${DAYS[i - 1]}`;
      runs.push(`Parent ${week[start]} ${range}`);
      start = i;
    }
  }
  return runs.join(", ");
}

/**
 * A two-week custody rotation drawn as a calendar. `pattern` is 14 letters,
 * Monday first, "A" or "B" for whichever parent has the child overnight.
 */
export function ScheduleCalendar({ name, pattern }: { name: string; pattern: string }) {
  const weeks = [pattern.slice(0, 7), pattern.slice(7, 14)];
  const a = [...pattern].filter((d) => d === "A").length;
  const pctA = Math.round((a / pattern.length) * 100);
  const label = `${name} over two weeks. Week 1: ${describeWeek(weeks[0])}. Week 2: ${describeWeek(weeks[1])}.`;

  return (
    <figure className="my-6 rounded-2xl border border-hairline bg-paper p-4 sm:p-5">
      <div role="img" aria-label={label}>
        <div aria-hidden="true" className="grid grid-cols-[3.5rem_repeat(7,minmax(0,1fr))] gap-1.5 text-center text-xs">
          <span />
          {DAYS.map((d) => (
            <span key={d} className="pb-1 font-semibold text-ink-3">
              {d}
            </span>
          ))}
          {weeks.map((week, w) => (
            <Week key={w} index={w} week={week} />
          ))}
        </div>
      </div>
      <figcaption className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-3">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded bg-maria-deep" /> Parent A ({pctA}%)
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="size-3 rounded bg-james-deep" /> Parent B ({100 - pctA}%)
        </span>
      </figcaption>
    </figure>
  );
}

function Week({ index, week }: { index: number; week: string }) {
  return (
    <>
      <span className="self-center text-left font-semibold text-ink-3">Week {index + 1}</span>
      {[...week].map((p, d) => (
        <span
          key={d}
          className={`rounded-lg py-2.5 font-semibold text-white ${p === "A" ? "bg-maria-deep" : "bg-james-deep"}`}
        >
          {p}
        </span>
      ))}
    </>
  );
}
