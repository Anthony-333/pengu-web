import type { ReactNode } from "react";
import { DemoVideo } from "./DemoVideo";
import { Phone } from "./phone/Phone";
import { ExpensesScreen, HomeScreen, NotesScreen, ScheduleScreen } from "./phone/screens";
import { MemoriesScreen } from "./phone/MemoriesScreen";
import { AppleIcon } from "./StoreButtons";
import { SITE } from "../_lib/site";

/**
 * Each clip is a `public/video/<src>.*` render from `video/` (see CLAUDE.md),
 * over the static screen it ends on, which is what reduced-motion readers see.
 */
const clips = {
  tour: { src: "app-tour", loop: true, screen: <HomeScreen />, label: "Pengu app tour: home, custody schedule and shared expenses" },
  calendar: { src: "feature-calendar", loop: false, screen: <ScheduleScreen />, label: "Custody calendar in Pengu" },
  expenses: { src: "feature-expenses", loop: false, screen: <ExpensesScreen />, label: "Shared expenses in Pengu" },
  notes: { src: "feature-notes", loop: false, screen: <NotesScreen />, label: "Handover notes in Pengu" },
  memories: { src: "feature-memories", loop: false, screen: <MemoriesScreen />, label: "Family memories in Pengu" },
} satisfies Record<string, { src: string; loop: boolean; screen: ReactNode; label: string }>;

const glow: Record<keyof typeof clips, string> = {
  tour: "bg-accent",
  calendar: "bg-maria",
  expenses: "bg-lily",
  notes: "bg-sky",
  memories: "bg-accent",
};

/**
 * "How Pengu solves this" card for blog posts: the problem in the reader's
 * words, struck through, then the Pengu clip that fixes it. It sits inside
 * the post's prose styles, hence the `!` overrides on its own elements.
 */
export function AppDemo({
  clip,
  problem,
  title,
  points,
}: {
  clip: keyof typeof clips;
  /** The old way, in the co-parent's words. */
  problem: string;
  title: string;
  points: string[];
}) {
  const c = clips[clip];
  return (
    <aside
      aria-label="How Pengu helps"
      className="relative my-10 overflow-hidden rounded-3xl bg-ink px-6 py-10 sm:px-10"
    >
      <div className={`absolute -right-16 top-1/4 h-72 w-72 rounded-full opacity-30 blur-[90px] ${glow[clip]}`} />
      <div className="relative grid items-center gap-10 sm:grid-cols-[1fr_auto]">
        <div>
          <p className="!mb-3 text-xs font-semibold uppercase tracking-widest text-accent">
            How Pengu solves this
          </p>
          <p className="!mb-3 text-lg text-white/55">
            <s className="decoration-accent/70 decoration-2">{problem}</s>
          </p>
          <p className="!mb-5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
            {title}
          </p>
          <ul className="!mb-7 !list-none !space-y-2.5 !pl-0">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-[15px] text-white/80">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-[10px] text-white">
                  ✓
                </span>
                {p}
              </li>
            ))}
          </ul>
          {SITE.appStoreUrl && (
            <a
              href={SITE.appStoreUrl}
              className="inline-flex items-center gap-2.5 rounded-full bg-paper py-3 pl-5 pr-6 !text-ink !no-underline transition-transform duration-300 hover:-translate-y-0.5"
            >
              <AppleIcon size={18} />
              <span className="text-[15px] font-semibold">Free on the App Store</span>
            </a>
          )}
        </div>
        <div className="flex justify-center">
          <Phone className="[--s:0.56]" overlay={<DemoVideo src={c.src} loop={c.loop} label={`${c.label}: ${problem} solved`} />}>
            {c.screen}
          </Phone>
        </div>
      </div>
    </aside>
  );
}
