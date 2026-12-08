# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Marketing landing page for **Pengu**, a co-parenting mobile app (custody calendar, shared expenses, family memories). It is a single route: `app/page.tsx` composes the page from section components in order (Nav → Hero → Features → Moments → HowItWorks → FAQ → Download → Footer). `Testimonials` is built but hidden until there are real quotes. `/privacy` and `/terms` share the `LegalPage` shell; the operator details they print live in its `LEGAL` object. The App Store button in `StoreButtons` links to `SITE.appStoreUrl` (`_lib/site.ts`), which also feeds JSON-LD and `/llms.txt`. The old `/coming-soon` placeholder is gone; `next.config.ts` redirects it to the App Store. `/compare` (also on the `LegalPage` shell, with its CTA in the `after` slot) compares Pengu with OurFamilyWizard, TalkingParents and AppClose. It's Pengu-first: no links to or recommendations of competitors, but every statement about them must stay true and checkable on their own sites. Leave prices out, and bump `COMPARE_CHECKED` in `_lib/site.ts` (it feeds the page's "Last checked" line and the sitemap) whenever you re-check them.

`/blog` is an SEO content hub. Posts are registered in `POSTS` (`_lib/posts.ts`), which feeds the index, each post's metadata and `BlogPosting`/breadcrumb JSON-LD, the sitemap and `/llms.txt`. Each post is a static folder, `app/blog/<slug>/page.tsx`, rendered by `BlogPost` (`_components/BlogPost.tsx`, built on `LegalPage`'s `meta` and `after` slots). Posts are written as questions and answers: the page declares a `qa` object of `QAItem`s (`q`, a plain-text short answer `a`, optional shorter `label`), renders each as `<QA item={…}>details</QA>` (an H2 question plus a "Short answer" box), and passes them to `BlogPost`, which builds "On this page" and the `FAQPage` JSON-LD from them, so the schema always matches the visible answers. `AppDemo` is the in-post "How Pengu solves this" card: a phone playing one of the `public/video` clips (`tour`, `calendar`, `expenses`, `notes`, `memories`) over its static end screen. `DemoVideo` is its small client part, and plays the clip each time it scrolls into view. To add one, add a `POSTS` entry and the folder, and bump `updated` when you revise a post. Topics come from Google Trends' "co parenting" related queries, and `keywords` records the queries each post targets. Product claims in posts must match the FAQ and `features` in `_lib/site.ts`, and the same rules as `/compare` apply to competitors. `ScheduleCalendar` draws a two-week custody rotation from a 14-letter A/B pattern.

## Commands

```bash
npm run dev      # Start dev server (Turbopack)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test suite is configured.

## Architecture

**Next.js 16.4.6** with the App Router and React 19.3 — read `node_modules/next/dist/docs/` before making changes, as this version has breaking differences from earlier releases. `AGENTS.md` holds the same warning; `next dev` regenerates it, so leave it in place.

**Components** live in `app/_components/` (the `_` prefix makes it a private folder, not a route) and use named exports. Everything is a Server Component except `FeatureTour`, `HideOnScroll` (the nav) and `DemoVideo` (blog clips). `FeatureTour` is a scroll-spy that writes the in-view step index to `data-active`; the sticky phone's screen crossfade, and its left/right side are plain CSS keyed off that attribute (`.tour-screen`, `.tour-phone` in `globals.css`). It also restarts the active step's problem → Pengu clip (`video[data-tour-video]`). Keep any new `"use client"` that small.

**Phone mockups** live in `app/_components/phone/` and are web ports of the real app's UI (`pengu/src/screens`, `pengu/src/components/ui.tsx`). When the app's UI changes, port the change here. `ui.tsx` mirrors the app primitives (`Card`, `HeroCard`, `RoundButton`, `Chip`, `BigNumber`…). `Phone.tsx` draws the frame, the iOS status bar and the floating Liquid Glass `TabBar`. The screens are in `screens.tsx` and `MemoriesScreen.tsx`; Memories is separate because it imports photos. `ChatScreen.tsx` and `PrivacyScreen.tsx` are used only by the App Store screenshots so far. Screens are authored in iPhone points (390×844, the app's own units) and scaled with `zoom`. Size a phone with `--s`, the fraction of real size (`className="[--s:0.68] lg:[--s:0.8]"`). Every glyph is `font-semibold`, because the app ships only ElmsSans SemiBold. Icons come from `@solar-icons/react` and follow the app's SF-to-Solar map in `pengu/src/components/Icon.tsx`: line-duotone everywhere, plus bold-duotone for selected tabs. The demo data (Sarah and James, Emma, a 2-2-3 rotation, "today" = Wed 21 Oct 2026) comes from `custodyOn()`, so all the screens agree.

**Design tokens**: `@theme inline` in `app/globals.css` mirrors the app's palette in `pengu/src/constants/colors.ts`: `ink`/`ink-2`/`ink-3`, `muted`, `hairline`, `canvas`, `paper`, `accent` (lavender, the logo's violet), and the parent/category colors `maria` (emerald), `james` (violet), `lily` (amber), `sky` (blue), each with `-soft`/`-deep`. Use the utilities rather than raw hex. For small lavender text on light surfaces, use `accent-ink`, because plain `accent` fails WCAG AA there. `PenguLogo` and the `video/` composition still hardcode hex.

**Logo**: `PenguLogo` is the app icon (the penguin family on violet, as a rounded tile), ported from `pengu/assets/brand/app-icon.svg`. `public/pengu-icon.png` is a copy of `pengu/assets/images/icon.png` and feeds the Apple touch icon, the manifest, the JSON-LD logo and the OG image. `app/favicon.ico` is that PNG with the 229/1024 corner, at 48/32/16 px. When the app icon changes, update all three and re-render the videos, which embed `PenguLogo`.

**Motion** is CSS in `globals.css`, all inside `prefers-reduced-motion: no-preference`: `.rise`/`.phone-in`/`.float` for load (stagger with `style={delay(ms)}` from `_components/motion.ts`), infinite `.marquee-left/right` for the Moments rows, and scroll-driven `.reveal`, `.reveal-scale`, `.parallax`, `.hero-exit` behind `@supports (animation-timeline: view())`. Unsupported browsers just render content in place.

**Design work**: a project subagent, `web-designer` (`.claude/agents/web-designer.md`), handles layout, visual-direction and conversion decisions for landing-page sections.

Key enabled features in `next.config.ts`:
- `cacheComponents: true` — enables the `use cache` directive for component/function-level caching. Data fetching is dynamic by default; opt into caching explicitly. The only current use is `CopyrightYear` in `Footer.tsx` (`"use cache"` + `cacheLife("days")`), which caches the result of `new Date()`.
- `partialPrefetching: true` — prefetches only static parts of routes by default; use `prefetch={true}` on `<Link>` for full prefetching.

**Tailwind CSS v4** — configuration is CSS-first in `app/globals.css`, not a `tailwind.config.js`. Use `@theme inline { ... }` to define/override design tokens. The import is `@import "tailwindcss"` (not the v3 directives). Turbopack handles CSS via the `@tailwindcss/turbopack` loader configured in `next.config.ts`.

**TypeScript types**: `PageProps<"/path">` and `LayoutProps<"/path">` are global helpers — no import needed. They infer `params` and `searchParams` from the route path.

**Path alias**: `@/` maps to the project root (e.g., `@/app/...`, `@/public/...`).

**ESLint** uses flat config (`eslint.config.mjs`) with `defineConfig` from `eslint/config`.

**Fonts**: Elms Sans (the app's typeface) via `next/font/google` as `--font-elms`, mapped to `--font-sans`; Geist Mono as `--font-mono`. The build warns that Elms Sans has no fallback metrics. That warning is expected.

## `video/` subproject

`video/` is a separate HyperFrames video-composition project with its own `package.json`, `CLAUDE.md`, and `AGENTS.md`. Read `video/CLAUDE.md` before working there, because it requires invoking the HyperFrames skills first. Run its commands from `video/`: `npm run dev` (preview), `check`, `render`, `publish`. Each one runs a pinned `npx hyperframes@0.8.162`. `video/.hyperframes/` and `video/renders/` are gitignored. The composition is the hero's app tour. `index.html` is generated, so don't edit it. Edit `composition.tpl` (layout and GSAP timeline) or the phone screens, then run from `video/`:

```bash
npm run screens   # renders app/_components/phone screens + globals.css tokens into index.html
npm run check
npx --yes hyperframes@0.8.162 render -q delivery -o ../public/video/app-tour.mp4
npx --yes hyperframes@0.8.162 render --format webm -q delivery -o ../public/video/app-tour.webm
ffmpeg -y -i ../public/video/app-tour.mp4 -frames:v 1 ../public/video/app-tour-poster.jpg
```

The project also builds four **feature clips**, one per Features step. Each opens on the old way (group texts, receipts, a buried message, scattered photos), then the Pengu badge opens into the real screen. `features/shell.tpl` holds the shared stage and reveal, and `features/<name>.tpl` holds each clip's problem markup, overlay and timeline. `npm run screens` writes them to `video/feature-<name>.html` (generated, like `index.html`) and copies the Memories photos into `video/assets/`. `check` only reads `index.html`, so to check a clip, copy it as `index.html` into a scratch folder together with `assets/`. Render each clip with `-c`:

```bash
npx --yes hyperframes@0.8.162 render -c feature-calendar.html -q delivery -o ../public/video/feature-calendar.mp4
npx --yes hyperframes@0.8.162 render -c feature-calendar.html --format webm -q delivery -o ../public/video/feature-calendar.webm
ffmpeg -y -i ../public/video/feature-calendar.mp4 -frames:v 1 ../public/video/feature-calendar-poster.jpg
```

**App Store screenshots**: `npm run appstore` (from `video/`) renders the ten 1290×2796 PNGs App Store Connect allows (`01-calendar` … `10-one-nest`) to `video/renders/appstore/` from `render-appstore.tsx`. They are drawn on one wide canvas on a flat background and then sliced, so a dashed trail (`TRAIL`, from a pin to the Pengu logo) runs through all ten and the expenses phone crosses into the memories shot. A shot is either a phone (a tilted iPhone frame around a screen) or a photo (one of the site's Unsplash photos in `public/images`, which is all the network allows). Each has a heavy headline ending in a Gochi Hand phrase on a tilted highlighter block, and a starburst sticker in app wording (`Burst`). Real cards are lifted out of screens as enlarged callouts: `placeCallouts` crops a copy of the screen to the `target` selector, then centres it over the same card in the phone or on `at`. It runs after fonts load, or cards are cut to fallback-font sizes. `ChatScreen` and `PrivacyScreen` exist for these shots. Keep every shot free of claims (ratings, awards, user counts), and keep security copy to what the app does (`pengu/src/screens/Privacy.tsx`). Tailwind is compiled locally with `@tailwindcss/node`, so no CDN is needed. Copy the PNGs to `pengu/store/ios/` when the screens change.

`npm run screens` bundles `render-screens.tsx` with esbuild into `.hyperframes/`, because `@solar-icons/react` is ESM-only. It aliases `next/image` to `video/next-image.tsx` so `MemoriesScreen` renders as plain `<img>`. The video is 780×1688, which is 2× the phone screen. The hero plays it over a static `HomeScreen`, and the frame's `isolate` keeps that screen's z-indexed status bar and tab bar underneath the video. Re-render after any screen change, or the hero will show stale UI.
