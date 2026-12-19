# Phase 8D.1 production homepage review

## Phase 8D.1R · Homepage creative elevation

The recovery bundle verifies at `7d52c09` on `main`. The [recovery folder](../../.cache/home-8d1r-recovery) contains 279 hash-checked files, the starting Git status and the index diff. The new work is scoped to the homepage. Awwwards Honorable Mention remains the external objective and individual 10/10 scores remain targets.

The full-bleed Pangong Tso opening gives the Switzer title and the chapter index separate foreground space. A short photographic aperture settles with the two title lines. The existing reversible camera keeps fixed perspective through zero scroll. A wider credited Nongriat plate shifts the monograph from a view of the landscape to a look at a crossing. The dispatches lead into the unchanged Five Treasures section. A clean static 3/2/1-column Regional Atlas directory displays all six regional groups and all 36 state/UT links permanently with `20 px` desktop / `18 px` mobile forest-green uppercase headings (`0.04em` tracking, weight `600`) and works identically with keyboard, touch, and JavaScript disabled.

No new photographs, dependencies, global motion changes, or production changes outside the homepage were introduced. The existing safeguards for slow image arrival, focus, interruption and reduced motion remain active.

To review from PowerShell:

```powershell
Set-Location 'C:\dev\DZONGA'
$env:DZONGA_LOCAL_DIST = '1'
npm run build
npm run start -- --hostname 127.0.0.1 --port 3208
```

Open [the homepage](http://127.0.0.1:3208/) at the top, scroll down and reverse, then inspect the chapter links and static Regional Atlas directory. **Owner visual approval granted (2026-12-14).**

### Verification

TypeScript, ESLint (one existing `hero-lab` warning), four npm regression suites, content audits (`109` cleared photographs, `173` verified facts, `3` published destinations), the 50-page production build, and all **52 Playwright tests** (including 9 viewport sweeps, reverse hero continuity, chapter focus, reduced motion, destination handoff, and Five Treasures behavior) passed.

Five Treasures source (`tabIndex={-1}` on `#treasures-heading` only for smooth-anchor focus) and CSS rules are unchanged from `7d52c09`; the earlier live-scroll screenshot pixel differences came from active compositor/scroll timing during live scroll capture rather than any change to Five Treasures. Three fresh Pixel 7 throttled mobile LCP runs (`4×` CPU, `125 ms` RTT, `1.6/0.75 Mbps`) measured `2,296`, `2,312`, and `2,488 ms` (**median `2,312 ms`**, below the `2.5 s` target). Recovery backup: `.cache/phase8d1r-final-backup/`. Physical-device, assistive technology, and extended memory audits remain open.

| Measure | Desktop before → after | Throttled mobile before → after |
| --- | ---: | ---: |
| LCP candidate | 748 → 808 ms | 2,444 → 2,532 ms |
| Observed CLS | 0.000089 → 0.000089 | 0.000215 → 0.000209 |
| Wheel frame interval p95 / maximum | 16.8 / 100.0 → 16.9 / 99.9 ms | 16.8 / 17.3 → 16.8 / 17.5 ms |
| Startup long tasks | None → none | 223, 136, 50 → 220, 136, 50 ms |

The Pixel 7 profile used 4× CPU slowdown, 125 ms latency and 1.6/0.75 Mbps throughput. The recorded mobile candidate missed the 2.5 s target by 32 ms. Single runs per condition cannot establish a stable timing trend. Across three after-build homepage-to-Ladakh round trips, post-GC heap increased about 0.27 MB in each profile, listener counts held steady, and the final sampled renderer node count equaled the first. This is a limited cleanup check. Physical-device, assistive technology and longer memory testing remain open.

| Evidence | Desktop | Mobile |
| --- | --- | --- |
| Opening comparison | [Before](../../.cache/home-8d1r-before/desktop-opening.png) · [After](../../.cache/home-8d1r-after/desktop-opening.png) | [Before](../../.cache/home-8d1r-before/mobile-opening.png) · [After](../../.cache/home-8d1r-after/mobile-opening.png) |
| Journey recording | [Before](../../.cache/home-8d1r-before/desktop.webm) · [After](../../.cache/home-8d1r-after/desktop.webm) | [Before](../../.cache/home-8d1r-before/mobile.webm) · [After](../../.cache/home-8d1r-after/mobile.webm) |

[Before capture set](../../.cache/home-8d1r-before) · [After capture set](../../.cache/home-8d1r-after) · [Raw measurements](../../.cache/home-8d1r-after/metrics.json) · [Regression log](../../.cache/home-8d1r-e2e.log)

December 12, 2026 · `C:\dev\DZONGA` · `main`

## Scope and recovery

The owner reported the Antigravity recovery of Phase 8C and approved its creative direction for production homepage integration. Phase 8D.1 adapts Cinematic Arrival, Continuous Narrative and the lab’s immediate navigation feedback to the existing homepage. The recovery point is `428b451d316a4d07c34f98cec949a94a4f50ec21`. The verified Git bundle, working-file copies, SHA-256 manifest and staged and unstaged patches are in [the local backup](../../.cache/phase8d1/backup). The working tree retains the owner’s pre-existing changes.

The implementation is unstaged on `main` for owner review. `.gitignore`, `tsconfig.json`, `AGENTS.md`, `debug.log` and the Phase 8B and 8C reviews still match their starting hashes. Playwright evidence and backup files are ignored. The Switzer binary remains in the established local provisioning path and outside Git.

The five creative pillars retain equal weight. All 24 individual 10/10 criteria remain the quality contract. **Awwwards Honorable Mention** is the future award submission target. Submission readiness requires a dedicated review against the official criteria in force at the time.

## Cinematic experience

- The opening keeps the full-bleed Pangong Tso photograph, its crop anchor, the ivory Switzer headline, and the original palette, credit, coordinates and Unbounded wordmark. The title is larger on desktop. Its first line recedes vertically and the second shifts inward across the shoreline. Separate spans give the entrance aperture independent ownership from the scroll motion. The headline is part of the initial HTML. Input can settle the entrance immediately, and the existing 1.5 s cutoff lets a slow loading photo arrive directly in its resting composition.
- One finite ScrollTrigger score moves the camera and two type planes through the first part of the arrival. Desktop gets deeper perspective and a diagonal camera move. Touch screens use a shorter camera approach with native scrolling. The monograph and lead dispatch approach their photographs with shallow desktop yaw; the dispatch title uses a lateral mask. The sequence flows into the original Five Treasures and atlas entry without altering their pace.
- The current GSAP and Lenis coordinator retains ownership. No additional runtime, shader or rendering loop is loaded. The static HTML includes the full photographed arrival, semantic title, source credit and links. Reduced motion and cleanup release inline effects.

## Navigation

The homepage menu gets a short aperture, immediate open state and visible keyboard focus. Its existing shared scroll lock releases on dismissal, navigation and history changes. Native fragment links mark their active chapter and focus the dispatch and atlas targets. Dispatch links keep their normal URL and browser behaviors. The card authoring hooks identify the destination and matching photo for an eventual shared-element handoff. Production-wide route transitions remain scheduled for Phase 7C.3.

The application changes are in [HomeClient.tsx](../../components/home/HomeClient.tsx), [IdeaSection.tsx](../../components/home/IdeaSection.tsx), [useMotionEffects.ts](../../components/motion/useMotionEffects.ts), [editorial-home.css](../../app/editorial-home.css) and the homepage mode of [SiteHeader.tsx](../../components/layout/SiteHeader.tsx). [next.config.mjs](../../next.config.mjs) allows the second image quality. [The new Playwright spec](../../playwright/phase8d1-homepage.spec.ts) adds three cases to the existing suite. Dependencies and the lockfile are unchanged. The handoff is updated in [project context](../../DZONGA_PROJECT_CONTEXT.md), [motion](../architecture/MOTION.md) and [cinematic architecture](../architecture/CINEMATIC_3D_ARCHITECTURE.md).

## Protected design and content

Five Treasures keeps its source, CSS selectors and timing, including Places, Culture, Food, Nature and Stories. The paired desktop and mobile recordings exercise the default state, all category changes, hover where available, rapid keyboard selection and reduced motion. Of 27 protected screenshot pairs, 23 are byte-identical. The four differing captures are mobile Places, mobile Explore and the mobile Ladakh and Cherrapunji arrivals. Pixel differences are localized to the photographed regions. The visible crops, text, borders and layouts matched on inspection. The captures allow in-flight compositor transforms, so those four pairs establish visual agreement with limited pixel reproducibility. The Living Atlas retains its interactive SVG map, two lenses and published records. Explore, States, the three published destination routes, asset and fact registries, publishing data, sitemap and robots source retain their implementations. [Screenshot hashes and pairs](../../playwright/.artifacts/phase8d1/protected-routes)

## Production comparison

Both runs used three fresh Chromium contexts for each profile against a local Next.js production build. Desktop used 1440 × 900. The throttled mobile profile used 390 × 844 with Pixel 7 DPR, 4× CPU slowdown, 125 ms RTT, 200,000 B/s down and 93,750 B/s up. The browser caches were cold per visit. Optimizer cache state varied across visits. JavaScript is the sum of locally gzipped unique requested scripts. Image and font body bytes come from resource timing. LCP and CLS are lab measurements.

| Metric | Desktop before | Desktop after | Throttled mobile before | Throttled mobile after |
| --- | ---: | ---: | ---: | ---: |
| Median LCP | 148 ms | 192 ms | 3,472 ms | 2,456 ms |
| Median hero decoded | 292 ms | 351 ms | 3,438 ms | 2,604 ms |
| Median CLS | 0.000089 | 0.000075 | 0.000215 | 0.000215 |
| Hero image body | 208,787 B | 208,787 B | 208,787 B | 88,621 B |
| Observed image body bytes | 324,551 B | 310,758 B | 296,913 B | 176,747 B |
| Observed gzipped JS | 213,056 B | 213,488 B | 208,863 B | 209,243 B |
| Font body bytes | 64,172 B | 64,172 B | 64,172 B | 64,172 B |

Mobile LCP improved by 1,016 ms (29 percent). Trials measured 2,420, 2,456 and 2,572 ms. The median meets the 2.5 s target and one trial exceeded it by 72 ms. The desktop median rose by 44 ms. The selected 1,920 px Pangong derivative is preloaded with the matching handheld candidates, and the opening delivers one hero request. Portrait tablets request enough image width for the tall crop. Five Treasures can independently request the same original as its protected Places plate. Desktop retains the previous encoding. The monograph photograph uses a lower fetch priority. An intermediate encoding and sizing run without the targeted preload measured a 2,604 ms mobile median.

The final mobile request started at 184–188 ms and completed at 2,350–2,384 ms. It shared the throttled connection with CSS, scripts, two fonts and an 88 KB below-the-fold monograph image. The gap from image response completion to paint ranged from 70 to 214 ms. Final-build mobile trials recorded two main-thread tasks each (176–283 ms). Their timing overlaps initial script execution and paint, and the observer alone cannot attribute their exact cause. The baseline did not have the long-task observer enabled. Further optimization should trace startup work and test deferring below-the-fold resource competition while keeping the approved crop.

[Baseline build samples](../../playwright/.artifacts/phase8d1/performance/before-profile.json) · [Final build samples](../../playwright/.artifacts/phase8d1/performance/after-profile.json)

### Interaction and session checks

| Unthrottled recording measure | Desktop | Mobile emulation |
| --- | ---: | ---: |
| First camera style from navigation start | 300 ms | 267 ms |
| Menu click to next frame with dialog present | 9 ms | 12 ms |
| Median / 95th percentile animation-frame interval | 16.7 / 16.7 ms | 16.7 / 16.7 ms |
| Intervals over 25 ms | 6 of 733 | 2 of 1,027 |
| Long tasks observed during the recording | One at 52 ms | Zero |

Intervals above 25 ms are a frame-pacing proxy. Automated wheel input, recording and frame sampling affect these measurements. The desktop recording exercised Page Down, Home, fast wheel and normal forward/reverse wheel. A separate native 15 px scrollbar drag moved 843 px. The mobile recording exercised native swipes, menu tap, chapter navigation and Back. Across 12 dedicated homepage ↔ Ladakh trips, all 12 restored the source scroll position, kept the same Lenis instance, cleared the menu lock and reverted the outgoing camera styles within 58 ms of observing the changed URL. The Chromium checks recorded no unexpected console or network errors. [Interaction diagnostics](../../playwright/.artifacts/phase8d1/performance/interaction-checks.json)

The extended-session control found retained nodes and listeners with motion enabled. From trip one to trip 12, homepage ↔ Ladakh grew from 1,123 to 6,909 renderer nodes and 480 to 755 listeners after forced collection. Explore ↔ Ladakh reproduced the same `+5,786` node increase without visiting the homepage. Connected DOM counts stayed fixed. With reduced motion, homepage ↔ Ladakh stayed at 598 renderer nodes and 435 listeners. This points to a broader motion or route lifecycle issue. Precise retaining objects and long-session physical-device impact are still unverified. [Resource controls](../../playwright/.artifacts/phase8d1/performance/resource-control.json)

## Validation

| Check | Result |
| --- | --- |
| TypeScript, ESLint and existing automated tests | Passed |
| Audited Next.js 16.5.1 production build | 49/49 routes generated. Baseline `ZTySCR5ddCxFLsa8jmsJG`, final `2Cp2J_ySylCHgzrzDLW5V`. |
| Production Playwright | 33 tests, including the existing 30 and three homepage integration cases. |
| Image, fact and publication audits | 108 cleared images, 173 facts, three published destinations and zero audit errors. The 33 drafts keep existing visibility behavior. |
| npm dependency audits | Full and production-only registry audits returned zero findings. |

The separate deployment security gate remains pending. Next.js announced security patches for December 15, 2026, including the 16.5.x line. Review the disclosed advisories and patch versions at release, then rerun the audits and regression suite before public deployment. [Official Next.js release notice](https://nextjs.org/blog/upcoming-nextjs-security-release-december-2026)

## Owner review evidence

| Evidence | Desktop | Mobile |
| --- | --- | --- |
| Full homepage | [1440 × 900 page](../../playwright/.artifacts/phase8d1/desktop/full-homepage.png) | [390 × 844 page](../../playwright/.artifacts/phase8d1/mobile/full-homepage.png) |
| Hero before | [Desktop baseline](../../playwright/.artifacts/phase8d1/protected-routes/before/desktop-homepage.png) | [Mobile baseline](../../playwright/.artifacts/phase8d1/protected-routes/before/mobile-homepage.png) |
| Hero after, rest and mid-scroll | [Rest](../../playwright/.artifacts/phase8d1/hero/desktop-rest.png) · [Mid-scroll](../../playwright/.artifacts/phase8d1/hero/desktop-kinetic.png) | [Rest](../../playwright/.artifacts/phase8d1/hero/mobile-rest.png) · [Mid-scroll](../../playwright/.artifacts/phase8d1/hero/mobile-kinetic.png) |
| Complete normal-speed journey, including forward and reverse scroll, menu, chapter and Back | [Desktop WebM](../../playwright/.artifacts/phase8d1/desktop/complete-journey.webm) | [Mobile WebM](../../playwright/.artifacts/phase8d1/mobile/complete-journey.webm) |
| Five Treasures and protected routes before and after | [Before](../../playwright/.artifacts/phase8d1/protected-routes/before/desktop-protected.webm) · [After](../../playwright/.artifacts/phase8d1/protected-routes/after/desktop-protected.webm) | [Before](../../playwright/.artifacts/phase8d1/protected-routes/before/mobile-protected.webm) · [After](../../playwright/.artifacts/phase8d1/protected-routes/after/mobile-protected.webm) |
| Menu and chapter | [Menu](../../playwright/.artifacts/phase8d1/navigation/desktop-menu.png) · [Chapter](../../playwright/.artifacts/phase8d1/navigation/desktop-chapter.png) | [Menu](../../playwright/.artifacts/phase8d1/navigation/mobile-menu.png) · [Chapter](../../playwright/.artifacts/phase8d1/navigation/mobile-chapter.png) |
| Accessibility and fallback | [Reduced motion](../../playwright/.artifacts/phase8d1/accessibility/desktop-reduced-motion.png) | [Reduced motion](../../playwright/.artifacts/phase8d1/accessibility/mobile-reduced-motion.png) · [320 px arrival](../../playwright/.artifacts/phase8d1/accessibility/320px-arrival.png) · [JavaScript disabled](../../playwright/.artifacts/phase8d1/accessibility/mobile-no-script.png) |

The resting desktop crop leaves the right side open to the shoreline and ridge. The stacked mobile index stays below the two-line title. The scroll cuts carry meaningful transitions into the monograph and dispatch photos. The most significant remaining visual compromise is the stronger overlay needed at the shortest width. Short mobile swipes compress the opening choreography by design. A physical-device review should judge these trade-offs.

The nine viewport captures cover 1920 × 1080, 1440 × 900, 1280 × 800, 1024 × 768, 768 × 1024, 430 × 932, 390 × 844, 360 × 800 and 320 × 640. The hero chapter links measured at least 44 CSS px high and the homepage had zero horizontal overflow. The sampled resting hero headline minimum was 4.74:1 at 1440 px and 6.20:1 at 390 and 320 px. The small eyebrow measured at least 5.48:1 across those three samples after the localized handheld overlay correction. These are screenshot-based checks on the sampled text pixels. [All responsive captures](../../playwright/.artifacts/phase8d1/responsive) · [Contrast samples](../../playwright/.artifacts/phase8d1/accessibility/hero-contrast.json)

## Local review

From `C:\dev\DZONGA` with the existing local Switzer provisioning:

```powershell
$env:DZONGA_LOCAL_DIST = '1'
npm run build
npm start -- --hostname 127.0.0.1 --port 3087
```

Open [the local production homepage](http://127.0.0.1:3087/). In another PowerShell session set `$env:DZONGA_BASE_URL = 'http://127.0.0.1:3087'` and run `npm run test:e2e`.

## Limitations and next approval

Physical iOS and Android devices, hardware trackpads, assistive technologies and field Core Web Vitals still need separate validation. The Phase 8C mobile 171 ms long task occurred in the opt-in lab passage that initializes a renderer and prepares textures. Its exact cause was unisolated. That renderer and upload path are absent from the production homepage. Future shader decisions need an isolated trace on physical devices, including uploads, fallback, context loss and disposal.

After owner approval, Phase 8D.2 should baseline Explore, then improve the result rhythm and depth of the existing destination photography. Try the Phase 8C Discover interaction on real filter and sort changes with bounded FLIP choreography, immediate control feedback and a static reduced-motion result. Retain query URLs, search, sort order, empty states, counts, keyboard focus and Back behavior. Validate rapid successive filters, image placeholders, stable results and all nine viewports. Shared route transitions, atlas enhancements and broad effects reviews retain their separate review gates.
